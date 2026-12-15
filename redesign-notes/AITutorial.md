# AITutorial.tsx redesign spec (Lumora)

Page: `src/pages/AITutorial.tsx` (route `/ai-tutorial/:topicId`, marked noindex). It is a static demo page: the "player" is a black box with a play icon, the transcript, Ask AI input and related cards are hard-coded, and nothing is fetched. Behaviour stays as it is (no new wiring); only layout, colours and copy change.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| `SEOHead` | KEEP | Untouched. |
| `SmartHeader` | KEEP | Untouched shared component. |
| Back bar: "Back to Learning" link to `/learning` | CHANGE | Copy only. Note: `/learning` has no route (only `/learning/:courseId`); do NOT change the target (routing is out of scope), flag it to the owner. |
| Title "Physical Quantities" + subline "Chapter 1: Units and Measurements • Physics" | KEEP | Demo content, keep text, restyle. |
| Video placeholder card (black `aspect-video` box, PlayCircle, time "00:00 / 30:00", "Speed: 1x", "Quality: 720p") | KEEP | This stands in for a player: keep the box, its `aspect-video`, and its inner controls as they are in structure. Only swap `bg-black` for `bg-foreground` and `text-white` for `text-background`, and restyle the control strip. Keep the button text. |
| Tabs: Transcript / Ask AI / Related Concepts | CHANGE | Restyle, relabel. |
| Transcript lines (3 time-stamped lines) | KEEP | Demo text unchanged; restyle rows. |
| Ask AI card (icon, heading, description, "Try asking" hint, input, Ask button) | CHANGE | Restyle + copy. The raw `<input>` gets theme classes. Still not wired (behaviour unchanged). |
| Related concept cards (SI Units, Dimensional Analysis) | KEEP | Demo text; restyle. |
| Action buttons: Mark as Complete / Next Topic / Practice Questions | CHANGE | Copy + restyle. No handlers exist; do not add any. |
| `Footer`, `BottomNav` | KEEP | Untouched. |

Nothing is REMOVED.

## b. New layout
- Wrapper: `min-h-screen bg-background pb-20 md:pb-0`.
- Back bar: `border-b border-border bg-card/60`; inner `container mx-auto px-4 py-3`; button ghost `rounded-full text-muted-foreground hover:text-foreground hover:bg-muted`.
- Main: `container mx-auto px-4 py-6 md:py-10`, inner `max-w-5xl mx-auto space-y-6`.
- Title block: small eyebrow `text-xs font-semibold uppercase tracking-wide text-accent` showing the subline text ("Chapter 1: Units and Measurements • Physics") ABOVE the title, then `h1 text-3xl md:text-4xl font-semibold text-foreground`.
- Player placeholder card: `Card overflow-hidden rounded-2xl border-border shadow-soft`. Box `aspect-video bg-foreground flex items-center justify-center`; icon `text-background opacity-80 hover:opacity-100`. Control strip `p-3 md:p-4 bg-card border-t border-border`; time `font-mono text-xs md:text-sm text-muted-foreground`; buttons `rounded-full` outline.
- Tabs: `TabsList className="h-auto rounded-full bg-muted/70 p-1 border border-border"`, triggers `rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground`.
  - Transcript card: `rounded-2xl border-border bg-card p-4 md:p-6 shadow-soft max-h-[400px] overflow-y-auto`; each row `rounded-xl p-3 hover:bg-secondary cursor-pointer`; timestamp `font-mono text-sm text-accent mr-3`.
  - Ask AI card: `rounded-2xl border-border bg-card p-6 shadow-soft`. Icon tile `h-10 w-10 rounded-xl bg-secondary text-accent grid place-items-center`. Heading `h3 text-lg font-semibold`. Hint box `rounded-xl bg-muted p-4 text-sm`. Input `flex-1 rounded-full border border-input bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring`. Button `rounded-full` primary.
  - Related: `grid md:grid-cols-2 gap-4`; card `rounded-2xl border-border bg-card p-5 shadow-soft hover:shadow-hover transition-shadow cursor-pointer`; title `h4 font-semibold` ; text muted.
- Actions row: `flex flex-col sm:flex-row gap-3`. First button primary `rounded-full`; the other two outline `rounded-full border-border`.

## c. Copy changes
| Old | New |
|---|---|
| Back to Learning | Back to my lessons |
| Tab "Transcript" | Transcript |
| Tab "Ask AI" | Ask AI |
| Tab "Related Concepts" | Related topics |
| Ask AI About This Video | Ask about this lesson |
| Get instant answers about the concepts explained in this video | Stuck on an idea from the video? Ask and get a quick answer. |
| Try asking: "What are scalar and vector quantities?" | Try: "What are scalar and vector quantities?" |
| Placeholder "Type your question..." | Type your question |
| Ask | Ask |
| Mark as Complete | Mark as done |
| Next Topic | Next topic |
| Practice Questions | Practise questions |

Keep the demo title, subline, transcript lines, "00:00 / 30:00", "Speed: 1x", "Quality: 720p", and the two related-topic cards as they are (no new numbers).

## d. Files Haiku may edit
- `src/pages/AITutorial.tsx`
- New files only under `src/components/redesign/AITutorial/` (none needed).

Must NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, any player component.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same (`useState('00:00')`, the `Link to="/learning"`, `defaultValue="transcript"`, tab values).
- Do not add handlers to the input, Ask button or action buttons.
- No hard-coded purple, green, blue, black or white colour classes; use theme tokens.
