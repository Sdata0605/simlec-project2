# Forum.tsx redesign spec (Lumora)

Page: `src/pages/Forum.tsx` (route `/forum`). Data: `useForumCategories()` (general + subject categories with `post_count`), `useForumGroups()` (name, avatar, description, subject, member_count, is_member, is_private), current user, join/leave mutations. Dialogs: `CreatePostDialog`, `CreateGroupDialog` (components, untouched).

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| `Header`, `Footer`, `BottomNav`, `SEOHead` | KEEP | Untouched. Keep SEO props as they are. |
| "Back to Home" link | CHANGE | Copy. |
| Title "Discussion Forum" + subtitle | CHANGE | Copy. |
| Buttons "New Question", "Create Group" (disabled when signed out) | CHANGE | Copy. |
| Signed-out hint "Sign in to post questions" | CHANGE | Copy. |
| Info card "How the Forum Works" with 4 bullets | CHANGE | Copy; the 10-minute AI rule is real behaviour text, keep the number. |
| Tabs: "Categories" / "Discussion Groups" | CHANGE | Copy. |
| General section heading + general category card (name, description, post count badge, "AI Assisted" badge, arrow) | CHANGE | Restyle, badge copy. |
| Subject section heading + subject category cards (name, arrow, description, count) + loading skeleton | CHANGE | Heading copy, restyle. |
| Groups heading | CHANGE | Copy. |
| Groups loading skeleton | KEEP | Restyle. |
| Groups empty state ("No groups yet", text, "Create Group") | CHANGE | Copy. |
| Group card: avatar/initials, name, lock, subject badge, description ("No description" fallback), member count, Joined badge + Leave, or Join / Private | CHANGE | Restyle; small copy tweaks. Keep `e.stopPropagation()` and disabled rules. |

Nothing REMOVED.

## b. New layout
- Wrapper `min-h-screen bg-background pb-20 md:pb-0 flex flex-col`.
- Content `container mx-auto px-4 py-6 md:py-10 space-y-8`.
- **Hero block**: `rounded-2xl border border-border bg-card p-6 md:p-8 shadow-soft grid gap-6 md:grid-cols-[1fr_auto] md:items-end`.
  - Back link `inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-3`.
  - Eyebrow pill `inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent` text "Community".
  - `h1 text-3xl md:text-4xl font-semibold mt-3`, subtitle `text-muted-foreground mt-2 max-w-xl`.
  - Right column: action buttons stacked on mobile, row on desktop: "Ask a question" primary `rounded-full`; "Start a group" `variant="outline" rounded-full border-border`. Signed-out hint under them `text-sm text-muted-foreground`, link `text-primary font-medium hover:underline`.
- **How it works card**: `rounded-2xl border border-accent/20 bg-secondary p-5 md:p-6`. Icon tile `h-10 w-10 rounded-xl bg-accent text-accent-foreground grid place-items-center`. `h3 text-lg font-semibold`. Turn the bullets into `ul grid gap-2 sm:grid-cols-2 text-sm text-foreground/80`, each `li` with a small `h-1.5 w-1.5 rounded-full bg-primary` dot instead of the "•" character.
- **Tabs**: `TabsList className="h-auto rounded-full border border-border bg-muted/70 p-1"`, triggers `rounded-full px-5 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground`.
- Section headings: `h2 text-2xl font-semibold flex items-center gap-2 mb-4`, icon `text-accent`.
- **General card**: full-width `rounded-2xl border border-border bg-card shadow-soft hover:shadow-hover hover:border-primary/50 transition`. Left accent stripe `border-l-4 border-l-primary`. Badges: posts `variant="secondary" rounded-full`; AI badge `rounded-full bg-accent text-accent-foreground`.
- **Subject category grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`. Card `rounded-2xl border border-border bg-card shadow-soft hover:shadow-hover hover:border-primary/50 transition h-full`. Title `text-lg font-semibold`; arrow `text-muted-foreground group-hover:text-primary`; description muted; count badge `rounded-full bg-secondary text-secondary-foreground`.
- **Skeletons**: same card shape, `animate-pulse`, bars `bg-muted rounded-full`.
- **Group grid**: same grid. Card as above; when `group.is_member`, `hover:border-primary/50`, else `opacity-95`. Avatar `h-12 w-12 rounded-full bg-secondary text-accent font-semibold`. Subject badge `rounded-full bg-secondary text-secondary-foreground`. Member count `text-sm text-muted-foreground`. Joined badge `rounded-full border-success/40 text-success`. Leave `variant="ghost" size="sm" rounded-full text-muted-foreground`. Join `size="sm" rounded-full`; when private the same button shows "Private" (disabled), style unchanged.
- **Groups empty**: `rounded-2xl border border-dashed border-border bg-card py-12 text-center`; icon tile `mx-auto mb-4 h-14 w-14 rounded-2xl bg-secondary text-accent grid place-items-center`; button `rounded-full`.

## c. Copy changes
| Old | New |
|---|---|
| Back to Home | Back to home |
| (new eyebrow) | Community |
| Discussion Forum | Student forum |
| Ask questions, share knowledge, and connect with your peers | Ask a question, help a classmate, and study together. |
| New Question | Ask a question |
| Create Group | Start a group |
| Sign in to post questions | Sign in to ask or answer |
| How the Forum Works | How it works |
| Post questions in the appropriate category (subject or general) | Post in the right place: a subject, or General for everything else. |
| For general queries, if no one answers within 10 minutes, AI will help! | In General, if no one replies within 10 minutes, AI steps in with an answer. |
| Upvote helpful answers and mark accepted solutions | Upvote answers that help, and mark the one that solved it. |
| Join groups to discuss topics with peers | Join a group to keep talking with classmates. |
| Tab: Categories | Topics |
| Tab: Discussion Groups | Groups |
| General Discussions | General |
| {n} posts | {n} posts (keep) |
| AI Assisted | AI helps here |
| Subject-Specific Categories | By subject |
| Groups heading: Discussion Groups | Study groups |
| No groups yet | No groups yet (keep) |
| Be the first to create a discussion group! | Start one for your class or subject and invite friends. |
| Empty-state button Create Group | Start a group |
| No description (fallback) | No description yet |
| {n} member(s) | {n} member(s) (keep) |
| Joined | Joined (keep) |
| Leave / Join / Private | Leave / Join / Private (keep) |

## d. Files Haiku may edit
- `src/pages/Forum.tsx`
- New files only under `src/components/redesign/Forum/` (optional presentational `CategoryCard.tsx`, `GroupCard.tsx` receiving the same data and callbacks).

Must NOT edit: `src/components/forum/**`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, any hook.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same: the `current-user` query, `generalCategory` / `subjectCategories`, `Link` targets, group `onClick` navigation only for members, `joinGroup.mutate` / `leaveGroup.mutate`, disabled conditions, `Tabs defaultValue="categories"` and tab values, dialog props.
- No hard-coded purple, green, blue colour classes; theme tokens only (`success` for "joined"/"answered").
