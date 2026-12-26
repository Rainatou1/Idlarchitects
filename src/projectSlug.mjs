/** @param {string} value */
export function normalizeSlug(value) {
  return value.toLowerCase().normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * @param {string | null | undefined} value
 * @param {string} [title]
 * @param {{slug?: string, title?: string}} [previous]
 */
export function projectSlug(value, title, previous) {
  // Keep existing URLs intact on partial updates, including legacy slugs.
  const slug = value === undefined ? previous?.slug : value;
  if (slug && slug === previous?.slug) return slug;
  return normalizeSlug(slug?.trim() || (title ?? previous?.title ?? "")) || null;
}
