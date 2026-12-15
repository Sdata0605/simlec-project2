# Support (src/pages/Support.tsx) — route /support

Tokens: `_lumora-tokens.md`. Hero component: `info-_shared-InfoHero.md` (optional here; see layout).

**All logic stays exactly as is:** every `useState`, `useEffect`, `useRef` (`chatPanelRef` must stay on the same two divs), the hooks `useSupportFAQs`, `useSearchFAQs`, `useSupportArticles`, `useUserArticleFeedback`, `useSubmitArticleFeedback`, `useSupportAssistant`, `supabase` calls, `loadTicketMessages`, `handleStartChat`, `handleResolve`, `handleEscalate`, `handleBackToFAQs`, `handleFeedback`, the `visibleFaqs`/`hasMoreFaqs` maths, the article markdown-line renderer branches, all `navigate(...)` targets and every prop passed to the support components. The ticket form fields and submit logic (in `SupportTicketForm`) stay exactly. Only layout and visible copy change.

## a. Elements — page

| # | Element | Mark | Notes |
|---|---|---|---|
| 1 | `ICON_MAP`, `getArticleIcon` | KEEP | |
| 2 | `SEOHead` + FAQ schema text | KEEP | Copy unchanged (it is search-engine data). |
| 3 | `Header`, `Footer`, `BottomNav`, `pb-20 md:pb-0` | KEEP | |
| 4 | Hero section (Go Back button, chip, h1, subtitle, `SupportFAQSearch`) | CHANGE | Restyle as HERO band; keep the Go Back button and the search inside it. |
| 5 | Main `Tabs` (Articles / FAQs / My Tickets) | CHANGE | Restyle TabsList as a pill bar. Labels change. |
| 6 | Articles tab: loader, grid of Collapsible cards, rendered article body, helpful Yes/No, Show less | CHANGE | Restyle only. Yes/No button `variant` logic stays. |
| 7 | FAQs tab: chat view (Back to FAQs + `SupportChat`) | CHANGE | Restyle back button. |
| 8 | FAQs tab: category pills, FAQ heading, `SupportFAQs`, See more / Show less | CHANGE | Restyle + copy. |
| 9 | `Separator` before chat section | KEEP | |
| 10 | "Still need help?" chat section + login-required card | CHANGE | Restyle + copy. |
| 11 | Tickets tab: chat view, form + list, login-required card | CHANGE | Restyle + copy. |

## b. Layout — page

1. Hero `<section>` → HERO + `rounded-b-3xl md:rounded-none`; inner `container mx-auto max-w-6xl px-4 md:px-6 py-8 md:py-14`. Go Back: `Button variant="ghost"` + `rounded-full -ml-2 mb-4 gap-2 text-muted-foreground hover:text-foreground hover:bg-card`. Title block `text-center max-w-3xl mx-auto mb-6`: EYEBROW (no chip, no HelpCircle icon needed — keep the icon element but put it inline before the eyebrow text at `h-4 w-4`), H1, BODY `text-base mt-3`. Then `SupportFAQSearch`. (Do not use `InfoHero` here: the back button and search make it different.)
2. Body `container mx-auto max-w-6xl px-4 md:px-6 py-6 md:py-10`; `Tabs` keeps `max-w-4xl mx-auto`.
3. `TabsList` → `grid w-full grid-cols-3 mb-6 md:mb-8 h-auto rounded-full bg-secondary p-1`; each `TabsTrigger` add `rounded-full py-2 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-soft`.
4. Article card: `Card` → CARD-HOVER; icon box `p-2 bg-primary/10 rounded-lg` → ICON-TILE; CardTitle H3 `sm:text-lg`; "Read more" `text-primary text-sm font-medium`. Expanded body: `Separator` `bg-border`; `## ` heading `text-xl font-semibold mt-6 mb-3 text-foreground border-b border-border pb-2`; `### ` `text-base font-semibold`; list markers `text-primary`; paragraphs BODY `text-base leading-relaxed`. Feedback row inside CARD-QUIET `p-4 mt-4`; Yes/No buttons add `rounded-full`. Show less: ghost `rounded-full`.
5. FAQs: category row unchanged position. FAQ heading row: BookOpen `text-accent`, H2. See more: BTN-SECONDARY; Show less: ghost `rounded-full`.
6. Chat section heading: chip → CHIP (keep MessageSquare `h-4 w-4`); H2; BODY. Login-required cards (both tabs): EMPTY pattern (CARD `p-10 text-center`, icon in ICON-TILE `mx-auto mb-4 h-12 w-12`, H3, BODY, BTN-PRIMARY).
7. Back-to buttons in chat views: ghost `rounded-full gap-2`.

## c. Copy — page

| Where | Old | New |
|---|---|---|
| Back button | Go Back | Back |
| Eyebrow | Help Center | Help centre |
| H1 | How can we help you? | How can we help? |
| Subtitle | Search our FAQs or chat with our AI assistant for quick answers | Search the answers below, read a guide, or chat with our assistant. |
| Tab labels | Articles / FAQs / My Tickets | Guides / FAQs / My tickets |
| Read more | Read more | Read guide |
| Feedback question | Was this article helpful? | Did this guide help? |
| Feedback buttons | Yes (n) / No (n) | unchanged |
| Show less (article) | Show less | Close guide |
| FAQ heading | Frequently Asked Questions / Search Results for "{searchTerm}" | Common questions / Results for "{searchTerm}" |
| See more | See More ({n} more) | Show {n} more |
| Show less (faqs) | Show Less | Show fewer |
| Back to FAQs | Back to FAQs | Back to questions |
| Chip | Still need help? | Still stuck? |
| Chat H2 | Chat with our AI Assistant | Chat with our assistant |
| Chat body | Our AI can help with account, payment, technical, and course-related support questions. | It can help with your account, payments, technical problems and course access. If it can't, it passes you to our team. |
| Login card (FAQs) H3/body/button | Login Required / Please log in to start a support conversation / Log In to Continue | Log in to chat / Log in so we can see your account and help faster. / Log in |
| Back to My Tickets | Back to My Tickets | Back to my tickets |
| Login card (tickets) H3/body/button | Login Required / Please log in to view your support tickets / Log In | Log in to see your tickets / Your conversations with support appear here once you log in. / Log in |

Note: the chat body line "passes you to our team" describes the existing Escalate flow (`escalateTicket`); keep it only if that flow stays on the page (it does).

## Components used only by this page (edit in place, className + copy only)

All six are imported only by `Support.tsx`. Keep their props, interfaces, state, queries, `FAQ_CATEGORIES`/`TICKET_CATEGORIES` values, `statusConfig` keys/variants and exports.

| File | Changes |
|---|---|
| `src/components/support/SupportFAQSearch.tsx` | Input: `pl-12 h-11 sm:h-12 rounded-full bg-card border-border shadow-soft text-sm sm:text-base`. Placeholder: "Search for an answer, e.g. reset password, payment, certificate". |
| `src/components/support/SupportCategoryTabs.tsx` | Trigger className → `flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary`. No copy change (labels come from the hook). |
| `src/components/support/SupportFAQs.tsx` | Skeleton `h-16 w-full rounded-2xl`. Empty text wrapper → CARD-QUIET `p-8 text-center text-sm text-muted-foreground`; copy: search → `No answers matched "{searchTerm}". Try other words, or chat with our assistant.`; category → "Nothing in this category yet." AccordionItem → `rounded-2xl border border-border bg-card px-4 md:px-5 shadow-soft data-[state=open]:shadow-hover transition-shadow` (drop `hover:bg-accent/50`). Badge → CHIP classes (`bg-secondary text-secondary-foreground rounded-full`). |
| `src/components/support/SupportChat.tsx` | `Card` add `rounded-2xl border-border shadow-soft overflow-hidden`. Header `border-b border-border`; Bot icon `text-accent`. Title "AI Support Assistant" → "Support assistant". Empty greeting: icon `text-accent/50`; "Hello! I'm here to help." → "Hi! How can I help?"; sub line → "Ask about logging in, payments, course access or anything else on the platform." Bubbles `rounded-2xl`; user bubble keep `bg-primary text-primary-foreground`; assistant `bg-muted`. Input bar `border-t border-border`; Input `rounded-full`; send Button `rounded-full`. Placeholder "Type your message..." → "Type a message…". |
| `src/components/support/SupportTicketForm.tsx` | `Card` → CARD; icon `text-primary`. Title "Start a New Conversation" → "Start a conversation"; description → "Can't find the answer? Tell us what's wrong and our assistant will pick it up." Labels: "Category *" / "Subject *" / "Describe your issue *" → "Topic *" / "Subject *" / "What happened? *". Placeholders: "Select issue type" → "Choose a topic"; "Brief description of your issue" → "A short summary"; long → "Share the details, the steps you tried and any error you saw…". Button BTN-PRIMARY; "Starting..." / "Start Chat" → "Starting…" / "Start chat". Inputs/SelectTrigger/Textarea add `rounded-xl`. **Do not touch `TICKET_CATEGORIES`, the validation, or `handleSubmit`.** |
| `src/components/support/SupportTicketList.tsx` | `Card` → CARD; header title "My Support Tickets" → "Your tickets" (both places); icon `text-primary`. Row → `flex items-center justify-between rounded-xl border border-border p-3 hover:bg-secondary transition-colors`. Skeletons `rounded-xl`. "View" button: ghost `rounded-full` text "Open". Status labels: keep as is. |

Out of scope: `src/components/support/SupportFeedbackButtons.tsx` (also used by `SalesAssistant/SupportChatTab.tsx`). It still has green/orange classes; leave it for the shared-component pass.

## d. Files Haiku may edit
- `src/pages/Support.tsx`
- The six component files listed above (className + copy only).
- Nothing under `src/hooks/**`, `src/components/ui/**`, `SupportFeedbackButtons.tsx`.

## e. Rules
- Change only className strings and visible copy. Keep hooks, state, refs, props, data, queries, routes, exports and imports the same (no new imports needed on this page).
- Theme colour names only; `prose dark:prose-invert` classes may stay.
