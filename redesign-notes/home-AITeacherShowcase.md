# AI Teacher promo (src/components/aiteacher/AITeacherShowcase.tsx)

Rendered on the homepage through `AITeacherPromo.tsx` (`<AITeacherShowcase>` + `<AITeacherFab>`). Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `AITeacherPromo.tsx` | KEEP | No markup of its own. Do not edit. |
| 2 | `AITeacherFab.tsx` + `ai-teacher-promo.css` | KEEP | Styled by the CSS file (mint hex colours). Out of scope for this pass; do not edit. |
| 3 | `usePrefersReducedMotion`, `usePromoDemo`, `getLevel`, refs, `ICONS`, `ORB_MODE`, title split | KEEP | |
| 4 | PROMO_* strings from `src/lib/aiTeacherPromo.ts` | KEEP | Copy is honest; the lib file has tests, do not edit it. |
| 5 | Root `<section>` (`bg-[#050d0c]`, mint text) | CHANGE | `relative overflow-hidden bg-background text-foreground py-14 md:py-20`. Keep `id` and `aria-labelledby`. |
| 6 | Two glow divs (`#7ce0c3`, `#818cf8`) | CHANGE | First: `pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl`. Second: `pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl`. |
| 7 | Container | CHANGE | `container relative mx-auto max-w-6xl px-4 md:px-6`. Grid classes KEEP. |
| 8 | Badge pill (gold hex) | CHANGE | `mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1`; Sparkles `h-3.5 w-3.5 text-primary`; span `text-[11px] font-semibold tracking-[0.14em] text-primary`. |
| 9 | h2 | CHANGE | `text-3xl md:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-tight text-foreground`; inner span `text-accent`. |
| 10 | Subtitle p | CHANGE | `mt-4 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground`. |
| 11 | Demo stage card (`ref={stageRef}`) | CHANGE | Teal panel: `rounded-3xl bg-accent text-accent-foreground p-5 md:p-7 shadow-soft lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center`. Keep the ref. |
| 12 | "YOU ASKED · SUBJECT" header block | CHANGE | Wrapper `border-b border-accent-foreground/15 pb-4`; label `mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-accent-foreground/70`; Mic `h-3 w-3 text-accent-foreground`; question `text-lg md:text-xl font-semibold leading-snug [font-family:var(--font-display)]`. |
| 13 | Orb row + "Listening…" | CHANGE class only | "Listening…" `text-sm italic text-accent-foreground/70`. VoiceOrb KEEP as is. |
| 14 | `StepLine` | CHANGE | p `atp-step text-sm md:text-base leading-relaxed text-accent-foreground/90` (keep `atp-step`); label span `font-semibold text-accent-foreground`. |
| 15 | Subject toggle buttons | CHANGE | Base `rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors`; active `border-accent-foreground bg-accent-foreground text-accent`; idle `border-accent-foreground/25 text-accent-foreground/75 hover:border-accent-foreground/50 hover:text-accent-foreground`. Keep `aria-pressed` and onClick. |
| 16 | Footnote | CHANGE | `mt-4 text-[11px] text-accent-foreground/65`. |
| 17 | CTA button (mint gradient) | CHANGE | BTN-PRIMARY: `h-12 rounded-full px-6 text-base font-semibold shadow-soft`. Keep `size="lg"`, onClick, ArrowRight `ml-2 h-5 w-5`. |
| 18 | "Free with your own Gemini key" | CHANGE class | `text-sm text-muted-foreground`. Copy KEEP. |
| 19 | Feature list items | CHANGE | li CARD: `rounded-2xl border border-border bg-card p-4 shadow-soft`; icon span ICON-TILE-ACCENT sized `mb-3 h-9 w-9 rounded-xl bg-accent/10 flex items-center justify-center`, icon `h-4 w-4 text-accent`; title `text-sm font-semibold text-foreground`; body `mt-1 hidden text-xs leading-relaxed text-muted-foreground sm:block`. |

## b. Layout
Paper background. Left column: coral eyebrow pill, serif headline with the second sentence in teal, muted subtitle, then a 2x2 grid of white feature cards, then the coral pill button with a muted note beside it. Right column (desktop) / after the headline (mobile): a deep-teal rounded panel holding the "You asked" question, the voice orb with the step lines, and subject pills.

## c. Copy
No hard-coded string changes. Strings here: "YOU ASKED · …", "Listening…", "Free with your own Gemini key" — all KEEP. PROMO_* constants KEEP.

## d. Files Haiku may edit
`src/components/aiteacher/AITeacherShowcase.tsx` only (plus new files under `src/components/redesign/home/`, none required). Not `AITeacherFab.tsx`, not `ai-teacher-promo.css`, not `src/lib/aiTeacherPromo.ts`.

## e. Rule
Change only `className` strings and visible copy. Keep hooks, state, refs, props, data, routes, exports and imports the same. No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
