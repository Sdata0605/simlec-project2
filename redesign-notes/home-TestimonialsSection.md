# Testimonials → "How learning works" (src/components/TestimonialsSection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

All six testimonials are hard-coded, cannot be traced to real students, and quote scores and prices. They go. The export `TestimonialsSection` stays (Index.tsx lazy-imports it by that name) and now renders a three-step "how learning works" section with no claims.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `Testimonial` interface and `testimonials` array | REMOVE | Replace with a plain const in the same file: `const steps = [{ id: "1", title, text }, …]` (3 items, copy in c). This is the only new data allowed, and it is static copy. |
| 2 | Imports (`Card`, `CardContent`, `Badge`, `Star`, `Quote`, `User`) | KEEP | Unused ones may stay unused. |
| 3 | Root section | CHANGE | `py-14 md:py-20 bg-background relative overflow-hidden`. |
| 4 | Two blur blobs | CHANGE | Keep one: `pointer-events-none absolute -top-16 -left-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl`. REMOVE the `bg-secondary/5` one. |
| 5 | Container | CHANGE | WRAP + `relative z-10`. |
| 6 | Header (Badge "Success Stories", h2 with gradient text, subtitle "Join thousands…") | CHANGE | SECTION-HEAD-CENTER. Badge → pill-eyebrow `rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary border-0 hover:bg-primary/10`, copy "How it works". h2 HOME-H2, span `text-primary` (no `bg-clip-text`), copy "Three steps, `<span>`every chapter`</span>`". Subtitle BODY `text-base`, copy "The same simple loop for every subject." |
| 7 | Testimonials grid + cards (stars, quote, course badge, author) | REMOVE, replaced by step cards | Grid `grid md:grid-cols-3 gap-5`. Each step: `<Card className="rounded-2xl border border-border bg-card shadow-soft">` → `<CardContent className="p-5 md:p-6 space-y-3">` → number `<span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary [font-family:var(--font-display)]">{step.id}</span>` → `<h3 className="text-base font-semibold text-foreground">{step.title}</h3>` → `<p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>`. Map with `key={step.id}`. |
| 8 | Stats row ("50,000+ Active Students", "4.9/5 Average Rating", "95% Success Rate", "24/7 AI Support") | REMOVE | All four are unverified. |

## b. Layout
Paper band, centred head, three numbered cards in a row (stacked on mobile). No stars, no quotes, no stats.

## c. Copy
- Eyebrow "How it works"; heading "Three steps, every chapter"; subtitle "The same simple loop for every subject."
- Step 1 title "Watch the lesson" — text "Short chapter-wise videos, live or recorded, that follow your board syllabus."
- Step 2 title "Ask your doubts" — text "Stuck on a step? Ask the AI Teacher and hear it explained from the basics."
- Step 3 title "Practise and check" — text "Take practice questions and mock tests, then revisit the topics that need work."

## d. Files Haiku may edit
`src/components/TestimonialsSection.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy, plus the REMOVE/replace in items 1, 7, 8. Keep the export name `TestimonialsSection`, its no-props signature, and all imports. No routes added. No hex or raw colour classes (`yellow` goes). Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
