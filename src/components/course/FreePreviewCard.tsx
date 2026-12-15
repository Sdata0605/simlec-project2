import { useNavigate } from "react-router-dom";
import { Sparkles, PlayCircle, ArrowRight } from "lucide-react";

interface Props {
  courseSlug: string;
  chapterCount: number;
}

export function FreePreviewCard({ courseSlug, chapterCount }: Props) {
  const navigate = useNavigate();

  if (chapterCount <= 0) return null;

  const handleClick = () => {
    navigate(`/course/${courseSlug}/preview`);
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 md:px-6 mt-6">
      <button
        type="button"
        onClick={handleClick}
        className="group relative block w-full text-left overflow-hidden rounded-2xl border border-primary/30 bg-gradient-card p-5 md:p-6 shadow-soft transition-shadow hover:shadow-hover"
      >
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
            <PlayCircle className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Free preview
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-foreground">
              Try {chapterCount} chapter{chapterCount > 1 ? "s" : ""} free
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Watch the first lessons before you decide.
            </p>
          </div>
          <div className="flex items-center gap-2 font-semibold text-primary md:self-center">
            Start preview
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </button>
    </div>
  );
}
