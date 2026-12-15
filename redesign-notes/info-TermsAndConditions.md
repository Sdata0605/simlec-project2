# TermsAndConditions (src/pages/TermsAndConditions.tsx) — route /terms

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`.

Legal text rule: keep every section, heading, number, list item and sentence **word for word**, except the exact replacements in section c. Do not add, soften or strengthen any promise.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `sections` array (11 ids, titles, icons) | KEEP | Titles unchanged. |
| 2 | `SEOHead` description/keywords | CHANGE | Old company removed. `structuredData` KEEP. |
| 3 | `Header`, `Footer`, `BottomNav`, `pb-20 md:pb-0` | KEEP | |
| 4 | Hero: Scale icon tile, h1, company line, "Operating as Lumora", Last Updated | CHANGE | `InfoHero`; company and "Operating as" lines REMOVED; Last Updated kept as a CHIP in the hero children. |
| 5 | Table of contents | CHANGE | Restyle; on `lg` becomes a sticky side column. |
| 6 | Intro paragraph | CHANGE | Company name replaced. |
| 7 | Sections 1-10 | KEEP | Restyle only; text replacements in 5, 8 and 10 (see c). |
| 8 | Section 11 contact box (company, Operating as, email, phone, address) | CHANGE | Company → Lumora; "Operating as" line, Phone line and Address line REMOVED; email KEEP. |

## b. Layout (same for PrivacyPolicy)

Root `min-h-screen bg-background text-foreground flex flex-col pb-20 md:pb-0`.
1. `Header`.
2. `InfoHero` align left, eyebrow "Legal"; children: a `<span>` with the CHIP classes (`inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground`) containing "Last updated: February 6, 2025".
3. `main flex-1` → `container mx-auto max-w-6xl px-4 md:px-6 py-10 md:py-14`; grid `grid gap-8 lg:grid-cols-[260px_1fr]`.
4. TOC `<div>` → CARD `p-5 lg:sticky lg:top-24 self-start`; heading H3 `mb-3` (keep it an `h2` element); `nav` → `grid gap-1 md:grid-cols-2 lg:grid-cols-1`; links `flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors`; icons `h-4 w-4 text-accent`.
5. Content `<div>` → `max-w-3xl space-y-8` (drop `prose prose-gray`; keep `dark:prose-invert` out too — plain classes). Intro paragraph BODY `text-base leading-relaxed`.
6. Each `<section>` keeps `id` and `scroll-mt-24`; add CARD `p-5 md:p-6`. h2 → H2 `flex items-center gap-3 mb-4`; its icon wrapped visually as ICON-TILE (apply the tile classes to a `<span>` around the existing icon, icon `h-5 w-5`). Body `space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed`; lists `list-disc pl-6 space-y-2 marker:text-primary`. Uppercase disclaimer paragraphs: add `text-xs md:text-sm tracking-wide`.
7. Inline links (`/privacy`): `text-primary underline-offset-4 hover:underline`.
8. Contact box → CARD-QUIET `p-5`.
9. `Footer`, `BottomNav`.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO description | Terms and Conditions for using Lumora - India's AI-powered learning platform by KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC) | Terms and conditions for using Lumora. |
| SEO keywords | terms, conditions, legal, Lumora, KRUPA KNOWLEDGE STORE | terms, conditions, legal, Lumora |
| Eyebrow | (new) | Legal |
| H1 | Terms & Conditions | Terms & Conditions |
| Subtitle | (company line + Operating as) | Please read these terms before using Lumora. |
| Date chip | Last Updated: February 6, 2025 | Last updated: February 6, 2025 |
| TOC heading | Table of Contents | Contents |
| Intro | …provided by **KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC)** ("Company", "we", "us", or "our"), a company registered under the laws of India. | …provided by **Lumora** ("Company", "we", "us", or "our"). (Rest of the sentence before this point unchanged. The clause "a company registered under the laws of India" is removed because it described the old company.) |
| §5 p1 | …is the property of KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC) or its content suppliers… | …is the property of Lumora or its content suppliers… |
| §5 p2 | …are trademarks of KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC). | …are trademarks of Lumora. |
| §8 p3 | …KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC) SHALL NOT BE LIABLE… | …LUMORA SHALL NOT BE LIABLE… |
| §10 p2 | …exclusive jurisdiction of the courts located in Bangalore, Karnataka, India. | …exclusive jurisdiction of the competent courts in India. (Old city removed; see open question in the report.) |
| §11 box line 1 | KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC) | Lumora |
| §11 box line 2 | Operating as Lumora | (removed) |
| §11 Email | contact@lumora.example | contact@lumora.example (make it a `mailto:` link only if you are already editing that `<p>`; text stays the same) |
| §11 Phone | +91 73530 21234 | (removed) |
| §11 Address | Koramangala, Bangalore, Karnataka, India | (removed) |

All other strings: unchanged.

## d. Files Haiku may edit
- `src/pages/TermsAndConditions.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing).

## e. Rules
- Change only className strings and the visible copy in section c; remove only the lines marked removed. No new legal wording.
- Keep the `sections` array, every `id`, `scroll-mt-24`, `structuredData`, all imports (`ScrollArea` stays imported though unused), routes, and `export default TermsAndConditions`.
- Only import you may add: `InfoHero`.
- Theme colour names only; `prose-gray` removed.
