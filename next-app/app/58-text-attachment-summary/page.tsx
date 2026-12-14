"use client";

export default function Page() {
  return (
    <main>
      <h1>Summarize a text attachment</h1>
      <form action="/58-text-attachment-summary/api" method="post" encType="multipart/form-data">
        <label>Text attachment <input type="file" name="attachment" accept=".txt" /></label>
        <button type="submit">Summarize</button>
      </form>
    </main>
  );
}
