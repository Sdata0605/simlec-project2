# Learning.tsx redesign spec (Lumora)

Page: `src/pages/Learning.tsx` (routes `/learning/:courseId`, `/learning/:courseId/:subjectId`, also used in free-preview mode via props).

## Hard scope limits
- The video player is NOT redesigned. `<RecordedVideos ... />` and everything it renders (V3/V4/V5 players, `src/components/learning/player/**`, `v3/**`, `v4/**`, `v5/**`, `V3PlayerPage`, `V4PlayerPage`, `V5PlayerPage`) stay exactly as they are. Do not wrap it in anything that changes its width, height, overflow or aspect ratio.
- Tab body components stay untouched: `RecordedVideos`, `AITeachingAssistant`, `NotesTab`, `ImportantNotesTab`, `QuestionsTab`, `SolutionsTab`, `AssignmentViewer`, `DPPTab`, `PaperTestResults`, `DoubtsTab`, `PYQsStudentTab`, `CheckerQuestionsList`, `PurchaseRequiredDialog`, `QuotaExhaustedDialog`, `BottomNav`, `SEOHead`. Only the page chrome around them changes.
- AI behaviour (the `ai-teacher` tab opening the Ask AI overlay, the "presentation ready" gate dialog, `safeNavigate`) stays exactly the same.

## a. Element inventory

### Loading / error states
| Element | Mark | Notes |
|---|---|---|
| Loading skeleton (top bar + sidebar + main) | KEEP | Restyle: `bg-background`, skeletons `rounded-2xl`. |
| "Login Required" card | CHANGE | Copy below. |
| "Access Denied" (not enrolled) card | CHANGE | Copy below. Keep both buttons and their targets. |
| "Course Not Found" card | CHANGE | Copy below. |

### Preview mode (only when `previewMode`)
| Element | Mark | Notes |
|---|---|---|
| Preview banner: Back button, course name, "Free Preview" badge, "Coming Soon" badge or "Buy course" button | CHANGE | Restyle; replace `bg-amber-500 text-white` with `bg-warning text-warning-foreground`. |
| Preview dialogs | KEEP | Untouched components. |

### Shared
| Element | Mark | Notes |
|---|---|---|
| "Content Protected" overlay (`screenProtected`, currently always false) | KEEP | Restyle only. |
| Presentation-ready AlertDialog (title, quoted question, description, "Cancel and leave", "Watch presentation") | CHANGE | Copy below. Keep both handlers byte-for-byte. |
| `ChapterNotes` helper (topic pills + NotesTab, empty state) | CHANGE | Restyle pills, change empty-state copy. |

### Desktop layout
| Element | Mark | Notes |
|---|---|---|
| `SubjectNavigationBar` (Back, book icon, course name chip, subject buttons, "AI Teacher" button) | CHANGE | It lives in `src/components/learning/` which page work may not edit. Build a look-alike `src/components/redesign/Learning/LearningSubjectBar.tsx` with the SAME props interface (`subjects`, `selectedSubjectId`, `onSubjectChange`, `courseName`, `onBack`) and the same click behaviour (back uses `onBack` else `navigate("/my-courses")`; AI Teacher calls `openAskAI({ subjectId, subjectName })` for the current subject). Swap the import in Learning.tsx. Pass exactly the same props. |
| Sidebar expand button (shown when collapsed) | KEEP | Restyle. |
| Sidebar header (subject name + collapse button) | KEEP | Restyle. |
| Chapter accordion (lock icon, "Ch N: title", progress bar) | KEEP | Restyle. |
| "Chapter Content" button inside each chapter (does nothing: `preventDefault`) | KEEP | Restyle as a muted label row, keep the button and its handler. Do not remove (not clearly broken, just inert). |
| "Topics" label + topic buttons (lock / completed / pending icons) | KEEP | Replace `bg-green-100 ... text-green-600 dark:...` with `bg-success/15 text-success`. |
| Sidebar empty states | CHANGE | Copy below. |
| Topic-level tab strip (12 tabs, checker variant 2 tabs) | CHANGE | Restyle and relabel. Keep every `value`. |
| Chapter-level heading "Ch N: title" + "Chapter Level" chip | CHANGE | Copy below. |
| Chapter-level tab strip (11 tabs, checker variant) | CHANGE | Same as topic strip. |
| `CourseWelcomeCards` (shown when nothing selected) | CHANGE | Lives in `src/components/learning/` (not editable, and uses hard-coded yellow/green/pink/teal classes). Build `src/components/redesign/Learning/LearningWelcome.tsx` with the same prop (`courseName: string`) and swap the import. Static grid, no timer needed. |
| `BottomNav` | KEEP | Untouched. |

### Mobile layout (`isMobile`)
| Element | Mark | Notes |
|---|---|---|
| Step 1 header (back, course name, "Select a subject") | CHANGE | Copy below. |
| Step 1 subject grid (thumbnail or book icon, name, chevron) | KEEP | Restyle. |
| Step 2 header (back, subject name, course name) | KEEP | Restyle. |
| Step 2 chapter accordion + topics (same as desktop) | KEEP | Same restyle as desktop; green classes to `success`. |
| Step 2 empty state | CHANGE | Copy below. |
| Step 3 header (back, topic/chapter title, subject, menu button) | KEEP | Restyle. |
| Step 3 left Sheet "Navigate" with tab buttons | CHANGE | Copy below. |
| Step 3 content (`renderTabsContent()`) | KEEP | Untouched content. |
| "Quick Actions" grid (label + desc per tab) | CHANGE | Restyle and recopy. |

Nothing in this page is analytics/tracking/old social links, so nothing is REMOVED.

## b. New layout

General: page background `bg-background`, text `text-foreground`. h1/h2/h3 already pick up the serif display font from index.css; for non-heading display text use `[font-family:var(--font-display)]`. Cards: `rounded-2xl border border-border bg-card shadow-soft`. No `bg-gradient-to-*` with primary fades; use flat theme colours.

### Desktop
1. **Subject bar** (`LearningSubjectBar`): sticky top, `border-b border-border bg-background/95 backdrop-blur`, inner `flex items-center gap-3 px-6 py-3 overflow-x-auto`.
   - Back: ghost button `rounded-full text-muted-foreground hover:text-foreground hover:bg-muted` with ChevronLeft.
   - Divider `h-6 w-px bg-border`.
   - Course name: `h2`-free span `text-base font-semibold [font-family:var(--font-display)] text-foreground truncate max-w-[18rem]`.
   - Subject pills: `rounded-full px-4 h-9 text-sm`; active `bg-primary text-primary-foreground shadow-soft`; inactive `bg-secondary text-secondary-foreground hover:bg-muted border border-border`.
   - Right: "AI Teacher" button `rounded-full bg-accent text-accent-foreground hover:bg-accent/90` with GraduationCap.
2. **Body**: `flex flex-1 overflow-hidden`.
   - **Sidebar** (`w-80`, collapse keeps `w-0`): `border-r border-border bg-card/60`. Header block `flex items-center justify-between mb-4 rounded-2xl bg-secondary px-4 py-3`; subject name `h2 text-lg font-semibold`; collapse button ghost `rounded-full text-accent`.
   - Chapter item: `AccordionItem` `rounded-2xl border border-border bg-card shadow-soft overflow-hidden`; trigger `px-4 py-3 hover:bg-muted/60` (no gradient). Chapter label: small `text-xs font-medium uppercase tracking-wide text-muted-foreground` "Chapter {n}" line above the title `text-sm font-semibold text-foreground`. Progress bar `h-1.5 bg-muted` (indicator inherits `bg-primary`).
   - "Chapter content" row: `w-full justify-start rounded-xl bg-muted/60 text-sm text-muted-foreground`; when the chapter is selected and no topic: `bg-primary text-primary-foreground`.
   - Topics list: `ml-2 pl-3 border-l-2 border-border space-y-1`. Label `text-xs font-semibold uppercase tracking-wide text-muted-foreground`. Topic button `rounded-xl text-sm`; selected `bg-primary text-primary-foreground shadow-soft`; hover `hover:bg-secondary`. Status dot: completed `bg-success/15 text-success`, pending `bg-muted text-muted-foreground` (selected: `bg-primary-foreground/20`), locked `bg-muted text-muted-foreground`.
   - Expand button when collapsed: `absolute left-3 top-3 rounded-full border-border bg-card shadow-soft text-accent hover:bg-secondary`.
   - **Main**: `flex-1 overflow-y-auto p-6 lg:p-8`. Wrap nothing around the tab content except existing `Tabs space-y-4`.
3. **Tab strip** (both topic and chapter): replace the `grid grid-cols-12` with a scrollable pill row so long labels fit:
   `TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-full border border-border bg-muted/70 p-1"`;
   each trigger `className="shrink-0 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-soft"`. Checker variant: same classes, two triggers.
   The "AI Teacher" trigger may get `data-[state=active]:bg-accent` (it never stays active, it opens the overlay).
4. **Chapter heading** (chapter level): `flex items-center gap-3 mb-2`; `h2 text-2xl font-semibold` "Chapter {n}: {title}"; chip `rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground`.
5. **Welcome** (`LearningWelcome`, nothing selected): centred `max-w-4xl mx-auto py-10`. Heading `h2 text-3xl` + muted subline. Below, `grid gap-4 sm:grid-cols-2 lg:grid-cols-3` of tip cards (`rounded-2xl border border-border bg-card p-5 shadow-soft`), each with an icon tile `h-10 w-10 rounded-xl bg-secondary text-accent grid place-items-center`, and a one-line tip `text-sm text-foreground`. One card (the "start here" tip) uses `bg-primary text-primary-foreground` with icon tile `bg-primary-foreground/20`.
6. **AlertDialog**: content `rounded-2xl`; quoted question block `rounded-xl bg-muted p-3 text-sm italic text-foreground`; action button default (primary), cancel outline.

### Mobile
- Sticky headers: `bg-background/95 backdrop-blur border-b border-border px-4 py-3`; back button ghost `rounded-full`; title `h1 text-lg font-semibold truncate`; subline `text-xs text-muted-foreground`.
- Subject grid: `p-4 grid grid-cols-2 gap-3`; tile `rounded-2xl border border-border bg-card p-4 shadow-soft active:scale-95`; fallback icon tile `h-12 w-12 rounded-xl bg-secondary text-accent`; thumbnail `rounded-xl`.
- Chapters: same item styling as desktop sidebar.
- Sheet "Navigate": `SheetContent` `w-[280px] p-0 bg-card`; active item `variant="default"` (primary) `rounded-xl`, others ghost `rounded-xl`.
- Quick actions: heading `h3 text-base font-semibold text-foreground` (not muted); grid `grid-cols-2 gap-3`; tile `rounded-2xl border p-4`; active `border-primary bg-primary/10`, icon tile `bg-primary text-primary-foreground`; inactive `border-border bg-card hover:bg-secondary`, icon tile `bg-secondary text-accent`. Fix the invalid `h-4.5 w-4.5` icon class to `h-5 w-5`.

### Error / state cards
Centre in `min-h-screen bg-background grid place-items-center p-4`. Card `max-w-md rounded-2xl border-border shadow-soft`, `p-8 text-center`. Icon tile `mx-auto mb-4 h-14 w-14 rounded-2xl grid place-items-center`: login `bg-secondary text-accent`, not-enrolled `bg-primary/10 text-primary`, not-found `bg-muted text-muted-foreground`. Title `h2 text-2xl font-semibold`. Buttons `rounded-full`.

### Preview banner
`sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border`. Back link `text-accent`. Course name semibold. "Free preview" badge `bg-secondary text-secondary-foreground rounded-full`. "Coming soon" badge `bg-warning text-warning-foreground rounded-full`. Buy button `rounded-full` primary.

## c. Copy changes

| Where | Old | New |
|---|---|---|
| Login card title | Login Required | Log in to keep learning |
| Login card text | Please login to access your courses. | Your lessons, notes and practice are waiting. Log in to open this course. |
| Login button | Login / Sign Up | Log in or sign up |
| Not enrolled title | Access Denied | This course isn't unlocked yet |
| Not enrolled text | You are not enrolled in this course. Please enroll to access the learning content. | You're not enrolled in this course. Enrol to open its lessons, notes and practice. |
| Not enrolled buttons | My Courses / Browse Programs | My courses / Browse programs |
| Not found title | Course Not Found | We couldn't find this course |
| Not found text | The course you're looking for doesn't exist. | The link may be old or the course may have moved. |
| Not found button | Go to My Courses | Go to my courses |
| Preview badge | Free Preview | Free preview |
| Preview badge | Coming Soon | Coming soon |
| Preview button | Buy course | Get this course |
| Protected overlay | Content Protected | Content hidden while you're away |
| Sidebar header fallback | Select Subject | Pick a subject |
| Chapter row label | Chapter Content | Whole chapter |
| Topics label | Topics | Topics (keep) |
| No topics | No topics available | No topics here yet |
| Sidebar empty (subject chosen) | No chapters available for this subject | No chapters in this subject yet. Check back soon. |
| Sidebar empty (no subject) | Select a subject to view chapters | Pick a subject above to see its chapters. |
| Chapter accordion title | Ch {n}: {title} | small label "Chapter {n}" + title on its own line |
| Chapter heading (main) | Ch {n}: {title} | Chapter {n}: {title} |
| Chapter chip | Chapter Level | Whole chapter |
| Tab: videos | Classes | Lessons |
| Tab: notes | Notes | Notes |
| Tab: important-notes | Important Notes | Key notes |
| Tab: ai-assistant | AI | Ask AI |
| Tab: ai-teacher | AI Teacher | AI Teacher |
| Tab: all-questions / questions | Questions | Questions |
| Tab: solutions | Solutions | Solutions |
| Tab: assignments | Assignments | Assignments |
| Tab: dpp | DPP | Daily practice |
| Tab: my-results | Results | My results |
| Tab: doubts | Doubts | Doubts |
| Tab: pyqs | PYQ's | Past papers |
| Mobile step 1 subline | Select a subject | Pick a subject to start |
| Mobile step 2 empty | No chapters available for this subject | No chapters in this subject yet. Check back soon. |
| Mobile step 3 title fallback | Content | Your lesson |
| Mobile chapter title in header | Ch {n}: {title} | Chapter {n}: {title} |
| Sheet title | Navigate | Jump to |
| Quick actions heading | Quick Actions | More for this lesson |
| Quick action descs (ONLY the inline array inside the "Quick Actions" JSX grid; do NOT touch the `mobileQuickActions` useMemo, it feeds the player) | Ask a question, get slides / Ask AI, talk to your teacher / Read topic notes / Generated revision notes / Browse Q&A / Watch answers / View your tasks / Daily Practice Problems / Ask lecture doubts / Previous year questions | Ask a question, get a slide answer / Talk it through with your AI teacher / Read the notes for this topic / Short notes for quick revision / Practise questions on this topic / See worked answers / Your homework for this topic / Today's practice set / Ask about anything in the lesson / Questions from past exams |
| Labels in Sheet and Quick actions | same as tab labels | use the new tab labels above |
| Dialog title | Your presentation is ready | Your answer is ready to watch |
| Dialog text | Do you want to watch it now? Leaving will discard the ready answer. | Watch it now? If you leave, this answer will be lost. |
| Dialog cancel | Cancel and leave | Leave anyway |
| Dialog action | Watch presentation | Watch now |
| ChapterNotes empty title | Notes not available yet | No notes for this chapter yet |
| ChapterNotes empty text | This chapter doesn't have any topics with published notes. | Notes appear here once a topic in this chapter has them. |
| Welcome heading | Welcome to {courseName}! | Welcome to {courseName} |
| Welcome subline | Here's what you can do here | Pick a chapter on the left to start. Here's what's inside: |
| Welcome tips (6 cards) | (rotating 10 tips) | 1 "Watch lessons at your own pace. Pause and rewind any time." 2 "Read the notes, or the key notes for quick revision." 3 "Stuck? Ask AI and get the answer as slides." 4 "Practise with questions, solutions and daily practice sets." 5 "Try past papers to get a feel for the real exam." 6 (primary card) "Start here: choose a chapter from the sidebar." |

SEO: keep `SEOHead` title/description as they are.

## d. Files Haiku may edit
- `src/pages/Learning.tsx`
- New files only under `src/components/redesign/Learning/` (planned: `LearningSubjectBar.tsx`, `LearningWelcome.tsx`).

Must NOT edit: `src/components/ui/**`, `Header.tsx`, `Footer.tsx`, `SmartHeader.tsx`, `MegaMenu.tsx`, `src/index.css`, `tailwind.config.ts`, anything in `src/components/learning/**` (including the original `SubjectNavigationBar.tsx` and `CourseWelcomeCards.tsx`), any player folder or `V3/V4/V5PlayerPage.tsx`, any hook.

## e. Rules for Haiku
- Change only JSX structure, class names and copy. Keep all hooks, state, effects, data fetching, routing, props, exports and logic exactly the same. That includes the content-protection effect, the `console.log` diagnostics, `handleTabChange`, `safeNavigate`, `blocker`, `mobileQuickActions` values/icons, `isSslcKarnatakaMaths`, every `TabsTrigger value` and every `TabsContent`.
- Every prop passed to `RecordedVideos`, `AITeachingAssistant` and the other tab components stays identical. Do not add wrappers that change their size.
- The only import changes allowed: swap `SubjectNavigationBar` for `LearningSubjectBar` and `CourseWelcomeCards` for `LearningWelcome` (same props), and add/remove lucide icons used purely for decoration.
- No hard-coded purple, green, blue, amber, pink, teal colour classes. Use theme tokens (`primary`, `accent`, `secondary`, `muted`, `success`, `warning`, `destructive`, `border`, `card`, `background`, `foreground`).
