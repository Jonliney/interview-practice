import Link from "next/link";

const date = "2026-06-04T00:30:00Z";
const locales = ["en-GB", "en-US", "fr-FR"];

export default function Page() {
  return (
    <main>
      <h1>Workshop date</h1>
      <nav aria-label="Date locale">
        {locales.map((locale) => <span key={locale}><Link href="/44-locale-date-preview">{locale}</Link>{" "}</span>)}
      </nav>
      <time dateTime={date}>{date}</time>
    </main>
  );
}
