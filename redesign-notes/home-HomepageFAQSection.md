# FAQ (src/components/HomepageFAQSection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `forwardRef`, `ref={ref}`, `displayName` | KEEP | |
| 2 | `faqs` array (9 items, `q`/`a`) | CHANGE copy | Keep 9 items and keys. Rewrites in section c; unlisted items KEEP. |
| 3 | Root section | CHANGE | `py-14 md:py-20 bg-muted/50 border-t border-border`. |
| 4 | Container | CHANGE | `container mx-auto max-w-3xl px-4 md:px-6`. |
| 5 | h2 | CHANGE | Wrap in SECTION-HEAD-CENTER: add EYEBROW `<p>` "FAQ" above; h2 HOME-H2. Copy "Frequently asked questions". |
| 6 | Accordion | CHANGE | `w-full space-y-3`. |
| 7 | AccordionItem | CHANGE | `rounded-2xl border border-border bg-card px-5 shadow-soft data-[state=open]:shadow-hover` (the item's default bottom border is replaced by the full border). |
| 8 | AccordionTrigger | CHANGE | `text-left text-base font-semibold text-foreground hover:no-underline py-4`. |
| 9 | AccordionContent | CHANGE | `text-sm text-muted-foreground leading-relaxed`. |

## b. Layout
Muted band, narrow centred column, eyebrow + serif heading, then nine separate white rounded cards that expand in place.

## c. Copy (rewrites; all other q/a KEEP as written)
- Item 2: q "How much does a course cost?" — a "Each course has its own price, shown on the course page before you pay. Live class add-ons, where a course offers them, are priced separately."
- Item 5: q "Can Lumora help me prepare for board exams?" — a "Yes. Lessons follow the board syllabus, and mock tests use the board pattern, so you can practise and see which topics need more work."
- Item 3: a "Yes. The AI Teacher can explain concepts and clear doubts in Kannada, Hindi and English. Video lessons are mainly in English." (drops "24/7" duplication; meaning unchanged)
- Item 4: a "The AI Teacher explains a topic step by step from the basics, answers follow-up questions, and can give you practice questions when you ask."
- Item 7: a "Free videos are watched passively. On Lumora you watch a lesson, ask the AI Teacher about the parts you missed, and take practice tests that show where you need more work."
Removed: "₹2,950", "far less than traditional coaching", "Absolutely", "thousands of students have scored 90+", "adaptive learning technology", "something no free resource can offer".

## d. Files Haiku may edit
`src/components/HomepageFAQSection.tsx`; new files under `src/components/redesign/home/` (none required). Do not edit `src/lib/seo/structuredData.ts` (it holds a separate copy of the FAQ for SEO; see the open item reported to the user).

## e. Rule
Change only `className` strings and visible copy. Keep `forwardRef`, props, exports and imports the same. No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
