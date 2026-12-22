
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type BodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Author = {
  slug: string;
  name: string;
  title?: string;
  bio: string;
  instagram?: string;
  website?: string;
  email?: string;
};

export type Article = {
  number: string;
  published: boolean;
  category: string;
  date: string;
  title: string;
  film: string;
  originalTitle: string;
  director: string;
  country: string;
  year: string;
  releaseNote: string;
  duration: string;
  image?: string;
  officialSite?: string;
  themes: string[];
  body: BodyBlock[];
  references: string[];
  author: Author;
  related: string[];
};

const articlesDirectory = path.join(process.cwd(), "content", "articles");
const authorsDirectory = path.join(process.cwd(), "content", "authors");

function stringValue(value: unknown): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : "";
}

function stringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function parseBody(content: string): BodyBlock[] {
  const blocks: BodyBlock[] = [];
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    const text = paragraphLines.join(" ").trim();
    if (text) blocks.push({ type: "paragraph", text });
    paragraphLines = [];
  };

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      continue;
    }

    if (trimmed.startsWith("## ")) {
      flushParagraph();
      blocks.push({
        type: "heading",
        text: trimmed.replace(/^##\s+/, ""),
      });
      continue;
    }

    if (trimmed.startsWith("> ")) {
      flushParagraph();
      blocks.push({
        type: "quote",
        text: trimmed.replace(/^>\s+/, ""),
      });
      continue;
    }

    const image = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      flushParagraph();
      blocks.push({
        type: "image",
        alt: image[1],
        src: image[2],
      });
      continue;
    }

    paragraphLines.push(trimmed);
  }

  flushParagraph();
  return blocks;
}

function sortNewestFirst(a: Article, b: Article) {
  return (
    Number(b.number.replace(/^#/, "")) -
    Number(a.number.replace(/^#/, ""))
  );
}

// 著者データを読み込む
export function getAuthors(): Author[] {
  if (!fs.existsSync(authorsDirectory)) return [];

  return fs
    .readdirSync(authorsDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const source = fs.readFileSync(
        path.join(authorsDirectory, fileName),
        "utf8"
      );

      const { data } = matter(source);

      return {
        slug: stringValue(data.slug),
        name: stringValue(data.name),
        title: stringValue(data.title) || undefined,
        bio: stringValue(data.bio),
        instagram: stringValue(data.instagram) || undefined,
        website: stringValue(data.website) || undefined,
        email: stringValue(data.email) || undefined,
      };
    })
    .filter((author) => author.slug && author.name);
}

// 著者IDから著者データを取得する
export function getAuthorBySlug(slug: string): Author | undefined {
  return getAuthors().find((author) => author.slug === slug);
}

// 記事データを読み込む
export function getArticles(): Article[] {
  if (!fs.existsSync(articlesDirectory)) return [];

  return fs
    .readdirSync(articlesDirectory)
    .filter(
  (fileName) =>
    fileName.endsWith(".md") &&
    !fileName.startsWith("_")
)
    .map((fileName) => {
      const source = fs.readFileSync(
        path.join(articlesDirectory, fileName),
        "utf8"
      );

      const { data, content } = matter(source);

      // 記事に記載された著者IDからプロフィールを取得
      const authorSlug =
        typeof data.author === "string"
          ? data.author
          : "";

      const author = getAuthorBySlug(authorSlug);

      if (!author) {
        throw new Error(
          `著者 "${authorSlug}" が見つかりません。記事: ${fileName}`
        );
      }

      return {
        number: stringValue(data.number),

        // published を書かない記事は公開。
        // false の記事だけ下書きとして除外する。
        published: data.published !== false,

        category: stringValue(data.category),
        date: stringValue(data.date),
        title: stringValue(data.title),
        film: stringValue(data.film),
        originalTitle: stringValue(data.originalTitle),
        director: stringValue(data.director),
        country: stringValue(data.country),
        year: stringValue(data.year),
        releaseNote: stringValue(data.releaseNote),
        duration: stringValue(data.duration),

        image: stringValue(data.image) || undefined,
        officialSite: stringValue(data.officialSite) || undefined,

        themes: stringList(data.themes),
        body: parseBody(content),
        references: stringList(data.references),

        author,

        related: stringList(data.related),
      } satisfies Article;
    })
    .filter((article) => article.number && article.published)
    .sort(sortNewestFirst);
}

export function getArticleById(id: string): Article | undefined {
  return getArticles().find((article) => article.number === `#${id}`);
}
