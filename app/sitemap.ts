import type { MetadataRoute } from "next";
import { getArticles } from "@/data/articles";

const baseUrl =
  "https://contrecamp-e18gvas07-hhu4.vercel.app";

function getValidDate(date: string): Date {
  const match = date.match(/^(\d{4})\.(\d{2})\.(\d{2})$/);

  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const parsedDate = new Date(year, month - 1, day);

    if (
      parsedDate.getFullYear() === year &&
      parsedDate.getMonth() === month - 1 &&
      parsedDate.getDate() === day
    ) {
      return parsedDate;
    }
  }

  return new Date();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles();

  const staticPages = [
    "",
    "/latest",
    "/archive",
    "/theme",
    "/about",
    "/contribution",
  ];

  const articlePages = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.number.slice(1)}`,
    lastModified: getValidDate(article.date),
  }));

  return [
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
    })),

    ...articlePages,
  ];
}