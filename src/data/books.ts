export type Testament = 'OT' | 'NT';

export interface BibleBook {
  id: string;
  name: string;
  shortName: string;
  testament: Testament;
  category: string;
  chapters: number;
}

export const BIBLE_BOOKS: BibleBook[] = [
  {
    "id": "gen",
    "name": "Genesis",
    "shortName": "Gen",
    "testament": "OT",
    "category": "Law",
    "chapters": 50
  },
  {
    "id": "exod",
    "name": "Exodus",
    "shortName": "Ex",
    "testament": "OT",
    "category": "Law",
    "chapters": 40
  },
  {
    "id": "lev",
    "name": "Leviticus",
    "shortName": "Lev",
    "testament": "OT",
    "category": "Law",
    "chapters": 27
  },
  {
    "id": "num",
    "name": "Numbers",
    "shortName": "Num",
    "testament": "OT",
    "category": "Law",
    "chapters": 36
  },
  {
    "id": "deut",
    "name": "Deuteronomy",
    "shortName": "Deut",
    "testament": "OT",
    "category": "Law",
    "chapters": 34
  },
  {
    "id": "josh",
    "name": "Joshua",
    "shortName": "Josh",
    "testament": "OT",
    "category": "History",
    "chapters": 24
  },
  {
    "id": "judg",
    "name": "Judges",
    "shortName": "Judg",
    "testament": "OT",
    "category": "History",
    "chapters": 21
  },
  {
    "id": "ruth",
    "name": "Ruth",
    "shortName": "Ruth",
    "testament": "OT",
    "category": "History",
    "chapters": 4
  },
  {
    "id": "1sam",
    "name": "1 Samuel",
    "shortName": "1 Sam",
    "testament": "OT",
    "category": "History",
    "chapters": 31
  },
  {
    "id": "2sam",
    "name": "2 Samuel",
    "shortName": "2 Sam",
    "testament": "OT",
    "category": "History",
    "chapters": 24
  },
  {
    "id": "1kgs",
    "name": "1 Kings",
    "shortName": "1 Kgs",
    "testament": "OT",
    "category": "History",
    "chapters": 22
  },
  {
    "id": "2kgs",
    "name": "2 Kings",
    "shortName": "2 Kgs",
    "testament": "OT",
    "category": "History",
    "chapters": 25
  },
  {
    "id": "1chr",
    "name": "1 Chronicles",
    "shortName": "1 Chr",
    "testament": "OT",
    "category": "History",
    "chapters": 29
  },
  {
    "id": "2chr",
    "name": "2 Chronicles",
    "shortName": "2 Chr",
    "testament": "OT",
    "category": "History",
    "chapters": 36
  },
  {
    "id": "ezra",
    "name": "Ezra",
    "shortName": "Ezra",
    "testament": "OT",
    "category": "History",
    "chapters": 10
  },
  {
    "id": "neh",
    "name": "Nehemiah",
    "shortName": "Neh",
    "testament": "OT",
    "category": "History",
    "chapters": 13
  },
  {
    "id": "esth",
    "name": "Esther",
    "shortName": "Esth",
    "testament": "OT",
    "category": "History",
    "chapters": 10
  },
  {
    "id": "job",
    "name": "Job",
    "shortName": "Job",
    "testament": "OT",
    "category": "Poetry & Wisdom",
    "chapters": 42
  },
  {
    "id": "ps",
    "name": "Psalms",
    "shortName": "Ps",
    "testament": "OT",
    "category": "Poetry & Wisdom",
    "chapters": 150
  },
  {
    "id": "prov",
    "name": "Proverbs",
    "shortName": "Prov",
    "testament": "OT",
    "category": "Poetry & Wisdom",
    "chapters": 31
  },
  {
    "id": "eccl",
    "name": "Ecclesiastes",
    "shortName": "Eccl",
    "testament": "OT",
    "category": "Poetry & Wisdom",
    "chapters": 12
  },
  {
    "id": "song",
    "name": "Song of Solomon",
    "shortName": "Song",
    "testament": "OT",
    "category": "Poetry & Wisdom",
    "chapters": 8
  },
  {
    "id": "isa",
    "name": "Isaiah",
    "shortName": "Isa",
    "testament": "OT",
    "category": "Major Prophets",
    "chapters": 66
  },
  {
    "id": "jer",
    "name": "Jeremiah",
    "shortName": "Jer",
    "testament": "OT",
    "category": "Major Prophets",
    "chapters": 52
  },
  {
    "id": "lam",
    "name": "Lamentations",
    "shortName": "Lam",
    "testament": "OT",
    "category": "Major Prophets",
    "chapters": 5
  },
  {
    "id": "ezek",
    "name": "Ezekiel",
    "shortName": "Ezek",
    "testament": "OT",
    "category": "Major Prophets",
    "chapters": 48
  },
  {
    "id": "dan",
    "name": "Daniel",
    "shortName": "Dan",
    "testament": "OT",
    "category": "Major Prophets",
    "chapters": 12
  },
  {
    "id": "hos",
    "name": "Hosea",
    "shortName": "Hos",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 14
  },
  {
    "id": "joel",
    "name": "Joel",
    "shortName": "Joel",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 3
  },
  {
    "id": "amos",
    "name": "Amos",
    "shortName": "Amos",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 9
  },
  {
    "id": "obad",
    "name": "Obadiah",
    "shortName": "Obad",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 1
  },
  {
    "id": "jonah",
    "name": "Jonah",
    "shortName": "Jonah",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 4
  },
  {
    "id": "mic",
    "name": "Micah",
    "shortName": "Mic",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 7
  },
  {
    "id": "nah",
    "name": "Nahum",
    "shortName": "Nah",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 3
  },
  {
    "id": "hab",
    "name": "Habakkuk",
    "shortName": "Hab",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 3
  },
  {
    "id": "zeph",
    "name": "Zephaniah",
    "shortName": "Zeph",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 3
  },
  {
    "id": "hag",
    "name": "Haggai",
    "shortName": "Hag",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 2
  },
  {
    "id": "zech",
    "name": "Zechariah",
    "shortName": "Zech",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 14
  },
  {
    "id": "mal",
    "name": "Malachi",
    "shortName": "Mal",
    "testament": "OT",
    "category": "Minor Prophets",
    "chapters": 4
  },
  {
    "id": "matt",
    "name": "Matthew",
    "shortName": "Matt",
    "testament": "NT",
    "category": "Gospels",
    "chapters": 28
  },
  {
    "id": "mark",
    "name": "Mark",
    "shortName": "Mark",
    "testament": "NT",
    "category": "Gospels",
    "chapters": 16
  },
  {
    "id": "luke",
    "name": "Luke",
    "shortName": "Luke",
    "testament": "NT",
    "category": "Gospels",
    "chapters": 24
  },
  {
    "id": "john",
    "name": "John",
    "shortName": "John",
    "testament": "NT",
    "category": "Gospels",
    "chapters": 21
  },
  {
    "id": "acts",
    "name": "Acts",
    "shortName": "Acts",
    "testament": "NT",
    "category": "History",
    "chapters": 28
  },
  {
    "id": "rom",
    "name": "Romans",
    "shortName": "Rom",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 16
  },
  {
    "id": "1cor",
    "name": "1 Corinthians",
    "shortName": "1 Cor",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 16
  },
  {
    "id": "2cor",
    "name": "2 Corinthians",
    "shortName": "2 Cor",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 13
  },
  {
    "id": "gal",
    "name": "Galatians",
    "shortName": "Gal",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 6
  },
  {
    "id": "eph",
    "name": "Ephesians",
    "shortName": "Eph",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 6
  },
  {
    "id": "phil",
    "name": "Philippians",
    "shortName": "Phil",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 4
  },
  {
    "id": "col",
    "name": "Colossians",
    "shortName": "Col",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 4
  },
  {
    "id": "1thess",
    "name": "1 Thessalonians",
    "shortName": "1 Thess",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 5
  },
  {
    "id": "2thess",
    "name": "2 Thessalonians",
    "shortName": "2 Thess",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 3
  },
  {
    "id": "1tim",
    "name": "1 Timothy",
    "shortName": "1 Tim",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 6
  },
  {
    "id": "2tim",
    "name": "2 Timothy",
    "shortName": "2 Tim",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 4
  },
  {
    "id": "titus",
    "name": "Titus",
    "shortName": "Titus",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 3
  },
  {
    "id": "phlm",
    "name": "Philemon",
    "shortName": "Phlm",
    "testament": "NT",
    "category": "Paul's Epistles",
    "chapters": 1
  },
  {
    "id": "heb",
    "name": "Hebrews",
    "shortName": "Heb",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 13
  },
  {
    "id": "jas",
    "name": "James",
    "shortName": "Jas",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 5
  },
  {
    "id": "1pet",
    "name": "1 Peter",
    "shortName": "1 Pet",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 5
  },
  {
    "id": "2pet",
    "name": "2 Peter",
    "shortName": "2 Pet",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 3
  },
  {
    "id": "1john",
    "name": "1 John",
    "shortName": "1 John",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 5
  },
  {
    "id": "2john",
    "name": "2 John",
    "shortName": "2 John",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 1
  },
  {
    "id": "3john",
    "name": "3 John",
    "shortName": "3 John",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 1
  },
  {
    "id": "jude",
    "name": "Jude",
    "shortName": "Jude",
    "testament": "NT",
    "category": "General Epistles",
    "chapters": 1
  },
  {
    "id": "rev",
    "name": "Revelation",
    "shortName": "Rev",
    "testament": "NT",
    "category": "Prophecy",
    "chapters": 22
  }
];

export const BOOK_MAP: Record<string, BibleBook> = Object.fromEntries(
  BIBLE_BOOKS.map((b) => [b.id, b])
);

export const TOTAL_BOOKS = 66;
export const TOTAL_CHAPTERS = 1189;
export const OT_BOOKS = BIBLE_BOOKS.filter((b) => b.testament === 'OT');
export const NT_BOOKS = BIBLE_BOOKS.filter((b) => b.testament === 'NT');
export const OT_CHAPTERS = OT_BOOKS.reduce((sum, b) => sum + b.chapters, 0);
export const NT_CHAPTERS = NT_BOOKS.reduce((sum, b) => sum + b.chapters, 0);
