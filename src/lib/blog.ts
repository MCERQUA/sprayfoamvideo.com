import fs from "fs";
import path from "path";
import readingTime from "reading-time";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: "Pros & Cons" | "Comparisons" | "DIY vs. Pro" | "Cost";
  image: string;
}

export const POSTS: PostMeta[] = [
  {
    slug: "spray-foam-insulation-pros-and-cons",
    title: "Spray Foam Insulation Pros and Cons: What the Videos Don't Always Show You",
    description:
      "An honest pros/cons roundup — real benefits and real homeowner concerns, beyond marketing-video framing.",
    date: "2026-07-14",
    category: "Pros & Cons",
    image: "/images/category-before-after.jpg",
  },
  {
    slug: "open-cell-vs-closed-cell-spray-foam",
    title: "Open Cell vs. Closed Cell Spray Foam: Side-by-Side Video Comparison",
    description:
      "Density, R-value per inch, vapor permeability, cost, and best-use cases — compared directly.",
    date: "2026-07-21",
    category: "Comparisons",
    image: "/images/category-application-installation.jpg",
  },
  {
    slug: "diy-spray-foam-insulation-vs-hiring-a-pro",
    title: "DIY Spray Foam Insulation vs. Hiring a Pro: What the Videos Reveal",
    description:
      "A fair look at DIY kits vs. professional rig application, and an honest decision framework.",
    date: "2026-07-28",
    category: "DIY vs. Pro",
    image: "/images/category-installer-training.jpg",
  },
  {
    slug: "how-much-does-spray-foam-insulation-cost",
    title: "How Much Does Spray Foam Insulation Cost? Real Job Videos Breakdown",
    description:
      "The real cost drivers — material type, square footage, region, and prep work — explained.",
    date: "2026-08-04",
    category: "Cost",
    image: "/images/category-homeowner-education.jpg",
  },
];

const postsDirectory = path.join(process.cwd(), "src/content/posts");

export function getAllPosts() {
  return [...POSTS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostMeta(slug: string): PostMeta | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getReadTime(slug: string): string {
  try {
    const filePath = path.join(postsDirectory, `${slug}.mdx`);
    const content = fs.readFileSync(filePath, "utf8");
    return readingTime(content).text;
  } catch {
    return "5 min read";
  }
}
