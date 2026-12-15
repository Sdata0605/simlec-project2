import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { goHome } from "@/lib/goHome";
import { SmartHeader } from "@/components/SmartHeader";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/mobile/BottomNav";
import { SEOHead } from "@/components/SEO";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCoursesByGoal } from "@/hooks/useExploreByGoalPublic";
import { useAdminCategories } from "@/hooks/useAdminCategories";
import { CategorySelector } from "@/components/admin/CategorySelector";
import { Users, Clock, Star, BookOpen } from "lucide-react";

const ExploreByGoal = () => {
  const { goalSlug } = useParams<{ goalSlug: string }>();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data, isLoading } = useCoursesByGoal(goalSlug, selectedCategory);
  const { data: categories } = useAdminCategories();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SmartHeader />
        <main className="flex-1">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8">
            <Skeleton className="h-12 w-64 mb-4" />
            <Skeleton className="h-6 w-96 mb-8" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-96 rounded-2xl" />
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <SmartHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10 flex justify-center">
            <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center max-w-md w-full">
              <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BookOpen className="h-6 w-6" />
              </span>
              <h3 className="text-base font-semibold text-foreground mb-2">We couldn't find this goal</h3>
              <p className="text-sm text-muted-foreground mb-6">
                The link may be old, or this goal is no longer listed.
              </p>
              <Button className="rounded-full" onClick={() => goHome(navigate)}>Back to home</Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { goal, courses } = data;

  return (
    <div className="min-h-screen flex flex-col bg-background pb-20 md:pb-0">
      <SEOHead
        title={`${goal.name} – Online Coaching & Courses`}
        description={goal.description || `Best online coaching for ${goal.name}. Live classes, video lectures, mock tests, AI doubt solver. Browse top courses for ${goal.name} preparation.`}
        keywords={`${goal.name}, ${goal.name} online coaching, ${goal.name} online classes, ${goal.name} preparation, ${goal.name} courses, online learning India`}
        canonicalUrl={goalSlug ? `https://lumora.example/explore/${goalSlug}` : undefined}
      />
      <SmartHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero border-b border-border rounded-b-3xl md:rounded-b-none">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Explore by goal</p>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground">{goal.name}</h1>
            {goal.description && (
              <p className="text-sm md:text-lg text-muted-foreground max-w-3xl">
                {goal.description}
              </p>
            )}
          </div>
        </section>

        {/* Filters and Courses */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 space-y-8">
            <div className="rounded-2xl border border-border bg-card shadow-soft p-4 md:p-5 max-w-md">
              <CategorySelector
                value={selectedCategory}
                onChange={setSelectedCategory}
                label="Filter by category"
                showAllOption
                allOptionLabel="All categories"
              />
            </div>

            {courses.length === 0 ? (
              <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
                <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  No courses for this goal yet{selectedCategory !== "all" && " in this category"}.
                </h3>
              </div>
            ) : (
              <>
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                    {courses.length} course{courses.length !== 1 ? "s" : ""} for this goal
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {courses.map((course: any) => (
                    <Card key={course.id} className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover overflow-hidden">
                      <Link to={`/course/${course.slug}`}>
                        <div className="aspect-video overflow-hidden bg-gradient-card relative">
                          {(course.course_thumbnails?.storage_url || course.thumbnail_url) && (
                            <img
                              src={course.course_thumbnails?.storage_url || course.thumbnail_url}
                              alt={course.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          )}
                          {course.is_coming_soon && (
                            <Badge className="absolute top-2 left-2 rounded-full bg-accent text-accent-foreground hover:bg-accent">Coming soon</Badge>
                          )}
                        </div>
                        <CardContent className="p-5 space-y-3">
                          <h3 className="text-lg font-semibold text-foreground line-clamp-2">
                            {course.name}
                          </h3>

                          {course.short_description && (
                            <p className="text-sm text-muted-foreground line-clamp-2 md:line-clamp-3">
                              {course.short_description}
                            </p>
                          )}

                          <div className="flex flex-wrap gap-2">
                            {course.course_subjects && (
                              <Badge variant="secondary" className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                                <BookOpen className="h-3 w-3" />
                                {course.course_subjects.length} subject{course.course_subjects.length !== 1 ? "s" : ""}
                              </Badge>
                            )}
                            {course.duration_months && (
                              <Badge variant="outline" className="flex items-center gap-1 rounded-full border-border">
                                <Clock className="h-3 w-3" />
                                {course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}
                              </Badge>
                            )}
                            {course.student_count > 0 && (
                              <Badge variant="outline" className="flex items-center gap-1 rounded-full border-border">
                                <Users className="h-3 w-3" />
                                {course.student_count}
                              </Badge>
                            )}
                            {course.rating > 0 && (
                              <Badge variant="outline" className="flex items-center gap-1 rounded-full border-border">
                                <Star className="h-3 w-3 fill-primary text-primary" />
                                {course.rating}
                              </Badge>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-3 border-t border-border">
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-semibold text-foreground">
                                ₹{course.price_inr || 0}
                              </span>
                              {course.original_price_inr && course.original_price_inr > course.price_inr && (
                                <span className="text-sm text-muted-foreground line-through">
                                  ₹{course.original_price_inr}
                                </span>
                              )}
                              {course.price_inr > 0 && (
                                <span className="text-xs text-muted-foreground">incl. 18% GST</span>
                              )}
                            </div>
                            <Button size="sm" className="rounded-full text-xs md:text-sm">View course</Button>
                          </div>
                        </CardContent>
                      </Link>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default ExploreByGoal;
