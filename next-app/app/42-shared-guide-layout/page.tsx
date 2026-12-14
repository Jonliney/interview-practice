import Link from "next/link";
import Checklist from "./checklist";

export default function Page() {
  return (
    <main>
      <h1>Guide overview</h1>
      <p>Start with the installation guide.</p>
      <Checklist />
      <Link href="/42-shared-guide-layout/install">Install</Link>
    </main>
  );
}
