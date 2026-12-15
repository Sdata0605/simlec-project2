# SeoLanding (src/pages/SeoLanding.tsx) — route /learn/:slug

Tokens: see `_lumora-tokens.md` in this folder.
Page-only components: none. Content comes from `LANDING_PAGE_MAP` in `src/lib/seo/landingPages.ts` (config data, not edited here). Unknown slug renders `NotFound` (shared page, not planned here).

Same layout serves mobile and desktop (`BottomNav` included).

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `NotFound` fallback | KEEP | |
| 2 | `SEOHead` + structured data | KEEP | |
| 3 | `SmartHeader`, `Footer`, `BottomNav` | KEEP | Page wrapper needs `pb-20 md:pb-0` so BottomNav does not cover the last section (className only). |
| 4 | Hero pill "India's AI-Powered Learning Platform" | CHANGE | Unverifiable superlative-ish claim; reword (c). Style as EYEBROW-pill: `inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent`. |
| 5 | Hero h1 (`config.h1`) + subtitle (`config.heroSubtitle`) | KEEP | H1 (`md:text-5xl` allowed) + BODY `md:text-lg`. |
| 6 | Hero CTAs: course/programs link (`config.ctaText` or fallback) + "Book Free Demo" -> `/contact` | CHANGE | BTN-PRIMARY + BTN-SECONDARY. Copy of the second button changes (c); route `/contact` kept. |
| 7 | Intro paragraph (`config.intro`) | KEEP | `text-base md:text-lg leading-relaxed text-foreground/90`, max-w-3xl. |
| 8 | "What You Get" feature cards (`config.features`) | KEEP | CARD `p-5 md:p-6`; H3; BODY. |
| 9 | "Why Lumora" list (`config.whyUs`) | KEEP | Section `bg-muted/40 border-y border-border`; check icon `text-accent`. |
| 10 | FAQ accordion (`config.faqs`) | KEEP | Wrap in CARD `p-2 md:p-4`; items `border-border`. |
| 11 | Bottom CTA (h2, body "Join thousands of students already learning on Lumora.", 2 buttons) | CHANGE | Remove claim; restyle as `rounded-2xl bg-gradient-primary text-primary-foreground p-10 text-center` inside WRAP. Buttons `rounded-full bg-card text-primary hover:bg-card/90` and `rounded-full border border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10`. |
| 12 | Related links chips (`config.relatedLinks`) | KEEP | Chips `rounded-full border border-border bg-card px-4 py-2 text-sm hover:bg-muted`. |

## b. Layout

- Page `min-h-screen flex flex-col bg-background pb-20 md:pb-0`.
- Hero `bg-gradient-hero border-b border-border` (mobile `rounded-b-3xl`), WRAP `py-12 md:py-20`, centred `max-w-4xl mx-auto text-center space-y-5`.
- Intro WRAP `py-10 md:py-14`.
- Features WRAP `py-8 md:py-12`: centred H2 + grid `md:grid-cols-2 lg:grid-cols-3 gap-5`.
- Why section band, inner WRAP `py-12 max-w-3xl`, list `space-y-3`.
- FAQ WRAP `py-12 max-w-3xl`.
- CTA WRAP `pb-12`, gradient block.
- Related WRAP `py-10 border-t border-border`, H3 heading + chip row.
- Section rhythm per tokens.

## c. Copy

| Where | Old | New |
|---|---|---|
| Hero pill | India's AI-Powered Learning Platform | Learn with an AI tutor |
| Primary CTA fallback (hero) | Start Learning / Browse Courses | Start learning / Browse courses |
| Secondary hero CTA | Book Free Demo | Talk to us |
| Features h2 | What You Get | What you get |
| Why h2 | Why Lumora | Why Lumora (keep) |
| FAQ h2 | Frequently Asked Questions | Common questions |
| CTA h2 | Ready to start your learning journey? | Ready to start? |
| CTA body | Join thousands of students already learning on Lumora. | Create a free account to look around, then pick the course that fits. |
| CTA primary fallback | Start Learning / Browse All Courses | Start learning / Browse courses |
| CTA secondary | Create Free Account | Create a free account |
| Related h2 | Related Programs | Related courses |
| `config.*` strings | (data) | Not edited here — see note in report. |

## d. Files Haiku may edit
- `src/pages/SeoLanding.tsx`
- New files only under `src/components/redesign/catalog/` (optional; not to be wired in).
- Do NOT edit: `src/lib/seo/landingPages.ts`, `src/pages/NotFound.tsx`, `src/components/ui/**`, `SmartHeader.tsx`, `Header.tsx`, `Footer.tsx`, `src/components/mobile/**`, `src/components/SEO/**`.

## e. Rules for Haiku
- Change only className strings and visible copy.
- Keep `useParams`, the `LANDING_PAGE_MAP` lookup, `NotFound` fallback, `structuredData`, SEOHead props, `config.*` bindings and conditions, and `export default SeoLanding`.
- Keep imports unchanged (`Sparkles` stays in the hero pill); add none.
- Keep routes: `/course/${config.ctaCourseSlug}`, `/programs`, `/contact`, `/auth?tab=signup`, `l.href`.
- Theme colour names only; no `bg-gradient-to-*`.
