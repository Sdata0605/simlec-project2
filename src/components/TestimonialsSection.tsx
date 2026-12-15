import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, User } from "lucide-react";

const steps = [
  {
    id: "1",
    title: "Watch the lesson",
    text: "Short chapter-wise videos, live or recorded, that follow your board syllabus.",
  },
  {
    id: "2",
    title: "Ask your doubts",
    text: "Stuck on a step? Ask the AI Teacher and hear it explained from the basics.",
  },
  {
    id: "3",
    title: "Practise and check",
    text: "Take practice questions and mock tests, then revisit the topics that need work.",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-14 md:py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="pointer-events-none absolute -top-16 -left-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="container mx-auto max-w-6xl px-4 md:px-6 relative z-10">
        <div className="mb-8 md:mb-10 max-w-2xl space-y-2 mx-auto text-center">
          <Badge className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary border-0 hover:bg-primary/10">
            How it works
          </Badge>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
            Three steps, <span className="text-primary">every chapter</span>
          </h2>
          <p className="text-base text-muted-foreground">
            The same simple loop for every subject.
          </p>
        </div>

        {/* Step Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((step) => (
            <Card
              key={step.id}
              className="rounded-2xl border border-border bg-card shadow-soft"
            >
              <CardContent className="p-5 md:p-6 space-y-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary [font-family:var(--font-display)]">
                  {step.id}
                </span>
                <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
