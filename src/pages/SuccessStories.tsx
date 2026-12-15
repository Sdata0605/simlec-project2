import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Quote, User } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEO/SEOHead";
import { InfoHero } from "@/components/redesign/info/InfoHero";

interface Story {
  id: string;
  name: string;
  rating: number;
  text: string;
  course: string;
}

const stories: Story[] = [];

const SuccessStories = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead
        title="Student stories"
        description="Stories from Lumora students, shared with their permission."
        canonicalUrl="https://lumora.example/success-stories"
      />
      <Header />
      <InfoHero
        align="center"
        eyebrow="Student stories"
        title="Stories from our learners"
        subtitle="We only publish stories that students have chosen to share with us."
      />
      <main className="container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14">
        {stories.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card shadow-soft p-10 text-center max-w-xl mx-auto">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-4">
              <Quote className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-foreground">No stories yet</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mt-2 mb-6">
              We're just getting started. If Lumora has helped you, we'd love to hear about it.
            </p>
            <Button asChild className="rounded-full">
              <a href="mailto:contact@lumora.example">Share your story</a>
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((s) => (
              <Card
                key={s.id}
                className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-hover"
              >
                <div className="absolute top-4 right-4">
                  <Quote className="h-16 w-16 text-primary/10" />
                </div>
                <CardContent className="p-5 md:p-6">
                  <p className="text-base text-muted-foreground leading-relaxed mb-5">"{s.text}"</p>
                  <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    {s.course}
                  </span>
                  <div className="flex items-center gap-3 pt-4 mt-5 border-t border-border">
                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{s.name}</h3>
                      <p className="text-xs text-muted-foreground">{s.course}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default SuccessStories;
