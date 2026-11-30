import type { APIContext } from "astro";
import { about, journalEntries, text } from "../llms";

export async function GET(context: APIContext) {
  const site = context.site!;
  const entries = await journalEntries();

  const pages = [
    `- [home](${site.href}): introduction and recent posts`,
    `- [work](${new URL("work/", site)}): open source work and contact details`,
    `- [full text](${new URL("llms-full.txt", site)}): this file plus every journal entry inline`,
  ];

  const journal = entries.map(
    (e) =>
      `- [${e.data.title}](${new URL(`journal/${e.id}/`, site)}): ${e.data.description} (${e.data.date.toISOString().slice(0, 10)})`,
  );

  return text(`${about(site)}\n## pages\n\n${pages.join("\n")}\n\n## journal\n\n${journal.join("\n")}\n`);
}
