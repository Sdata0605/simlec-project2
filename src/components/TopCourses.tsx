import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, ChevronLeft, ChevronRight, ArrowRight, AlertCircle, RefreshCw, Loader2 } from "lucide-react";
import { useState } from "react";
import { useFeaturedCourses } from "@/hooks/useFeaturedCourses";
import { useNavigate } from "react-router-dom";
import { CourseThumbnail } from "@/components/ui/course-thumbnail";

interface TopCoursesProps {
  featuredCoursesData?: any[];
}

export const TopCourses = ({ featuredCoursesData }: TopCoursesProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  // Only fetch if no props provided (skip redundant query when data comes from parent)
  const shouldFetch = !Array.isArray(featuredCoursesData);
  const { data: fetchedCourses, isLoading, isError, refetch } = useFeaturedCourses('top_courses', shouldFetch);

  // Use props if available
  const featuredCourses = Array.isArray(featuredCoursesData)
    ? featuredCoursesData
    : Array.isArray(fetchedCourses)
      ? fetchedCourses
      : [];

  // Map database courses to display format
  const courses = featuredCourses.map(fc => ({
    id: fc.courses?.id || fc.course_id,
    title: fc.courses?.name || "Course",
    level: "Popular",
    rating: fc.courses?.rating ?? null,
    students: fc.courses?.student_count || 0,
    duration: null,
    price: fc.courses?.price_inr ?? null,
    originalPrice: fc.courses?.original_price_inr ?? null,
    instructor: fc.courses?.instructor_name || "Lumora Team",
    slug: fc.courses?.slug || "",
    isComingSoon: fc.courses?.is_coming_soon || false,
    thumbnailUrl: (() => {
      const ct = (fc.courses as any)?.course_thumbnails;
      return Array.isArray(ct) ? ct[0]?.storage_url : ct?.storage_url || null;
    })(),
  }));

  // Don't render if no courses after loading completes
  if (!isLoading && courses.length === 0) {
    return null;
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % courses.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + courses.length) % courses.length);
  };

  const visibleCourses = courses.length >= 3
    ? [
        courses[currentIndex],
        courses[(currentIndex + 1) % courses.length],
        courses[(currentIndex + 2) % courses.length],
      ]
    : courses;

  return (
    <section className="py-14 md:py-20 bg-background">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-8 md:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <Badge className="mb-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary border-0 hover:bg-primary/10">
              Top picks
            </Badge>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
              Top <span className="text-primary">courses</span>
            </h2>
            <p className="text-base text-muted-foreground">
              Courses for board exams and entrance tests. Prices are on each course.
            </p>
          </div>
        </div>

        {/* Error state */}
        {isError && (
          <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-2">Unable to load top courses</h3>
            <p className="text-sm text-muted-foreground mb-4">
              We're having trouble connecting. Please try again.
            </p>
            <Button className="rounded-full" onClick={() => refetch()}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Try again
            </Button>
          </div>
        )}

        {/* Loading state */}
        {isLoading && !featuredCourses && !isError && (
          <div className="flex items-center justify-center gap-3 py-20 min-h-[320px] text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span>Loading courses…</span>
          </div>
        )}

        {/* Main content */}
        {!isLoading && !isError && courses.length > 0 && (
        <div className="relative">
          {/* Navigation Buttons */}
          {courses.length > 3 && (
            <>
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous courses"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 rounded-full border-border bg-card shadow-soft hover:bg-secondary hidden md:flex"
                onClick={prevSlide}
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next courses"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 rounded-full border-border bg-card shadow-soft hover:bg-secondary hidden md:flex"
                onClick={nextSlide}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </>
          )}

          {/* Courses Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCourses.map((course, idx) => (
              <Card
                key={`${course.id}-${idx}`}
                className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover group overflow-hidden cursor-pointer animate-fade-in"
                onClick={() => navigate(`/course/${course.slug}`)}
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                  <CourseThumbnail
                    thumbnailUrl={course.thumbnailUrl}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {course.isComingSoon ? (
                    <Badge className="absolute top-3 left-3 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground shadow-soft border-0">
                      Coming soon
                    </Badge>
                  ) : (
                    <Badge className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground shadow-soft border-0">
                      {course.level}
                    </Badge>
                  )}
                </div>

                <CardContent className="p-5 space-y-3">
                  <h3 className="text-lg font-semibold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    by {course.instructor}
                  </p>

                  {course.students > 0 && (
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" />
                        {course.students.toLocaleString()} enrolled
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className="text-xl font-semibold text-foreground [font-family:var(--font-display)]">
                      {course.price == null ? "Price on request" : course.price === 0 ? "Free" : `₹${course.price.toLocaleString()}`}
                    </span>
                    <span className="text-sm font-medium text-primary">View course</span>
                  </div>
                </CardContent>

                <CardFooter className="px-5 pb-5 pt-0">
                  <Button className="w-full rounded-full group" onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/enroll/${course.slug}`);
                  }}>
                    Enrol now
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Mobile Navigation */}
          {courses.length > 3 && (
            <div className="flex justify-center gap-2 mt-8 md:hidden">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous courses"
                className="rounded-full border-border bg-card shadow-soft hover:bg-secondary"
                onClick={prevSlide}
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next courses"
                className="rounded-full border-border bg-card shadow-soft hover:bg-secondary"
                onClick={nextSlide}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          )}
        </div>
        )}
      </div>
    </section>
  );
};
