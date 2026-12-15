import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useParams, Link, useNavigate } from "react-router-dom";
import { goHome } from "@/lib/goHome";
import { SEOHead } from "@/components/SEO/SEOHead";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft, BookOpen, Share2, Link as LinkIcon, Clock, Hash } from "lucide-react";
import { format } from "date-fns";
import { useState, useMemo } from "react";

interface BlogSection {
  heading: string;
  content: string;
  image_url: string | null;
}

interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  meta_description: string;
  keywords: string[];
  sections: BlogSection[];
  featured_image_url: string | null;
  published_at: string;
  course_id: string | null;
  courses?: { name: string; slug: string } | null;
}

const SECTION_COLORS = [
  "from-primary/20 to-primary/5",
  "from-accent/20 to-accent/5",
  "from-primary/15 via-accent/10 to-primary/5",
  "from-accent/15 to-primary/10",
  "from-primary/10 to-accent/15",
  "from-accent/10 via-primary/5 to-accent/5",
];

const SECTION_ICONS = ["📖", "🎯", "💡", "🚀", "📝", "✨"];

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const { data: post, isLoading } = useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*, courses(name, slug)")
        .eq("slug", slug!)
        .eq("status", "published")
        .single();
      if (error) throw error;
      return data as unknown as BlogPostData;
    },
    enabled: !!slug,
  });

  // Must stay above the early returns below: hooks have to run on every render.
  const structuredData = useMemo(() => (post ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.meta_description,
    "image": post.featured_image_url || undefined,
    "datePublished": post.published_at,
    "author": { "@type": "Organization", "name": "Lumora" },
    "publisher": { "@type": "Organization", "name": "Lumora" },
    "keywords": post.keywords?.join(", "),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${typeof window !== 'undefined' ? window.location.origin : 'https://lumora.example'}/blog/${post.slug}`,
    },
  } : undefined), [post?.slug, post?.title, post?.published_at, post?.featured_image_url, post?.meta_description, post?.keywords]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background text-foreground">
          <div className="animate-pulse">
            <div className="h-[300px] bg-muted" />
            <div className="container mx-auto max-w-3xl px-4 md:px-6 py-12 space-y-6">
              <div className="h-10 bg-muted rounded-full w-3/4" />
              <div className="h-5 bg-muted rounded-full w-1/3" />
              <div className="space-y-4">
                <div className="h-4 bg-muted rounded-full w-full" />
                <div className="h-4 bg-muted rounded-full w-5/6" />
                <div className="h-4 bg-muted rounded-full w-4/5" />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
          <div className="rounded-2xl border border-border bg-card shadow-soft max-w-md w-full p-10 text-center">
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BookOpen className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">We couldn't find that post</h1>
            <p className="mt-2 text-sm text-muted-foreground">It may have been moved or unpublished.</p>
            <Link to="/blog" className="mt-6 inline-block">
              <Button variant="outline" className="rounded-full border-border"><ArrowLeft className="mr-2 h-4 w-4" /> Back to the blog</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const sections = (Array.isArray(post.sections) ? post.sections : []) as BlogSection[];
  const wordCount = sections.reduce((acc, s) => acc + (s.content?.split(/\s+/).length || 0), 0);
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <>
      <SEOHead
        title={post.title}
        description={post.meta_description || ""}
        keywords={post.keywords?.join(", ")}
        canonicalUrl={`https://lumora.example/blog/${post.slug}`}
        ogImage={post.featured_image_url || undefined}
        preloadImage={post.featured_image_url || undefined}
        ogType="article"
        structuredData={structuredData}
      />
      <Header />
      <main className="min-h-screen bg-background text-foreground">
        {/* Hero */}
        <div className="relative">
          {post.featured_image_url ? (
            <div className="relative h-[280px] md:h-[400px] overflow-hidden">
              <img
                src={post.featured_image_url}
                alt={post.title}
                className="w-full h-full object-cover"
                decoding="async"
                {...({ fetchpriority: 'high' } as any)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
            </div>
          ) : (
            <div className="h-[180px] md:h-[240px] bg-gradient-hero border-b border-border" />
          )}

          <div className="container mx-auto max-w-3xl px-4 md:px-6 relative z-10" style={{ marginTop: post.featured_image_url ? '-120px' : '-60px' }}>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
              <Link to="/" onClick={(e) => { e.preventDefault(); goHome(navigate); }} className="hover:text-foreground transition-colors">Home</Link>
              <span className="opacity-40">/</span>
              <Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link>
              <span className="opacity-40">/</span>
              <span className="text-foreground/70 line-clamp-1">{post.title}</span>
            </nav>

            <header className="mb-8">
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight mb-4 text-foreground">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(post.published_at), "MMMM d, yyyy")}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {readingTime} min read
                </span>
                {post.courses && (
                  <Link to={`/course/${post.courses.slug}`}>
                    <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-primary/10 transition-colors">
                      <BookOpen className="h-3 w-3 mr-1" />
                      {post.courses.name}
                    </Badge>
                  </Link>
                )}
              </div>
            </header>
          </div>
        </div>

        <article className="container mx-auto max-w-3xl px-4 md:px-6 pb-16">
          {/* Table of Contents */}
          {sections.length > 2 && (
            <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-6 mb-10">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent mb-3 flex items-center gap-2">
                <Hash className="h-4 w-4 text-accent" /> In this article
              </h3>
              <nav className="space-y-1.5">
                {sections.map((section, i) => (
                  <a
                    key={i}
                    href={`#section-${i}`}
                    className="block text-sm text-muted-foreground hover:text-foreground py-1 pl-3 border-l-2 border-border hover:border-primary transition-colors"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
            </div>
          )}

          {/* Sections */}
          <div className="space-y-12">
            {sections.map((section, i) => (
              <section key={i} id={`section-${i}`} className="scroll-mt-24">
                {/* Section divider */}
                {i > 0 && (
                  <div className="h-px bg-border mb-8" />
                )}

                <h2 className="text-2xl md:text-[1.75rem] font-semibold text-foreground leading-tight mb-4">
                  {section.heading}
                </h2>

                {/* Section image */}
                {section.image_url ? (
                  <div className="rounded-2xl overflow-hidden mb-6 border border-border">
                    <img
                      src={section.image_url}
                      alt={section.heading}
                      className="w-full h-auto max-h-[400px] object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : null}

                <div className="text-base md:text-[1.0625rem] text-foreground/85 leading-[1.8] whitespace-pre-line">
                  {i === 0 ? (
                    <>
                      <span className="text-5xl font-semibold text-primary float-left mr-3 mt-1 leading-none [font-family:var(--font-display)]">
                        {section.content.charAt(0)}
                      </span>
                      {section.content.slice(1)}
                    </>
                  ) : (
                    section.content
                  )}
                </div>
              </section>
            ))}
          </div>

          {/* Keywords */}
          {post.keywords && post.keywords.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-3">Topics</h3>
              <div className="flex flex-wrap gap-2">
                {post.keywords.map((kw, i) => (
                  <Badge
                    key={i}
                    variant="outline"
                    className="rounded-full border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground hover:bg-primary/5 transition-colors cursor-default"
                  >
                    {kw}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Share */}
          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Share2 className="h-4 w-4" /> Share
            </span>
            <Button variant="outline" size="sm" onClick={handleCopyLink} className="rounded-full border-border text-xs">
              <LinkIcon className="h-3.5 w-3.5 mr-1.5" />
              {copied ? "Link copied" : "Copy link"}
            </Button>
          </div>

          {/* Course CTA */}
          {post.courses && (
            <div className="mt-10 rounded-2xl border border-border bg-gradient-card shadow-soft p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Want to study {post.courses.name}?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    See what the course covers, how lessons work and how to enrol.
                  </p>
                  <Link to={`/course/${post.courses.slug}`}>
                    <Button size="lg" className="rounded-full">View course <ArrowLeft className="ml-2 h-4 w-4 rotate-180" /></Button>
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Back */}
          <div className="mt-12">
            <Link to="/blog">
              <Button variant="ghost" className="rounded-full text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" /> All posts
              </Button>
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
};

export default BlogPost;
