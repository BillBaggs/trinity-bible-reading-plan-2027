import { BIBLE_BOOKS } from '../data/books';
import { READING_PLAN, ReadingDay } from '../data/readingPlan';

export interface SearchResultWeek {
  kind: 'week';
  weekNumber: number;
  dateRange: string;
  liturgicalLabel: string | null;
  score: number;
}

export interface SearchResultDay {
  kind: 'day';
  weekNumber: number;
  dateRange: string;
  day: ReadingDay;
  matchedLabel: string;
  score: number;
}

export interface SearchResultBook {
  kind: 'book';
  bookId: string;
  name: string;
  shortName: string;
  chapters: number;
  testament: string;
  score: number;
}

export interface SearchResults {
  books: SearchResultBook[];
  days: SearchResultDay[];
  weeks: SearchResultWeek[];
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchPlan(rawQuery: string): SearchResults {
  const q = normalize(rawQuery);
  if (!q) return { books: [], days: [], weeks: [] };

  // Parse optional "<book> <chapter>" pattern, e.g., "ps 119", "rom 8", "1 cor 13", "gen 1"
  const chMatch = q.match(/^([1-3]?\s*[a-z]+)\s+(\d+)$/);
  const bookToken = chMatch ? chMatch[1].replace(/\s+/g, ' ').trim() : null;
  const chapterNum = chMatch ? Number(chMatch[2]) : null;

  const matchedBookIds = new Set<string>();
  const books: SearchResultBook[] = [];

  for (const b of BIBLE_BOOKS) {
    const nName = normalize(b.name);
    const nShort = normalize(b.shortName);
    const nNoSpace = nName.replace(/\s+/g, '');
    const qNoSpace = q.replace(/\s+/g, '');
    const token = bookToken ?? q;
    const tokenNoSpace = token.replace(/\s+/g, '');

    let score = 0;
    if (nName === token || nShort === token || nNoSpace === tokenNoSpace) score = 100;
    else if (b.id === 'ps' && (token === 'psalm' || token === 'psa')) score = 95;
    else if (b.id === 'exod' && token === 'exod') score = 95;
    else if (b.id === 'song' && (token === 'sos' || token === 'song of songs')) score = 95;
    else if (nName.startsWith(token) || nShort.startsWith(token)) score = 75;
    else if (nName.includes(token) || nNoSpace.includes(qNoSpace)) score = 45;

    if (score > 0) {
      matchedBookIds.add(b.id);
      if (!chapterNum) {
        books.push({
          kind: 'book',
          bookId: b.id,
          name: b.name,
          shortName: b.shortName,
          chapters: b.chapters,
          testament: b.testament,
          score,
        });
      }
    }
  }

  // Weeks matching number or liturgical label or date
  const weeks: SearchResultWeek[] = [];
  const weekNumMatch = q.match(/^(?:week|wk)?\s*(\d{1,2})$/);
  const targetWeek = weekNumMatch ? Number(weekNumMatch[1]) : null;

  for (const w of READING_PLAN) {
    let score = 0;
    if (targetWeek && w.weekNumber === targetWeek) score = 100;
    if (w.liturgicalLabel && normalize(w.liturgicalLabel).includes(q)) {
      score = Math.max(score, 85);
    }
    if (normalize(w.dateRange).includes(q)) {
      score = Math.max(score, 60);
    }
    if (score > 0) {
      weeks.push({
        kind: 'week',
        weekNumber: w.weekNumber,
        dateRange: w.dateRange,
        liturgicalLabel: w.liturgicalLabel,
        score,
      });
    }
  }

  // Days matching passage label or specific book + chapter
  const days: SearchResultDay[] = [];
  for (const w of READING_PLAN) {
    for (const d of w.days) {
      let bestScore = 0;
      let matchedLabel = '';
      for (const p of d.passages) {
        const nLabel = normalize(p.label);
        if (chapterNum && matchedBookIds.has(p.bookId) && p.chapters.includes(chapterNum)) {
          bestScore = 100;
          matchedLabel = p.label;
          break;
        }
        if (nLabel === q) {
          bestScore = 95;
          matchedLabel = p.label;
        } else if (nLabel.includes(q)) {
          if (bestScore < 65) {
            bestScore = 65;
            matchedLabel = p.label;
          }
        } else if (!chapterNum && matchedBookIds.has(p.bookId)) {
          if (bestScore < 40) {
            bestScore = 40;
            matchedLabel = p.label;
          }
        }
      }
      if (bestScore > 0) {
        days.push({
          kind: 'day',
          weekNumber: w.weekNumber,
          dateRange: w.dateRange,
          day: d,
          matchedLabel,
          score: bestScore,
        });
      }
    }
  }

  books.sort((a, b) => b.score - a.score);
  weeks.sort((a, b) => b.score - a.score || a.weekNumber - b.weekNumber);
  days.sort((a, b) => b.score - a.score || a.weekNumber - b.weekNumber || a.day.dayIndex - b.day.dayIndex);

  return {
    books: books.slice(0, 6),
    weeks: weeks.slice(0, 6),
    days: days.slice(0, 12),
  };
}
