import { useState } from "react";
import { createRoot } from "react-dom/client";
import { difficulties, getTaskFocus, stacks, tasks } from "./taskData";
import "./styles.css";

function HomePage() {
  const [stack, setStack] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const visibleTasks = tasks.filter(
    (task) =>
      (!stack || task.stack === stack) &&
      (!difficulty || task.difficulty.split("-").includes(difficulty)),
  );

  return (
    <main className="page">
      <header className="hero hero-card">
        <h1 className="hero-title">Developer interview exercises</h1>
        <p className="hero-copy">
          Practice frontend, backend, and full-stack work with React, Next.js, and Node.js.
          Each exercise includes a prompt and a runnable starter.
        </p>
      </header>

      <div className="catalog-filters">
        <div>
          <label htmlFor="task-stack">Stack</label>
          <select id="task-stack" value={stack} onChange={(event) => setStack(event.target.value)}>
            <option value="">All stacks</option>
            {stacks.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="task-difficulty">Difficulty</label>
          <select id="task-difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
            <option value="">All difficulties</option>
            {difficulties.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
        <p role="status">{visibleTasks.length} of {tasks.length} exercises</p>
      </div>

      <ul className="tasks-grid" aria-label="Interview exercises">
        {visibleTasks.map((task) => (
          <li key={task.slug}>
            <a className="task-card surface" href={`/${task.slug}/`}>
              <div className="task-meta">
                <span>{task.number} · {task.stack}</span>
                <span>{task.difficulty}</span>
              </div>
              <h2>{task.title}</h2>
              <p>{task.themes}</p>
              <p className="task-meta">
                {getTaskFocus(task)}{task.minutes ? ` · ${task.minutes} min` : ""}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<HomePage />);
