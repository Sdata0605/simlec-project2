import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  KeyRound,
  Mic,
  MessageSquare,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Copy,
  ShieldCheck,
  GraduationCap,
  Layers,
} from "lucide-react";

interface AITeacherGuideModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: "how-to-use" | "api-key";
}

export function AITeacherGuideModal({
  open,
  onOpenChange,
  defaultTab = "how-to-use",
}: AITeacherGuideModalProps) {
  const [activeTab, setActiveTab] = useState<string>(defaultTab);

  useEffect(() => {
    if (open) setActiveTab(defaultTab);
  }, [open, defaultTab]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader className="space-y-1.5 pb-2 border-b">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-accent/10 text-accent">
              <GraduationCap className="h-5 w-5" />
            </span>
            <DialogTitle className="text-xl font-bold">
              AI Teacher Guide & Key Setup
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs sm:text-sm text-muted-foreground">
            Everything you need to know about using your 1-to-1 AI Teacher and setting up your Google Gemini API key.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-2 space-y-4">
          <TabsList className="grid w-full grid-cols-2 p-1 bg-muted rounded-full">
            <TabsTrigger value="how-to-use" className="gap-2 rounded-full text-xs sm:text-sm font-semibold py-2">
              <BookOpen className="h-4 w-4" />
              How to Use
            </TabsTrigger>
            <TabsTrigger value="api-key" className="gap-2 rounded-full text-xs sm:text-sm font-semibold py-2">
              <KeyRound className="h-4 w-4" />
              Create & Add Key
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: HOW TO USE */}
          <TabsContent value="how-to-use" className="space-y-4 pt-1">
            {/* Quick Summary Card */}
            <div className="rounded-2xl border border-border bg-accent/5 p-4 space-y-2">
              <h3 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-accent" />
                What is the Personal AI Teacher?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Your AI Teacher is an interactive 1-to-1 tutor that talks aloud with you, listens to your questions through your microphone, explains concepts step-by-step, draws visual notes and slides in real-time, and tests you with practice quizzes.
              </p>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-border bg-card shadow-soft">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  1
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <Mic className="h-4 w-4 text-accent" />
                    Start 1-to-1 Voice Class
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Click <strong>"Start Class"</strong> and allow microphone access. Speak naturally like talking to a real teacher sitting with you. Ask questions like:
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[11px] bg-muted px-2 py-0.5 rounded-md font-medium text-foreground">
                      "Teach me Quadratic Equations"
                    </span>
                    <span className="text-[11px] bg-muted px-2 py-0.5 rounded-md font-medium text-foreground">
                      "Explain Newton's laws in Kannada"
                    </span>
                    <span className="text-[11px] bg-muted px-2 py-0.5 rounded-md font-medium text-foreground">
                      "I have a doubt in chapter 3"
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-border bg-card shadow-soft">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  2
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-accent" />
                    Visual Slides & Interactive Quizzes
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    While the teacher explains aloud, structured bullet points, formulas, and visual diagram cards generate automatically on your screen. The teacher also pauses to give you quick 4-option quizzes to test your understanding.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-border bg-card shadow-soft">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  3
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <MessageSquare className="h-4 w-4 text-accent" />
                    Switch to chat mode
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Prefer reading or typing questions silently in a library? Click the <strong>"Chat"</strong> button at the top of the screen to switch to text mode anytime. You can ask doubts, generate exam notes, and practice questions 24/7.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl border border-border bg-card shadow-soft">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  4
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-accent" />
                    Switch Subjects Anytime
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Simply say <em>"I want to study Science"</em> or mention any of your enrolled subjects to switch conversationally during class.
                  </p>
                </div>
              </div>
            </div>

                    </TabsContent>

          {/* TAB 2: CREATE & SET API KEY */}
          <TabsContent value="api-key" className="space-y-5 pt-1">
            {/* Step-by-Step Instructions to Create Key */}
            <div className="rounded-2xl border border-border bg-muted/50 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-accent" />
                  How to get a Google Gemini API key
                </h3>
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:text-accent/80 hover:underline"
                >
                  Open Google AI Studio <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="space-y-2.5 text-xs text-muted-foreground">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold mt-0.5">
                    1
                  </span>
                  <span>
                    Go to <strong>Google AI Studio</strong> at{" "}
                    <a
                      href="https://aistudio.google.com/apikey"
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary font-semibold underline"
                    >
                      aistudio.google.com/apikey
                    </a>{" "}
                    and sign in with your Google account.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold mt-0.5">
                    2
                  </span>
                  <span>
                    Click the button labelled <strong>"Create API key"</strong> (or "Get API key").
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold mt-0.5">
                    3
                  </span>
                  <span>
                    Select <strong>"Create API key in new project"</strong> from the dropdown. Google then creates your key.
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold mt-0.5">
                    4
                  </span>
                  <span>
                    Click the <strong>Copy icon</strong> to copy your secret key string (starts with <code className="bg-muted px-1.5 py-0.5 rounded font-mono text-foreground font-semibold">AIzaSy...</code>).
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold mt-0.5">
                    5
                  </span>
                  <span>
                    Add the key in your AI Teacher settings (up to 10 keys). Use <strong>"Test"</strong> to check it works.
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full rounded-full text-xs font-semibold border-border hover:bg-muted text-foreground"
                  asChild
                >
                  <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
                    <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                    Open Google AI Studio
                  </a>
                </Button>
              </div>
            </div>

            {/* Security info */}
            <div className="flex items-start gap-2 pt-1 text-[11px] text-muted-foreground leading-relaxed">
              <ShieldCheck className="h-4 w-4 text-accent shrink-0 mt-0.5" />
              <span>
                <strong>Private:</strong> Your keys are saved to your account and used only for your AI Teacher. They are shown masked after you save them.
              </span>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end pt-3 border-t">
          <Button variant="outline" size="sm" className="rounded-full border-border" onClick={() => onOpenChange(false)}>
            Close Guide
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
