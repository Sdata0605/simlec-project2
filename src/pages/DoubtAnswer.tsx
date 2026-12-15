import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Helmet } from "react-helmet-async";
import { BookOpen, MessageCircleQuestion } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { PageLoader } from "@/components/ui/page-loader";

const DoubtAnswer = () => {
  const { id } = useParams<{ id: string }>();

  const { data: log, isLoading, error } = useQuery({
    queryKey: ["doubt-answer", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("whatsapp_chat_logs" as any)
        .select("*")
        .eq("id", id!)
        .single();
      if (error) throw error;
      return data as any;
    },
    enabled: !!id,
  });

  if (isLoading) return <PageLoader />;

  if (error || !log) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
        <div className="rounded-2xl border border-border bg-card shadow-soft max-w-md w-full p-10 text-center">
          <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MessageCircleQuestion className="h-6 w-6" />
          </span>
          <h3 className="text-base font-semibold text-foreground">Answer not found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            This answer may have been removed, or the link is incomplete.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Doubt Answer | Lumora</title>
        <meta name="description" content="AI-powered doubt resolution for students" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="border-b border-border bg-card/80 backdrop-blur">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BookOpen className="h-5 w-5" />
            </span>
            <h1 className="text-xl font-semibold text-foreground">Lumora</h1>
          </div>
        </header>

        {/* Intro band */}
        <section className="bg-gradient-hero border-b border-border rounded-b-3xl md:rounded-none">
          <div className="max-w-3xl mx-auto px-4 py-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Doubt solved</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-foreground">
              Here's the answer to your doubt
            </h2>
          </div>
        </section>

        <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
          {/* Question */}
          <div className="rounded-2xl border border-border bg-muted/50 p-5 md:p-6">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MessageCircleQuestion className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-2">Your question</p>
                <p className="text-lg text-foreground leading-relaxed">{log.message_text}</p>
              </div>
            </div>
          </div>

          {/* Answer */}
          <div className="rounded-2xl border border-border bg-card shadow-soft p-5 md:p-6 border-l-4 border-l-accent">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <BookOpen className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent mb-3">Answer from Lumora AI</p>
                <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert prose-headings:font-semibold prose-a:text-primary">
                  <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                  >
                    {log.ai_answer || "No answer yet. Please ask again in a moment."}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Answered by Lumora AI. AI answers can be wrong, so check with your teacher if something looks off.
          </p>
        </main>
      </div>
    </>
  );
};

export default DoubtAnswer;
