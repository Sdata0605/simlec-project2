import { BookOpen, FileText, Lightbulb, Sparkles, Target, Video, type LucideIcon } from "lucide-react";

const tips: { icon: LucideIcon; text: string; primary?: boolean }[] = [
  { icon: Video, text: "Watch lessons at your own pace. Pause and rewind any time." },
  { icon: BookOpen, text: "Read the notes, or the key notes for quick revision." },
  { icon: Sparkles, text: "Stuck? Ask AI and get the answer as slides." },
  { icon: Target, text: "Practise with questions, solutions and daily practice sets." },
  { icon: FileText, text: "Try past papers to get a feel for the real exam." },
  { icon: Lightbulb, text: "Start here: choose a chapter from the sidebar.", primary: true },
];

interface LearningWelcomeProps {
  courseName: string;
}

export function LearningWelcome({ courseName }: LearningWelcomeProps) {
  return (
    <div className="mx-auto max-w-4xl py-10">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-semibold text-foreground">Welcome to {courseName}</h2>
        <p className="mt-2 text-muted-foreground">Pick a chapter on the left to start. Here's what's inside:</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tips.map(({ icon: Icon, text, primary }) => (
          <div
            key={text}
            className={
              primary
                ? "flex items-start gap-4 rounded-2xl border border-primary bg-primary p-5 text-primary-foreground shadow-soft"
                : "flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
            }
          >
            <div
              className={
                primary
                  ? "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-foreground/20"
                  : "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-accent"
              }
            >
              <Icon className="h-5 w-5" />
            </div>
            <p className={primary ? "text-sm font-medium text-primary-foreground" : "text-sm text-foreground"}>
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
