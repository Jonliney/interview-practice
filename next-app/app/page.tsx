import Link from "next/link";
import { tasks } from "../../src/taskData";

export default function Home() {
  const nextTasks = tasks.filter((task) => task.stack === "Next.js");

  return (
    <main>
      <h1>Next.js interview exercises</h1>
      <ul>
        {nextTasks.map((task) => (
          <li key={task.slug}>
            <Link href={`/${task.slug}`}>{task.title} · {task.difficulty}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
