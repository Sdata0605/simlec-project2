import { Link, useParams, useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { goHome } from "@/lib/goHome";
import { SmartHeader } from "@/components/SmartHeader";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEO";
import { generateCourseSchema, generateBreadcrumbSchema } from "@/lib/seo/structuredData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSubjectDetail, useSubjectChapterTopics, useCheckSubjectEnrollment, useSiblingSubjects } from "@/hooks/useSubjectDetail";
import { useIsMobile } from "@/hooks/use-mobile";
import { BottomNav } from "@/components/mobile/BottomNav";
import {
  BookOpen,
  Clock,
  Lock,
  CheckCircle2,
  Brain,
  MessageCircle,
  FileQuestion,
  Target,
  Calendar,
  FileText,
  ClipboardCheck,
  PlayCircle,
  FileDown,
  ArrowLeft,
  GraduationCap,
  ChevronRight,
  ShoppingCart
} from "lucide-react";

// Sibling subject navigation pills (used on all viewports)
const SiblingSubjectNav = ({ siblingData, currentSubjectId, courseSlug }: { siblingData: any[], currentSubjectId: string, courseSlug?: string }) => {
  if (!siblingData || siblingData.length === 0) return null;

  // Filter to only the matching course if courseSlug is provided
  const filteredData = courseSlug
    ? siblingData.filter((g: any) => g.courseSlug === courseSlug)
    : siblingData;

  if (filteredData.length === 0) return null;

  return (
    <div className="space-y-2">
      {filteredData.map((courseGroup: any) => (
        <div key={courseGroup.courseId}>
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="h-3.5 w-3.5 text-muted-foreground" />
            <Link to={`/course/${courseGroup.courseSlug}`} className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium">
              {courseGroup.courseName}
            </Link>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {courseGroup.subjects.map((sub: any) => (
              <Link
                key={sub.id}
                to={`/subject/${sub.slug}${courseSlug ? `?course=${courseSlug}` : ''}`}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  sub.id === currentSubjectId
                    ? "bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground border border-primary"
                    : "rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {sub.name}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const SubjectDetail = () => {
  const { subjectSlug } = useParams<{ subjectSlug: string }>();
  const [searchParams] = useSearchParams();
  const courseSlug = searchParams.get('course') || undefined;
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const { data: subject, isLoading: loadingSubject } = useSubjectDetail(subjectSlug);
  const { data: chaptersData, isLoading: loadingChapters } = useSubjectChapterTopics(subject?.id);
  const { data: enrollmentData } = useCheckSubjectEnrollment(subject?.id);
  const { data: siblingData } = useSiblingSubjects(subject?.id);

  const isEnrolled = enrollmentData?.isEnrolled || false;
  const enrolledCourses = enrollmentData?.courses || [];

  // Determine enroll URL: prefer courseSlug from URL, then first sibling course, fallback to /programs
  const enrollUrl = courseSlug
    ? `/enroll/${courseSlug}`
    : siblingData && siblingData.length > 0 && siblingData[0].courseSlug
      ? `/enroll/${siblingData[0].courseSlug}`
      : "/programs";

  // Coming-soon courses cannot be enrolled in yet, so hide the Enroll buttons for them.
  const enrollTargetSlug = courseSlug ?? siblingData?.[0]?.courseSlug;
  const { data: enrollTargetCourse } = useQuery({
    queryKey: ["subject-enroll-target", enrollTargetSlug],
    enabled: !!enrollTargetSlug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("is_coming_soon")
        .eq("slug", enrollTargetSlug!)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const enrollBlocked = !!enrollTargetCourse?.is_coming_soon;

  const features = [
    { icon: Brain, title: "AI tutorial", description: "Lessons that adjust to your pace" },
    { icon: MessageCircle, title: "AI help", description: "Ask the AI tutor about any topic" },
    { icon: FileQuestion, title: "Question bank", description: "Questions for every chapter" },
    { icon: Target, title: "Practice sessions", description: "Practise topic by topic" },
    { icon: Calendar, title: "Daily practice tests", description: "A short test each day" },
    { icon: FileText, title: "Notes", description: "Notes for each chapter" },
    { icon: ClipboardCheck, title: "Assignments", description: "Assignments with feedback" },
  ];

  const totalTopics = chaptersData?.reduce((acc: number, ch: any) => acc + (ch.subject_topics?.length || 0), 0) || 0;

  // Keyword-rich SEO metadata
  const subjectName = subject?.name || "";
  const seoTitle = subjectName ? `${subjectName} Online Classes – Video Lectures, Notes & Tests` : "Subject";
  const seoDescription = subjectName
    ? `Learn ${subjectName} online with ${chaptersData?.length || 0}+ chapters, video lectures, AI doubt solver, practice questions and mock tests. ${subject?.description ? subject.description.slice(0, 100) : 'Comprehensive coverage aligned with NEET, JEE & board exam syllabus.'} Enroll today.`
    : "";
  const seoKeywords = subjectName
    ? `${subjectName} online classes, ${subjectName} online lectures, ${subjectName} video lectures, ${subjectName} online tuition, ${subjectName} mock test, ${subjectName} MCQ practice, ${subjectName} for NEET, ${subjectName} for JEE, online learning, AI tutor`
    : "";
  const seoCanonical = subjectSlug ? `https://lumora.example/subject/${subjectSlug}` : undefined;
  const subjectStructuredData = subject ? {
    "@context": "https://schema.org",
    "@graph": [
      generateCourseSchema({
        name: `${subjectName} Online Classes`,
        description: subject.description || `Complete ${subjectName} online course with video lectures, practice tests and AI doubt clearing.`,
      }),
      generateBreadcrumbSchema([
        { name: "Home", url: "https://lumora.example/" },
        { name: "Programs", url: "https://lumora.example/programs" },
        { name: subjectName, url: `https://lumora.example/subject/${subjectSlug}` },
      ]),
    ],
  } : undefined;
  // Loading state
  if (loadingSubject || loadingChapters) {
    if (isMobile) {
      return (
        <div className="min-h-screen bg-background">
          <div className="flex items-center gap-3 px-4 py-3 border-b">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-5 w-48" />
          </div>
          <Skeleton className="mx-4 mt-4 h-48 rounded-xl" />
          <div className="px-4 mt-4 space-y-3">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
          <BottomNav />
        </div>
      );
    }
    return (
      <div className="min-h-screen flex flex-col">
        <SmartHeader />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <Skeleton className="h-64 mb-8" />
            <Skeleton className="h-12 w-96 mb-4" />
            <div className="space-y-4">
              {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32" />)}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Not found state
  if (!subject) {
    if (isMobile) {
      return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
            <button onClick={() => navigate("/programs")} className="p-1.5 rounded-full bg-card border border-border"><ArrowLeft className="h-5 w-5" /></button>
            <span className="font-semibold">Not found</span>
          </div>
          <div className="flex-1 flex items-center justify-center p-6 text-center">
            <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <BookOpen className="h-6 w-6" />
              </div>
              <h1 className="text-base font-semibold text-foreground">We couldn't find this subject</h1>
              <p className="mt-1 text-sm text-muted-foreground">The link may be old, or the subject is no longer listed.</p>
              <Button size="sm" className="mt-4 rounded-full" onClick={() => navigate("/programs")}>Browse courses</Button>
            </div>
          </div>
          <BottomNav />
        </div>
      );
    }
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <SmartHeader />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-md w-full rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BookOpen className="h-6 w-6" />
            </div>
            <h1 className="text-base font-semibold text-foreground">We couldn't find this subject</h1>
            <p className="mt-1 text-sm text-muted-foreground">The link may be old, or the subject is no longer listed.</p>
            <Button className="mt-4 rounded-full" onClick={() => goHome(navigate)}>Back to home</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ============ MOBILE LAYOUT ============
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background pb-36">
        <SEOHead
          title={seoTitle}
          description={seoDescription}
          keywords={seoKeywords}
          canonicalUrl={seoCanonical}
          structuredData={subjectStructuredData}
        />

        {/* Mobile Header */}
        <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={() => navigate("/programs")}
              className="p-1.5 rounded-full bg-card border border-border transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="flex-1 font-semibold text-sm line-clamp-1">{subject.name}</h1>
          </div>
        </div>

        {/* Sibling Subject Navigation */}
        {siblingData && siblingData.length > 0 && (
          <div className="px-4 pt-3">
            <SiblingSubjectNav siblingData={siblingData} currentSubjectId={subject.id} courseSlug={courseSlug} />
          </div>
        )}

        {/* Thumbnail */}
        {subject.thumbnail_url && (
          <div className="mx-4 mt-3">
            <img
              src={subject.thumbnail_url}
              alt={subject.name}
              className="w-full aspect-video rounded-2xl border border-border shadow-soft object-cover"
            />
          </div>
        )}

        {/* Subject Info */}
        <div className="px-4 mt-4 space-y-3">
          {subject.categories && (
            <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              {subject.categories.name}
            </Badge>
          )}

          <h2 className="text-lg font-bold leading-snug">{subject.name}</h2>

          {subject.description && (
            <p className="text-sm text-muted-foreground leading-relaxed">{subject.description}</p>
          )}

          {/* Stats */}
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1 bg-secondary rounded-full px-2.5 py-1">
              <BookOpen className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs font-semibold">{chaptersData?.length || 0} chapters</span>
            </div>
            <div className="flex items-center gap-1 bg-secondary rounded-full px-2.5 py-1">
              <FileText className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs font-semibold">{totalTopics} topics</span>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="px-4 mt-5 space-y-5">

          {/* Learning Features */}
          <Card className="rounded-2xl border border-border bg-card shadow-soft">
            <CardHeader className="p-5 pb-1">
              <CardTitle className="flex items-center gap-2 text-sm font-bold">
                <Brain className="h-4 w-4 text-primary" />
                What you get
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-2">
              <div className="grid grid-cols-2 gap-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 rounded-2xl border border-border bg-muted/50 relative">
                    <div className="p-1.5 rounded-md bg-primary/10">
                      <feature.icon className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-[11px] font-medium leading-tight">{feature.title}</span>
                    {!isEnrolled && <Lock className="h-2.5 w-2.5 text-muted-foreground absolute top-1.5 right-1.5" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Curriculum */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-2 font-bold text-sm">
              <BookOpen className="h-4 w-4 text-primary" />
              Chapters ({chaptersData?.length || 0})
            </h3>

            {!chaptersData || chaptersData.length === 0 ? (
              <Card className="rounded-2xl border border-border bg-muted/50"><CardContent className="p-5 text-center"><p className="text-sm text-muted-foreground">Chapters for this subject are on the way.</p></CardContent></Card>
            ) : (
              <Accordion type="single" collapsible className="space-y-2">
                {chaptersData.map((chapter: any) => (
                  <Card key={chapter.id} className="rounded-2xl border border-border bg-card shadow-soft">
                    <AccordionItem value={`chapter-${chapter.id}`} className="border-0">
                      <AccordionTrigger className="px-3 py-2.5 hover:no-underline">
                        <div className="flex items-start gap-2 text-left flex-1">
                          <Badge variant="outline" className="shrink-0 text-[10px] px-1.5">
                            Ch {chapter.chapter_number}
                          </Badge>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-semibold line-clamp-2">{chapter.title}</h4>
                            <div className="flex gap-1.5 mt-1">
                              <span className="text-[10px] text-muted-foreground">{chapter.subject_topics?.length || 0} topics</span>
                              {chapter.pdf_url && <Badge variant="secondary" className="text-[9px] px-1 py-0"><FileDown className="h-2 w-2 mr-0.5" />PDF</Badge>}
                              {chapter.video_id && <Badge variant="secondary" className="text-[9px] px-1 py-0"><PlayCircle className="h-2 w-2 mr-0.5" />Video</Badge>}
                            </div>
                          </div>
                          {!isEnrolled && <Lock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="px-3 pb-3 space-y-1.5">
                          {chapter.subject_topics?.map((topic: any) => (
                            <div key={topic.id} className="flex items-center justify-between p-2 rounded-xl border border-border bg-muted/40">
                              <div className="flex items-center gap-2 flex-1 min-w-0">
                                <Badge variant="outline" className="text-[9px] px-1 shrink-0">{topic.topic_number}</Badge>
                                <div className="min-w-0">
                                  <p className="text-[11px] font-medium whitespace-normal break-words">{topic.title}</p>
                                </div>
                              </div>
                              {!isEnrolled && <Lock className="h-3 w-3 text-muted-foreground" />}
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Card>
                ))}
              </Accordion>
            )}
          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div className="fixed bottom-16 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border shadow-soft z-40">
          <div className="px-4 py-3 flex items-center justify-between">
            {isEnrolled ? (
              <>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="text-sm font-semibold text-success">Enrolled</span>
                </div>
                <Button size="sm" className="rounded-full" asChild>
                  <Link to="/dashboard">Start learning</Link>
                </Button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1">
                  <Lock className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Unlock with a course</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" className="rounded-full border-border" asChild>
                    <Link to={enrolledCourses.length > 0 ? `/course/${enrolledCourses[0].slug}` : "/programs"}>
                      <Target className="h-3.5 w-3.5 mr-1.5" />
                      {enrolledCourses.length > 0 ? "Back to course" : "Browse courses"}
                    </Link>
                  </Button>
                  {enrollBlocked ? (
                    <Badge className="rounded-full bg-accent text-accent-foreground">Coming soon</Badge>
                  ) : (
                    <Button size="sm" className="rounded-full" asChild>
                      <Link to={enrollUrl}>
                        <ShoppingCart className="h-3.5 w-3.5 mr-1.5" />
                        Enroll now
                      </Link>
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // ============ DESKTOP / TABLET LAYOUT ============
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        canonicalUrl={seoCanonical}
        structuredData={subjectStructuredData}
      />
      <SmartHeader />

      <main className="flex-1">
        {/* Sibling Subject Navigation (Desktop/Tablet) */}
        {siblingData && siblingData.length > 0 && (
          <div className="border-b border-border bg-card">
            <div className="container mx-auto max-w-6xl px-4 md:px-6 py-3">
              <SiblingSubjectNav siblingData={siblingData} currentSubjectId={subject.id} courseSlug={courseSlug} />
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="bg-gradient-hero border-b border-border text-foreground">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-12">
            {enrolledCourses.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Part of:
                </span>
                {enrolledCourses.map((course: any, index: number) => (
                  <div key={course.id} className="flex items-center gap-2">
                    <Button asChild variant="link" className="h-auto p-0 text-sm font-medium text-foreground hover:text-primary">
                      <Link to={`/course/${course.slug}`} className="flex items-center gap-1">
                        <ArrowLeft className="h-3 w-3" />
                        {course.name}
                      </Link>
                    </Button>
                    {index < enrolledCourses.length - 1 && <span className="text-muted-foreground">•</span>}
                  </div>
                ))}
              </div>
            )}
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                {subject.categories && (
                  <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    {subject.categories.name}
                  </Badge>
                )}

                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Subject</p>

                <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                  {subject.name}
                </h1>

                {subject.description && (
                  <p className="text-sm text-muted-foreground md:text-base max-w-2xl">
                    {subject.description}
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <div className="flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1">
                    <BookOpen className="h-4 w-4" />
                    <span className="text-sm font-semibold">{chaptersData?.length || 0} chapters</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm font-semibold">{totalTopics} topics</span>
                  </div>
                </div>

                {isEnrolled ? (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center gap-2 rounded-full border border-success/30 bg-success/10 text-success px-3 py-1 w-fit">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="text-sm font-semibold">You're enrolled</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Included in: {enrolledCourses.map((c: any) => c.name).join(", ")}
                    </p>
                    <Button size="sm" asChild className="mt-2 rounded-full">
                      <Link to="/dashboard">Start learning</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center gap-2 rounded-2xl border border-border bg-muted/50 px-3 py-2">
                      <Lock className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm">Enroll in a course that includes this subject to open every chapter.</span>
                    </div>
                    <div className="flex gap-3">
                      <Button size="sm" variant="outline" asChild className="rounded-full border-border">
                        <Link to={enrolledCourses.length > 0 ? `/course/${enrolledCourses[0].slug}` : "/programs"}>
                          <Target className="h-4 w-4 mr-2" />
                          {enrolledCourses.length > 0 ? "Back to course" : "Browse courses"}
                        </Link>
                      </Button>
                      {enrollBlocked ? (
                        <Badge className="rounded-full bg-accent text-accent-foreground">Coming soon</Badge>
                      ) : (
                        <Button size="sm" asChild className="rounded-full">
                          <Link to={enrollUrl}>
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Enroll now
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {subject.thumbnail_url && (
                <div className="relative">
                  <img
                    src={subject.thumbnail_url}
                    alt={subject.name}
                    className="rounded-2xl border border-border shadow-soft w-full h-auto max-h-56 object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 bg-muted/40 border-y border-border">
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-3">What you get with {subject.name}</h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
                Lessons, practice and help, chapter by chapter.
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((feature, index) => (
                <Card key={index} className="relative rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover">
                  <CardContent className="p-5 md:p-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                    {!isEnrolled && (
                      <div className="absolute top-4 right-4 p-2 rounded-full bg-muted">
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-8 md:mb-12">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">Chapters and topics</h2>
              <p className="text-sm md:text-base text-muted-foreground">
                {chaptersData?.length || 0} chapters, in the order you'll study them.
              </p>
            </div>

            {!chaptersData || chaptersData.length === 0 ? (
              <Card className="rounded-2xl border border-border bg-card shadow-soft">
                <CardContent className="p-10 text-center">
                  <p className="text-sm text-muted-foreground">Chapters for this subject are on the way.</p>
                </CardContent>
              </Card>
            ) : (
              <Accordion type="single" collapsible className="space-y-3">
                {chaptersData.map((chapter: any) => (
                  <Card key={chapter.id} className="rounded-2xl border border-border bg-card shadow-soft">
                    <AccordionItem value={`chapter-${chapter.id}`} className="border-0">
                      <AccordionTrigger className="px-5 py-4 hover:no-underline">
                        <div className="flex items-start gap-4 text-left flex-1">
                          <Badge variant="outline" className="shrink-0">Ch {chapter.chapter_number}</Badge>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold">{chapter.title}</h3>
                            {chapter.description && <p className="text-sm text-muted-foreground mt-1">{chapter.description}</p>}
                            <div className="flex gap-2 mt-2">
                              <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{chapter.subject_topics?.length || 0} topics</Badge>
                              {chapter.pdf_url && <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"><FileDown className="h-3 w-3 mr-1" />PDF</Badge>}
                              {chapter.video_id && <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"><PlayCircle className="h-3 w-3 mr-1" />Video</Badge>}
                            </div>
                          </div>
                          {!isEnrolled && <Lock className="h-5 w-5 text-muted-foreground" />}
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="px-6 pb-4 space-y-2">
                          {chapter.subject_topics?.map((topic: any) => (
                            <div key={topic.id} className="flex items-center justify-between p-3 rounded-xl border border-border bg-muted/40">
                              <div className="flex items-center gap-3 flex-1">
                                <Badge variant="outline" className="text-xs">{topic.topic_number}</Badge>
                                <div className="flex-1">
                                  <p className="font-medium">{topic.title}</p>
                                  {topic.description && <p className="text-xs text-muted-foreground mt-0.5">{topic.description}</p>}
                                  <div className="flex gap-2 mt-1">
                                    {topic.pdf_url && <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"><FileDown className="h-3 w-3 mr-1" />PDF</Badge>}
                                    {topic.video_id && <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"><PlayCircle className="h-3 w-3 mr-1" />Video</Badge>}
                                  </div>
                                </div>
                              </div>
                              {!isEnrolled && <Lock className="h-4 w-4 text-muted-foreground" />}
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Card>
                ))}
              </Accordion>
            )}
          </div>
        </section>

        {/* CTA Section */}
        {!isEnrolled && (
          <section className="pb-16 bg-background">
            <div className="container mx-auto max-w-6xl px-4 md:px-6">
              <div className="rounded-2xl bg-gradient-primary text-primary-foreground p-10 text-center">
                <div className="max-w-3xl mx-auto space-y-4 md:space-y-6">
                  <h2 className="text-xl md:text-2xl font-semibold">Ready to study {subject.name}?</h2>
                  <p className="text-sm md:text-base opacity-90">
                    Enroll in a course to open every chapter, topic and practice test for this subject.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center pt-2 md:pt-4">
                    <Button size="lg" variant="outline" asChild className="rounded-full bg-card text-foreground border-border">
                      <Link to={enrolledCourses.length > 0 ? `/course/${enrolledCourses[0].slug}` : "/programs"}>
                        <Target className="h-4 w-4 md:h-5 md:w-5 mr-2" />
                        {enrolledCourses.length > 0 ? "Back to course" : "Browse courses"}
                      </Link>
                    </Button>
                    {enrollBlocked ? (
                      <Badge className="rounded-full bg-card text-foreground px-6 py-2 text-base">Coming soon</Badge>
                    ) : (
                      <Button size="lg" asChild className="rounded-full bg-card text-primary hover:bg-card/90">
                        <Link to={enrollUrl}>
                          <ShoppingCart className="h-4 w-4 md:h-5 md:w-5 mr-2" />
                          Enroll now
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default SubjectDetail;
