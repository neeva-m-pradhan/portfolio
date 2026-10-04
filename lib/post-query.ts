import type { Prisma } from "@prisma/client";

/** Parses a 1-based page number from a query string value. */
export function parsePage(value: string | null | undefined): number {
  const n = Number.parseInt(value ?? "1", 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/** Case-insensitive title/excerpt match, or undefined when there's no search term. */
export function searchFilter(q: string | null | undefined): Prisma.PostWhereInput | undefined {
  const term = q?.trim().slice(0, 100);
  if (!term) return undefined;
  return {
    OR: [
      { title: { contains: term, mode: "insensitive" } },
      { excerpt: { contains: term, mode: "insensitive" } },
    ],
  };
}
