import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useAIAssistantJob } from "@/contexts/AIAssistantJobContext";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CheckCircle, Circle, Lock, AlertCircle, PanelLeftClose, PanelLeft, FolderOpen, ArrowLeft, BookOpen, BookMarked, ChevronRight, Video, Sparkles, ClipboardList, FileText, Target, BarChart3, HelpCircle, MessageCircleQuestion, Menu, Lightbulb, GraduationCap } from "lucide-react";


import { LearningSubjectBar } from "@/components/redesign/Learning/LearningSubjectBar";

import { AssignmentViewer } from "@/components/learning/AssignmentViewer";
import { RecordedVideos } from "@/components/learning/RecordedVideos";
import { AITeachingAssistant } from "@/components/learning/AITeachingAssistant";
import { openAskAI } from "@/lib/askAIStore";
import { PreviousYearPapers } from "@/components/learning/PreviousYearPapers";
import { PaperTestResults } from "@/components/learning/PaperTestResults";
import { DPPTab } from "@/components/learning/DPPTab";
import { DoubtsTab } from "@/components/learning/DoubtsTab";
import { CheckerQuestionsList } from "@/components/checker/CheckerQuestionsList";
import { QuestionsTab } from "@/components/learning/QuestionsTab";
import { SolutionsTab } from "@/components/learning/SolutionsTab";
import { PYQsStudentTab } from "@/components/learning/PYQsStudentTab";
import { NotesTab } from "@/components/learning/notes/NotesTab";
import { ImportantNotesTab } from "@/components/learning/notes/ImportantNotesTab";

import { LearningWelcome } from "@/components/redesign/Learning/LearningWelcome";
import { SEOHead } from "@/components/SEO";
import { useLearningCourse, useSubjectChapters } from "@/hooks/useLearningCourse";
import { useIsChecker } from "@/hooks/useIsChecker";
import { useCheckerCourseData } from "@/hooks/useCheckerCourseData";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { BottomNav } from "@/components/mobile/BottomNav";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useAuth } from "@/contexts/AuthContext";
import { useCourseFreeAccess, useCourseFreePreviewLimits } from "@/hooks/useCourseFreeAccess";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PurchaseRequiredDialog } from "@/components/course/PurchaseRequiredDialog";
import { QuotaExhaustedDialog } from "@/components/course/QuotaExhaustedDialog";
import { refreshLearningResults } from "@/lib/refreshLearningResults";


interface PreviewSeoOverride {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
}

interface LearningProps {
  previewMode?: boolean;
  previewCourseId?: string;
  previewCourseSlug?: string;
  previewCourseName?: string;
  previewCourseComingSoon?: boolean;
  previewSeo?: PreviewSeoOverride;
}

// Lightweight preview-mode data fetch (mirrors useLearningCourse shape, no enrollment required)
const usePreviewLearningData = (courseId?: string, enabled?: boolean) =>
  useQuery({
    queryKey: ["preview-learning-data", courseId],
    enabled: !!courseId && !!enabled,
    retry: 2,
    queryFn: async () => {
      const { data: course, error } = await supabase
        .from("courses")
        .select(
          "id, name, slug, thumbnail_url, available_languages, language_topup_price, language_topup_original_price",
        )
        .eq("id", courseId!)
        .maybeSingle();
      if (error) throw error;
      if (!course) return { course: null, subjects: [], isEnrolled: false, error: "course_not_found" };

      const { data: cs, error: csErr } = await supabase
        .from("course_subjects")
        .select("display_order, subject:popular_subjects(id, name, slug, thumbnail_url)")
        .eq("course_id", course.id)
        .order("display_order");
      if (csErr) throw csErr;

      const subjects = (cs || [])
        .map((row: any) => row.subject && {
          id: row.subject.id,
          name: row.subject.name,
          slug: row.subject.slug,
          thumbnail_url: row.subject.thumbnail_url || null,
        })
        .filter(Boolean);

      return { course, subjects, isEnrolled: false, error: null as string | null };
    },
  });

export default function Learning({
  previewMode = false,
  previewCourseId,
  previewCourseSlug,
  previewCourseName,
  previewCourseComingSoon = false,
  previewSeo,
}: LearningProps = {}) {
  const params = useParams();
  const courseId = previewCourseId || params.courseId;
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  const { data: currentUser } = useCurrentUser();
  const { isAuthenticated } = useAuth();

  const requireAuthForTopic = (_topicId: string): boolean => false;
  const screenProtected = false; // TEMPORARILY DISABLED

  // Content protection: block right-click, copy, cut, paste, keyboard shortcuts
  useEffect(() => {
    const blockEvent = (e: Event) => e.preventDefault();
    const blockKeys = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && ['s', 'u', 'p'].includes(e.key.toLowerCase())) ||
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') ||
        e.key === 'F12' ||
        e.key === 'PrintScreen'
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    document.addEventListener('contextmenu', blockEvent);
    document.addEventListener('copy', blockEvent);
    document.addEventListener('cut', blockEvent);
    document.addEventListener('keydown', blockKeys);
    return () => {
      document.removeEventListener('contextmenu', blockEvent);
      document.removeEventListener('copy', blockEvent);
      document.removeEventListener('cut', blockEvent);
      document.removeEventListener('keydown', blockKeys);
    };
  }, []);

  // TEMPORARILY DISABLED - content protection overlay
  // useEffect(() => {
  //   const handleVisibility = () => {
  //     if (document.hidden) setScreenProtected(true);
  //     else setTimeout(() => setScreenProtected(false), 300);
  //   };
  //   const handleBlur = () => setScreenProtected(true);
  //   const handleFocus = () => setTimeout(() => setScreenProtected(false), 300);
  //   document.addEventListener('visibilitychange', handleVisibility);
  //   window.addEventListener('blur', handleBlur);
  //   window.addEventListener('focus', handleFocus);
  //   return () => {
  //     document.removeEventListener('visibilitychange', handleVisibility);
  //     window.removeEventListener('blur', handleBlur);
  //     window.removeEventListener('focus', handleFocus);
  //   };
  // }, []);
  // Lock layout on mount to prevent fullscreen/orientation changes from switching layouts
  const [isMobile] = useState(() => window.innerWidth < 768);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<any>(null);
  const [selectedChapter, setSelectedChapter] = useState<any>(null);
  const [chapterTab, setChapterTab] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("videos");
  const [mobileStep, setMobileStep] = useState<'subjects' | 'chapters' | 'content'>('subjects');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // [DoubtsDebug] Parent state-change diagnostics
  useEffect(() => { console.log("[Learning] selectedSubjectId →", selectedSubjectId); }, [selectedSubjectId]);
  useEffect(() => { console.log("[Learning] selectedTopic →", selectedTopic?.id ?? null); }, [selectedTopic]);
  useEffect(() => { console.log("[Learning] selectedChapter →", selectedChapter?.id ?? null); }, [selectedChapter]);
  useEffect(() => { console.log("[Learning] activeTab →", activeTab); }, [activeTab]);
  
  const [pendingDoubtQuestion, setPendingDoubtQuestion] = useState<{
    questionText: string;
    correctAnswer: string;
    studentAnswer: string;
  } | null>(null);

  const [preloadedAIQuestion, setPreloadedAIQuestion] = useState<string | null>(null);
  const [preloadedAIResponse, setPreloadedAIResponse] = useState<any | null>(null);
  const openCachedInAITab = (questionText: string, cachedResponse: any) => {
    setPreloadedAIQuestion(questionText);
    setPreloadedAIResponse(cachedResponse);
    setActiveTab('ai-assistant');
  };
  const clearPreloadedAI = () => {
    setPreloadedAIQuestion(null);
    setPreloadedAIResponse(null);
  };


  const { isChecker, isLoading: checkerLoading } = useIsChecker();
  const { data: studentLearningData, isLoading: studentCourseLoading } = useLearningCourse(previewMode ? undefined : courseId);
  const { data: checkerCourseData, isLoading: checkerCourseLoading } = useCheckerCourseData(courseId, isChecker);
  const { data: previewData, isLoading: previewLoading } = usePreviewLearningData(courseId, previewMode);

  const learningData = previewMode
    ? previewData
    : (isChecker ? checkerCourseData : studentLearningData);
  const courseLoading = previewMode
    ? previewLoading
    : (checkerLoading || (isChecker ? checkerCourseLoading : studentCourseLoading));
  const aiUserTier: 'free' | 'pro' = learningData?.isEnrolled ? 'pro' : 'free';

  // Free-access (preview) chapters + per-course quota
  const { data: freeRows } = useCourseFreeAccess(previewMode ? courseId : undefined);
  const { data: previewLimits } = useCourseFreePreviewLimits(previewMode ? courseId : undefined);
  const unlockedChapterIds = useMemo(() => {
    const s = new Set<string>();
    (freeRows || []).forEach((r) => s.add(r.chapter_id));
    return s;
  }, [freeRows]);
  const unlockedSubjectIds = useMemo(() => {
    const s = new Set<string>();
    (freeRows || []).forEach((r) => s.add(r.subject_id));
    return s;
  }, [freeRows]);
  // Centralized: for free-preview visitors, unlocked chapters play only Kannada.
  const getPreviewLanguageForChapter = useCallback(
    (chapterId?: string | null): string | null => {
      if (!previewMode) return null;
      if (!chapterId) return null;
      return unlockedChapterIds.has(chapterId) ? 'kannada' : null;
    },
    [previewMode, unlockedChapterIds],
  );


  const [lockOpen, setLockOpen] = useState(false);
  const [quotaDialog, setQuotaDialog] = useState<{ open: boolean; tab: "AI" | "Doubts" }>(
    { open: false, tab: "AI" },
  );

  const { data: rawChapters, isLoading: chaptersLoading } = useSubjectChapters(selectedSubjectId || undefined);
  const chapters = useMemo(() => {
    if (!rawChapters) return rawChapters;
    if (!previewMode) return rawChapters;
    return (rawChapters as any[]).map((c) => ({
      ...c,
      _locked: !unlockedChapterIds.has(c.id),
    }));
  }, [rawChapters, previewMode, unlockedChapterIds]);
  

  // Handle URL query params for subject and tab
  useEffect(() => {
    const subjectParam = searchParams.get('subject');
    const tabParam = searchParams.get('tab');
    const topicParam = searchParams.get('topic');
    const chapterParam = searchParams.get('chapter');

    if (subjectParam && learningData?.subjects?.some(s => s.id === subjectParam)) {
      setSelectedSubjectId(subjectParam);
      if (isMobile) setMobileStep(tabParam === 'pyqs' ? 'content' : (topicParam || chapterParam ? 'content' : 'chapters'));
    }

    if (tabParam) {
      setActiveTab(tabParam);
      if (tabParam === 'ai-assistant') {
        setSidebarCollapsed(true);
      }
    }
  }, [searchParams, learningData?.subjects, isMobile]);

  // Set first subject as default when subjects load (only desktop, not mobile)
  useEffect(() => {
    if (learningData?.subjects?.length && !selectedSubjectId && !searchParams.get('subject') && !isMobile) {
      setSelectedSubjectId(learningData.subjects[0].id);
    }
  }, [learningData?.subjects, selectedSubjectId, searchParams, isMobile]);

  // Auto-select chapter / topic from URL once chapter data is available (deep-link from timetable)
  const deepLinkAppliedRef = useRef<string | null>(null);
  useEffect(() => {
    const topicParam = searchParams.get('topic');
    const chapterParam = searchParams.get('chapter');
    const tabParam = searchParams.get('tab');
    if (!topicParam && !chapterParam) return;
    if (!chapters || !chapters.length) return;
    const key = `${selectedSubjectId}|${chapterParam || ''}|${topicParam || ''}`;
    if (deepLinkAppliedRef.current === key) return;

    if (topicParam) {
      for (const ch of chapters as any[]) {
        const t = ch.topics?.find((x: any) => x.id === topicParam);
        if (t) {
          setSelectedTopic(t);
          setSelectedChapter(null);
          setChapterTab(null);
          if (!tabParam) setActiveTab('videos');
          if (isMobile) setMobileStep('content');
          deepLinkAppliedRef.current = key;
          return;
        }
      }
    }
    if (chapterParam) {
      const ch = (chapters as any[]).find((c: any) => c.id === chapterParam);
      if (ch) {
        setSelectedChapter(ch);
        setSelectedTopic(null);
        setChapterTab(null);
        if (!tabParam) setActiveTab('videos');
        if (isMobile) setMobileStep('content');
        deepLinkAppliedRef.current = key;
      }
    }
  }, [chapters, searchParams, selectedSubjectId, isMobile]);






  // Auto-collapse sidebar when AI Assistant tab is selected.
  // Also intercept tab switches AWAY from AI when a presentation is ready
  // but not yet started, prompting the user with a confirmation dialog.
  const aiJob = useAIAssistantJob();
  const isAiReadyPending =
    !!aiJob.job &&
    aiJob.job.status === 'ready' &&
    !aiJob.job.presentationStarted &&
    !aiJob.job.response?.blocked;
  const [pendingTabSwitch, setPendingTabSwitch] = useState<string | null>(null);
  const [pendingRoute, setPendingRoute] = useState<string | null>(null);

  // Strict logging: report every change to the gate state so we can debug
  // why the "presentation ready" dialog did or did not appear.
  useEffect(() => {
    console.log('[AIGate] Learning isAiReadyPending →', isAiReadyPending, {
      hasJob: !!aiJob.job,
      status: aiJob.job?.status,
      presentationStarted: aiJob.job?.presentationStarted,
      blocked: aiJob.job?.response?.blocked,
      activeTab,
    });
  }, [isAiReadyPending, aiJob.job?.status, aiJob.job?.presentationStarted, aiJob.job?.response?.blocked, activeTab]);

  const handleTabChange = useCallback((value: string) => {
    // "AI Teacher" in the sidebar/tabs is a button for one thing: the Ask AI screen the lecture player opens. It
    // opens it over the page instead of switching to a tab of its own. The "AI" tab (ai-assistant) is a normal
    // tab again: it is where a question is answered as a slide presentation.
    if (value === 'ai-teacher') {
      openAskAI({
        subjectId: selectedSubjectId,
        subjectName: learningData?.subjects?.find((s) => s.id === selectedSubjectId)?.name,
        topicTitle: selectedTopic?.title,
      });
      return;
    }
    console.log('[AIGate] handleTabChange', { from: activeTab, to: value, isAiReadyPending });
    if (activeTab === 'ai-assistant' && value !== 'ai-assistant' && isAiReadyPending) {
      console.log('[AIGate] handleTabChange BLOCKED → opening dialog');
      setPendingTabSwitch(value);
      return;
    }
    if (value === "my-results") {
      refreshLearningResults(queryClient);
    }
    setActiveTab(value);
    if (value === "ai-assistant") {
      setSidebarCollapsed(true);
    }
  }, [activeTab, isAiReadyPending, queryClient, selectedSubjectId, selectedTopic, learningData?.subjects]);

  // Guard any in-page route navigation (e.g. Back buttons) the same way as
  // tab switches: if a presentation is ready, prompt before leaving.
  const safeNavigate = useCallback((target: string) => {
    console.log('[AIGate] safeNavigate', { target, isAiReadyPending, activeTab });
    if (isAiReadyPending) {
      console.log('[AIGate] safeNavigate BLOCKED → opening dialog');
      setPendingRoute(target);
      return;
    }
    navigate(target);
  }, [isAiReadyPending, navigate, activeTab]);

  // Note: in-app route blocking requires a data router; this project uses
  // BrowserRouter, so we intercept only tab switches and in-page Back
  // buttons via `safeNavigate`. Browser-level back/refresh is not blocked.
  const blocker: { state: string; reset: () => void; proceed: () => void } = { state: 'unblocked', reset: () => {}, proceed: () => {} };

  // Handle doubt clearing from PaperTestResults - switch to AI Assistant tab
  // Handle video player navigation - close player and switch tab
  const handleVideoPlayerNavigate = useCallback((tabValue: string) => {
    handleTabChange(tabValue);
  }, [handleTabChange]);

  // Build quick actions for video player dialog (mobile only)
  const mobileQuickActions = useMemo(() => {
    if (!isMobile) return undefined;
    if (isChecker) {
      return [
        { value: "questions", label: "Questions", icon: HelpCircle, desc: "Browse Q&A" },
      ];
    }
    return [
      { value: "ai-assistant", label: "AI", icon: Sparkles, desc: "Ask a question, get slides" },
      { value: "ai-teacher", label: "AI Teacher", icon: GraduationCap, desc: "Ask AI, talk to your teacher" },
      { value: "notes", label: "Notes", icon: BookOpen, desc: "Read topic notes" },
      { value: "important-notes", label: "Important Notes", icon: BookMarked, desc: "Generated revision notes" },
      { value: "all-questions", label: "Questions", icon: HelpCircle, desc: "Browse Q&A" },
      { value: "solutions", label: "Solutions", icon: Lightbulb, desc: "Watch answers" },
      { value: "assignments", label: "Assignments", icon: ClipboardList, desc: "View your tasks" },
      ...(selectedTopic ? [{ value: "dpp", label: "DPP", icon: Target, desc: "Daily Practice Problems" }] : []),
      { value: "doubts", label: "Doubts", icon: MessageCircleQuestion, desc: "Ask lecture doubts" },
      { value: "pyqs", label: "PYQ's", icon: FileText, desc: "Previous year questions" },
    ];
  }, [isMobile, isChecker, selectedTopic]);

  const handleClearDoubt = useCallback((doubtData: {
    questionText: string;
    correctAnswer: string;
    studentAnswer: string;
  }) => {
    console.log('[Learning] Clear doubt requested:', doubtData.questionText.substring(0, 50));
    setPendingDoubtQuestion(doubtData);
    setActiveTab('ai-assistant');
    setSidebarCollapsed(true);
  }, []);

  // Mobile navigation handlers
  const handleMobileSubjectSelect = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setSelectedTopic(null);
    setSelectedChapter(null);
    setChapterTab(null);
    setMobileStep('chapters');
  };

  const handleMobileBackToSubjects = () => {
    setSelectedSubjectId(null);
    setSelectedTopic(null);
    setSelectedChapter(null);
    setChapterTab(null);
    setMobileStep('subjects');
  };

  const handleMobileTopicSelect = (topic: any) => {
    setSelectedTopic(topic);
    setSelectedChapter(null);
    setChapterTab(null);
    setActiveTab("videos");
    setMobileStep('content');
  };

  const handleMobileChapterSelect = (chapter: any) => {
    setSelectedChapter(chapter);
    setSelectedTopic(null);
    setChapterTab(null);
    setActiveTab("videos");
    setMobileStep('content');
  };

  const handleMobileBackToChapters = () => {
    setSelectedTopic(null);
    setSelectedChapter(null);
    setChapterTab(null);
    setMobileStep('chapters');
  };

  // Handle access control
  if (courseLoading) {
    return (
      <div className="flex h-screen flex-col bg-background text-foreground">
        <div className="h-14 border-b border-border bg-background">
          <Skeleton className="h-full w-full rounded-2xl" />
        </div>
        <div className="flex flex-1 gap-6 p-6">
          <Skeleton className="h-full w-80 rounded-2xl" />
          <Skeleton className="h-96 flex-1 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (learningData?.error === "not_authenticated") {
    return (
      <div className="grid min-h-screen place-items-center bg-background p-4">
        <Card className="max-w-md rounded-2xl border-border shadow-soft">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-accent"><Lock className="h-6 w-6" /></div>
            <h2 className="mb-2 text-2xl font-semibold">Log in to keep learning</h2>
            <p className="mb-6 text-muted-foreground">
              Your lessons, notes and practice are waiting. Log in to open this course.
            </p>
            <Button className="rounded-full" onClick={() => navigate("/auth")}>
              Log in or sign up
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (learningData?.error === "not_enrolled" && !isChecker && !previewMode) {
    return (
      <div className="grid min-h-screen place-items-center bg-background p-4">
        <Card className="max-w-md rounded-2xl border-border shadow-soft">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary"><AlertCircle className="h-6 w-6" /></div>
            <h2 className="mb-2 text-2xl font-semibold">This course isn't unlocked yet</h2>
            <p className="mb-6 text-muted-foreground">
              You're not enrolled in this course. Enrol to open its lessons, notes and practice.
            </p>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" className="rounded-full" onClick={() => navigate("/my-courses")}>
                My courses
              </Button>
              <Button className="rounded-full" onClick={() => navigate("/programs")}>
                Browse programs
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (learningData?.error === "course_not_found") {
    return (
      <div className="grid min-h-screen place-items-center bg-background p-4">
        <Card className="max-w-md rounded-2xl border-border shadow-soft">
          <CardContent className="p-8 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-muted text-muted-foreground"><AlertCircle className="h-6 w-6" /></div>
            <h2 className="mb-2 text-2xl font-semibold">We couldn't find this course</h2>
            <p className="mb-6 text-muted-foreground">
              The link may be old or the course may have moved.
            </p>
            <Button className="rounded-full" onClick={() => navigate("/my-courses")}>
              Go to my courses
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const allSubjects = learningData?.subjects || [];
  const subjects = previewMode
    ? allSubjects.filter((s: any) => unlockedSubjectIds.has(s.id))
    : allSubjects;
  const course = learningData?.course;
  const selectedSubject = subjects.find(s => s.id === selectedSubjectId);
  // Class 10 SSLC (Karnataka) Maths: V5 videos play at 0.9 but the speed menu shows 1x.
  const isSslcKarnatakaMaths =
    courseId === '4c10bc8e-acbc-4b76-b7f5-54376c030cb0' &&
    /^math(s|ematics)?$/i.test(selectedSubject?.name?.trim() ?? '');
  const v5DefaultPlaybackRate = isSslcKarnatakaMaths ? 0.9 : undefined;

  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setSelectedTopic(null);
    setSelectedChapter(null);
    setChapterTab(null);
  };

  const handleChapterTabClick = (chapter: any, tab: string) => {
    setSelectedChapter(chapter);
    setChapterTab(tab);
    setSelectedTopic(null);
    setActiveTab(tab);
    if (tab === "ai-assistant") {
      setSidebarCollapsed(true);
    }
  };

  // Shared tab content renderer for both mobile and desktop
  const renderTabsContent = () => {
    if (selectedTopic) {
      return (
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
          {!isMobile && (
            isChecker ? (
              <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-full border border-border bg-muted/70 p-1">
                <TabsTrigger value="videos" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Lessons</TabsTrigger>
                <TabsTrigger value="questions" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Questions</TabsTrigger>
              </TabsList>
            ) : (
              <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-full border border-border bg-muted/70 p-1">
                <TabsTrigger value="videos" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Lessons</TabsTrigger>
                <TabsTrigger value="notes" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Notes</TabsTrigger>
                <TabsTrigger value="important-notes" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Key notes</TabsTrigger>
                <TabsTrigger value="ai-assistant" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Ask AI</TabsTrigger>
                <TabsTrigger value="ai-teacher" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft data-[state=active]:bg-accent">AI Teacher</TabsTrigger>
                <TabsTrigger value="all-questions" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Questions</TabsTrigger>
                <TabsTrigger value="solutions" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Solutions</TabsTrigger>
                <TabsTrigger value="assignments" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Assignments</TabsTrigger>
                <TabsTrigger value="dpp" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Daily practice</TabsTrigger>
                <TabsTrigger value="my-results" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">My results</TabsTrigger>
                <TabsTrigger value="doubts" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Doubts</TabsTrigger>
                <TabsTrigger value="pyqs" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Past papers</TabsTrigger>
              </TabsList>
            )
          )}

          <TabsContent value="videos">
            <RecordedVideos 
              topicId={selectedTopic.id}
              chapterId={selectedTopic.chapter_id}
              subjectId={selectedSubjectId}
              topicVideoId={selectedTopic.video_id}
              topicVideoPlatform={selectedTopic.video_platform}
              topicTitle={selectedTopic.title}
              aiGeneratedVideoUrl={selectedTopic.ai_generated_video_url}
              aiPresentationJson={selectedTopic.ai_presentation_json}
              courseId={courseId}
              availableLanguages={course?.available_languages as string[] | null}
              languageTopupPrice={course?.language_topup_price as number | undefined}
              languageTopupOriginalPrice={course?.language_topup_original_price as number | undefined}
              isChecker={isChecker}
              onNavigateTab={handleVideoPlayerNavigate}
              quickActions={mobileQuickActions}
              onRequireAuth={() => requireAuthForTopic(selectedTopic.id)}
              restrictToLanguage={getPreviewLanguageForChapter(selectedTopic.chapter_id)}
              v5DefaultPlaybackRate={v5DefaultPlaybackRate}
              chapterNumber={(chapters as any[] | undefined)?.find((c) => c.id === selectedTopic.chapter_id)?.chapter_number ?? null}

            />
          </TabsContent>
          <TabsContent value="questions">
            <CheckerQuestionsList topicId={selectedTopic.id} />
          </TabsContent>
          {!isChecker && (
            <>
              <TabsContent value="ai-assistant">
                <AITeachingAssistant
                  key={selectedTopic.id}
                  topicId={selectedTopic.id} 
                  chapterId={selectedTopic.chapter_id}
                  topicTitle={selectedTopic.title}
                  subjectName={selectedSubject?.name}
                  subjectId={selectedSubjectId ?? undefined}
                  availableLanguages={course?.available_languages as string[] | null}
                  initialDoubtQuestion={pendingDoubtQuestion}
                  onDoubtCleared={() => setPendingDoubtQuestion(null)}
                  aiPresentationJson={selectedTopic.ai_presentation_json}
                  aiGeneratedVideoUrl={selectedTopic.ai_generated_video_url}
                  isActive={activeTab === 'ai-assistant'}
                  initialQuestion={preloadedAIQuestion}
                  initialCachedResponse={preloadedAIResponse}
                  onInitialResponseConsumed={clearPreloadedAI}
                  userTier={aiUserTier}

                  {...(previewMode && courseId ? {
                    previewMode: true,
                    previewCourseId: courseId,
                    previewLimit: previewLimits?.ai ?? 0,
                    onPreviewQuotaExceeded: () => setQuotaDialog({ open: true, tab: "AI" }),
                  } : {})}
                />
              </TabsContent>
              <TabsContent value="notes"><NotesTab topicId={selectedTopic.id} chapterId={selectedTopic.chapter_id} subjectId={selectedSubjectId ?? undefined} topicTitle={selectedTopic.title} /></TabsContent>
              <TabsContent value="important-notes"><ImportantNotesTab chapterId={selectedTopic.chapter_id} topicId={selectedTopic.id} topicTitle={selectedTopic.title} /></TabsContent>
              <TabsContent value="all-questions"><QuestionsTab topicId={selectedTopic.id} subjectId={selectedSubjectId ?? undefined} /></TabsContent>
              <TabsContent value="solutions"><SolutionsTab topicId={selectedTopic.id} chapterId={selectedTopic.chapter_id} subjectId={selectedSubjectId ?? undefined} subjectName={selectedSubject?.name} onOpenInAITab={openCachedInAITab} /></TabsContent>
              <TabsContent value="assignments"><AssignmentViewer topicId={selectedTopic.id} chapterId={selectedTopic.chapter_id} subjectId={selectedSubjectId ?? undefined} onOpenInAITab={openCachedInAITab} /></TabsContent>
              
              <TabsContent value="dpp"><DPPTab subjectId={selectedSubjectId} topicId={selectedTopic?.id} chapterId={selectedTopic.chapter_id} onOpenInAITab={openCachedInAITab} /></TabsContent>
              <TabsContent value="my-results"><PaperTestResults subjectId={selectedSubjectId} subjectName={selectedSubject?.name} topicId={selectedTopic.id} chapterId={selectedTopic.chapter_id} onClearDoubt={handleClearDoubt} /></TabsContent>
              <TabsContent value="doubts"><DoubtsTab subjectId={selectedSubjectId} subjectName={selectedSubject?.name} {...(previewMode && courseId ? { previewMode: true, previewCourseId: courseId, previewLimit: previewLimits?.doubts ?? 0, onPreviewQuotaExceeded: () => setQuotaDialog({ open: true, tab: "Doubts" }) } : {})} /></TabsContent>
              
              <TabsContent value="pyqs"><PYQsStudentTab subjectId={selectedSubjectId} /></TabsContent>
            </>
          )}
        </Tabs>
      );
    }

    if (selectedChapter) {
      return (
        <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
          {!isMobile && (
            <div className="mb-2 flex items-center gap-3">
              <h2 className="text-2xl font-semibold">Chapter {selectedChapter.chapter_number}: {selectedChapter.title}</h2>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">Whole chapter</span>
            </div>
          )}
          {!isMobile && (
            isChecker ? (
              <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-full border border-border bg-muted/70 p-1">
                <TabsTrigger value="videos" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Lessons</TabsTrigger>
                <TabsTrigger value="questions" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Questions</TabsTrigger>
              </TabsList>
            ) : (
              <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-full border border-border bg-muted/70 p-1">
                <TabsTrigger value="videos" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Lessons</TabsTrigger>
                <TabsTrigger value="notes" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Notes</TabsTrigger>
                <TabsTrigger value="important-notes" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Key notes</TabsTrigger>
                <TabsTrigger value="ai-assistant" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Ask AI</TabsTrigger>
                <TabsTrigger value="ai-teacher" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft data-[state=active]:bg-accent">AI Teacher</TabsTrigger>
                <TabsTrigger value="all-questions" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Questions</TabsTrigger>
                <TabsTrigger value="solutions" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Solutions</TabsTrigger>
                <TabsTrigger value="assignments" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Assignments</TabsTrigger>
                <TabsTrigger value="my-results" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">My results</TabsTrigger>
                <TabsTrigger value="doubts" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Doubts</TabsTrigger>
                
                <TabsTrigger value="pyqs" className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft">Past papers</TabsTrigger>
              </TabsList>
            )
          )}

          <TabsContent value="videos">
            <RecordedVideos 
              chapterId={selectedChapter.id}
              subjectId={selectedSubjectId}
              topicTitle={`Ch ${selectedChapter.chapter_number}: ${selectedChapter.title}`}
              aiGeneratedVideoUrl={selectedChapter.ai_generated_video_url}
              aiPresentationJson={selectedChapter.ai_presentation_json}
              courseId={courseId}
              isChecker={isChecker}
              onNavigateTab={handleVideoPlayerNavigate}
              quickActions={mobileQuickActions}
              onRequireAuth={() => requireAuthForTopic(selectedChapter.id)}
              restrictToLanguage={getPreviewLanguageForChapter(selectedChapter.id)}
              v5DefaultPlaybackRate={v5DefaultPlaybackRate}
              chapterNumber={selectedChapter.chapter_number ?? null}

            />
          </TabsContent>
          <TabsContent value="questions">
            <CheckerQuestionsList chapterId={selectedChapter.id} chapterOnly />
          </TabsContent>
          {!isChecker && (
            <>
              <TabsContent value="ai-assistant">
                <AITeachingAssistant
                  key={selectedChapter.id}
                  chapterId={selectedChapter.id}
                  topicTitle={`Ch ${selectedChapter.chapter_number}: ${selectedChapter.title}`}
                  subjectName={selectedSubject?.name}
                  subjectId={selectedSubjectId ?? undefined}
                  availableLanguages={course?.available_languages as string[] | null}
                  initialDoubtQuestion={pendingDoubtQuestion}
                  onDoubtCleared={() => setPendingDoubtQuestion(null)}
                  aiPresentationJson={selectedChapter.ai_presentation_json}
                  aiGeneratedVideoUrl={selectedChapter.ai_generated_video_url}
                  isActive={activeTab === 'ai-assistant'}
                  initialQuestion={preloadedAIQuestion}
                  initialCachedResponse={preloadedAIResponse}
                  onInitialResponseConsumed={clearPreloadedAI}
                  userTier={aiUserTier}

                  {...(previewMode && courseId ? {
                    previewMode: true,
                    previewCourseId: courseId,
                    previewLimit: previewLimits?.ai ?? 0,
                    onPreviewQuotaExceeded: () => setQuotaDialog({ open: true, tab: "AI" }),
                  } : {})}
                />
              </TabsContent>
              <TabsContent value="notes">
                <ChapterNotes chapter={selectedChapter} subjectId={selectedSubjectId ?? undefined} />
              </TabsContent>
              <TabsContent value="important-notes">
                <ImportantNotesTab chapterId={selectedChapter.id} />
              </TabsContent>
              <TabsContent value="all-questions"><QuestionsTab chapterId={selectedChapter.id} chapterOnly subjectId={selectedSubjectId ?? undefined} /></TabsContent>
              <TabsContent value="solutions"><SolutionsTab chapterId={selectedChapter.id} subjectId={selectedSubjectId ?? undefined} subjectName={selectedSubject?.name} onOpenInAITab={openCachedInAITab} /></TabsContent>
              <TabsContent value="assignments"><AssignmentViewer chapterId={selectedChapter.id} subjectId={selectedSubjectId ?? undefined} onOpenInAITab={openCachedInAITab} /></TabsContent>
              
              <TabsContent value="my-results"><PaperTestResults subjectId={selectedSubjectId} subjectName={selectedSubject?.name} chapterId={selectedChapter.id} onClearDoubt={handleClearDoubt} /></TabsContent>
              <TabsContent value="doubts"><DoubtsTab subjectId={selectedSubjectId} subjectName={selectedSubject?.name} {...(previewMode && courseId ? { previewMode: true, previewCourseId: courseId, previewLimit: previewLimits?.doubts ?? 0, onPreviewQuotaExceeded: () => setQuotaDialog({ open: true, tab: "Doubts" }) } : {})} /></TabsContent>
              
              <TabsContent value="pyqs"><PYQsStudentTab subjectId={selectedSubjectId} /></TabsContent>
            </>
          )}
        </Tabs>
      );
    }

    if (activeTab === 'pyqs' && selectedSubjectId) {
      return <PYQsStudentTab subjectId={selectedSubjectId} />;
    }
    return <LearningWelcome courseName={course?.name || "this course"} />;
  };

  const courseSlugForBuy = previewCourseSlug || (course as any)?.slug || "";
  const previewBanner = previewMode ? (
    <div className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
      <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <button
          onClick={() => safeNavigate(courseSlugForBuy ? `/course/${courseSlugForBuy}` : "/programs")}
          className="flex items-center gap-1.5 text-xs font-medium text-accent sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 justify-center">
          <span className="truncate text-xs font-semibold sm:text-sm">
            {previewCourseName || (course as any)?.name || "Course"}
          </span>
          <Badge variant="secondary" className="shrink-0 rounded-full text-[10px] sm:text-xs">Free preview</Badge>
        </div>
        {previewCourseComingSoon ? (
          <Badge className="shrink-0 rounded-full bg-warning text-warning-foreground text-[10px] sm:text-xs">Coming soon</Badge>
        ) : (
          <Button size="sm" className="h-8 shrink-0 rounded-full text-xs sm:text-sm" onClick={() => safeNavigate(courseSlugForBuy ? `/course/${courseSlugForBuy}` : "/programs")}>
            Get this course
          </Button>
        )}
      </div>
    </div>
  ) : null;
  const previewDialogs = previewMode ? (
    <>
      <PurchaseRequiredDialog
        open={lockOpen}
        onOpenChange={setLockOpen}
        courseSlug={courseSlugForBuy}
      />
      <QuotaExhaustedDialog
        open={quotaDialog.open}
        onOpenChange={(o) => setQuotaDialog((p) => ({ ...p, open: o }))}
        courseSlug={courseSlugForBuy}
        tab={quotaDialog.tab}
      />
    </>
  ) : null;

  // ─── MOBILE LAYOUT ───
  if (isMobile) {
    return (
      <>
        {previewBanner}
        {previewDialogs}
        {/* Screen protection overlay */}
        {screenProtected && (
          <div className="fixed inset-0 z-[9999] bg-background flex items-center justify-center">
            <p className="text-lg font-semibold text-foreground">Content hidden while you're away</p>
          </div>
        )}
        {!previewSeo && (
          <SEOHead
            title={`${course?.name || "Learning"} | Lumora`}
            description="Learn with AI-powered tools"
          />
        )}
        <div className="flex flex-col min-h-screen pb-20 bg-background text-foreground" style={{ userSelect: 'none', WebkitUserSelect: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}>
          {/* Step 1: Subject Selection */}
          {mobileStep === 'subjects' && (
            <>
              <div className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
                <div className="flex items-center gap-3 px-4 py-3">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => safeNavigate("/my-courses")}>
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 min-w-0">
                    <h1 className="truncate text-lg font-semibold">{course?.name || "Course"}</h1>
                    <p className="text-xs text-muted-foreground">Pick a subject to start</p>
                  </div>
                </div>
              </div>
              <div className="p-4 grid grid-cols-2 gap-3">
                {subjects.map((subject) => (
                  <button
                    key={subject.id}
                    onClick={() => handleMobileSubjectSelect(subject.id)}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-4 shadow-soft transition-all active:scale-95"
                  >
                    {subject.thumbnail_url ? (
                      <img src={subject.thumbnail_url} alt={subject.name} className="h-12 w-12 rounded-xl object-cover" />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                        <BookOpen className="h-6 w-6 text-accent" />
                      </div>
                    )}
                    <span className="text-center text-sm font-medium leading-tight text-foreground">{subject.name}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 2: Chapters & Topics */}
          {mobileStep === 'chapters' && (
            <>
              <div className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
                <div className="flex items-center gap-3 px-4 py-3">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handleMobileBackToSubjects}>
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 min-w-0">
                    <h1 className="truncate text-lg font-semibold">{selectedSubject?.name || "Subject"}</h1>
                    <p className="text-xs text-muted-foreground">{course?.name}</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                {chaptersLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-full rounded-xl" />)}
                  </div>
                ) : chapters && chapters.length > 0 ? (
                  <Accordion type="single" collapsible className="space-y-3">
                    {chapters.map((chapter: any) => (
                      <AccordionItem key={chapter.id} value={chapter.id} className={cn("rounded-2xl border border-border bg-card shadow-soft overflow-hidden", chapter._locked && "opacity-60")}>
                        <AccordionTrigger className="px-4 py-3 transition-all hover:bg-muted/60">
                          <div className="flex-1 text-left flex items-center gap-2">
                            {chapter._locked && <Lock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
                            <div className="flex-1">
                              <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Chapter {chapter.chapter_number}</div>
                              <div className="text-sm font-semibold text-foreground">{chapter.title}</div>
                              <Progress value={chapter.progress || 0} className="mt-2 h-1.5 bg-muted" />
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-2 pb-3 px-2">
                          {/* Chapter Content button */}
                          <Button
                            variant="ghost"
                            className="mb-3 w-full justify-start rounded-xl bg-muted/60 text-sm text-muted-foreground hover:bg-muted"
                            onClick={(e) => e.preventDefault()}
                          >
                            <div className="mr-2 rounded-lg bg-background p-1.5">
                              {chapter._locked ? <Lock className="h-4 w-4" /> : <FolderOpen className="h-4 w-4" />}
                            </div>
                            Whole chapter
                          </Button>

                          {/* Topics */}
                          <div className="ml-2 space-y-1 border-l-2 border-border pl-3">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Topics</p>
                            {chapter.topics?.length > 0 ? (
                              chapter.topics.map((topic: any) => (
                                <Button
                                  key={topic.id}
                                  variant="ghost"
                                  className="h-auto min-h-9 w-full items-start justify-start rounded-xl py-2 text-sm hover:bg-secondary"
                                  onClick={() => chapter._locked ? setLockOpen(true) : handleMobileTopicSelect(topic)}
                                >
                                  {chapter._locked ? (
                                    <div className="mr-2 rounded-full bg-muted p-1 text-muted-foreground">
                                      <Lock className="h-3 w-3 text-muted-foreground" />
                                    </div>
                                  ) : topic.completed ? (
                                    <div className="mr-2 rounded-full bg-success/15 p-1 text-success">
                                      <CheckCircle className="h-3 w-3" />
                                    </div>
                                  ) : (
                                    <div className="mr-2 rounded-full bg-muted p-1 text-muted-foreground">
                                      <Circle className="h-3 w-3" />
                                    </div>
                                  )}
                                  <span className="flex-1 text-left whitespace-normal break-words">{topic.title}</span>
                                </Button>
                              ))
                            ) : (
                              <p className="py-2 text-sm text-muted-foreground">No topics here yet</p>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No chapters in this subject yet. Check back soon.</p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Step 3: Content */}
          {mobileStep === 'content' && (
            <>
              <div className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
                <div className="flex items-center gap-3 px-4 py-3">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handleMobileBackToChapters}>
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex-1 min-w-0">
                    <h1 className="truncate text-base font-semibold">
                      {selectedTopic ? selectedTopic.title : selectedChapter ? `Chapter ${selectedChapter.chapter_number}: ${selectedChapter.title}` : "Your lesson"}
                    </h1>
                    <p className="text-xs text-muted-foreground truncate">{selectedSubject?.name}</p>
                  </div>

                  <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => setMobileSidebarOpen(true)}>
                      <Menu className="h-4 w-4" />
                    </Button>
                    <SheetContent side="left" className="w-[280px] bg-card p-0">
                      <SheetHeader className="px-4 pt-4 pb-2 border-b">
                        <SheetTitle className="text-sm font-semibold">Jump to</SheetTitle>
                      </SheetHeader>
                      <nav className="flex flex-col gap-1 p-3">
                        {(isChecker ? [
                          { value: "videos", label: "Lessons", icon: Video },
                          { value: "questions", label: "Questions", icon: HelpCircle },
                        ] : [
                          { value: "videos", label: "Lessons", icon: Video },
                          { value: "ai-assistant", label: "Ask AI", icon: Sparkles },
                          { value: "ai-teacher", label: "AI Teacher", icon: GraduationCap },
                          { value: "notes", label: "Notes", icon: BookOpen },
                          { value: "important-notes", label: "Key notes", icon: BookMarked },
                          { value: "all-questions", label: "Questions", icon: HelpCircle },
                          { value: "solutions", label: "Solutions", icon: Lightbulb },
                          { value: "assignments", label: "Assignments", icon: ClipboardList },
                          ...(selectedTopic ? [{ value: "dpp", label: "Daily practice", icon: Target }] : []),
                          { value: "doubts", label: "Doubts", icon: MessageCircleQuestion },
                          { value: "pyqs", label: "Past papers", icon: FileText },
                        ]).map(({ value, label, icon: Icon }) => {
                          const isActive = activeTab === value;
                          return (
                            <Button
                              key={value}
                              variant={isActive ? "default" : "ghost"}
                              className="h-10 w-full justify-start gap-3 rounded-xl"
                              onClick={() => {
                                handleTabChange(value);
                                setMobileSidebarOpen(false);
                              }}
                            >
                              <Icon className="h-4 w-4" />
                              <span>{label}</span>
                            </Button>
                          );
                        })}
                      </nav>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>

              <div className="p-3 flex-1 overflow-y-auto overflow-x-hidden">
                {renderTabsContent()}
                
                {/* Quick Actions Grid */}
                <div className="mt-6 mb-4">
                  <h3 className="mb-3 px-1 text-base font-semibold text-foreground">More for this lesson</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {(isChecker ? [
                      { value: "questions", label: "Questions", icon: HelpCircle, desc: "Browse Q&A" },
                    ] : [
                      { value: "ai-assistant", label: "Ask AI", icon: Sparkles, desc: "Ask a question, get a slide answer" },
                      { value: "ai-teacher", label: "AI Teacher", icon: GraduationCap, desc: "Talk it through with your AI teacher" },
                      { value: "notes", label: "Notes", icon: BookOpen, desc: "Read the notes for this topic" },
                      { value: "important-notes", label: "Key notes", icon: BookMarked, desc: "Short notes for quick revision" },
                      { value: "all-questions", label: "Questions", icon: HelpCircle, desc: "Practise questions on this topic" },
                      { value: "solutions", label: "Solutions", icon: Lightbulb, desc: "See worked answers" },
                      { value: "assignments", label: "Assignments", icon: ClipboardList, desc: "Your homework for this topic" },
                      ...(selectedTopic ? [{ value: "dpp", label: "Daily practice", icon: Target, desc: "Today's practice set" }] : []),
                      { value: "doubts", label: "Doubts", icon: MessageCircleQuestion, desc: "Ask about anything in the lesson" },
                      { value: "pyqs", label: "Past papers", icon: FileText, desc: "Questions from past exams" },
                    ]).map(({ value, label, icon: Icon, desc }) => {
                      const isActive = activeTab === value;
                      return (
                        <button
                          key={value}
                          onClick={() => handleTabChange(value)}
                          className={cn(
                            "flex flex-col items-start gap-1.5 rounded-2xl border p-4 text-left transition-all",
                            isActive
                              ? "border-primary bg-primary/10"
                              : "border-border bg-card hover:bg-secondary"
                          )}
                        >
                          <div className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-xl",
                            isActive ? "bg-primary text-primary-foreground" : "bg-secondary text-accent"
                          )}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className={cn("text-sm font-semibold", isActive ? "text-primary" : "text-foreground")}>{label}</p>
                            <p className="text-xs leading-tight text-muted-foreground">{desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        <BottomNav />
      </>
    );
  }

  // ─── DESKTOP LAYOUT (unchanged) ───
  return (
    <>
      {previewBanner}
      {previewDialogs}
      {/* Screen protection overlay */}
      {screenProtected && (
        <div className="fixed inset-0 z-[9999] bg-background flex items-center justify-center">
          <p className="text-lg font-semibold text-foreground">Content hidden while you're away</p>
        </div>
      )}
      {!previewSeo && (
        <SEOHead
          title={`${course?.name || "Learning"} | Lumora`}
          description="Learn with AI-powered tools"
        />
      )}
      <div className="flex flex-col h-screen bg-background text-foreground" style={{ userSelect: 'none', WebkitUserSelect: 'none', WebkitTouchCallout: 'none' } as React.CSSProperties}>
        <LearningSubjectBar
          subjects={subjects.map(s => ({ name: s.name, slug: s.slug, id: s.id }))} 
          selectedSubjectId={selectedSubjectId}
          onSubjectChange={handleSubjectChange}
          courseName={course?.name}
          onBack={() => safeNavigate("/my-courses")}
        />
        
        <div className="flex flex-1 overflow-hidden relative">
          {/* Expand button when collapsed - top left position */}
          {sidebarCollapsed && (
            <Button
              variant="outline"
              size="icon"
              className="absolute left-3 top-3 z-10 rounded-full border-border bg-card text-accent shadow-soft hover:bg-secondary"
              onClick={() => setSidebarCollapsed(false)}
              title="Expand sidebar"
            >
              <PanelLeft className="h-4 w-4" />
            </Button>
          )}

          <aside className={cn(
            "flex flex-col overflow-y-auto border-r border-border bg-card/60 transition-all duration-300",
            sidebarCollapsed ? "w-0 overflow-hidden" : "w-80"
          )}>
            <div className="p-4 flex-1">
              {/* Header with title and collapse button */}
              <div className="mb-4 flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
                <h2 className="text-lg font-semibold text-foreground">{selectedSubject?.name || "Pick a subject"}</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full text-accent hover:bg-background/60"
                  onClick={() => setSidebarCollapsed(true)}
                  title="Collapse sidebar"
                >
                  <PanelLeftClose className="h-4 w-4" />
                </Button>
              </div>

              {chaptersLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <Skeleton key={i} className="h-16 w-full rounded-2xl" />
                  ))}
                </div>
              ) : chapters && chapters.length > 0 ? (
                <Accordion type="single" collapsible className="space-y-3">
                  {chapters.map((chapter: any) => (
                    <AccordionItem key={chapter.id} value={chapter.id} className={cn("rounded-2xl border border-border bg-card shadow-soft overflow-hidden", chapter._locked && "opacity-60")}>
                      <AccordionTrigger className="px-4 py-3 transition-all duration-300 hover:bg-muted/60">
                        <div className="flex-1 text-left flex items-center gap-2">
                          {chapter._locked && <Lock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
                          <div className="flex-1">
                            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                              Chapter {chapter.chapter_number}
                            </div>
                            <div className="text-sm font-semibold text-foreground">{chapter.title}</div>
                            <Progress value={chapter.progress || 0} className="mt-2 h-1.5 bg-muted" />
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-2 pb-3 px-2">
                        {/* Chapter Content button */}
                        <Button
                          variant="ghost"
                          className={cn(
                            "mb-3 w-full justify-start rounded-xl text-sm transition-all duration-300",
                            selectedChapter?.id === chapter.id && !selectedTopic
                              ? "bg-primary text-primary-foreground shadow-soft"
                              : "bg-muted/60 text-muted-foreground hover:bg-muted"
                          )}
                          onClick={(e) => e.preventDefault()}
                        >
                          <div className={cn(
                            "mr-2 rounded-lg p-1.5",
                            selectedChapter?.id === chapter.id && !selectedTopic
                              ? "bg-primary-foreground/20"
                              : "bg-background"
                          )}>
                            {chapter._locked ? <Lock className="h-4 w-4" /> : <FolderOpen className="h-4 w-4" />}
                          </div>
                          Whole chapter
                        </Button>

                        {/* Topics section */}
                        <div className="ml-2 space-y-1 border-l-2 border-border pl-3">
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Topics</p>
                          {chapter.topics?.length > 0 ? (
                            chapter.topics.map((topic: any) => (
                              <Button
                                key={topic.id}
                                variant="ghost"
                                className={cn(
                                  "h-auto min-h-9 w-full items-start justify-start rounded-xl py-2 text-sm transition-all duration-300",
                                  selectedTopic?.id === topic.id
                                    ? "bg-primary text-primary-foreground shadow-soft"
                                    : "hover:bg-secondary"
                                )}
                                onClick={() => {
                                  if (chapter._locked) { setLockOpen(true); return; }
                                  setSelectedTopic(topic);
                                  setSelectedChapter(null);
                                  setChapterTab(null);
                                  setActiveTab("videos");
                                  setSidebarCollapsed(true);
                                }}

                              >
                                {chapter._locked ? (
                                  <div className="mr-2 rounded-full bg-muted p-1 text-muted-foreground">
                                    <Lock className="h-3 w-3" />
                                  </div>
                                ) : topic.completed ? (
                                  <div className="mr-2 rounded-full bg-success/15 p-1 text-success">
                                    <CheckCircle className="h-3 w-3" />
                                  </div>
                                ) : (
                                  <div className={cn(
                                    "mr-2 rounded-full p-1",
                                    selectedTopic?.id === topic.id
                                      ? "bg-primary-foreground/20"
                                      : "bg-muted text-muted-foreground"
                                  )}>
                                    <Circle className="h-3 w-3" />
                                  </div>
                                )}
                                <span className="flex-1 text-left whitespace-normal break-words">{topic.title}</span>
                              </Button>
                            ))
                          ) : (
                            <p className="py-2 text-sm text-muted-foreground">
                              No topics here yet
                            </p>
                          )}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    {selectedSubjectId ? "No chapters in this subject yet. Check back soon." : "Pick a subject above to see its chapters."}
                  </p>
                </div>
              )}
            </div>
          </aside>

          <main className="flex-1 overflow-y-auto overflow-x-hidden min-w-0 p-6 lg:p-8">
            {renderTabsContent()}
          </main>
        </div>
      </div>
      <BottomNav />

      <AlertDialog
        open={pendingTabSwitch !== null || pendingRoute !== null || blocker.state === 'blocked'}
        onOpenChange={(open) => {
          if (!open) {
            console.log('[AIGate] dialog dismissed via overlay');
            setPendingTabSwitch(null);
            setPendingRoute(null);
            if (blocker.state === 'blocked') blocker.reset?.();
          }
        }}
      >
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Your answer is ready to watch</AlertDialogTitle>
            <AlertDialogDescription>
              {aiJob.job?.question && (
                <span className="mb-2 block rounded-xl bg-muted p-3 text-sm italic text-foreground">
                  "{aiJob.job.question}"
                </span>
              )}
              Watch it now? If you leave, this answer will be lost.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="rounded-full"
              onClick={() => {
                console.log('[AIGate] dialog → Cancel and leave', { pendingTabSwitch, pendingRoute });
                aiJob.clearJob();
                if (pendingRoute) {
                  const target = pendingRoute;
                  setPendingRoute(null);
                  setPendingTabSwitch(null);
                  navigate(target);
                } else if (pendingTabSwitch) {
                  const target = pendingTabSwitch;
                  setPendingTabSwitch(null);
                  setActiveTab(target);
                  if (target === 'ai-assistant') setSidebarCollapsed(true);
                }
                if (blocker.state === 'blocked') blocker.proceed?.();
              }}
            >
              Leave anyway
            </AlertDialogCancel>
            <AlertDialogAction
              className="rounded-full"
              onClick={() => {
                console.log('[AIGate] dialog → Watch presentation');
                aiJob.acknowledgeAndConfirm();
                setPendingTabSwitch(null);
                setPendingRoute(null);
                setActiveTab('ai-assistant');
                setSidebarCollapsed(true);
                if (blocker.state === 'blocked') blocker.reset?.();
              }}
            >
              Watch now
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>

  );
}

/**
 * Chapter-level Notes wrapper: lets the user pick a topic within the chapter
 * and renders the standard NotesTab for that topic.
 */
function ChapterNotes({
  chapter,
  subjectId,
}: {
  chapter: any;
  subjectId?: string;
}) {
  const topics: any[] = Array.isArray(chapter?.topics) ? chapter.topics : [];
  const [activeTopicId, setActiveTopicId] = useState<string | null>(
    topics[0]?.id ?? null
  );

  if (topics.length === 0) {
    return (
      <div className="space-y-2 rounded-2xl border border-border bg-card p-10 text-center shadow-soft">
        <p className="font-medium text-foreground">No notes for this chapter yet</p>
        <p className="text-sm text-muted-foreground">
          Notes appear here once a topic in this chapter has them.
        </p>
      </div>
    );
  }

  const active = topics.find((t) => t.id === activeTopicId) || topics[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {topics.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setActiveTopicId(t.id)}
            className={
              "text-xs px-3 py-1.5 rounded-full border transition-colors " +
              (t.id === active.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-secondary text-secondary-foreground hover:bg-muted border-border")
            }
          >
            {i + 1}. {t.title}
          </button>
        ))}
      </div>
      <NotesTab
        topicId={active.id}
        chapterId={chapter.id}
        subjectId={subjectId}
        topicTitle={active.title}
      />
    </div>
  );
}
