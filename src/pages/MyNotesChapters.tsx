import { inBatches } from '../lib/batchIn';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  BookMarked,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Loader2,
  LoaderCircle,
  Maximize2,
  Minimize2,
  Trash2,
} from 'lucide-react';
import { SEOHead } from '@/components/SEO';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { BottomNav } from '@/components/mobile/BottomNav';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useCourseSubjects } from '@/hooks/useCourseSubjects';
import { useEnrolledCoursesWithCategories } from '@/hooks/useEnrolledCoursesWithCategories';
import { useIsMobile } from '@/hooks/use-mobile';
import { useSubjectChapters } from '@/hooks/useSubjectNotes';
import { supabase } from '@/integrations/supabase/client';

const SEO_TITLE = 'My Notes | Lumora';

const getAggregatedJobId = (subjectId: string, chapterId: string) =>
  `notebook-${subjectId}-${chapterId}`;

const getStorageKey = (subjectId: string, chapterId: string, userId: string) =>
  `lumora:my-notes:${userId}:${subjectId}:${chapterId}`;

const formatTopicSections = (content: string) =>
  content
    .replace(/^---\s*(.+?)\s*---$/gm, 'Topic: $1')
    .replace(/^(Topic:[^\n]+)\n+(?=\S)/gm, '$1\n\n\n');

type SaveStatus = 'local' | 'loading' | 'saving' | 'saved' | 'error';

const MyNotesChapters = () => {
  const { courseId, subjectId } = useParams<{
    courseId: string;
    subjectId: string;
  }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isMobile = useIsMobile();
  const { user } = useAuth();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const notebookRef = useRef<HTMLElement>(null);
  const saveTimerRef = useRef<number | null>(null);
  const latestNotesRef = useRef('');
  const hasLocalChangesRef = useRef(false);
  const persistNoteRef = useRef<(content: string) => Promise<void>>(async () => {});

  const { data: enrolledCourses = [] } = useEnrolledCoursesWithCategories();
  const { data: subjects, isLoading: subjectsLoading } = useCourseSubjects(courseId);
  const { data: chapters, isLoading: chaptersLoading } = useSubjectChapters(subjectId);

  const course = useMemo(
    () => enrolledCourses.find((item) => item.id === courseId),
    [enrolledCourses, courseId],
  );

  const currentSubject = useMemo(() => {
    if (!subjects) return null;
    const index = subjects.findIndex(
      (item: any) => (item.subject?.id || item.subject_id) === subjectId,
    );
    if (index < 0) return null;

    const subject = subjects[index];
    return {
      name: subject.subject?.name || 'Unknown',
      thumbnail: subject.subject?.thumbnail_url,
      displayOrder: subject.display_order ?? index,
    };
  }, [subjects, subjectId]);

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [notes, setNotes] = useState('');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('local');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const activeChapter = chapters?.[activeChapterIndex];

  useEffect(() => {
    if (chapters?.length) setActiveChapterIndex(0);
  }, [subjectId, chapters]);

  const storageKey = useMemo(
    () =>
      user
        ? getStorageKey(
            subjectId || '',
            chapters?.[activeChapterIndex]?.id || '',
            user.id,
          )
        : '',
    [user, subjectId, chapters, activeChapterIndex],
  );

  const persistNote = useCallback(
    async (content: string) => {
      if (!user || !subjectId || !activeChapter) {
        setSaveStatus('local');
        return;
      }

      setSaveStatus('saving');
      const syntheticJobId = getAggregatedJobId(subjectId, activeChapter.id);
      const { error } = await supabase.from('student_lecture_notes').upsert(
        {
          student_id: user.id,
          job_id: syntheticJobId,
          subject_id: subjectId,
          chapter_id: activeChapter.id,
          topic_id: null,
          content,
        },
        {
          onConflict: 'student_id,job_id,subject_id,chapter_id,topic_id',
        },
      );

      if (error) {
        console.error('[MyNotesChapters] autosave failed', error);
        setSaveStatus('error');
        return;
      }

      hasLocalChangesRef.current = false;
      setSaveStatus('saved');
    },
    [user, subjectId, activeChapter],
  );

  persistNoteRef.current = persistNote;

  const scheduleSave = useCallback(
    (content: string) => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      setSaveStatus(user ? 'saving' : 'local');
      saveTimerRef.current = window.setTimeout(() => {
        void persistNote(content);
      }, 450);
    },
    [user, persistNote],
  );

  const updateNotes = useCallback(
    (value: string) => {
      setNotes(value);
      latestNotesRef.current = value;
      hasLocalChangesRef.current = true;
      try {
        localStorage.setItem(storageKey, value);
      } catch {
        // Local storage is a best-effort fallback.
      }
      scheduleSave(value);
    },
    [storageKey, scheduleSave],
  );

  useEffect(() => {
    if (!activeChapter) return;

    let cancelled = false;
    hasLocalChangesRef.current = false;
    setSaveStatus(user ? 'loading' : 'local');

    let cached = '';
    try {
      cached = localStorage.getItem(storageKey) || '';
    } catch {
      cached = '';
    }

    const loadNote = async () => {
      if (!user || !subjectId) {
        setNotes(cached);
        latestNotesRef.current = cached;
        setSaveStatus('local');
        return;
      }

      const syntheticJobId = getAggregatedJobId(subjectId, activeChapter.id);
      const [{ data: aggregateNote }, { data: topicNotes }] = await Promise.all([
        supabase
          .from('student_lecture_notes')
          .select('content, updated_at')
          .eq('student_id', user.id)
          .eq('job_id', syntheticJobId)
          .eq('subject_id', subjectId)
          .eq('chapter_id', activeChapter.id)
          .maybeSingle(),
        supabase
          .from('student_lecture_notes')
          .select('content, topic_id, updated_at')
          .eq('student_id', user.id)
          .eq('subject_id', subjectId)
          .eq('chapter_id', activeChapter.id)
          .not('topic_id', 'is', null)
          .order('updated_at', { ascending: true }),
      ]);

      if (cancelled) return;

      const latestTopicUpdate = Math.max(
        0,
        ...(topicNotes || []).map((note) => new Date(note.updated_at).getTime()),
      );
      const aggregateUpdate = aggregateNote?.updated_at
        ? new Date(aggregateNote.updated_at).getTime()
        : 0;
      const shouldRebuildFromTopics =
        !!topicNotes?.length && (!aggregateNote?.content || latestTopicUpdate > aggregateUpdate);

      if (aggregateNote?.content && !shouldRebuildFromTopics) {
        const normalizedContent = formatTopicSections(aggregateNote.content);
        setNotes(normalizedContent);
        latestNotesRef.current = normalizedContent;
        try {
          localStorage.setItem(storageKey, normalizedContent);
        } catch {
          // Local storage is a best-effort fallback.
        }
        setSaveStatus('saved');
        return;
      }

      if (topicNotes?.length) {
        const topicIds = topicNotes
          .map((note) => note.topic_id)
          .filter((id): id is string => !!id);
        const topics = await inBatches(topicIds, async (chunk) => {
          const { data } = await supabase.from('subject_topics').select('id, title').in('id', chunk);
          return data;
        });

        const topicMap = new Map<string, string>();
        (topics || []).forEach((topic) => topicMap.set(topic.id, topic.title));
        const existingAggregate = formatTopicSections(aggregateNote?.content || '').trim();
        const notesByTopic = new Map<string, string[]>();
        topicNotes.forEach((note) => {
          const noteContent = note.content.trim();
          if (!noteContent || existingAggregate.includes(noteContent)) return;
          const topicId = note.topic_id || 'unassigned';
          const existing = notesByTopic.get(topicId) || [];
          existing.push(noteContent);
          notesByTopic.set(topicId, existing);
        });
        const newTopicSections = Array.from(notesByTopic.entries())
          .map(([topicId, topicContents]) => {
            const topicTitle = topicMap.get(topicId) || 'Lecture notes';
            return `Topic: ${topicTitle}\n\n\n${topicContents.join('\n\n')}`;
          });
        const aggregated = [existingAggregate, ...newTopicSections]
          .filter(Boolean)
          .join('\n\n');

        setNotes(aggregated);
        latestNotesRef.current = aggregated;
        try {
          localStorage.setItem(storageKey, aggregated);
        } catch {
          // Local storage is a best-effort fallback.
        }
        setSaveStatus('saved');
        void persistNote(aggregated);
        return;
      }

      setNotes(cached);
      latestNotesRef.current = cached;
      setSaveStatus(cached ? 'saved' : 'local');
    };

    void loadNote();
    return () => {
      cancelled = true;
    };
  }, [activeChapter?.id, subjectId, user, storageKey, persistNote]);

  useEffect(
    () => () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
      if (hasLocalChangesRef.current) {
        void persistNoteRef.current(latestNotesRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const syncFullscreenState = () => {
      setIsFullscreen(document.fullscreenElement === notebookRef.current);
    };
    document.addEventListener('fullscreenchange', syncFullscreenState);
    return () => document.removeEventListener('fullscreenchange', syncFullscreenState);
  }, []);

  useEffect(() => {
    if (!isFullscreen || document.fullscreenElement) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFullscreen]);

  const saveLabel = {
    local: 'Saved on this device',
    loading: 'Loading your notes...',
    saving: 'Saving...',
    saved: 'Saved',
    error: 'Saved on this device. We\'ll sync it soon.',
  }[saveStatus];

  const clearNotes = async () => {
    if (!activeChapter || isClearing) return;

    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }

    setIsClearing(true);
    setSaveStatus('saving');

    if (user && subjectId) {
      const { error } = await supabase
        .from('student_lecture_notes')
        .delete()
        .eq('student_id', user.id)
        .eq('subject_id', subjectId)
        .eq('chapter_id', activeChapter.id);

      if (error) {
        console.error('[MyNotesChapters] clear failed', error);
        setSaveStatus('error');
        setIsClearing(false);
        return;
      }
    }

    setNotes('');
    latestNotesRef.current = '';
    hasLocalChangesRef.current = false;
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Local storage is a best-effort fallback.
    }

    setSaveStatus(user ? 'saved' : 'local');
    setIsClearing(false);
    void queryClient.invalidateQueries({ queryKey: ['subject-note-counts'] });
    void queryClient.invalidateQueries({ queryKey: ['subject-notes', subjectId, user?.id] });
  };

  const goToChapter = (index: number) => {
    if (index < 0 || index >= (chapters?.length ?? 0)) return;
    setActiveChapterIndex(index);
    setNotes('');
    latestNotesRef.current = '';
  };

  const isNotebookReady =
    !subjectsLoading && !chaptersLoading && !!activeChapter && !!chapters;
  const wordCount = useMemo(
    () => notes.trim().split(/\s+/).filter(Boolean).length,
    [notes],
  );
  const saveStatusClass =
    saveStatus === 'saved'
      ? 'bg-success/15 text-success'
      : saveStatus === 'saving' || saveStatus === 'loading'
        ? 'bg-secondary text-accent'
        : saveStatus === 'error'
          ? 'bg-warning/20 text-foreground'
          : 'bg-muted text-muted-foreground';

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    if (isFullscreen) {
      setIsFullscreen(false);
      return;
    }

    try {
      await notebookRef.current?.requestFullscreen();
    } catch {
      setIsFullscreen(true);
    }
  };

  return (
    <>
      <SEOHead
        title={`${currentSubject?.name || 'Notes'} | My Notes | Lumora`}
        description={SEO_TITLE}
      />
      {!isMobile && <DashboardHeader />}

      <main
        ref={notebookRef}
        className={`min-h-[calc(100vh-64px)] bg-background text-foreground [&:fullscreen]:overflow-auto [&:fullscreen]:bg-background ${
          isFullscreen ? 'fixed inset-0 z-[10000] h-screen overflow-auto' : ''
        }`}
      >
        {!isNotebookReady ? (
          <div className="grid min-h-[70vh] place-items-center">
            <div className="text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              <p className="mt-3 text-sm text-muted-foreground">
                Opening your notebook...
              </p>
            </div>
          </div>
        ) : (
          <div className="grid min-h-[calc(100vh-64px)] lg:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="hidden lg:flex lg:flex-col sticky top-0 h-[calc(100vh-64px)] overflow-y-auto border-r border-border bg-card px-5 py-6">
              <div>
                <button
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => navigate(`/my-notes/${courseId}`)}
                >
                  <ArrowLeft size={14} />
                  Back to subjects
                </button>
                <h1 className="mt-4 text-3xl font-semibold leading-tight">{currentSubject?.name}</h1>
                <p className="text-sm text-muted-foreground mt-1">{course?.name}</p>
              </div>
              <div className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Chapters
              </div>
              <div className="space-y-1">
                {chapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    className={`grid w-full grid-cols-[32px_1fr] items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-secondary transition ${
                      index === activeChapterIndex ? 'bg-primary text-primary-foreground shadow-soft' : ''
                    }`}
                    onClick={() => goToChapter(index)}
                  >
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full text-xs font-semibold ${
                        index === activeChapterIndex
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {chapter.chapter_number}
                    </span>
                    <strong className="font-medium leading-snug">{chapter.title}</strong>
                  </button>
                ))}
              </div>
            </aside>

            <section className="flex min-w-0 flex-col">
              <div className="sticky top-0 z-[5] grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur md:px-8">
                <div>
                  <button
                    className="flex-shrink-0 md:hidden rounded-full p-1.5 hover:bg-muted"
                    onClick={() => navigate(`/my-notes/${courseId}`)}
                    aria-label="Back to subjects"
                  >
                    <ArrowLeft size={19} />
                  </button>
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg md:text-2xl font-semibold truncate">
                    Chapter {activeChapter.chapter_number}: {activeChapter.title}
                  </h2>
                  <p className="text-xs text-muted-foreground truncate">
                    {currentSubject?.name} / {course?.name}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${saveStatusClass}`}
                    title={saveLabel}
                  >
                    {saveStatus === 'saving' || saveStatus === 'loading' ? (
                      <LoaderCircle size={14} className="animate-spin" />
                    ) : saveStatus === 'saved' ? (
                      <Check size={14} />
                    ) : (
                      <Cloud size={14} />
                    )}
                    <span className="hidden sm:inline">{saveLabel}</span>
                  </div>
                  <button
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm hover:bg-secondary"
                    onClick={() => void toggleFullscreen()}
                    title={isFullscreen ? 'Leave focus mode' : 'Focus mode'}
                    aria-label={isFullscreen ? 'Leave focus mode' : 'Focus mode'}
                  >
                    {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                    <span className="hidden xl:inline">{isFullscreen ? 'Exit' : 'Focus'}</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto px-4 py-3 lg:hidden [scrollbar-width:none]">
                {chapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                      index === activeChapterIndex
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border bg-card'
                    }`}
                    onClick={() => goToChapter(index)}
                  >
                    {chapter.chapter_number}. {chapter.title}
                  </button>
                ))}
              </div>

              <div className="flex-1 px-3 py-4 md:px-8 md:py-8">
                <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-soft border-l-4 border-l-primary">
                  <header className="flex items-center gap-3 border-b border-border px-5 py-4">
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-secondary text-accent">
                      <BookMarked size={18} />
                    </div>
                    <div className="min-w-0">
                      <strong className="block text-sm font-semibold">
                        {currentSubject?.name} - Chapter {activeChapter.chapter_number}
                      </strong>
                      <span className="block text-xs text-muted-foreground truncate">{activeChapter.title}</span>
                    </div>
                  </header>

                  <div className="px-5 py-4 md:px-8">
                    <textarea
                      ref={textareaRef}
                      value={notes}
                      onChange={(event) => updateNotes(event.target.value)}
                      placeholder="Write what you want to remember from this chapter..."
                      className="block min-h-[54vh] w-full resize-y bg-transparent bg-[linear-gradient(to_bottom,transparent_31px,hsl(var(--border))_31px)] bg-[length:100%_32px] text-base leading-8 text-foreground placeholder:text-muted-foreground focus:outline-none"
                      spellCheck
                    />
                  </div>

                  <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-5 py-3 text-xs text-muted-foreground">
                    <div className="flex gap-4">
                      <span>{wordCount} words</span>
                      <span>Saves as you type</span>
                    </div>
                    {notes && (
                      <button
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
                        onClick={() => void clearNotes()}
                        disabled={isClearing}
                      >
                        {isClearing ? (
                          <LoaderCircle size={13} className="animate-spin" />
                        ) : (
                          <Trash2 size={13} />
                        )}
                        {isClearing ? 'Clearing...' : 'Clear page'}
                      </button>
                    )}
                  </footer>
                </article>
              </div>

              <nav
                className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-3 pb-24 md:px-8 md:pb-10"
                aria-label="Chapter navigation"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  disabled={activeChapterIndex === 0}
                  onClick={() => goToChapter(activeChapterIndex - 1)}
                >
                  <ChevronLeft className="mr-1 h-4 w-4" />
                  <span className="sm:hidden">Previous</span>
                  <span className="hidden sm:inline">Previous chapter</span>
                </Button>
                <span className="text-sm text-muted-foreground">
                  Chapter {activeChapterIndex + 1} of {chapters.length}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  disabled={activeChapterIndex === chapters.length - 1}
                  onClick={() => goToChapter(activeChapterIndex + 1)}
                >
                  <span className="sm:hidden">Next</span>
                  <span className="hidden sm:inline">Next chapter</span>
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </nav>
            </section>
          </div>
        )}
      </main>

      {isMobile && <BottomNav />}
    </>
  );
};

export default MyNotesChapters;
