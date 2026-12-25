
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import { getArticles } from "@/data/articles";

export default function Home() {
  const latestArticles = getArticles().slice(0, 3);

  return (
    <>
      <Intro />
      <main>
        <Hero />

        <section className="mx-auto max-w-[1200px] px-7 pb-10 sm:px-8">
          <div className="max-w-[1040px]">
            <div className="pt-0">
              <p className="text-[11px] tracking-[0.28em] text-neutral-500">
                LATEST
              </p>
            </div>

            <div className="mt-2">
              {latestArticles.map((article, index) => (
                <div
                  key={article.number}
                  className={index === 0 ? "mb-8" : ""}
                >
                  <ArticleCard
                    href={`/articles/${article.number.slice(1)}`}
                    number={article.number}
                    category={article.category}
                    date={article.date}
                    title={article.title}
                    film={article.film}
                    director={article.director}
                    country={article.country}
                    year={article.year}
                    duration={article.duration}
                    author={article.author.name}
                    featured={index === 0}
                  />
                </div>
              ))}
            </div>

            <div className="mt-10 text-right">
              <Link
                href="/latest"
                className="text-xs tracking-[0.15em] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
              >
                VIEW ALL →
              </Link>
            </div>
          </div>
        </section>

        <section
          id="contribution"
          className="mx-auto max-w-[1200px] px-7 pb-8 sm:px-8"
        >
          <div className="max-w-[1040px] border-t border-neutral-300 pt-8">
            <p className="text-[11px] tracking-[0.2em] text-neutral-500">
              CONTRIBUTION
            </p>

            <div className="mt-3 max-w-[640px]">
              <h2 className="font-serif text-[20px] tracking-tight sm:text-[24px]">
                寄稿について
              </h2>

              <p className="mt-6 text-[14px] leading-[2.1] text-neutral-600">
                CONTRECHAMPでは、映画について考える文章を募集しています。
                映画をめぐる批評、エッセイ、対話など、映画から世界へ向けて思考を開く文章をお待ちしています。
              </p>

              <Link
                href="/contribution"
                className="mt-5 inline-block text-xs tracking-[0.15em] text-neutral-500 underline underline-offset-4 transition-opacity hover:opacity-50"
              >
                READ MORE
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
