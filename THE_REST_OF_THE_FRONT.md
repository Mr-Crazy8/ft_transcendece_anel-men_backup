# THE_REST_OF_THE_FRONT.md

**Plan for the remaining frontend pages — Feed, Explore, Create Post, Post Detail, the AI verification flow, and 404.**

- **Date:** 2026-11-20
- **Branch:** `anel-men` · **HEAD at time of writing:** `3d8a6afa`
- **Scope:** frontend-only. No backend work in this phase.
- **Source of truth:** `~/Desktop/ft_transcendece_ui/` (git `Mr-Crazy8/ft_transcendece_ui`, commit `62d3c1f`).
- **Data:** **mock data** under `frontend/src/data/`. The real endpoints come later (see §12).

---

## 0. Ground rules (read first)

1. **You type the code.** This document is a spec, not a patch. The assistant hands over each file; you paste it into your Codespace.
2. **Mock data only.** No page calls the network in this phase. Every list is fed from `frontend/src/data/`.
3. **Split aggressively.** If a component can be broken into smaller, single-purpose components, do it. A 200-line component is a bug, not a feature.
4. **Never repeat a component.** If two pages need the same visual unit, it becomes a shared component in §6 and both pages import it. New page-specific folders are only for things that genuinely differ.
5. **One direction of dependency:** `pages → components → ui`. A `ui/` atom never imports a `page` or a `post` component.
6. **Normalize every mockup to one design system.** The eight mockups ship with eight slightly different palettes and even different serif fonts. We use the single `DESIGN.md` system (§3) everywhere. Do **not** copy the mockups' raw hexes.

---

## 1. What we are building (the eight mockups)

| Mockup folder | Page | Shell | What it is |
|---|---|---|---|
| `YOUR_FEED_PAGE` | Your Feed | app shell | Title + compose row + Curated/Following/Discussions tabs + filtered article list |
| `EXPLORE_PAGE` | Explore | app shell | "Follow your curiosity." + topic pills + "Ideas worth your attention" list |
| `CREATE_A_POST_PAGE` | Create a Post | app shell | Editor: back link · draft-saved · topic select · Save draft · Publish; serif title, toolbar, body |
| `POST_DETAIL_PAGE` | Post Detail | app shell | Article (category, verified author, Follow) + Discussion (composer, count, nested replies) |
| `AI_INTERVIEW_PAGE` | AI Interview | **standalone** | STEP 2 OF 3 · QUESTION 01 OF 05 · progress bar · question · textarea · Next question |
| `AI_VERIFICATION_PENDING_PAGE` | Verification Pending | **standalone** | Centered "Verification in review" + amber pill + Back to home |
| `AI_VERIFICATION_SUCCESS_PAGE` | Verification Success | **standalone** | Verified avatar + "You're verified." + Enter your feed |
| `404_ERROR_PAGE` | Not Found | app shell | "404 · Discourse interrupted" |

Two shells exist:

- **App shell** = the existing `TopNavbar` + `Sidebar`, already owned by `App.tsx`. Pages in the app shell render **content only**; they never re-draw the navbar or sidebar.
- **Standalone shell** = the "NexusLink" header + footer from the three AI-flow mockups. Built once as `NexusShell` (§6) and used by Interview / Pending / Success.

---

## 2. Why the → (design system)

`~/Desktop/ft_transcendece_ui/*/DESIGN.md` is identical in every folder and matches the existing components (`Sidebar`, `TopNavbar`, chat, notifications). The `code.html` files do **not** match it — they use `#0c0d12`, `#0e0f13`, `#090a0d`, `#0f1015`, and Instrument Serif / Playfair Display. We standardize on `DESIGN.md`:

| Token | Hex | Utility (after §3) |
|---|---|---|
| Canvas | `#0E0F13` | `bg-canvas` |
| Surface low | `#14151C` | `bg-surface-low` |
| Surface high | `#1A1B22` | `bg-surface-high` |
| Border | `#2A2B35` | `border-line` |
| Border strong | `#3E404F` | `border-line-strong` |
| Ink | `#F4F4F7` | `text-ink` |
| Ink muted | `#9E9EA7` | `text-ink-muted` |
| Ink subtle | `#5D5E6B` | `text-ink-subtle` |
| Primary | `#6C63FF` | `bg-primary` / `text-primary` |
| Primary hover | `#7F77FF` | `hover:bg-primary-hover` |
| Secondary | `#9B8BFF` | `text-secondary` |
| Verified emerald | `#38E8A0` | `text-verified` |
| Corner radius | `10px` | `rounded-card` |

Fonts: **Newsreader** (serif — headlines, titles) + **Inter** (sans — everything else). Micro-headers/eyebrows: Inter, uppercase, tracking `0.08em–0.1em`, `text-ink-subtle`.

---

## 3. Foundation (do this before any page)

### 3.1 `frontend/index.html`

Replace the `<head>` so Google Fonts load and the title is right:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FD Transcendence</title>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### 3.2 `frontend/src/index.css`

Replace entirely:

```css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", Georgia, "Times New Roman", serif;

  --color-canvas: #0e0f13;
  --color-surface-low: #14151c;
  --color-surface-high: #1a1b22;
  --color-line: #2a2b35;
  --color-line-strong: #3e404f;

  --color-ink: #f4f4f7;
  --color-ink-muted: #9e9ea7;
  --color-ink-subtle: #5d5e6b;

  --color-primary: #6c63ff;
  --color-primary-hover: #7f77ff;
  --color-secondary: #9b8bff;
  --color-verified: #38e8a0;

  --radius-card: 10px;
}

@layer base {
  html {
    color-scheme: dark;
  }
  body {
    background-color: var(--color-canvas);
    color: var(--color-ink);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
  }
}
```

`frontend/src/App.css` is an unused duplicate (`@import "tailwindcss"`) — **delete it** in this step (nothing imports it).

> After 3.1 + 3.2, run `npm run dev` and confirm existing Chat/Notifications still look normal. These tokens are additive; no existing file changes.

---

## 4. Final directory structure

```
frontend/src/
  index.css                      (rewritten in §3.2)
  router.ts                      (hash router – §8)
  types/
    posts.ts                     (post/comment/topic/verification types – §7)
  data/
    mockPosts.ts                 (feed + explore articles)
    mockTopics.ts                (topic list + counts)
    mockComments.ts              (discussion thread)
    mockVerification.ts          (interview questions + step copy)
  components/
    ui/                          ATOMS  (shared by everything)
      Avatar.tsx                 (revive – currently commented out)
      VerifiedBadge.tsx
      TopicPill.tsx
      CategoryLabel.tsx
      MetaRow.tsx
      Button.tsx
      IconButton.tsx
      StatusPill.tsx
      PageTitle.tsx
      SectionHeader.tsx
      ProgressBar.tsx
      CenteredStatus.tsx
      Tabs.tsx
      PageContainer.tsx
    layout/
      NexusShell.tsx
      NexusHeader.tsx
      NexusFooter.tsx
    post/
      PostCard.tsx
      PostActions.tsx
      AuthorBlock.tsx
      ArticleHeader.tsx
      ArticleBody.tsx
      ArticleBlocks.tsx          (Paragraph / Heading / Quote)
    discussion/
      DiscussionSection.tsx
      DiscussionHeader.tsx
      SortMenu.tsx
      CommentComposer.tsx
      CommentList.tsx
      CommentItem.tsx
      CommentHeader.tsx
      CommentActions.tsx
    feed/
      FeedHeader.tsx
      FeedComposeCard.tsx
      FeedList.tsx
    explore/
      ExploreHeader.tsx
      TopicPillBar.tsx
      IdeasSection.tsx
      IdeasList.tsx
    editor/
      EditorTopBar.tsx
      TopicSelect.tsx
      AuthorStrip.tsx
      TitleInput.tsx
      EditorToolbar.tsx
      ToolbarButton.tsx
      BodyEditor.tsx
    verify/
      VerifyStepper.tsx
      QuestionCard.tsx
      AnswerTextarea.tsx
      VerifyFooter.tsx
      StatusClockIcon.tsx
      VerifiedAvatar.tsx
  pages/
    FeedPage.tsx
    ExplorePage.tsx
    CreatePostPage.tsx
    PostDetailPage.tsx
    InterviewPage.tsx
    VerificationPendingPage.tsx
    VerificationSuccessPage.tsx
    NotFoundPage.tsx
```

---

## 5. Component-splitting map — how many components per page

Each row lists the **page-specific** components plus the **shared** ones it imports. Numbers are the count of files you create for that page (page file included).

| Page | Page-specific components | count | Shared components imported |
|---|---|---|---|
| **Your Feed** | `FeedPage`, `FeedHeader`, `FeedComposeCard`, `FeedList`, (`FeedTabs` → use shared `Tabs`) | 4 | `PageContainer`, `PageTitle`, `Button`, `Tabs`, `Avatar`, `PostCard`, `PostActions`, `MetaRow` |
| **Explore** | `ExplorePage`, `ExploreHeader`, `TopicPillBar`, `IdeasSection`, `IdeasList` | 5 | `PageContainer`, `PageTitle`, `TopicPill`, `SectionHeader`, `PostCard`, `CategoryLabel`, `MetaRow` |
| **Create Post** | `CreatePostPage`, `EditorTopBar`, `TopicSelect`, `AuthorStrip`, `TitleInput`, `EditorToolbar`, `ToolbarButton`, `BodyEditor` | 8 | `Button`, `StatusPill`, `Avatar`, `VerifiedBadge` |
| **Post Detail** | `PostDetailPage`, `ArticleHeader`, `AuthorBlock`, `ArticleBody`, `ArticleBlocks`, `DiscussionSection`, `DiscussionHeader`, `SortMenu`, `CommentComposer`, `CommentList`, `CommentItem`, `CommentHeader`, `CommentActions` | 13 | `PageContainer`, `CategoryLabel`, `MetaRow`, `Avatar`, `VerifiedBadge`, `Button`, `IconButton` |
| **AI Interview** | `InterviewPage`, `VerifyStepper`, `QuestionCard`, `AnswerTextarea`, `VerifyFooter` | 5 | `NexusShell`, `ProgressBar`, `Button`, `CategoryLabel` |
| **Verification Pending** | `VerificationPendingPage`, `StatusClockIcon` | 2 | `NexusShell`, `CenteredStatus`, `StatusPill`, `Button` |
| **Verification Success** | `VerificationSuccessPage`, `VerifiedAvatar` | 2 | `NexusShell`, `CenteredStatus`, `Button` |
| **404** | `NotFoundPage` | 1 | `PageContainer`, `CenteredStatus` |

**Total files to add:** 8 pages + ~37 components + 4 data/type files + `router.ts` ≈ **50 small files**.

A page component should be ≈ 20–40 lines: it lays out its children and nothing else. If a page file grows past ~60 lines, you have missed a split.

---

## 6. Shared component catalog (build these once)

These are the "build once, use everywhere" units. Prop signatures are the contract — implement each as a dumb, presentational component with no data fetching.

### 6.1 `ui/` atoms

| Component | Props (contract) | Used by |
|---|---|---|
| `Avatar` | `{ name: string; size?: string; verified?: boolean }` → initials circle | Feed compose, PostCard, AuthorBlock, CommentItem/Header, AuthorStrip, Success page, (later TopNavbar) |
| `VerifiedBadge` | `{ variant?: 'expert' \| 'author'; size?: string }` → check mark (`#EAB308` expert gold / `#38E8A0` verified) | AuthorStrip, AuthorBlock, CommentHeader, Success page |
| `TopicPill` | `{ label: string; count?: number; active?: boolean; onClick?: () => void }` | Explore pill bar, Create Post topic select (display), Feed tags |
| `CategoryLabel` | `{ children: ReactNode; tone?: 'primary' \| 'muted' }` → uppercase tracked eyebrow | Explore article, PostDetail header, PostCard meta, interview stepper |
| `MetaRow` | `{ items: (string \| null)[] }` → dot-separated muted text row | PostCard, PostDetail, CommentHeader, Explore |
| `Button` | `{ variant: 'primary' \| 'ghost' \| 'subtle'; size?: 'sm' \| 'md'; type?; fullWidth?; onClick?; children }` | Feed Write, PostDetail Follow/Contribute, Create Post Publish/Save draft, Interview Next, Success Enter feed, Pending Back home |
| `IconButton` | `{ label: string; onClick?; children; className? }` → square icon hit-area | TopNavbar bell, PostCard bookmark, CommentHeader more-options |
| `StatusPill` | `{ label: string; dot?: 'amber' \| 'emerald' \| 'primary'; pulse?: boolean }` | Create Post "Draft saved" (emerald dot), Pending "Step 2 of 3" (amber pulse), PostDetail "Verified" |
| `PageTitle` | `{ children; size?: 'lg' \| 'xl' }` → serif headline | Feed "Your feed", Explore "Follow your curiosity.", Article title |
| `SectionHeader` | `{ title: string; meta?: string; children?: ReactNode }` → row + bottom hairline | Explore "Ideas worth your attention" / "Curated weekly", Discussion header |
| `ProgressBar` | `{ value: number }` (0–1) → indigo→lavender gradient line | Interview |
| `CenteredStatus` | `{ icon?: ReactNode; eyebrow?: ReactNode; title: string; description?: string; children?: ReactNode }` → vertically centered stack | Pending, Success, 404 |
| `Tabs` | `{ tabs: string[]; active: string; onChange: (t: string) => void }` | Feed (Curated/Following/Discussions) |
| `PageContainer` | `{ children; width?: 'md' \| 'lg' \| 'xl' }` → max-width + responsive padding | Every app-shell page |

### 6.2 `layout/`

| Component | Responsibility | Used by |
|---|---|---|
| `NexusShell` | Standalone page frame: `<NexusHeader/> <main>{children}</main> <NexusFooter/>`, `min-h-screen flex flex-col` | Interview, Pending, Success |
| `NexusHeader` | Brand "NexusLink" + nav (The difference / How it works / Our community) | NexusShell |
| `NexusFooter` | Brand + "© 2026 FD Transcendence. Knowledge deserves better." + nav | NexusShell |

### 6.3 `post/`

| Component | Responsibility | Used by |
|---|---|---|
| `PostCard` | One article row. `{ post: Post; variant: 'feed' \| 'explore'; onClick?: () => void }`. `feed` = meta + title + excerpt + `PostActions`; `explore` = `CategoryLabel` + author/read meta + title + excerpt | Feed, Explore |
| `PostActions` | Like (count), Comment (count), Bookmark `IconButton` | PostCard (feed), PostDetail |
| `AuthorBlock` | Big author row: `Avatar` + name + role + "Verified via AI interview" + Follow `Button` | PostDetail |
| `ArticleHeader` | `CategoryLabel` + "· 2h ago · 8 min read" meta | PostDetail |
| `ArticleBody` | Maps `PostBlock[]` to `ArticleBlocks` | PostDetail |
| `ArticleBlocks` | `ArticleParagraph`, `ArticleHeading`, `ArticleQuote` (three tiny renderers) | ArticleBody |

### 6.4 `discussion/`

| Component | Responsibility | Used by |
|---|---|---|
| `DiscussionSection` | Composes header + composer + list | PostDetail |
| `DiscussionHeader` | "Discussion" + count badge + `SortMenu` | DiscussionSection |
| `SortMenu` | Static "Sort by: Most insightful ▾" control | DiscussionHeader |
| `CommentComposer` | Textarea + "Posting as AE (Verified)" + Contribute `Button` | DiscussionSection |
| `CommentList` | Maps `Comment[]` → `CommentItem` | DiscussionSection, CommentItem (replies) |
| `CommentItem` | One comment: `CommentHeader` + body + `CommentActions` + nested `CommentList` | CommentList |
| `CommentHeader` | `Avatar` + name + optional `VerifiedBadge` + role/topic + time | CommentItem |
| `CommentActions` | Like count + Reply | CommentItem |

---

## 7. Types and mock data

### 7.1 `frontend/src/types/posts.ts`

```ts
export type PostBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string }

export interface PostAuthor {
  id: number
  name: string
  initials: string
  role: string          // e.g. "Distributed Systems"
  verified: boolean
}

export interface Post {
  id: number
  title: string
  excerpt: string
  topic: string
  readMinutes: number
  createdAtLabel: string   // "2h ago"  (mock; real backend sends a date later)
  author: PostAuthor
  body: PostBlock[]        // full article (only PostDetail uses it)
  likes: number
  comments: number
}

export interface Comment {
  id: number
  author: PostAuthor
  createdAtLabel: string   // "1h ago"
  body: string
  likes: number
  isPostAuthor?: boolean
  replies: Comment[]
}

export interface Topic {
  id: string
  label: string
  count: number
}
```

### 7.2 Mock files

| File | Exports | Consumed by |
|---|---|---|
| `data/mockPosts.ts` | `mockFeedPosts: Post[]`, `mockExplorePosts: Post[]`, `mockPostById(id): Post \| undefined` | FeedList, IdeasList, PostDetailPage |
| `data/mockTopics.ts` | `mockTopics: Topic[]` | TopicPillBar, (later Create Post select) |
| `data/mockComments.ts` | `mockComments: Comment[]` (one entry has `replies`) | CommentList |
| `data/mockVerification.ts` | `interviewSteps`, `interviewQuestions` (5), `currentQuestionIndex` | VerifyStepper, QuestionCard, InterviewPage |

Keep the data real enough to look like the mockup screenshots (reuse the mockup copy: "The hardest part of distributed systems isn't the distribution.", authors Maya Chen / Omar Haddad / Elena Rossi, commenters David Lindqvist / Siddharth Rao, etc.), so the pages look finished.

---

## 8. Routing (no new dependency)

There is no router in `package.json`. Add a tiny hash router instead of pulling in `react-router-dom`.

`frontend/src/router.ts`:

```ts
export type Route =
  | { name: 'feed' }
  | { name: 'explore' }
  | { name: 'create' }
  | { name: 'post'; id: number }
  | { name: 'interview' }
  | { name: 'pending' }
  | { name: 'success' }
  | { name: 'messages' }
  | { name: 'notifications' }
  | { name: 'notFound' }

// parse(window.location.hash) -> Route
// useHashRoute(): [Route, (hash: string) => void]   // listens to 'hashchange'
```

Mapping:

| Hash | Route | Renders |
|---|---|---|
| `#/feed` | feed | `FeedPage` (app shell) |
| `#/explore` | explore | `ExplorePage` (app shell) |
| `#/create` | create | `CreatePostPage` (app shell) |
| `#/post/:id` | post | `PostDetailPage` (app shell) |
| `#/verify/interview` | interview | `InterviewPage` (NexusShell) |
| `#/verify/pending` | pending | `VerificationPendingPage` (NexusShell) |
| `#/verify/success` | success | `VerificationSuccessPage` (NexusShell) |
| `#/messages`, `#/notifications` | existing tabs | current chat/notification views |
| anything else | notFound | `NotFoundPage` (app shell) |

**`App.tsx` changes (integration point):**

1. Keep the existing `TopNavbar` + `Sidebar` for the app-shell routes.
2. Replace the current `activeTab`-only switch with the hash route:
   - app-shell routes → `PageContainer` + the page
   - standalone routes → render the page **full-screen** (no TopNavbar/Sidebar)
3. Keep the existing chat/notification effects untouched (they already work); map their tabs onto `#/messages` and `#/notifications`.
4. Nav clicks call `navigate('#/feed')`, etc. `Sidebar` already takes `onTabChange` — map tab → hash.

> Sign-in is still done with the injected `Session` cookie (same as the chat module). No login page in this phase.

---

## 9. Per-page spec

Each entry gives the composition tree and the one-line job of every component. "Shared" items are not re-implemented.

### 9.1 `FeedPage` (→ `#/feed`)

```
FeedPage
└─ PageContainer
   ├─ FeedHeader            → PageTitle "Your feed"
   ├─ FeedComposeCard       → Avatar("AE") + "Share an insight..." + Button "Write" (→ #/create)
   ├─ Tabs                  → Curated | Following | Discussions  (state: activeTab)
   └─ FeedList              → mockFeedPosts.filter(byTab).map(PostCard variant="feed")
        └─ PostCard         → MetaRow(author·topic·read, right: time) + serif title + excerpt + PostActions
```

- Clicking a card → `navigate('#/post/' + post.id)`.
- `FeedList` owns nothing but the map and the empty state.

### 9.2 `ExplorePage` (→ `#/explore`)

```
ExplorePage
└─ PageContainer
   ├─ ExploreHeader         → PageTitle "Follow your curiosity."
   ├─ TopicPillBar          → "All Topics" + TopicPill per mockTopics (active state)
   └─ IdeasSection
      ├─ SectionHeader      → "Ideas worth your attention" + meta "Curated weekly"
      └─ IdeasList          → mockExplorePosts.map(PostCard variant="explore")
```

### 9.3 `CreatePostPage` (→ `#/create`)

```
CreatePostPage
└─ PageContainer width="lg"
   ├─ EditorTopBar
   │  ├─ back link "Back to feed" (→ #/feed)
   │  ├─ StatusPill "Draft saved" (emerald dot)
   │  ├─ TopicSelect        → styled <select> from mockTopics
   │  ├─ Button ghost "Save draft"
   │  └─ Button primary "Publish" (→ #/feed)
   ├─ AuthorStrip           → Avatar + name + topic + VerifiedBadge
   ├─ TitleInput            → serif auto-grow textarea, placeholder "Give your idea a title..."
   ├─ EditorToolbar         → ToolbarButton × (B I H2 “ ” list link code image)  (visual only)
   └─ BodyEditor            → large textarea, markdown-ish placeholder
```

- Local `useState` for `title`, `body`, `topic`. No submit logic in this phase.

### 9.4 `PostDetailPage` (→ `#/post/:id`)

```
PostDetailPage
└─ PageContainer width="lg"
   └─ article (max-w-3xl)
      ├─ back link "Back to feed" (→ #/feed)
      ├─ ArticleHeader      → CategoryLabel "SOFTWARE ENGINEERING" + "2h ago · 8 min read"
      ├─ PageTitle          → post.title (serif, large)
      ├─ AuthorBlock        → Avatar + name + role + "Verified via AI interview" + Button "Follow"
      ├─ ArticleBody        → ArticleBlocks(map of post.body)
      └─ DiscussionSection
         ├─ DiscussionHeader → "Discussion" + count badge + SortMenu
         ├─ CommentComposer  → textarea + "Posting as AE (Verified)" + Button "Contribute"
         └─ CommentList      → mockComments.map(CommentItem)
              └─ CommentItem → CommentHeader + body + CommentActions + CommentList(replies)
```

- `CommentItem` recurses through `CommentList` for nested replies — do **not** write a separate reply component.

### 9.5 `InterviewPage` (→ `#/verify/interview`, standalone)

```
InterviewPage
└─ NexusShell
   └─ PageContainer width="md"
      ├─ VerifyStepper      → "STEP 2 OF 3 · EXPERTISE INTERVIEW" + "QUESTION 01 OF 05"
      ├─ ProgressBar        → value = (index+1)/5
      ├─ QuestionCard       → serif question + hint paragraph
      ├─ AnswerTextarea     → textarea + hint row ("Markdown supported · Draft autosaved")
      └─ VerifyFooter       → "Preview mode..." note + Button "Next question"
```

- `Next question` increments local index; on the last question → `navigate('#/verify/pending')`.

### 9.6 `VerificationPendingPage` (→ `#/verify/pending`, standalone)

```
VerificationPendingPage
└─ NexusShell
   └─ CenteredStatus
      ├─ icon: StatusClockIcon (amber, pulse)
      ├─ title: "Verification in review"
      ├─ description: "Your interview responses are being reviewed..."
      └─ StatusPill "Step 2 of 3: Under evaluation" + Button "Back to home" (→ #/feed)
```

### 9.7 `VerificationSuccessPage` (→ `#/verify/success`, standalone)

```
VerificationSuccessPage
└─ NexusShell
   └─ CenteredStatus
      ├─ icon: VerifiedAvatar (avatar + gold check)
      ├─ title: "You're verified."
      ├─ description: "Welcome to FD Transcendence."
      └─ Button primary "Enter your feed" (→ #/feed)
```

### 9.8 `NotFoundPage` (fallback)

```
NotFoundPage
└─ PageContainer
   └─ CenteredStatus
      ├─ eyebrow: "404"
      ├─ title: "Discourse interrupted"
      └─ description: "The page you are looking for has been moved or does not exist."
```

---

## 10. Build order (with checkpoints)

Do one phase, run `npx tsc -b` (from `frontend/`), fix to **exit 0**, then move on. Do not batch phases.

| Phase | Files | Checkpoint |
|---|---|---|
| **0. Foundation** | `index.html`, `index.css`, delete `App.css` | `npm run dev` still renders chat fine |
| **1. Types + data** | `types/posts.ts`, `data/mockPosts.ts`, `mockTopics.ts`, `mockComments.ts`, `mockVerification.ts` | `tsc -b` 0 |
| **2. Atoms** | `ui/*` (Avatar revived, Button, VerifiedBadge, TopicPill, CategoryLabel, MetaRow, IconButton, StatusPill, PageTitle, SectionHeader, ProgressBar, CenteredStatus, Tabs, PageContainer) | `tsc -b` 0 |
| **3. Layout** | `layout/NexusShell`, `NexusHeader`, `NexusFooter` | `tsc -b` 0 |
| **4. Post parts** | `post/*` | `tsc -b` 0 |
| **5. Discussion parts** | `discussion/*` | `tsc -b` 0 |
| **6. Feed** | `feed/*` + `pages/FeedPage.tsx` + router stub | `tsc -b` 0, feed visible in browser |
| **7. Post Detail** | `pages/PostDetailPage.tsx` (+ discussion already built) | `tsc -b` 0 |
| **8. Create Post** | `editor/*` + `pages/CreatePostPage.tsx` | `tsc -b` 0 |
| **9. Explore** | `explore/*` + `pages/ExplorePage.tsx` | `tsc -b` 0 |
| **10. AI flow** | `verify/*` + `Interview`, `Pending`, `Success` pages | `tsc -b` 0 |
| **11. 404** | `pages/NotFoundPage.tsx` | `tsc -b` 0 |
| **12. Wiring** | `router.ts` + `App.tsx` integration | `tsc -b` 0 + click-through every route |

Rationale for the order: Feed is the visual baseline and exercises the most shared atoms; Post Detail then reuses them; Create Post and Explore are independent; the AI flow reuses the `NexusShell` + `CenteredStatus` pair last.

---

## 11. Conventions

- **Naming:** components `PascalCase.tsx`, one default export each; folders lowercase.
- **Props:** local `type XProps = { ... }`, destructured in the signature (matches existing chat components).
- **Styling:** Tailwind utility classes only, using the §3 tokens. No inline `style={{}}` except for the auto-grow textarea height. No new CSS files.
- **No data fetching in components.** Data arrives via props from the page. When the backend lands, only the page swaps mock → `postsApi`.
- **Boolean props** named positively (`isActive`, not `notActive`).
- **Every list** has an empty state (a one-line muted message), even though mock data is never empty.

---

## 12. Definition of done / verification

For each page:

1. `npx tsc -b` exits 0.
2. Route renders in the browser (Vite at `http://localhost:5173`, `Session` cookie injected) with no console errors.
3. Visual match to the mockup screenshot: Newsreader headlines, `#0E0F13` canvas, `#6C63FF` primary, 10px radii, 8px rhythm.
4. Responsive: single column below `md`, no horizontal scroll.
5. Navigation works both ways (e.g. Feed → card → Post Detail → Back to feed).

Whole-build gate at the end: `cd frontend && npm run build` (runs `tsc -b && vite build`) must succeed.

---

## 13. Out of scope / future wiring (for when the backend lands)

The empty backend modules are your teammate's:
`backend/app/modules/{posts,friends,interview}/*.py` — currently **0 bytes**.

When they land, only the **pages** change (swap mock imports for an API module). Planned seams:

| Page | Will call (proposed) |
|---|---|
| Feed | `GET /posts?feed=curated\|following` |
| Explore | `GET /posts/explore`, `GET /topics` |
| Create Post | `POST /posts`, `POST /posts/draft` |
| Post Detail | `GET /posts/{id}`, `GET /posts/{id}/comments`, `POST /posts/{id}/comments` |
| Interview | `GET /interview/questions`, `POST /interview/answers` |
| Pending/Success | `GET /interview/status` |

Keep `types/posts.ts` shaped like the expected API so the swap is a one-line change per page.

---

## 14. Current state snapshot (when this plan was written)

- Frontend `tsc -b` is **green**; Chat + Notifications are wired to the real backend and work.
- `Makefile` uses `app.main:socket_app` (verified: resolves to a `socketio.ASGIApp`).
- The eight mockups in `~/Desktop/ft_transcendece_ui/` are all distinct and all real.
- No posts/interview API exists yet → this phase is **mock-data frontend only**.
- The old `mint_cookies.py` / `user_a.py` / `user_b.py` are still the broken originals; their verified replacements are documented in `HANDOFF.md`.
