const published = "Workshop registration opens on Monday.";
const draft = "Workshop registration opens on Wednesday after the venue confirms.";

export default function Page() {
  return (
    <main>
      <h1>Workshop announcement</h1>
      <p>{published}</p>
      <p>Draft available: {draft.length > 0 ? "yes" : "no"}</p>
      <form><button type="button">Enable preview</button> <button type="button">End preview</button></form>
    </main>
  );
}
