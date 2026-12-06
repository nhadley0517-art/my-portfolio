import type { ComponentType } from "react";
import type { PostMeta } from "*.mdx";

import WaxOnWaxOff, { meta as waxOnWaxOff } from "./wax-on-wax-off.mdx";

export interface Post extends PostMeta {
  Component: ComponentType<Record<string, unknown>>;
}

/** Adding a post: drop a .mdx file in this folder with an `export const meta`
 *  block, then add one line here. Bundlers can't glob a directory at build
 *  time in a way that survives static export, so the list stays explicit. */
// designing-with-sound.mdx and shipping-an-app-in-two-weeks.mdx are early
// placeholder drafts, kept on disk but not published.
export const POSTS: Post[] = [
  { ...waxOnWaxOff, Component: WaxOnWaxOff },
].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
