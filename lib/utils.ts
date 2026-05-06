import slugify from "slugify";
import { format, formatDistanceToNow } from "date-fns";

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function createSlug(text: string): string {
  return slugify(text, { lower: true, strict: true, trim: true });
}

export function formatDate(date: Date | string | null): string {
  if (!date) return "Draft";
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, "MMMM d, yyyy");
}

export function formatDateShort(date: Date | string | null): string {
  if (!date) return "Draft";
  const d = typeof date === "string" ? new Date(date) : date;
  return format(d, "MMM d, yyyy");
}

export function timeAgo(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function parseTags(tagsJson: string): string[] {
  try {
    return JSON.parse(tagsJson);
  } catch {
    return [];
  }
}

export function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.replace(/<[^>]+>/g, "").split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  WRITING: { bg: "bg-gold-100", text: "text-gold-700", border: "border-gold-300" },
  MINDFULNESS: { bg: "bg-forest-100", text: "text-forest-700", border: "border-forest-300" },
  CULTURE: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-300" },
  LEADERSHIP: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-300" },
  PHILANTHROPY: { bg: "bg-rose-100", text: "text-rose-700", border: "border-rose-300" },
  PERSONAL: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-300" },
};

export const categoryLabels: Record<string, string> = {
  WRITING: "Writing",
  MINDFULNESS: "Mindfulness",
  CULTURE: "Culture",
  LEADERSHIP: "Leadership",
  PHILANTHROPY: "Philanthropy",
  PERSONAL: "Personal",
};
