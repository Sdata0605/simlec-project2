import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { SupportFAQ, FAQ_CATEGORIES } from "@/hooks/useSupportFAQs";
import ReactMarkdown from "react-markdown";

interface SupportFAQsProps {
  faqs: SupportFAQ[] | undefined;
  isLoading: boolean;
  searchTerm?: string;
}

export const SupportFAQs = ({ faqs, isLoading, searchTerm }: SupportFAQsProps) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!faqs || faqs.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-muted/50 p-8 text-center text-sm text-muted-foreground">
        {searchTerm
          ? `No answers matched "${searchTerm}". Try other words, or chat with our assistant.`
          : "Nothing in this category yet."
        }
      </div>
    );
  }

  const getCategoryLabel = (category: string) => {
    return FAQ_CATEGORIES.find(c => c.value === category)?.label || category;
  };

  return (
    <Accordion type="single" collapsible className="w-full space-y-2">
      {faqs.map((faq) => (
        <AccordionItem 
          key={faq.id} 
          value={faq.id}
          className="rounded-2xl border border-border bg-card px-4 md:px-5 shadow-soft data-[state=open]:shadow-hover transition-shadow"
        >
          <AccordionTrigger className="text-left hover:no-underline py-4">
            <div className="flex items-start gap-3 pr-4">
              <Badge variant="secondary" className="shrink-0 mt-0.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground capitalize">
                {getCategoryLabel(faq.category)}
              </Badge>
              <span className="font-medium">{faq.question}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pb-4">
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown>{faq.answer}</ReactMarkdown>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
