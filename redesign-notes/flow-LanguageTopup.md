# flow-LanguageTopup (src/pages/LanguageTopup.tsx) — route /language-topup/:courseId

Tokens: see `_lumora-tokens.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `LANGUAGE_DATA` (labels, native scripts, flag emoji) | KEEP | Flags are data markers; keep. |
| 2 | `FEATURES` array (4 items) | CHANGE | Copy only (strings in the array are visible copy). Remove "lifetime"/"forever" wording. |
| 3 | Logic: course + purchase queries, Razorpay script, totals/discount/savings maths, `toggleLanguage`, `selectAll`, `clearSelection`, `handlePurchase` (create-topup-order, Razorpay options incl. `theme.color "#8B5CF6"`, verify-topup-payment) | KEEP | Do not touch. The Razorpay hex is gateway config. |
| 4 | Loading skeleton wrapper (`bg-gradient-to-br from-primary/20 ...`) | CHANGE | |
| 5 | Course-not-found card | CHANGE | EMPTY look. |
| 6 | All-purchased view (green/emerald gradients, `text-green-*`, `bg-green-500 text-white` badges, `bg-green-600` button, "🎉" in h1, "lifetime access" text) | CHANGE | Success tokens; drop emoji; copy. |
| 7 | Main wrapper gradient + hero decoration (3 absolute blur divs) | CHANGE | Decoration divs set to `hidden`; wrapper uses theme. |
| 8 | Back to Course ghost button | KEEP | Restyle. |
| 9 | Hero chip "Multi-Language Access", H1 with gradient text, sub, per-language price line | CHANGE | Price stays `formatINR(pricePerLanguage)`. |
| 10 | English always-free card (green) | CHANGE | STATUS-OK look. |
| 11 | Already-purchased card + badges (green) | CHANGE | |
| 12 | Select-languages card (Select All / Clear buttons, language tiles with `shadow-violet-500/20`, Checkbox with stopPropagation, per-tile price) | CHANGE | Tile `onClick`, Checkbox `onClick` + `onCheckedChange` stay. |
| 13 | "What You Get" features card (Sparkles `text-amber-500`) | CHANGE | |
| 14 | Pricing card (pulsing blur halo, count × price, total, struck original, `% OFF` badge `bg-green-500`, savings `text-green-600`, empty prompt, "One-time payment • Lifetime access" line, Unlock button with `shadow-violet-500/*`, Razorpay note) | CHANGE | Halo div → `hidden`. All numbers from course fields. |
| 15 | `SEOHead`, `BottomNav` | KEEP | |

## b. Layout

- Main wrapper `min-h-screen pb-20 md:pb-0 bg-background text-foreground`. Loading wrapper `min-h-screen bg-background`; skeletons add `rounded-2xl`.
- Hero section div `relative overflow-hidden bg-gradient-hero border-b border-border`; the three decoration divs → `hidden`.
- Container `container max-w-4xl py-10 md:py-12 px-4 relative`.
- Back button `mb-6 rounded-full text-muted-foreground hover:text-foreground`.
- Hero block `text-center mb-10`. Chip → CHIP with `gap-2 px-4 py-1.5 bg-accent/10 text-accent mb-5` (Globe `h-4 w-4`). h1 H1 `md:text-5xl mb-3` (remove gradient text classes). Sub `text-lg text-muted-foreground max-w-2xl mx-auto`. Price line `text-base mt-2 font-semibold text-primary`.
- English card: `mb-5 rounded-2xl border bg-success/10 border-success/30 shadow-none`; icon wrapper `p-3 rounded-xl bg-success/15`, Check `text-success`; FREE badge `rounded-full bg-success text-success-foreground border-0`.
- Already purchased card: CARD `mb-5`; title Check `text-success`; badges `rounded-full bg-success/10 text-success border border-success/30 px-4 py-2`.
- Select card: CARD `mb-8` (replace `border-2 border-primary/30 dark:border-primary`). Title icon `text-primary`. Select All BTN-SECONDARY `rounded-full`; Clear ghost `rounded-full`. Grid unchanged. Tile base `p-4 rounded-2xl border-2 text-center transition-all duration-200 cursor-pointer hover:-translate-y-0.5`; selected `bg-primary/10 border-primary shadow-soft`; unselected `border-border bg-card hover:border-primary/40`. Native name `text-xl font-semibold text-foreground block`; English label BODY; price `text-sm font-semibold text-primary mt-2`.
- Features card: CARD `mb-8`; Sparkles `text-accent`; feature item `flex items-start gap-4 p-4 rounded-2xl bg-muted/50 border border-border`; icon wrapper ICON-TILE-ACCENT `h-11 w-11`; icon `h-5 w-5` (inherits accent); title H3 `mb-1`; text BODY.
- Pricing: outer `relative`; halo div → `hidden`. Card `relative rounded-2xl border border-border bg-card shadow-soft`. Content `p-6 md:p-8`. Count line BODY. Total `text-5xl font-semibold [font-family:var(--font-display)] text-primary`. Struck price `text-2xl text-muted-foreground line-through`. OFF badge `rounded-full bg-success text-success-foreground text-base px-3 py-1 border-0`. Savings `text-success font-medium mb-6`. Empty prompt `text-lg text-muted-foreground`. Terms line BODY `mb-6`. Unlock button BTN-PRIMARY `w-full max-w-md h-14 text-lg rounded-full disabled:opacity-50`. Razorpay note `text-xs text-muted-foreground mt-4 flex items-center justify-center gap-2`, ShieldCheck `text-accent`.
- All-purchased view: wrapper `min-h-screen bg-gradient-hero`; card `rounded-2xl border border-success/30 bg-card shadow-soft`; icon wrapper `inline-flex p-4 rounded-full bg-success/10 mb-6`, ShieldCheck `h-12 w-12 text-success`; h1 H1 `mb-3`; sub `text-lg text-muted-foreground mb-6`; badges as already-purchased badges; button BTN-PRIMARY `rounded-full` (drop `bg-green-600 hover:bg-green-700`).
- Not found: Card `max-w-md rounded-2xl border border-border bg-card shadow-soft`; wrapper add `bg-background p-4`; button BTN-PRIMARY `rounded-full`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Not found | Course not found / Go Back | We couldn't find this course / Go back |
| All-purchased h1 | All Languages Unlocked! 🎉 | All languages unlocked |
| All-purchased sub | You have lifetime access to all available languages for this course | Every available language for this course is unlocked on your account. |
| English badge | English (Free) | English (included) |
| Continue button | Continue Learning | Continue learning |
| Back button | Back to Course | Back to course |
| Hero chip | Multi-Language Access | Learn in more languages |
| H1 | Unlock Languages | Unlock languages |
| Hero sub | Learn in your native language with AI-powered lectures for {course} | Add AI lectures in your own language for {course}. |
| Price line | {price} per language | {price} per language (keep) |
| English card | English / Default language - Always included / FREE | English / Included with your course / Included |
| Purchased title | Already Purchased | Already unlocked |
| Select title | Select Languages to Unlock | Choose languages |
| Select description | Choose the languages you want • {price} each | {price} per language |
| Select buttons | Select All / Clear | Select all / Clear |
| Features title | What You Get | What you get |
| Feature 1 | AI Lectures in Selected Languages / Watch video lectures in your chosen regional languages | AI lectures in your languages / Watch the video lectures in the languages you pick. |
| Feature 2 | AI Teaching Assistant / Get doubt solving in your selected languages | AI teaching assistant / Ask doubts in the languages you pick. |
| Feature 3 | Lifetime Access / Unlock your chosen languages forever for this course | Linked to this course / Languages you unlock are added to this course on your account. |
| Feature 4 | Buy More Anytime / Add more languages to your purchase whenever you want | Add more later / Come back and add other languages when you need them. |
| Pricing empty | Select languages above to see pricing / {price} per language | Pick languages above to see your total / {price} per language |
| Savings | You save {amount}! | You save {amount} |
| Terms line | One-time payment • Lifetime access • Selected languages | One-time payment • For this course only |
| Unlock button | Processing... / Select at least 1 language / Unlock N Language(s) - {total} | Processing... / Pick at least one language / Unlock N language(s) · {total} |
| Razorpay note | Secure payment powered by Razorpay | Payments handled by Razorpay |
| SEO, toasts | (all) | KEEP |

## d. Files Haiku may edit

- `src/pages/LanguageTopup.tsx` only.

## e. Rules

Change only `className` strings (including inside `cn(...)`) and visible copy (JSX text and the `title`/`description` strings of `FEATURES`, which are display-only). Keep `LANGUAGE_DATA`, every query, the maths, `handlePurchase`, Razorpay options, every `onClick`, `onCheckedChange`, `disabled`, and toast text. Decoration divs are hidden via `className="hidden"`, not deleted. No forbidden colour names (`green`, `emerald`, `amber`, `violet`, `text-white` must go), no hex in classes, no `bg-gradient-to-*`.
