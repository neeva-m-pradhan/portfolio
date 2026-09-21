const YOUTUBE_ID_PATTERNS = [
  /(?:youtube\.com\/watch\?v=)([\w-]{11})/,
  /(?:youtube\.com\/embed\/)([\w-]{11})/,
  /(?:youtube\.com\/live\/)([\w-]{11})/,
  /(?:youtu\.be\/)([\w-]{11})/,
];

export function extractYouTubeId(url: string): string | null {
  for (const pattern of YOUTUBE_ID_PATTERNS) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

// Normalizes to a bare video ID, or null if the URL isn't a recognizable
// YouTube link — used to reject junk before it's stored.
export function normalizeYouTubeUrl(url: string | null | undefined): string | null {
  if (!url?.trim()) return null;
  return extractYouTubeId(url.trim());
}
