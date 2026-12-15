# Call-to-action band (src/components/PromotionalSection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`. Almost every number in this file is invented; the section becomes a calm teal call-to-action panel.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Root section | CHANGE | `py-14 md:py-20 bg-background`. |
| 2 | `bg-gradient-primary` layer and `bg-grid-white` layer | REMOVE | |
| 3 | Container | CHANGE | WRAP. |
| 4 | Inner wrapper `max-w-4xl mx-auto text-center space-y-8` | CHANGE | Teal panel: `relative overflow-hidden rounded-3xl bg-accent text-accent-foreground px-6 py-10 md:px-12 md:py-14 shadow-soft text-center space-y-8`. Add as first child `<div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />`. Content after it gets `relative`. |
| 5 | Badge (Sparkles) "India's Most Affordable…" | CHANGE | `rounded-full bg-accent-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground border-0 hover:bg-accent-foreground/10`; Sparkles `w-3.5 h-3.5 mr-1.5`. Copy "Get started". |
| 6 | h2 + block span with price | CHANGE | h2 `text-3xl md:text-5xl font-semibold leading-tight tracking-tight text-accent-foreground`; span `block mt-1 text-accent-foreground/80`. Copy: "Start with one course" + span "and learn at your own pace". |
| 7 | Intro p | CHANGE | `text-base md:text-lg text-accent-foreground/80 max-w-2xl mx-auto`. Copy "Each course brings lessons, practice tests and the AI Teacher together. The price and access period are shown on every course page before you pay." |
| 8 | Three feature cards | CHANGE | Grid `grid md:grid-cols-3 gap-4 pt-2 text-left`; card `rounded-2xl border border-accent-foreground/15 bg-accent-foreground/5 p-5`; icon circle `mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-foreground/10`, icon `w-5 h-5 text-accent-foreground`; h3 `text-base font-semibold text-accent-foreground mb-1`; p `text-sm text-accent-foreground/75`. Icons stay in the same order (IndianRupee, Sparkles, TrendingUp). |
| 9 | Price box (₹2,950, struck ₹50,000, "Save 96%", "1-Year Access") | REMOVE the box; KEEP the button | Replace the box wrapper with `<div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">`. |
| 10 | "Start Learning Now" Link button → `/programs` | CHANGE | `asChild size="lg"`, className `h-12 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-soft hover:bg-primary/90 group`. ArrowRight keep. Copy "Browse courses". |
| 11 | Footer line "Join 50,000+ students…" | CHANGE | `text-sm text-accent-foreground/70`. Copy "Free sample lessons are open to everyone." |

## b. Layout
On the paper background, one deep-teal rounded panel: small eyebrow, two-line serif heading, one paragraph, three translucent feature tiles in a row, a single coral pill button, a quiet line below.

## c. Copy
- Eyebrow "Get started"
- Heading "Start with one course" / "and learn at your own pace"
- Intro as in item 7
- Card 1 "Clear pricing" — "See the price and what is included before you enrol."
- Card 2 "AI Teacher, any time" — "Ask doubts out loud in English, Hindi or Kannada."
- Card 3 "Track your progress" — "Mock tests show which chapters need more work."
- Button "Browse courses"
- Footer "Free sample lessons are open to everyone."
Removed: "India's Most Affordable AI Learning Platform", every ₹ figure, "Save 96%", "Massive Cost Savings", "Proven Results", "50,000+ students, 95% report improved grades", "Join 50,000+ students".

## d. Files Haiku may edit
`src/components/PromotionalSection.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy (REMOVE items may be deleted). Keep routes, exports and imports the same; unused imports stay. No hex, no `white`/`success` classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
