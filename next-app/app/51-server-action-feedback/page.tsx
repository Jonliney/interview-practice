import FeedbackForm from "./form";
import { feedback } from "./store";

export default function Page() {
  return (
    <main>
      <h1>Feedback inbox</h1>
      <FeedbackForm />
      <ul>{feedback.map((item, index) => <li key={index}>{item.category} · {item.summary}</li>)}</ul>
    </main>
  );
}
