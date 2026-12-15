# MyNotesSubjects.tsx redesign spec (Lumora)

Page: `src/pages/MyNotesSubjects.tsx` (route `/my-notes/:courseId`). Shows subject notebooks of one course. Data: `useEnrolledCoursesWithCategories()` (course name), `useCourseSubjects(courseId)` (subject id, name, thumbnail), local `useSubjectNoteCounts` (notes per subject, total).

Same CSS situation as MyNotesCourses: replace every `notes-*` class with Tailwind theme classes, then remove `import './my-notes/my-notes.css';` from this page. Do not edit the CSS file. Use the SAME visual system as `redesign-notes/MyNotesCourses.md` so the three pages match.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| `SEOHead`, `DashboardHeader` (desktop) | KEEP | Untouched. |
| Breadcrumb "All course notebooks" (to `/my-notes`) | CHANGE | Copy. |
| Eyebrow "Subject collection" (NotebookTabs icon) | CHANGE | Copy. |
| Hero title: course name or "Choose a subject" | CHANGE | Dynamic name kept; fallback copy changes. |
| Hero subtitle | CHANGE | Copy. |
| Hero stat: total notes + "Saved notes" | CHANGE | Real count kept; label copy. |
| Section heading "Subject notebooks" + dynamic line ("Finding your subjects..." / "N subjects in this course") | CHANGE | Copy; keep plural logic. |
| Loading skeleton grid | KEEP | Restyle. |
| Empty state ("No subjects are available") | CHANGE | Copy. |
| Subject card: image/fallback, badge ("N notes" or "Fresh notebook"), kicker "Notebook 01", name, description, meta ("Notes synced" / "Ready for your first note"), action "Open notebook" | CHANGE | Restyle and copy. Keep `role`, `tabIndex`, handlers, `padStart` numbering. |
| `Footer` / `BottomNav` | KEEP | Untouched. |

Nothing REMOVED.

## b. New layout
Identical shell to MyNotesCourses:
- `main` `min-h-[calc(100vh-64px)] bg-background`; inner `mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10 space-y-8`.
- Hero card `rounded-2xl border border-border bg-card p-6 md:p-10 shadow-soft grid gap-6 md:grid-cols-[1fr_auto] md:items-end`, decorative circle `bg-accent/10` this time (to tell the level apart).
  - Breadcrumb, eyebrow pill (`bg-secondary text-accent`), `h1 text-3xl md:text-5xl font-semibold`, subtitle muted.
  - Stat tile `rounded-2xl bg-primary text-primary-foreground px-6 py-5 text-center`; number in display font `text-4xl`.
- Section heading `h2 text-2xl font-semibold`, sub line muted.
- Grid `grid gap-5 sm:grid-cols-2 lg:grid-cols-3` (subjects are shorter than courses; use stacked cards):
  - Card `group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-hover hover:border-primary/40 transition cursor-pointer focus-visible:ring-2 focus-visible:ring-ring`.
  - Image area `relative h-36 bg-muted`; fallback `grid h-full place-items-center bg-secondary text-accent`.
  - Notes badge `absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium`: when `noteCount > 0` use `bg-primary text-primary-foreground`, else `bg-card/90 text-muted-foreground`. (Class choice only via a ternary on the existing `noteCount`; no new logic beyond picking classes.)
  - Body `flex flex-1 flex-col gap-2 p-5`: kicker `text-xs font-semibold uppercase tracking-wide text-accent`; title `h3 text-xl font-semibold`; description `text-sm text-muted-foreground`; meta row `mt-auto flex items-center justify-between pt-3 border-t border-border text-xs text-muted-foreground`; action `inline-flex items-center gap-1 font-semibold text-primary`.
- Skeleton and empty state as in MyNotesCourses (empty icon tile `bg-secondary text-accent`).

## c. Copy changes
| Old | New |
|---|---|
| All course notebooks | All courses |
| Subject collection | Subjects |
| Choose a subject (title fallback) | Your subjects |
| Each subject has its own notebook, with every chapter already indexed and ready for your ideas. | Each subject has its own notebook, with a page for every chapter. |
| Saved notes (stat) | Notes saved |
| Subject notebooks | Pick a subject |
| Finding your subjects... | Loading subjects... |
| {n} subject(s) in this course | {n} subject(s) in this course (keep) |
| No subjects are available | No subjects yet |
| This course does not have subject notebooks configured yet. | This course has no subjects set up yet. Check back soon. |
| Untitled subject (fallback name) | Untitled subject (keep) |
| {n} note(s) | {n} note(s) (keep) |
| Fresh notebook | Empty |
| Notebook {NN} | Subject {NN} |
| Browse the chapter index, revisit lecture notes, or begin a new page for this subject. | Open the chapter list to read or add your notes. |
| Notes synced | Notes saved |
| Ready for your first note | No notes yet |
| Open notebook | Open |

SEO constants: keep.

## d. Files Haiku may edit
- `src/pages/MyNotesSubjects.tsx`
- New files only under `src/components/redesign/MyNotesSubjects/` (optional presentational `SubjectNotebookCard.tsx`).

Must NOT edit: `src/pages/my-notes/my-notes.css`, `src/lib/batchIn`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `DashboardHeader`, `src/index.css`, `tailwind.config.ts`, any hook.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same, including the `useSubjectNoteCounts` query defined in this file, `subjectIds`, `totalNotes`, `openSubject`, and the `subject.subject?.id || subject.subject_id` fallbacks.
- Only import change allowed: delete the `my-notes.css` import once unused; add/remove decorative lucide icons.
- No hard-coded green, purple, blue, gold or hex colours; theme tokens only.
