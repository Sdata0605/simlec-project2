# MyNotesCourses.tsx redesign spec (Lumora)

Page: `src/pages/MyNotesCourses.tsx` (route `/my-notes`). Shows the student's enrolled courses as notebook cards. Data: `useEnrolledCoursesWithCategories()` -> `id, name, thumbnail_url, parentCategoryName, short_description, progress, duration_months`.

Styling today comes from `src/pages/my-notes/my-notes.css` (`notes-*` classes) which hard-codes forest green, mint and gold (`#173f35`, `#245b4b`, `#dce9dd`, `#e4b653` ...). That file is shared by the three My Notes pages and is not on the editable list. Plan: replace every `notes-*` class in this page with Tailwind theme classes, then remove the `import './my-notes/my-notes.css';` line from this page (style-only import; no logic). Do not edit or delete the CSS file itself.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| `SEOHead` | KEEP | Untouched. |
| `DashboardHeader` (desktop only) | KEEP | Untouched. |
| Breadcrumb button "Student dashboard" (to `/dashboard`) | CHANGE | Copy. |
| Eyebrow "Your study archive" with Sparkles | CHANGE | Copy. |
| Hero title "Every idea, in one place." | CHANGE | Copy. |
| Hero subtitle | CHANGE | Copy. |
| Hero stat: count of courses + "Course notebooks" | CHANGE | Keep the real count; copy of label. |
| Section heading "Your courses" + help line | CHANGE | Copy. |
| Loading skeleton grid (4 items) | KEEP | Restyle. |
| Empty state (icon, "Your shelf is waiting", text, "Browse courses" button) | CHANGE | Copy. |
| Course card: image or BookOpen fallback, category badge, kicker "Course notebook", name, description (fallback text), progress bar, meta (progress text, duration or "Open notes") | CHANGE | Restyle; fallback and meta copy change. Keep `role="button"`, `tabIndex`, `onClick`, `onKeyDown`. |
| `Footer` (desktop) / `BottomNav` (mobile) | KEEP | Untouched. |

Nothing REMOVED.

## b. New layout
- `main`: `min-h-[calc(100vh-64px)] bg-background text-foreground`.
- Inner page: `mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10 space-y-8`.
- **Hero**: `relative overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-10 shadow-soft grid gap-6 md:grid-cols-[1fr_auto] md:items-end`. Optional decorative circle: `absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10` (aria-hidden, `pointer-events-none`).
  - Breadcrumb: `inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4`.
  - Eyebrow: `inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent`.
  - Title: `h1 mt-3 text-3xl md:text-5xl font-semibold leading-tight`.
  - Subtitle: `mt-3 max-w-xl text-base text-muted-foreground`.
  - Stat tile: `rounded-2xl bg-accent text-accent-foreground px-6 py-5 text-center min-w-[9rem]`; number `block text-4xl font-semibold [font-family:var(--font-display)]`; label `text-xs uppercase tracking-wide opacity-90`.
- **Section heading**: `h2 text-2xl font-semibold` + `text-sm text-muted-foreground`.
- **Card grid**: `grid gap-5 sm:grid-cols-2`.
- **Course card**: `group grid grid-cols-[40%_1fr] overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:shadow-hover hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer min-h-[220px]`. On small screens `grid-cols-1` with image `h-40`.
  - Image area: `relative bg-muted`; img `h-full w-full object-cover`; fallback `grid h-full place-items-center bg-secondary text-accent`.
  - Category badge: `absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur`.
  - Body: `flex flex-col gap-2 p-5`. Kicker `text-xs font-semibold uppercase tracking-wide text-primary`. Title `h3 text-xl font-semibold leading-snug`. Description `text-sm text-muted-foreground line-clamp-3`.
  - Progress: track `mt-auto h-1.5 w-full rounded-full bg-muted`; fill `h-full rounded-full bg-primary` (keep the inline `style={{ width: ... }}` exactly).
  - Meta: `flex items-center justify-between text-xs text-muted-foreground`; action `inline-flex items-center gap-1 font-semibold text-accent group-hover:text-primary`.
- **Skeleton**: wrapper `rounded-2xl overflow-hidden`, keep `Skeleton` with `min-h-[220px]`.
- **Empty state**: `rounded-2xl border border-dashed border-border bg-card p-10 text-center`; icon tile `mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-secondary text-accent`; `h3 text-xl font-semibold`; text muted; `Button className="mt-4 rounded-full"`.

## c. Copy changes
| Old | New |
|---|---|
| Student dashboard | Back to dashboard |
| Your study archive | My notes |
| Every idea, in one place. | All your notes, one shelf. |
| Return to the notes you captured during lectures, organized by course, subject, and chapter. | Pick up the notes you wrote in class. They're sorted by course, subject and chapter. |
| Course notebooks (stat label) | Courses |
| Your courses | Your courses (keep) |
| Choose a course to continue into its subject notebooks. | Open a course to see its subject notebooks. |
| Your shelf is waiting | No notebooks yet |
| Enroll in a course and your lecture notebooks will appear here automatically. | Join a course and a notebook for it will show up here. |
| Browse courses | Browse courses (keep) |
| Course notebook (kicker) | Course |
| Open your subject collection and continue writing where you left off. (fallback description) | Open it to see your subject notebooks. |
| {n}% complete | {n}% done |
| Ready to begin | Not started yet |
| {n} months | {n} months (keep) |
| Open notes | Open |

SEO constants: keep.

## d. Files Haiku may edit
- `src/pages/MyNotesCourses.tsx`
- New files only under `src/components/redesign/MyNotesCourses/` (optional: a presentational `CourseNotebookCard.tsx` taking `course` + `onOpen`).

Must NOT edit: `src/pages/my-notes/my-notes.css`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `DashboardHeader`, `src/index.css`, `tailwind.config.ts`, any hook.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same (`openCourse`, `navigate` targets, `isMobile` switches, `Math.max(2, course.progress)` width, aria labels' values).
- The only import change allowed: delete `import './my-notes/my-notes.css';` once no `notes-*` class is left in this file, and add/remove decorative lucide icons.
- No hard-coded green, purple, blue, gold or hex colours; theme tokens only.
