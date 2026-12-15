import { useParams, Link } from "react-router-dom";
import NotFound from "./NotFound";
import { SmartHeader } from "@/components/SmartHeader";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/mobile/BottomNav";
import { SEOHead } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { LANDING_PAGE_MAP } from "@/lib/seo/landingPages";

const SeoLanding = () => {
  const { slug } = useParams<{ slug: string }>();
  const config = slug ? LANDING_PAGE_MAP[slug] : undefined;

  if (!config) {
    return <NotFound />;
  }

  const canonical = `https://lumora.example/learn/${config.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": canonical,
        url: canonical,
        name: config.title,
        description: config.description,
        isPartOf: {
          "@type": "WebSite",
          name: "Lumora",
          url: "https://lumora.example",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://lumora.example/" },
          { "@type": "ListItem", position: 2, name: "Learn", item: "https://lumora.example/programs" },
          { "@type": "ListItem", position: 3, name: config.h1, item: canonical },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: config.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground pb-20 md:pb-0">
      <SEOHead
        title={config.title}
        description={config.description}
        keywords={config.keywords}
        canonicalUrl={canonical}
        structuredData={structuredData}
      />
      <SmartHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-hero border-b border-border rounded-b-3xl">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-20">
            <div className="max-w-4xl mx-auto text-center space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                <Sparkles className="w-4 h-4" /> Learn with an AI tutor
              </div>
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground">
                {config.h1}
              </h1>
              <p className="text-sm md:text-lg text-muted-foreground">
                {config.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {config.ctaCourseSlug ? (
                  <Button size="lg" className="rounded-full" asChild>
                    <Link to={`/course/${config.ctaCourseSlug}`}>
                      {config.ctaText || "Start learning"} <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                ) : (
                  <Button size="lg" className="rounded-full" asChild>
                    <Link to="/programs">{config.ctaText || "Browse courses"} <ArrowRight className="ml-2 w-4 h-4" /></Link>
                  </Button>
                )}
                <Button size="lg" variant="outline" className="rounded-full border-border" asChild>
                  <Link to="/contact">Talk to us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14">
          <div className="max-w-3xl mx-auto">
            <p className="text-base md:text-lg leading-relaxed text-foreground/90">{config.intro}</p>
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-12">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground text-center mb-8">
            What you get
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {config.features.map((f) => (
              <Card key={f.title} className="h-full rounded-2xl border border-border bg-card shadow-soft">
                <CardContent className="p-5 md:p-6">
                  <h3 className="text-base font-semibold text-foreground mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="bg-muted/40 border-y border-border">
          <div className="container mx-auto max-w-6xl px-4 md:px-6 py-12">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground text-center mb-6">
                Why Lumora
              </h2>
              <ul className="space-y-3">
                {config.whyUs.map((w) => (
                  <li key={w} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-foreground/90">{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="container mx-auto max-w-6xl px-4 md:px-6 py-12">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground text-center mb-8">
              Common questions
            </h2>
            <div className="rounded-2xl border border-border bg-card shadow-soft p-2 md:p-4">
              <Accordion type="single" collapsible className="w-full">
                {config.faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-border">
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto max-w-6xl px-4 md:px-6 pb-12">
          <div className="rounded-2xl bg-gradient-primary text-primary-foreground p-10 text-center">
            <h2 className="text-xl md:text-2xl font-semibold text-primary-foreground mb-4">
              Ready to start?
            </h2>
            <p className="text-sm text-primary-foreground/80 mb-6">
              Create a free account to look around, then pick the course that fits.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {config.ctaCourseSlug ? (
                <Button size="lg" className="rounded-full bg-card text-primary hover:bg-card/90" asChild>
                  <Link to={`/course/${config.ctaCourseSlug}`}>
                    {config.ctaText || "Start learning"}
                  </Link>
                </Button>
              ) : (
                <Button size="lg" className="rounded-full bg-card text-primary hover:bg-card/90" asChild>
                  <Link to="/programs">Browse courses</Link>
                </Button>
              )}
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link to="/auth?tab=signup">Create a free account</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Related */}
        {config.relatedLinks && config.relatedLinks.length > 0 && (
          <section className="container mx-auto max-w-6xl px-4 md:px-6 py-10 border-t border-border">
            <h2 className="text-base font-semibold text-foreground mb-4">Related courses</h2>
            <div className="flex flex-wrap gap-2">
              {config.relatedLinks.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm hover:bg-muted"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
};

export default SeoLanding;
