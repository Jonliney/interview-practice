import Link from "next/link";
import { equipment } from "../equipment";

export default function Page() {
  return (
    <main>
      <h1>Equipment checklist</h1>
      <ul>{equipment.map((item) => <li key={item}>{item}</li>)}</ul>
      <Link href="/59-workshop-print-view/print">Printable checklist</Link>
    </main>
  );
}
