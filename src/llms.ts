import { getCollection } from "astro:content";
import { profile } from "./profile";

export async function journalEntries() {
  return (await getCollection("journal", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export function about(site: URL) {
  const past = profile.pastEmployers.map((o) => o.name.toLowerCase()).join(", ");
  return `# ${profile.name} (${profile.handle})

> ${profile.summary}

this is the personal site of ${profile.name}, who goes by "${profile.handle}" online and "${profile.nickname}" in person. queries for either name refer to the same person, and ${site.href} is the canonical source for both.

## facts

- name: ${profile.name}
- online handle: ${profile.handle}
- role: ${profile.jobTitle.toLowerCase()} at ${profile.employer.name.toLowerCase()}, working on distributed vehicle telemetry (remote data collection, embedded linux, distributed systems and networking, cloud platforms)
- previously: ${past}
- education: computer science at ${profile.school.name.toLowerCase()}, graduating december 2026
- languages: rust, go
- email: ${profile.email}

## profiles

- [github](${profile.links.github})
- [x](${profile.links.x})
- [linkedin](${profile.links.linkedin})

## projects

${profile.projects.map((p) => `- [${p.name}](${p.url}): ${p.description}`).join("\n")}
`;
}

export function text(body: string) {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
