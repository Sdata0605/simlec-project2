# rest: QuizCard (src/components/aiteacher/QuizCard.tsx)

## Used by
- aiteacher/ChatMode.tsx, aiteacher/VoiceMode.tsx, aiteacher/useLiveTeacher.ts (type)
- src/components/learning/askAssistant/LessonCards.tsx (not a player file). Safe.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| card wrapper | `rounded-2xl border ... shadow-sm` | `rounded-2xl border border-border bg-card shadow-soft` (keep padding) |
| option button base | `rounded-xl border ...` | add `border-border hover:bg-muted` (keep the rest) |
| 50 correct | `border-green-600 bg-green-50 text-green-900` | `border-success bg-success/10 text-foreground` |
| 51 wrong pick | `border-red-500 bg-red-50 text-red-900` | `border-destructive bg-destructive/10 text-foreground` |
| 57 CheckCircle2 | `text-green-600` | `text-success` |
| 58 XCircle | `text-red-500` | `text-destructive` |
| 64 feedback line | `"text-green-700" : "text-red-700"` | `"text-success" : "text-destructive"` |

## Copy
No change.

## Rule (for Haiku)
Change ONLY className strings (including class strings inside cn() arguments and ternaries). Keep logic, props, types, hooks, state, handlers, exports, imports and JSX structure exactly the same. No purple, violet, indigo, blue, sky, green, emerald, teal, cyan, amber, yellow, orange, red, rose, gold, slate, gray, white or black classes and no hex colours. Tokens: see `_lumora-tokens.md`.
