# rest: AITeacherSettingsPanel (src/components/aiteacher/AITeacherSettingsPanel.tsx)

## Used by
- src/pages/AITeacherSettings.tsx
- src/components/learning/askAssistant/AskAIAssistant.tsx (student Ask-AI sheet, not a player file). Both get the same look; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 57 status `active.cls` | `border-emerald-300 bg-emerald-50 text-emerald-800` | `border-success/30 bg-success/10 text-success` |
| 58 `rate_limited.cls` | `border-amber-300 bg-amber-50 text-amber-900` | `border-warning/40 bg-warning/15 text-foreground` |
| 59 `invalid.cls` | `border-red-300 bg-red-50 text-red-800` | `border-destructive/30 bg-destructive/10 text-destructive` |
| 82 Section icon | `text-emerald-700` | `text-accent` |
| Section wrapper (~80) | its `rounded-* border ... shadow-sm` | `rounded-2xl border border-border bg-card shadow-soft` (keep padding) |
| 242 inactive notice | `rounded-2xl border border-amber-300 bg-amber-50/70 p-4 shadow-sm sm:p-5 dark:bg-amber-950/30` | `rounded-2xl border border-warning/40 bg-warning/15 p-4 shadow-soft sm:p-5` |
| 243 | `text-amber-950 dark:text-amber-100` | `text-foreground` |
| 250 import prompt | `rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-950` | `rounded-2xl border border-warning/40 bg-warning/15 p-3.5 text-sm text-foreground` |
| 253, 362, 405 accent buttons | `bg-emerald-700 text-white hover:bg-emerald-800` | `rounded-full bg-accent text-accent-foreground hover:bg-accent/90` (keep h-8, gap-1) |
| 270 Get key link | `text-emerald-700 hover:underline` | `text-accent hover:underline` |
| 277 notice ok branch | `border-emerald-300 bg-emerald-50 text-emerald-800` | `border-success/30 bg-success/10 text-success` (error branch already themed) |
| 301, 320 "In use" pill | `rounded bg-emerald-700 ... text-white` | `rounded-full bg-accent ... text-accent-foreground` |
| 422, 434 option tiles | `hover:bg-accent`; selected `border-emerald-600 bg-emerald-50` | `hover:bg-muted` (teal hover would hide the text); selected `border-primary bg-primary/10` |
| 461 Unsaved changes | `text-amber-700` | `text-primary` |
| 462 Save settings | `bg-emerald-700 px-6 font-bold text-white shadow-md hover:bg-emerald-800` | `rounded-full bg-primary px-6 font-bold text-primary-foreground shadow-soft hover:bg-primary/90` |
| outline buttons (Retry, No, Test, Replace key, Reset to defaults) | variant outline | add `rounded-full border-border` to className |

## Copy
| Old | New |
|---|---|
| `Enroll in a course to use your personal AI teacher with your own free Google Gemini keys.` | `Enroll in a course to use your personal AI teacher with your own Google Gemini keys.` |

All other copy (status labels, errors, hints, 10-key limit) stays: it reflects real behaviour.

## Rule (for Haiku)
Change ONLY className strings (including class strings inside cn() arguments, ternaries and the STATUS map `cls` fields) and the visible copy listed above. Keep logic, props, types, hooks, state, handlers, exports, imports, the STATUS map keys and labels, and JSX structure exactly the same. Do not add or remove elements. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
