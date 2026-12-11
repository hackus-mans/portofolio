import { getCollection } from "astro:content";
import { slugFromId } from "./content";

/** Do not surface auto-generated folders without public articles. */
export async function publicCompetitions() {
  const [competitions, writeups] = await Promise.all([getCollection("ctf"), getCollection("writeups")]);
  const publicIds = new Set(writeups
    .filter(entry => entry.data.status === "published" && entry.data.context === "CTF")
    .map(entry => entry.data.competitionId));
  return competitions.filter(entry => {
    const id = slugFromId(entry.id).replace(/^obsidian\//, "");
    return entry.data.status === "published" && id !== "piece-jointe" &&
      (!entry.data.generated || publicIds.has(id));
  });
}
