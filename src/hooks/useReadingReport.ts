import { useMemo, useState } from "react";
import {
  type Book,
  type Genre,
  books,
  MONTHS,
  GENRE_COLORS,
  booksPerMonth,
  pagesPerMonth,
  genreCounts,
} from "../data/books";

export type Filters = {
  genre: Genre | "all";
  minRating: number;
};

export type ReportData = {
  filteredBooks: Book[];
  totalBooks: number;
  totalPages: number;
  avgRating: string;
  bestMonth: string;
  favGenre: Genre;
  monthly: number[];
  monthlyPages: number[];
  genres: { genre: Genre; count: number }[];
};

export function useReadingReport() {
  const [filters, setFilters] = useState<Filters>({
    genre: "all",
    minRating: 1,
  });

  const report = useMemo((): ReportData => {
    const filtered = books.filter((b) => {
      if (filters.genre !== "all" && b.genre !== filters.genre) return false;
      if (b.rating < filters.minRating) return false;
      return true;
    });

    const total = filtered.length;
    const pages = filtered.reduce((s, b) => s + b.pages, 0);
    const avg = total > 0
      ? (filtered.reduce((s, b) => s + b.rating, 0) / total).toFixed(1)
      : "0";
    const monthly = booksPerMonth(filtered);
    const monthlyPages = pagesPerMonth(filtered);
    const genres = genreCounts(filtered);
    const bestIdx = monthly.indexOf(Math.max(...monthly));

    return {
      filteredBooks: filtered,
      totalBooks: total,
      totalPages: pages,
      avgRating: avg,
      bestMonth: monthly[bestIdx] > 0 ? MONTHS[bestIdx] : "-",
      favGenre: genres.length > 0 ? genres[0].genre : "小説",
      monthly,
      monthlyPages,
      genres,
    };
  }, [filters]);

  return { filters, setFilters, report, MONTHS, GENRE_COLORS };
}
