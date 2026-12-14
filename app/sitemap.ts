import type { MetadataRoute } from "next";

const SITE = "https://www.noahhadley.com";

/** The pages worth finding from a search. Reason is unlisted on purpose,
 *  and the older pages nobody links to anymore stay out. */
const PAGES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/hr-block", priority: 0.9 },
  { path: "/no2", priority: 0.9 },
  { path: "/cove", priority: 0.6 },
  { path: "/writingprocess", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority }) => ({
    url: `${SITE}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
