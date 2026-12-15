# learn-PreviousYearPapers spec (Lumora)

File: `src/components/learning/PreviousYearPapers.tsx` (1719 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

## Hard rules for the implementer (Haiku)
- Change ONLY `className` string values (including class strings inside `cn()`, ternaries and plain data objects that hold only class names) and visible copy text.
- Do NOT change logic, props, prop types, interfaces, types, hooks, state, effects, handlers, exports, imports, keys, ids, `value`s, routes, API calls, conditions or JSX structure.
- Do not add or remove elements. Do not touch inline `style={{...}}` objects or `<style>` blocks.
- Theme classes only. No purple, violet, indigo, blue, sky, cyan, teal, green, emerald, lime, amber, yellow, orange, gold, red, rose, pink, gray, slate, white, black classes and no hex. Allowed status tokens: `success`, `warning`, `destructive` (see STATUS-* tokens).
- Remove every `dark:` colour variant (theme tokens already switch in dark mode).
- Keep all real backend data rendering untouched. Do not invent numbers, ratings, prices, counts or claims in copy.
- Anything listed under SKIP stays exactly as it is.

## Layout (className-only)
- Outer card / panel containers: CARD (`rounded-2xl border border-border bg-card shadow-soft`), padding `p-5 md:p-6` where the container already has padding.
- Inner tiles / option rows / list items: `rounded-2xl border border-border`; selected state `border-primary bg-primary/5`; hover `hover:bg-muted/60`.
- Buttons: add `rounded-full` (BTN-PRIMARY / BTN-SECONDARY / BTN-ACCENT). Badges and pills: CHIP or CHIP-ACTIVE; status badges use STATUS-OK / STATUS-WARN / STATUS-BAD.
- Section headings: H2 / H3; helper text: BODY; small labels above headings: EYEBROW.
- Icon holders (round/square coloured boxes around an icon): ICON-TILE (or ICON-TILE-ACCENT for secondary items).
- Empty states: EMPTY pattern (only re-class existing elements).
- Progress bars: track `bg-muted`, fill `bg-primary`.
- Replace `shadow-lg`/`shadow-xl`/`shadow-2xl` on cards with `shadow-soft` (hover: `hover:shadow-hover`). `rounded-lg`/`rounded-xl` on cards and panels become `rounded-2xl`; keep them on small inputs.

## Colour classes and replacements
Replace each class wherever it appears (all listed lines). Variant prefixes (`hover:`, `md:`, `group-hover:`, `data-[...]:`) are kept.

| Current class | Replacement | Lines |
|---|---|---|
| `bg-amber-100` | `bg-primary/10` | 971, 1172 |
| `bg-amber-500` | `bg-primary` (pair with text-primary-foreground) | 970 |
| `bg-amber-600` | `bg-primary` (pair with text-primary-foreground) | 1212 |
| `bg-green-500` | `bg-success` (pair with text-success-foreground) | 1021, 1108, 1191 |
| `bg-slate-100/80` | `bg-muted/80` | 913 |
| `bg-yellow-100` | `bg-warning/10` | 1466 |
| `border-amber-300` | `border-primary/30` | 1201, 1204, 1207 |
| `border-orange-500` | `border-primary/60` | 1661, 1679 |
| `border-slate-200/60` | `border-border/60` | 913 |
| `border-yellow-300` | `border-warning/30` | 1466 |
| `dark:bg-amber-900/50` | REMOVE (theme tokens handle dark mode) | 971, 1172 |
| `dark:bg-slate-800/50` | REMOVE (theme tokens handle dark mode) | 913 |
| `dark:border-amber-700` | REMOVE (theme tokens handle dark mode) | 1201, 1204, 1207 |
| `dark:border-slate-700/50` | REMOVE (theme tokens handle dark mode) | 913 |
| `dark:data-[state=active]:bg-slate-800` | REMOVE (theme tokens handle dark mode) | 918, 939, 960 |
| `dark:data-[state=active]:text-amber-400` | REMOVE (theme tokens handle dark mode) | 961 |
| `dark:from-amber-950/40` | REMOVE (theme tokens handle dark mode) | 1168 |
| `dark:hover:text-amber-400` | REMOVE (theme tokens handle dark mode) | 962 |
| `dark:text-amber-300` | REMOVE (theme tokens handle dark mode) | 1201, 1204, 1207 |
| `dark:text-amber-400` | REMOVE (theme tokens handle dark mode) | 971, 1173 |
| `dark:to-amber-900/20` | REMOVE (theme tokens handle dark mode) | 1168 |
| `data-[state=active]:bg-white` | `data-[state=active]:bg-card` | 918, 939, 960 |
| `data-[state=active]:text-amber-600` | `data-[state=active]:text-primary` | 961 |
| `fill-yellow-500` | `fill-warning` | 1447, 1467, 1667, 1683 |
| `from-amber-100/50` | `from-primary/50` | 1168 |
| `hover:bg-amber-700` | `hover:bg-primary/90` | 1212 |
| `hover:bg-green-500` | `hover:bg-success` (pair with text-success-foreground) | 1021, 1108, 1191 |
| `hover:text-amber-600` | `hover:text-primary` | 962 |
| `text-amber-600` | `text-primary` | 971, 1173 |
| `text-amber-700` | `text-primary` | 1201, 1204, 1207 |
| `text-white` | `text-primary-foreground` | 928, 949, 970, 1021, 1108, 1129, 1191, 1212 |
| `text-yellow-500` | `text-foreground` | 1447, 1467, 1667, 1683 |
| `text-yellow-800` | `text-foreground` | 1466 |
| `to-amber-50/30` | `to-primary/30` | 1168 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- Tab triggers: `data-[state=active]:bg-white data-[state=active]:shadow-md` become `data-[state=active]:bg-card data-[state=active]:shadow-soft`; remove the `dark:` variant.
- Exam tab count pill (line 970) and exam start button (line 1212): amber becomes primary per the table, so all three tabs share the coral active style.
- Completed badges `bg-green-500 hover:bg-green-500 text-white` become STATUS-OK (`bg-success/10 text-success border-success/30 hover:bg-success/10`).
- Line 1129 `bg-primary hover:bg-primary text-white`: becomes `rounded-full bg-primary hover:bg-primary/90 text-primary-foreground`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| No Practice Tests Available | "No practice tests available" | 900 |
| No practice tests or previous year questions are available for this subject yet. | keep | 901 |
| Written | keep | 1037 |
| Re-attempt | keep | 1050, 1134, 1217 |
| Start to Solve | "Start solving" | 1055 |
| No previous year papers available | keep | 1069 |
| Start Test | "Start test" | 1139, 1222, 1387 |
| No proficiency tests available | keep | 1152 |
| No exam tests available | keep | 1235 |
| No questions available for this paper yet. | keep | 1297 |
| Back to Papers | "Back to papers" | 1300 |
| Number of Questions | "Number of questions" | 1307 |
| Time Limit | "Time limit" | 1358 |
| Submit Test | "Submit test" | 1419 |
| Important | keep | 1467, 1684 |
| Write your answer below or upload an image of your handwritten solution | keep | 1490 |
| OR | keep | 1505 |
| Uploading... | keep | 1513 |
| Remove & Upload New | "Remove & upload new" | 1532 |
| Click to upload image | keep | 1539 |
| JPG, PNG up to 10MB | keep | 1540 |
| Enter your numeric answer: | keep | 1559 |
| Write your answer: | keep | 1573 |
| Previous | keep | 1617 |
| Processing Images... | "Processing images..." | 1624 |
| Next | keep | 1632 |
| Question Palette | "Question palette" | 1644 |
| Answered | keep | 1676 |
| Flagged | keep | 1680 |
| Not Answered | "Not answered" | 1688 |
| No important questions marked in this paper. | keep | 1701 |
| View all questions | keep | 1706 |
| 15 min | keep | 84 |
| 30 min | keep | 85 |
| 45 min | keep | 86 |
| 60 min | keep | 87 |
| 2 hours | keep | 88 |
| 3 hours | keep | 89 |
| Unlimited | keep | 90 |
| No questions found | keep | 296 |
| This test has no questions yet. | keep | 297 |
| Error | keep | 339 |
| Failed to load test questions. Please try again. | keep | 340 |
| Image uploaded | keep | 376 |
| Your answer image has been saved | keep | 376 |
| Processing images... | keep | 417 |
| Type your answer here... | keep | 1494, 1577 |
| Your answer | keep | 1519 |

Any other visible literal not listed above: keep.

## SKIP
None.
