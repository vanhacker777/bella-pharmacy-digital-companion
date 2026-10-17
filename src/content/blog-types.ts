export type Post = {
  slug: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  sections: [string, string][];
};

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!:,.()]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function a(
  title: string,
  category: string,
  image: string,
  excerpt: string,
  sections: [string, string][],
): Post {
  return { slug: slugify(title), title, category, image: `/images/${image}`, excerpt, sections };
}
