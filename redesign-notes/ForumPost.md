# ForumPost.tsx redesign spec (Lumora)

Page: `src/pages/ForumPost.tsx` (route `/forum/post/:id`). Data: `useForumPost(id)` (title, content, author, created_at, view_count, is_answered, category), `useForumReplies(id)` (content, author, upvotes, user_upvoted, is_ai_generated, is_accepted_answer, created_at), current user; mutations create reply, toggle upvote, accept answer. Dialog: `FlagContentDialog` (untouched).

Match the visual system of `redesign-notes/Forum.md`.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| Loading state (pulse bars, no header) | KEEP | Restyle bars to `rounded-full bg-muted`, card shape `rounded-2xl`. |
| `Header`, `Footer`, `BottomNav`, `SEOHead` | KEEP | Untouched. |
| Breadcrumb "Home / {category name or Forum}" | KEEP | Restyle. |
| Question card: avatar, title, Answered badge, author, time, views, content, Report button | CHANGE | Restyle; badge colour to theme. |
| Replies heading "{n} Reply/Replies" | CHANGE | Copy. |
| Replies loading skeleton | KEEP | Restyle. |
| No replies state | CHANGE | Copy. |
| Reply card: upvote button + count, avatar (Bot for AI), name ("AI Assistant" for AI), "AI Generated" badge, "Accepted Answer" badge, time, content, "Accept Answer" (author only), "Report" | CHANGE | Restyle; accepted card uses theme `success`; copy tweaks. |
| Separator | KEEP | Restyle (`bg-border`). |
| Reply form card ("Your Answer", textarea, "Post Answer"/"Posting...") | CHANGE | Copy. |
| Signed-out card ("Sign in to post an answer") | CHANGE | Copy. |

Nothing REMOVED.

## b. New layout
- Wrapper `min-h-screen pb-20 md:pb-0 bg-background flex flex-col`; content `container mx-auto px-4 py-6 md:py-10 max-w-3xl space-y-6`.
- Breadcrumb `flex items-center gap-2 text-sm text-muted-foreground`, links `hover:text-foreground`.
- **Question card**: `rounded-2xl border border-border bg-card shadow-soft border-t-4 border-t-primary`.
  - Avatar `h-12 w-12`, fallback `bg-primary/10 text-primary text-lg font-semibold`.
  - Title `h1`-like CardTitle `text-2xl md:text-3xl font-semibold leading-tight [font-family:var(--font-display)]`.
  - Answered badge `rounded-full bg-success/15 text-success`.
  - Meta `flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground`; author `font-medium text-foreground`.
  - Content `prose prose-sm max-w-none dark:prose-invert text-foreground` (keep `whitespace-pre-wrap`).
  - Report button `variant="ghost" size="sm" rounded-full text-muted-foreground hover:text-destructive`.
- **Replies heading**: `flex items-center gap-2`, icon `text-accent`, `h2 text-2xl font-semibold`.
- **Reply card**: `rounded-2xl border border-border bg-card shadow-soft`.
  - Accepted: `border-success/50 bg-success/5` (replaces `border-green-500 bg-green-500/5`).
  - AI reply (`reply.is_ai_generated`): add `border-l-4 border-l-accent` (class-only ternary on existing field).
  - Vote column `flex flex-col items-center gap-1 rounded-xl bg-muted/60 px-1.5 py-2`; upvote button ghost `rounded-full`; when `user_upvoted` `text-primary bg-primary/10`; count `text-sm font-semibold`.
  - Avatar `h-8 w-8`, fallback `bg-secondary text-accent`.
  - "AI" badge `rounded-full bg-accent text-accent-foreground text-xs`; Accepted badge `rounded-full bg-success/15 text-success`.
  - Time `text-xs text-muted-foreground sm:ml-auto`.
  - Actions row: Accept `variant="outline" size="sm" rounded-full border-success/40 text-success hover:bg-success/10`; Report ghost as above.
- **Empty replies**: `rounded-2xl border border-dashed border-border bg-card py-8 text-center`, icon `text-accent`.
- **Reply form**: `rounded-2xl border border-border bg-card shadow-soft`; `h3 text-lg font-semibold mb-3`; Textarea `rounded-xl bg-background`; button primary `rounded-full`.
- **Signed out**: `rounded-2xl bg-secondary border-0 py-6 text-center`; link `text-primary font-medium hover:underline`.

## c. Copy changes
| Old | New |
|---|---|
| Home | Home (keep) |
| Forum (fallback) | Forum (keep) |
| Answered | Answered (keep) |
| Anonymous | Anonymous (keep) |
| {n} views | {n} views (keep) |
| Report | Report (keep) |
| {n} Reply / {n} Replies | {n} answer / {n} answers |
| No replies yet. Be the first to answer! | No answers yet. Know it? Help a classmate out. |
| AI Assistant (AI author name) | Lumora AI |
| AI Generated (badge) | AI answer |
| Accepted Answer (badge) | Best answer |
| Accept Answer (button) | Mark as best answer |
| Your Answer | Your answer |
| Placeholder: Write your answer here... | Explain it the way you'd want it explained... |
| Post Answer / Posting... | Post answer / Posting... |
| Sign in to post an answer | Sign in to answer this question |

## d. Files Haiku may edit
- `src/pages/ForumPost.tsx`
- New files only under `src/components/redesign/ForumPost/` (optional presentational `ReplyCard.tsx` receiving reply, flags and callbacks).

Must NOT edit: `src/components/forum/**`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, any hook.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same: `handleSubmitReply`, `handleFlag`, `isAuthor`, the visibility rules for Report / Accept, `toggleUpvote.mutate` payload, `acceptAnswer.mutate` payload, disabled conditions, `FlagContentDialog` props, the early `postLoading` return.
- No hard-coded green, purple, blue colour classes; theme tokens only.
