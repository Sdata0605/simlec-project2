# BlogListing (src/pages/BlogListing.tsx) — route /blog

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `BlogPost` interface, `useQuery` (supabase `blog_posts`), `structuredData`, `featuredPost`, `remainingPosts` | KEEP | Untouched. |
| 2 | `SEOHead` | KEEP | Copy already neutral. |
| 3 | `Header` / `Footer` | KEEP | |
| 4 | Hero (gradient bg, dotted pattern, Sparkles label, two-line h1 with gradient text, paragraph) | CHANGE | `InfoHero`; dotted pattern and gradient text removed. |
| 5 | Loading skeleton | CHANGE | Restyle. |
| 6 | Featured post card | CHANGE | Restyle; fallback image area loses raw gradient. |
| 7 | Remaining posts grid | CHANGE | Restyle. |
| 8 | Empty state "No posts yet" | CHANGE | EMPTY pattern (no button: there is nothing to link to; keep it button-less). |

## b. Layout

1. `Header`.
2. `<main className="min-h-screen bg-background text-foreground">`.
3. `InfoHero` align left, eyebrow "Lumora blog". The Sparkles icon is no longer rendered (import stays).
4. Section → `container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14`.
5. Loading: featured skeleton `h-[360px] rounded-2xl bg-muted animate-pulse`; grid `grid gap-5 md:grid-cols-2`, items `h-72 rounded-2xl bg-muted animate-pulse`.
6. Featured: `<article>` → CARD-HOVER `overflow-hidden`; grid `md:grid-cols-2`. Image side `relative h-56 md:h-[400px] overflow-hidden`; keep `group-hover:scale-105` on the img; fallback → `w-full h-full bg-gradient-card flex items-center justify-center` with BookOpen `h-14 w-14 text-primary/30`; the image overlay div → `absolute inset-0 bg-gradient-to-t from-background/20 to-transparent` stays (theme token, no raw colour). Text side `p-6 md:p-10 flex flex-col justify-center`; badges: "Featured" → CHIP-ACTIVE (on the Badge via className), course → CHIP; title H2 `md:text-3xl leading-tight group-hover:text-primary transition-colors`; description BODY `text-base line-clamp-3 mb-6`; footer row date `text-xs text-muted-foreground` + "Read article" `text-sm font-semibold text-primary`.
7. Grid `grid gap-5 md:grid-cols-2`; card `<article>` → CARD-HOVER `h-full overflow-hidden`; image `h-48`; fallback `bg-gradient-card` + BookOpen `text-primary/25`; hover overlay `from-background/40` stays; body `p-5 md:p-6 space-y-3`; meta row `text-xs text-muted-foreground`, course Badge → CHIP `text-[10px] px-2 py-0`; title H3 `text-lg line-clamp-2 group-hover:text-primary`; description BODY `line-clamp-2`; "Read more" `text-sm font-medium text-primary`.
8. Empty: EMPTY (`max-w-xl mx-auto`), ICON-TILE with BookOpen.

## c. Copy

| Where | Old | New |
|---|---|---|
| Eyebrow | Lumora Blog | Lumora blog |
| H1 | Insights for / Smarter Learning | Ideas for learning smarter |
| Subtitle | Expert strategies, in-depth guides, and actionable tips… | Study tips, exam strategies and plain-language guides to help you learn with less stress. |
| Featured badge | Featured | Featured |
| Featured link | Read article | Read article |
| Card link | Read more | Read more |
| Empty H3 | No posts yet | No posts yet |
| Empty body | Fresh content is on the way — check back soon! | New articles are on the way. Check back soon. |

## d. Files Haiku may edit
- `src/pages/BlogListing.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing).

## e. Rules
- Change only className strings and visible copy. Keep the query, `queryKey`, `select` string, `structuredData`, `Link` targets `/blog/${slug}`, the `fetchpriority`/`loading`/`decoding` attributes, imports, and `export default BlogListing`.
- Only import you may add: `InfoHero`.
- No `bg-gradient-to-*` with colour stops other than `background`; fallbacks use `bg-gradient-card`.
