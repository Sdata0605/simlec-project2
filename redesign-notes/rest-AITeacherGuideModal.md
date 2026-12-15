# rest: AITeacherGuideModal (src/components/aiteacher/AITeacherGuideModal.tsx)

## Used by
- src/pages/AITeacherSettings.tsx only. Safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 48 title icon | `p-1.5 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300` | `p-1.5 rounded-xl bg-accent/10 text-accent` |
| 75 summary box | `rounded-xl border bg-gradient-to-r from-emerald-50/80 to-teal-50/50 dark:from-emerald-950/30 dark:to-teal-950/20 p-4 space-y-2` | `rounded-2xl border border-border bg-accent/5 p-4 space-y-2` |
| 76 summary h3 | `text-emerald-900 dark:text-emerald-200` | `text-foreground` (keep the other classes) |
| 77 Sparkles | `text-emerald-700` | `text-accent` |
| 80 summary p | `text-emerald-800/90 dark:text-emerald-300` | `text-muted-foreground` |
| 87, 113, 128, 143 step cards | `rounded-xl border bg-card shadow-sm` | `rounded-2xl border border-border bg-card shadow-soft` |
| 88, 114, 129, 144 step numbers | `rounded-lg bg-emerald-700 text-white` | `rounded-full bg-primary text-primary-foreground` |
| 93, 119, 134, 149 step icons | `text-emerald-600` | `text-accent` |
| 165 key steps box | `rounded-xl border bg-muted/30` | `rounded-2xl border border-border bg-muted/50` |
| 167 KeyRound | `text-emerald-700` | `text-accent` |
| 174 AI Studio link | `text-emerald-700 hover:text-emerald-800 hover:underline` | `text-accent hover:text-accent/80 hover:underline` |
| 182, 200, 209, 218, 227 small numbers | `rounded-full bg-emerald-700 text-white` | `rounded-full bg-primary text-primary-foreground` |
| 240 outline button | `w-full text-xs font-semibold border-emerald-300 hover:bg-emerald-50 text-emerald-800` | `w-full rounded-full text-xs font-semibold border-border hover:bg-muted text-foreground` |
| 253 ShieldCheck | `text-emerald-600` | `text-accent` |
| 61 TabsList | `bg-muted/80 rounded-xl` | `bg-muted rounded-full`; both TabsTriggers add `rounded-full` |
| 262 Close Guide button | no className | add `className="rounded-full border-border"` |

## Copy
| Old | New |
|---|---|
| `Switch to 24/7 Chat Mode` | `Switch to chat mode` |
| `How to Get a Free Google Gemini API Key` | `How to get a Google Gemini API key` |
| `and sign in with any personal Google / Gmail account (it's 100% free with no credit card required).` | `and sign in with your Google account.` |
| `Click the blue button labeled` | `Click the button labelled` |
| `Google will generate your unique key within 3 seconds.` | `Google then creates your key.` |
| `Visit Google AI Studio to Create Key ↗` | `Open Google AI Studio` |

All other copy stays. "up to 10 keys" and the "Test" button match real behaviour in AITeacherSettingsPanel.

## Rule (for Haiku)
Change ONLY className strings (including class strings inside cn() arguments, ternaries and object fields passed to className) and the visible copy listed above. Keep logic, props, prop values, types and union literals, hooks, state, handlers, exports, imports and JSX structure exactly the same. Do not add or remove elements. Keep all backend data ({...} expressions). No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
