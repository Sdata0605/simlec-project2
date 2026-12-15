# learn-AITeachingAssistant spec (Lumora)

File: `src/components/learning/AITeachingAssistant.tsx` (3753 lines). Read `_lumora-tokens.md` first; token names (CARD, CHIP, BTN-PRIMARY ...) refer to it.

## Hard rules for the implementer (Haiku)
- Change ONLY `className` string values (including class strings inside `cn()`, ternaries and plain data objects that hold only class names) and visible copy text.
- Do NOT change logic, props, prop types, interfaces, types, hooks, state, effects, handlers, exports, imports, keys, ids, `value`s, routes, API calls, conditions or JSX structure.
- Do not add or remove elements. Do not touch inline `style={{...}}` objects or `<style>` blocks.
- Theme classes only. No purple, violet, indigo, blue, sky, cyan, teal, green, emerald, lime, amber, yellow, orange, gold, red, rose, pink, gray, slate, white, black classes and no hex. Allowed status tokens: `success`, `warning`, `destructive` (see STATUS-* tokens).
- Remove every `dark:` colour variant (theme tokens already switch in dark mode).
- Keep all real backend data rendering untouched. Do not invent numbers, ratings, prices, counts or claims in copy.
- Anything listed under SKIP stays exactly as it is.

## Scope
The `EducationalVideoPlayerDialog` usage and everything it renders are out of scope (video player). Only the assistant shell, input bar, suggestion chips, ready banner, completion and exit dialogs are restyled. The presentation stage (slide frame + its overlay buttons at lines ~3110-3135) is a playback surface: black/white classes there stay under the video-surface exception.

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
| `bg-black/40` | `bg-foreground/40` | 3313 |
| `bg-black/60` | `keep (presentation playback surface)` | 3114 |
| `bg-blue-500/90` | `bg-accent/90` | 3131 |
| `bg-green-500/90` | `bg-success/90` | 3132 |
| `border-blue-400/50` | `border-accent/50` | 3131 |
| `border-green-400/50` | `border-success/50` | 3132 |
| `border-white/20` | `keep (presentation playback surface)` | 3116 |
| `hover:bg-blue-500` | `hover:bg-accent` (pair with text-accent-foreground) | 3131 |
| `hover:bg-green-500` | `hover:bg-success` (pair with text-success-foreground) | 3132 |
| `hover:bg-red-500/80` | `hover:bg-destructive/80` | 3115 |
| `hover:bg-white/10` | `hover:bg-muted` | 2965 |
| `hover:border-red-400` | `hover:border-destructive/60` | 3116 |
| `hover:text-white` | `keep (presentation playback surface)` | 3115 |
| `text-amber-600` | `text-warning (dialog title icon + text; if text contrast is weak use text-foreground)` | 3665, 3702 |
| `text-white` | `keep (presentation playback surface)` | 3115, 3131, 3132 |

If a solid `bg-primary` / `bg-accent` / `bg-success` / `bg-destructive` replaces a solid colour, any `text-white` on that same element becomes `text-primary-foreground` / `text-accent-foreground` / `text-success-foreground` / `text-destructive-foreground`. Solid `bg-warning` pairs with `text-warning-foreground`.

## Copy
"keep" means leave the text exactly as is. Text inside `{...}` expressions that comes from props, state or the backend is never changed. Emoji that mark data (badges, ranks) stay; emoji decorating headings or buttons are removed.

| Current copy | New copy | Lines |
|---|---|---|
| Cached | keep | 3137 |
| New | keep | 3142 |
| Your AI answer is ready | keep | 3192 |
| The presentation finished preparing in the background while you were away. | keep | 3193 |
| Start presentation | keep | 3217 |
| Discard | keep | 3227 |
| How may I help you today? | "What would you like to learn today?" | 3244 |
| Voice Language: | "Voice language:" | 3252 |
| Slides remain in English. Voice will be in selected language. | "Slides stay in English. The voice uses the language you pick." | 3268 |
| Speak your question in English or type below | "Speak your question in English, or type it below" | 3407 |
| Listening... | keep | 3441 |
| Voice input requires Chrome or Edge browser | "Voice input works in Chrome or Edge" | 3569 |
| Wrong subject | keep | 3703 |
| Got it | keep | 3714 |
| Microphone access denied | keep | 813 |
| Please allow microphone access in your browser settings. | keep | 814 |
| Audio blocked | keep | 1080 |
| Tap the play button to start audio | keep | 1081 |
| Cancelled | keep | 2127 |
| Processing has been cancelled | keep | 2128 |
| Microphone Access Denied | "Microphone access denied" | 2468 |
| Please allow microphone access in your browser settings to use voice input. | keep | 2469 |
| No Microphone Found | "No microphone found" | 2474 |
| Please connect a microphone to use voice input. | keep | 2475 |
| Microphone Error | "Microphone error" | 2480 |
| Failed to start speech recognition. Please try again. | keep | 2481 |
| Switching language... | keep | 2505 |
| Language switched | keep | 2565 |
| Language switch failed | keep | 2571 |
| Could not load audio in the selected language | keep | 2572 |
| Exit Presentation | "Exit presentation" | 3120 |
| Explain Concept | "Explain concept" | 3281 |
| Show Formulas | "Show formulas" | 3282 |
| Give Examples | "Give examples" | 3283 |
| Type your question in English... | keep | 3340, 3456, 3523 |
| Presentation Ended | "Presentation ended" | 2165 |
| You can ask a new question | keep | 2166 |
| Lesson Complete! | "Lesson complete" | 3617 |
| Great job! I hope this helped you understand the topic better. Do you have any more questions? I am here to help you learn more! | "Hope that helped. Ask another question whenever you are ready." | 3621 |
| Continue Reviewing | "Continue reviewing" | 3638 |
| Ask Another Question | "Ask another question" | 3655 |
| Exit Presentation? | "Exit presentation?" | 3667 |
| Are you sure you want to exit this presentation? Your progress will not be saved. | "Leave this presentation? Your progress will not be saved." | 3671 |

Any other visible literal not listed above: keep.

## SKIP
- SKIP: inline `style={{...}}` objects (animation delays, heights) are not colour and stay as they are.
- SKIP: `EducationalVideoPlayerDialog` and its props (video player, out of scope).
