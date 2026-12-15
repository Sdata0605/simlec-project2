# What you get strip (src/components/TrustCredibilitySection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `badges` array | CHANGE copy | Keep 4 entries and the same icon imports, reassigned: `{ icon: Users, label: "Live classes" }`, `{ icon: Star, label: "Recorded lessons" }`, `{ icon: Shield, label: "Mock tests and practice" }`, `{ icon: Building2, label: "Board syllabus courses" }`. REMOVE "4.9★ Rating", "50,000+ Students", "AI-Powered Platform" wording and the company legal name. |
| 2 | Root section | CHANGE | `py-12 md:py-14 bg-muted/50 border-y border-border`. |
| 3 | Container | CHANGE | WRAP + `text-center`. |
| 4 | Eyebrow p "Backed by India's Top Educators" | CHANGE | EYEBROW + `mb-5`. Copy "What every course includes". |
| 5 | Badge row | CHANGE | `flex flex-wrap items-center justify-center gap-3 mb-6`. |
| 6 | Each badge | CHANGE | `flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft`; icon `w-4 h-4 text-accent`. |
| 7 | Paragraph | CHANGE | BODY + `max-w-xl mx-auto`. Copy "Lessons and practice follow the official board syllabus for each class." |

## b. Layout
Thin muted band: small teal eyebrow, one centred row of four white pill badges with teal icons, one muted line.

## c. Copy
"What every course includes"; badges "Live classes", "Recorded lessons", "Mock tests and practice", "Board syllabus courses"; line "Lessons and practice follow the official board syllabus for each class."

## d. Files Haiku may edit
`src/components/TrustCredibilitySection.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy. Keep exports and imports the same. No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
