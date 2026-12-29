import { BOOK_MAP } from '../data/books';
import { ReadingDay, ReadingPassage } from '../data/readingPlan';

function esvBookName(bookId: string): string {
  const book = BOOK_MAP[bookId];
  if (!book) return bookId;
  // ESV uses singular "Psalm" for individual chapter references
  if (bookId === 'ps') return 'Psalm';
  return book.name;
}

function formatPassageForEsv(bookId: string, chapters: number[]): string {
  const bookName = esvBookName(bookId).replace(/\s+/g, '+');
  if (chapters.length === 0) return bookName;
  if (chapters.length === 1) return `${bookName}+${chapters[0]}`;
  const first = chapters[0];
  const last = chapters[chapters.length - 1];
  const isContiguous = last - first + 1 === chapters.length;
  if (isContiguous) return `${bookName}+${first}-${last}`;
  return chapters.map((ch) => `${bookName}+${ch}`).join(',+');
}

export function getEsvPassageUrl(passage: ReadingPassage): string {
  return `https://www.esv.org/${formatPassageForEsv(passage.bookId, passage.chapters)}/`;
}

export function getEsvChapterUrl(bookId: string, chapter: number): string {
  return `https://www.esv.org/${formatPassageForEsv(bookId, [chapter])}/`;
}

export function getEsvBookUrl(bookId: string, chapter = 1): string {
  return getEsvChapterUrl(bookId, chapter);
}

export function getEsvDayUrl(day: ReadingDay): string {
  const query = day.passages
    .map((p) => formatPassageForEsv(p.bookId, p.chapters))
    .join(';+');
  return `https://www.esv.org/${query}/`;
}
