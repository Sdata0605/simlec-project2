# BlogPost (src/pages/BlogPost.tsx) — route /blog/:slug

Tokens: `_lumora-tokens.md`. No InfoHero here (the hero is image-driven).

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Interfaces, `useParams`, `useNavigate`, `useState(copied)`, `useQuery`, `useMemo(structuredData)` (must stay above the early returns), `handleCopyLink`, `sections`/`wordCount`/`readingTime` | KEEP | Untouched. |
| 2 | `SECTION_COLORS` constant | CHANGE | No longer read; leave the constant in place (do not delete), stop using it in JSX. |
| 3 | `SECTION_ICONS` emoji constant | CHANGE | Emoji decorations are removed from the render; leave the constant in place, unused. |
| 4 | Loading state | CHANGE | Restyle. |
| 5 | Not-found state | CHANGE | EMPTY pattern + copy. |
| 6 | `SEOHead` | KEEP | |
| 7 | Hero image + scrim / no-image band | CHANGE | No-image band → `bg-gradient-hero`; the image scrim `bg-gradient-to-t from-background via-background/60 to-background/20` stays (theme token). |
| 8 | Breadcrumb (Home uses `goHome(navigate)`) | KEEP | Restyle only. |
| 9 | Header: h1, date, reading time, course badge link | CHANGE | Restyle. |
| 10 | Table of contents (when > 2 sections) | CHANGE | Restyle + copy. |
| 11 | Section divider with emoji | CHANGE | Plain hairline, no emoji. |
| 12 | Section image | KEEP | Restyle (`rounded-2xl`). |
| 13 | Section placeholder (gradient + big emoji) when no image | REMOVE | Render nothing when `section.image_url` is empty (replace the else branch with `null`). |
| 14 | Drop cap on first section | KEEP | Restyle. |
| 15 | Keywords "Topics" chips | CHANGE | Restyle. |
| 16 | Share / Copy link | CHANGE | Restyle + copy. |
| 17 | Course CTA box | CHANGE | Restyle; no raw gradient. |
| 18 | Back to all posts button | CHANGE | Copy. |

## b. Layout

1. Loading: `main min-h-screen bg-background`; top block `h-[300px] bg-muted`; body `container mx-auto max-w-3xl px-4 md:px-6 py-12 space-y-6`, bars `rounded-full bg-muted`.
2. Not found: `main min-h-screen bg-background flex items-center justify-center px-4`; EMPTY (`max-w-md w-full`) with BookOpen in ICON-TILE, H3 title (keep it an `h1` element but with H3 classes `text-xl`), BODY line, and the existing `/blog` Link wrapping BTN-SECONDARY.
3. Hero: image `h-[280px] md:h-[400px]`; no-image `h-[180px] md:h-[240px] bg-gradient-hero border-b border-border`. Title container `container mx-auto max-w-3xl px-4 md:px-6 relative z-10` (keep the inline `marginTop` style).
4. Breadcrumb `text-xs text-muted-foreground mb-4`; separators `opacity-40`; current item `text-foreground/70 line-clamp-1`.
5. Header `mb-8`: H1 classes `text-3xl md:text-4xl font-semibold tracking-tight leading-tight mb-4`; meta row `flex flex-wrap items-center gap-3 text-xs text-muted-foreground`; course Badge → CHIP + `hover:bg-primary/10`.
6. `<article>` → `container mx-auto max-w-3xl px-4 md:px-6 pb-16`.
7. TOC: CARD-QUIET `p-5 md:p-6 mb-10`; heading EYEBROW style (keep Hash icon `text-accent`); links `block text-sm text-muted-foreground hover:text-foreground py-1 pl-3 border-l-2 border-border hover:border-primary transition-colors`.
8. Sections `space-y-12`. Divider (i > 0): single `<div className="h-px bg-border mb-8" />` — the two gradient lines and emoji span are removed. H2 `text-2xl md:text-[1.75rem] font-semibold leading-tight mb-4`. Image wrapper `rounded-2xl overflow-hidden mb-6 border border-border`. Body `text-base md:text-[1.0625rem] text-foreground/85 leading-[1.8] whitespace-pre-line`. Drop cap `text-5xl font-semibold text-primary float-left mr-3 mt-1 leading-none [font-family:var(--font-display)]`.
9. Topics: `mt-12 pt-8 border-t border-border`; heading EYEBROW `text-muted-foreground`; each keyword Badge → CHIP (`variant` may stay `outline`; add `border-border`).
10. Share row `mt-6 flex items-center gap-3`; copy Button → BTN-SECONDARY `size="sm"`.
11. Course CTA: CARD `p-6 md:p-8 mt-10 bg-gradient-card`; ICON-TILE (BookOpen, `hidden sm:inline-flex h-12 w-12`); H3 `text-xl`; BODY `mb-5`; Link wrapping BTN-PRIMARY `size="lg"` (keep the rotated ArrowLeft icon).
12. Back: ghost Button `rounded-full text-muted-foreground hover:text-foreground`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found title | Post not found | We couldn't find that post |
| Not found body | (new) | It may have been moved or unpublished. |
| Not found button | Back to Blog | Back to the blog |
| Breadcrumb | Home / Blog / {title} | unchanged |
| Reading time | {readingTime} min read | unchanged |
| TOC heading | In this article | In this article |
| Topics heading | Topics | Topics |
| Share label | Share | Share |
| Copy button | Copy link / Copied! | Copy link / Link copied |
| CTA title | Interested in {post.courses.name}? | Want to study {post.courses.name}? |
| CTA body | Explore the full curriculum, live classes, AI tutoring, and more on Lumora. | See what the course covers, how lessons work and how to enrol. |
| CTA button | View Course Details | View course |
| Back button | All Blog Posts | All posts |

## d. Files Haiku may edit
- `src/pages/BlogPost.tsx`
- No new files needed.

## e. Rules
- Change only className strings and visible copy, plus the two render removals (emoji divider, emoji placeholder branch → `null`).
- Keep hooks and their order (the `useMemo` stays above the early returns), the query, `goHome`, `handleCopyLink`, routes `/blog` and `/course/${slug}`, `SECTION_COLORS`/`SECTION_ICONS` declarations (now unused), imports, and `export default BlogPost`.
- Theme colour names only.
