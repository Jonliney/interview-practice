import { notFound } from "next/navigation";
import { profiles } from "../profiles";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = profiles.find((person) => person.id === id);
  if (!profile) notFound();

  return <main><h1>{profile.name}</h1><p>{profile.bio}</p></main>;
}
