"use client";

export default function Page() {
  return (
    <main>
      <h1>Document revisions</h1>
      <p>Revision 1</p>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>Document <textarea name="text" defaultValue="Schedule the workshop for June." /></label>
        <button type="submit">Save</button>
      </form>
    </main>
  );
}
