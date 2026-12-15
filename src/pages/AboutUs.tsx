import { SEOHead } from "@/components/SEO/SEOHead";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GraduationCap, Brain, IndianRupee, Target, Mail, Phone, MapPin, BookOpen, Users, Sparkles } from "lucide-react";
import { generateOrganizationSchema, generateBreadcrumbSchema } from "@/lib/seo/structuredData";
import { InfoHero } from "@/components/redesign/info/InfoHero";

const AboutUs = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      generateOrganizationSchema(),
      generateBreadcrumbSchema([
        { name: "Home", url: "https://lumora.example" },
        { name: "About Us", url: "https://lumora.example/about" },
      ]),
    ],
  };

  return (
    <>
      <SEOHead
        title="About Us"
        description="Lumora is an AI-assisted learning platform built to make good teaching affordable and easy to reach for every student."
        keywords="Lumora, about, AI education, affordable learning, board exams"
        canonicalUrl="https://lumora.example/about"
        structuredData={structuredData}
      />
      <Header />
      <main className="min-h-screen bg-background text-foreground">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="container mx-auto max-w-6xl px-4 md:px-6 pt-4 pb-2">
          <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
            <li>/</li>
            <li className="text-foreground font-medium">About</li>
          </ol>
        </nav>

        {/* Hero */}
        <InfoHero
          eyebrow="About Lumora"
          title="Good teaching shouldn't depend on what you can pay"
          subtitle="Lumora pairs clear, chapter-by-chapter lessons with an AI tutor and steady practice, so every student can learn at their own pace."
        />

        <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14 space-y-5 md:space-y-8">
          {/* Mission & Vision */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">Our mission</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                To make personal, mastery-based learning available to every student, whatever their family's budget, by using AI where it genuinely helps.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                <Sparkles className="h-5 w-5" />
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">Our vision</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A classroom where no student is left behind: lessons that explain things simply, help that is there when a doubt comes up, and progress that is easy to see.
              </p>
            </div>
          </div>

          {/* What makes us different */}
          <section>
            <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-5">What makes us different</h2>
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-6 text-left">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Brain className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground mt-4 mb-2">An AI tutor that listens</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ask a doubt at any hour and get a step-by-step explanation that adapts to how you learn.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-6 text-left">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <IndianRupee className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground mt-4 mb-2">Built to be affordable</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Using AI for the repetitive parts of teaching keeps our plans within reach of most families.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-6 text-left">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground mt-4 mb-2">Mastery before moving on</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Practice, short quizzes and feedback make sure each idea is understood before the next one starts.
                </p>
              </div>
            </div>
          </section>

          {/* Our story */}
          <section className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Our story</p>
            <h2 className="text-xl md:text-2xl font-semibold text-foreground mt-2">Why we built Lumora</h2>
            <div className="max-w-3xl space-y-4 mt-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Good coaching is expensive, and many students never get it. At the same time, AI has made it possible to give each learner patient, personal explanations.
              </p>
              <p>
                Lumora brings the two together: structured lessons, an AI tutor for doubts, daily practice and live classes in one place.
              </p>
              <p>
                We keep improving the platform and adding courses, guided by what students and parents tell us.
              </p>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">Talk to us</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-1">
                  Questions about courses, partnerships or the platform? Write to us and we'll reply by email.
                </p>
              </div>
            </div>
            <a
              href="mailto:contact@lumora.example"
              className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shrink-0"
            >
              Email contact@lumora.example
            </a>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AboutUs;
