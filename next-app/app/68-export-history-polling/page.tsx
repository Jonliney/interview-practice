"use client";

export default function Page() {
  return (
    <main>
      <h1>Export history</h1>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>Report <select name="report"><option>Revenue</option><option>Returns</option><option>Simulated failure</option></select></label>
        <button type="submit">Start export</button>
      </form>
      <p>No exports yet.</p>
    </main>
  );
}
