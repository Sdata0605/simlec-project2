# shared: CourseCertificate (src/components/rewards/CourseCertificate.tsx)

## Importers
- src/pages/MyRewards.tsx (default import)

## Note
The certificate is turned into a PNG by html2canvas, which reads computed styles, so `hsl(var(--token))` works in inline style and SVG `fill`. Inline-style colour literals and SVG `fill` hex values are the only non-className values that may change in this file.

## Colours -> replacement
| Line | Old | New |
|---|---|---|
| 54-56 root div | `rounded-xl` + style `background: linear-gradient(135deg, #0d4f4f, #1a3a4a, #0f2b3d)` | className `relative w-full overflow-hidden rounded-2xl bg-accent text-accent-foreground shadow-soft`; remove only the `background` key from style (keep aspectRatio and padding) |
| 71, 90 path fill | `#2dd4bf` | `hsl(var(--primary))` |
| 75, 94 path fill | `#14b8a6` | `hsl(var(--primary-glow))` |
| 100-103 corner dots | `bg-teal-400/40` | `bg-primary/60` |
| 109 inner border style | `rgba(45, 212, 191, 0.25)` | `hsl(var(--accent-foreground) / 0.3)`; borderRadius `8px` -> `16px` |
| 115 trophy wrapper | `text-teal-400` | `text-primary` |
| 126 eyebrow | `text-teal-300/70` | `text-accent-foreground/70` |
| 130 h2 | `text-white` | `text-accent-foreground`, add `[font-family:var(--font-display)]` |
| 136 rule | `bg-teal-400/40` | `bg-primary/70` |
| 138, 149 | `text-teal-200/60` | `text-accent-foreground/75` |
| 143 student name | `text-teal-300` | `text-accent-foreground` (keep Georgia inline font) |
| 150, 154, 162, 173 | `text-teal-200` | `text-accent-foreground` |
| 161, 172 | `text-teal-400/50` | `text-accent-foreground/60` |
| 170 divider | `bg-teal-400/20` | `bg-accent-foreground/25` |
| 177 footer | `text-teal-400/30` | `text-accent-foreground/50` |
| 186 Download Button | `w-full gap-2` | `w-full gap-2 rounded-full border-border` (BTN-SECONDARY) |

## Copy
Footer already reads "Lumora • Verified Certificate". No SimpleLecture or old contact details. Keep all copy.

## Rule
Only className strings, the colour literals listed above, and visible copy may change. Logic (handleDownload, getDuration), props, the default export, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
