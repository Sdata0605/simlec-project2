# learn-AssignmentViewer spec (Lumora)

File: `src/components/learning/AssignmentViewer.tsx` (1320 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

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
| `bg-green-100` | `bg-success/10` | 722, 800, 838, 936 |
| `bg-green-100/50` | `bg-success/5` | 858 |
| `bg-green-50` | `bg-success/5` | 953 |
| `bg-green-600` | `bg-primary (BTN-PRIMARY, add rounded-full)` | 593, 617, 685, 771, 884 |
| `bg-red-100` | `bg-destructive/10` | 801, 938 |
| `bg-red-100/50` | `bg-destructive/5` | 863 |
| `bg-white/60` | `bg-card/60` | 734, 740, 746, 752, 761 |
| `border-green-300` | `border-success/30` | 904, 953 |
| `border-green-500` | `border-success/60` | 936 |
| `border-red-300` | `border-destructive/30` | 904 |
| `border-red-500` | `border-destructive/60` | 938 |
| `dark:bg-green-900` | REMOVE (theme tokens handle dark mode) | 936 |
| `dark:bg-green-900/30` | REMOVE (theme tokens handle dark mode) | 858 |
| `dark:bg-green-900/50` | REMOVE (theme tokens handle dark mode) | 722, 800, 838 |
| `dark:bg-green-950` | REMOVE (theme tokens handle dark mode) | 953 |
| `dark:bg-red-900` | REMOVE (theme tokens handle dark mode) | 938 |
| `dark:bg-red-900/30` | REMOVE (theme tokens handle dark mode) | 863 |
| `dark:bg-red-900/50` | REMOVE (theme tokens handle dark mode) | 801 |
| `dark:bg-white/5` | REMOVE (theme tokens handle dark mode) | 734, 740, 746, 752, 761 |
| `dark:border-green-800` | REMOVE (theme tokens handle dark mode) | 953 |
| `dark:from-green-950/50` | REMOVE (theme tokens handle dark mode) | 720, 836 |
| `dark:text-green-100` | REMOVE (theme tokens handle dark mode) | 958 |
| `dark:text-green-300` | REMOVE (theme tokens handle dark mode) | 800, 954 |
| `dark:text-green-400` | REMOVE (theme tokens handle dark mode) | 723, 839, 845, 859, 860 |
| `dark:text-red-300` | REMOVE (theme tokens handle dark mode) | 801 |
| `dark:text-red-400` | REMOVE (theme tokens handle dark mode) | 864, 865 |
| `dark:to-emerald-950/50` | REMOVE (theme tokens handle dark mode) | 720, 836 |
| `from-green-50` | `from-success/5` | 720, 836 |
| `hover:bg-green-700` | `hover:bg-primary/90` | 593, 617, 685, 771, 884 |
| `ring-orange-500` | `ring-primary` | 1041 |
| `text-green-600` | `text-success` | 723, 839, 845, 859, 860, 944 |
| `text-green-700` | `text-success` | 800, 954 |
| `text-green-900` | `text-success` | 958 |
| `text-orange-500` | `text-primary` | 659, 1046 |
| `text-red-600` | `text-destructive` | 864, 865 |
| `text-red-700` | `text-destructive` | 801 |
| `text-white` | `text-primary-foreground` | 593, 617, 685, 771, 884 |
| `to-emerald-50` | `to-success/5` | 720, 836 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- Buttons with `bg-green-600 hover:bg-green-700 text-white` (lines 593, 617, 685, 771, 884) are primary actions: use BTN-PRIMARY (`rounded-full bg-primary hover:bg-primary/90 text-primary-foreground`) instead of the success mapping in the table.
- Result summary panels (lines 720, 836): stops become `from-success/5 to-success/5` per the table; inner stat tiles `bg-white/60` become `bg-card/60`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| No Assignments Available | "No assignments available" | 586 |
| Create a practice assignment from the question bank to start practicing. | "Create a practice assignment from the question bank to get started." | 587 |
| Assignments | keep | 612 |
| Solve Assignment | "Solve assignment" | 693, 782 |
| Back to Assignments | "Back to assignments" | 716 |
| Questions | keep | 737 |
| Total Marks | "Total marks" | 743 |
| Minutes | keep | 749 |
| Passing | keep | 755 |
| Instructions: | keep | 762 |
| Loading… | keep | 777 |
| Past Attempts | "Past attempts" | 794 |
| Assignment Complete! | "Assignment complete" | 841 |
| Correct | keep | 861 |
| Incorrect | keep | 866 |
| Unanswered | keep | 871 |
| Back | keep | 881 |
| Try Again | "Try again" | 890 |
| Detailed Results | "Detailed results" | 898 |
| Your Answer: | "Your answer:" | 918, 1119 |
| No answer provided | keep | 924 |
| Correct Answer: | "Correct answer:" | 954 |
| Feedback: | keep | 966 |
| Explanation: | keep | 978 |
| Upload your diagram or drawing | keep | 1136 |
| Upload Image | "Upload image" | 1141, 1206 |
| 💡 Tip: You can upload a diagram or image to support your answer | "Tip: you can upload a diagram or image to support your answer" | 1192 |
| Previous | keep | 1281 |
| Next | keep | 1298 |
| Image Uploaded | "Image uploaded" | 156 |
| Your answer image has been uploaded. | keep | 157 |
| Text Extracted | "Text extracted" | 181 |
| Extraction Failed | "Extraction failed" | 187 |
| Could not extract text from image. | keep | 188 |
| Grading Error | "Grading error" | 292 |
| AI grading failed. Using manual review. | "Automatic grading did not work. Your teacher will review this answer." | 293 |
| Result sync failed | keep | 390 |
| Your assignment was submitted, but couldn | keep | 391 |
| Assignment Submitted | "Assignment submitted" | 408 |
| Submission Failed | "Submission failed" | 414 |
| Please try again. | keep | 415 |
| No Questions Available | "No questions available" | 500 |
| There are no questions in the question bank for this topic yet. | keep | 501 |
| Practice Assignment Created | "Practice assignment created" | 556 |
| Creation Failed | "Creation failed" | 562 |
| Answer | keep | 922, 1241 |
| Question | keep | 1077 |
| Type your answer here... | keep | 1122, 1184, 1264 |
| Your Diagram | "Your diagram" | 1161 |
| Good job! | "Good job" | 339 |
| Keep practicing! | "Keep practicing" | 339 |
| Creating... | keep | 600, 624 |
| Create Practice Assignment | "Create practice assignment" | 600 |
| New Practice | "New practice" | 624 |
| Graded | keep | 817 |
| Submitted | keep | 817 |
| Flagged | keep | 1068 |
| Flag | keep | 1068 |
| Add Supporting Image/Diagram | "Add supporting image/diagram" | 1206 |
| Extracted with ${result.confidence} confidence. | keep | 182 |
| Incorrect. The correct answer is: ${resolvedCorrectAnswer} | keep | 269 |
| Practice Assignment - ${today} | keep | 533 |

Any other visible literal not listed above: keep.

## SKIP
None.
