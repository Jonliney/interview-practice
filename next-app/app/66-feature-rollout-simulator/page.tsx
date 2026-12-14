"use client";

export default function Page() {
  return (
    <main>
      <h1>Simulate a feature rollout</h1>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>Flag <input name="flag" defaultValue="workshop-calendar" /></label>
        <label>Percentage <input name="percentage" type="number" min={0} max={100} defaultValue={30} /></label>
        <label>Subjects, one per line <textarea name="subjects" defaultValue={["studio-a", "studio-b", "studio-c"].join(String.fromCharCode(10))} /></label>
        <button type="submit">Simulate</button>
      </form>
    </main>
  );
}
