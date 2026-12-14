import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Reading list</h1>
      <p>All books</p>
      <Link href="/46-legacy-reading-list-redirects/old-library?shelf=science">Try the old Science URL</Link>
    </main>
  );
}
