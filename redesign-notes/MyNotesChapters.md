# MyNotesChapters.tsx redesign spec (Lumora)

Page: `src/pages/MyNotesChapters.tsx` (route `/my-notes/:courseId/:subjectId`). A notebook editor: chapter list on the left, one lined "paper" textarea per chapter with autosave to `student_lecture_notes`, word count, clear page, full screen, previous/next chapter.

Same CSS situation as the other My Notes pages: replace every `notes-*` class with Tailwind theme classes, then remove `import './my-notes/my-notes.css';`. Do not edit the CSS file. Responsive rules that the CSS handled must be reproduced with Tailwind breakpoints (listed below). Do all three My Notes pages in the same pass so the CSS import can go from all of them.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| `SEOHead`, `DashboardHeader` (desktop), `BottomNav` (mobile) | KEEP | Untouched. |
| Loading state (spinner + "Opening your notebook...") | CHANGE | Copy. |
| Left rail: back button "Back to subjects", subject name (h1), course name | CHANGE | Copy of back button. |
| Rail label "Chapter index" | CHANGE | Copy. |
| Rail chapter buttons (number chip + title, active state) | KEEP | Restyle. |
| Editor top bar: mobile back arrow, title "Chapter N: title", sub "subject / course" | KEEP | Restyle. |
| Save status pill (icon + `saveLabel`) | CHANGE | Copy of `saveLabel` values; restyle via `saveStatusClass` strings. |
| Full screen button ("Full screen" / "Exit") | CHANGE | Copy. |
| Mobile chapter chips row | KEEP | Restyle. |
| Paper card head (BookMarked icon, "Subject - Chapter N", chapter title) | KEEP | Restyle. |
| Textarea (placeholder) | CHANGE | Copy of placeholder. |
| Paper footer: "{n} words", "Autosave is on", "Clear page" button | CHANGE | Copy. |
| Bottom nav: "Previous chapter", "{i} of {n}", "Next chapter" | CHANGE | Copy. |

Nothing REMOVED.

## b. New layout
- `main` (keeps `ref={notebookRef}`): base `min-h-[calc(100vh-64px)] bg-background text-foreground [&:fullscreen]:overflow-auto [&:fullscreen]:bg-background`; when `isFullscreen` append `fixed inset-0 z-[10000] h-screen overflow-auto`. Keep the same ternary on `isFullscreen`; only the class strings change.
- Loading: `grid min-h-[70vh] place-items-center`, spinner `text-primary`.
- **Workspace**: `grid min-h-[calc(100vh-64px)] lg:grid-cols-[300px_minmax(0,1fr)]`.
- **Chapter rail** (`aside`): `hidden lg:flex lg:flex-col sticky top-0 h-[calc(100vh-64px)] overflow-y-auto border-r border-border bg-card px-5 py-6` (in fullscreen the sticky height is fine).
  - Back button: `inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground`.
  - `h1 mt-4 text-3xl font-semibold leading-tight`; course name `text-sm text-muted-foreground mt-1`.
  - Label: `mt-6 mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground`.
  - List `space-y-1`. Chapter button `grid w-full grid-cols-[32px_1fr] items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-secondary transition`; number chip `grid h-7 w-7 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground`; title `font-medium leading-snug`. Active (`index === activeChapterIndex`): button `bg-primary text-primary-foreground shadow-soft`, chip `bg-primary-foreground/20 text-primary-foreground`. Use a template string or `cn()` on the existing condition; no new state.
- **Editor area** (`section`): `flex min-w-0 flex-col`.
  - Top bar: `sticky top-0 z-[5] grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur md:px-8`. Mobile back button `md:hidden rounded-full p-1.5 hover:bg-muted`. Title `h2 text-lg md:text-2xl font-semibold truncate`; sub `text-xs text-muted-foreground truncate`.
  - Save pill: `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium` + status classes via the existing `saveStatusClass` variable, whose four string values become: saved `bg-success/15 text-success`; saving/loading `bg-secondary text-accent`; error `bg-warning/20 text-foreground`; default (local) `bg-muted text-muted-foreground`. On narrow screens hide the text: wrap the label span with `hidden sm:inline`.
  - Full screen button: `inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm hover:bg-secondary`; label span `hidden xl:inline`.
  - Mobile chapter chips: `flex gap-2 overflow-x-auto px-4 py-3 lg:hidden [scrollbar-width:none]`; chip `shrink-0 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium whitespace-nowrap`; active `bg-primary text-primary-foreground border-primary`.
  - Stage: `flex-1 px-3 py-4 md:px-8 md:py-8`.
  - **Paper** (`article`): `mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-soft border-l-4 border-l-primary`.
    - Head: `flex items-center gap-3 border-b border-border px-5 py-4`; icon tile `grid h-9 w-9 place-items-center rounded-xl bg-secondary text-accent`; strong `block text-sm font-semibold`; span `block text-xs text-muted-foreground truncate`.
    - Body: `px-5 py-4 md:px-8`. Textarea: `block min-h-[54vh] w-full resize-y bg-transparent text-base leading-8 text-foreground placeholder:text-muted-foreground focus:outline-none` plus ruled lines `bg-[linear-gradient(to_bottom,transparent_31px,hsl(var(--border))_31px)] bg-[length:100%_32px]` (theme variable, no hex). Keep `ref`, `value`, `onChange`, `spellCheck`.
    - Footer: `flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-5 py-3 text-xs text-muted-foreground`; meta `flex gap-4`; clear button `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50`.
  - Chapter nav: `mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-3 pb-24 md:px-8 md:pb-10`; buttons keep `variant="outline" size="sm"`, add `rounded-full`; count `text-sm text-muted-foreground`.

## c. Copy changes
| Old | New |
|---|---|
| Opening your notebook... | Opening your notebook... (keep) |
| Back to subjects (rail and aria-label) | Back to subjects (keep) |
| Chapter index | Chapters |
| saveLabel.local: Saved on this device | Saved on this device (keep) |
| saveLabel.loading: Loading saved notes... | Loading your notes... |
| saveLabel.saving: Saving to your account... | Saving... |
| saveLabel.saved: Saved | Saved |
| saveLabel.error: Saved locally - cloud sync will retry | Saved on this device. We'll sync it soon. |
| Open full screen / Exit full screen (title + aria) | Focus mode / Leave focus mode |
| Full screen / Exit (button text) | Focus / Exit |
| Placeholder: Start writing what you want to remember... | Write what you want to remember from this chapter... |
| {n} words | {n} words (keep) |
| Autosave is on | Saves as you type |
| Clear page / Clearing... | Clear page / Clearing... (keep) |
| Previous chapter / Next chapter | Previous / Next (show full "Previous chapter" / "Next chapter" from `sm:` up using two spans: `<span className="sm:hidden">` and `<span className="hidden sm:inline">`) |
| {i} of {n} | Chapter {i} of {n} |

Only the string values inside the `saveLabel` object literal change; its keys and the way it is indexed stay the same.

## d. Files Haiku may edit
- `src/pages/MyNotesChapters.tsx`
- New files only under `src/components/redesign/MyNotesChapters/` (none required).

Must NOT edit: `src/pages/my-notes/my-notes.css`, `src/lib/batchIn`, `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `DashboardHeader`, `src/index.css`, `tailwind.config.ts`, any hook.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same: `persistNote`, `scheduleSave`, `updateNotes`, the load effect, the unmount flush, fullscreen listeners and `toggleFullscreen`, `clearNotes`, `goToChapter`, `formatTopicSections`, storage keys, refs (`textareaRef`, `notebookRef`) and their elements.
- `saveStatusClass` keeps its branching; only its returned string values change to the theme classes above.
- Only import change allowed: delete the `my-notes.css` import once unused; add/remove decorative lucide icons.
- No hex, green, purple, blue or gold colours; theme tokens and `hsl(var(--...))` only.
