import { createRoot } from "react-dom/client";
import { useEffect, useState, type ComponentType } from "react";
import { getTaskBySlug, getTaskFocus, type TaskMeta } from "./taskData";
import { loadTaskApp } from "./taskRegistry";
import "./styles.css";

function getCurrentSlug() {
  const [slug = ""] = window.location.pathname.split("/").filter(Boolean);
  return slug;
}

function TaskPage() {
  const task = getTaskBySlug(getCurrentSlug());

  if (!task) {
    return (
      <div className="page">
        <section className="missing surface">
          <h1>Task not found</h1>
          <p>Open one of the numbered task folders from the pack home page.</p>
          <a className="task-link" href="/">
            Back to task list
          </a>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="task-shell">
        <header className="task-header hero-card">
          <p className="eyebrow">
            Task {task.number} · {task.stack} · {task.difficulty}
          </p>
          <h1 className="task-title">{task.title}</h1>
          <p className="task-copy">
            {getTaskFocus(task)}{task.minutes ? ` · ${task.minutes} min` : ""} · {task.themes}
          </p>
          <div className="task-links">
            <a className="task-link" href="/">
              All tasks
            </a>
            <a className="task-link" href={`/${task.slug}/TASK.md`}>
              Prompt
            </a>
          </div>
        </header>

        <section className="task-app surface">
          {task.stack === "React" ? <ReactStarter slug={task.slug} /> : <RunInstructions task={task} />}
        </section>
      </div>
    </div>
  );
}

function ReactStarter({ slug }: { slug: string }) {
  const [app, setApp] = useState<ComponentType | null | undefined>();

  useEffect(() => {
    let active = true;
    void loadTaskApp(slug).then(
      (loadedApp) => {
        if (active) setApp(() => loadedApp);
      },
      () => {
        if (active) setApp(null);
      },
    );
    return () => {
      active = false;
    };
  }, [slug]);

  if (app === undefined) return <p role="status">Loading the React starter…</p>;
  if (app === null) return <p role="alert">The starter could not load. Check the dev server and reload the page.</p>;

  const App = app;
  return <div className="app-frame"><App /></div>;
}

function RunInstructions({ task }: { task: Exclude<TaskMeta, { stack: "React" }> }) {
  const isNext = task.stack === "Next.js";
  const command = isNext ? "pnpm --filter interview-next dev" : task.command;
  const address = isNext ? `http://localhost:3000/${task.slug}` : task.endpoint;
  const source = isNext ? `next-app/app/${task.slug}/` : `${task.slug}/src/`;

  return (
    <div className="run-instructions">
      <h2>Run the starter</h2>
      {isNext && <p>Run <code>pnpm install</code> first if you haven’t installed dependencies.</p>}
      <p>From the pack root, run this in a terminal.</p>
      <pre><code>{command}</code></pre>
      {address && <a href={address}>{isNext ? "Open Next.js starter" : "Open API endpoint"}</a>}
      <p>Edit <code>{source}</code>.</p>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<TaskPage />);
