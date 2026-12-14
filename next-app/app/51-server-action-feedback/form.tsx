"use client";

export default function FeedbackForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <label>Summary <input name="summary" /></label>
      <label>Category <select name="category"><option value="product">Product</option><option value="support">Support</option></select></label>
      <button type="submit">Send feedback</button>
    </form>
  );
}
