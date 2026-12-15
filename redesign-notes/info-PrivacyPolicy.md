# PrivacyPolicy (src/pages/PrivacyPolicy.tsx) — route /privacy

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md`. Layout is identical to `info-TermsAndConditions.md` section b — follow it exactly (swap the hero subtitle).

Legal text rule: keep every section, heading, number, list item and sentence **word for word**, except the exact replacements in section c. Do not add, soften or strengthen any promise.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `sections` array (11 ids, titles, icons) | KEEP | |
| 2 | `SEOHead` description/keywords | CHANGE | Old company removed. `structuredData` KEEP. |
| 3 | `Header`, `Footer`, `BottomNav` | KEEP | |
| 4 | Hero (Shield tile, h1, company line, Operating as, Last Updated) | CHANGE | `InfoHero`; company + Operating as lines REMOVED; date as CHIP. |
| 5 | Table of contents | CHANGE | Restyle (sticky side column on `lg`). |
| 6 | Intro paragraphs (2) | CHANGE | Company name replaced in the first. |
| 7 | Sections 1-10 | KEEP | Restyle only. Third-party names in §6 (Razorpay, PhonePe, Google Analytics) stay as written. |
| 8 | Section 11 contact box | CHANGE | Company → Lumora; Operating as, DPO line, Phone, Address REMOVED; Email KEEP. Closing link to `/terms` KEEP. |

## b. Layout

Same as `info-TermsAndConditions.md` b (InfoHero eyebrow "Legal" + date CHIP, `lg:grid-cols-[260px_1fr]`, sticky TOC CARD, each section a CARD with ICON-TILE heading, CARD-QUIET contact box, `prose-gray` removed). `<strong>` labels inside list items: `text-foreground font-semibold`.

## c. Copy

| Where | Old | New |
|---|---|---|
| SEO description | Privacy Policy for Lumora - Learn how KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC) protects your personal information | Privacy policy for Lumora: what we collect, how we use it and the choices you have. |
| SEO keywords | privacy, policy, data protection, Lumora, KRUPA KNOWLEDGE STORE | privacy, policy, data protection, Lumora |
| Eyebrow | (new) | Legal |
| H1 | Privacy Policy | Privacy Policy |
| Subtitle | (company line + Operating as) | How Lumora handles your personal information. |
| Date chip | Last Updated: February 6, 2025 | Last updated: February 6, 2025 |
| TOC heading | Table of Contents | Contents |
| Intro p1 | This Privacy Policy describes how **KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC)** ("Company", "we", "us", or "our"), operating as Lumora, collects… | This Privacy Policy describes how **Lumora** ("Company", "we", "us", or "our") collects… (rest unchanged) |
| §11 box line 1 | KRUPA KNOWLEDGE STORE PRIVATE LIMITED (OPC) | Lumora |
| §11 Operating as | Operating as Lumora | (removed) |
| §11 DPO | Data Protection Officer: privacy@lumora.example | (removed — single placeholder address only) |
| §11 Email | contact@lumora.example | contact@lumora.example |
| §11 Phone | +91 73530 21234 | (removed) |
| §11 Address | Koramangala, Bangalore, Karnataka, India | (removed) |

All other strings: unchanged.

## d. Files Haiku may edit
- `src/pages/PrivacyPolicy.tsx`
- `src/components/redesign/info/InfoHero.tsx` (create only if missing).

## e. Rules
- Change only className strings and the visible copy in section c; remove only the lines marked removed. No new legal wording.
- Keep the `sections` array, every `id`, `scroll-mt-24`, `structuredData`, imports, the `/terms` link, and `export default PrivacyPolicy`.
- Only import you may add: `InfoHero`. Theme colour names only.
