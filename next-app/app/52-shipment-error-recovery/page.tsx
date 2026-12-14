import Link from "next/link";

export default function Page() {
  return (
    <main>
      <h1>Track a shipment</h1>
      <p><Link href="/52-shipment-error-recovery/track/s1">View shipment s1</Link></p>
      <p><Link prefetch={false} href="/52-shipment-error-recovery/track/s1?fail=1">Simulate a temporary failure</Link></p>
    </main>
  );
}
