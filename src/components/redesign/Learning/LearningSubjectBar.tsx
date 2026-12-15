import { Button } from "@/components/ui/button";
import { BookOpen, ChevronLeft, GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { openAskAI } from "@/lib/askAIStore";

interface LearningSubjectBarProps {
  subjects: { name: string; slug: string; id: string }[];
  selectedSubjectId?: string | null;
  onSubjectChange?: (subjectId: string) => void;
  courseName?: string;
  onBack?: () => void;
}

export const LearningSubjectBar = ({
  subjects,
  selectedSubjectId,
  onSubjectChange,
  courseName,
  onBack,
}: LearningSubjectBarProps) => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="flex items-center gap-3 overflow-x-auto px-6 py-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => (onBack ? onBack() : navigate("/my-courses"))}
          className="flex-shrink-0 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="h-6 w-px flex-shrink-0 bg-border" />

        <BookOpen className="h-5 w-5 flex-shrink-0 text-accent" />

        {courseName && (
          <span className="max-w-[18rem] flex-shrink-0 truncate text-base font-semibold text-foreground [font-family:var(--font-display)]">
            {courseName}
          </span>
        )}

        <div className="flex gap-2">
          {subjects.map((subject) => {
            const isActive = selectedSubjectId === subject.id;
            return (
              <Button
                key={subject.id}
                variant="ghost"
                size="sm"
                onClick={() => onSubjectChange?.(subject.id)}
                className={cn(
                  "h-9 whitespace-nowrap rounded-full px-4 text-sm",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90"
                    : "border border-border bg-secondary text-secondary-foreground hover:bg-muted"
                )}
              >
                {subject.name}
              </Button>
            );
          })}
        </div>

        <div className="ml-auto flex flex-shrink-0 items-center pl-2">
          <Button
            size="sm"
            variant="ghost"
            className="h-9 gap-1.5 rounded-full bg-accent px-4 font-medium text-accent-foreground hover:bg-accent/90"
            onClick={() => {
              const currentSubject = subjects.find((s) => s.id === selectedSubjectId);
              openAskAI({ subjectId: currentSubject?.id, subjectName: currentSubject?.name });
            }}
          >
            <GraduationCap className="h-4 w-4" />
            AI Teacher
          </Button>
        </div>
      </div>
    </div>
  );
};
