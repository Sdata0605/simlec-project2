import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEO/SEOHead";
import { Search, BookOpen, Brain, Trophy, MessageCircle, BarChart3, Sparkles } from "lucide-react";
import { InfoHero } from "@/components/redesign/info/InfoHero";

const steps = [
  {
    icon: Search,
    title: "Pick your course",
    body: "Browse the programs on offer and choose the one that matches your class and syllabus.",
  },
  {
    icon: BookOpen,
    title: "Enrol in minutes",
    body: "One plan unlocks the lessons, tests, doubt support and progress tools for your course.",
  },
  {
    icon: Brain,
    title: "Learn with short lessons",
    body: "Chapter-wise lessons explain each topic in simple language, one idea at a time.",
  },
  {
    icon: MessageCircle,
    title: "Clear doubts any time",
    body: "Ask the built-in AI tutor and get a step-by-step answer without waiting for class.",
  },
  {
    icon: Trophy,
    title: "Practise until it sticks",
    body: "Quick questions and chapter tests help you keep practising until each concept is clear.",
  },
  {
    icon: BarChart3,
    title: "See your progress",
    body: "Your dashboard shows chapter progress and weak spots, so you know what to study next.",
  },
];

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead
        title="How It Works"
        description="See how Lumora works: choose a course, start learning with short lessons, clear doubts with an AI tutor and track your progress."
        canonicalUrl="https://lumora.example/how-it-works"
      />
      <Header />
      <InfoHero
        align="center"
        eyebrow="How it works"
        title="A simpler way to learn and prepare"
        subtitle="Lumora brings short lessons, instant doubt-solving and mastery-based practice together, so every student can learn at their own pace."
      />
      <main className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14 space-y-8 md:space-y-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Card key={i} className="rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover">
              <CardContent className="p-5 md:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-gradient-card p-6 md:p-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent mx-auto mb-4">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-3">Made for students and the families who support them</h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
            Affordable plans, simple progress updates for parents, and lessons written to be easy to follow.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild className="rounded-full"><Link to="/programs">Explore courses</Link></Button>
            <Button asChild variant="outline" className="rounded-full border-border"><Link to="/success-stories">Student stories</Link></Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorks;
