# MyRewards (src/pages/MyRewards.tsx) — route /my-rewards

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Loading state (skeleton title + 4 tiles) | KEEP | Add `bg-background`, tiles `rounded-2xl`. |
| 2 | `SEOHead` | KEEP | |
| 3 | `DashboardHeader` (desktop) | KEEP | |
| 4 | Header band: back button, "My Rewards", subtitle | CHANGE | Amber/yellow/orange gradient -> HERO; white text -> foreground. |
| 5 | Summary tiles (5 badge types: emoji, count, label) | KEEP | Restyle; labels changed in `badgeConfig.label`. |
| 6 | "Total Badges Earned: N" | CHANGE | |
| 7 | Certificates section heading "🎓 Certificates" + `CourseCertificate` list | CHANGE | Heading only; `CourseCertificate` is shared and stays as is (it has hard-coded colours, out of page scope). |
| 8 | Empty state "No badges yet" + "Start Learning" -> `/my-courses` | CHANGE | |
| 9 | "All Badges" list (emoji circle, title, description, date) | KEEP | Restyle; emoji circle loses colour gradients. |
| 10 | `BottomNav` (mobile) / `Footer` (desktop) | KEEP | |

Nothing to REMOVE.

## b. Layout

`min-h-screen flex flex-col bg-background`.
1. `DashboardHeader` on desktop.
2. Hero `bg-gradient-hero border-b border-border px-4 pt-8 pb-14 md:pt-10 md:pb-16` (mobile also `rounded-b-3xl md:rounded-none`). Inner `max-w-4xl mx-auto`: back `Button variant="ghost" size="icon" className="rounded-full text-foreground hover:bg-card"`, then EYEBROW "Achievements", H1, BODY subtitle (`ml-11` kept on the subtitle/eyebrow so text lines up with the title).
3. `main` `flex-1 px-4 -mt-8 pb-24 md:pb-12`, inner `max-w-4xl mx-auto space-y-8`.
   - Summary grid `grid grid-cols-3 md:grid-cols-5 gap-3`: each tile CARD `p-4 text-center`; emoji `text-2xl md:text-3xl`; count `text-2xl md:text-3xl font-semibold SERIF text-foreground`; label `text-[11px] md:text-xs text-muted-foreground mt-1`.
   - Total line: centered CHIP (`mx-auto w-fit`) with the count in `font-semibold text-foreground`.
   - Certificates: H2 `text-xl` with a GraduationCap icon in `text-accent` instead of the emoji; list `space-y-4`.
   - Badges: H2 `text-xl`; grid `grid gap-3 md:grid-cols-2`; each CARD `p-4 flex items-center gap-4`; emoji circle `h-12 w-12 rounded-full bg-secondary border border-border flex items-center justify-center text-xl` (same for every type: drop the `bg-gradient-to-br ${cfg.color}` usage); title `text-sm font-semibold truncate`; description BODY `text-xs truncate`; date `text-[11px] text-muted-foreground mt-0.5`.
   - Empty: EMPTY with Trophy in ICON-TILE, BTN-PRIMARY.
4. `BottomNav` / `Footer`.

`badgeConfig`: keep keys, `emoji`, `icon`; replace `color` values with theme-only strings or delete the `color`/`text` fields if no longer read (they are only used for the emoji circle). This is a presentation-only constant, so editing it is allowed.

## c. Copy

| Where | Old | New |
|---|---|---|
| H1 | My Rewards | My rewards |
| Eyebrow | (new) | Achievements |
| Subtitle | Track your learning achievements | Every badge here is something you've learned. |
| Labels | Bronze (Topic) / Silver (Chapter) / Gold / Master / Course Complete | Bronze · topic / Silver · chapter / Gold / Master / Course complete |
| Total | Total Badges Earned: N | N badges earned (keep `{summary.total}`) |
| Certificates heading | 🎓 Certificates | Certificates |
| Badges heading | All Badges | All badges |
| Empty title | No badges yet | No badges yet |
| Empty text | Watch full lecture videos ... Course Complete! | Finish a lecture video to earn your first Bronze badge. Complete a whole chapter for Silver, then keep going for Gold, Master and Course complete. |
| Empty button | Start Learning | Start learning |

## d. Files Haiku may edit
- `src/pages/MyRewards.tsx`
- New files only under `src/components/redesign/MyRewards/` (optional, e.g. `BadgeTile.tsx`).
- Do NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/rewards/**`, `src/components/dashboard/**`, `src/components/mobile/**`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `useBadgeSummary`, `useCertificateDetails`, `useIsMobile`, the loading early return, the certificates condition and all `CourseCertificate` props, the `badges` map and `cfg` lookup, `navigate(-1)`, `navigate('/my-courses')`, and the default export. (`useStudentBadges` is imported but unused; leave the import.)
