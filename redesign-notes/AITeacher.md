# AITeacher.tsx redesign spec (Lumora)

Page: `src/pages/AITeacher.tsx` (routes `/aiteacher`, `/aiteacher-1-to-1`).

## Finding
This page renders nothing. On mount it calls `navigate("/", { replace: true, state: { askAI: { subjectName } } })` and returns `null`. The AI Teacher chat is shown by the Ask AI overlay that `App.tsx` (AskAILayer / `src/lib/askAIStore.ts`) opens on the home page. There is no visible element to restyle here.

## a. Element inventory
| Element | Mark | Notes |
|---|---|---|
| (none, returns `null`) | - | Redirect only. |

## b. New layout
None. Do not add any UI (a flash of UI before the redirect would look broken).

## c. Copy changes
None. The code comment may stay as is.

## d. Files Haiku may edit
- None for this page. Leave `src/pages/AITeacher.tsx` untouched.
- The visible AI Teacher chat lives in the Ask AI overlay and `src/components/aiteacher/**` (ChatMode, VoiceMode, Cards, QuizCard, Markdown, AITeacherFab, AITeacherPromo, AITeacherShowcase). Those are NOT in this batch's editable list; restyling them needs a separate spec and approval.

## e. Rules for Haiku
- Do not change this file. Keep the redirect, the `subject` query param handling and the `askAI` navigation state exactly as they are.
