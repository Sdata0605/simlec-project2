# rest: CourseSubjectCard (src/components/dashboard/CourseSubjectCard.tsx)

## Used by
- src/components/dashboard/CourseTabContent.tsx (student dashboard course tab). Safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| Card root | its `Card` className | add `rounded-2xl border-border bg-card shadow-soft transition-shadow hover:shadow-hover` |
| 112 highlight box | `mb-3 p-2.5 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800` | `mb-3 p-2.5 rounded-2xl bg-primary/5 border border-primary/20` |
| 114 Sparkles | `text-amber-600` | `text-primary` |
| 115 highlight text | `text-amber-700 dark:text-amber-400` | `text-foreground` |
| 118 Predicted badge | `bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 border-0` | `rounded-full bg-primary/10 text-primary border-0` |
| 119 Important badge | `bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 border-0` | `rounded-full bg-accent/10 text-accent border-0` |
| 120 PYQ badge | `bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 border-0` | `rounded-full bg-secondary text-secondary-foreground border-0` |
| ~128 Study button | `flex-1` | `flex-1 rounded-full border-border` |
| ~137 Ask AI Teacher | `flex-1 bg-gradient-to-r from-primary to-primary/80` | `flex-1 rounded-full` (default primary) |
| 146 Important Questions | `w-full mt-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0 animate-pulse` | `w-full mt-2 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 border-0` |

## Copy
| Old | New |
|---|---|
| `Up to 80% questions from Model Papers!` | `Practise with model papers and past questions` (unverified 80% claim removed) |
| `⭐ Important & Predicted Questions` | `Important & predicted questions` (decorative emoji removed; Sparkles icon stays) |

Progress counts (`Tests: {solved}/{total}` etc.) are real data: keep.

## Rule (for Haiku)
Change ONLY className strings and the copy listed above. Keep logic, props, types, handlers (handleViewSubject, handleAskAI, handleImportantQuestions), hooks, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
