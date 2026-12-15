import { Shield, Users, Star, Award } from "lucide-react";

interface CourseTrustSectionProps {
  rating: number | null;
  studentCount: number | null;
}

export const CourseTrustSection = ({ rating, studentCount }: CourseTrustSectionProps) => {
  const badges = [
    ...(rating ? [{ icon: Star, label: `${rating}★ Rating` }] : []),
    ...(studentCount ? [{ icon: Users, label: `${studentCount.toLocaleString()}+ Students` }] : []),
    { icon: Shield, label: "AI tutor included" },
  ];

  return (
    <section className="rounded-2xl border border-border bg-muted/50 p-6">
      <div className="text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          How we build our courses
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="flex items-center gap-1.5 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-medium"
              >
                <Icon className="w-3.5 h-3.5 text-primary" />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>
        <p className="text-muted-foreground text-xs max-w-lg mx-auto">
          Course content follows the official syllabus for each board or exam, and the AI tutor answers from that content.
        </p>
      </div>
    </section>
  );
};
