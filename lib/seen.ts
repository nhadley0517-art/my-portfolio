/* Which case studies this visitor has already read through, this session.
 * Section reveals play the first time only: on a second look they'd just be
 * a delay between someone and the text they came back for. */

const KEY = "seen-case-studies";

function read(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function markSeen(slug: string) {
  try {
    const all = read();
    if (!all.includes(slug)) sessionStorage.setItem(KEY, JSON.stringify([...all, slug]));
  } catch {}
}

export function wasSeen(slug: string | null): boolean {
  return !!slug && read().includes(slug);
}

/** The case study open right now, from the overlay's ?p= param. */
export function currentSlug(): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("p");
}
