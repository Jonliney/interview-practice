import { notFound } from "next/navigation";
import { speakers } from "../speakers";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const speaker = speakers.find((entry) => entry.id === id);
  if (!speaker) notFound();

  return <main><h1>{speaker.name}</h1><p>{speaker.bio}</p></main>;
}
