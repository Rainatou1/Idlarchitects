import config from "@payload-config";
import { getPayload, type Where } from "payload";
import type { Project } from "@/payload-types";

export type Locale = "fr" | "en";

async function published(locale: Locale, where: Where, limit = 1, detail = false) {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "projects",
    locale,
    fallbackLocale: false,
    overrideAccess: false,
    draft: false,
    where: { and: [{ _status: { equals: "published" } }, where] },
    sort: "-updatedAt",
    depth: 1,
    limit,
    select: {
      title: true, slug: true, coverImage: true, location: true, year: true, category: true, featured: true,
      ...(detail ? { gallery: true, description: true } as const : {}),
    },
  });
  return docs.filter((doc) => doc.title?.trim() && doc.slug?.trim());
}

export function portfolio(locale: Locale) {
  // Payload uses limit 0 for all matching documents.
  return published(locale, {}, 0);
}

export type Listing = Omit<Project, "createdAt" | "updatedAt">;

export async function selection(locale: Locale) {
  const projects = await portfolio(locale);
  const featured = projects.filter(item => item.featured);
  const seen = new Set<string>();
  const slides = [...featured, ...projects.filter(item => !item.featured)].flatMap(item => {
    const image = cover(item);
    if (!image || seen.has(image.src)) return [];
    seen.add(image.src);
    return [{ ...image, title: item.title }];
  });
  return { items: featured.slice(0, 4), slides };
}

export function cover({ coverImage }: Pick<Project, "coverImage">) {
  if (coverImage && typeof coverImage === "object" && coverImage.url) {
    const url = new URL(coverImage.url, "http://localhost");
    return { src: url.pathname + url.search, alt: coverImage.alt || "" };
  }
}

export async function projectRoute(locale: Locale, other: Locale, slug: string) {
  const [current] = await published(locale, { slug: { equals: slug } }, 1, true);
  if (!current) return null;
  const [[translation], others] = await Promise.all([
    published(other, { id: { equals: current.id } }),
    published(locale, { id: { not_equals: current.id } }, 0),
  ]);
  if (current.category) {
    others.sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category));
  }
  return { current, related: others.slice(0, 2), translatedSlug: translation?.slug };
}
