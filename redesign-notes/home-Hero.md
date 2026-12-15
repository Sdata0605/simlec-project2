# Hero (src/components/Hero.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `heroSlideData` array (3 slides) | CHANGE copy only | Keep 3 entries and the same keys (`title`, `subtitle`, `points`, `cta`). New strings in section c. |
| 2 | `useState currentSlide`, rotate `useEffect`, `heroImages`, `heroSlides` map, `onAITeacherClick`, `navigate` | KEEP | |
| 3 | Root `<section>` | CHANGE | `relative overflow-clip bg-gradient-hero border-b border-border py-12 md:py-16 lg:py-20` (drop all `min-h-*` and `flex items-center pb-8`). |
| 4 | Per-slide background wrapper div | CHANGE | `absolute inset-0 transition-opacity duration-1000 ${isActive ? "opacity-100" : "opacity-0"}` (unchanged), add `pointer-events-none`. |
| 5 | Slide `<img>` | KEEP element + attributes, CHANGE class | `w-full h-full object-cover opacity-[0.06] mix-blend-multiply` (a faint paper texture; the image is still preloaded by Index). |
| 6 | Three overlay gradient divs (`from-primary/95…`, `from-black/50…`, `from-black/30…`) | REMOVE | |
| 7 | Three floating orbs (incl. `bg-pink-400/10`) | REMOVE all three; ADD one | One soft shape: `<div className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />`. |
| 8 | Dot-pattern div (rgba) | REMOVE | |
| 9 | Content container | CHANGE | `container mx-auto max-w-6xl px-4 md:px-6 relative z-10`. |
| 10 | Grid | CHANGE | `grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-10 lg:gap-14 items-center`. |
| 11 | Left column | CHANGE | `w-full text-center lg:text-left`. Slide wrappers: keep the active/inactive ternary; inactive classes stay `opacity-0 absolute -translate-x-8 pointer-events-none`. |
| 12 | "AI-Powered Learning" badge (sparkle, amber, emerald dot) | CHANGE | `<div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 shadow-soft">` → Sparkles `w-3.5 h-3.5 text-primary` (no `animate-pulse`) → `<span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">`. Remove the emerald dot span. |
| 13 | Title h1 / non-active div | CHANGE class (keep the single-h1 ternary) | `text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground` (the div twin also gets `[font-family:var(--font-display)]`). |
| 14 | Subtitle `<p>` (amber→orange gradient text) | CHANGE | `text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0`. |
| 15 | Points list | CHANGE | List `space-y-2.5 pt-1 text-left max-w-xl mx-auto lg:mx-0`; row `flex items-start gap-3`; icon tile `flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent/10 mt-0.5` with `CheckCircle2 w-4 h-4 text-accent`; text `text-base text-foreground/85 leading-relaxed`. |
| 16 | CTA row | CHANGE | `pt-3 flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start`. |
| 17 | "Open your AI Teacher" button (amber gradient) | CHANGE class | BTN-PRIMARY: `h-12 rounded-full px-6 text-base font-semibold shadow-soft gap-2`; Sparkles `w-5 h-5 shrink-0` (no colour class). Keep onClick. |
| 18 | `slide.cta` Link button → `/programs` | CHANGE class | BTN-SECONDARY look: keep `size="lg"` and `asChild`, className `h-12 rounded-full border border-border bg-card px-6 text-base font-medium text-foreground hover:bg-secondary group`. Inner span `flex items-center gap-2`; ArrowRight `w-5 h-5 transition-transform group-hover:translate-x-1`. |
| 19 | "Explore Free Lessons" button → `/course/class-10-sslc-karnataka/preview` | CHANGE | `variant="ghost"`-look via class: keep `variant="outline"` prop, className `h-12 rounded-full border-transparent bg-transparent px-5 text-base text-accent hover:bg-accent/10`. Copy "Try a free lesson". Keep onClick route. |
| 20 | "Model Question Papers — up to 80% question match!" pill (📝, pulse) | CHANGE | The 80% figure is unverified. Replace with a quiet line: `<p className="pt-2 text-sm text-muted-foreground">` copy "Includes model question papers for board practice." Remove the emoji and pulse wrapper. |
| 21 | Trust row "⭐ 4.9/5 rating · 50,000+ students · 95% success rate" | REMOVE numbers, CHANGE | One CHIP row: `pt-1 flex flex-wrap gap-2 justify-center lg:justify-start`, three `<span className="CHIP">`: "Live classes", "Recorded lessons", "Mock tests". |
| 22 | Slide indicator buttons | CHANGE class | Row `flex gap-2 pt-8 justify-center lg:justify-start`; active `bg-primary w-10`, idle `bg-foreground/15 w-5 hover:bg-foreground/30`; base `h-1.5 rounded-full transition-all duration-500`. Keep onClick + aria-label. |
| 23 | Right column wrapper | CHANGE wrapper only | `w-full lg:w-[480px] justify-self-center lg:justify-self-end`. Players (`HeroV4Launcher`, `HeroLecturePlayer`) and all their props: KEEP, do not edit those files. |

## b. Layout
Warm paper gradient band. Left: small eyebrow pill, large serif headline, muted subtitle, three teal-tick points, two pill buttons plus a quiet text button, one muted note, three neutral chips, slide dashes. Right: the existing lecture player, unchanged. On mobile everything centres and the player drops below. No dark overlay, no white text.

## c. Copy

Badge: "AI-powered learning".

Slide 1 — title "Prepare for your SSLC board exams"; subtitle "Class 10 lessons, practice and an AI Teacher in one place"; points: "Maths, Science, Social Science and more", "Ask the AI Teacher doubts in Kannada, Hindi or English", "Practice questions and mock tests in the board pattern"; cta "Browse courses".

Slide 2 — title "Class 10, one chapter at a time"; subtitle "Watch the lesson, ask a doubt, then practise"; points: "Chapter-wise video lessons and notes", "Practice papers in the board pattern", "See which topics need more work"; cta "See all programs".

Slide 3 — title "Ask, practise, improve"; subtitle "Maths, Science, Social Science and more"; points: "Step-by-step solutions to practice problems", "The AI Teacher explains from the basics", "Previous years' papers to practise with"; cta "Find your course".

Buttons: "Open your AI Teacher" (keep), slide.cta (above), "Try a free lesson". Note line: "Includes model question papers for board practice." Chips: "Live classes", "Recorded lessons", "Mock tests".

Removed: every price (₹2,950), "Join 50,000+", "Score 90+", "4.9/5 rating", "50,000+ students", "95% success rate", "up to 80% question match".

## d. Files Haiku may edit
`src/components/Hero.tsx`; new files under `src/components/redesign/home/` if needed (none required). Never edit `HeroLecturePlayer.tsx`, `LazyHeroLecturePlayer.tsx`, `HeroV3Launcher.tsx`, `HeroV4Launcher.tsx`, `src/lib/homepageHeroLecture.ts`.

## e. Rule
Change only `className` strings and visible copy (elements marked REMOVE may be deleted). Keep hooks, state, props, data shape, routes, exports and imports the same; leftover unused imports stay (`noUnusedLocals` is off). No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
