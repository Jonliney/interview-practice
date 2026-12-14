import Form from "next/form";
import { getReleases } from "./releases";

export default async function ReleaseCatalog() {
  const releases = await getReleases();

  return (
    <main>
      <h1>Release catalog</h1>
      <Form action="/25-release-catalog">
        <label>Search releases <input name="q" type="search" /></label>
        <label>
          Channel
          <select name="channel">
            <option value="">All channels</option>
            <option value="stable">Stable</option>
            <option value="beta">Beta</option>
          </select>
        </label>
        <button type="submit">Apply filters</button>
      </Form>
      <ul>
        {releases.map((release) => (
          <li key={release.id}>
            <strong>{release.title}</strong> · {release.channel} · <time>{release.date}</time>
            <div>{release.summary}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
