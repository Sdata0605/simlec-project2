# rest: HeroV3Launcher (src/components/HeroV3Launcher.tsx) - launcher button only

## Used by
- No importer found by grep (homes currently use HeroV4Launcher / LazyHeroLecturePlayer). Isolated; safe.

Scope: only the poster button. Do NOT touch V3PlayerDialog or anything under v3/, v4/, v5/, learning/player. The poster stands in for a video frame, so `bg-black`, `text-white/NN`, `bg-white/NN`, `border-white/NN`, `from-black/NN` may stay (video exception).

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 42 button frame | `group relative w-full aspect-video overflow-hidden rounded-2xl shadow-2xl border-4 border-white/20` | `group relative w-full aspect-video overflow-hidden rounded-2xl shadow-soft border border-border` |
| 43 background | `bg-gradient-to-br from-[#0d1117] via-[#161b22] to-[#21262d]` | `bg-black` (hex removed) |
| 44 focus ring | `focus-visible:ring-4 focus-visible:ring-amber-300/60` | `focus-visible:ring-4 focus-visible:ring-primary/60` |
| 51 glow 1 | `bg-amber-400/20 blur-3xl` | `bg-primary/25 blur-3xl` |
| 52 glow 2 | `bg-rose-500/15 blur-3xl` | `bg-accent/25 blur-3xl` |
| 53 dot grid | `bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.06)_1px,_transparent_1px)]` | keep (white on a video surface; no named colour) |
| 56 chip | `bg-white/10 backdrop-blur-md border border-white/20` | keep |
| 57 Sparkles | `text-amber-300` | `text-primary` |
| 58 chip text | `text-white` | keep |
| 68 play circle | `bg-white/95 shadow-2xl shadow-amber-500/30` | `bg-primary shadow-soft` |
| 72 ping | `bg-white/40 animate-ping opacity-40` | `bg-primary/40 animate-ping opacity-40` |
| 73 Play icon | `text-slate-900 fill-slate-900 translate-x-0.5` | `text-primary-foreground fill-primary-foreground translate-x-0.5` |
| 78 bottom strip | `from-black/85 via-black/40` | keep |
| 79, 83 title text | `text-white`, `text-white/80` | keep |

## Copy
No change. `Free Sample Lecture` stays; title / subtitle are props.

## Rule (for Haiku)
Change ONLY the className strings listed above. Keep the `style` minHeight, open state, V3PlayerDialog and its props, aria-label, exports, imports and JSX structure exactly the same. No hex colours. Tokens: see `_lumora-tokens.md`.
