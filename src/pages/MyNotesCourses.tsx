import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Clock3,
  LibraryBig,
  Sparkles,
} from 'lucide-react';
import { SEOHead } from '@/components/SEO';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/mobile/BottomNav';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useEnrolledCoursesWithCategories,
  type EnrolledCourse,
} from '@/hooks/useEnrolledCoursesWithCategories';
import { useIsMobile } from '@/hooks/use-mobile';

const SEO_TITLE = 'My Notes | Lumora';
const SEO_DESCRIPTION = 'Access and organize your course notes';

const MyNotesCourses = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { data: enrolledCourses = [], isLoading } = useEnrolledCoursesWithCategories();

  const openCourse = (course: EnrolledCourse) => {
    navigate(`/my-notes/${course.id}`);
  };

  return (
    <>
      <SEOHead title={SEO_TITLE} description={SEO_DESCRIPTION} />
      {!isMobile && <DashboardHeader />}

      <main className="min-h-[calc(100vh-64px)] bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10 space-y-8">
          <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-10 shadow-soft grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10"
            />
            <div>
              <button
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4"
                onClick={() => navigate('/dashboard')}
              >
                <ArrowLeft size={14} />
                Back to dashboard
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                <Sparkles size={14} />
                My notes
              </div>
              <h1 className="mt-3 text-3xl md:text-5xl font-semibold leading-tight">All your notes, one shelf.</h1>
              <p className="mt-3 max-w-xl text-base text-muted-foreground">
                Pick up the notes you wrote in class. They're sorted by course, subject and chapter.
              </p>
            </div>
            <div
              className="rounded-2xl bg-accent text-accent-foreground px-6 py-5 text-center min-w-[9rem]"
              aria-label={`${enrolledCourses.length} courses`}
            >
              <strong className="block text-4xl font-semibold [font-family:var(--font-display)]">
                {isLoading ? '—' : enrolledCourses.length}
              </strong>
              <span className="text-xs uppercase tracking-wide opacity-90">Courses</span>
            </div>
          </section>

          <div>
            <h2 className="text-2xl font-semibold">Your courses</h2>
            <p className="text-sm text-muted-foreground">Open a course to see its subject notebooks.</p>
          </div>

          {isLoading && (
            <div className="grid gap-5 sm:grid-cols-2" aria-label="Loading courses">
              {[0, 1, 2, 3].map((item) => (
                <div className="rounded-2xl overflow-hidden" key={item}>
                  <Skeleton className="h-full min-h-[220px] w-full" />
                </div>
              ))}
            </div>
          )}

          {!isLoading && enrolledCourses.length === 0 && (
            <section className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <div>
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-secondary text-accent">
                  <LibraryBig size={32} />
                </div>
                <h3 className="text-xl font-semibold">No notebooks yet</h3>
                <p className="text-muted-foreground">
                  Join a course and a notebook for it will show up here.
                </p>
                <Button className="mt-4 rounded-full" onClick={() => navigate('/programs')}>
                  Browse courses
                </Button>
              </div>
            </section>
          )}

          {!isLoading && enrolledCourses.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              {enrolledCourses.map((course) => (
                <article
                  key={course.id}
                  className="group grid grid-cols-1 md:grid-cols-[40%_1fr] overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:shadow-hover hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer min-h-[220px]"
                  onClick={() => openCourse(course)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') openCourse(course);
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div className="relative h-40 md:h-auto bg-muted">
                    {course.thumbnail_url ? (
                      <img src={course.thumbnail_url} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="grid h-full place-items-center bg-secondary text-accent">
                        <BookOpen size={48} />
                      </div>
                    )}
                    {course.parentCategoryName && (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur">
                        <LibraryBig size={12} />
                        {course.parentCategoryName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 p-5">
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">Course</span>
                    <h3 className="text-xl font-semibold leading-snug">{course.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {course.short_description || 'Open it to see your subject notebooks.'}
                    </p>

                    <div className="mt-auto h-1.5 w-full rounded-full bg-muted" aria-label={`${course.progress}% complete`}>
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${Math.max(2, course.progress)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {course.progress > 0 ? `${course.progress}% done` : 'Not started yet'}
                      </span>
                      {course.duration_months ? (
                        <span className="inline-flex items-center gap-1">
                          <Clock3 size={12} />
                          {course.duration_months} months
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-accent group-hover:text-primary">
                          Open
                          <ArrowUpRight size={14} />
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      {!isMobile && <Footer />}
      {isMobile && <BottomNav />}
    </>
  );
};

export default MyNotesCourses;
