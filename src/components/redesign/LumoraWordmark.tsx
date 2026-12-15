// Text wordmark for Lumora. Replaces the old image logo, which had the previous brand name baked into it.
export const LumoraWordmark = ({ className = "" }: { className?: string }) => (
  <span className={`inline-flex items-center gap-2 font-display text-xl font-semibold text-foreground ${className}`}>
    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
    Lumora
  </span>
);
