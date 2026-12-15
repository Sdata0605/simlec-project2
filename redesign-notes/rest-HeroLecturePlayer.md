# rest: HeroLecturePlayer (src/components/HeroLecturePlayer.tsx) - wrapper only

## Used by
- src/components/LazyHeroLecturePlayer.tsx, which is used by src/components/Hero.tsx (desktop home) and src/components/mobile/MobileHomeContent.tsx (mobile home). Change is visible on both homes; safe.

Scope: only the wrapper, overlays and chip around `<EducationalVideoPlayer>`. Do NOT touch EducationalVideoPlayer or any file under learning/player, v3, v4, v5. The frame is a video surface, so `bg-black`, `text-white/NN`, `bg-white/NN`, `border-white/NN` and `from-black/NN` may stay (video exception in `_lumora-tokens.md`).

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 73 frame | `relative w-full aspect-video overflow-hidden shadow-2xl border-4 border-white/20 bg-black` | `relative w-full aspect-video overflow-hidden shadow-soft border border-border bg-black` |
| 80 loading text | `text-white/80` | keep (video surface) |
| 89 error block | `text-white` | keep |
| 91 AlertCircle | `text-red-400` | `text-destructive` |
| 93 error detail | `text-white/60` | keep |
| 117 title strip | `from-black/60` | keep |
| 118 chip | `rounded-full bg-white/15 backdrop-blur-md border border-white/20` | keep |
| 119 chip dot | `bg-emerald-400 animate-pulse` | `bg-primary animate-pulse` |
| 120, 124, 128 title text | `text-white`, `text-white/85` | keep |

## Copy
No change. `Free Preview Lecture`, `Loading lecture…`, `Failed to load lecture` are accurate; title / subtitle are props.

## Rule (for Haiku)
Change ONLY the className strings listed above. Keep the EducationalVideoPlayer element and all its props, HERO_CDN_BASE, hooks, queries, isMobile / mobileFullBleed / forceCompact logic, exports, imports and JSX structure exactly the same. Tokens: see `_lumora-tokens.md`.
