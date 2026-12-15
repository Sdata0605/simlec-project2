# InventionDisclosure (src/pages/InventionDisclosure.tsx) — route /invention-disclosure

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`.

This page is a formal Invention Disclosure Form (patent paperwork). Its answers are the disclosure itself, so **the `questions` and `detailedQuestions` text stays word for word** in this pass. Factual claims inside it (patent numbers, "8+ languages", the ₹2,950/year price, competitor names, the "Supabase backend" description) are flagged for the owner to verify; Haiku must not rewrite them. Only the marketing hero line, which repeats the price, is changed.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `questions` (6) and `detailedQuestions` (4) arrays | KEEP | Text unchanged; icons unchanged. |
| 2 | `SEOHead` | KEEP | |
| 3 | `Header` / `Footer` | KEEP | |
| 4 | Hero (radial overlay, chip "Invention Disclosure Form (IDF)", h1, subtitle with ₹2,950/year) | CHANGE | `InfoHero`; radial overlay removed; subtitle drops the price. |
| 5 | Section 1 heading + question cards | CHANGE | Restyle. |
| 6 | `Separator` between sections | KEEP | Restyle `bg-border`. |
| 7 | Section 2 heading + detailed cards | CHANGE | Restyle. |

## b. Layout

1. `Header`.
2. `<main className="min-h-screen bg-background text-foreground">`.
3. `InfoHero` align left, eyebrow "Invention Disclosure Form (IDF)" (FileText icon no longer rendered; import stays).
4. Each section → `container mx-auto max-w-4xl px-4 md:px-6 py-10 md:py-14`. Section h2 → H2 `flex items-center gap-3 mb-6`; the icon span → ICON-TILE (icon `h-5 w-5`).
5. Cards `space-y-5`; each `Card` → CARD; `CardHeader className="p-5 md:p-6 pb-2 md:pb-2"`; CardTitle H3 `md:text-lg flex items-start gap-3` (Section 1 icon `h-5 w-5 text-accent mt-0.5 shrink-0`); `CardContent className="p-5 md:p-6 pt-0 md:pt-0"`; answer BODY `text-sm md:text-base leading-relaxed whitespace-pre-line`.
6. `Separator className="max-w-4xl mx-auto bg-border"`.
7. `Footer`.

## c. Copy

| Where | Old | New |
|---|---|---|
| Eyebrow (was chip) | Invention Disclosure Form (IDF) | Invention Disclosure Form (IDF) |
| H1 | AI-Powered Multilingual Adaptive Learning Management System | AI-Powered Multilingual Adaptive Learning Management System |
| Subtitle | A comprehensive disclosure of the novel technologies behind Lumora — AI avatar lectures, real-time multilingual dubbing, and adaptive learning at ₹2,950/year. | A disclosure of the technologies behind Lumora: AI avatar lectures, multilingual dubbing and adaptive learning. |
| Section 1 heading | Section 1 — Invention Details | Section 1 — Invention details |
| Section 2 heading | Section 2 — Detailed Description (2/4) | Section 2 — Detailed description (2/4) |
| All question/answer strings | — | unchanged, word for word |

## d. Files Haiku may edit
- `src/pages/InventionDisclosure.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing).

## e. Rules
- Change only className strings and the strings in section c. Keep both data arrays, all imports, `canonicalUrl`, and `export default InventionDisclosure`.
- Only import you may add: `InfoHero`. Theme colour names only; remove the `bg-[radial-gradient(...)]` overlay div.
