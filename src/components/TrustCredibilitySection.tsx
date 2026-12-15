import { Shield, Users, Star, Building2 } from "lucide-react";

const badges = [
  { icon: Users, label: "Live classes" },
  { icon: Star, label: "Recorded lessons" },
  { icon: Shield, label: "Mock tests and practice" },
  { icon: Building2, label: "Board syllabus courses" },
];

export const TrustCredibilitySection = () => {
  return (
    <section className="py-12 md:py-14 bg-muted/50 border-y border-border">
      <div className="container mx-auto max-w-6xl px-4 md:px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent mb-5">
          What every course includes
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div key={badge.label} className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft">
                <Icon className="w-4 h-4 text-accent" />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-muted-foreground max-w-xl mx-auto">
          Lessons and practice follow the official board syllabus for each class.
        </p>
      </div>
    </section>
  );
};
