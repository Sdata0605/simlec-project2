import { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams, useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SEOHead } from "@/components/SEO";
import { SmartHeader } from "@/components/SmartHeader";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ChevronLeft, ChevronRight, Users, Clock, Search, Home, ChevronRight as ChevronRightIcon, CheckCircle, Star, ArrowLeft, Shield, IndianRupee, Headphones } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePaginatedCourses } from "@/hooks/usePaginatedCourses";
import { useDebounce } from "@/hooks/useDebounce";
import { useEnrolledCourseIds } from "@/hooks/useEnrolledCoursesWithCategories";
import { useIsMobile } from "@/hooks/use-mobile";
import { BottomNav } from "@/components/mobile/BottomNav";
import { MobileCategorySheet } from "@/components/mobile/MobileCategorySheet";
import { formatINR } from "@/lib/utils";
import { rewriteStorageUrl, resizedStorageUrl } from "@/lib/proxyUrl";
import { DEFAULT_OG_IMAGE } from "@/lib/seo/constants";

import { generateBreadcrumbSchema, generateCollectionPageSchema } from "@/lib/seo/structuredData";

/** Category-specific AI-search content block */
const CategoryAIContent = ({ categoryName }: { categoryName: string }) => {
  const contentMap: Record<string, { question: string; answer: string }> = {
    "Board Exams": {
      question: "What are the best online courses for board exam preparation?",
      answer: "Lumora's board exam courses for SSLC (10th) and PUC follow the board syllabus chapter by chapter, with video lessons, an AI tutor for doubts and board-pattern practice tests. Open a course below to see its subjects and current price."
    },
    "Entrance Exams": {
      question: "Which online platform is best for NEET and JEE entrance exam preparation?",
      answer: "Lumora's NEET and JEE courses combine chapter-wise lessons, practice tests and an AI tutor that explains each step. Open a course below to see what it covers and its current price."
    },
    "Professional Courses": {
      question: "Where can I find affordable professional courses online in India?",
      answer: "Lumora offers preparation for Pharmacy (D.Pharm and B.Pharm) and Nursing (GNM and B.Sc Nursing) with curriculum-aligned lessons, practice questions and an AI tutor for doubts."
    },
    "Skill Development": {
      question: "What are the best skill development courses for students in India?",
      answer: "Lumora's skill courses pair short lessons with practice and an AI tutor, so you can learn at your own pace. Open a course below to see what it covers."
    },
  };

  const content = contentMap[categoryName];
  if (!content) return null;

  return (
    <section>
      <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-6 max-w-3xl">
        <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">{content.question}</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{content.answer}</p>
      </div>
    </section>
  );
};

const Programs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const params = useParams();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  
  // Support both path params (SEO-friendly) and query params (backward compatibility)
  const categorySlug = params.categorySlug || searchParams.get("category");
  const subcategorySlug = params.subcategorySlug || searchParams.get("subcategory");
  const subSubcategorySlug = params.subsubcategorySlug || searchParams.get("subsubcategory");
  const pageParam = searchParams.get("page");
  const searchParam = searchParams.get("q");
  
  // Check if we're using path-based routing
  const isPathBasedRouting = !!params.categorySlug;
  
  const [searchQuery, setSearchQuery] = useState(searchParam || "");
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "price-low" | "price-high">("popular");
  const [currentPage, setCurrentPage] = useState(pageParam ? parseInt(pageParam) : 1);
  const coursesPerPage = 12;

  // Debounce search query to avoid excessive API calls
  const debouncedSearch = useDebounce(searchQuery, 400);

  // Fetch categories with SEO metadata (lightweight query)
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ["categories-list-seo"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("id, name, slug, parent_id, level, icon, description, display_order, meta_title, meta_description, meta_keywords")
        .eq("is_active", true)
        .order("display_order");
      
      if (error) throw error;
      return data;
    },
    staleTime: 300000, // Cache for 5 minutes
  });

  // Get parent categories (level 1)
  const parentCategories = categories?.filter(cat => cat.level === 1) || [];

  // Get selected parent category
  const selectedParentCategory = categorySlug 
    ? categories?.find(cat => cat.slug === categorySlug)
    : null;

  // Get subcategories for selected parent (level 2)
  const subcategories = selectedParentCategory
    ? categories?.filter(cat => cat.parent_id === selectedParentCategory.id) || []
    : [];

  // Get selected subcategory (level 2)
  const selectedSubcategory = subcategorySlug
    ? categories?.find(cat => cat.slug === subcategorySlug)
    : null;

  // Get sub-subcategories for selected subcategory (level 3)
  const subSubcategories = selectedSubcategory
    ? categories?.filter(cat => cat.parent_id === selectedSubcategory.id) || []
    : [];

  // Get selected sub-subcategory (level 3)
  const selectedSubSubcategory = subSubcategorySlug
    ? categories?.find(cat => cat.slug === subSubcategorySlug)
    : null;

  // Dynamic SEO metadata generation
  const pageTitle = useMemo(() => {
    const selected = selectedSubSubcategory || selectedSubcategory || selectedParentCategory;
    if (selected?.meta_title) return selected.meta_title;
    if (selected?.name) return `${selected.name} Online Courses`;
    return "Programs & Courses";
  }, [selectedParentCategory, selectedSubcategory, selectedSubSubcategory]);

  const pageDescription = useMemo(() => {
    const selected = selectedSubSubcategory || selectedSubcategory || selectedParentCategory;
    if (selected?.meta_description) return selected.meta_description;
    if (selected?.description) return selected.description;
    if (selected?.name) return `Explore ${selected.name} courses at Lumora. Comprehensive preparation and expert guidance.`;
    return "Explore our comprehensive programs for board exams, NEET, JEE, and more";
  }, [selectedParentCategory, selectedSubcategory, selectedSubSubcategory]);

  const pageKeywords = useMemo(() => {
    const selected = selectedSubSubcategory || selectedSubcategory || selectedParentCategory;
    if (selected?.meta_keywords) return selected.meta_keywords;
    const parts = [
      selectedParentCategory?.name,
      selectedSubcategory?.name,
      selectedSubSubcategory?.name,
      "online courses",
      "Lumora"
    ].filter(Boolean);
    return parts.join(", ");
  }, [selectedParentCategory, selectedSubcategory, selectedSubSubcategory]);

  const canonicalUrl = useMemo(() => {
    const base = "https://lumora.example/programs";
    const parts = [categorySlug, subcategorySlug, subSubcategorySlug].filter(Boolean);
    return parts.length > 0 ? `${base}/${parts.join("/")}` : base;
  }, [categorySlug, subcategorySlug, subSubcategorySlug]);

  // Generate breadcrumb structured data
  const breadcrumbSchema = useMemo(() => {
    const items = [
      { name: "Home", url: "https://lumora.example" },
      { name: "Programs", url: "https://lumora.example/programs" }
    ];
    
    if (selectedParentCategory) {
      items.push({
        name: selectedParentCategory.name,
        url: `https://lumora.example/programs/${categorySlug}`
      });
    }
    if (selectedSubcategory) {
      items.push({
        name: selectedSubcategory.name,
        url: `https://lumora.example/programs/${categorySlug}/${subcategorySlug}`
      });
    }
    if (selectedSubSubcategory) {
      items.push({
        name: selectedSubSubcategory.name,
        url: `https://lumora.example/programs/${categorySlug}/${subcategorySlug}/${subSubcategorySlug}`
      });
    }
    
    return generateBreadcrumbSchema(items);
  }, [categorySlug, subcategorySlug, subSubcategorySlug, selectedParentCategory, selectedSubcategory, selectedSubSubcategory]);

  // Only run courses query when categories are loaded (prevents double execution)
  const categoriesReady = !categoriesLoading && (
    !categorySlug || selectedParentCategory !== undefined
  );

  // Fetch courses with server-side pagination and search
  const { data: paginatedData, isLoading: coursesLoading, isFetching } = usePaginatedCourses({
    page: currentPage,
    pageSize: coursesPerPage,
    searchQuery: debouncedSearch,
    categoryId: selectedParentCategory?.id,
    subcategoryId: selectedSubcategory?.id,
    subSubcategoryId: selectedSubSubcategory?.id,
    sortBy,
    enabled: categoriesReady,
  });

  const { courses = [], totalCount = 0, totalPages = 0 } = paginatedData || {};

  // Generate combined structured data (breadcrumb + optional CollectionPage)
  const combinedStructuredData = useMemo(() => {
    const selected = selectedSubSubcategory || selectedSubcategory || selectedParentCategory;
    if (!selected || !courses || courses.length === 0) return breadcrumbSchema;

    const collectionSchema = generateCollectionPageSchema(
      `${selected.name} Courses`,
      canonicalUrl,
      pageDescription,
      courses.map((c: any) => ({
        name: c.name,
        url: `https://lumora.example/course/${c.slug}`
      }))
    );

    return {
      "@context": "https://schema.org",
      "@graph": [breadcrumbSchema, collectionSchema]
    };
  }, [breadcrumbSchema, selectedParentCategory, selectedSubcategory, selectedSubSubcategory, courses, canonicalUrl, pageDescription]);

  // Get enrolled course IDs to show "Enrolled" badge
  const { data: enrolledCourseIds } = useEnrolledCourseIds();

  // Navigation helper for path-based routing
  const navigateToCategory = useCallback((category?: string, subcategory?: string, subsubcategory?: string) => {
    const parts = [category, subcategory, subsubcategory].filter(Boolean);
    if (parts.length > 0) {
      navigate(`/programs/${parts.join("/")}`);
    } else {
      navigate("/programs");
    }
  }, [navigate]);

  // Reset page when filters change
  useEffect(() => {
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [debouncedSearch, categorySlug, subcategorySlug, subSubcategorySlug, sortBy]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Update URL with page param
    if (isPathBasedRouting) {
      const newParams = new URLSearchParams(searchParams);
      if (page > 1) {
        newParams.set("page", page.toString());
      } else {
        newParams.delete("page");
      }
      setSearchParams(newParams);
    } else {
      const params = new URLSearchParams();
      if (categorySlug) params.set("category", categorySlug);
      if (subcategorySlug) params.set("subcategory", subcategorySlug);
      if (subSubcategorySlug) params.set("subsubcategory", subSubcategorySlug);
      if (page > 1) params.set("page", page.toString());
      if (debouncedSearch) params.set("q", debouncedSearch);
      setSearchParams(params);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      }
    }
    return pages;
  };

  // Mobile layout
  if (isMobile) {
    return (
      <>
        <SEOHead
          title={pageTitle}
          description={pageDescription}
          keywords={pageKeywords}
          canonicalUrl={canonicalUrl}
          ogImage={DEFAULT_OG_IMAGE}
          structuredData={combinedStructuredData}
        />
        
        {/* Mobile Header */}
        <div className="bg-gradient-hero border-b border-border rounded-b-3xl px-4 pt-10 pb-6 text-foreground">
          <div className="flex items-center gap-3 mb-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full bg-card border border-border text-foreground hover:bg-muted"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold text-foreground">
              {selectedSubSubcategory?.name || selectedSubcategory?.name || selectedParentCategory?.name || "Browse courses"}
            </h1>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search courses"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 h-11 rounded-full bg-card border border-border shadow-soft text-sm"
            />
          </div>
        </div>

        <MobileCategorySheet
          categorySlug={categorySlug}
          subcategorySlug={subcategorySlug}
          subSubcategorySlug={subSubcategorySlug}
          selectedParentCategory={selectedParentCategory}
          selectedSubcategory={selectedSubcategory}
          selectedSubSubcategory={selectedSubSubcategory}
          parentCategories={parentCategories}
          subcategories={subcategories}
          subSubcategories={subSubcategories}
          navigateToCategory={navigateToCategory}
        />

        <div className="min-h-screen bg-background pb-24">

          {/* Results Count & Sort */}
          <div className="px-4 flex items-center justify-between mb-3">
            <span className="text-xs text-muted-foreground">
              {isFetching ? "Loading…" : `${totalCount} courses`}
            </span>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
              <SelectTrigger className="w-[120px] h-8 text-xs rounded-full border-border">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="price-low">Price: low to high</SelectItem>
                <SelectItem value="price-high">Price: high to low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Course List */}
          <div className="px-4 space-y-3">
            {coursesLoading || categoriesLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  <div className="flex gap-3 p-3">
                    <Skeleton className="h-20 w-20 rounded-lg flex-shrink-0" />
                    <div className="flex-1 space-y-2 py-1">
                      <Skeleton className="h-3 w-3/4" />
                      <Skeleton className="h-2 w-1/2" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                  </div>
                </Card>
              ))
            ) : courses.length > 0 ? (
              courses.map((course) => (
                <Link key={course.id} to={`/course/${course.slug}`}>
                  <Card className="overflow-hidden cursor-pointer rounded-2xl border border-border bg-card shadow-soft transition-transform active:scale-[0.99]">
                    <div className="flex gap-3 p-3">
                      {/* Course Image */}
                      <div className="relative h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-card">
                        {(course.course_thumbnails?.storage_url || course.thumbnail_url) && (
                          <img
                            src={resizedStorageUrl(course.course_thumbnails?.storage_url || course.thumbnail_url, 240, 240) || undefined}
                            onError={(e) => {
                              const orig = rewriteStorageUrl(course.course_thumbnails?.storage_url || course.thumbnail_url);
                              if (orig && e.currentTarget.src !== orig) e.currentTarget.src = orig;
                            }}
                            alt={course.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                        {enrolledCourseIds?.has(course.id) && (
                          <div className="absolute top-1 left-1 rounded-full border px-1.5 py-0.5 text-[9px] font-medium bg-success/10 text-success border-success/30">
                            Enrolled
                          </div>
                        )}
                        {!enrolledCourseIds?.has(course.id) && course.rating && (
                          <div className="absolute top-1 left-1 rounded-full bg-card/90 text-foreground px-1.5 py-0.5 text-[9px] font-medium flex items-center gap-0.5">
                            <Star className="h-2 w-2 fill-primary text-primary" />
                            {course.rating.toFixed(1)}
                          </div>
                        )}
                      </div>

                      {/* Course Info */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                        <div>
                          <h3 className="font-semibold text-foreground line-clamp-2 text-sm leading-tight">
                            {course.name}
                          </h3>
                          <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1">
                            {course.short_description || course.instructor_name || "Lumora course"}
                          </p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {course.price_inr > 0 ? (
                            <>
                              <span className="font-semibold text-foreground text-sm">
                                {formatINR(course.price_inr)}
                              </span>
                              {course.original_price_inr && course.original_price_inr > course.price_inr && (
                                <span className="text-[10px] text-muted-foreground line-through">
                                  {formatINR(course.original_price_inr)}
                                </span>
                              )}
                              <span className="text-[10px] text-muted-foreground">incl. 18% GST</span>
                            </>
                          ) : (
                            <span className="font-semibold text-accent text-sm">Free</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))
            ) : (
              <Card className="rounded-2xl border border-border bg-card shadow-soft p-8 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Search className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">No courses match yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Try another search word or clear the filters.
                </p>
                <Button
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQuery("");
                    navigateToCategory();
                  }}
                >
                  Clear filters
                </Button>
              </Card>
            )}
          </div>

          {/* Load More */}
          {totalPages > 1 && currentPage < totalPages && (
            <div className="px-4 py-6 text-center">
              <Button
                variant="outline"
                onClick={() => handlePageChange(currentPage + 1)}
                className="w-full rounded-full border-border"
              >
                Show more courses
              </Button>
            </div>
          )}
        </div>

        <BottomNav />
      </>
    );
  }

  // Desktop layout
  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords={pageKeywords}
        canonicalUrl={canonicalUrl}
        ogImage={DEFAULT_OG_IMAGE}
        structuredData={combinedStructuredData}
      />
      <SmartHeader />
      
      <main className="min-h-screen bg-background text-foreground">
        {/* Hero band: breadcrumb, eyebrow, title, description */}
        <div className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-10 space-y-3">
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
                <Home className="h-4 w-4" />
                Home
              </Link>
              <ChevronRightIcon className="h-4 w-4" />
              {selectedParentCategory ? (
                <Link to="/programs" className="hover:text-primary transition-colors">
                  Programs
                </Link>
              ) : (
                <span className="text-foreground font-medium">Programs</span>
              )}
              {selectedParentCategory && (
                <>
                  <ChevronRightIcon className="h-4 w-4" />
                  {selectedSubcategory ? (
                    <Link 
                      to={`/programs/${categorySlug}`} 
                      className="hover:text-primary transition-colors"
                    >
                      {selectedParentCategory.name}
                    </Link>
                  ) : (
                    <span className="text-foreground font-medium">{selectedParentCategory.name}</span>
                  )}
                </>
              )}
              {selectedSubcategory && (
                <>
                  <ChevronRightIcon className="h-4 w-4" />
                  {selectedSubSubcategory ? (
                    <Link 
                      to={`/programs/${categorySlug}/${subcategorySlug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {selectedSubcategory.name}
                    </Link>
                  ) : (
                    <span className="text-foreground font-medium">{selectedSubcategory.name}</span>
                  )}
                </>
              )}
              {selectedSubSubcategory && (
                <>
                  <ChevronRightIcon className="h-4 w-4" />
                  <span className="text-foreground font-medium">{selectedSubSubcategory.name}</span>
                </>
              )}
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Course catalogue</p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
              {selectedSubSubcategory?.name || selectedSubcategory?.name || selectedParentCategory?.name || "All programs"}
            </h1>
            <p className="text-sm text-muted-foreground max-w-2xl">
              {selectedSubSubcategory?.description || selectedSubcategory?.description || selectedParentCategory?.description || 
               "Browse every Lumora course by category, then open one to see its subjects and price."}
            </p>
          </div>
        </div>

        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 space-y-8">
        {/* Category AI Content */}
        {selectedParentCategory && (
          <CategoryAIContent categoryName={selectedParentCategory.name} />
        )}

        {/* Category Navigation */}
        {!categorySlug && (
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">Browse by category</h2>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="flex flex-wrap gap-2 bg-transparent p-0 h-auto">
                <TabsTrigger 
                  value="all"
                  onClick={() => navigateToCategory()}
                  className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
                >
                  All programs
                </TabsTrigger>
                {parentCategories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.slug}
                    onClick={() => navigateToCategory(category.slug)}
                    className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        )}

        {/* Subcategory Cards (Level 2) */}
        {categorySlug && !subcategorySlug && subcategories.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">Pick a subcategory</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              <Card 
                className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer hover:border-primary/40"
                onClick={() => navigateToCategory(categorySlug)}
              >
                <CardContent className="p-5 text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl mb-3">📚</div>
                  <h3 className="text-sm font-semibold text-foreground">All</h3>
                  <p className="text-xs text-muted-foreground mt-1">See every course here</p>
                </CardContent>
              </Card>
              {subcategories.map((subcat) => (
                <Card
                  key={subcat.id}
                  className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer hover:border-primary/40"
                  onClick={() => navigateToCategory(categorySlug, subcat.slug)}
                >
                  <CardContent className="p-5 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl mb-3">{subcat.icon || "📖"}</div>
                    <h3 className="text-sm font-semibold text-foreground">{subcat.name}</h3>
                    {subcat.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {subcat.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Sub-Subcategory Cards (Level 3) */}
        {categorySlug && subcategorySlug && !subSubcategorySlug && subSubcategories.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground">Narrow it down</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              <Card 
                className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer hover:border-primary/40"
                onClick={() => navigateToCategory(categorySlug, subcategorySlug)}
              >
                <CardContent className="p-5 text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl mb-3">📚</div>
                  <h3 className="text-sm font-semibold text-foreground">All</h3>
                  <p className="text-xs text-muted-foreground mt-1">All of {selectedSubcategory?.name}</p>
                </CardContent>
              </Card>
              {subSubcategories.map((subsubcat) => (
                <Card
                  key={subsubcat.id}
                  className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer hover:border-primary/40"
                  onClick={() => navigateToCategory(categorySlug, subcategorySlug, subsubcat.slug)}
                >
                  <CardContent className="p-5 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl mb-3">{subsubcat.icon || "📖"}</div>
                    <h3 className="text-sm font-semibold text-foreground">{subsubcat.name}</h3>
                    {subsubcat.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {subsubcat.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Filters & Search */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-border bg-card shadow-soft p-3 md:p-4 flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search courses"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 rounded-full border-border bg-background"
              />
            </div>
            
            <div className="flex items-center justify-between gap-3 md:justify-end">
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                {isFetching ? "Loading…" : `${totalCount} courses`}
              </span>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
                <SelectTrigger className="rounded-full border-border w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest first</SelectItem>
                  <SelectItem value="popular">Most popular</SelectItem>
                  <SelectItem value="price-low">Price: low to high</SelectItem>
                  <SelectItem value="price-high">Price: high to low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Course Grid */}
          {coursesLoading || categoriesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  <Skeleton className="h-44 w-full" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </Card>
              ))}
            </div>
          ) : courses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {courses.map((course) => (
                  <Link key={course.id} to={`/course/${course.slug}`}>
                    <Card className="h-full overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer">
                      <div className="relative h-44 overflow-hidden bg-gradient-card">
                        {(course.course_thumbnails?.storage_url || course.thumbnail_url) && (
                          <img
                            src={resizedStorageUrl(course.course_thumbnails?.storage_url || course.thumbnail_url, 640, 288) || undefined}
                            onError={(e) => {
                              const orig = rewriteStorageUrl(course.course_thumbnails?.storage_url || course.thumbnail_url);
                              if (orig && e.currentTarget.src !== orig) e.currentTarget.src = orig;
                            }}
                            alt={course.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        )}
                        {enrolledCourseIds?.has(course.id) ? (
                          <Badge className="absolute top-3 right-3 rounded-full bg-success/10 text-success border-success/30">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Enrolled
                          </Badge>
                        ) : course.price_inr === 0 ? (
                          <Badge className="absolute top-3 right-3 rounded-full bg-accent text-accent-foreground">Free</Badge>
                        ) : null}
                      </div>
                      <CardContent className="p-5 space-y-3">
                        <h3 className="text-base font-semibold text-foreground line-clamp-2">{course.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {course.short_description || course.detailed_description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          {course.duration_months && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3 text-accent" />
                              {course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}
                            </div>
                          )}
                          {course.student_count > 0 && (
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3 text-accent" />
                              {course.student_count.toLocaleString()} students
                            </div>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <div>
                            {course.price_inr > 0 ? (
                              <div className="flex items-center gap-2">
                                <span className="text-lg font-semibold text-foreground">₹{course.price_inr.toLocaleString()}</span>
                                {course.original_price_inr && course.original_price_inr > course.price_inr && (
                                  <span className="text-xs text-muted-foreground line-through">
                                    ₹{course.original_price_inr.toLocaleString()}
                                  </span>
                                )}
                                <span className="text-xs text-muted-foreground">incl. 18% GST</span>
                              </div>
                            ) : (
                              <span className="text-lg font-semibold text-accent">Free</span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-border"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex items-center gap-1">
                    {getPageNumbers().map((pageNum, idx) => (
                      pageNum === "..." ? (
                        <span key={`ellipsis-${idx}`} className="px-2 text-muted-foreground">...</span>
                      ) : (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          className="rounded-full border-border"
                          onClick={() => handlePageChange(pageNum as number)}
                        >
                          {pageNum}
                        </Button>
                      )
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-border"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          ) : (
            <Card className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">No courses match yet</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Try another search word or clear the filters.
              </p>
              <Button className="rounded-full" onClick={() => {
                setSearchQuery("");
                navigateToCategory();
                setCurrentPage(1);
              }}>
                Clear filters
              </Button>
            </Card>
          )}
        </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Programs;
