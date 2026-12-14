import Link from "next/link";
import { speakers } from "./speakers";

export default function Page() {
  return (
    <main>
      <h1>Conference speakers</h1>
      <ul>{speakers.map(({ id, name }) => <li key={id}><Link href={"/43-prebuilt-speaker-pages/" + id}>{name}</Link></li>)}</ul>
    </main>
  );
}
