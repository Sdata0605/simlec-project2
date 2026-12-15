# SuccessStories (src/pages/SuccessStories.tsx) — route /success-stories

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`.

All nine stories are invented testimonials (made-up names, scores and 5-star ratings). They must go. The page stays (the route is linked from HowItWorks) and shows an honest empty state until real, consented stories exist.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `Story` interface | KEEP | Unchanged, so real stories can be added later. |
| 2 | `stories` array contents (9 fake entries) | REMOVE | Becomes `const stories: Story[] = [];` — this is the one data change this spec allows, because the copy rules require removing fake testimonials. |
| 3 | `SEOHead` | CHANGE | `title`, `description` copy. |
| 4 | `Header` / `Footer` | KEEP | |
| 5 | Hero: Badge, h1 with gradient span, subtitle | CHANGE | `InfoHero`, new copy. |
| 6 | Star rating row (`fill-yellow-400`) | REMOVE | Ratings were invented; also a banned colour. Do not render `s.rating`. |
| 7 | Story card grid | CHANGE | Kept for when `stories.length > 0`; restyled. |
| 8 | Hard-coded "10th SSLC" under the name | CHANGE | Show `{s.course}` instead (no new data). |
| 9 | Empty state | (new) | Shown when `stories.length === 0`. |

## b. Layout

Root `min-h-screen bg-background text-foreground`.
1. `Header`.
2. `InfoHero` align center, eyebrow "Student stories".
3. `main` → `container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14`.
4. `stories.length === 0` → EMPTY (`max-w-xl mx-auto`): ICON-TILE (Quote icon) centered `mx-auto mb-4 h-12 w-12`, H3, BODY `mt-2 mb-6`, BTN-PRIMARY `asChild` wrapping `<a href="mailto:contact@lumora.example">`.
5. Otherwise grid `grid gap-5 md:grid-cols-2 lg:grid-cols-3`; `Card` → CARD-HOVER `relative overflow-hidden`; Quote watermark `text-primary/10` (no opacity hover classes needed); `CardContent className="p-5 md:p-6"`; quote text BODY `text-base leading-relaxed mb-5`; course as CHIP; footer row `flex items-center gap-3 pt-4 mt-5 border-t border-border`; avatar circle `h-10 w-10 rounded-full bg-secondary flex items-center justify-center` with `User` icon `text-muted-foreground`; name H3 `text-sm`; under it `{s.course}` in `text-xs text-muted-foreground`.
6. `Footer`.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO title | Student Success Stories | Student stories |
| SEO description | Real results from Lumora students who scored 90+… | Stories from Lumora students, shared with their permission. |
| Eyebrow | Success Stories | Student stories |
| H1 | Real Students. Real Results. | Stories from our learners |
| Subtitle | 10th SSLC students sharing how Lumora helped… | We only publish stories that students have chosen to share with us. |
| Empty H3 | (new) | No stories yet |
| Empty body | (new) | We're just getting started. If Lumora has helped you, we'd love to hear about it. |
| Empty button | (new) | Share your story |
| Card quote | "{s.text}" | unchanged (data) |

## d. Files Haiku may edit
- `src/pages/SuccessStories.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing).

## e. Rules
- Change only className strings and visible copy, plus: empty the `stories` array, drop the stars row, add the empty-state branch.
- Keep the `Story` interface, all imports (`Star`, `Badge` may become unused), `canonicalUrl`, and `export default SuccessStories`.
- Only import you may add: `InfoHero` (and `Button` from `@/components/ui/button` for the empty-state button).
- No yellow/amber; theme names only.
