import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SEOHead } from '@/components/SEO';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Clock, Home, ChevronRight, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useEnrolledCoursesWithCategories } from '@/hooks/useEnrolledCoursesWithCategories';
import { useIsChecker } from '@/hooks/useIsChecker';
import { useCheckerAllCourses } from '@/hooks/useCheckerAllCourses';
import { useIsMobile } from '@/hooks/use-mobile';
import { BottomNav } from '@/components/mobile/BottomNav';
import { format } from 'date-fns';
import { mcLog, getNavType, installBFCacheProbes } from '@/lib/debug/myCoursesLogger';

interface CategoryTab {
  id: string;
  name: string;
  icon: string | null;
}

const MyCourses = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { isChecker, isLoading: checkerLoading } = useIsChecker();
  const { data: enrolledCourses, isLoading: enrolledLoading } = useEnrolledCoursesWithCategories();
  const { data: allCourses, isLoading: allCoursesLoading } = useCheckerAllCourses(isChecker);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const coursesData = isChecker ? allCourses : enrolledCourses;
  const isLoading = (checkerLoading || (isChecker ? allCoursesLoading : enrolledLoading)) && !coursesData;

  // --- Strict logging (Step A diagnostic) ---
  const renderCount = useRef(0);
  renderCount.current += 1;
  const mountedAt = useRef<number>(0);

  useEffect(() => {
    installBFCacheProbes();
    mountedAt.current = performance.now();
    mcLog('MyCourses', 'mount', {
      navType: getNavType(),
      referrer: document.referrer || null,
      isMobile,
      url: location.pathname,
    });
    return () => {
      mcLog('MyCourses', 'unmount', {
        elapsedMs: Math.round(performance.now() - mountedAt.current),
        renderCount: renderCount.current,
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  mcLog('MyCourses', 'render', {
    n: renderCount.current,
    isLoading,
    coursesCount: coursesData?.length ?? null,
    isChecker,
  });

  const enrolledCategories = useMemo(() => {
    if (!coursesData) return [];
    const categoryMap = new Map<string, CategoryTab>();
    for (const course of coursesData) {
      if (course.parentCategoryId && !categoryMap.has(course.parentCategoryId)) {
        categoryMap.set(course.parentCategoryId, {
          id: course.parentCategoryId,
          name: course.parentCategoryName || 'Unknown',
          icon: course.parentCategoryIcon,
        });
      }
    }
    return Array.from(categoryMap.values());
  }, [coursesData]);

  const filteredCourses = useMemo(() => {
    if (!coursesData) return [];
    if (selectedCategory === 'all') return coursesData;
    return coursesData.filter(c => c.parentCategoryId === selectedCategory);
  }, [coursesData, selectedCategory]);

  const handleCourseClick = (course: { id: string }) => {
    navigate(`/learning/${course.id}`);
  };

  if (isMobile) {
    return (
      <>
        <SEOHead title="My Courses | Lumora" description="View and continue your enrolled courses" />
        <div className="min-h-screen bg-background pb-24">
          {/* Mobile Header */}
          <div className="bg-gradient-hero border-b border-border rounded-b-3xl px-5 pt-12 pb-6 text-foreground">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-card border border-border"
                aria-label="Go back"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Learning</p>
                <h1 className="text-2xl font-semibold">My courses</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {isLoading ? 'Loading your courses...' : `${filteredCourses.length} course${filteredCourses.length !== 1 ? 's' : ''} enrolled`}
                </p>
              </div>
            </div>
          </div>

          {/* Scrollable Category Pills */}
          <div className="px-4 py-4 overflow-x-auto scrollbar-hide">
            <div className="flex gap-2 w-max">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-primary font-medium text-primary-foreground'
                    : 'border border-border bg-card text-muted-foreground'
                }`}
              >
                All
              </button>
              {enrolledCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-primary font-medium text-primary-foreground'
                      : 'border border-border bg-card text-muted-foreground'
                  }`}
                >
                  {cat.icon && <span className="mr-1">{cat.icon}</span>}
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="px-4 grid grid-cols-2 gap-3">
            {isLoading && (
              [...Array(4)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-28 w-full" />
                  <div className="p-2.5 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-2 w-full" />
                    <Skeleton className="h-7 w-full rounded-md" />
                  </div>
                </Card>
              ))
            )}

            {!isLoading && filteredCourses.length === 0 && (
              <div className="col-span-2 rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-1">Nothing here yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {selectedCategory === 'all'
                    ? "You haven't joined a course yet. Find one that fits you."
                    : 'No courses in this category. Try another one.'}
                </p>
                <Button onClick={() => navigate('/programs')} size="sm" className="rounded-full">Browse programs</Button>
              </div>
            )}

            {!isLoading && filteredCourses.map((course) => (
              <Card
                key={course.id}
                className="rounded-2xl border border-border bg-card shadow-soft overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
                onClick={() => handleCourseClick(course)}
              >
                <div className="relative h-28 overflow-hidden bg-gradient-card">
                  {course.thumbnail_url ? (
                    <img src={course.thumbnail_url} alt={course.name} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center">
                      <BookOpen className="h-8 w-8 text-primary/40" />
                    </div>
                  )}
                  {!isChecker && (
                    <Badge className="absolute top-2 right-2 rounded-full bg-card/90 text-foreground border border-border text-[10px] px-1.5 py-0.5">
                      <CheckCircle className="h-2.5 w-2.5 mr-0.5 text-success" />
                      Enrolled
                    </Badge>
                  )}
                  {isChecker && (
                    <Badge className="absolute top-2 right-2 rounded-full bg-accent text-accent-foreground text-[10px] px-1.5 py-0.5">
                      Reviewer
                    </Badge>
                  )}
                  {course.parentCategoryName && (
                    <Badge variant="secondary" className="absolute top-2 left-2 rounded-full bg-card/90 text-foreground text-[10px] px-1.5 py-0.5">
                      {course.parentCategoryName}
                    </Badge>
                  )}
                </div>
                <CardContent className="p-3">
                  <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-1">{course.name}</h3>
                  {course.short_description && (
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mb-1.5">{course.short_description}</p>
                  )}
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground mb-2 flex-wrap">
                    {course.duration_months && (
                      <span className="flex items-center gap-0.5">
                        <Clock className="h-2.5 w-2.5" />
                        {course.duration_months}mo
                      </span>
                    )}
                    {!isChecker && (
                      <span className="flex items-center gap-0.5">
                        <BookOpen className="h-2.5 w-2.5" />
                        {format(new Date(course.enrolled_at), 'MMM yyyy')}
                      </span>
                    )}
                  </div>
                  <Button size="sm" className="w-full h-8 text-xs rounded-full" variant="default">
                    {isChecker ? 'Review' : course.progress > 0 ? 'Continue' : 'Start'} <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <BottomNav />
      </>
    );
  }

  return (
    <>
      <SEOHead title="My Courses | Lumora" description="View and continue your enrolled courses" />
      {!isChecker && <DashboardHeader />}

      <main className="min-h-screen bg-background text-foreground">
        {/* Hero Section */}
        <div className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10">
            {/* Breadcrumb */}
            {!isChecker && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <Home className="h-4 w-4" />
                  Home
                </Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-foreground font-medium">My Courses</span>
              </div>
            )}
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Learning</p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">My courses</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {"Jump back into the programs you're enrolled in."}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs + Count */}
        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
            <TabsList className="h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
              <TabsTrigger
                value="all"
                className="rounded-full border border-border bg-card px-4 py-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
              >
                All
              </TabsTrigger>
              {enrolledCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="rounded-full border border-border bg-card px-4 py-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
                >
                  {category.icon && <span className="mr-2">{category.icon}</span>}
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <p className="text-sm text-muted-foreground">
            {isLoading ? (
              'Loading your courses...'
            ) : (
              <>
                {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} enrolled
              </>
            )}
          </p>
        </div>

        <div className="container mx-auto max-w-6xl px-4 md:px-6 pb-16">
          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-48 w-full" />
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-2 w-full" />
                  </div>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && filteredCourses.length === 0 && (
            <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">Nothing here yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {selectedCategory === 'all'
                  ? "You haven't joined a course yet. Find one that fits you."
                  : 'No courses in this category. Try another one.'}
              </p>
              <Button onClick={() => navigate('/programs')} className="rounded-full">
                Browse programs
              </Button>
            </div>
          )}

          {!isLoading && filteredCourses.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course) => (
                <Card
                  key={course.id}
                  className="rounded-2xl border border-border bg-card shadow-soft transition-all hover:shadow-hover hover:-translate-y-0.5 h-full overflow-hidden flex flex-col cursor-pointer"
                  onClick={() => handleCourseClick(course)}
                >
                  <div className="relative h-44 overflow-hidden bg-gradient-card">
                    {course.thumbnail_url && (
                      <img src={course.thumbnail_url} alt={course.name} className="w-full h-full object-cover" loading="lazy" />
                    )}
                    {!isChecker ? (
                      <Badge className="absolute top-3 right-3 rounded-full bg-card/90 text-foreground border border-border">
                        <CheckCircle className="h-3 w-3 mr-1 text-success" />
                        Enrolled
                      </Badge>
                    ) : (
                      <Badge className="absolute top-3 right-3 rounded-full bg-accent text-accent-foreground">
                        Reviewer
                      </Badge>
                    )}
                    {course.parentCategoryName && (
                      <Badge variant="secondary" className="absolute top-3 left-3 rounded-full bg-card/90 text-foreground">
                        {course.parentCategoryName}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-5 flex flex-1 flex-col">
                    <h3 className="text-lg font-semibold text-foreground line-clamp-2">{course.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{course.short_description}</p>
                    <div className="mt-auto">
                      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground mb-4">
                        {course.duration_months && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}
                          </div>
                        )}
                        {!isChecker && (
                          <div className="flex items-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            Joined {format(new Date(course.enrolled_at), 'MMM dd, yyyy')}
                          </div>
                        )}
                      </div>
                      <Button className="w-full rounded-full" variant="default">
                        {isChecker ? 'Review content' : course.progress > 0 ? 'Continue learning' : 'Start learning'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default MyCourses;
