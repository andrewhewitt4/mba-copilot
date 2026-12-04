// Featured Cases: a few of the student's uploaded documents, shown in the sidebar as a
// reminder of past topics. The pick is stable for a day (so it doesn't jump on every
// render or reload) and the Shuffle button moves to the next pick.

/** How many cases the sidebar features at once. */
export const FEATURED_COUNT = 3;

interface FeaturableDocument {
  id: string;
  filename: string;
}

/**
 * A readable title from a stored path: the file name without its folders or
 * extension, with underscores and dashes as spaces ("Finance/Apple_Case-2024.pdf" →
 * "Apple Case 2024").
 */
export function caseTitle(filename: string): string {
  const name = filename.split('/').pop() ?? filename;
  const title = name
    .replace(/\.[A-Za-z0-9]{1,5}$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return title || filename;
}

/** The folders a document sits in ("Finance / Week 3"), or null at the top level. */
export function caseFolder(filename: string): string | null {
  const parts = filename.split('/').filter(Boolean);
  return parts.length > 1 ? parts.slice(0, -1).join(' / ') : null;
}

/** Days since 1 January 1970 in the browser's own time zone: the pick changes at local midnight. */
export function daySeed(now: Date): number {
  const localMidnight = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor(localMidnight / 86_400_000);
}

/** A small, stable string hash (FNV-1a), so a seed orders documents the same way every time. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Up to `count` documents to feature for a seed. The same seed and documents always
 * give the same pick; a different seed usually gives a different one.
 */
export function pickFeatured<T extends FeaturableDocument>(
  documents: readonly T[],
  seed: number,
  count: number = FEATURED_COUNT,
): T[] {
  return [...documents]
    .map((doc) => ({ doc, key: hash(`${seed}:${doc.id}`) }))
    .sort((a, b) => a.key - b.key || a.doc.id.localeCompare(b.doc.id))
    .slice(0, Math.max(0, count))
    .map(({ doc }) => doc);
}

/** The question a featured case asks, answered from that one document. */
export function refresherQuestion(title: string): string {
  return (
    `Give me a quick refresher on "${title}": the core issue, the key facts and numbers, ` +
    'the decision or recommendation, and the main takeaways I should remember.'
  );
}
