# About Lumora Q&A cards (src/components/AISearchContentSection.tsx)

Tokens: `_lumora-tokens.md` + HOME tokens in `home-Index.md`.

## a. Elements

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `sections` array (4 items: icon, question, answer, bullets, link) | CHANGE copy only | Keep 4 items, same keys, same icons, same link hrefs (`/programs`, `/about`, `/programs`, `null`). |
| 2 | Root section | CHANGE | `py-14 md:py-20 bg-muted/50 border-y border-border`. |
| 3 | Container | CHANGE | WRAP. |
| 4 | Grid | CHANGE | `grid md:grid-cols-2 gap-5 lg:gap-6`. |
| 5 | `<article>` | CHANGE | CARD + `p-5 md:p-6 lg:p-7 flex flex-col`. |
| 6 | Icon tile | CHANGE | ICON-TILE (`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary`), icon `w-5 h-5`. Alternate items 2 and 4 (index 1, 3) may stay coral; no logic change, all coral. |
| 7 | h2 per card | CHANGE class | `text-lg lg:text-xl font-semibold text-foreground` (stays an h2 for SEO). |
| 8 | Answer p | CHANGE | `text-sm md:text-base text-muted-foreground leading-relaxed mb-4`. |
| 9 | Bullet list | CHANGE | `space-y-2 mb-5`; li `flex items-start gap-2.5 text-sm text-foreground/85`; the "✓" span `mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent`. |
| 10 | Link | CHANGE | `mt-auto inline-flex items-center text-sm font-medium text-primary hover:underline underline-offset-4`. Keep `onClick` scroll and `to`. |

## b. Layout
Muted band, 2x2 grid of white rounded cards. Each card: coral icon tile beside the serif question, a muted paragraph, three teal-tick bullets, and a coral text link pinned to the bottom.

## c. Copy (replace each string)

1. question "What is Lumora?"
   answer "Lumora is an online learning platform for students preparing for SSLC, PUC, NEET and JEE. It brings together live classes, recorded lessons, mock tests and an AI Teacher you can ask doubts."
   bullets: "Ask the AI Teacher in Kannada, Hindi or English", "Chapter-wise video lessons that follow the board syllabus", "Mock tests in the exam pattern"
   link "Explore all courses →"
2. question "How does Lumora help you learn?"
   answer "After each practice test you see which topics need more work. The AI Teacher then explains those topics step by step, starting from the basics."
   bullets: "See weak topics after each test", "Practice papers in the board pattern", "Step-by-step answers to your doubts"
   link "About Lumora →"
3. question "Who is Lumora for?"
   answer "Students preparing for SSLC (Class 10), PUC or Class 12 boards, and entrance exams such as NEET and JEE. Courses for other streams are listed as they open."
   bullets: "SSLC and PUC board students", "NEET and JEE aspirants", "Students who want extra practice at home"
   link "Find your course →"
4. question "Why learn with an AI Teacher?"
   answer "Coaching classes run on fixed timings. With Lumora you can watch a lesson, ask the AI Teacher a doubt and take a practice test whenever it suits you, at your own pace."
   bullets: "Learn at home, no travel needed", "Ask a doubt whenever you are stuck", "Practise as often as you like"
   link: null (unchanged)

Removed claims: "India's first", "₹2,950/year", "₹50,000–₹2,00,000", "99% lower cost", "classroom of 50+ students", "analyzes your performance after every question", UPSC/banking/working professionals.

## d. Files Haiku may edit
`src/components/AISearchContentSection.tsx`; new files under `src/components/redesign/home/` (none required).

## e. Rule
Change only `className` strings and visible copy. Keep hooks, props, data shape, routes, exports and imports the same. No hex or raw colour classes. Run `npx tsc --noEmit -p tsconfig.app.json` and `npm run build`.
