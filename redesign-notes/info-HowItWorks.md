# HowItWorks (src/pages/HowItWorks.tsx) — route /how-it-works

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `SEOHead` | CHANGE | `description` copy only. |
| 2 | `Header` / `Footer` | KEEP | |
| 3 | Hero: Badge "How It Works", h1 with gradient-text span, paragraph | CHANGE | Use `InfoHero`; drop the `bg-clip-text` gradient span (plain text); remove "99% lower cost" claim. |
| 4 | `steps` array (6 items: icon, title, body) | CHANGE | Keep 6 items, keys and icons; edit `title`/`body` strings only (drop the "1." prefixes; the number is rendered from the map index). |
| 5 | Steps grid of Cards | CHANGE | Restyle; add a step number chip. |
| 6 | Bottom CTA box (Sparkles, h2, paragraph, 2 buttons) | CHANGE | Restyle; remove "thousands of families trust" claim; second button text changes, link stays `/success-stories`. |

Nothing removed entirely.

## b. Layout

Root `min-h-screen bg-background text-foreground`.
1. `Header`.
2. `InfoHero` align center, eyebrow "How it works".
3. `main` → `container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14 space-y-8 md:space-y-12`.
4. Steps: `grid gap-5 md:grid-cols-2 lg:grid-cols-3`. Each `Card` → `className` CARD-HOVER; `CardContent className="p-5 md:p-6"`. Top row `flex items-center justify-between mb-4`: ICON-TILE with `s.icon` (`h-5 w-5`), and on the right a CHIP showing `Step {i + 1}`. Then H3 (`mb-2`), BODY `leading-relaxed`.
5. CTA: `rounded-2xl border border-border bg-gradient-card p-6 md:p-10 text-center max-w-4xl mx-auto`. ICON-TILE-ACCENT centered (`mx-auto mb-4`) with Sparkles; H2 `mb-3`; BODY `max-w-2xl mx-auto mb-6`; buttons `flex flex-wrap gap-3 justify-center`: BTN-PRIMARY (Link `/programs`), BTN-SECONDARY (Link `/success-stories`).
6. `Footer`.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO description | See how Lumora works: pick your course… | See how Lumora works: choose a course, start learning with short lessons, clear doubts with an AI tutor and track your progress. |
| Eyebrow (was Badge) | How It Works | How it works |
| H1 | A simpler way to prepare and score | A simpler way to learn and prepare |
| Subtitle | Lumora combines AI-powered lectures… 99% lower cost… | Lumora brings short lessons, instant doubt-solving and mastery-based practice together, so every student can learn at their own pace. |
| Step chip | (new) | Step {i + 1} |
| steps[0] | 1. Pick Your Course / Browse programs for CBSE, PUC, SSLC and Pharmacy… | Pick your course / Browse the programs on offer and choose the one that matches your class and syllabus. |
| steps[1] | 2. Enroll in Minutes / A single subscription unlocks… | Enrol in minutes / One plan unlocks the lessons, tests, doubt support and progress tools for your course. |
| steps[2] | 3. Learn with AI Lectures / … | Learn with short lessons / Chapter-wise lessons explain each topic in simple language, one idea at a time. |
| steps[3] | 4. Clear Doubts Instantly / … | Clear doubts any time / Ask the built-in AI tutor and get a step-by-step answer without waiting for class. |
| steps[4] | 5. Practice & Master / Auto-generated MCQs, chapter tests and previous-year papers… | Practise until it sticks / Quick questions and chapter tests help you keep practising until each concept is clear. |
| steps[5] | 6. Track Progress / … | See your progress / Your dashboard shows chapter progress and weak spots, so you know what to study next. |
| CTA H2 | Built for Indian students and parents | Made for students and the families who support them |
| CTA body | Affordable annual plans… thousands of families trust Lumora. | Affordable plans, simple progress updates for parents, and lessons written to be easy to follow. |
| Button 1 | Explore Courses | Explore courses |
| Button 2 | Read Success Stories | Student stories |

## d. Files Haiku may edit
- `src/pages/HowItWorks.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing, per shared spec).

## e. Rules
- Change only className strings and visible copy (including the `title`/`body` strings inside `steps` and the SEO description). Keep the `steps` array length, order, `icon` values and the `.map` key.
- Keep all imports (`Badge` may become unused; leave it), routes `/programs` and `/success-stories`, `canonicalUrl`, and `export default HowItWorks`.
- Only import you may add: `InfoHero`. No hooks, no state.
- Theme colour names only; the gradient-text `bg-gradient-primary bg-clip-text text-transparent` span is removed.
