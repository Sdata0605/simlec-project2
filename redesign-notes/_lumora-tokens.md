# Lumora page tokens (shared by every page spec in this folder)

Read this once. Every page spec refers to these names.

| Name | Classes |
|---|---|
| PAGE | `min-h-screen bg-background text-foreground` |
| WRAP | `container mx-auto max-w-6xl px-4 md:px-6` |
| HERO | `bg-gradient-hero border-b border-border` (mobile: add `rounded-b-3xl`) |
| CARD | `rounded-2xl border border-border bg-card shadow-soft` |
| CARD-HOVER | CARD + `transition-shadow hover:shadow-hover` |
| CARD-QUIET | `rounded-2xl border border-border bg-muted/50` |
| EYEBROW | `text-xs font-semibold uppercase tracking-[0.14em] text-accent` |
| H1 | `text-3xl md:text-4xl font-semibold tracking-tight text-foreground` (h1 gets the serif font from index.css) |
| H2 | `text-xl md:text-2xl font-semibold text-foreground` |
| H3 | `text-base font-semibold text-foreground` |
| SERIF | `[font-family:var(--font-display)]` (only for non-h1/h2/h3 elements that should look like headings, e.g. big numbers) |
| BODY | `text-sm text-muted-foreground` |
| ICON-TILE | `inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary` |
| ICON-TILE-ACCENT | same with `bg-accent/10 text-accent` |
| BTN-PRIMARY | `<Button>` default variant + `rounded-full` |
| BTN-SECONDARY | `<Button variant="outline">` + `rounded-full border-border` |
| BTN-ACCENT | `<Button>` + `rounded-full bg-accent text-accent-foreground hover:bg-accent/90` |
| CHIP | `inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground` |
| CHIP-ACTIVE | `rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground` |
| STATUS-OK | `bg-success/10 text-success border-success/30` (theme token, allowed) |
| STATUS-WARN | `bg-warning/15 text-foreground border-warning/40` (theme token, allowed) |
| STATUS-BAD | `bg-destructive/10 text-destructive border-destructive/30` |
| EMPTY | CARD + `p-10 text-center`; icon in ICON-TILE (centered, `mx-auto mb-4 h-12 w-12`), H3 title, BODY text, one BTN-PRIMARY |

Rules:
- No `purple|violet|indigo|blue|sky|green|emerald|teal|cyan|amber|yellow|orange|red|rose|pink|gray|slate|white|black` colour classes in page files. Use the theme names above.
- One exception: video surfaces (the player frame and full-screen reel feed) may keep `bg-black`, `bg-black/NN`, `text-white`, `text-white/NN`, `bg-white/NN`, `border-white/NN`, because video letterboxing must stay black in both light and dark mode (`bg-foreground` flips to a light colour in dark mode). Do not use them anywhere else.
- No `bg-gradient-to-*` with raw colours. Allowed gradients: `bg-gradient-hero`, `bg-gradient-card`, `bg-gradient-primary`.
- Emoji used as data markers (badge emojis) may stay; emoji decorations in headings are removed.
- Section rhythm: `space-y-8` between sections on desktop, `space-y-5` on mobile; card padding `p-5 md:p-6`.
