"use client";

export default function Page() {
  return (
    <main>
      <h1>Claim a workshop invite</h1>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>Invite code <input name="code" defaultValue="woodwork-live" /></label>
        <label>Display name <input name="name" /></label>
        <button type="submit">Claim invite</button>
      </form>
    </main>
  );
}
