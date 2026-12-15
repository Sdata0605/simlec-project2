import { lazy, Suspense, useState, useMemo, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { goHome } from "@/lib/goHome";
import { rewriteStorageUrl } from "@/lib/proxyUrl";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SEOHead } from "@/components/SEO";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  GraduationCap,
  ShoppingCart,
  CheckCircle,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Play,
} from "lucide-react";
import { extractYouTubeVideoId, getYouTubeEmbedUrl } from "@/utils/videoUtils";
import { useIsMobile } from "@/hooks/use-mobile";
import { BottomNav } from "@/components/mobile/BottomNav";
import { generateCourseSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/seo/structuredData";
import { stripMarkdown } from "@/lib/stripMarkdown";
import { SmartHeader } from "@/components/SmartHeader";
import { Footer } from "@/components/Footer";
import { FreePreviewCard } from "@/components/course/FreePreviewCard";
import { useCourseFreeAccess } from "@/hooks/useCourseFreeAccess";
import { lazyWithRetry } from "@/lib/lazyWithRetry";

// Lazy-load heavy below-the-fold components so they don't bloat the initial chunk
const CourseAIContentSection = lazyWithRetry(() =>
  import("@/components/course/CourseAIContentSection").then(m => ({ default: m.CourseAIContentSection }))
);
const CourseTrustSection = lazyWithRetry(() =>
  import("@/components/course/CourseTrustSection").then(m => ({ default: m.CourseTrustSection }))
);
const CourseBelowFold = lazyWithRetry(() => import("@/components/course/CourseBelowFold"));
const CourseDemoPlayer = lazyWithRetry(() =>
  import("@/components/program/CourseDemoPlayer").then(m => ({ default: m.CourseDemoPlayer }))
);

/** YouTube facade – shows thumbnail + play button, loads iframe on click */
const YouTubeFacade = ({ videoId, title, className }: { videoId: string; title: string; className?: string }) => {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        src={getYouTubeEmbedUrl(videoId, true)}
        className={className || "w-full h-full"}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title={title}
      />
    );
  }

  return (
    <button
      onClick={() => setLoaded(true)}
      className="relative w-full h-full group cursor-pointer bg-black"
      aria-label={`Play ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        className="w-full h-full object-cover"
        width={480}
        height={360}
        loading="eager"
        {...({ fetchpriority: 'high' } as any)}
      />
      {/* Play button overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
          <Play className="h-7 w-7 md:h-9 md:w-9 text-primary-foreground fill-current ml-1" />
        </div>
      </div>
    </button>
  );
};

const ProgramDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const { data: course, isLoading } = useQuery({
    queryKey: ["program-detail", slug],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_course_detail", { p_slug: slug! });
      if (error) throw error;
      return data as any;
    },
    enabled: !!slug,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
    retry: 1,
  });

  // Fires in PARALLEL with course query (gated on slug, not course.id) to remove waterfall.
  const { data: isEnrolledData } = useQuery({
    queryKey: ["enrollment-check-slug", slug],
    queryFn: async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return false;
      const { data, error } = await supabase.rpc("check_course_enrollment", { p_course_slug: slug! });
      if (error) return false;
      return !!data;
    },
    enabled: !!slug,
    staleTime: 1000 * 60 * 5,
  });

  const isEnrolled = !!isEnrolledData;

  const { data: freeChapters } = useCourseFreeAccess(course?.id);
  const freeChapterCount = freeChapters?.length || 0;

  // Must stay above the early returns below: hooks have to run on every render.
  const courseStructuredData = useMemo(() => {
    if (!course) return undefined;
    const subjectOrder = new Map<string, number>(
      (course.course_subjects || []).map((cs: any) => [cs.popular_subjects?.id || cs.subject_id, cs.display_order ?? 0])
    );
    const subjectNames = (course.course_subjects || [])
      .map((cs: any) => cs.popular_subjects)
      .filter(Boolean)
      .sort((a: any, b: any) => (subjectOrder.get(a.id) ?? 0) - (subjectOrder.get(b.id) ?? 0))
      .map((s: any) => s.name);
    const courseFaqs = [...(course.course_faqs || [])].sort((a: any, b: any) => a.display_order - b.display_order);
    return {
      "@context": "https://schema.org",
      "@graph": [
        generateCourseSchema({
          name: course.name,
          description: course.short_description || course.detailed_description || `Learn ${course.name} with AI`,
          rating: course.rating,
          studentCount: course.student_count,
          duration: course.duration_months,
          price: course.price_inr,
          originalPrice: course.original_price_inr,
          subjects: subjectNames,
        }),
        generateBreadcrumbSchema([
          { name: "Home", url: "https://lumora.example/" },
          { name: "Programs", url: "https://lumora.example/programs" },
          { name: course.name, url: `https://lumora.example/course/${course.slug}` },
        ]),
        ...(courseFaqs.length > 0 ? [generateFAQSchema(courseFaqs.map((f: any) => ({ question: f.question, answer: f.answer })))] : []),
      ],
    };
  }, [course?.id, course?.slug, course?.course_faqs?.length]);

  // Course page view: once per course per browser session.
  const courseSlug: string | undefined = course?.slug;
  const courseName: string | undefined = course?.name;
  const coursePrice: number = Number(course?.price_inr) || 0;

  if (isLoading) {
    if (isMobile) {
      return (
        <div className="min-h-screen bg-background text-foreground">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-5 w-48 rounded-2xl" />
          </div>
          <Skeleton className="mx-4 mt-4 h-48 rounded-2xl" />
          <div className="px-4 mt-4 space-y-3">
            <Skeleton className="h-6 w-3/4 rounded-2xl" />
            <Skeleton className="h-4 w-full rounded-2xl" />
            <Skeleton className="h-10 w-full rounded-2xl" />
          </div>
          <BottomNav />
        </div>
      );
    }
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Suspense fallback={<div className="h-16 border-b border-border" />}>
          <SmartHeader />
        </Suspense>
        <main className="flex-1">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-12">
            <Skeleton className="h-96 mb-8 rounded-2xl" />
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <Skeleton className="h-64 rounded-2xl" />
                <Skeleton className="h-96 rounded-2xl" />
              </div>
              <Skeleton className="h-[600px] rounded-2xl" />
            </div>
          </div>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    );
  }

  if (!course) {
    if (isMobile) {
      return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
            <button onClick={() => navigate("/programs")} className="p-1.5 rounded-full bg-card border border-border">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <span className="font-semibold">Not found</span>
          </div>
          <div className="flex-1 flex items-center justify-center p-4 text-center">
            <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
                <BookOpen className="h-6 w-6" />
              </div>
              <h1 className="text-base font-semibold text-foreground">We couldn't find this course</h1>
              <p className="text-sm text-muted-foreground mt-2">The link may be old, or the course is no longer listed.</p>
              <Button size="sm" className="rounded-full mt-4" onClick={() => navigate("/programs")}>Browse courses</Button>
            </div>
          </div>
          <BottomNav />
        </div>
      );
    }
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Suspense fallback={<div className="h-16 border-b border-border" />}>
          <SmartHeader />
        </Suspense>
        <main className="flex-1 flex items-center justify-center">
          <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center max-w-md mx-auto">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
              <BookOpen className="h-6 w-6" />
            </div>
            <h1 className="text-base font-semibold text-foreground">We couldn't find this course</h1>
            <p className="text-sm text-muted-foreground mt-2">The link may be old, or the course is no longer listed.</p>
            <Button asChild size="default" className="rounded-full mt-4">
              <Link to="/programs">Browse courses</Link>
            </Button>
          </div>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    );
  }

  const subjectOrderMap = new Map<string, number>(
    (course.course_subjects || []).map((cs: any) => [cs.popular_subjects?.id || cs.subject_id, cs.display_order ?? 0])
  );
  const subjects = (course.course_subjects || [])
    .map((cs: any) => cs.popular_subjects)
    .filter(Boolean)
    .sort((a: any, b: any) => (subjectOrderMap.get(a.id) ?? 0) - (subjectOrderMap.get(b.id) ?? 0));

  const categories = course.course_categories?.map((cc: any) => cc.categories).filter(Boolean) || [];
  const faqs = course.course_faqs?.sort((a: any, b: any) => a.display_order - b.display_order) || [];

  const learningPoints = course.what_you_learn ? 
    (Array.isArray(course.what_you_learn) ? course.what_you_learn : []) : [];
  
  const courseIncludes = course.course_includes ? 
    (Array.isArray(course.course_includes) ? course.course_includes : []) : [];

  const promoVideoUrl = (course as any).promotional_video_url;
  const videoId = promoVideoUrl ? extractYouTubeVideoId(promoVideoUrl) : null;
  const ct = (course as any).course_thumbnails;
  const storageUrl = Array.isArray(ct) ? ct[0]?.storage_url : ct?.storage_url;
  const rawThumbnail = storageUrl || (course.thumbnail_url && !course.thumbnail_url.startsWith("data:") ? course.thumbnail_url : null);
  const bannerThumbnail = rewriteStorageUrl(rawThumbnail);

  const canonicalCourseUrl = `https://lumora.example/course/${course.slug}`;
  const subjectListForMeta = subjects.slice(0, 3).map((s: any) => s.name).join(", ");
  const courseMetaDescription =
    course.short_description?.trim() ||
    `${course.name} — online coaching with live classes, recorded video lectures, AI doubt solver & mock tests${subjectListForMeta ? ` covering ${subjectListForMeta}` : ''}${course.price_inr ? `. Starting at ₹${course.price_inr.toLocaleString()}` : ''}${course.student_count ? `. Joined by ${course.student_count.toLocaleString()}+ students.` : '.'} Enroll today.`;
  const courseSeoTitle = `${course.name} | Online Coaching & Live Classes`;
  const courseKeywords = `${course.name}, ${course.name} online coaching, ${course.name} online classes, ${subjectListForMeta ? subjectListForMeta + ' online classes, ' : ''}online lectures, live classes, mock test series, AI doubt solver, video lectures, online learning India`;

  // ============ MOBILE LAYOUT ============
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background text-foreground pb-36">
        <SEOHead
          title={courseSeoTitle}
          description={courseMetaDescription}
          keywords={courseKeywords}
          canonicalUrl={canonicalCourseUrl}
          ogImage={rewriteStorageUrl(storageUrl || (course.thumbnail_url && !course.thumbnail_url.startsWith("data:") ? course.thumbnail_url : null)) || undefined}
          preloadImage={bannerThumbnail || undefined}
          structuredData={courseStructuredData}
        />

        {/* Mobile Header */}
        <div className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={() => navigate("/programs")}
              className="p-1.5 rounded-full bg-card border border-border"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="flex-1 font-semibold text-sm line-clamp-1">{course.name}</h1>
          </div>
        </div>

        {/* Breadcrumb */}
        <nav className="px-4 py-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 flex-wrap">
            <li><Link to="/" onClick={(e) => { e.preventDefault(); goHome(navigate); }} className="hover:text-foreground">Home</Link></li>
            <li><ChevronRight className="h-3 w-3 inline" /></li>
            <li><Link to="/programs" className="hover:text-foreground">Programs</Link></li>
            <li><ChevronRight className="h-3 w-3 inline" /></li>
            <li className="text-foreground font-medium truncate max-w-[200px]">{course.name}</li>
          </ol>
        </nav>

        {/* Video / Thumbnail – YouTube facade */}
        <div className="mx-4 mt-3">
          {videoId ? (
            <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-soft">
              <YouTubeFacade videoId={videoId} title={`${course.name} video`} className="w-full h-full" />
            </div>
          ) : bannerThumbnail ? (
            <img
              src={bannerThumbnail}
              alt={course.name}
              width={640}
              height={360}
              className="w-full aspect-video rounded-2xl object-cover border border-border shadow-soft"
              {...({ fetchpriority: 'high' } as any)}
            />
          ) : null}
        </div>

        {/* Course Info */}
        <div className="px-4 mt-4 space-y-3">
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat: any) => (
                <Badge key={cat.id} variant="secondary" className="text-[10px] px-2 py-0.5">
                  {cat.name}
                </Badge>
              ))}
            </div>
          )}

          <h2 className="text-xl font-semibold text-foreground leading-snug">{course.name}</h2>

          {course.short_description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {stripMarkdown(course.short_description)}
            </p>
          )}

          {!isEnrolled && freeChapterCount > 0 && (
            <div className="-mx-4">
              <FreePreviewCard courseSlug={course.slug} chapterCount={freeChapterCount} />
            </div>
          )}


          {/* Stats row */}
          <div className="flex flex-wrap gap-2">
            {course.rating > 0 && (
              <div className="flex items-center gap-1 bg-secondary rounded-full px-2.5 py-1">
                <Star className="h-3 w-3 fill-primary text-primary" />
                <span className="text-xs font-semibold">{course.rating}</span>
              </div>
            )}
            {course.student_count > 0 && (
              <div className="flex items-center gap-1 bg-secondary rounded-full px-2.5 py-1">
                <Users className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs font-semibold">{course.student_count.toLocaleString()}</span>
              </div>
            )}
            {course.duration_months && (
              <div className="flex items-center gap-1 bg-secondary rounded-full px-2.5 py-1">
                <Clock className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs font-semibold">{course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}</span>
              </div>
            )}
          </div>
        </div>

        {/* Content Sections */}
        <div className="px-4 mt-5 space-y-5">

          {/* Subjects in this course */}
          {subjects.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="flex items-center gap-2 font-semibold text-base text-foreground">
                <GraduationCap className="h-4 w-4 text-primary" />
                Subjects in this course
              </h3>
              <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                {subjects.map((subject: any) => (
                  <Link
                    key={subject.id}
                    to={`/subject/${subject.slug}?course=${slug}`}
                    className="flex-shrink-0 w-36"
                  >
                    <Card className="h-full rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover">
                      <CardContent className="p-3">
                        <div className="flex flex-col items-center text-center gap-2">
                          {rewriteStorageUrl(subject.thumbnail_url) ? (
                            <img
                              src={`${rewriteStorageUrl(subject.thumbnail_url)!}?width=96&height=96&resize=cover&quality=75`}
                              alt={subject.name}
                              width={48}
                              height={48}
                              loading="lazy"
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                              <BookOpen className="h-6 w-6 text-primary" />
                            </div>
                          )}
                          <span className="text-xs font-semibold line-clamp-2">{subject.name}</span>
                          <div className="flex items-center gap-0.5 text-[10px] text-primary font-medium">
                            <span>View</span>
                            <ChevronRight className="h-3 w-3" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* About This Program */}
          {course.detailed_description && (
            <Card className="rounded-2xl border border-border bg-card shadow-soft">
              <CardHeader className="p-4 pb-1">
                <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
                  <BookOpen className="h-4 w-4 text-primary" />
                  About this course
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-1">
                <p className="text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap line-clamp-6">
                  {stripMarkdown(course.detailed_description)}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Below-fold: What You'll Learn, Features, Includes, FAQs */}
          <Suspense fallback={null}>
            <CourseBelowFold
              learningPoints={learningPoints}
              courseIncludes={courseIncludes}
              faqs={faqs}
              isMobile={true}
            />

            {/* AI Content & Trust Sections */}
            <CourseAIContentSection
              courseName={course.name}
              category={course.category}
              whatYouLearn={learningPoints}
              price={course.price_inr}
              originalPrice={course.original_price_inr}
            />
            <CourseTrustSection rating={course.rating} studentCount={course.student_count} />
          </Suspense>

          <Card className="rounded-2xl border border-border bg-card shadow-soft">
            <CardHeader className="p-4 pb-1">
              <CardTitle className="text-base font-semibold text-foreground">At a glance</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1">
              <div className="divide-y divide-border">
                {subjects.length > 0 && (
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-muted-foreground">Subjects</span>
                    <span className="text-xs font-semibold">{subjects.length}</span>
                  </div>
                )}
                {course.duration_months && (
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-muted-foreground">Duration</span>
                    <span className="text-xs font-semibold">{course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}</span>
                  </div>
                )}
                {course.rating > 0 && (
                  <div className="flex items-center justify-between py-2">
                    <span className="text-xs text-muted-foreground">Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-primary text-primary" />
                      <span className="text-xs font-semibold">{course.rating}</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sticky Bottom CTA Bar */}
        <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border shadow-soft z-40 px-4 py-3">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div>
              {course.price_inr > 0 ? (
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-semibold text-foreground">₹{course.price_inr.toLocaleString()}</span>
                  {course.original_price_inr && course.original_price_inr > course.price_inr && (
                    <span className="text-xs line-through text-muted-foreground">
                      ₹{course.original_price_inr.toLocaleString()}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">incl. 18% GST</span>
                </div>
              ) : (
                <span className="text-lg font-semibold text-accent">Free</span>
              )}
            </div>
            {isEnrolled ? (
              <Button
                size="sm"
                className="px-6 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-md"
                onClick={() => navigate(`/learning/${course.id}`)}
              >
                <CheckCircle className="h-4 w-4 mr-1.5" />
                Continue learning
              </Button>
                  ) : course?.is_coming_soon ? (
                     <div className="flex flex-col items-center gap-2">
                       <Badge className="rounded-full bg-accent text-accent-foreground py-2 px-4 text-sm font-semibold">Coming soon</Badge>
                       <Button size="sm" variant="outline" className="text-xs rounded-full border-border" asChild>
                         <Link to="/course/class-10-sslc-karnataka">See the SSLC course →</Link>
                       </Button>
                     </div>
                  ) : (
              <Button size="sm" className="px-6 rounded-full shadow-md" asChild>
                <Link to={`/enroll/${course.slug}`}>
                  Enroll now
                </Link>
              </Button>
            )}
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // ============ DESKTOP LAYOUT ============
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEOHead
        title={courseSeoTitle}
        description={courseMetaDescription}
        keywords={courseKeywords}
        canonicalUrl={canonicalCourseUrl}
        ogImage={rewriteStorageUrl(storageUrl || (course.thumbnail_url && !course.thumbnail_url.startsWith("data:") ? course.thumbnail_url : null)) || undefined}
        preloadImage={bannerThumbnail || undefined}
        structuredData={courseStructuredData}
      />
      <Suspense fallback={<div className="h-16 border-b border-border" />}>
        <SmartHeader />
      </Suspense>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-12">
            {/* Breadcrumb */}
            <nav className="text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5">
                <li><Link to="/" onClick={(e) => { e.preventDefault(); goHome(navigate); }} className="hover:text-foreground transition-colors">Home</Link></li>
                <li><ChevronRight className="h-3.5 w-3.5 inline" /></li>
                <li><Link to="/programs" className="hover:text-foreground transition-colors">Programs</Link></li>
                <li><ChevronRight className="h-3.5 w-3.5 inline" /></li>
                <li className="text-foreground font-medium">{course.name}</li>
              </ol>
            </nav>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="space-y-4">
                {categories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat: any) => (
                      <Badge key={cat.id} variant="secondary" className="text-xs px-2 py-0.5">
                        {cat.name}
                      </Badge>
                    ))}
                  </div>
                )}

                <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                  {course.name}
                </h1>

                {course.short_description && (
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {stripMarkdown(course.short_description)}
                  </p>
                )}

                {subjects.length > 0 && (
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-semibold text-muted-foreground">Subjects</span>
                    {subjects.map((subject: any) => (
                      <Badge key={subject.id} variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-secondary/80">
                        {subject.name}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-4">
                  {course.rating > 0 && course.review_count > 1000 && course.rating >= 4.5 && (
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 rounded-full bg-card border border-border px-3 py-1 text-sm">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span className="text-sm font-semibold">{course.rating}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">({course.review_count.toLocaleString()} reviews)</span>
                    </div>
                  )}

                  {course.student_count > 20000 && (
                    <div className="flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1 text-sm">
                      <Users className="h-4 w-4" />
                      <span className="text-sm font-semibold">{course.student_count.toLocaleString()} students</span>
                    </div>
                  )}

                  {course.duration_months && (
                    <div className="flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1 text-sm">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-semibold">{course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    {course.price_inr > 0 ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-semibold text-foreground [font-family:var(--font-display)]">₹{course.price_inr.toLocaleString()}</span>
                        {course.original_price_inr && course.original_price_inr > course.price_inr && (
                          <>
                            <span className="text-lg text-muted-foreground line-through">
                              ₹{course.original_price_inr.toLocaleString()}
                            </span>
                            <Badge variant="secondary" className="rounded-full bg-accent text-accent-foreground text-xs">
                              {Math.round((1 - course.price_inr / course.original_price_inr) * 100)}% off
                            </Badge>
                          </>
                        )}
                        <span className="text-xs text-muted-foreground">incl. 18% GST</span>
                      </div>
                    ) : (
                      <span className="text-3xl font-semibold text-accent [font-family:var(--font-display)]">Free</span>
                    )}
                  </div>

                  {isEnrolled ? (
                    <Button
                      size="sm"
                      className="px-6 shadow-md rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                      onClick={() => navigate(`/learning/${course.id}`)}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Continue learning
                    </Button>
                  ) : course?.is_coming_soon ? (
                    <Badge className="rounded-full bg-accent text-accent-foreground py-2 px-6 text-lg font-semibold">Coming soon</Badge>
                  ) : (
                    <Button size="sm" className="px-6 shadow-md rounded-full" asChild>
                      <Link to={`/enroll/${course.slug}`}>
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Enroll now
                      </Link>
                    </Button>
                  )}
                </div>
              </div>

              {/* Right Side - Video (facade) or Image */}
              {videoId ? (
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-soft aspect-video bg-gradient-card">
                  <YouTubeFacade videoId={videoId} title={`${course.name} promotional video`} className="absolute inset-0 w-full h-full" />
                </div>
              ) : bannerThumbnail ? (
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-soft aspect-video bg-gradient-card">
                  <img
                    src={bannerThumbnail}
                    alt={course.name}
                    width={640}
                    height={360}
                    className="w-full h-full object-contain"
                    {...({ fetchpriority: 'high' } as any)}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {!isEnrolled && freeChapterCount > 0 && (
          <FreePreviewCard courseSlug={course.slug} chapterCount={freeChapterCount} />
        )}

        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Subjects in this course */}
              {subjects.length > 0 && (
                <Card className="rounded-2xl border border-border bg-card shadow-soft">
                  <CardHeader className="pb-2 md:pb-4">
                    <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
                      <GraduationCap className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                      Subjects in this course
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1 md:mt-2">
                      Open a subject to see every chapter and topic.
                    </p>
                  </CardHeader>
                  <CardContent className="pt-4 md:pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                      {subjects.map((subject: any) => (
                        <Link 
                          key={subject.id}
                          to={`/subject/${subject.slug}?course=${slug}`}
                          className="block group"
                        >
                          <Card className="h-full rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover cursor-pointer">
                            <CardContent className="p-4 md:p-5">
                              <div className="flex items-start gap-3 md:gap-4">
                                {rewriteStorageUrl(subject.thumbnail_url) ? (
                                  <div className="relative">
                                    <img
                                      src={rewriteStorageUrl(subject.thumbnail_url)!}
                                      alt={subject.name}
                                      width={64}
                                      height={64}
                                      loading="lazy"
                                      className="w-12 h-12 md:w-16 md:h-16 rounded-lg object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-primary/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                                  </div>
                                ) : (
                                  <div className="inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <BookOpen className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-bold text-base md:text-lg group-hover:text-primary transition-colors mb-1 line-clamp-1">
                                    {subject.name}
                                  </h4>
                                  {subject.description && (
                                    <p className="text-xs md:text-sm text-muted-foreground line-clamp-2 mb-2">
                                      {subject.description}
                                    </p>
                                  )}
                                  <div className="flex items-center gap-2 text-xs text-primary font-medium">
                                    <span>See chapters</span>
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* About Program */}
              {course.detailed_description && (
                <Card className="rounded-2xl border border-border bg-card shadow-soft">
                  <CardHeader className="pb-2 md:pb-4">
                    <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
                      <BookOpen className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                      About this course
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {stripMarkdown(course.detailed_description)}
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Below-fold: What You'll Learn, Features, FAQs */}
              <Suspense fallback={null}>
                <CourseBelowFold
                  learningPoints={learningPoints}
                  courseIncludes={[]}
                  faqs={faqs}
                  isMobile={false}
                />

                {/* AI Content & Trust Sections */}
                <CourseAIContentSection
                  courseName={course.name}
                  category={course.category}
                  whatYouLearn={learningPoints}
                  price={course.price_inr}
                  originalPrice={course.original_price_inr}
                />
                <CourseTrustSection rating={course.rating} studentCount={course.student_count} />
              </Suspense>
            </div>

            {/* Sidebar - Sticky */}
            <div className="lg:sticky lg:top-24 h-fit space-y-6">
              <Card className="rounded-2xl border border-primary/30 bg-card shadow-soft">
                <CardContent className="p-6 text-center space-y-4">
                  <div>
                    {course.price_inr > 0 ? (
                      <>
                        <div className="text-3xl font-semibold text-foreground mb-1 [font-family:var(--font-display)]">
                          ₹{course.price_inr.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground mb-1">incl. 18% GST</div>
                        {course.original_price_inr && course.original_price_inr > course.price_inr && (
                          <div className="text-sm text-muted-foreground">
                            <span className="line-through">₹{course.original_price_inr.toLocaleString()}</span>
                            <Badge variant="secondary" className="ml-2 rounded-full bg-accent text-accent-foreground">
                              You save ₹{(course.original_price_inr - course.price_inr).toLocaleString()}
                            </Badge>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-3xl font-semibold text-accent [font-family:var(--font-display)]">Free</div>
                    )}
                  </div>
                  {isEnrolled ? (
                    <Button
                      size="lg"
                      className="w-full text-lg shadow-md rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                      onClick={() => navigate(`/learning/${course.id}`)}
                    >
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Continue learning
                    </Button>
                  ) : course?.is_coming_soon ? (
                    <Badge className="rounded-full bg-accent text-accent-foreground py-3 px-6 text-lg font-semibold w-full text-center">Coming soon</Badge>
                  ) : (
                    <>
                      <Button size="lg" className="w-full text-lg shadow-md rounded-full" asChild>
                        <Link to={`/enroll/${course.slug}`}>
                          <ShoppingCart className="h-5 w-5 mr-2" />
                          Enroll now
                        </Link>
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card className="rounded-2xl border border-border bg-card shadow-soft">
                <CardHeader>
                  <CardTitle className="text-xl">At a glance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {subjects.length > 0 && (
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Subjects</span>
                      <span className="font-semibold text-lg">{subjects.length}</span>
                    </div>
                  )}
                  {course.duration_months && (
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-semibold text-lg">{course.duration_months} {course.duration_months === 1 ? 'month' : 'months'}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Students</span>
                    <span className="font-semibold text-lg">{course.student_count?.toLocaleString() ?? 0}</span>
                  </div>
                  {course.rating > 0 && (
                    <div className="flex items-center justify-between py-3">
                      <span className="text-muted-foreground">Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-primary text-primary" />
                        <span className="font-semibold text-lg">{course.rating}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {courseIncludes.length > 0 && (
                <Suspense fallback={<Skeleton className="h-48 rounded-2xl" />}>
                  <Card className="rounded-2xl border border-border bg-card shadow-soft">
                    <CardHeader>
                      <CardTitle className="text-xl">What's included</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="space-y-3">
                        {courseIncludes.map((item: any, index: number) => {
                          const text = typeof item === 'string' ? item : item.text || item.title || '';
                          return (
                            <div key={index} className="flex items-start gap-3">
                              <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                              <p className="text-sm text-muted-foreground">{text}</p>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </Suspense>
              )}
            </div>
          </div>
        </div>

        {/* Final CTA Section */}
        <section className="container mx-auto max-w-6xl px-4 md:px-6 pb-16">
          <div className="rounded-2xl bg-gradient-primary text-primary-foreground p-10 text-center">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">
              Ready to start {course.name}?
            </h2>
            <p className="text-sm md:text-base opacity-90 mb-8 max-w-2xl mx-auto">
              Enroll once and get every subject, chapter and practice test in this course.
            </p>
            {isEnrolled ? (
              <Button
                size="lg"
                className="text-lg px-8 shadow-xl rounded-full bg-card text-foreground hover:bg-card/90"
                onClick={() => navigate(`/learning/${course.id}`)}
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Continue learning
              </Button>
            ) : course.is_coming_soon ? (
              <Badge className="rounded-full bg-card text-foreground py-3 px-6 text-lg font-semibold">Coming soon</Badge>
            ) : (
              <Button size="lg" className="text-lg px-8 shadow-xl rounded-full bg-card text-primary hover:bg-card/90" asChild>
                <Link to={`/enroll/${course.slug}`}>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Enroll now
                </Link>
              </Button>
            )}
          </div>
        </section>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default ProgramDetail;
