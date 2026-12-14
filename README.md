# Developer Interview Pack

100 runnable TypeScript exercises covering React frontend work, Next.js App Router development, and Node.js backend work. Each numbered folder has a candidate prompt in `TASK.md`. The starters provide fixtures and a working entry point, with features left for the candidate to implement.

## Run the pack

Use Node.js 22.18+ (22.x) or 24.2+, and pnpm 9.15.9. Run commands from this directory. If you manage pnpm with Corepack, use `corepack pnpm` in place of `pnpm`.

```sh
pnpm install
pnpm dev
```

Open the Vite URL printed in the terminal to browse all exercises by stack and difficulty. Each exercise page links to its prompt and either embeds the starter or shows its launch command. Exercises with a two-level difficulty appear under either matching filter.

| Stack | Where to work | How to run |
| --- | --- | --- |
| React | `<task-folder>/src/` | Run `pnpm dev` and open `/<task-folder>/` on the Vite server. |
| Next.js | `next-app/app/<task-folder>/` | Run `pnpm --filter interview-next dev` in another terminal and open [the Next.js index](http://localhost:3000/). |
| Node.js | `<task-folder>/src/` | Run the `node` command in the task prompt. API endpoints and ports are listed in their prompts. |

All fixtures are local. The exercises require no accounts, secrets, or databases.

For a production check, run `pnpm typecheck`, `pnpm build` for the catalog and React exercises, and `pnpm --filter interview-next build` for the Next.js app. Preview the builds with `pnpm preview` and `pnpm --filter interview-next start`, respectively.

## Exercise index

| # | Exercise | Stack | Focus | Difficulty | Themes |
| --- | --- | --- | --- | --- | --- |
| 01 | [Messages Search & Pagination](01-messages-search-pagination/TASK.md) | React | Frontend | Easy | Async data, filtering, pagination |
| 02 | [Employee Directory](02-employee-directory/TASK.md) | React | Frontend | Easy | Filtering, sorting, selection |
| 03 | [Todo Board](03-todo-board/TASK.md) | React | Frontend | Easy | Local state, persistence, mutation bugs |
| 04 | [Product Table](04-product-table/TASK.md) | React | Frontend | Easy–Medium | Sorting, selection, derived state |
| 05 | [Search Autocomplete](05-search-autocomplete/TASK.md) | React | Frontend | Medium | Debouncing, stale requests, keyboard UX |
| 06 | [Tabs With Unsaved Changes](06-tabs-unsaved-changes/TASK.md) | React | Frontend | Medium | Controlled forms, guards, keyboard navigation |
| 07 | [Preferences Form](07-preferences-form/TASK.md) | React | Frontend | Medium | Validation, dirty state, async save |
| 08 | [File Explorer](08-file-explorer/TASK.md) | React | Frontend | Medium | Recursive data, immutable updates, search |
| 09 | [Comment Thread](09-comment-thread/TASK.md) | React | Frontend | Medium | Nested state, optimistic UI, rollback |
| 10 | [Notifications Center](10-notifications-center/TASK.md) | React | Frontend | Medium | Polling, cleanup, deduplication, filters |
| 11 | [Kanban Lite](11-kanban-lite/TASK.md) | React | Frontend | Medium | Reducers, priority sorting, WIP constraints |
| 12 | [Infinite Activity Feed](12-infinite-activity-feed/TASK.md) | React | Frontend | Medium | Pagination, infinite loading, deduplication |
| 13 | [Checkout Wizard](13-checkout-wizard/TASK.md) | React | Frontend | Medium | Multistep flow, validation, totals |
| 14 | [Availability Calendar](14-availability-calendar/TASK.md) | React | Frontend | Medium | Date selection, ranges, constraints |
| 15 | [Seat Selector](15-seat-selector/TASK.md) | React | Frontend | Medium | Grid selection, pricing, accessibility |
| 16 | [Analytics Dashboard](16-analytics-dashboard/TASK.md) | React | Frontend | Medium–Hard | Caching, URL state, async errors |
| 17 | [Recipe Builder](17-recipe-builder/TASK.md) | React | Frontend | Medium | Parsing, derived values, forms |
| 18 | [Permissions Matrix](18-permissions-matrix/TASK.md) | React | Frontend | Hard | Hierarchical state, diffing, save payloads |
| 19 | [Interview Scheduler](19-interview-scheduler/TASK.md) | React | Frontend | Hard | Time zones, overlap rules, editing |
| 20 | [Market Watch](20-market-watch/TASK.md) | React | Frontend | Hard | Race conditions, caching, resilient async UI |
| 21 | [Cart Summary](21-cart-summary/TASK.md) | React | Frontend | Easy | Quantity controls, derived totals, integer cents |
| 22 | [Command Palette](22-command-palette/TASK.md) | React | Frontend | Medium | Keyboard navigation, focus management, filtering |
| 23 | [Bulk Price Editor](23-bulk-price-editor/TASK.md) | React | Frontend | Hard | Clipboard grids, atomic validation, undo and redo |
| 24 | [Help Center](24-help-center/TASK.md) | Next.js | Frontend | Easy | App Router, dynamic segments, not-found states |
| 25 | [Release Catalog](25-release-catalog/TASK.md) | Next.js | Frontend | Medium | Server filtering, URL state, streaming UI |
| 26 | [Inventory Reservations](26-inventory-reservations/TASK.md) | Next.js + Node.js | Full stack | Hard | Route handlers, concurrent writes, idempotent retries |
| 27 | [Bookmarks API](27-bookmarks-api/TASK.md) | Node.js | Backend | Easy | HTTP routing, query validation, JSON responses |
| 28 | [Usage Report](28-usage-report/TASK.md) | Node.js | Backend | Medium | NDJSON streams, incremental aggregation, CLI errors |
| 29 | [Job Queue API](29-job-queue-api/TASK.md) | Node.js | Backend | Hard | Bounded concurrency, retries, cancellation |
| 30 | [Tip Split Calculator](30-tip-split-calculator/TASK.md) | React | Frontend | Easy | Controlled inputs, validation, currency rounding |
| 31 | [Character Limit Counter](31-character-limit-counter/TASK.md) | React | Frontend | Easy | Unicode code points, accessible feedback, controlled textarea |
| 32 | [Temperature Converter](32-temperature-converter/TASK.md) | React | Frontend | Easy | Controlled forms, formatting, invalid states |
| 33 | [Rating Picker](33-rating-picker/TASK.md) | React | Frontend | Easy | Radio groups, draft versus saved state, accessibility |
| 34 | [Theme Preference](34-theme-preference/TASK.md) | React | Frontend | Medium | Context, media query subscriptions, storage events |
| 35 | [Playlist Reorder](35-playlist-reorder/TASK.md) | React | Frontend | Medium | List ordering, keyboard shortcuts, focus continuity |
| 36 | [Interval Workout Timer](36-interval-workout-timer/TASK.md) | React | Frontend | Medium | Elapsed-time calculation, lifecycle cleanup, pause and resume |
| 37 | [Virtualized Log Viewer](37-virtualized-log-viewer/TASK.md) | React | Frontend | Hard | Windowing, scroll offsets, resize and filter behavior |
| 38 | [Cross-tab Drafts](38-cross-tab-drafts/TASK.md) | React | Frontend | Hard | Browser storage events, base revisions, conflict resolution |
| 39 | [Formula Dependencies](39-formula-dependencies/TASK.md) | React | Frontend | Hard | Dependency graphs, cycle detection, derived state |
| 40 | [Timeline Range Selection](40-timeline-range-selection/TASK.md) | React | Frontend | Hard | Pointer capture, keyboard selection, cancellation |
| 41 | [Profile Page Metadata](41-profile-page-metadata/TASK.md) | Next.js | Frontend | Easy | Dynamic metadata, async params, link previews |
| 42 | [Shared Guide Layout](42-shared-guide-layout/TASK.md) | Next.js | Frontend | Easy | Nested layouts, navigation, persistent client state |
| 43 | [Prebuilt Speaker Pages](43-prebuilt-speaker-pages/TASK.md) | Next.js | Frontend | Easy | GenerateStaticParams, dynamic routes, build output |
| 44 | [Locale Date Preview](44-locale-date-preview/TASK.md) | Next.js | Frontend | Easy | Server formatting, locale fallbacks, query input |
| 45 | [Receipt Download](45-receipt-download/TASK.md) | Next.js | Full stack | Easy | Route handlers, attachments, response headers |
| 46 | [Legacy Reading List Redirects](46-legacy-reading-list-redirects/TASK.md) | Next.js | Frontend | Easy | Server redirects, query preservation, allowlisted values |
| 47 | [Product Compare Links](47-product-compare-links/TASK.md) | Next.js | Frontend | Easy | Repeated search params, link state, server rendering |
| 48 | [Plan Billing Switcher](48-plan-billing-switcher/TASK.md) | Next.js | Frontend | Easy | Server and client boundaries, serializable props, derived labels |
| 49 | [Accessible Guide Navigation](49-accessible-guide-navigation/TASK.md) | Next.js | Frontend | Easy | Link, active navigation, skip links |
| 50 | [Public Article Sitemap](50-public-article-sitemap/TASK.md) | Next.js | Frontend | Easy | Metadata files, sitemap generation, draft exclusion |
| 51 | [Server Action Feedback](51-server-action-feedback/TASK.md) | Next.js | Full stack | Medium | Server Actions, validation, action state |
| 52 | [Shipment Error Recovery](52-shipment-error-recovery/TASK.md) | Next.js | Frontend | Medium | Error boundaries, recoverable failure, navigation |
| 53 | [Independent Report Panels](53-independent-report-panels/TASK.md) | Next.js | Frontend | Medium | Suspense boundaries, concurrent server components, streaming |
| 54 | [Regional Price Pages](54-regional-price-pages/TASK.md) | Next.js | Frontend | Medium | Route parameters, formatting rules, regional navigation |
| 55 | [Draft Preview Toggle](55-draft-preview-toggle/TASK.md) | Next.js | Full stack | Medium | Server cookies, redirects, user-specific rendering |
| 56 | [Registrant CSV Export](56-registrant-csv-export/TASK.md) | Next.js | Full stack | Medium | Server exports, RFC-style quoting, date filtering |
| 57 | [Ticket Pagination](57-ticket-pagination/TASK.md) | Next.js | Frontend | Medium | Server pagination, URL state, stable ordering |
| 58 | [Text Attachment Summary](58-text-attachment-summary/TASK.md) | Next.js | Full stack | Medium | Multipart forms, server validation, file metadata |
| 59 | [Workshop Print View](59-workshop-print-view/TASK.md) | Next.js | Frontend | Medium | Route groups, nested layouts, print styles |
| 60 | [Forecast Cache Refresh](60-forecast-cache-refresh/TASK.md) | Next.js | Full stack | Medium | Server data caching, scoped invalidation, cache tags |
| 61 | [Document Revision Conflicts](61-document-revision-conflicts/TASK.md) | Next.js | Full stack | Hard | Conditional writes, stale edits, recovery UI |
| 62 | [Waitlist Promotion](62-waitlist-promotion/TASK.md) | Next.js | Full stack | Hard | Capacity invariants, atomic mutations, ordered promotion |
| 63 | [Live Fulfilment Feed](63-live-fulfilment-feed/TASK.md) | Next.js | Full stack | Hard | Server-sent events, replay IDs, cancellation |
| 64 | [Dashboard Partial Failures](64-dashboard-partial-failures/TASK.md) | Next.js | Frontend | Hard | Parallel data fetches, isolated failures, scoped retry |
| 65 | [Marketplace Facet Counts](65-marketplace-facet-counts/TASK.md) | Next.js | Frontend | Hard | Multi-value URL filters, cross-facet counts, provider ordering |
| 66 | [Feature Rollout Simulator](66-feature-rollout-simulator/TASK.md) | Next.js | Full stack | Hard | Deterministic bucketing, validation, monotonic rollout |
| 67 | [Survey Publish Snapshot](67-survey-publish-snapshot/TASK.md) | Next.js | Full stack | Hard | Nested editor state, server validation, immutable snapshots |
| 68 | [Export History Polling](68-export-history-polling/TASK.md) | Next.js | Full stack | Hard | Visibility-aware polling, stale response handling, job selection |
| 69 | [Workshop Invite Expiry](69-workshop-invite-expiry/TASK.md) | Next.js | Full stack | Hard | One-time claims, expiry boundaries, concurrent state transitions |
| 70 | [Intercepted Product Details](70-intercepted-product-details/TASK.md) | Next.js | Frontend | Hard | Parallel routes, interception, direct navigation, focus |
| 71 | [URL Slug Formatter](71-url-slug-formatter/TASK.md) | Node.js | Backend | Easy | Unicode normalization, pure functions, CLI arguments |
| 72 | [Duration Parser](72-duration-parser/TASK.md) | Node.js | Backend | Easy | Parsing, unit conversion, invalid input |
| 73 | [Settings File Reader](73-settings-file-reader/TASK.md) | Node.js | Backend | Easy | Text file parsing, defaults, range validation |
| 74 | [Contact Masking Utility](74-contact-masking-utility/TASK.md) | Node.js | Backend | Easy | String boundaries, Unicode, benign data redaction |
| 75 | [Workshop Quote Calculator](75-workshop-quote-calculator/TASK.md) | Node.js | Backend | Easy | Integer cents, fixtures, rounding |
| 76 | [Attendance Rollup](76-attendance-rollup/TASK.md) | Node.js | Backend | Easy | Aggregation, deduplication, stable output |
| 77 | [Release Version Sort](77-release-version-sort/TASK.md) | Node.js | Backend | Easy | Numeric ordering, validation, immutable sorting |
| 78 | [Log Level Counter](78-log-level-counter/TASK.md) | Node.js | Backend | Easy | Line parsing, fixed categories, structured output |
| 79 | [Versioned Catalogue Headers](79-versioned-catalogue-headers/TASK.md) | Node.js | Backend | Easy | HTTP headers, versioned routes, compatibility |
| 80 | [Dependency Status API](80-dependency-status-api/TASK.md) | Node.js | Backend | Easy | Health aggregation, status codes, fixture selection |
| 81 | [Merge Sorted Event Streams](81-merge-sorted-event-streams/TASK.md) | Node.js | Backend | Medium | Readline streams, merge ordering, backpressure |
| 82 | [Build Dependency Planner](82-build-dependency-planner/TASK.md) | Node.js | Backend | Medium | Graph ordering, validation, deterministic ties |
| 83 | [Markdown Link Inventory](83-markdown-link-inventory/TASK.md) | Node.js | Backend | Medium | Bounded Markdown parsing, local paths, line numbers |
| 84 | [Expense CSV Import](84-expense-csv-import/TASK.md) | Node.js | Backend | Medium | Quoted CSV fields, row validation, partial acceptance |
| 85 | [Notification Digest Windows](85-notification-digest-windows/TASK.md) | Node.js | Backend | Medium | Time windows, grouping, deterministic batching |
| 86 | [Conditional Catalogue Requests](86-conditional-catalogue-requests/TASK.md) | Node.js | Backend | Medium | ETag validators, conditional GET, HTTP caching |
| 87 | [Orders Cursor API](87-orders-cursor-api/TASK.md) | Node.js | Backend | Medium | Opaque cursors, stable sort keys, validation |
| 88 | [Negotiated Report Compression](88-negotiated-report-compression/TASK.md) | Node.js | Backend | Medium | Stream pipelines, gzip negotiation, response metadata |
| 89 | [Atomic Settings Update](89-atomic-settings-update/TASK.md) | Node.js | Backend | Medium | Atomic file replacement, validation, cleanup |
| 90 | [Clock-driven TTL Cache](90-clock-driven-ttl-cache/TASK.md) | Node.js | Backend | Medium | Time injection, expiring entries, cache key identity |
| 91 | [Ledger Reconciliation](91-ledger-reconciliation/TASK.md) | Node.js | Backend | Hard | Keyed joins, conflicting duplicates, exact money |
| 92 | [Resumable Event Import](92-resumable-event-import/TASK.md) | Node.js | Backend | Hard | Checkpoints, atomic durability, fault recovery |
| 93 | [Coalesced Catalogue Reads](93-coalesced-catalogue-reads/TASK.md) | Node.js | Backend | Hard | Single-flight deduplication, TTL, failure cleanup |
| 94 | [Shipment Event Replay](94-shipment-event-replay/TASK.md) | Node.js | Backend | Hard | Event ordering, idempotence, domain transitions |
| 95 | [Byte Range Downloads](95-byte-range-downloads/TASK.md) | Node.js | Backend | Hard | HTTP range semantics, byte offsets, HEAD responses |
| 96 | [Streaming Top Scores](96-streaming-top-scores/TASK.md) | Node.js | Backend | Hard | Bounded memory, heap selection, stable ties |
| 97 | [Worker Thread Pool](97-worker-thread-pool/TASK.md) | Node.js | Backend | Hard | Worker threads, bounded concurrency, failure settlement |
| 98 | [Duplicate Delivery Inbox](98-duplicate-delivery-inbox/TASK.md) | Node.js | Backend | Hard | Message identity, canonical payloads, atomic deduplication |
| 99 | [Rotating Log Writer](99-rotating-log-writer/TASK.md) | Node.js | Backend | Hard | Byte accounting, rotations, serialized writes |
| 100 | [Read Replica Fallback](100-read-replica-fallback/TASK.md) | Node.js | Backend | Hard | Abortable timeouts, fallback budgets, observability |

## Run an interview

1. Pick an exercise and give the candidate its prompt and starter on a fresh branch or worktree. Exercises 21–100 include suggested timeboxes and sample checks.
2. Agree on the core requirements before starting. Candidates may refactor the starter, add files, and write tests.
3. Walk through a normal case and an edge case together. For frontend tasks, try the interaction with the keyboard when applicable. For backend tasks, check response or output contracts and failure handling. For hard tasks, probe the state or concurrency invariant in the prompt.
4. Record each core requirement as demonstrated, partially demonstrated, or outstanding. Use the discussion prompt to assess the candidate's reasoning and what they would verify next.
