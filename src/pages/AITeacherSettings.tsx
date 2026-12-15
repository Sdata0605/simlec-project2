import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2, HelpCircle, Loader2, Lock, LogIn, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { AITeacherSettingsPanel } from "@/components/aiteacher/AITeacherSettingsPanel";
import { AITeacherGuideModal } from "@/components/aiteacher/AITeacherGuideModal";
import { TEACHER_SETTINGS_KEY } from "@/lib/aiTeacherKeys";

export default function AITeacherSettings() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => { document.title = "AI Teacher settings | Lumora"; }, []);

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <Loader2 className="h-8 w-8 text-primary animate-spin mb-2" />
        <p className="text-sm text-muted-foreground">Loading your settings...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background bg-[linear-gradient(180deg,hsl(var(--secondary))_0%,hsl(var(--background))_320px)] flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full rounded-2xl border border-border bg-card p-6 sm:p-8 text-center space-y-5 shadow-soft">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-secondary text-accent grid place-items-center">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-foreground">Log in to set up your AI Teacher</h1>
            <p className="text-sm text-muted-foreground">Choose how your AI Teacher talks and teaches. Log in to save your choices.</p>
          </div>
          <Button asChild className="w-full rounded-full">
            <Link to="/auth?tab=login&redirect=/aiteacher/settings">
              <LogIn className="h-4 w-4 mr-2" /> Log in to Lumora
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="w-full rounded-full">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background bg-[linear-gradient(180deg,hsl(var(--secondary))_0%,hsl(var(--background))_320px)]">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button type="button" variant="outline" size="sm" onClick={goBack} className="gap-1.5 rounded-full">
              <ArrowLeft className="h-4 w-4" />Back
            </Button>
            <span className="text-sm font-medium text-muted-foreground">AI Teacher</span>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setGuideOpen(true)}
            className="gap-1.5 rounded-full text-xs border-accent/40 text-accent hover:bg-secondary"
          >
            <HelpCircle className="h-3.5 w-3.5 text-accent" />
            <span>How it works</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6 pb-16 space-y-4">
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-soft">
          <AITeacherSettingsPanel />
        </div>
      </main>

      <AITeacherGuideModal open={guideOpen} onOpenChange={setGuideOpen} defaultTab="how-to-use" />
    </div>
  );
}
