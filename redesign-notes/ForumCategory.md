# ForumCategory.tsx redesign spec (Lumora)

Page: `src/pages/ForumCategory.tsx` (route `/forum/category/:slug`). Data: `useForumPosts(slug)` (title, content, author name, created_at, reply_count, view_count, is_pinned, is_answered), `useForumCategories()` (category name/description/is_general), current user. Dialog: `CreatePostDialog` (untouched).

Match the visual system of `redesign-notes/Forum.md`.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| `Header`, `Footer`, `BottomNav`, `SEOHead` | KEEP | Untouched; SEO props unchanged. |
| Breadcrumb "Home / Forum" | CHANGE | Copy. |
| Title (category name or "Category") + description | KEEP | Dynamic; fallback copy changes. |
| "New Question" button | CHANGE | Copy. |
| General-only badge "AI will answer unanswered questions after 10 minutes" | CHANGE | Copy; keep the 10-minute number. |
| Loading skeleton list | KEEP | Restyle. |
| Empty state ("No questions yet", text, "Ask a Question") | CHANGE | Copy. |
| Post card: avatar initial, title, Pinned badge, Answered badge, content preview, author, time ago, replies, views | CHANGE | Restyle; badge colours to theme; small copy. Keep `onClick` navigation. |

Nothing REMOVED.

## b. New layout
- Wrapper `min-h-screen pb-20 md:pb-0 bg-background flex flex-col`; content `container mx-auto px-4 py-6 md:py-10 max-w-5xl space-y-6`.
- **Header card**: `rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft`.
  - Breadcrumb row `flex items-center gap-2 text-sm text-muted-foreground mb-4`; links `hover:text-foreground`; separator `/` muted.
  - Row `flex flex-col sm:flex-row sm:items-end justify-between gap-4`: `h1 text-3xl md:text-4xl font-semibold`; description `text-muted-foreground mt-2`. Button primary `rounded-full`.
  - General badge: `mt-4 inline-flex items-center rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-medium` (Bot icon).
- **Post list**: `space-y-3`.
  - Card `rounded-2xl border border-border bg-card shadow-soft hover:shadow-hover hover:border-primary/50 transition cursor-pointer`.
  - Avatar fallback `bg-secondary text-accent font-semibold`.
  - Title `text-lg font-semibold leading-snug` (CardTitle). Pinned badge `rounded-full bg-secondary text-secondary-foreground`. Answered badge `rounded-full bg-success/15 text-success` (replaces `bg-green-500/20 text-green-600`).
  - Preview `text-sm text-muted-foreground line-clamp-2 mt-1`.
  - Meta row `mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground`; author `font-medium text-foreground`.
- **Skeleton**: same card shape, bars `bg-muted rounded-full`.
- **Empty**: `rounded-2xl border border-dashed border-border bg-card py-12 text-center`; icon tile `mx-auto mb-4 h-14 w-14 rounded-2xl bg-secondary text-accent grid place-items-center`; `h3 text-xl font-semibold`; button `rounded-full`.

## c. Copy changes
| Old | New |
|---|---|
| Home | Home (keep) |
| Forum | Forum (keep) |
| Category (title fallback) | Forum topic |
| New Question | Ask a question |
| AI will answer unanswered questions after 10 minutes | No reply in 10 minutes? AI will answer. |
| Pinned | Pinned (keep) |
| Answered | Answered (keep) |
| Anonymous | Anonymous (keep) |
| {n} replies | {n} replies (keep) |
| {n} views | {n} views (keep) |
| No questions yet | No questions here yet |
| Be the first to ask a question in this category! | Be the first to ask. Someone here may know the answer. |
| Ask a Question | Ask a question |

## d. Files Haiku may edit
- `src/pages/ForumCategory.tsx`
- New files only under `src/components/redesign/ForumCategory/` (optional presentational `PostRow.tsx`).

Must NOT edit: `src/components/forum/**`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, any hook.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same (`category` lookup, `navigate('/forum/post/:id')`, `formatDistanceToNow`, disabled rule `!user`, dialog props incl. `defaultCategoryId`).
- No hard-coded green, purple, blue colour classes; theme tokens only.
