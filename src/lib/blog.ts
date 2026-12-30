import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import { z } from "zod";
import type { BlogHeading, BlogPost, BlogPostMeta } from "@/types/blog";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "content", "blog");
const POST_EXTENSION = ".mdx";
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const blogFrontmatterSchema = z.object({
  title: z.string().trim().min(1, "title is required"),
  excerpt: z.string().trim().min(1, "excerpt is required"),
  publishedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "publishedAt must use YYYY-MM-DD")
    .refine(
      (value) => !Number.isNaN(Date.parse(`${value}T00:00:00Z`)),
      "publishedAt must be a valid date",
    ),
  readingTime: z
    .number()
    .int("readingTime must be a whole number of minutes")
    .positive("readingTime must be greater than zero"),
  tags: z.array(z.string().trim().min(1)).min(1, "at least one tag is required"),
  featured: z.boolean().default(false),
  slug: z.string().regex(SLUG_PATTERN, "slug must be lowercase kebab-case").optional(),
});

function getPostFilePath(slug: string): string {
  return path.join(BLOG_CONTENT_DIR, `${slug}${POST_EXTENSION}`);
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/~~(.*?)~~/g, "$1")
    .trim();
}

function extractHeadings(content: string): BlogHeading[] {
  const slugger = new GithubSlugger();
  const headings: BlogHeading[] = [];
  let fenceCharacter: string | null = null;

  for (const line of content.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (fenceCharacter === null) {
        fenceCharacter = marker;
      } else if (fenceCharacter === marker) {
        fenceCharacter = null;
      }
      continue;
    }

    if (fenceCharacter !== null) continue;

    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!headingMatch) continue;

    const level = headingMatch[1].length;
    const text = stripInlineMarkdown(headingMatch[2]);
    // Run every heading through the slugger so duplicate counters match
    // rehype-slug, which assigns ids to all heading levels.
    const id = slugger.slug(text);

    if ((level === 2 || level === 3) && text.length > 0) {
      headings.push({ id, text, level });
    }
  }

  return headings;
}

function parsePostFile(slug: string): BlogPost {
  const filePath = getPostFilePath(slug);
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  const parsed = blogFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid blog frontmatter in content/blog/${slug}${POST_EXTENSION}: ${details}`);
  }

  const frontmatter = parsed.data;

  if (frontmatter.slug && frontmatter.slug !== slug) {
    throw new Error(
      `Frontmatter slug "${frontmatter.slug}" does not match filename "${slug}${POST_EXTENSION}". Remove the slug field or rename the file.`,
    );
  }

  const meta: BlogPostMeta = {
    slug,
    title: frontmatter.title,
    excerpt: frontmatter.excerpt,
    publishedAt: frontmatter.publishedAt,
    readingTime: frontmatter.readingTime,
    tags: frontmatter.tags,
    featured: frontmatter.featured,
  };

  const markdown = content.trim();

  return {
    ...meta,
    content: markdown,
    headings: extractHeadings(markdown),
  };
}

function toMeta(post: BlogPost): BlogPostMeta {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    readingTime: post.readingTime,
    tags: post.tags,
    featured: post.featured,
  };
}

export function getBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) return [];

  return fs
    .readdirSync(BLOG_CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(POST_EXTENSION))
    .map((entry) => {
      const slug = entry.name.slice(0, -POST_EXTENSION.length);
      if (!SLUG_PATTERN.test(slug)) {
        throw new Error(
          `Invalid blog filename "content/blog/${entry.name}". Use lowercase kebab-case, for example my-new-story${POST_EXTENSION}.`,
        );
      }
      return slug;
    });
}

export function getAllBlogPosts(): BlogPost[] {
  return getBlogSlugs()
    .map(parsePostFile)
    .sort((a, b) => {
      const dateOrder = b.publishedAt.localeCompare(a.publishedAt);
      return dateOrder !== 0 ? dateOrder : a.title.localeCompare(b.title);
    });
}

export function getBlogPostMetas(): BlogPostMeta[] {
  return getAllBlogPosts().map(toMeta);
}

export function getBlogPost(slug: string): BlogPost | null {
  if (!SLUG_PATTERN.test(slug) || !fs.existsSync(getPostFilePath(slug))) {
    return null;
  }

  return parsePostFile(slug);
}

export async function getMdxPostComponent(slug: string): Promise<ComponentType> {
  const { default: Post } = await import(`../../content/blog/${slug}.mdx`);
  return Post;
}
