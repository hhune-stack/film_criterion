
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArchiveItem from "@/components/ArchiveItem";
import { getAuthors, getAuthorBySlug, getArticles } from "@/data/articles";

export function generateStaticParams() {
  return getAuthors().map((author) => ({
    slug: author.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) return {};

  return {
    title: author.name,
    description: author.bio,
  };
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) notFound();

  const articles = getArticles()
    .filter((article) => article.author.slug === slug)
    .sort(
      (a, b) =>
        Number(a.number.slice(1)) - Number(b.number.slice(1))
    );

  return (
    <main>
      <section className="mx-auto max-w-[720px] px-7 pt-16 pb-24 sm:px-8 sm:pt-20">
        <Link
          href="/authors"
          className="text-[12px] tracking-[0.12em] text-neutral-400 transition-opacity hover:opacity-50"
        >
          ← AUTHORS
        </Link>

        <div className="mt-12 border-b border-neutral-300 pb-10">
          <p className="text-[11px] tracking-[0.2em] text-neutral-400">
            AUTHOR
          </p>

          <h1 className="mt-5 text-[25px] font-serif tracking-tight sm:text-[32px]">
            {author.name}
          </h1>

          {author.title && (
            <p className="mt-3 text-[12px] text-neutral-400">
              {author.title}
            </p>
          )}

          <p className="mt-6 whitespace-pre-line text-[13px] leading-[2.1] text-neutral-500">
            {author.bio}
          </p>

          {(author.instagram || author.website || author.email) && (
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {author.instagram && (
                <a
                  href={author.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
                >
                  Instagram ↗
                </a>
              )}

              {author.website && (
                <a
                  href={author.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
                >
                  Website ↗
                </a>
              )}

              {author.email && (
                <a
                  href={`mailto:${author.email}`}
                  className="text-[11px] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
                >
                  Contact ↗
                </a>
              )}
            </div>
          )}
        </div>

        <div className="mt-12">
          <p className="text-[11px] tracking-[0.2em] text-neutral-400">
            ARTICLES
          </p>

          <div className="mt-6">
            {articles.length > 0 ? (
              articles.map((article) => (
                <ArchiveItem
                  key={article.number}
                  href={`/articles/${article.number.slice(1)}`}
                  number={article.number}
                  date={article.date}
                  title={article.title}
                  film={article.film}
                  director={article.director}
                  country={article.country}
                  year={article.year}
                  duration={article.duration}
                  author={article.author.name}
                />
              ))
            ) : (
              <p className="text-[13px] leading-[2] text-neutral-400">
                まだ掲載された記事はありません。
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
