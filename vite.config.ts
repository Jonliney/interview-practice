import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { tasks } from "./src/taskData";

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  server: {
    watch: { ignored: ["**/next-app/**"] },
  },
  plugins: [
    react(),
    {
      name: "interview-prompts",
      apply: "build",
      generateBundle() {
        for (const task of tasks) {
          const fileName = `${task.slug}/TASK.md`;
          this.emitFile({ type: "asset", fileName, source: readFileSync(fromRoot(fileName)) });
        }
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        home: fromRoot("index.html"),
        ...Object.fromEntries(
          tasks.map(({ slug }) => [slug, fromRoot(`${slug}/index.html`)]),
        ),
      },
    },
  },
});
