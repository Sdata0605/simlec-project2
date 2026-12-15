import { inBatches } from '../lib/batchIn';
import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  FileText,
  Layers3,
  NotebookTabs,
} from 'lucide-react';
import { SEOHead } from '@/components/SEO';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { Footer } from '@/components/Footer';
import { BottomNav } from '@/components/mobile/BottomNav';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/contexts/AuthContext';
import { useCourseSubjects } from '@/hooks/useCourseSubjects';
import { useEnrolledCoursesWithCategories } from '@/hooks/useEnrolledCoursesWithCategories';
import { useIsMobile } from '@/hooks/use-mobile';
import { supabase } from '@/integrations/supabase/client';

const SEO_TITLE = 'My Notes | Lumora';
const SEO_DESCRIPTION = 'Choose a subject notebook';

const useSubjectNoteCounts = (
  subjectIds: string[] | undefined,
  studentId: string | undefined,
) =>
  useQuery({
    queryKey: ['subject-note-counts', subjectIds?.join(',') ?? null, studentId],
    queryFn: async () => {
      if (!subjectIds?.length || !studentId) return {};

      const subjectRows = await inBatches(subjectIds, async (chunk) => {
        const { data, error } = await supabase
          .from('student_lecture_notes')
          .select('subject_id')
          .eq('student_id', studentId)
          .in('subject_id', chunk);
        if (error) throw error;
        return data;
      });

      return (subjectRows || []).reduce<Record<string, number>>((counts, row) => {
        counts[row.subject_id] = (counts[row.subject_id] || 0) + 1;
        return counts;
      }, {});
    },
    enabled: !!subjectIds?.length && !!studentId,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

const MyNotesSubjects = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { user } = useAuth();
  const { data: enrolledCourses = [] } = useEnrolledCoursesWithCategories();
  const { data: subjects = [], isLoading } = useCourseSubjects(courseId);

  const course = useMemo(
    () => enrolledCourses.find((item) => item.id === courseId),
    [enrolledCourses, courseId],
  );

  const subjectIds = useMemo(
    () =>
      subjects
        .map((item: any) => item.subject?.id || item.subject_id)
        .filter(Boolean) as string[],
    [subjects],
  );

  const { data: noteCounts = {} } = useSubjectNoteCounts(subjectIds, user?.id);
  const totalNotes = Object.values(noteCounts).reduce((sum, count) => sum + count, 0);

  const openSubject = (subject: any) => {
    const id = subject.subject?.id || subject.subject_id;
    navigate(`/my-notes/${courseId}/${id}`);
  };

  return (
    <>
      <SEOHead title={SEO_TITLE} description={SEO_DESCRIPTION} />
      {!isMobile && <DashboardHeader />}

      <main className="min-h-[calc(100vh-64px)] bg-background">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10 space-y-8">
          <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-10 shadow-soft grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/10"
            />
            <div className="relative">
              <button
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4"
                onClick={() => navigate('/my-notes')}
              >
                <ArrowLeft size={14} />
                All courses
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                <NotebookTabs size={14} />
                Subjects
              </div>
              <h1 className="mt-4 text-3xl md:text-5xl font-semibold text-foreground">
                {course?.name || 'Your subjects'}
              </h1>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Each subject has its own notebook, with a page for every chapter.
              </p>
            </div>
            <div
              className="relative rounded-2xl bg-primary text-primary-foreground px-6 py-5 text-center"
              aria-label={`${totalNotes} saved notes`}
            >
              <strong className="block text-4xl font-semibold">{isLoading ? '—' : totalNotes}</strong>
              <span className="text-sm">Notes saved</span>
            </div>
          </section>

          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Pick a subject</h2>
              <p className="text-muted-foreground">
                {isLoading
                  ? 'Loading subjects...'
                  : `${subjects.length} subject${subjects.length === 1 ? '' : 's'} in this course`}
              </p>
            </div>
          </div>

          {isLoading && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading subjects">
              {[0, 1, 2, 3].map((item) => (
                <div className="rounded-2xl overflow-hidden" key={item}>
                  <Skeleton className="h-full min-h-[220px] w-full" />
                </div>
              ))}
            </div>
          )}

          {!isLoading && subjects.length === 0 && (
            <section className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
              <div>
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-secondary text-accent">
                  <Layers3 size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground">No subjects yet</h3>
                <p className="text-muted-foreground">
                  This course has no subjects set up yet. Check back soon.
                </p>
              </div>
            </section>
          )}

          {!isLoading && subjects.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map((subject: any, index: number) => {
                const subjectId = subject.subject?.id || subject.subject_id;
                const subjectName = subject.subject?.name || 'Untitled subject';
                const noteCount = noteCounts[subjectId] ?? 0;

                return (
                  <article
                    key={subject.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-hover hover:border-primary/40 transition cursor-pointer focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => openSubject(subject)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') openSubject(subject);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="relative h-36 bg-muted">
                      {subject.subject?.thumbnail_url ? (
                        <img
                          src={subject.subject.thumbnail_url}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="grid h-full place-items-center bg-secondary text-accent">
                          <BookOpen size={48} />
                        </div>
                      )}
                      <span
                        className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                          noteCount > 0
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-card/90 text-muted-foreground'
                        }`}
                      >
                        <FileText size={12} />
                        {noteCount > 0
                          ? `${noteCount} note${noteCount === 1 ? '' : 's'}`
                          : 'Empty'}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                        Subject {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-xl font-semibold text-foreground">{subjectName}</h3>
                      <p className="text-sm text-muted-foreground">
                        Open the chapter list to read or add your notes.
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3 border-t border-border text-xs text-muted-foreground">
                        <span>{noteCount > 0 ? 'Notes saved' : 'No notes yet'}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary">
                          Open
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {!isMobile && <Footer />}
      {isMobile && <BottomNav />}
    </>
  );
};

export default MyNotesSubjects;
