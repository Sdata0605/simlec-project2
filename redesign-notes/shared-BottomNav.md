# shared: BottomNav (src/components/mobile/BottomNav.tsx)

## Importers (high impact: 35 files)
- src/components/mobile/MobileLayout.tsx
- src/components/payment/PaymentStatusViews.tsx
- src/pages: AITutorial, Auth, Cart, Checkout, ContactUs, Enroll, ExploreByGoal, ForgotPassword, Forum, ForumCategory, ForumGroupChat, ForumPost, Index, LanguageTopup, Learning, Live, MobileReels, MyCourses, MyNotesChapters, MyNotesCourses, MyNotesSubjects, MyRewards, PrivacyPolicy, Profile, ProgramDetail, Programs, Recordings, SeoLanding, StudentDashboard, SubjectDetail, Support, TermsAndConditions, WatchRecording

Check MobileReels after the change: the bar becomes bg-card over a black reel feed, which is intended.

## Colour classes -> replacement
| Line | Old | New |
|---|---|---|
| 30 nav | `fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 md:hidden shadow-lg` | `fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur border-t border-border z-50 md:hidden shadow-soft` |
| 48-51 centre circle | `shadow-lg`; active `bg-primary`; inactive `bg-primary hover:bg-primary` | `shadow-soft`; active `bg-primary`; inactive `bg-primary hover:bg-primary/90` |
| 53 centre icon | `text-white` | `text-primary-foreground` |
| 66-68 link | active `text-primary`; inactive `text-gray-400 hover:text-gray-600` | active `text-primary`; inactive `text-muted-foreground hover:text-foreground` |

## Copy
No SimpleLecture copy or old contact details. The `slStayHome` sessionStorage key is logic, not copy: keep it.

## Rule
Only className strings and visible copy may change. Logic, navItems, auth handling, props, exports, types and JSX structure stay exactly the same. Tokens: see `_lumora-tokens.md`.
