# learn-RecordedVideos spec (Lumora)

File: `src/components/learning/RecordedVideos.tsx` (1332 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

## Hard rules for the implementer (Haiku)
- Change ONLY `className` string values (including class strings inside `cn()`, ternaries and plain data objects that hold only class names) and visible copy text.
- Do NOT change logic, props, prop types, interfaces, types, hooks, state, effects, handlers, exports, imports, keys, ids, `value`s, routes, API calls, conditions or JSX structure.
- Do not add or remove elements. Do not touch inline `style={{...}}` objects or `<style>` blocks.
- Theme classes only. No purple, violet, indigo, blue, sky, cyan, teal, green, emerald, lime, amber, yellow, orange, gold, red, rose, pink, gray, slate, white, black classes and no hex. Allowed status tokens: `success`, `warning`, `destructive` (see STATUS-* tokens).
- Remove every `dark:` colour variant (theme tokens already switch in dark mode).
- Keep all real backend data rendering untouched. Do not invent numbers, ratings, prices, counts or claims in copy.
- Anything listed under SKIP stays exactly as it is.

## Scope
Only the video list, empty state, language chips and the AI lecture promo card are restyled. `EducationalVideoPlayerDialog`, `V4PlayerDialog`, `V5PlayerDialog`, `V4Notes`, and the dialog bodies that embed a player (the `aspect-video ... bg-black` and `h-[60vh] ... bg-black` containers) are out of scope.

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
| `bg-black` | `keep (player container)` | 795, 1307 |
| `bg-black/40` | `keep (video thumbnail hover scrim)` | 753 |
| `bg-green-600` | `bg-success (pair with text-success-foreground on the Approved badge)` | 610 |
| `bg-white/10` | `keep (video thumbnail surface)` | 995, 1196 |
| `border-white/20` | `keep (video thumbnail surface)` | 995, 1196 |
| `from-slate-900` | `from-foreground` | 975, 1185 |
| `text-white` | `keep (video thumbnail surface)` | 610, 986, 996, 1191, 1197 |
| `text-white/90` | `keep (video thumbnail surface)` | 1000 |
| `text-yellow-300` | `text-foreground` | 1063, 1258 |
| `via-white/40` | `via-primary-foreground/40` | 1059, 1254 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| No Videos Available | "No videos available" | 569 |
| Videos for this topic will be added soon. | "Videos for this topic are not available yet." | 570 |
| Approved | keep | 611 |
| Close | keep | 814, 1321 |
| Simple | keep | 986, 1191 |
| Lectures | keep | 987, 1192 |
| AI-Powered Learning | "AI-powered learning" | 1002, 1201 |
| AI-generated lecture | keep | 1013 |
| 🇬🇧 EN | keep | 1025 |
| Unlock Your Language | "Unlock your language" | 1062, 1257 |
| Watch the AI-generated video lecture with embedded player | keep | 1209 |
| Watch in: | keep | 1215 |
| 🇬🇧 English | keep | 1220 |
| AI Generated | "AI generated" | 1318 |
| Recorded lecture video | keep | 797 |
| AI-generated lecture video | keep | 1309 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: `fill="white"` on the `<Play>` icons (lines 996, 1197) is a prop on a video thumbnail, not className; keep.
- SKIP: All player dialogs and player containers listed in Scope.
