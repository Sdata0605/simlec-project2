export const WelcomeBand = () => (
  <section className="bg-gradient-hero border-b border-border">
    <div className="container mx-auto max-w-6xl px-4 md:px-6 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Your dashboard</p>
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mt-2">Welcome back</h1>
      <p className="text-sm text-muted-foreground mt-2 max-w-xl">
        Pick up where you left off, check today's plan and see what's coming next.
      </p>
    </div>
  </section>
);

export const MobileWelcomeBlock = () => (
  <div className="rounded-2xl bg-gradient-hero border border-border p-5">
    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Your dashboard</p>
    <h1 className="text-2xl font-semibold tracking-tight text-foreground mt-2">Welcome back</h1>
    <p className="text-sm text-muted-foreground mt-2">
      Pick up where you left off, check today's plan and see what's coming next.
    </p>
  </div>
);
