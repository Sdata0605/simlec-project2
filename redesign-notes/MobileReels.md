# MobileReels (src/pages/MobileReels.tsx) — route /reels (mobile only; desktop redirects to /my-rewards)

Tokens: see `_lumora-tokens.md` in this folder. This is a full-screen video feed, so the **video-surface exception** applies to the feed area: `bg-black`, `text-white`, `bg-white/NN`, `border-white/NN`, `from-black/NN` stay allowed there. Everything outside the video (top bar, filter sheet, empty/loading states) moves to Lumora tokens.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `Navigate` to `/my-rewards` (desktop) and `/auth?tab=login` (signed out) | KEEP | Logic. |
| 2 | `mobileReelsLog` console logging | KEEP | Internal debug logs, not analytics. |
| 3 | Root `fixed inset-0 bg-black flex flex-col pb-16` | KEEP | Video surface; stays black. |
| 4 | Top bar: back button, "Reels", Filters button with active count badge | CHANGE | Re-skin to ink/coral; copy tweak. |
| 5 | Filter sheet: title, Course / Subject / Chapter selects (cascading, disabled states), Clear all, Apply | CHANGE | Copy + Lumora form styling (sheet is a light surface). |
| 6 | Active filter chips (course / subject / chapter, tap to remove) | KEEP | Restyle. |
| 7 | Loading "Loading reels…" | KEEP | |
| 8 | Empty state (Film icon, title, text, Clear filters) | CHANGE | Title is wrong when no filters are set; fix copy. |
| 9 | Reel item: `ReelMedia`, top gradient, title / "Reel N", mute toggle | KEEP | Shared `ReelMedia` untouched. |
| 10 | `BottomNav` | KEEP | |

Nothing to REMOVE.

## b. Layout

1. Root: unchanged classes.
2. Top bar: `flex-shrink-0 flex items-center gap-2 px-3 pt-3 pb-2 bg-black/80 backdrop-blur border-b border-white/10`.
   - Back: ghost icon `h-9 w-9 rounded-full text-white hover:bg-white/10`.
   - Title h1 `text-white text-lg font-semibold flex-1` (serif comes from base CSS).
   - Filters trigger: `rounded-full h-9 px-3 gap-1.5 border border-white/20 bg-white/10 text-white hover:bg-white/20`. Count badge `rounded-full h-5 px-1.5 bg-primary text-primary-foreground` (replace `text-white`).
3. Filter sheet (`SheetContent side="bottom"`): `rounded-t-3xl max-h-[80vh] bg-card border-border`. Add a drag handle div at the top `mx-auto mb-2 h-1.5 w-10 rounded-full bg-muted`. SheetTitle `text-xl` with serif `[font-family:var(--font-display)]`. Labels `text-sm font-medium text-foreground mb-1.5`. SelectTrigger `rounded-xl h-11 bg-background`. Footer: Clear BTN-SECONDARY `flex-1`, Apply BTN-PRIMARY `flex-1`.
4. Active chips row: `bg-black/80 px-3 pb-2 gap-2`; each chip `rounded-full bg-white/15 text-white border border-white/20 hover:bg-white/25 gap-1 px-3 py-1`.
5. Feed: unchanged scroll container classes (snap, hidden scrollbar).
   - Loading: `text-white/80`, spinner `text-primary`.
   - Empty: icon inside a round tile `h-14 w-14 rounded-full bg-white/10 flex items-center justify-center mb-4` (Film `text-white/60`); title `text-base font-semibold text-white [font-family:var(--font-display)]`; text `text-sm text-white/60`; button BTN-PRIMARY `size="sm"` (replaces the white outline button).
   - Reel overlay title `text-white text-sm font-medium`; mute button `rounded-full bg-black/30 text-white hover:bg-black/50`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Back aria-label | Back | Go back |
| H1 | Reels | Reels |
| Filters button | Filters | Filter |
| Sheet title | Filter Reels | Filter reels |
| Labels | Course / Subject / Chapter | keep |
| Placeholders | All courses / All subjects / Pick a course first / All chapters / Pick a subject first | All courses / All subjects / Choose a course first / All chapters / Choose a subject first |
| Sheet buttons | Clear all / Apply | Clear all / Show reels |
| Loading | Loading reels… | Loading reels… |
| Empty title | No reels match these filters | `activeFilterCount > 0 ? "No reels match these filters" : "No reels yet"` (copy-only ternary on an existing value) |
| Empty text | Try removing a filter to see more. / Published reels will appear here. | Try removing a filter to see more. / Short lesson clips from your courses will show up here. |
| Empty button | Clear filters | Clear filters |
| Reel fallback | Reel {n} | keep |
| Mute button | (no label) | add `aria-label={muted ? "Unmute" : "Mute"}` |

## d. Files Haiku may edit
- `src/pages/MobileReels.tsx`
- New files only under `src/components/redesign/MobileReels/` (optional, e.g. `ReelsFilterSheet.tsx` receiving all state and setters as props).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/learning/ReelMedia.tsx`, `src/components/mobile/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `useChaptersForSubject`, all hooks, `ALL`, filter state and the cascading resets in each `onValueChange`, `disabled` rules, `activeFilterCount`, all refs (`scrollerRef`, `itemRefs`, `reelRefs`, `touchStartY`), `goTo`, `syncPlayback`, the IntersectionObserver effect, the mute/sync/reset effects, touch handlers, `clearAll`, the ReelMedia `onClick` pause/resume logic and every `ReelMedia` prop, `data-idx`, the `Navigate` redirects, and `export default function MobileReels`.
- Keep the scroll container's snap classes exactly.
