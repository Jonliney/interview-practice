const options = [1, 2, 3, 4, 5];

export default function App() {
  return (
    <main>
      <fieldset>
        <legend>Workshop rating</legend>
        {options.map((option) => <label key={option}><input type="radio" name="rating" value={option} defaultChecked={option === 3} /> {option}</label>)}
      </fieldset>
      <p>Saved rating: 3</p>
      <div><button type="button">Save</button> <button type="button">Reset</button></div>
    </main>
  );
}
