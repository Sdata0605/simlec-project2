import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEO/SEOHead";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InfoHero } from "@/components/redesign/info/InfoHero";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { format } from "date-fns";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  meta_description: string;
  keywords: string[];
  featured_image_url: string | null;
  published_at: string;
  course_id: string | null;
  courses?: { name: string; slug: string } | null;
}

const BlogListing = () => {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, title, slug, meta_description, keywords, featured_image_url, published_at, course_id, courses(name, slug)")
        .eq("status", "published")
        .order("published_at", { ascending: false });
      if (error) throw error;
      return data as unknown as BlogPost[];
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Lumora Blog",
    "description": "Expert educational insights, study tips, and course guides from Lumora",
    "url": `${window.location.origin}/blog`,
  };

  const featuredPost = posts?.[0];
  const remainingPosts = posts?.slice(1) || [];

  return (
    <>
      <SEOHead
        title="Blog - Educational Insights & Study Tips"
        description="Expert educational insights, study tips, exam strategies, and course guides. Stay updated with Lumora's latest learning resources."
        keywords="education blog, study tips, exam preparation, online learning, Lumora"
        canonicalUrl="https://lumora.example/blog"
        structuredData={structuredData}
      />
      <Header />
      <main className="min-h-screen bg-background text-foreground">
        <InfoHero
          eyebrow="Lumora blog"
          title="Ideas for learning smarter"
          subtitle="Study tips, exam strategies and plain-language guides to help you learn with less stress."
        />

        <section className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14">
          <div>
            {isLoading ? (
              <div className="space-y-5 md:space-y-8">
                <div className="h-[360px] rounded-2xl bg-muted animate-pulse" />
                <div className="grid gap-5 md:grid-cols-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-72 rounded-2xl bg-muted animate-pulse" />
                  ))}
                </div>
              </div>
            ) : posts && posts.length > 0 ? (
              <div className="space-y-5 md:space-y-8">
                {/* Featured Post */}
                {featuredPost && (
                  <Link to={`/blog/${featuredPost.slug}`} className="group block">
                    <article className="relative rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover overflow-hidden">
                      <div className="grid md:grid-cols-2">
                        <div className="relative h-56 md:h-[400px] overflow-hidden">
                          {featuredPost.featured_image_url ? (
                            <img
                              src={featuredPost.featured_image_url}
                              alt={featuredPost.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              decoding="async"
                              {...({ fetchpriority: 'high' } as any)}
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-card flex items-center justify-center">
                              <BookOpen className="h-14 w-14 text-primary/30" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                        </div>
                        <div className="p-6 md:p-10 flex flex-col justify-center">
                          <div className="flex items-center gap-3 mb-4">
                            <Badge className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground hover:bg-primary">Featured</Badge>
                            {featuredPost.courses && (
                              <Badge variant="secondary" className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{featuredPost.courses.name}</Badge>
                            )}
                          </div>
                          <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4 leading-tight group-hover:text-primary transition-colors duration-300">
                            {featuredPost.title}
                          </h2>
                          <p className="text-base text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                            {featuredPost.meta_description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              {format(new Date(featuredPost.published_at), "MMM d, yyyy")}
                            </span>
                            <span className="flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-300">
                              Read article <ArrowRight className="h-4 w-4" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                )}

                {/* Remaining Posts Grid */}
                {remainingPosts.length > 0 && (
                  <div className="grid gap-5 md:grid-cols-2">
                    {remainingPosts.map((post) => (
                      <Link key={post.id} to={`/blog/${post.slug}`} className="group block">
                        <article className="h-full rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover overflow-hidden">
                          <div className="relative h-48 overflow-hidden">
                            {post.featured_image_url ? (
                              <img
                                src={post.featured_image_url}
                                alt={post.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-card flex items-center justify-center">
                                <BookOpen className="h-10 w-10 text-primary/25" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>
                          <div className="p-5 md:p-6 space-y-3">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Calendar className="h-3.5 w-3.5" />
                              {format(new Date(post.published_at), "MMM d, yyyy")}
                              {post.courses && (
                                <Badge variant="secondary" className="rounded-full bg-secondary px-2 py-0 text-[10px] text-secondary-foreground">
                                  {post.courses.name}
                                </Badge>
                              )}
                            </div>
                            <h3 className="text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-300 leading-snug">
                              {post.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                              {post.meta_description}
                            </p>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-primary pt-1 group-hover:gap-3 transition-all duration-300">
                              Read more <ArrowRight className="h-4 w-4" />
                            </div>
                          </div>
                        </article>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card shadow-soft max-w-xl mx-auto p-10 text-center">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-foreground">No posts yet</h3>
                <p className="mt-2 text-sm text-muted-foreground">New articles are on the way. Check back soon.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default BlogListing;
