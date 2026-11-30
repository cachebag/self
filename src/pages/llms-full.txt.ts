import type { APIContext } from "astro";
import { about, journalEntries, text } from "../llms";

export async function GET(context: APIContext) {
  const site = context.site!;
  const entries = await journalEntries();

  const journal = entries.map(
    (e) =>
      `## ${e.data.title}\n\n${new URL(`journal/${e.id}/`, site)}\npublished ${e.data.date.toISOString().slice(0, 10)}\n\n${(e.body ?? "").trim()}\n`,
  );

  return text(`${about(site)}\n# journal\n\n${journal.join("\n")}`);
}
