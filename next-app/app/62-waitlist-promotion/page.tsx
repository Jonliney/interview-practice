"use client";

export default function Page() {
  return (
    <main>
      <h1>Workshop waitlist</h1>
      <p>Confirmed: Jo, Sam</p>
      <p>Waitlist: Kai, Ren</p>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>Participant <input name="name" /></label>
        <button type="submit" name="action" value="join">Join</button>
        <button type="submit" name="action" value="leave">Leave</button>
      </form>
    </main>
  );
}
