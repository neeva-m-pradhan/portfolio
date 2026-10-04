// Single source of truth for blog categories, used by the DB layer, API validation and UI.
//
// Post.category is a plain string column (not a Postgres enum), validated against this list.
//   • Add:    append an entry below — no DB change.
//   • Reorder: reorder entries below — it's the display order everywhere.
//   • Rename a key / remove one: edit here AND run the matching SQL from
//     prisma/sql/categories-maintenance.sql so existing rows follow.
export const CATEGORIES = [
  { key: "WRITING", label: "Writing", colors: { bg: "bg-gold-100", text: "text-gold-700", border: "border-gold-300" } },
  { key: "MINDFULNESS", label: "Mindfulness", colors: { bg: "bg-forest-100", text: "text-forest-700", border: "border-forest-300" } },
  { key: "CULTURE", label: "Culture", colors: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-300" } },
  { key: "LEADERSHIP", label: "Leadership", colors: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" } },
  { key: "PHILANTHROPY", label: "Philanthropy", colors: { bg: "bg-rose-100", text: "text-rose-700", border: "border-rose-300" } },
  { key: "PERSONAL", label: "Personal", colors: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-300" } },
] as const;

export type Category = (typeof CATEGORIES)[number]["key"];

export const DEFAULT_CATEGORY: Category = "WRITING";

export const categoryLabels = Object.fromEntries(CATEGORIES.map((c) => [c.key, c.label])) as Record<Category, string>;

export const categoryColors = Object.fromEntries(CATEGORIES.map((c) => [c.key, c.colors])) as Record<
  Category,
  (typeof CATEGORIES)[number]["colors"]
>;

export function isCategory(value: unknown): value is Category {
  return typeof value === "string" && CATEGORIES.some((c) => c.key === value);
}

/** Safe lookups for values read from the DB, which could hold a key removed from CATEGORIES. */
export function labelFor(key: string): string {
  return isCategory(key) ? categoryLabels[key] : key;
}
export function colorsFor(key: string) {
  return isCategory(key) ? categoryColors[key] : categoryColors[DEFAULT_CATEGORY];
}
