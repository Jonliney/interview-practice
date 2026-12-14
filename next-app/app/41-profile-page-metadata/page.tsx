import Link from "next/link";
import { profiles } from "./profiles";

export default function Page() {
  return (
    <main>
      <h1>Staff directory</h1>
      <ul>{profiles.map(({ id, name }) => <li key={id}><Link href={"/41-profile-page-metadata/" + id}>{name}</Link></li>)}</ul>
    </main>
  );
}
