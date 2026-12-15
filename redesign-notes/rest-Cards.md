# rest: Cards (src/components/aiteacher/Cards.tsx)

## Used by
- src/components/aiteacher/VoiceMode.tsx, useLiveTeacher.ts (types only)
- src/components/learning/askAssistant/LessonCards.tsx (Ask-AI lesson board, not a player file). Same look everywhere; safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 15 Frame base | `min-w-0 rounded-2xl border p-3.5 shadow-sm` | `min-w-0 rounded-2xl border border-border p-3.5 shadow-soft` |
| 16 tone emerald | `bg-gradient-to-br from-emerald-50 to-white` | `bg-card` |
| 17 tone sky | `bg-gradient-to-br from-sky-50 to-white` | `bg-accent/5` |
| 18 tone amber | `bg-gradient-to-br from-amber-50 to-white` | `bg-primary/5` |
| 21 Frame title | `text-emerald-900` | `text-foreground` |
| 23 caption | `bg-white/70` | `bg-muted/60` |
| 42 scene arrow | `text-sky-400` | `text-accent` |
| 53 timeline line | `border-amber-300` | `border-primary/30` |
| 56 timeline dot | `border-2 border-amber-300 bg-white` | `border-2 border-primary/30 bg-card` |
| 57 timeline title | `text-amber-900` | `text-foreground` |
| 72, 96, 118 item boxes | `rounded-xl border bg-white` | `rounded-xl border border-border bg-card` |
| 73 step number | `bg-emerald-600 ... text-white` | `bg-primary ... text-primary-foreground` |
| 80 step arrow | `text-emerald-500` | `text-primary/60` |
| 97 compare group label | `text-emerald-700` | `text-accent` |
| 140 UnderstandCard | `rounded-2xl border bg-gradient-to-br from-violet-50 to-white p-3.5 shadow-sm` | `rounded-2xl border border-border bg-card p-3.5 shadow-soft` |
| 141 question | `text-violet-900` | `text-foreground` |
| 150 option button | `rounded-xl border bg-white` | `rounded-xl border border-border bg-card` |
| 151 | `hover:border-violet-400 hover:bg-violet-50` | `hover:border-primary/50 hover:bg-primary/5` |
| 152 | `border-violet-500 bg-violet-100` | `border-primary bg-primary/10` |
| 169 BigQuestionCard | `rounded-2xl border bg-gradient-to-br from-rose-50 to-white p-3.5 shadow-sm` | `rounded-2xl border border-border bg-primary/5 p-3.5 shadow-soft` |
| 170 label | `text-rose-700` | `text-primary` |
| 174 answer box | `bg-white/80` | `bg-card` |
| 177 Textarea | `bg-white` | `bg-card` |
| 178 Send button | `gap-1.5` | `gap-1.5 rounded-full` |
| 189 DocumentCard | `rounded-2xl border bg-gradient-to-br from-teal-50 to-white p-3.5 shadow-sm` | `rounded-2xl border border-border bg-accent/5 p-3.5 shadow-soft` |
| 191 icon tile | `bg-teal-100 text-teal-700` | `bg-accent/10 text-accent` |
| 199, 202 PDF / Word buttons | `gap-1.5 bg-white` | `gap-1.5 rounded-full border-border bg-card` |

Keep the `tone` prop and its literal values `"emerald" | "sky" | "amber"` unchanged: they are type literals and comparisons, not classes.

## Copy
| Old | New |
|---|---|
| `✍️ Big question` | `Big question` (decorative emoji in a heading label) |
| `📄 PDF` | `PDF` |
| `📝 Word` | `Word` |

Keep the option emojis (👍 🤔 😕), item emojis and the 💡 caption marker: they are data markers.

## Rule (for Haiku)
Change ONLY className strings (including class strings inside cn() arguments and ternaries) and the visible copy listed above. Keep logic, props, prop values, types and union literals, hooks, state, handlers, exports, imports and JSX structure exactly the same. Do not add or remove elements. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
