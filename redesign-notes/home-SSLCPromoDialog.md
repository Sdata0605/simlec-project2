# SSLC promo pop-up (src/components/SSLCPromoDialog.tsx)

Homepage-only (rendered by Index.tsx on both desktop and mobile). Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `open` state, session-key `useEffect`, `handleDismiss`, `handleJoin` (route `/course/class-10-sslc-karnataka`) | KEEP | |
| 2 | DialogContent | CHANGE | `max-w-[340px] rounded-2xl border border-border bg-card p-5 shadow-soft` (drop the gradient and `border-0`, `shadow-2xl`). |
| 3 | Header | CHANGE | `text-center space-y-2`. Icon circle → ICON-TILE centred: `mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10`, GraduationCap `h-5 w-5 text-primary`. |
| 4 | DialogTitle "Board Exam Success Starts Here 🚀" | CHANGE | `text-lg font-semibold tracking-tight text-foreground [font-family:var(--font-display)]`. Copy "SSLC board course" (emoji removed). |
| 5 | DialogDescription | CHANGE | `text-sm text-muted-foreground leading-relaxed`. Copy: `<span className="font-semibold text-foreground">Class 10 board prep</span> with lessons, practice and an AI Teacher.` |
| 6 | Feature list | CHANGE | `grid gap-2 py-2`; row `flex items-center gap-2.5 rounded-xl bg-muted/60 px-3 py-2 text-sm text-foreground`; icon `h-4 w-4 shrink-0 text-accent`. |
| 7 | Amber "Note: Expect 70–80% questions from our Model Papers." | CHANGE | Unverified figure. Box `rounded-xl border border-border bg-secondary px-3 py-2 text-xs text-secondary-foreground leading-relaxed`; copy `<span className="font-semibold">Includes:</span> model question papers for board practice.` |
| 8 | Join button | CHANGE | BTN-PRIMARY: `w-full mt-2 h-10 rounded-full font-semibold text-sm shadow-soft`. Copy "See the SSLC course →". Keep onClick. |

## b. Layout
Small white rounded dialog: coral icon tile, serif title, one muted line, three soft rows with teal icons, a quiet note box, one full-width coral pill button.

## c. Copy
Title "SSLC board course"; description "Class 10 board prep with lessons, practice and an AI Teacher."; rows "AI Teacher for your doubts", "All subjects with video lessons" (keep), "Practice tests and past papers"; note "Includes: model question papers for board practice."; button "See the SSLC course →".
Removed: "🚀", "Top your SSLC Exams", "24/7 AI Tutoring", "Expect 70–80% questions from our Model Papers".

## d. Files Haiku may edit
`src/components/SSLCPromoDialog.tsx`; new files under `src/components/redesign/home/` (none required). Do not edit `src/components/ui/dialog.tsx`.

## e. Rule
Change only `className` strings and visible copy. Keep hooks, state, routes, exports and imports the same. No hex, no `amber` classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
