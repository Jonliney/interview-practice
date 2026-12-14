const releases = [
  { id: "r1", title: "CSV exports", summary: "Download reports as CSV.", channel: "stable", date: "2026-03-02" },
  { id: "r2", title: "Scheduled exports", summary: "Send the latest report on a schedule.", channel: "beta", date: "2026-04-10" },
  { id: "r3", title: "Team templates", summary: "Start a project from a shared template.", channel: "stable", date: "2026-04-01" },
  { id: "r4", title: "Workspace themes", summary: "Preview themes for your workspace.", channel: "beta", date: "2026-04-18" },
];

export async function getReleases() {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return releases;
}
