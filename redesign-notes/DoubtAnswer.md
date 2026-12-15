# DoubtAnswer (src/pages/DoubtAnswer.tsx) — public page /doubt/:id (opened from a WhatsApp link)

Tokens: see `_lumora-tokens.md` in this folder.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `PageLoader` while loading | KEEP | Shared ui component. |
| 2 | Not-found card | CHANGE | |
| 3 | `Helmet` title/description | KEEP | |
| 4 | Header bar: BookOpen icon + "Lumora" | CHANGE | Make it a brand bar; text stays "Lumora". |
| 5 | Question card "Your Question" + `log.message_text` | CHANGE | Label copy. |
| 6 | Answer card "AI Answer" + ReactMarkdown (math) | CHANGE | Label copy; keep plugins. |
| 7 | Footer note "Powered by Lumora AI • ..." | CHANGE | |

Nothing to REMOVE.

## b. Layout

`PAGE`.
1. Header: `<header className="border-b border-border bg-card/80 backdrop-blur">`, inner `max-w-3xl mx-auto px-4 py-4 flex items-center gap-3`. ICON-TILE (`h-9 w-9`, BookOpen) + brand text in `text-xl font-semibold` (keep it an h1; serif comes from base CSS).
2. Intro band: `bg-gradient-hero border-b border-border`, inner `max-w-3xl mx-auto px-4 py-8`: EYEBROW "Doubt solved", H2 `text-2xl md:text-3xl` "Here's the answer to your doubt".
3. `main` `max-w-3xl mx-auto px-4 py-8 space-y-6`:
   - Question: CARD-QUIET `p-5 md:p-6`, `flex items-start gap-4`; ICON-TILE (MessageCircleQuestion); label EYEBROW-style but `text-muted-foreground`; question text `text-lg text-foreground leading-relaxed`.
   - Answer: CARD `p-5 md:p-6 border-l-4 border-l-accent`; ICON-TILE-ACCENT (BookOpen); label `text-xs font-semibold uppercase tracking-[0.14em] text-accent`; markdown wrapper `prose prose-sm md:prose-base max-w-none dark:prose-invert prose-headings:font-semibold prose-a:text-primary`.
   - Note: `text-center text-xs text-muted-foreground`.
4. Not-found: `PAGE flex items-center justify-center p-4`, EMPTY `max-w-md`, ICON-TILE with MessageCircleQuestion, H3 + BODY. No button (there is no auth context on this public page; do not add links).

## c. Copy

| Where | Old | New |
|---|---|---|
| Intro eyebrow | (new) | Doubt solved |
| Intro heading | (new) | Here's the answer to your doubt |
| Question label | Your Question | Your question |
| Answer label | AI Answer | Answer from Lumora AI |
| Fallback answer | No answer available. | No answer yet. Please ask again in a moment. |
| Footer note | Powered by Lumora AI • Answers are AI-generated and may not always be accurate | Answered by Lumora AI. AI answers can be wrong, so check with your teacher if something looks off. |
| Not-found title | (new) | Answer not found |
| Not-found text | This doubt answer was not found or has been removed. | This answer may have been removed, or the link is incomplete. |

## d. Files Haiku may edit
- `src/pages/DoubtAnswer.tsx`
- New files only under `src/components/redesign/DoubtAnswer/`.
- Do NOT edit: `src/components/ui/**` (including `page-loader`), `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, `src/components/learning/v5/**`, `src/pages/V5PlayerPage.tsx`, `src/components/learning/V5PlayerDialog.tsx`.

## e. Rules for Haiku
- Change only JSX structure, class names and copy.
- Keep `useParams`, the `useQuery` (key, supabase table `whatsapp_chat_logs`, `.single()`), `remarkMath`/`rehypeKatex`, the `log.ai_answer || ...` fallback pattern, and the default export. Do not add DashboardHeader or any auth-only UI: this page is public.
