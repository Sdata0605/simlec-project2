import { Link } from "react-router-dom";
import { Brain, Users, Target, TrendingUp } from "lucide-react";

const sections = [
  {
    icon: Brain,
    question: "What is Lumora?",
    answer:
      "Lumora is an online learning platform for students preparing for SSLC, PUC, NEET and JEE. It brings together live classes, recorded lessons, mock tests and an AI Teacher you can ask doubts.",
    bullets: [
      "Ask the AI Teacher in Kannada, Hindi or English",
      "Chapter-wise video lessons that follow the board syllabus",
      "Mock tests in the exam pattern",
    ],
    link: { text: "Explore all courses →", href: "/programs" },
  },
  {
    icon: Target,
    question: "How does Lumora help you learn?",
    answer:
      "After each practice test you see which topics need more work. The AI Teacher then explains those topics step by step, starting from the basics.",
    bullets: [
      "See weak topics after each test",
      "Practice papers in the board pattern",
      "Step-by-step answers to your doubts",
    ],
    link: { text: "About Lumora →", href: "/about" },
  },
  {
    icon: Users,
    question: "Who is Lumora for?",
    answer:
      "Students preparing for SSLC (Class 10), PUC or Class 12 boards, and entrance exams such as NEET and JEE. Courses for other streams are listed as they open.",
    bullets: [
      "SSLC and PUC board students",
      "NEET and JEE aspirants",
      "Students who want extra practice at home",
    ],
    link: { text: "Find your course →", href: "/programs" },
  },
  {
    icon: TrendingUp,
    question: "Why learn with an AI Teacher?",
    answer:
      "Coaching classes run on fixed timings. With Lumora you can watch a lesson, ask the AI Teacher a doubt and take a practice test whenever it suits you, at your own pace.",
    bullets: [
      "Learn at home, no travel needed",
      "Ask a doubt whenever you are stuck",
      "Practise as often as you like",
    ],
    link: null as { text: string; href: string } | null,
  },
];

export const AISearchContentSection = () => {
  return (
    <section className="py-14 md:py-20 bg-muted/50 border-y border-border">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <article key={section.question} className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6 lg:p-7 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg lg:text-xl font-semibold text-foreground">{section.question}</h2>
                </div>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4">
                  {section.answer}
                </p>
                <ul className="space-y-2 mb-5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">✓</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                {section.link && (
                  <Link to={section.link.href} onClick={() => window.scrollTo(0, 0)} className="mt-auto inline-flex items-center text-sm font-medium text-primary hover:underline underline-offset-4">
                    {section.link.text}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
