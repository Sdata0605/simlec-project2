# shared: AutoChapterTestBanner (src/components/tests/AutoChapterTestBanner.tsx)

## Importers
- src/pages/MyTests.tsx
- src/pages/StudyTimetable.tsx

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 18 Card | `p-4 border-amber-400/40 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30` | `p-4 rounded-2xl border border-primary/25 bg-gradient-hero shadow-soft` |
| 21 icon circle | `shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow` | `shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary` |
| 25 title p | `font-semibold text-sm md:text-base` | add `text-foreground` |
| 26 span | `text-primary` | keep |
| 34 Button | `shrink-0` | `shrink-0 rounded-full` (BTN-PRIMARY) |

## Copy
No SimpleLecture or old contact details. Keep all copy.

## Rule
Only className strings and visible copy may change. Logic, hooks, props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
