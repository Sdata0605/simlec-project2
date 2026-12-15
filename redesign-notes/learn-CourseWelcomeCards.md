# learn-CourseWelcomeCards spec (Lumora)

File: `src/components/learning/CourseWelcomeCards.tsx` (92 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

## Hard rules for the implementer (Haiku)
- Change ONLY `className` string values (including class strings inside `cn()`, ternaries and plain data objects that hold only class names) and visible copy text.
- Do NOT change logic, props, prop types, interfaces, types, hooks, state, effects, handlers, exports, imports, keys, ids, `value`s, routes, API calls, conditions or JSX structure.
- Do not add or remove elements. Do not touch inline `style={{...}}` objects or `<style>` blocks.
- Theme classes only. No purple, violet, indigo, blue, sky, cyan, teal, green, emerald, lime, amber, yellow, orange, gold, red, rose, pink, gray, slate, white, black classes and no hex. Allowed status tokens: `success`, `warning`, `destructive` (see STATUS-* tokens).
- Remove every `dark:` colour variant (theme tokens already switch in dark mode).
- Keep all real backend data rendering untouched. Do not invent numbers, ratings, prices, counts or claims in copy.
- Anything listed under SKIP stays exactly as it is.

## Scope
The page spec (Learning.md) replaces this component with `LearningWelcome.tsx`. This spec covers restyling the original file in place if it is still rendered anywhere.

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
| `border-amber-500/50` | `border-primary/50` | 15 |
| `border-green-500/50` | `border-accent/50` | 9 |
| `border-orange-500/50` | `border-primary/50` | 10 |
| `border-pink-500/50` | `border-primary/50` | 11 |
| `border-red-500/50` | `border-primary/50` | 12 |
| `border-teal-500/50` | `border-accent/50` | 14 |
| `border-yellow-500/50` | `border-primary/50` | 6 |
| `from-amber-500/20` | `from-primary/20` | 15 |
| `from-green-500/20` | `from-accent/20` | 9 |
| `from-orange-500/20` | `from-primary/20` | 10 |
| `from-pink-500/20` | `from-primary/20` | 11 |
| `from-red-500/20` | `from-primary/20` | 12 |
| `from-teal-500/20` | `from-accent/20` | 14 |
| `from-yellow-500/20` | `from-primary/20` | 6 |
| `text-amber-500` | `text-primary` | 15 |
| `text-green-500` | `text-accent` | 9 |
| `text-orange-500` | `text-primary` | 10 |
| `text-pink-500` | `text-primary` | 11 |
| `text-red-500` | `text-primary` | 12 |
| `text-teal-500` | `text-accent` | 14 |
| `text-yellow-500` | `text-primary` | 6 |
| `to-cyan-500/20` | `to-accent/20` | 7, 14 |
| `to-emerald-500/20` | `to-accent/20` | 9 |
| `to-orange-500/20` | `to-primary/20` | 6, 12 |
| `to-pink-500/20` | `to-primary/20` | 8 |
| `to-red-500/20` | `to-primary/20` | 10 |
| `to-rose-500/20` | `to-primary/20` | 11 |
| `to-yellow-500/20` | `to-primary/20` | 15 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Colour notes
- The `instructions` array holds only class strings in `gradient`, `borderColor`, `iconColor`; change those string values only. Keep `bg-gradient-to-br ${item.gradient}` as is (stops become theme colours).
- Card: keep the template literal; change `border-2` to `border` and add `rounded-2xl shadow-soft` in the static part of the class string. Icon holder `rounded-xl bg-background/80` becomes `rounded-xl bg-card`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Here's what you can do here | "What you can do in this course" | 38 |
| Star important questions and find them easily in your tests! | "Star important questions to find them quickly in your tests." | 6 |
| Previous year papers are waiting - practice like the real exam! | "Practise with previous year papers in exam conditions." | 7 |
| Got stuck? Ask our AI Assistant - it never sleeps! | "Stuck on something? Ask the AI assistant." | 8 |
| Listen to podcasts while chilling - learn on the go! | "Listen to podcasts on the go." | 9 |
| Track your progress with MCQs after every topic! | "Check your understanding with MCQs after each topic." | 10 |
| Notes are your best friends - read them anytime, anywhere! | "Read your notes any time." | 11 |
| Watch video lectures at your own pace - pause, rewind, repeat! | "Watch video lectures at your own pace: pause, rewind, repeat." | 12 |
| Complete assignments to unlock your potential! | "Complete assignments to practise what you learned." | 13 |
| DPT tests help you master the trickiest questions! | "Use DPT tests to work through tricky questions." | 14 |
| Select a chapter from the sidebar to begin your journey! | "Pick a chapter from the sidebar to begin." | 15 |

Any other visible literal not listed above: keep.

## SKIP
None.
