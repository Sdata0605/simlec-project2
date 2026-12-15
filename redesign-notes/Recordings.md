# Recordings (src/pages/Recordings.tsx) — route /recordings

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `Helmet` robots noindex | KEEP | |
| 2 | `DashboardHeader` | KEEP | |
| 3 | Page header: Video icon tile, "My Recordings", subtitle, "N recordings available" | CHANGE | Becomes hero band. |
| 4 | Filter card: search input | CHANGE | Placeholder. |
| 5 | Course / Subject / Chapter (conditional) / Topic (conditional) selects | CHANGE | Placeholders/"All" item text. |
| 6 | Date row: "Date:" label, All Time/Today/Week/Month presets, From / To popover calendars, "Clear Filters" | CHANGE | Presets become pills. |
| 7 | Group by select (No Grouping / Subject / Course / Date) | KEEP | Restyle. |
| 8 | Loading skeleton grid (8) | KEEP | `rounded-2xl`. |
| 9 | Empty state (filtered vs not) + Clear Filters | CHANGE | |
| 10 | Group heading (icon, name, count badge) | KEEP | |
| 11 | `RecordingCard`: thumbnail with Video icon, duration badge (`bg-black/70 text-white`), hover play overlay (`bg-black/20`), progress bar (green when complete), title, subject, course, teacher, date, quality badges, watch status ("Completed" `bg-green-500` / "N% watched") | KEEP | Restyle; remove black/white/green. |
| 12 | `Footer`, `BottomNav` | KEEP | |

Nothing to REMOVE.

## b. Layout

`min-h-screen flex flex-col bg-background pb-20 md:pb-0`.
1. `DashboardHeader`.
2. Hero `bg-gradient-hero border-b border-border` (move it outside `main`'s container so it spans full width; `main` keeps `flex-1`). Inner `container mx-auto px-4 py-8 md:py-10 flex items-center gap-4`: ICON-TILE (`h-12 w-12`, Video); EYEBROW "Class recordings", H1, BODY subtitle; count shown as CHIP under the subtitle (`mt-3`).
3. `main` `flex-1 container mx-auto px-4 py-6 md:py-8 space-y-6`.
   - Filter panel: CARD `p-4 md:p-5 space-y-4`.
     - Row 1 `flex flex-col sm:flex-row flex-wrap gap-3`: search (Input `pl-10 rounded-full bg-background h-10`), selects with `SelectTrigger className="w-full sm:w-[180px] rounded-full bg-background h-10"`.
     - Row 2 dates: label BODY; presets as a segmented pill group `inline-flex rounded-full border border-border bg-background p-1`: each preset button `rounded-full h-8 px-3`, active `variant="default"`, inactive `variant="ghost"` (keep the same `datePreset === preset && !dateFrom` condition, only swap `'outline'` for `'ghost'`). From/To: BTN-SECONDARY `size="sm"`; active state `bg-primary/10 text-primary border-primary/30` (keep `cn(dateFrom && ...)`). Clear: ghost `rounded-full text-primary`.
     - Row 3 group by: `pt-4 border-t border-border`, SelectTrigger `rounded-full w-full sm:w-[150px]`.
   - Results: group heading `flex items-center gap-2 mb-4`, icon `text-primary`, h2 `text-xl font-semibold`, count CHIP.
   - Grid `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5`.
   - Empty: EMPTY (Video icon), BTN-SECONDARY clear button when filtered.
4. `Footer`, `BottomNav`.

`RecordingCard`: CARD-HOVER `overflow-hidden cursor-pointer group hover:border-primary/40`.
- Thumbnail `relative aspect-video bg-gradient-card flex items-center justify-center`; icon `text-primary/40`.
- Duration badge `absolute bottom-2 right-2 rounded-full bg-foreground/80 text-background text-[11px]`.
- Play overlay: `bg-foreground/0 group-hover:bg-foreground/15`; play circle `bg-primary text-primary-foreground shadow-soft`.
- Progress track `bg-foreground/20`; fill `isCompleted ? "bg-accent" : "bg-primary"`.
- Body `p-4`; title H3 `line-clamp-2 group-hover:text-primary`; subject/course BODY; meta `text-xs text-muted-foreground`.
- Quality badges CHIP `text-[11px] px-2 py-0.5`.
- Completed badge `rounded-full bg-accent text-accent-foreground`; watched text `text-xs text-muted-foreground`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Eyebrow | (new) | Class recordings |
| H1 | My Recordings | My recordings |
| Subtitle | Watch recorded class sessions at your convenience | Missed a class or want a recap? Watch it here any time. |
| Count | N recording(s) available | keep |
| Search placeholder | Search recordings by subject, course, or instructor... | Search by subject, course or teacher |
| Select "all" items + placeholders | All Courses / All Subjects / All Chapters / All Topics | All courses / All subjects / All chapters / All topics |
| Date label | Date: | Date |
| Presets | All Time / Today / Week / Month | All time / Today / This week / This month (replace the computed `preset.charAt(0)...` label with a small label map; values unchanged) |
| From / To | From / To | keep |
| Clear | Clear Filters | Clear filters |
| Group label | Group by: | Group by |
| Group options | No Grouping / Subject / Course / Date | None / Subject / Course / Date |
| Group fallbacks (in `groupedRecordings` memo) | All Recordings / No Subject / No Course / Unknown Date / Other | leave unchanged (inside logic) |
| Empty title | No recordings found | No recordings yet |
| Empty text (filtered) | Try adjusting your filters to find more recordings. | Nothing matches these filters. Try widening them. |
| Empty text (none) | Recorded class sessions will appear here once they are processed. | Your class recordings will show up here soon after each class. |
| Card fallback title | Untitled Recording | Untitled recording |
| Completed | Completed | Watched |
| Watched | N% watched | keep |

## d. Files Haiku may edit
- `src/pages/Recordings.tsx`
- New files only under `src/components/redesign/Recordings/` (optional; if `RecordingCard` is moved there, it must keep `useVideoWatchProgress(recording.id)` and the same props).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/learning/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep all filter state, the date-range `useMemo`, all `useRecording*` hooks and `useUserRecordings` args, `groupedRecordings`, `clearFilters`, `hasActiveFilters`, the cascade resets in subject/chapter `onValueChange`, the `isCompleted >= 90` rule, `formatDuration`, `navigate('/watch/' + id)`, and the default export.
- SelectItem `value`s must not change.
