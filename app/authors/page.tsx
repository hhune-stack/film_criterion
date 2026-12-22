
import Link from "next/link";
import { getAuthors } from "@/data/articles";

export default function AuthorsPage() {
  const authors = getAuthors();

  return (
    <main>
      <section className="mx-auto max-w-[1200px] px-8 pt-28 pb-24">
        <div className="max-w-[1040px]">
          <div className="border-b border-neutral-300 pb-8">
            <p className="text-[11px] tracking-[0.2em] text-neutral-400">
              AUTHORS
            </p>

            <h1 className="mt-4 text-[40px] font-serif tracking-tight">
              Authors
            </h1>

            <p className="mt-4 max-w-[560px] text-[14px] leading-[1.9] text-neutral-500">
              CONTRECHAMPに参加する書き手。
              それぞれの視点から、映画について考える文章を執筆しています。
            </p>
          </div>

          <div className="mt-14">
            {authors.map((author) => (
              <div
                key={author.slug}
                className="border-b border-neutral-200 py-8"
              >
                <Link
                  href={`/authors/${author.slug}`}
                  className="group block"
                >
                  <h2 className="text-[19px] font-serif transition-opacity group-hover:opacity-50">
                    {author.name}
                  </h2>

                  {author.title && (
                    <p className="mt-2 text-[11px] text-neutral-400">
                      {author.title}
                    </p>
                  )}

                  <p className="mt-4 max-w-[680px] whitespace-pre-line text-[13px] leading-[2.1] text-neutral-500">
                    {author.bio}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
