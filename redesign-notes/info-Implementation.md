# Implementation (src/pages/Implementation.tsx) — route /implementation

Tokens: `_lumora-tokens.md`.

This is an internal developer guide (1,036 lines of build prompts). The prompt text is working material, not marketing copy: **keep every prompt title, description, list item and `<pre>` template string word for word.** The template strings contain code such as `import { formatINR } ...` — that is text inside a string, not a real import; never touch it. The job is a mechanical restyle.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `SEOHead` (from `@/components/SEO`), `SmartHeader`, `Footer` | KEEP | |
| 2 | Page header (h1 + subtitle) | CHANGE | Restyle + copy; add eyebrow. |
| 3 | Outer `Tabs` (mobile-ui / backend) with `TabsList` | CHANGE | Restyle; labels unchanged. |
| 4 | Inner `Tabs` (6 mobile tabs, 5 backend tabs) and their `TabsList` | CHANGE | Restyle; labels unchanged. |
| 5 | Prompt `Card`s (~40) with CardTitle / CardDescription | CHANGE | Restyle via the repeated-pattern table below. |
| 6 | Plain prompt boxes `bg-muted p-4 rounded-lg text-sm space-y-2` | CHANGE | Restyle. |
| 7 | Code prompt boxes `bg-muted p-4 rounded-lg overflow-x-auto` + `<pre className="text-xs whitespace-pre-wrap">` | CHANGE | Restyle. |

Nothing removed.

## b. Layout

Outer `<div>` → `min-h-screen bg-background text-foreground pt-16 md:pt-20 pb-8 md:pb-12`; inner `container mx-auto max-w-6xl px-4 md:px-6`.

Header block `mb-6 md:mb-8 rounded-2xl border border-border bg-gradient-hero p-5 md:p-8`: EYEBROW "Internal", H1, BODY `text-base mt-2`.

Repeated patterns — apply with find/replace across the file (match the exact old string):

| Old className | New className |
|---|---|
| `grid w-full grid-cols-2 mb-6 md:mb-8` (outer TabsList) | `grid w-full grid-cols-2 mb-6 md:mb-8 h-auto rounded-full bg-secondary p-1` |
| outer `TabsTrigger` `flex items-center gap-2` | `flex items-center gap-2 rounded-full py-2 data-[state=active]:bg-card data-[state=active]:shadow-soft` |
| `w-full flex flex-wrap gap-2 h-auto bg-muted/50 p-2` (inner TabsLists) | `w-full flex flex-wrap gap-2 h-auto bg-transparent p-0` |
| inner `TabsTrigger` (no className today) | add `className="rounded-full border border-border bg-card px-3 py-1.5 text-xs md:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"` |
| `<Card>` (every prompt card) | `<Card className="rounded-2xl border-border shadow-soft">` |
| `<CardTitle>` | `<CardTitle className="text-base md:text-lg font-semibold">` |
| `<CardDescription>` | unchanged (already muted) |
| `bg-muted p-4 rounded-lg text-sm space-y-2` | `rounded-xl border border-border bg-muted/50 p-4 text-sm space-y-2 text-foreground/90` |
| `bg-muted p-4 rounded-lg overflow-x-auto` | `rounded-xl border border-border bg-muted/50 p-4 overflow-x-auto` |
| `text-xs whitespace-pre-wrap` (on `<pre>`) | `text-xs whitespace-pre-wrap font-mono leading-relaxed text-foreground/90` |

`list-disc pl-5 …` / `list-decimal pl-5 …`: add `marker:text-primary`. Everything else stays.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO title / description / keywords | unchanged | unchanged |
| Eyebrow | (new) | Internal |
| H1 | Implementation Guide | Implementation guide |
| Subtitle | Step-by-step prompts organized by feature area. Copy each prompt to build the Lumora platform. | Build prompts grouped by feature area. Copy a prompt to build that part of Lumora. |
| Tab labels, prompt titles, descriptions, list items, `<pre>` contents | — | unchanged, word for word |

## d. Files Haiku may edit
- `src/pages/Implementation.tsx` only.

## e. Rules
- Change only className strings and the three header strings above. Keep `Tabs` `defaultValue`s and every `TabsTrigger`/`TabsContent` `value`, all text, imports, and `export default Implementation`.
- Do not reformat or re-indent template-string contents (whitespace inside `<pre>` is visible).
- Theme colour names only.
