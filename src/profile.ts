export const profile = {
  name: "akrm al-hakimi",
  handle: "cachebag",
  nickname: "ace",
  email: "akrm@cachebag.sh",
  jobTitle: "Software Engineer",
  summary:
    "akrm al-hakimi (cachebag) is a software engineer at bosch, previously at cummins, and a computer science student at wayne state university, who builds and maintains open source software in rust, including nmrs.",
  employer: { name: "Bosch", url: "https://www.bosch.com" },
  pastEmployers: [{ name: "Cummins", url: "https://www.cummins.com" }],
  school: { name: "Wayne State University", url: "https://wayne.edu" },
  links: {
    github: "https://github.com/cachebag",
    x: "https://x.com/cachebag",
    linkedin: "https://www.linkedin.com/in/akrmalhakimi/",
  },
  projects: [
    {
      name: "nmrs",
      url: "https://github.com/freedesktop-rs/nmrs",
      description:
        "a rust library for managing NetworkManager connections over D-Bus, used by cosmic-settings and cosmic-applets in Pop!_OS's COSMIC desktop.",
    },
    {
      name: "sotto",
      url: "https://github.com/cachebag/sotto",
      description: "a cli for generated commit messages.",
    },
    {
      name: "payme",
      url: "https://github.com/cachebag/payme",
      description: "a personal finance tracking application.",
    },
  ],
};

export function personSchema(site: URL) {
  return {
    "@type": "Person",
    "@id": new URL("#me", site).href,
    name: profile.name,
    alternateName: [profile.handle, profile.nickname],
    url: site.href,
    email: `mailto:${profile.email}`,
    jobTitle: profile.jobTitle,
    description: profile.summary,
    worksFor: { "@type": "Organization", ...profile.employer },
    alumniOf: [
      { "@type": "CollegeOrUniversity", ...profile.school },
      ...profile.pastEmployers.map((o) => ({ "@type": "Organization", ...o })),
    ],
    knowsAbout: ["Rust", "Go", "Embedded Linux", "Distributed systems", "Networking", "Open source software"],
    sameAs: Object.values(profile.links),
  };
}
