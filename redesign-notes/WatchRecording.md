# WatchRecording (src/pages/WatchRecording.tsx) — route /watch/:recordingId

Tokens: see `_lumora-tokens.md` in this folder. Focused viewing page: no DashboardHeader / Footer (keep it that way).

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Loading skeletons | KEEP | Skeleton video `rounded-2xl`. |
| 2 | Not-found card + "Go Back" | CHANGE | |
| 3 | `Helmet` robots noindex | KEEP | |
| 4 | Sticky top bar: back icon button, subject title, course name, quality badges | KEEP | Restyle. |
| 5 | `AdaptiveVideoPlayer` (when status ready/uploaded) | KEEP | Shared, do not edit. Wrap in a rounded frame. |
| 6 | "Recording Processing" placeholder | CHANGE | |
| 7 | Details card: Subject, Instructor, Recorded On, Duration tiles | CHANGE | Labels; "Recorded On" tile loses green. |
| 8 | `BottomNav` | KEEP | |

Nothing to REMOVE.

## b. Layout

`min-h-screen pb-20 md:pb-0 bg-background`.
1. Top bar `sticky top-0 z-10 border-b border-border bg-card/80 backdrop-blur`, inner `container mx-auto px-4 py-3 flex items-center gap-4`.
   - Back: `Button variant="ghost" size="icon" className="rounded-full"`.
   - Title h1 `text-lg md:text-xl font-semibold truncate`; course BODY `truncate`.
   - Quality badges: CHIP `uppercase text-[11px]` (hidden on mobile as now).
2. Main `container mx-auto px-4 py-6 md:py-8`, inner `max-w-5xl mx-auto space-y-6`.
   - Player frame: `<div className="overflow-hidden rounded-2xl border border-border bg-black shadow-soft">` around `AdaptiveVideoPlayer` (video-surface exception in `_lumora-tokens.md`: letterboxing stays black in light and dark mode).
   - Processing placeholder: CARD `aspect-video flex items-center justify-center bg-gradient-card`; ICON-TILE with Clock centered, H3, BODY.
   - Details: CARD `p-5 md:p-6`, `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`. Each tile `flex items-center gap-3 rounded-xl bg-muted/40 p-3`; ICON-TILE (`h-10 w-10`); for Recorded On use ICON-TILE-ACCENT (replaces green). Label `text-xs text-muted-foreground`, value `text-sm font-medium text-foreground`.
3. `BottomNav`.

Not found: `PAGE flex items-center justify-center p-4`, EMPTY `max-w-md` with ICON-TILE (BookOpen), H3, BODY, BTN-PRIMARY with ArrowLeft.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found title | Recording not found | We couldn't find this recording |
| Not found text | (new) | It may have been moved or removed. |
| Not found button | Go Back | Go back |
| Fallback title | Class Recording | Class recording |
| Processing title | Recording Processing | Almost ready |
| Processing text | This recording is still being processed. Please check back later. | This recording is still being prepared. Check back in a little while. |
| Detail labels | Subject / Instructor / Recorded On / Duration | Subject / Teacher / Recorded on / Length |

## d. Files Haiku may edit
- `src/pages/WatchRecording.tsx`
- New files only under `src/components/redesign/WatchRecording/` (optional, e.g. `DetailTile.tsx`).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/learning/AdaptiveVideoPlayer.tsx`, `src/components/mobile/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `handleGoBack` (three strategies, fallback `/recordings`), the `useQuery` select string exactly, `formatDuration`, the `['ready','uploaded']` status check, all props to `AdaptiveVideoPlayer` (`recordingId`, `title`, `recordingData`), conditional tiles (`teacherName`, `scheduledAt`, `duration_seconds`), and `export default function WatchRecording`.
- The fallback string 'Class Recording' lives in a variable used as the player title; changing it to 'Class recording' is a copy change only.
