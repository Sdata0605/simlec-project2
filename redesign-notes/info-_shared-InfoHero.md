# Shared: InfoHero (new file) — used by the info-* page specs

Tokens: see `_lumora-tokens.md`.

Path: `src/components/redesign/info/InfoHero.tsx`

**Whoever runs first creates this file with exactly the code below. If the file already exists, do not change it; just import it.**
Pages that use it import it with `import { InfoHero } from "@/components/redesign/info/InfoHero";` — this is the only import a page may add.

```tsx
import type { ReactNode } from "react";

interface InfoHeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
}

export const InfoHero = ({ eyebrow, title, subtitle, align = "left", children }: InfoHeroProps) => {
  const center = align === "center";
  return (
    <section className="bg-gradient-hero border-b border-border rounded-b-3xl md:rounded-none">
      <div className={`container mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16 ${center ? "text-center" : ""}`}>
        <div className={center ? "mx-auto max-w-3xl" : "max-w-3xl"}>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">{eyebrow}</p>
          )}
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">{title}</h1>
          {subtitle && (
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{subtitle}</p>
          )}
        </div>
        {children && <div className={`mt-6 ${center ? "flex justify-center" : ""}`}>{children}</div>}
      </div>
    </section>
  );
};
```

Rules: no colour classes other than theme names; no hooks; named export only.
