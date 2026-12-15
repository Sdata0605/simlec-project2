# shared: dayStyling (src/components/timetable/dayStyling.ts)

## Decision: KEEP SIGNATURE
`colorForSubject(id?: string | null): string` already returns a className string, and all call sites pass it straight into `cn(...)` next to their own `border` class. No return-shape change is needed, so only the contents of `SUBJECT_COLORS` change. Keep the array name, its export, its length (8, so the hash-to-slot mapping stays stable), and `colorForSubject`, `bucketOf`, `DayBucket`, `BUCKET_LABEL` exactly as they are. Every caller compiles unchanged.

## Importers / callers
- src/components/dashboard/StudyPlanThreeDayStrip.tsx (colorForSubject at lines 87 and 153; also bucketOf, BUCKET_LABEL, DayBucket)
- src/components/timetable/SessionTopicPickerDialog.tsx (line 44)
- src/pages/StudyTimetable.tsx (lines 510 and 942; also bucketOf, BUCKET_LABEL)

## SUBJECT_COLORS -> replacement (same order)
| # | Old | New |
|---|---|---|
| 0 | rose set | `bg-primary/10 text-primary border-primary/30` |
| 1 | amber set | `bg-accent/10 text-accent border-accent/30` |
| 2 | emerald set | `bg-secondary text-secondary-foreground border-border` |
| 3 | sky set | `bg-warning/15 text-foreground border-warning/40` |
| 4 | violet set | `bg-success/10 text-success border-success/30` |
| 5 | fuchsia set | `bg-primary/20 text-foreground border-primary/40` |
| 6 | cyan set | `bg-accent/20 text-foreground border-accent/40` |
| 7 | orange set | `bg-muted text-foreground border-border` |

Fallback when id is empty: `bg-secondary text-secondary-foreground border-border` - keep.
Drop all `dark:` variants; theme tokens already flip in dark mode.

## Copy
BUCKET_LABEL emoji are data markers used as labels; keep. No SimpleLecture copy.

## Rule
Only the class strings inside SUBJECT_COLORS may change. Logic, exports, function signatures and types stay exactly the same. Tokens: see `_lumora-tokens.md`.
