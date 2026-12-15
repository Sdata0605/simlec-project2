import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEO";
import Learning from "./Learning";

interface PreviewCourseMeta {
  id: string;
  name: string;
  slug: string;
  short_description: string | null;
  thumbnail_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image_url: string | null;
  seo_canonical_url: string | null;
  is_coming_soon: boolean | null;
}

const usePreviewCourseBySlug = (slug?: string) =>
  useQuery({
    queryKey: ["course-preview-route-meta", slug],
    enabled: !!slug,
    retry: 2,
    queryFn: async (): Promise<PreviewCourseMeta | null> => {
      const { data, error } = await supabase
        .from("courses")
        .select(
          "id, name, slug, short_description, thumbnail_url, seo_title, seo_description, seo_keywords, og_title, og_description, og_image_url, seo_canonical_url, is_coming_soon"
        )
        .eq("slug", slug!)
        .eq("is_active", true)
        .maybeSingle();
      if (error) throw error;
      return (data as PreviewCourseMeta) || null;
    },
  });

const useEnrollmentCheck = (courseId?: string) =>
  useQuery({
    queryKey: ["enrollment-check-for-preview", courseId],
    enabled: !!courseId,
    retry: 1,
    queryFn: async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return { enrolled: false };
      const { data, error } = await supabase
        .from("enrollments")
        .select("id")
        .eq("course_id", courseId!)
        .eq("student_id", session.user.id)
        .maybeSingle();
      if (error) throw error;
      return { enrolled: !!data };
    },
  });

export default function CoursePreviewRoute() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data: course, isLoading: loading } = usePreviewCourseBySlug(slug);
  const { data: enrollment } = useEnrollmentCheck(course?.id);

  useEffect(() => {
    if (course?.id && enrollment?.enrolled) {
      navigate(`/learning/${course.id}`, { replace: true });
    }
  }, [course?.id, enrollment?.enrolled, navigate]);


  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-8 space-y-4">
          <Skeleton className="h-8 w-1/3 rounded-full" />
          <Skeleton className="aspect-video w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="rounded-2xl border border-border bg-card shadow-soft max-w-md w-full">
          <CardContent className="p-8 text-center space-y-3">
            <h3 className="text-base font-semibold text-foreground">We couldn&apos;t find this course</h3>
            <p className="text-sm text-muted-foreground">The preview link may be old, or the course is no longer listed.</p>
            <Button className="rounded-full" onClick={() => navigate("/programs")}>Browse courses</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (enrollment?.enrolled) {
    return null;
  }

  const seoTitle =
    course.seo_title?.trim() ||
    `${course.name} — Online Coaching & Live Classes`;
  const seoDescription =
    course.seo_description?.trim() ||
    course.short_description?.trim() ||
    `${course.name} — online coaching with live classes, recorded video lectures, AI doubt solver and mock tests on Lumora.`;
  const seoKeywords =
    course.seo_keywords?.trim() ||
    `${course.name}, ${course.name} online coaching, ${course.name} video lectures, ${course.name} mock test, Lumora`;
  const ogImage =
    course.og_image_url?.trim() ||
    course.thumbnail_url ||
    undefined;
  const canonical =
    course.seo_canonical_url?.trim() ||
    `https://lumora.example/course/${course.slug}`;

  const previewSeo = {
    title: seoTitle,
    description: seoDescription,
    keywords: seoKeywords,
    ogImage,
    canonicalUrl: canonical,
    ogTitle: course.og_title?.trim() || seoTitle,
    ogDescription: course.og_description?.trim() || seoDescription,
  };

  return (
    <>
      <SEOHead
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        ogImage={ogImage}
        canonicalUrl={canonical}
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: course.name,
            description: seoDescription,
            url: canonical,
            ...(ogImage ? { image: ogImage } : {}),
            provider: {
              "@type": "EducationalOrganization",
              name: "Lumora",
              url: "https://lumora.example",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://lumora.example/" },
              { "@type": "ListItem", position: 2, name: "Programs", item: "https://lumora.example/programs" },
              { "@type": "ListItem", position: 3, name: course.name, item: canonical },
            ],
          },
        ]}
      />
      <Learning
        previewMode
        previewCourseId={course.id}
        previewCourseSlug={course.slug}
        previewCourseName={course.name}
        previewCourseComingSoon={!!course.is_coming_soon}
        previewSeo={previewSeo}
      />
    </>
  );
}
