import Link from "next/link";

export const dynamic = "force-dynamic";

const cities = ["Glasgow", "Leeds"];
let reading = 0;

async function readForecast(city: string) {
  return { city, reading: ++reading, celsius: city === "Leeds" ? 16 : 12 };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ city?: string }> }) {
  const { city } = await searchParams;
  const forecast = await readForecast(city === "Leeds" ? "Leeds" : "Glasgow");

  return (
    <main>
      <h1>Local forecast</h1>
      <nav aria-label="Forecast cities">
        {cities.map((item) => <span key={item}><Link href={"/60-forecast-cache-refresh?city=" + item}>{item}</Link>{" "}</span>)}
      </nav>
      <p>{forecast.city} · {forecast.celsius}°C · Reading {forecast.reading}</p>
      <button type="button">Refresh forecast</button>
    </main>
  );
}
