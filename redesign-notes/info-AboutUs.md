# AboutUs (src/pages/AboutUs.tsx) — route /about

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `structuredData` (Organization + Breadcrumb) | KEEP | Unchanged. |
| 2 | `SEOHead` props `description`, `keywords` | CHANGE | Copy only (old company name and price removed). `title`, `canonicalUrl`, `structuredData` KEEP. |
| 3 | `Header` / `Footer` | KEEP | |
| 4 | Breadcrumb nav (Home / About Us) | KEEP | Restyle; sits inside the hero above the eyebrow. |
| 5 | Hero (h1 + Dr. Nagpal sentence) | CHANGE | Use `InfoHero`; new copy. |
| 6 | Mission / Vision two cards | CHANGE | Restyle; Vision copy loses Dr. Nagpal. |
| 7 | "Dr. Nagpal's Legacy" section (blur blobs, blockquote, ₹2,950) | REMOVE | Old-company founder story and price; not a confirmed Lumora fact. |
| 8 | "What Makes Us Different" 3 items | CHANGE | Restyle; "99% Cost Reduction" item becomes "Built to be affordable" (no number). |
| 9 | "Our Story" card | CHANGE | Rewrite: no old company, no founder, no price. |
| 10 | Stats row (50,000+ students, 50+ courses, 24/7, 99%) | REMOVE | Invented numbers. |
| 11 | Contact: Address card (Koramangala) | REMOVE | Old address. |
| 12 | Contact: Phone card (+91 73530 21234) | REMOVE | Old phone. |
| 13 | Contact: Email card (contact@lumora.example) | KEEP | Becomes a single wide CTA card. |

## b. Layout

`<main className="min-h-screen bg-background text-foreground">`.
1. Breadcrumb `<nav>` stays first, where it is now; restyle to `container mx-auto max-w-6xl px-4 md:px-6 pt-4 pb-2`; list `text-xs text-muted-foreground`; links `hover:text-primary`.
2. `InfoHero` (align left) replaces the old hero `<section>`; eyebrow "About Lumora".
3. Body wrapper `container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14 space-y-5 md:space-y-8`.
4. Mission / Vision: `grid gap-5 md:grid-cols-2`; each CARD `p-5 md:p-6`; ICON-TILE (Target / Sparkles) `mb-4`; H2 (both cards share the "Mission"/"Vision" pattern); BODY `leading-relaxed`.
5. "What makes us different": H2 + grid `grid gap-5 md:grid-cols-3`; each CARD-QUIET `p-5 md:p-6` left-aligned; ICON-TILE-ACCENT (Brain, IndianRupee, GraduationCap); H3 `mt-4 mb-2`; BODY.
6. "Our story": CARD `p-5 md:p-8`, inner `max-w-3xl space-y-4 BODY leading-relaxed`; small EYEBROW "Our story" above the H2.
7. Contact CTA: CARD `p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4`. Left: ICON-TILE (Mail) + H3 + BODY. Right: BTN-PRIMARY `asChild` wrapping the existing `mailto:` anchor.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO description | Learn about Lumora by KRUPA … ₹2,950/year for SSLC, PUC, NEET & JEE. | Lumora is an AI-assisted learning platform built to make good teaching affordable and easy to reach for every student. |
| SEO keywords | …KRUPA KNOWLEDGE STORE… | Lumora, about, AI education, affordable learning, board exams |
| Breadcrumb | Home / About Us | Home / About |
| Eyebrow | (new) | About Lumora |
| H1 | About Lumora | Good teaching shouldn't depend on what you can pay |
| Subtitle | Inspired by the vision of Dr. Nagpal… | Lumora pairs clear, chapter-by-chapter lessons with an AI tutor and steady practice, so every student can learn at their own pace. |
| Mission H2 | Our Mission | Our mission |
| Mission body | To democratize… | To make personal, mastery-based learning available to every student, whatever their family's budget, by using AI where it genuinely helps. |
| Vision H2 | Our Vision | Our vision |
| Vision body | At Lumora, our vision… Dr. Nagpal… | A classroom where no student is left behind: lessons that explain things simply, help that is there when a doubt comes up, and progress that is easy to see. |
| Section H2 | What Makes Us Different | What makes us different |
| Item 1 title / body | AI-Powered Tutoring / … | An AI tutor that listens / Ask a doubt at any hour and get a step-by-step explanation that adapts to how you learn. |
| Item 2 title / body | 99% Cost Reduction / … | Built to be affordable / Using AI for the repetitive parts of teaching keeps our plans within reach of most families. |
| Item 3 title / body | Mastery-Based Learning / … | Mastery before moving on / Practice, short quizzes and feedback make sure each idea is understood before the next one starts. |
| Story eyebrow | (new) | Our story |
| Story H2 | Our Story | Why we built Lumora |
| Story p1 | Lumora is a product of KRUPA… | Good coaching is expensive, and many students never get it. At the same time, AI has made it possible to give each learner patient, personal explanations. |
| Story p2 | We observed that quality coaching… | Lumora brings the two together: structured lessons, an AI tutor for doubts, daily practice and live classes in one place. |
| Story p3 | Lumora bridges this gap… | We keep improving the platform and adding courses, guided by what students and parents tell us. |
| Story p4 | We're committed… | (delete this paragraph's text; render only p1-p3) |
| Contact H3 | Get In Touch (was H2) | Talk to us |
| Contact body | (new) | Questions about courses, partnerships or the platform? Write to us and we'll reply by email. |
| Contact button | contact@lumora.example (link text) | Email contact@lumora.example |

## d. Files Haiku may edit
- `src/pages/AboutUs.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing, per shared spec).
- Nothing else.

## e. Rules
- Change only className strings, visible copy (including SEOHead `description`/`keywords` strings), and remove the elements marked REMOVE.
- Keep `structuredData`, `generateOrganizationSchema`, `generateBreadcrumbSchema`, all existing imports (leave now-unused icons such as `Phone`, `MapPin`, `Users`, `BookOpen` imported; unused imports are allowed in this repo), routes/hrefs, and `export default AboutUs`.
- Only import you may add: `InfoHero`. No hooks, no state, no new data.
- No colour classes outside the theme names in `_lumora-tokens.md`; no `bg-gradient-to-*`.
