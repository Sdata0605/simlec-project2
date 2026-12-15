import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, ChevronRight, GraduationCap, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useFeaturedCourses } from "@/hooks/useFeaturedCourses";
import { useNavigate, Link } from "react-router-dom";
import { CourseThumbnail } from "@/components/ui/course-thumbnail";

interface BestsellersSectionProps {
  featuredCoursesData?: any[];
}

export const BestsellersSection = ({ featuredCoursesData }: BestsellersSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  // Only fetch if no props provided (skip redundant query when data comes from parent)
  const shouldFetch = !Array.isArray(featuredCoursesData);
  const { data: fetchedCourses, isLoading, isError, refetch } = useFeaturedCourses('bestsellers', shouldFetch);

  // Use props if available
  const featuredCourses = Array.isArray(featuredCoursesData)
    ? featuredCoursesData
    : Array.isArray(fetchedCourses)
      ? fetchedCourses
      : [];

  // Memoize course mapping to prevent recreation on every render
  const bestsellerCourses = useMemo(() =>
    featuredCourses.map(fc => ({
      id: fc.courses?.id || fc.course_id,
      title: fc.courses?.name || "Course",
      instructor: fc.courses?.instructor_name || "Lumora Team",
      instructorRole: "Expert",
      rating: fc.courses?.rating ?? null,
      students: fc.courses?.student_count || 0,
      duration: null,
      price: fc.courses?.price_inr ?? null,
      originalPrice: fc.courses?.original_price_inr ?? null,
      slug: fc.courses?.slug || "",
      isComingSoon: fc.courses?.is_coming_soon || false,
      thumbnailUrl: (() => {
        const ct = (fc.courses as any)?.course_thumbnails;
        return Array.isArray(ct) ? ct[0]?.storage_url : ct?.storage_url || null;
      })(),
    })) || [],
    [featuredCourses]
  );

  // Don't render if no courses after loading completes
  if (!isLoading && bestsellerCourses.length === 0) {
    return null;
  }

  return (
    <section className="py-14 md:py-20 relative overflow-hidden bg-secondary/40 border-y border-border">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 relative">
        {/* Error state */}
        {isError && (
          <div className="text-center py-12">
            <p className="text-sm text-muted-foreground mb-4">Unable to load bestsellers. Please try again.</p>
            <Button variant="outline" className="rounded-full border-border bg-card" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        )}

        {/* Loading state */}
        {isLoading && !featuredCourses && !isError && (
          <div className="flex items-center justify-center gap-3 py-20 min-h-[320px] text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span>Loading bestsellers…</span>
          </div>
        )}

        {/* Main content */}
        {!isLoading && !isError && bestsellerCourses.length > 0 && (
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
          {/* Left Content */}
          <div className="space-y-5 text-foreground">
            <Badge className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent border-0 hover:bg-accent/10">
              <Star className="w-3.5 h-3.5 mr-1.5" />
              Bestsellers
            </Badge>

            <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-foreground">
              Our bestseller list
            </h2>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
              Featured courses to start with. Open one to see the lessons, tests and price.
            </p>

            <Button
              size="lg"
              className="rounded-full px-6 shadow-soft group"
              onClick={() => navigate('/programs')}
            >
              See all courses
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right Carousel */}
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {bestsellerCourses.map((course) => (
                  <div key={course.id} className="w-full flex-shrink-0 px-1">
                    <Link to={`/course/${course.slug}`} className="block">
                    <Card
                      className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover group overflow-hidden"
                    >
                      {/* Course Image */}
                      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                         <CourseThumbnail
                           thumbnailUrl={course.thumbnailUrl}
                          alt={course.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                         />
                        {course.isComingSoon && (
                          <Badge className="absolute top-3 left-3 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground shadow-soft border-0">
                            Coming soon
                          </Badge>
                        )}
                        <Badge className="absolute top-3 right-3 left-auto rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground border-0">
                          Bestseller
                        </Badge>
                      </div>

                      <CardContent className="p-5 md:p-6 space-y-4">
                        {/* Course Title */}
                        <h3 className="text-lg font-semibold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                          {course.title}
                        </h3>

                        {/* Instructor */}
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-semibold">
                            {course.instructor.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{course.instructor}</p>
                            <p className="text-xs text-muted-foreground">Instructor</p>
                          </div>
                        </div>

                        {/* Students */}
                        {course.students > 0 && (
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            {course.students.toLocaleString()} enrolled
                          </div>
                        )}

                        {/* Price */}
                        <div className="pt-4 border-t border-border flex items-center justify-between">
                          <span className="text-xl font-semibold text-foreground [font-family:var(--font-display)]">
                            {course.price == null ? "Price on request" : course.price === 0 ? "Free" : `₹${course.price.toLocaleString()}`}
                          </span>
                          <span className="text-sm font-medium text-primary">View course</span>
                        </div>
                      </CardContent>
                    </Card>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {bestsellerCourses.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === index ? "bg-primary w-8" : "bg-foreground/20 w-2 hover:bg-foreground/40"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
