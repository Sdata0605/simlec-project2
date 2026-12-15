import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { GraduationCap, Sparkles, BookOpen, Target } from "lucide-react";
import { safeSessionStorage } from "@/lib/safeStorage";

export const SSLCPromoDialog = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const sessionKey = "sslc-promo-dismissed";

  useEffect(() => {
    if (safeSessionStorage.getItem(sessionKey)) return;
    const timer = setTimeout(() => setOpen(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setOpen(false);
    safeSessionStorage.setItem(sessionKey, "1");
  };

  const handleJoin = () => {
    handleDismiss();
    navigate("/course/class-10-sslc-karnataka");
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleDismiss()}>
      <DialogContent className="max-w-[340px] rounded-2xl border border-border bg-card p-5 shadow-soft">
        <DialogHeader className="text-center space-y-2">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <GraduationCap className="h-5 w-5 text-primary" />
          </div>
          <DialogTitle className="text-lg font-semibold tracking-tight text-foreground [font-family:var(--font-display)]">
            SSLC board course
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">Class 10 board prep</span> with lessons, practice and an AI Teacher.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-2 py-2">
          {[
            { icon: Sparkles, text: "AI Teacher for your doubts" },
            { icon: BookOpen, text: "All subjects with video lessons" },
            { icon: Target, text: "Practice tests and past papers" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2.5 rounded-xl bg-muted/60 px-3 py-2 text-sm text-foreground">
              <Icon className="h-4 w-4 shrink-0 text-accent" />
              <span>{text}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-secondary px-3 py-2 text-xs text-secondary-foreground leading-relaxed">
          <span className="font-semibold">Includes:</span> model question papers for board practice.
        </div>

        <Button
          onClick={handleJoin}
          className="w-full mt-2 h-10 rounded-full font-semibold text-sm shadow-soft"
        >
          See the SSLC course →
        </Button>
      </DialogContent>
    </Dialog>
  );
};
