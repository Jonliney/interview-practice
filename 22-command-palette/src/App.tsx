import { useRef, useState } from "react";

const commands = [
  { id: "overview", label: "Go to overview", category: "Navigation", result: "Showing the workspace overview" },
  { id: "activity", label: "Go to activity", category: "Navigation", result: "Showing recent activity" },
  { id: "compact", label: "Use compact layout", category: "Appearance", result: "Compact layout selected" },
  { id: "comfortable", label: "Use comfortable layout", category: "Appearance", result: "Comfortable layout selected" },
];

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [workspaceStatus, setWorkspaceStatus] = useState("Showing the workspace overview");

  function runCommand(result: string) {
    setWorkspaceStatus(result);
    dialog.current?.close();
  }

  return (
    <main>
      <h2>Workspace</h2>
      <p role="status">{workspaceStatus}</p>
      <label>Workspace notes <input /></label>
      <div>
        <button type="button" onClick={() => dialog.current?.showModal()}>Open command palette</button>
      </div>
      <dialog ref={dialog} aria-labelledby="command-title">
        <h3 id="command-title">Command palette</h3>
        <label>
          Search commands{" "}
          <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <ul>
          {commands.map((command) => (
            <li key={command.id}>
              <button type="button" onClick={() => runCommand(command.result)}>
                {command.label} · {command.category}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      </dialog>
    </main>
  );
}
