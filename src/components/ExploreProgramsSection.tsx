import { useState, useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useCategoriesHierarchy } from "@/hooks/useCategoriesHierarchy";
import { useCoursesByHierarchy } from "@/hooks/useCoursesByHierarchy";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Users, Clock, AlertCircle, RefreshCw } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { CourseThumbnail } from "@/components/ui/course-thumbnail";

interface CategoryHierarchy {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  subcategories: CategoryHierarchy[];
}

interface ExploreProgramsSectionProps {
  categoriesData?: CategoryHierarchy[];
  coursesData?: any[];
}

export const ExploreProgramsSection = ({ categoriesData, coursesData }: ExploreProgramsSectionProps) => {
  const [selectedParentId, setSelectedParentId] = useState<string | undefined>(undefined);
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState<string | undefined>(undefined);
  const [selectedSubSubCategoryId, setSelectedSubSubCategoryId] = useState<string | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 9;

  // Only fetch categories if no props provided (skip redundant query when data comes from parent)
  const shouldFetchCategories = !Array.isArray(categoriesData);
  const {
    data: fetchedCategories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories
  } = useCategoriesHierarchy(shouldFetchCategories);

  // For courses: only fetch if we're filtering OR if no initial data was provided
  const hasFilter = !!(selectedParentId || selectedSubCategoryId || selectedSubSubCategoryId);
  const shouldFetchCourses = hasFilter || !coursesData;
  const {
    data: fetchedCourses,
    isLoading: coursesLoading,
    isError: coursesError,
    refetch: refetchCourses
  } = useCoursesByHierarchy(
    selectedParentId,
    selectedSubCategoryId,
    selectedSubSubCategoryId,
    shouldFetchCourses
  );

  // Use props if provided, otherwise use fetched data
  // Sort: "Board Exams" first, others after
  const rawCategories = Array.isArray(categoriesData)
    ? categoriesData
    : Array.isArray(fetchedCategories)
      ? fetchedCategories
      : [];
  const categoriesHierarchy = useMemo(() => {
    return [...rawCategories].sort((a, b) => {
      const aIsBoard = a.name.toLowerCase().includes('board exam');
      const bIsBoard = b.name.toLowerCase().includes('board exam');
      if (aIsBoard && !bIsBoard) return -1;
      if (!aIsBoard && bIsBoard) return 1;
      return 0;
    });
  }, [rawCategories]);
  // Only use coursesData prop when no filter is selected (showing all)
  const courses = (!hasFilter && Array.isArray(coursesData))
    ? coursesData
    : (Array.isArray(fetchedCourses) ? fetchedCourses : []);

  // Get subcategories (level 2) for selected parent
  const subCategories = useMemo(() => {
    if (!selectedParentId || !categoriesHierarchy) return [];
    const parent = categoriesHierarchy.find(cat => cat.id === selectedParentId);
    return parent?.subcategories || [];
  }, [selectedParentId, categoriesHierarchy]);

  // Get sub-subcategories (level 3) for selected sub-category
  const subSubCategories = useMemo(() => {
    if (!selectedSubCategoryId || !subCategories.length) return [];
    const subCat = subCategories.find(cat => cat.id === selectedSubCategoryId);
    return subCat?.subcategories || [];
  }, [selectedSubCategoryId, subCategories]);

  // Pagination logic
  const totalCourses = courses?.length || 0;
  const totalPages = Math.ceil(totalCourses / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const endIndex = startIndex + coursesPerPage;
  const paginatedCourses = courses?.slice(startIndex, endIndex) || [];

  const handleParentChange = (categoryId: string | undefined) => {
    setSelectedParentId(categoryId);
    setSelectedSubCategoryId(undefined);
    setSelectedSubSubCategoryId(undefined);
    setCurrentPage(1);
  };

  const handleSubCategoryChange = (categoryId: string | undefined) => {
    setSelectedSubCategoryId(categoryId);
    setSelectedSubSubCategoryId(undefined);
    setCurrentPage(1);
  };

  const handleSubSubCategoryChange = (categoryId: string | undefined) => {
    setSelectedSubSubCategoryId(categoryId);
    setCurrentPage(1);
  };

  // Determine loading and error states
  const isInitialLoading = categoriesLoading && !categoriesHierarchy;
  const hasError = categoriesError || coursesError;

  return (
    <section id="explore-programs" className="py-14 md:py-20 bg-muted/50 border-y border-border scroll-mt-24">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-8 md:mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Courses</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">Explore programs</h2>
          <p className="text-base text-muted-foreground">Pick a category to see its courses.</p>
        </div>

        {/* Error state */}
        {hasError && (
          <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-2">Unable to load courses</h3>
            <p className="text-sm text-muted-foreground mb-4">
              We're having trouble connecting. Please try again.
            </p>
            <Button className="rounded-full" onClick={() => { refetchCategories(); refetchCourses(); }}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try again
            </Button>
          </div>
        )}

        {/* Loading state */}
        {isInitialLoading && !hasError && (
          <div className="flex items-center justify-center gap-3 py-20 min-h-[320px] text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="text-muted-foreground">Loading courses…</span>
          </div>
        )}

        {/* Main content */}
        {!isInitialLoading && !hasError && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Left Sidebar - Parent Categories (Level 1) */}
          <Card className="h-fit rounded-2xl border-border bg-card shadow-soft lg:sticky lg:top-24">
            <CardContent className="p-3">
              <div className="space-y-1">
                {/* Most Popular */}
                <button
                  onClick={() => handleParentChange(undefined)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-colors ${
                    !selectedParentId
                      ? "bg-primary text-primary-foreground font-semibold"
                      : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  Most popular
                </button>

                {categoriesHierarchy?.map((category) => {
                  const isBoard = category.name.toLowerCase().includes('board exam');
                  const displayName = isBoard || category.name.toLowerCase().includes('coming soon')
                    ? category.name
                    : `${category.name} (Coming Soon)`;
                  return (
                    <button
                      key={category.id}
                      onClick={() => handleParentChange(category.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-colors ${
                        selectedParentId === category.id
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <CategoryIcon icon={category.icon} alt={category.name} size="sm" />
                        {displayName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Right Content - Filters + Courses */}
          <div className="lg:col-span-3 space-y-4">
            {/* Sub-category Filter (Level 2) - Shows when parent is selected */}
            {selectedParentId && subCategories.length > 0 && (
              <Card className="border-0 bg-transparent shadow-none">
                <CardContent className="p-0">
                  <div className="w-full whitespace-nowrap overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <div className="flex gap-2 pb-2">
                      <Badge
                        variant={!selectedSubCategoryId ? "default" : "outline"}
                        className="cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap border-border hover:bg-secondary hover:text-foreground"
                        onClick={() => handleSubCategoryChange(undefined)}
                      >
                        All
                      </Badge>
                      {subCategories.map((subCat) => (
                        <Badge
                          key={subCat.id}
                          variant={selectedSubCategoryId === subCat.id ? "default" : "outline"}
                          className="cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap border-border hover:bg-secondary hover:text-foreground"
                          onClick={() => handleSubCategoryChange(subCat.id)}
                        >
                          {subCat.icon && <CategoryIcon icon={subCat.icon} size="sm" className="mr-1" />}
                          {subCat.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Sub-sub-category Filter (Level 3) - Shows when sub-category is selected */}
            {selectedSubCategoryId && subSubCategories.length > 0 && (
              <Card className="border-0 bg-transparent shadow-none">
                <CardContent className="p-0">
                  <div className="w-full whitespace-nowrap overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <div className="flex gap-2 pb-2">
                      <Badge
                        variant={!selectedSubSubCategoryId ? "secondary" : "outline"}
                        className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap border-border hover:bg-secondary hover:text-foreground"
                        onClick={() => handleSubSubCategoryChange(undefined)}
                      >
                        All {subCategories.find(c => c.id === selectedSubCategoryId)?.name}
                      </Badge>
                      {subSubCategories.map((subSubCat) => (
                        <Badge
                          key={subSubCat.id}
                          variant={selectedSubSubCategoryId === subSubCat.id ? "secondary" : "outline"}
                          className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap border-border hover:bg-secondary hover:text-foreground"
                          onClick={() => handleSubSubCategoryChange(subSubCat.id)}
                        >
                          {subSubCat.icon && <CategoryIcon icon={subSubCat.icon} size="sm" className="mr-1" />}
                          {subSubCat.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Course Cards Grid */}
            {paginatedCourses && paginatedCourses.length > 0 ? (
              <>
                {/* Course count indicator */}
                <div className="text-sm text-muted-foreground">
                  Showing {startIndex + 1}–{Math.min(endIndex, totalCourses)} of {totalCourses} courses
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
                  {paginatedCourses.map((course) => (
                    <Card key={course.id} className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover group overflow-hidden">
                      <Link to={`/course/${course.slug}`} className="block">
                        <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                          <CourseThumbnail
                            thumbnailUrl={(() => {
                              const ct = (course as any).course_thumbnails;
                              return Array.isArray(ct) ? ct[0]?.storage_url : ct?.storage_url;
                            })()}
                            alt={course.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          {course.is_coming_soon && (
                            <Badge className="absolute top-3 left-3 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground shadow-soft border-0">Coming soon</Badge>
                          )}
                          {course.price_inr === 0 && (
                            <Badge className="absolute top-3 right-3 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground border-0 hover:bg-accent">Free</Badge>
                          )}
                        </div>
                        <CardContent className="p-5">
                          <h3 className="text-lg font-semibold leading-snug mb-1.5 line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                            {course.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                            {course.short_description || ""}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                            {course.duration_months && (
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}
                              </div>
                            )}
                            {course.student_count > 0 && (
                              <div className="flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {course.student_count.toLocaleString()} enrolled
                              </div>
                            )}
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-border">
                            <div>
                              {course.price_inr > 0 ? (
                                <div className="flex items-center gap-2">
                                  <span className="text-xl font-semibold text-foreground [font-family:var(--font-display)]">₹{course.price_inr.toLocaleString()}</span>
                                  {course.original_price_inr && course.original_price_inr > course.price_inr && (
                                    <span className="text-xs text-muted-foreground line-through">
                                      ₹{course.original_price_inr.toLocaleString()}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="text-lg font-semibold text-accent">Free</span>
                              )}
                            </div>
                            <Button size="sm" variant="outline" className="rounded-full border-border">View details</Button>
                          </div>
                        </CardContent>
                      </Link>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mb-8">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full border-border bg-card shadow-soft hover:bg-secondary"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <div className="flex items-center gap-1">
                      {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                        let pageNum = i + 1;
                        if (totalPages > 5) {
                          if (currentPage > 3) {
                            pageNum = currentPage - 2 + i;
                          }
                          if (pageNum > totalPages) {
                            pageNum = totalPages - 4 + i;
                          }
                        }
                        return (
                          <Button
                            key={pageNum}
                            variant={currentPage === pageNum ? "default" : "outline"}
                            size="sm"
                            className={`rounded-full min-w-9${currentPage === pageNum ? "" : " border-border bg-card"}`}
                            onClick={() => setCurrentPage(pageNum)}
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full border-border bg-card shadow-soft hover:bg-secondary"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                <div className="flex justify-center">
                  <Button asChild variant="outline" size="lg" className="rounded-full border-border bg-card px-6">
                    <Link to="/programs">View all courses</Link>
                  </Button>
                </div>
              </>
            ) : (
              <Card className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
                <p className="text-sm text-muted-foreground mb-4">No courses in this category yet.</p>
                <Button asChild variant="outline" className="rounded-full border-border">
                  <Link to="/programs">Browse all courses</Link>
                </Button>
              </Card>
            )}
          </div>
          </div>
        )}
      </div>
    </section>
  );
};
