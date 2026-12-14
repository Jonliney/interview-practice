import { articles } from "./articles";

export default function Page() {
  return (
    <main>
      <h1>Public articles</h1>
      <ul>{articles.filter(({ public: visible }) => visible).map((article) => <li key={article.slug}>{article.title}</li>)}</ul>
    </main>
  );
}
