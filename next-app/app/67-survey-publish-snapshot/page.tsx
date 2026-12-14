const fixture = [{ id: "q1", prompt: "Which day?", choices: [{ id: "a", text: "Monday" }, { id: "b", text: "Wednesday" }] }];

export default function Page() {
  return (
    <main>
      <h1>Workshop survey</h1>
      {fixture.map((question) => (
        <fieldset key={question.id}>
          <legend>Question draft</legend>
          <label>Question <input defaultValue={question.prompt} /></label>
          {question.choices.map((choice) => <label key={choice.id}>Choice <input defaultValue={choice.text} /></label>)}
          <button type="button">Add choice</button>
        </fieldset>
      ))}
      <p><button type="button">Add question</button> <button type="button">Publish</button></p>
    </main>
  );
}
