# AI teachers (src/components/ExpertAITeachers.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | Image URLs `aiTeacher1..3` | KEEP | |
| 2 | `teachers` array | CHANGE copy only | Keep 3 items, same keys and images. `name` values are only used for `key`/`alt`; KEEP them. Change `bio` (section c). `specialization` KEEP "All Subjects" → copy "All subjects". |
| 3 | Root section | CHANGE | `py-14 md:py-20 bg-background`. |
| 4 | Container | CHANGE | WRAP. |
| 5 | Header (`text-center mb-6 md:mb-12`) | CHANGE | SECTION-HEAD-CENTER. |
| 6 | Badge "AI-Powered Teaching" | CHANGE | Pill-eyebrow `<Badge className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent border-0 hover:bg-accent/10">`. Copy "AI Teacher". |
| 7 | h2 | CHANGE | HOME-H2; span `text-primary`. Copy "Meet the `<span>`AI teachers`</span>`". |
| 8 | Subtitle | CHANGE | BODY `text-base`. Copy "Three AI teacher voices that explain lessons and answer doubts, any time of day." |
| 9 | Grid | CHANGE | `grid grid-cols-1 md:grid-cols-3 gap-5`. |
| 10 | Card | CHANGE | CARD-HOVER + `group overflow-hidden text-left`. |
| 11 | Image wrapper + img | CHANGE | Wrapper `aspect-[4/3] overflow-hidden bg-muted`; img keep attributes, class `w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]`. |
| 12 | CardContent | CHANGE | `p-5 md:p-6 space-y-3`. Badge `variant="secondary"` → CHIP classes `rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground`. Bio `text-sm text-muted-foreground leading-relaxed`. |

## b. Layout
Paper band, centred head. Three equal cards: 4:3 portrait image, a small "All subjects" chip, a two-line bio.

## c. Copy
- Eyebrow "AI Teacher"; heading "Meet the AI teachers"; subtitle "Three AI teacher voices that explain lessons and answer doubts, any time of day."
- Bio 1: "Breaks board exam problems for Class 10 and PUC into simple steps."
- Bio 2: "Explains NEET and JEE concepts with worked examples and diagrams."
- Bio 3: "Answers questions across subjects, from Social Science to Biology."
- Chip: "All subjects".
Removed: "Expert in…", "Master of NEET and JEE preparation", "Known for…", "personalized learning paths and 24/7 doubt resolution".

## d. Files Haiku may edit
`src/components/ExpertAITeachers.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy. Keep props, data shape, routes, exports and imports the same. No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
