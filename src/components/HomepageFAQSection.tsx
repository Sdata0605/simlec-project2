import { forwardRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What subjects does Lumora cover?",
    a: "Lumora covers all major subjects for SSLC 10th board exams including Maths, Science, Social Studies, English, Kannada, and Hindi. We also offer courses for PUC, NEET, JEE, Pharmacy (D.Pharm/B.Pharm), and Nursing (GNM/B.Sc Nursing) preparation.",
  },
  {
    q: "How much does a course cost?",
    a: "Each course has its own price, shown on the course page before you pay. Live class add-ons, where a course offers them, are priced separately.",
  },
  {
    q: "Is Lumora available in Kannada and Hindi?",
    a: "Yes. The AI Teacher can explain concepts and clear doubts in Kannada, Hindi and English. Video lessons are mainly in English.",
  },
  {
    q: "How does the AI tutor work?",
    a: "The AI Teacher explains a topic step by step from the basics, answers follow-up questions, and can give you practice questions when you ask.",
  },
  {
    q: "Can Lumora help me prepare for board exams?",
    a: "Yes. Lessons follow the board syllabus, and mock tests use the board pattern, so you can practise and see which topics need more work.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes, you can explore free sample lessons and try our AI tutor before purchasing. Sign up for a free account to get started — no credit card required.",
  },
  {
    q: "How is Lumora different from YouTube or free resources?",
    a: "Free videos are watched passively. On Lumora you watch a lesson, ask the AI Teacher about the parts you missed, and take practice tests that show where you need more work.",
  },
  {
    q: "Do I get a certificate after completing a course?",
    a: "Yes, you receive a digital certificate of completion for each course. Certificates can be downloaded and shared, and they reflect your mastery level and exam readiness.",
  },
  {
    q: "Does Lumora offer Pharmacy and Nursing entrance preparation?",
    a: "Yes! We offer comprehensive preparation for Pharmacy (D.Pharm & B.Pharm) and Nursing (GNM & B.Sc Nursing) entrance exams with AI-powered doubt clearing, chapter-wise lessons, and practice tests tailored to these streams.",
  },
];

export const HomepageFAQSection = forwardRef<HTMLElement>((_, ref) => {
  return (
    <section ref={ref} className="py-14 md:py-20 bg-muted/50 border-t border-border">
      <div className="container mx-auto max-w-3xl px-4 md:px-6">
        <div className="mx-auto text-center mb-8 md:mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">FAQ</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">Frequently asked questions</h2>
        </div>
        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="rounded-2xl border border-border bg-card px-5 shadow-soft data-[state=open]:shadow-hover">
              <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
});

HomepageFAQSection.displayName = "HomepageFAQSection";
