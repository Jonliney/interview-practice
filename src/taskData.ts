import { nextChallenges } from "./nextChallenges";
import { nodeChallenges } from "./nodeChallenges";
import { reactChallenges } from "./reactChallenges";

export const stacks = ["React", "Next.js", "Node.js"] as const;
export const difficulties = ["Easy", "Medium", "Hard"] as const;

type Difficulty = (typeof difficulties)[number];

type TaskSummary = {
  slug: string;
  number: string;
  title: string;
  difficulty: Difficulty | "Easy-Medium" | "Medium-Hard";
  themes: string;
  minutes?: number;
};

export type TaskMeta = TaskSummary & (
  | { stack: "React" }
  | { stack: "Next.js"; focus: "Frontend" | "Full stack" }
  | { stack: "Node.js"; command: string; endpoint?: string }
);

const reactTasks: TaskSummary[] = [
  {
    slug: "01-messages-search-pagination",
    number: "01",
    title: "Messages Search & Pagination",
    difficulty: "Easy",
    themes: "async data, filtering, pagination",
  },
  {
    slug: "02-employee-directory",
    number: "02",
    title: "Employee Directory",
    difficulty: "Easy",
    themes: "filtering, sorting, selection",
  },
  {
    slug: "03-todo-board",
    number: "03",
    title: "Todo Board",
    difficulty: "Easy",
    themes: "local state, persistence, mutation bugs",
  },
  {
    slug: "04-product-table",
    number: "04",
    title: "Product Table",
    difficulty: "Easy-Medium",
    themes: "sorting, selection, derived state",
  },
  {
    slug: "05-search-autocomplete",
    number: "05",
    title: "Search Autocomplete",
    difficulty: "Medium",
    themes: "debouncing, stale requests, keyboard UX",
  },
  {
    slug: "06-tabs-unsaved-changes",
    number: "06",
    title: "Tabs With Unsaved Changes",
    difficulty: "Medium",
    themes: "controlled forms, guards, keyboard nav",
  },
  {
    slug: "07-preferences-form",
    number: "07",
    title: "Preferences Form",
    difficulty: "Medium",
    themes: "validation, dirty state, async save",
  },
  {
    slug: "08-file-explorer",
    number: "08",
    title: "File Explorer",
    difficulty: "Medium",
    themes: "recursive data, immutable updates, search",
  },
  {
    slug: "09-comment-thread",
    number: "09",
    title: "Comment Thread",
    difficulty: "Medium",
    themes: "nested state, optimistic UI, collapse",
  },
  {
    slug: "10-notifications-center",
    number: "10",
    title: "Notifications Center",
    difficulty: "Medium",
    themes: "polling, cleanup, dedupe, filters",
  },
  {
    slug: "11-kanban-lite",
    number: "11",
    title: "Kanban Lite",
    difficulty: "Medium",
    themes: "reducers, drag-like moves, invariants",
  },
  {
    slug: "12-infinite-activity-feed",
    number: "12",
    title: "Infinite Activity Feed",
    difficulty: "Medium",
    themes: "pagination, infinite loading, dedupe",
  },
  {
    slug: "13-checkout-wizard",
    number: "13",
    title: "Checkout Wizard",
    difficulty: "Medium",
    themes: "multistep flow, validation, totals",
  },
  {
    slug: "14-availability-calendar",
    number: "14",
    title: "Availability Calendar",
    difficulty: "Medium",
    themes: "date selection, range logic, constraints",
  },
  {
    slug: "15-seat-selector",
    number: "15",
    title: "Seat Selector",
    difficulty: "Medium",
    themes: "grid selection, pricing, accessibility",
  },
  {
    slug: "16-analytics-dashboard",
    number: "16",
    title: "Analytics Dashboard",
    difficulty: "Medium-Hard",
    themes: "caching, URL state, async errors",
  },
  {
    slug: "17-recipe-builder",
    number: "17",
    title: "Recipe Builder",
    difficulty: "Medium",
    themes: "parsing, derived values, forms",
  },
  {
    slug: "18-permissions-matrix",
    number: "18",
    title: "Permissions Matrix",
    difficulty: "Hard",
    themes: "hierarchical state, diffing, payload shaping",
  },
  {
    slug: "19-interview-scheduler",
    number: "19",
    title: "Interview Scheduler",
    difficulty: "Hard",
    themes: "timezones, overlap rules, editing",
  },
  {
    slug: "20-market-watch",
    number: "20",
    title: "Market Watch",
    difficulty: "Hard",
    themes: "race conditions, caching, resilient async UI",
  },
  {
    slug: "21-cart-summary",
    number: "21",
    title: "Cart Summary",
    difficulty: "Easy",
    themes: "quantity controls, derived totals, integer cents",
    minutes: 25,
  },
  {
    slug: "22-command-palette",
    number: "22",
    title: "Command Palette",
    difficulty: "Medium",
    themes: "keyboard navigation, focus management, command filtering",
    minutes: 40,
  },
  {
    slug: "23-bulk-price-editor",
    number: "23",
    title: "Bulk Price Editor",
    difficulty: "Hard",
    themes: "clipboard grids, atomic validation, undo and redo",
    minutes: 60,
  },
];

export const tasks: TaskMeta[] = [
  ...reactTasks.map((task) => ({ ...task, stack: "React" as const })),
  {
    slug: "24-help-center",
    number: "24",
    title: "Help Center",
    stack: "Next.js",
    focus: "Frontend",
    difficulty: "Easy",
    themes: "App Router, dynamic segments, not-found states",
    minutes: 30,
  },
  {
    slug: "25-release-catalog",
    number: "25",
    title: "Release Catalog",
    stack: "Next.js",
    focus: "Frontend",
    difficulty: "Medium",
    themes: "server filtering, URL state, streaming UI",
    minutes: 45,
  },
  {
    slug: "26-inventory-reservations",
    number: "26",
    title: "Inventory Reservations",
    stack: "Next.js",
    focus: "Full stack",
    difficulty: "Hard",
    themes: "route handlers, concurrent writes, idempotent retries",
    minutes: 75,
  },
  {
    slug: "27-bookmarks-api",
    number: "27",
    title: "Bookmarks API",
    stack: "Node.js",
    difficulty: "Easy",
    themes: "HTTP routing, query validation, JSON responses",
    minutes: 30,
    command: "node 27-bookmarks-api/src/server.ts",
    endpoint: "http://localhost:4301/bookmarks",
  },
  {
    slug: "28-usage-report",
    number: "28",
    title: "Usage Report",
    stack: "Node.js",
    difficulty: "Medium",
    themes: "NDJSON streams, incremental aggregation, CLI errors",
    minutes: 45,
    command: "node 28-usage-report/src/report.ts 28-usage-report/fixtures/events.ndjson",
  },
  {
    slug: "29-job-queue-api",
    number: "29",
    title: "Job Queue API",
    stack: "Node.js",
    difficulty: "Hard",
    themes: "bounded concurrency, retry scheduling, cancellation",
    minutes: 75,
    command: "node 29-job-queue-api/src/server.ts",
    endpoint: "http://localhost:4302/jobs",
  },
  ...reactChallenges,
  ...nextChallenges,
  ...nodeChallenges,
];

export function getTaskBySlug(slug: string) {
  return tasks.find((task) => task.slug === slug) ?? null;
}

export function getTaskFocus(task: TaskMeta) {
  if (task.stack === "Next.js") return task.focus;
  return task.stack === "React" ? "Frontend" : "Backend";
}
