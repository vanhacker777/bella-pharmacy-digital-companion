import { posts1 } from "./posts-1";
import { posts2 } from "./posts-2";
export type { Post } from "./blog-types";

export const posts = [...posts1, ...posts2];
export const categories = Array.from(new Set(posts.map((p) => p.category)));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
