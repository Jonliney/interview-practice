import { articles } from "./articles";

export default function HelpCenter() {
  return (
    <main>
      <h1>Help center</h1>
      <ul>
        {articles.map((article) => (
          <li key={article.slug}>
            <strong>{article.title}</strong> · {article.summary}
          </li>
        ))}
      </ul>
    </main>
  );
}
