export interface ReadingPassage {
  id: string;
  label: string;
  bookId: string;
  chapters: number[];
}

export interface ReadingDay {
  id: string;
  dayIndex: number;
  date: string;
  passages: ReadingPassage[];
}

export interface ReadingWeek {
  weekNumber: number;
  dateRange: string;
  liturgicalLabel: string | null;
  days: ReadingDay[];
}

export const PLAN_START_DATE = '2026-12-28';
export const PLAN_END_DATE = '2027-12-24';
export const TOTAL_WEEKS = 52;
export const TOTAL_DAYS = 260;

export const READING_PLAN: ReadingWeek[] = [
  {
    "weekNumber": 1,
    "dateRange": "12/27\u20131/2",
    "liturgicalLabel": "Christmastide",
    "days": [
      {
        "id": "w1d1",
        "dayIndex": 1,
        "date": "2026-12-28",
        "passages": [
          {
            "id": "w1d1p1",
            "label": "Gen 1\u20133",
            "bookId": "gen",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w1d1p2",
            "label": "Matt 1",
            "bookId": "matt",
            "chapters": [
              1
            ]
          },
          {
            "id": "w1d1p3",
            "label": "Ps 104",
            "bookId": "ps",
            "chapters": [
              104
            ]
          }
        ]
      },
      {
        "id": "w1d2",
        "dayIndex": 2,
        "date": "2026-12-29",
        "passages": [
          {
            "id": "w1d2p1",
            "label": "Gen 4\u20136",
            "bookId": "gen",
            "chapters": [
              4,
              5,
              6
            ]
          },
          {
            "id": "w1d2p2",
            "label": "Matt 2",
            "bookId": "matt",
            "chapters": [
              2
            ]
          },
          {
            "id": "w1d2p3",
            "label": "Ps 14",
            "bookId": "ps",
            "chapters": [
              14
            ]
          }
        ]
      },
      {
        "id": "w1d3",
        "dayIndex": 3,
        "date": "2026-12-30",
        "passages": [
          {
            "id": "w1d3p1",
            "label": "Gen 7\u201310",
            "bookId": "gen",
            "chapters": [
              7,
              8,
              9,
              10
            ]
          },
          {
            "id": "w1d3p2",
            "label": "Matt 3",
            "bookId": "matt",
            "chapters": [
              3
            ]
          }
        ]
      },
      {
        "id": "w1d4",
        "dayIndex": 4,
        "date": "2026-12-31",
        "passages": [
          {
            "id": "w1d4p1",
            "label": "Gen 11\u201314",
            "bookId": "gen",
            "chapters": [
              11,
              12,
              13,
              14
            ]
          },
          {
            "id": "w1d4p2",
            "label": "Matt 4",
            "bookId": "matt",
            "chapters": [
              4
            ]
          },
          {
            "id": "w1d4p3",
            "label": "Ps 91",
            "bookId": "ps",
            "chapters": [
              91
            ]
          }
        ]
      },
      {
        "id": "w1d5",
        "dayIndex": 5,
        "date": "2027-01-01",
        "passages": [
          {
            "id": "w1d5p1",
            "label": "Gen 15\u201317",
            "bookId": "gen",
            "chapters": [
              15,
              16,
              17
            ]
          },
          {
            "id": "w1d5p2",
            "label": "Matt 5",
            "bookId": "matt",
            "chapters": [
              5
            ]
          },
          {
            "id": "w1d5p3",
            "label": "Ps 25",
            "bookId": "ps",
            "chapters": [
              25
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 2,
    "dateRange": "1/3\u20131/9",
    "liturgicalLabel": "Epiphany 1/6",
    "days": [
      {
        "id": "w2d1",
        "dayIndex": 1,
        "date": "2027-01-04",
        "passages": [
          {
            "id": "w2d1p1",
            "label": "Gen 18\u201319",
            "bookId": "gen",
            "chapters": [
              18,
              19
            ]
          },
          {
            "id": "w2d1p2",
            "label": "Matt 6",
            "bookId": "matt",
            "chapters": [
              6
            ]
          },
          {
            "id": "w2d1p3",
            "label": "Ps 11",
            "bookId": "ps",
            "chapters": [
              11
            ]
          }
        ]
      },
      {
        "id": "w2d2",
        "dayIndex": 2,
        "date": "2027-01-05",
        "passages": [
          {
            "id": "w2d2p1",
            "label": "Gen 20\u201322",
            "bookId": "gen",
            "chapters": [
              20,
              21,
              22
            ]
          },
          {
            "id": "w2d2p2",
            "label": "Matt 7",
            "bookId": "matt",
            "chapters": [
              7
            ]
          },
          {
            "id": "w2d2p3",
            "label": "Ps 1",
            "bookId": "ps",
            "chapters": [
              1
            ]
          }
        ]
      },
      {
        "id": "w2d3",
        "dayIndex": 3,
        "date": "2027-01-06",
        "passages": [
          {
            "id": "w2d3p1",
            "label": "Gen 23\u201324",
            "bookId": "gen",
            "chapters": [
              23,
              24
            ]
          },
          {
            "id": "w2d3p2",
            "label": "Matt 8",
            "bookId": "matt",
            "chapters": [
              8
            ]
          }
        ]
      },
      {
        "id": "w2d4",
        "dayIndex": 4,
        "date": "2027-01-07",
        "passages": [
          {
            "id": "w2d4p1",
            "label": "Gen 25\u201326",
            "bookId": "gen",
            "chapters": [
              25,
              26
            ]
          },
          {
            "id": "w2d4p2",
            "label": "Matt 9",
            "bookId": "matt",
            "chapters": [
              9
            ]
          }
        ]
      },
      {
        "id": "w2d5",
        "dayIndex": 5,
        "date": "2027-01-08",
        "passages": [
          {
            "id": "w2d5p1",
            "label": "Gen 27\u201328",
            "bookId": "gen",
            "chapters": [
              27,
              28
            ]
          },
          {
            "id": "w2d5p2",
            "label": "Matt 10",
            "bookId": "matt",
            "chapters": [
              10
            ]
          },
          {
            "id": "w2d5p3",
            "label": "Ps 56",
            "bookId": "ps",
            "chapters": [
              56
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 3,
    "dateRange": "1/10\u20131/16",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w3d1",
        "dayIndex": 1,
        "date": "2027-01-11",
        "passages": [
          {
            "id": "w3d1p1",
            "label": "Gen 29\u201330",
            "bookId": "gen",
            "chapters": [
              29,
              30
            ]
          },
          {
            "id": "w3d1p2",
            "label": "Matt 11",
            "bookId": "matt",
            "chapters": [
              11
            ]
          },
          {
            "id": "w3d1p3",
            "label": "Ps 127",
            "bookId": "ps",
            "chapters": [
              127
            ]
          }
        ]
      },
      {
        "id": "w3d2",
        "dayIndex": 2,
        "date": "2027-01-12",
        "passages": [
          {
            "id": "w3d2p1",
            "label": "Gen 31",
            "bookId": "gen",
            "chapters": [
              31
            ]
          },
          {
            "id": "w3d2p2",
            "label": "Matt 12",
            "bookId": "matt",
            "chapters": [
              12
            ]
          },
          {
            "id": "w3d2p3",
            "label": "Ps 140",
            "bookId": "ps",
            "chapters": [
              140
            ]
          }
        ]
      },
      {
        "id": "w3d3",
        "dayIndex": 3,
        "date": "2027-01-13",
        "passages": [
          {
            "id": "w3d3p1",
            "label": "Gen 32\u201333",
            "bookId": "gen",
            "chapters": [
              32,
              33
            ]
          },
          {
            "id": "w3d3p2",
            "label": "Matt 13",
            "bookId": "matt",
            "chapters": [
              13
            ]
          }
        ]
      },
      {
        "id": "w3d4",
        "dayIndex": 4,
        "date": "2027-01-14",
        "passages": [
          {
            "id": "w3d4p1",
            "label": "Gen 34\u201335",
            "bookId": "gen",
            "chapters": [
              34,
              35
            ]
          },
          {
            "id": "w3d4p2",
            "label": "Matt 14",
            "bookId": "matt",
            "chapters": [
              14
            ]
          },
          {
            "id": "w3d4p3",
            "label": "Ps 58",
            "bookId": "ps",
            "chapters": [
              58
            ]
          }
        ]
      },
      {
        "id": "w3d5",
        "dayIndex": 5,
        "date": "2027-01-15",
        "passages": [
          {
            "id": "w3d5p1",
            "label": "Gen 36\u201337",
            "bookId": "gen",
            "chapters": [
              36,
              37
            ]
          },
          {
            "id": "w3d5p2",
            "label": "Matt 15",
            "bookId": "matt",
            "chapters": [
              15
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 4,
    "dateRange": "1/17\u20131/23",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w4d1",
        "dayIndex": 1,
        "date": "2027-01-18",
        "passages": [
          {
            "id": "w4d1p1",
            "label": "Gen 38\u201339",
            "bookId": "gen",
            "chapters": [
              38,
              39
            ]
          },
          {
            "id": "w4d1p2",
            "label": "Matt 16",
            "bookId": "matt",
            "chapters": [
              16
            ]
          },
          {
            "id": "w4d1p3",
            "label": "Prov 6",
            "bookId": "prov",
            "chapters": [
              6
            ]
          }
        ]
      },
      {
        "id": "w4d2",
        "dayIndex": 2,
        "date": "2027-01-19",
        "passages": [
          {
            "id": "w4d2p1",
            "label": "Gen 40\u201341",
            "bookId": "gen",
            "chapters": [
              40,
              41
            ]
          },
          {
            "id": "w4d2p2",
            "label": "Matt 17",
            "bookId": "matt",
            "chapters": [
              17
            ]
          }
        ]
      },
      {
        "id": "w4d3",
        "dayIndex": 3,
        "date": "2027-01-20",
        "passages": [
          {
            "id": "w4d3p1",
            "label": "Gen 42\u201343",
            "bookId": "gen",
            "chapters": [
              42,
              43
            ]
          },
          {
            "id": "w4d3p2",
            "label": "Matt 18",
            "bookId": "matt",
            "chapters": [
              18
            ]
          },
          {
            "id": "w4d3p3",
            "label": "Ps 131",
            "bookId": "ps",
            "chapters": [
              131
            ]
          }
        ]
      },
      {
        "id": "w4d4",
        "dayIndex": 4,
        "date": "2027-01-21",
        "passages": [
          {
            "id": "w4d4p1",
            "label": "Gen 44\u201345",
            "bookId": "gen",
            "chapters": [
              44,
              45
            ]
          },
          {
            "id": "w4d4p2",
            "label": "Matt 19",
            "bookId": "matt",
            "chapters": [
              19
            ]
          },
          {
            "id": "w4d4p3",
            "label": "Ps 133",
            "bookId": "ps",
            "chapters": [
              133
            ]
          }
        ]
      },
      {
        "id": "w4d5",
        "dayIndex": 5,
        "date": "2027-01-22",
        "passages": [
          {
            "id": "w4d5p1",
            "label": "Gen 46\u201347",
            "bookId": "gen",
            "chapters": [
              46,
              47
            ]
          },
          {
            "id": "w4d5p2",
            "label": "Matt 20",
            "bookId": "matt",
            "chapters": [
              20
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 5,
    "dateRange": "1/24\u20131/30",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w5d1",
        "dayIndex": 1,
        "date": "2027-01-25",
        "passages": [
          {
            "id": "w5d1p1",
            "label": "Gen 48\u201349",
            "bookId": "gen",
            "chapters": [
              48,
              49
            ]
          },
          {
            "id": "w5d1p2",
            "label": "Matt 21",
            "bookId": "matt",
            "chapters": [
              21
            ]
          }
        ]
      },
      {
        "id": "w5d2",
        "dayIndex": 2,
        "date": "2027-01-26",
        "passages": [
          {
            "id": "w5d2p1",
            "label": "Gen 50",
            "bookId": "gen",
            "chapters": [
              50
            ]
          },
          {
            "id": "w5d2p2",
            "label": "Job 1",
            "bookId": "job",
            "chapters": [
              1
            ]
          },
          {
            "id": "w5d2p3",
            "label": "Matt 22",
            "bookId": "matt",
            "chapters": [
              22
            ]
          },
          {
            "id": "w5d2p4",
            "label": "Prov 9",
            "bookId": "prov",
            "chapters": [
              9
            ]
          }
        ]
      },
      {
        "id": "w5d3",
        "dayIndex": 3,
        "date": "2027-01-27",
        "passages": [
          {
            "id": "w5d3p1",
            "label": "Job 2\u20135",
            "bookId": "job",
            "chapters": [
              2,
              3,
              4,
              5
            ]
          },
          {
            "id": "w5d3p2",
            "label": "Matt 23",
            "bookId": "matt",
            "chapters": [
              23
            ]
          },
          {
            "id": "w5d3p3",
            "label": "Ps 123",
            "bookId": "ps",
            "chapters": [
              123
            ]
          }
        ]
      },
      {
        "id": "w5d4",
        "dayIndex": 4,
        "date": "2027-01-28",
        "passages": [
          {
            "id": "w5d4p1",
            "label": "Job 6\u20138",
            "bookId": "job",
            "chapters": [
              6,
              7,
              8
            ]
          },
          {
            "id": "w5d4p2",
            "label": "Matt 24",
            "bookId": "matt",
            "chapters": [
              24
            ]
          },
          {
            "id": "w5d4p3",
            "label": "Ps 13",
            "bookId": "ps",
            "chapters": [
              13
            ]
          }
        ]
      },
      {
        "id": "w5d5",
        "dayIndex": 5,
        "date": "2027-01-29",
        "passages": [
          {
            "id": "w5d5p1",
            "label": "Job 9\u201311",
            "bookId": "job",
            "chapters": [
              9,
              10,
              11
            ]
          },
          {
            "id": "w5d5p2",
            "label": "Matt 25",
            "bookId": "matt",
            "chapters": [
              25
            ]
          },
          {
            "id": "w5d5p3",
            "label": "Ps 139",
            "bookId": "ps",
            "chapters": [
              139
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 6,
    "dateRange": "1/31\u20132/6",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w6d1",
        "dayIndex": 1,
        "date": "2027-02-01",
        "passages": [
          {
            "id": "w6d1p1",
            "label": "Job 12",
            "bookId": "job",
            "chapters": [
              12
            ]
          },
          {
            "id": "w6d1p2",
            "label": "Matt 26",
            "bookId": "matt",
            "chapters": [
              26
            ]
          },
          {
            "id": "w6d1p3",
            "label": "Ps 55",
            "bookId": "ps",
            "chapters": [
              55
            ]
          }
        ]
      },
      {
        "id": "w6d2",
        "dayIndex": 2,
        "date": "2027-02-02",
        "passages": [
          {
            "id": "w6d2p1",
            "label": "Job 13",
            "bookId": "job",
            "chapters": [
              13
            ]
          },
          {
            "id": "w6d2p2",
            "label": "Matt 27",
            "bookId": "matt",
            "chapters": [
              27
            ]
          },
          {
            "id": "w6d2p3",
            "label": "Ps 35",
            "bookId": "ps",
            "chapters": [
              35
            ]
          }
        ]
      },
      {
        "id": "w6d3",
        "dayIndex": 3,
        "date": "2027-02-03",
        "passages": [
          {
            "id": "w6d3p1",
            "label": "Job 14\u201317",
            "bookId": "job",
            "chapters": [
              14,
              15,
              16,
              17
            ]
          },
          {
            "id": "w6d3p2",
            "label": "Matt 28",
            "bookId": "matt",
            "chapters": [
              28
            ]
          },
          {
            "id": "w6d3p3",
            "label": "Ps 6",
            "bookId": "ps",
            "chapters": [
              6
            ]
          }
        ]
      },
      {
        "id": "w6d4",
        "dayIndex": 4,
        "date": "2027-02-04",
        "passages": [
          {
            "id": "w6d4p1",
            "label": "Job 18\u201320",
            "bookId": "job",
            "chapters": [
              18,
              19,
              20
            ]
          },
          {
            "id": "w6d4p2",
            "label": "Jas 1",
            "bookId": "jas",
            "chapters": [
              1
            ]
          },
          {
            "id": "w6d4p3",
            "label": "Prov 17",
            "bookId": "prov",
            "chapters": [
              17
            ]
          }
        ]
      },
      {
        "id": "w6d5",
        "dayIndex": 5,
        "date": "2027-02-05",
        "passages": [
          {
            "id": "w6d5p1",
            "label": "Job 21\u201323",
            "bookId": "job",
            "chapters": [
              21,
              22,
              23
            ]
          },
          {
            "id": "w6d5p2",
            "label": "Jas 2",
            "bookId": "jas",
            "chapters": [
              2
            ]
          },
          {
            "id": "w6d5p3",
            "label": "Ps 73",
            "bookId": "ps",
            "chapters": [
              73
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 7,
    "dateRange": "2/7\u20132/13",
    "liturgicalLabel": "Lent begins 2/10",
    "days": [
      {
        "id": "w7d1",
        "dayIndex": 1,
        "date": "2027-02-08",
        "passages": [
          {
            "id": "w7d1p1",
            "label": "Job 24\u201328",
            "bookId": "job",
            "chapters": [
              24,
              25,
              26,
              27,
              28
            ]
          },
          {
            "id": "w7d1p2",
            "label": "Jas 3",
            "bookId": "jas",
            "chapters": [
              3
            ]
          },
          {
            "id": "w7d1p3",
            "label": "Ps 10",
            "bookId": "ps",
            "chapters": [
              10
            ]
          }
        ]
      },
      {
        "id": "w7d2",
        "dayIndex": 2,
        "date": "2027-02-09",
        "passages": [
          {
            "id": "w7d2p1",
            "label": "Job 29\u201332",
            "bookId": "job",
            "chapters": [
              29,
              30,
              31,
              32
            ]
          },
          {
            "id": "w7d2p2",
            "label": "Jas 4",
            "bookId": "jas",
            "chapters": [
              4
            ]
          },
          {
            "id": "w7d2p3",
            "label": "Ps 43",
            "bookId": "ps",
            "chapters": [
              43
            ]
          }
        ]
      },
      {
        "id": "w7d3",
        "dayIndex": 3,
        "date": "2027-02-10",
        "passages": [
          {
            "id": "w7d3p1",
            "label": "Job 33\u201335",
            "bookId": "job",
            "chapters": [
              33,
              34,
              35
            ]
          },
          {
            "id": "w7d3p2",
            "label": "Jas 5",
            "bookId": "jas",
            "chapters": [
              5
            ]
          },
          {
            "id": "w7d3p3",
            "label": "Ps 51",
            "bookId": "ps",
            "chapters": [
              51
            ]
          }
        ]
      },
      {
        "id": "w7d4",
        "dayIndex": 4,
        "date": "2027-02-11",
        "passages": [
          {
            "id": "w7d4p1",
            "label": "Job 36\u201338",
            "bookId": "job",
            "chapters": [
              36,
              37,
              38
            ]
          },
          {
            "id": "w7d4p2",
            "label": "Heb 1",
            "bookId": "heb",
            "chapters": [
              1
            ]
          },
          {
            "id": "w7d4p3",
            "label": "Ps 45",
            "bookId": "ps",
            "chapters": [
              45
            ]
          }
        ]
      },
      {
        "id": "w7d5",
        "dayIndex": 5,
        "date": "2027-02-12",
        "passages": [
          {
            "id": "w7d5p1",
            "label": "Job 39\u201342",
            "bookId": "job",
            "chapters": [
              39,
              40,
              41,
              42
            ]
          },
          {
            "id": "w7d5p2",
            "label": "Heb 2",
            "bookId": "heb",
            "chapters": [
              2
            ]
          },
          {
            "id": "w7d5p3",
            "label": "Ps 8",
            "bookId": "ps",
            "chapters": [
              8
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 8,
    "dateRange": "2/14\u20132/20",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w8d1",
        "dayIndex": 1,
        "date": "2027-02-15",
        "passages": [
          {
            "id": "w8d1p1",
            "label": "Dan 1\u20132",
            "bookId": "dan",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w8d1p2",
            "label": "Heb 3",
            "bookId": "heb",
            "chapters": [
              3
            ]
          },
          {
            "id": "w8d1p3",
            "label": "Ps 95",
            "bookId": "ps",
            "chapters": [
              95
            ]
          }
        ]
      },
      {
        "id": "w8d2",
        "dayIndex": 2,
        "date": "2027-02-16",
        "passages": [
          {
            "id": "w8d2p1",
            "label": "Dan 3",
            "bookId": "dan",
            "chapters": [
              3
            ]
          },
          {
            "id": "w8d2p2",
            "label": "Heb 4",
            "bookId": "heb",
            "chapters": [
              4
            ]
          },
          {
            "id": "w8d2p3",
            "label": "Prov 30",
            "bookId": "prov",
            "chapters": [
              30
            ]
          }
        ]
      },
      {
        "id": "w8d3",
        "dayIndex": 3,
        "date": "2027-02-17",
        "passages": [
          {
            "id": "w8d3p1",
            "label": "Dan 4\u20135",
            "bookId": "dan",
            "chapters": [
              4,
              5
            ]
          },
          {
            "id": "w8d3p2",
            "label": "Heb 5",
            "bookId": "heb",
            "chapters": [
              5
            ]
          }
        ]
      },
      {
        "id": "w8d4",
        "dayIndex": 4,
        "date": "2027-02-18",
        "passages": [
          {
            "id": "w8d4p1",
            "label": "Dan 6\u20137",
            "bookId": "dan",
            "chapters": [
              6,
              7
            ]
          },
          {
            "id": "w8d4p2",
            "label": "Heb 6",
            "bookId": "heb",
            "chapters": [
              6
            ]
          },
          {
            "id": "w8d4p3",
            "label": "Ps 146",
            "bookId": "ps",
            "chapters": [
              146
            ]
          }
        ]
      },
      {
        "id": "w8d5",
        "dayIndex": 5,
        "date": "2027-02-19",
        "passages": [
          {
            "id": "w8d5p1",
            "label": "Dan 8\u20139",
            "bookId": "dan",
            "chapters": [
              8,
              9
            ]
          },
          {
            "id": "w8d5p2",
            "label": "Heb 7",
            "bookId": "heb",
            "chapters": [
              7
            ]
          },
          {
            "id": "w8d5p3",
            "label": "Ps 79",
            "bookId": "ps",
            "chapters": [
              79
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 9,
    "dateRange": "2/21\u20132/27",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w9d1",
        "dayIndex": 1,
        "date": "2027-02-22",
        "passages": [
          {
            "id": "w9d1p1",
            "label": "Dan 10\u201312",
            "bookId": "dan",
            "chapters": [
              10,
              11,
              12
            ]
          },
          {
            "id": "w9d1p2",
            "label": "Heb 8",
            "bookId": "heb",
            "chapters": [
              8
            ]
          }
        ]
      },
      {
        "id": "w9d2",
        "dayIndex": 2,
        "date": "2027-02-23",
        "passages": [
          {
            "id": "w9d2p1",
            "label": "Hos 1\u20135",
            "bookId": "hos",
            "chapters": [
              1,
              2,
              3,
              4,
              5
            ]
          },
          {
            "id": "w9d2p2",
            "label": "Heb 9",
            "bookId": "heb",
            "chapters": [
              9
            ]
          },
          {
            "id": "w9d2p3",
            "label": "Prov 5",
            "bookId": "prov",
            "chapters": [
              5
            ]
          }
        ]
      },
      {
        "id": "w9d3",
        "dayIndex": 3,
        "date": "2027-02-24",
        "passages": [
          {
            "id": "w9d3p1",
            "label": "Hos 6\u20139",
            "bookId": "hos",
            "chapters": [
              6,
              7,
              8,
              9
            ]
          },
          {
            "id": "w9d3p2",
            "label": "Heb 10",
            "bookId": "heb",
            "chapters": [
              10
            ]
          },
          {
            "id": "w9d3p3",
            "label": "Ps 40",
            "bookId": "ps",
            "chapters": [
              40
            ]
          }
        ]
      },
      {
        "id": "w9d4",
        "dayIndex": 4,
        "date": "2027-02-25",
        "passages": [
          {
            "id": "w9d4p1",
            "label": "Hos 10\u201314",
            "bookId": "hos",
            "chapters": [
              10,
              11,
              12,
              13,
              14
            ]
          },
          {
            "id": "w9d4p2",
            "label": "Heb 11",
            "bookId": "heb",
            "chapters": [
              11
            ]
          },
          {
            "id": "w9d4p3",
            "label": "Ps 52",
            "bookId": "ps",
            "chapters": [
              52
            ]
          }
        ]
      },
      {
        "id": "w9d5",
        "dayIndex": 5,
        "date": "2027-02-26",
        "passages": [
          {
            "id": "w9d5p1",
            "label": "Joel 1\u20133",
            "bookId": "joel",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w9d5p2",
            "label": "Heb 12",
            "bookId": "heb",
            "chapters": [
              12
            ]
          },
          {
            "id": "w9d5p3",
            "label": "Prov 3",
            "bookId": "prov",
            "chapters": [
              3
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 10,
    "dateRange": "2/28\u20133/6",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w10d1",
        "dayIndex": 1,
        "date": "2027-03-01",
        "passages": [
          {
            "id": "w10d1p1",
            "label": "Amos 1\u20135",
            "bookId": "amos",
            "chapters": [
              1,
              2,
              3,
              4,
              5
            ]
          },
          {
            "id": "w10d1p2",
            "label": "Heb 13",
            "bookId": "heb",
            "chapters": [
              13
            ]
          },
          {
            "id": "w10d1p3",
            "label": "Ps 27",
            "bookId": "ps",
            "chapters": [
              27
            ]
          }
        ]
      },
      {
        "id": "w10d2",
        "dayIndex": 2,
        "date": "2027-03-02",
        "passages": [
          {
            "id": "w10d2p1",
            "label": "Amos 6\u20139",
            "bookId": "amos",
            "chapters": [
              6,
              7,
              8,
              9
            ]
          },
          {
            "id": "w10d2p2",
            "label": "John 1",
            "bookId": "john",
            "chapters": [
              1
            ]
          },
          {
            "id": "w10d2p3",
            "label": "Prov 8",
            "bookId": "prov",
            "chapters": [
              8
            ]
          }
        ]
      },
      {
        "id": "w10d3",
        "dayIndex": 3,
        "date": "2027-03-03",
        "passages": [
          {
            "id": "w10d3p1",
            "label": "Obad",
            "bookId": "obad",
            "chapters": [
              1
            ]
          },
          {
            "id": "w10d3p2",
            "label": "Jonah 1\u20133",
            "bookId": "jonah",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w10d3p3",
            "label": "John 2",
            "bookId": "john",
            "chapters": [
              2
            ]
          },
          {
            "id": "w10d3p4",
            "label": "Ps 107",
            "bookId": "ps",
            "chapters": [
              107
            ]
          }
        ]
      },
      {
        "id": "w10d4",
        "dayIndex": 4,
        "date": "2027-03-04",
        "passages": [
          {
            "id": "w10d4p1",
            "label": "Jonah 4",
            "bookId": "jonah",
            "chapters": [
              4
            ]
          },
          {
            "id": "w10d4p2",
            "label": "Ruth 1\u20133",
            "bookId": "ruth",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w10d4p3",
            "label": "John 3",
            "bookId": "john",
            "chapters": [
              3
            ]
          },
          {
            "id": "w10d4p4",
            "label": "Ps 61",
            "bookId": "ps",
            "chapters": [
              61
            ]
          }
        ]
      },
      {
        "id": "w10d5",
        "dayIndex": 5,
        "date": "2027-03-05",
        "passages": [
          {
            "id": "w10d5p1",
            "label": "Ruth 4",
            "bookId": "ruth",
            "chapters": [
              4
            ]
          },
          {
            "id": "w10d5p2",
            "label": "Eccl 1\u20132",
            "bookId": "eccl",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w10d5p3",
            "label": "John 4",
            "bookId": "john",
            "chapters": [
              4
            ]
          },
          {
            "id": "w10d5p4",
            "label": "Ps 39",
            "bookId": "ps",
            "chapters": [
              39
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 11,
    "dateRange": "3/7\u20133/13",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w11d1",
        "dayIndex": 1,
        "date": "2027-03-08",
        "passages": [
          {
            "id": "w11d1p1",
            "label": "Eccl 3\u20134",
            "bookId": "eccl",
            "chapters": [
              3,
              4
            ]
          },
          {
            "id": "w11d1p2",
            "label": "John 5",
            "bookId": "john",
            "chapters": [
              5
            ]
          },
          {
            "id": "w11d1p3",
            "label": "Prov 15",
            "bookId": "prov",
            "chapters": [
              15
            ]
          }
        ]
      },
      {
        "id": "w11d2",
        "dayIndex": 2,
        "date": "2027-03-09",
        "passages": [
          {
            "id": "w11d2p1",
            "label": "Eccl 5\u20136",
            "bookId": "eccl",
            "chapters": [
              5,
              6
            ]
          },
          {
            "id": "w11d2p2",
            "label": "John 6",
            "bookId": "john",
            "chapters": [
              6
            ]
          },
          {
            "id": "w11d2p3",
            "label": "Prov 12",
            "bookId": "prov",
            "chapters": [
              12
            ]
          }
        ]
      },
      {
        "id": "w11d3",
        "dayIndex": 3,
        "date": "2027-03-10",
        "passages": [
          {
            "id": "w11d3p1",
            "label": "Eccl 7",
            "bookId": "eccl",
            "chapters": [
              7
            ]
          },
          {
            "id": "w11d3p2",
            "label": "John 7",
            "bookId": "john",
            "chapters": [
              7
            ]
          },
          {
            "id": "w11d3p3",
            "label": "Prov 14",
            "bookId": "prov",
            "chapters": [
              14
            ]
          }
        ]
      },
      {
        "id": "w11d4",
        "dayIndex": 4,
        "date": "2027-03-11",
        "passages": [
          {
            "id": "w11d4p1",
            "label": "Eccl 8\u20139",
            "bookId": "eccl",
            "chapters": [
              8,
              9
            ]
          },
          {
            "id": "w11d4p2",
            "label": "John 8",
            "bookId": "john",
            "chapters": [
              8
            ]
          },
          {
            "id": "w11d4p3",
            "label": "Prov 24",
            "bookId": "prov",
            "chapters": [
              24
            ]
          }
        ]
      },
      {
        "id": "w11d5",
        "dayIndex": 5,
        "date": "2027-03-12",
        "passages": [
          {
            "id": "w11d5p1",
            "label": "Eccl 10\u201312",
            "bookId": "eccl",
            "chapters": [
              10,
              11,
              12
            ]
          },
          {
            "id": "w11d5p2",
            "label": "Song 1\u20132",
            "bookId": "song",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w11d5p3",
            "label": "John 9",
            "bookId": "john",
            "chapters": [
              9
            ]
          },
          {
            "id": "w11d5p4",
            "label": "Ps 120",
            "bookId": "ps",
            "chapters": [
              120
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 12,
    "dateRange": "3/14\u20133/20",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w12d1",
        "dayIndex": 1,
        "date": "2027-03-15",
        "passages": [
          {
            "id": "w12d1p1",
            "label": "Song 3\u20137",
            "bookId": "song",
            "chapters": [
              3,
              4,
              5,
              6,
              7
            ]
          },
          {
            "id": "w12d1p2",
            "label": "John 10",
            "bookId": "john",
            "chapters": [
              10
            ]
          },
          {
            "id": "w12d1p3",
            "label": "Ps 82",
            "bookId": "ps",
            "chapters": [
              82
            ]
          }
        ]
      },
      {
        "id": "w12d2",
        "dayIndex": 2,
        "date": "2027-03-16",
        "passages": [
          {
            "id": "w12d2p1",
            "label": "Song 8",
            "bookId": "song",
            "chapters": [
              8
            ]
          },
          {
            "id": "w12d2p2",
            "label": "Ex 1\u20132",
            "bookId": "exod",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w12d2p3",
            "label": "John 11",
            "bookId": "john",
            "chapters": [
              11
            ]
          },
          {
            "id": "w12d2p4",
            "label": "Ps 63",
            "bookId": "ps",
            "chapters": [
              63
            ]
          }
        ]
      },
      {
        "id": "w12d3",
        "dayIndex": 3,
        "date": "2027-03-17",
        "passages": [
          {
            "id": "w12d3p1",
            "label": "Ex 3\u20134",
            "bookId": "exod",
            "chapters": [
              3,
              4
            ]
          },
          {
            "id": "w12d3p2",
            "label": "John 12",
            "bookId": "john",
            "chapters": [
              12
            ]
          },
          {
            "id": "w12d3p3",
            "label": "Ps 12",
            "bookId": "ps",
            "chapters": [
              12
            ]
          }
        ]
      },
      {
        "id": "w12d4",
        "dayIndex": 4,
        "date": "2027-03-18",
        "passages": [
          {
            "id": "w12d4p1",
            "label": "Ex 5\u20137",
            "bookId": "exod",
            "chapters": [
              5,
              6,
              7
            ]
          },
          {
            "id": "w12d4p2",
            "label": "John 13",
            "bookId": "john",
            "chapters": [
              13
            ]
          },
          {
            "id": "w12d4p3",
            "label": "Ps 41",
            "bookId": "ps",
            "chapters": [
              41
            ]
          }
        ]
      },
      {
        "id": "w12d5",
        "dayIndex": 5,
        "date": "2027-03-19",
        "passages": [
          {
            "id": "w12d5p1",
            "label": "Ex 8\u20139",
            "bookId": "exod",
            "chapters": [
              8,
              9
            ]
          },
          {
            "id": "w12d5p2",
            "label": "John 14",
            "bookId": "john",
            "chapters": [
              14
            ]
          },
          {
            "id": "w12d5p3",
            "label": "Ps 29",
            "bookId": "ps",
            "chapters": [
              29
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 13,
    "dateRange": "3/21\u20133/27",
    "liturgicalLabel": "Palm Sun / Holy Week",
    "days": [
      {
        "id": "w13d1",
        "dayIndex": 1,
        "date": "2027-03-22",
        "passages": [
          {
            "id": "w13d1p1",
            "label": "Ex 10\u201312",
            "bookId": "exod",
            "chapters": [
              10,
              11,
              12
            ]
          },
          {
            "id": "w13d1p2",
            "label": "John 15",
            "bookId": "john",
            "chapters": [
              15
            ]
          },
          {
            "id": "w13d1p3",
            "label": "Ps 92",
            "bookId": "ps",
            "chapters": [
              92
            ]
          }
        ]
      },
      {
        "id": "w13d2",
        "dayIndex": 2,
        "date": "2027-03-23",
        "passages": [
          {
            "id": "w13d2p1",
            "label": "Ex 13\u201315",
            "bookId": "exod",
            "chapters": [
              13,
              14,
              15
            ]
          },
          {
            "id": "w13d2p2",
            "label": "John 16",
            "bookId": "john",
            "chapters": [
              16
            ]
          }
        ]
      },
      {
        "id": "w13d3",
        "dayIndex": 3,
        "date": "2027-03-24",
        "passages": [
          {
            "id": "w13d3p1",
            "label": "Ex 16",
            "bookId": "exod",
            "chapters": [
              16
            ]
          },
          {
            "id": "w13d3p2",
            "label": "John 17",
            "bookId": "john",
            "chapters": [
              17
            ]
          },
          {
            "id": "w13d3p3",
            "label": "Ps 78",
            "bookId": "ps",
            "chapters": [
              78
            ]
          }
        ]
      },
      {
        "id": "w13d4",
        "dayIndex": 4,
        "date": "2027-03-25",
        "passages": [
          {
            "id": "w13d4p1",
            "label": "Ex 17\u201319",
            "bookId": "exod",
            "chapters": [
              17,
              18,
              19
            ]
          },
          {
            "id": "w13d4p2",
            "label": "John 18",
            "bookId": "john",
            "chapters": [
              18
            ]
          },
          {
            "id": "w13d4p3",
            "label": "Ps 97",
            "bookId": "ps",
            "chapters": [
              97
            ]
          }
        ]
      },
      {
        "id": "w13d5",
        "dayIndex": 5,
        "date": "2027-03-26",
        "passages": [
          {
            "id": "w13d5p1",
            "label": "Ex 20\u201321",
            "bookId": "exod",
            "chapters": [
              20,
              21
            ]
          },
          {
            "id": "w13d5p2",
            "label": "John 19",
            "bookId": "john",
            "chapters": [
              19
            ]
          },
          {
            "id": "w13d5p3",
            "label": "Ps 22",
            "bookId": "ps",
            "chapters": [
              22
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 14,
    "dateRange": "3/28\u20134/3",
    "liturgicalLabel": "Eastertide (Easter 3/28)",
    "days": [
      {
        "id": "w14d1",
        "dayIndex": 1,
        "date": "2027-03-29",
        "passages": [
          {
            "id": "w14d1p1",
            "label": "Ex 22\u201324",
            "bookId": "exod",
            "chapters": [
              22,
              23,
              24
            ]
          },
          {
            "id": "w14d1p2",
            "label": "John 20",
            "bookId": "john",
            "chapters": [
              20
            ]
          },
          {
            "id": "w14d1p3",
            "label": "Ps 30",
            "bookId": "ps",
            "chapters": [
              30
            ]
          }
        ]
      },
      {
        "id": "w14d2",
        "dayIndex": 2,
        "date": "2027-03-30",
        "passages": [
          {
            "id": "w14d2p1",
            "label": "Ex 25\u201327",
            "bookId": "exod",
            "chapters": [
              25,
              26,
              27
            ]
          },
          {
            "id": "w14d2p2",
            "label": "John 21",
            "bookId": "john",
            "chapters": [
              21
            ]
          }
        ]
      },
      {
        "id": "w14d3",
        "dayIndex": 3,
        "date": "2027-03-31",
        "passages": [
          {
            "id": "w14d3p1",
            "label": "Ex 28\u201329",
            "bookId": "exod",
            "chapters": [
              28,
              29
            ]
          },
          {
            "id": "w14d3p2",
            "label": "Titus 1",
            "bookId": "titus",
            "chapters": [
              1
            ]
          },
          {
            "id": "w14d3p3",
            "label": "Ps 141",
            "bookId": "ps",
            "chapters": [
              141
            ]
          }
        ]
      },
      {
        "id": "w14d4",
        "dayIndex": 4,
        "date": "2027-04-01",
        "passages": [
          {
            "id": "w14d4p1",
            "label": "Ex 30\u201332",
            "bookId": "exod",
            "chapters": [
              30,
              31,
              32
            ]
          },
          {
            "id": "w14d4p2",
            "label": "Titus 2",
            "bookId": "titus",
            "chapters": [
              2
            ]
          }
        ]
      },
      {
        "id": "w14d5",
        "dayIndex": 5,
        "date": "2027-04-02",
        "passages": [
          {
            "id": "w14d5p1",
            "label": "Ex 33\u201335",
            "bookId": "exod",
            "chapters": [
              33,
              34,
              35
            ]
          },
          {
            "id": "w14d5p2",
            "label": "Titus 3",
            "bookId": "titus",
            "chapters": [
              3
            ]
          },
          {
            "id": "w14d5p3",
            "label": "Ps 86",
            "bookId": "ps",
            "chapters": [
              86
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 15,
    "dateRange": "4/4\u20134/10",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w15d1",
        "dayIndex": 1,
        "date": "2027-04-05",
        "passages": [
          {
            "id": "w15d1p1",
            "label": "Ex 36",
            "bookId": "exod",
            "chapters": [
              36
            ]
          },
          {
            "id": "w15d1p2",
            "label": "Luke 1",
            "bookId": "luke",
            "chapters": [
              1
            ]
          },
          {
            "id": "w15d1p3",
            "label": "Ps 113",
            "bookId": "ps",
            "chapters": [
              113
            ]
          }
        ]
      },
      {
        "id": "w15d2",
        "dayIndex": 2,
        "date": "2027-04-06",
        "passages": [
          {
            "id": "w15d2p1",
            "label": "Ex 37\u201338",
            "bookId": "exod",
            "chapters": [
              37,
              38
            ]
          },
          {
            "id": "w15d2p2",
            "label": "Luke 2",
            "bookId": "luke",
            "chapters": [
              2
            ]
          },
          {
            "id": "w15d2p3",
            "label": "Ps 84",
            "bookId": "ps",
            "chapters": [
              84
            ]
          }
        ]
      },
      {
        "id": "w15d3",
        "dayIndex": 3,
        "date": "2027-04-07",
        "passages": [
          {
            "id": "w15d3p1",
            "label": "Ex 39\u201340",
            "bookId": "exod",
            "chapters": [
              39,
              40
            ]
          },
          {
            "id": "w15d3p2",
            "label": "Lev 1",
            "bookId": "lev",
            "chapters": [
              1
            ]
          },
          {
            "id": "w15d3p3",
            "label": "Luke 3",
            "bookId": "luke",
            "chapters": [
              3
            ]
          }
        ]
      },
      {
        "id": "w15d4",
        "dayIndex": 4,
        "date": "2027-04-08",
        "passages": [
          {
            "id": "w15d4p1",
            "label": "Lev 2\u20134",
            "bookId": "lev",
            "chapters": [
              2,
              3,
              4
            ]
          },
          {
            "id": "w15d4p2",
            "label": "Luke 4",
            "bookId": "luke",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w15d5",
        "dayIndex": 5,
        "date": "2027-04-09",
        "passages": [
          {
            "id": "w15d5p1",
            "label": "Lev 5\u20136",
            "bookId": "lev",
            "chapters": [
              5,
              6
            ]
          },
          {
            "id": "w15d5p2",
            "label": "Luke 5",
            "bookId": "luke",
            "chapters": [
              5
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 16,
    "dateRange": "4/11\u20134/17",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w16d1",
        "dayIndex": 1,
        "date": "2027-04-12",
        "passages": [
          {
            "id": "w16d1p1",
            "label": "Lev 7",
            "bookId": "lev",
            "chapters": [
              7
            ]
          },
          {
            "id": "w16d1p2",
            "label": "Luke 6",
            "bookId": "luke",
            "chapters": [
              6
            ]
          },
          {
            "id": "w16d1p3",
            "label": "Prov 22",
            "bookId": "prov",
            "chapters": [
              22
            ]
          }
        ]
      },
      {
        "id": "w16d2",
        "dayIndex": 2,
        "date": "2027-04-13",
        "passages": [
          {
            "id": "w16d2p1",
            "label": "Lev 8\u201310",
            "bookId": "lev",
            "chapters": [
              8,
              9,
              10
            ]
          },
          {
            "id": "w16d2p2",
            "label": "Luke 7",
            "bookId": "luke",
            "chapters": [
              7
            ]
          }
        ]
      },
      {
        "id": "w16d3",
        "dayIndex": 3,
        "date": "2027-04-14",
        "passages": [
          {
            "id": "w16d3p1",
            "label": "Lev 11\u201312",
            "bookId": "lev",
            "chapters": [
              11,
              12
            ]
          },
          {
            "id": "w16d3p2",
            "label": "Luke 8",
            "bookId": "luke",
            "chapters": [
              8
            ]
          }
        ]
      },
      {
        "id": "w16d4",
        "dayIndex": 4,
        "date": "2027-04-15",
        "passages": [
          {
            "id": "w16d4p1",
            "label": "Lev 13",
            "bookId": "lev",
            "chapters": [
              13
            ]
          },
          {
            "id": "w16d4p2",
            "label": "Luke 9",
            "bookId": "luke",
            "chapters": [
              9
            ]
          }
        ]
      },
      {
        "id": "w16d5",
        "dayIndex": 5,
        "date": "2027-04-16",
        "passages": [
          {
            "id": "w16d5p1",
            "label": "Lev 14",
            "bookId": "lev",
            "chapters": [
              14
            ]
          },
          {
            "id": "w16d5p2",
            "label": "Luke 10",
            "bookId": "luke",
            "chapters": [
              10
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 17,
    "dateRange": "4/18\u20134/24",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w17d1",
        "dayIndex": 1,
        "date": "2027-04-19",
        "passages": [
          {
            "id": "w17d1p1",
            "label": "Lev 15\u201316",
            "bookId": "lev",
            "chapters": [
              15,
              16
            ]
          },
          {
            "id": "w17d1p2",
            "label": "Luke 11",
            "bookId": "luke",
            "chapters": [
              11
            ]
          }
        ]
      },
      {
        "id": "w17d2",
        "dayIndex": 2,
        "date": "2027-04-20",
        "passages": [
          {
            "id": "w17d2p1",
            "label": "Lev 17\u201318",
            "bookId": "lev",
            "chapters": [
              17,
              18
            ]
          },
          {
            "id": "w17d2p2",
            "label": "Luke 12",
            "bookId": "luke",
            "chapters": [
              12
            ]
          },
          {
            "id": "w17d2p3",
            "label": "Ps 53",
            "bookId": "ps",
            "chapters": [
              53
            ]
          }
        ]
      },
      {
        "id": "w17d3",
        "dayIndex": 3,
        "date": "2027-04-21",
        "passages": [
          {
            "id": "w17d3p1",
            "label": "Lev 19\u201320",
            "bookId": "lev",
            "chapters": [
              19,
              20
            ]
          },
          {
            "id": "w17d3p2",
            "label": "Luke 13",
            "bookId": "luke",
            "chapters": [
              13
            ]
          },
          {
            "id": "w17d3p3",
            "label": "Prov 20",
            "bookId": "prov",
            "chapters": [
              20
            ]
          }
        ]
      },
      {
        "id": "w17d4",
        "dayIndex": 4,
        "date": "2027-04-22",
        "passages": [
          {
            "id": "w17d4p1",
            "label": "Lev 21\u201322",
            "bookId": "lev",
            "chapters": [
              21,
              22
            ]
          },
          {
            "id": "w17d4p2",
            "label": "Luke 14",
            "bookId": "luke",
            "chapters": [
              14
            ]
          },
          {
            "id": "w17d4p3",
            "label": "Prov 23",
            "bookId": "prov",
            "chapters": [
              23
            ]
          }
        ]
      },
      {
        "id": "w17d5",
        "dayIndex": 5,
        "date": "2027-04-23",
        "passages": [
          {
            "id": "w17d5p1",
            "label": "Lev 23\u201324",
            "bookId": "lev",
            "chapters": [
              23,
              24
            ]
          },
          {
            "id": "w17d5p2",
            "label": "Luke 15",
            "bookId": "luke",
            "chapters": [
              15
            ]
          },
          {
            "id": "w17d5p3",
            "label": "Prov 28",
            "bookId": "prov",
            "chapters": [
              28
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 18,
    "dateRange": "4/25\u20135/1",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w18d1",
        "dayIndex": 1,
        "date": "2027-04-26",
        "passages": [
          {
            "id": "w18d1p1",
            "label": "Lev 25",
            "bookId": "lev",
            "chapters": [
              25
            ]
          },
          {
            "id": "w18d1p2",
            "label": "Luke 16",
            "bookId": "luke",
            "chapters": [
              16
            ]
          },
          {
            "id": "w18d1p3",
            "label": "Ps 49",
            "bookId": "ps",
            "chapters": [
              49
            ]
          }
        ]
      },
      {
        "id": "w18d2",
        "dayIndex": 2,
        "date": "2027-04-27",
        "passages": [
          {
            "id": "w18d2p1",
            "label": "Lev 26\u201327",
            "bookId": "lev",
            "chapters": [
              26,
              27
            ]
          },
          {
            "id": "w18d2p2",
            "label": "Luke 17",
            "bookId": "luke",
            "chapters": [
              17
            ]
          }
        ]
      },
      {
        "id": "w18d3",
        "dayIndex": 3,
        "date": "2027-04-28",
        "passages": [
          {
            "id": "w18d3p1",
            "label": "Num 1\u20132",
            "bookId": "num",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w18d3p2",
            "label": "Luke 18",
            "bookId": "luke",
            "chapters": [
              18
            ]
          },
          {
            "id": "w18d3p3",
            "label": "Ps 54",
            "bookId": "ps",
            "chapters": [
              54
            ]
          }
        ]
      },
      {
        "id": "w18d4",
        "dayIndex": 4,
        "date": "2027-04-29",
        "passages": [
          {
            "id": "w18d4p1",
            "label": "Num 3",
            "bookId": "num",
            "chapters": [
              3
            ]
          },
          {
            "id": "w18d4p2",
            "label": "Luke 19",
            "bookId": "luke",
            "chapters": [
              19
            ]
          },
          {
            "id": "w18d4p3",
            "label": "Ps 21",
            "bookId": "ps",
            "chapters": [
              21
            ]
          }
        ]
      },
      {
        "id": "w18d5",
        "dayIndex": 5,
        "date": "2027-04-30",
        "passages": [
          {
            "id": "w18d5p1",
            "label": "Num 4\u20135",
            "bookId": "num",
            "chapters": [
              4,
              5
            ]
          },
          {
            "id": "w18d5p2",
            "label": "Luke 20",
            "bookId": "luke",
            "chapters": [
              20
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 19,
    "dateRange": "5/2\u20135/8",
    "liturgicalLabel": "Ascension 5/6",
    "days": [
      {
        "id": "w19d1",
        "dayIndex": 1,
        "date": "2027-05-03",
        "passages": [
          {
            "id": "w19d1p1",
            "label": "Num 6\u20137",
            "bookId": "num",
            "chapters": [
              6,
              7
            ]
          },
          {
            "id": "w19d1p2",
            "label": "Luke 21",
            "bookId": "luke",
            "chapters": [
              21
            ]
          }
        ]
      },
      {
        "id": "w19d2",
        "dayIndex": 2,
        "date": "2027-05-04",
        "passages": [
          {
            "id": "w19d2p1",
            "label": "Num 8\u20139",
            "bookId": "num",
            "chapters": [
              8,
              9
            ]
          },
          {
            "id": "w19d2p2",
            "label": "Luke 22",
            "bookId": "luke",
            "chapters": [
              22
            ]
          }
        ]
      },
      {
        "id": "w19d3",
        "dayIndex": 3,
        "date": "2027-05-05",
        "passages": [
          {
            "id": "w19d3p1",
            "label": "Num 10\u201311",
            "bookId": "num",
            "chapters": [
              10,
              11
            ]
          },
          {
            "id": "w19d3p2",
            "label": "Luke 23",
            "bookId": "luke",
            "chapters": [
              23
            ]
          },
          {
            "id": "w19d3p3",
            "label": "Ps 31",
            "bookId": "ps",
            "chapters": [
              31
            ]
          }
        ]
      },
      {
        "id": "w19d4",
        "dayIndex": 4,
        "date": "2027-05-06",
        "passages": [
          {
            "id": "w19d4p1",
            "label": "Num 12\u201314",
            "bookId": "num",
            "chapters": [
              12,
              13,
              14
            ]
          },
          {
            "id": "w19d4p2",
            "label": "Luke 24",
            "bookId": "luke",
            "chapters": [
              24
            ]
          },
          {
            "id": "w19d4p3",
            "label": "Ps 110",
            "bookId": "ps",
            "chapters": [
              110
            ]
          }
        ]
      },
      {
        "id": "w19d5",
        "dayIndex": 5,
        "date": "2027-05-07",
        "passages": [
          {
            "id": "w19d5p1",
            "label": "Num 15\u201316",
            "bookId": "num",
            "chapters": [
              15,
              16
            ]
          },
          {
            "id": "w19d5p2",
            "label": "Col 1",
            "bookId": "col",
            "chapters": [
              1
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 20,
    "dateRange": "5/9\u20135/15",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w20d1",
        "dayIndex": 1,
        "date": "2027-05-10",
        "passages": [
          {
            "id": "w20d1p1",
            "label": "Num 17\u201320",
            "bookId": "num",
            "chapters": [
              17,
              18,
              19,
              20
            ]
          },
          {
            "id": "w20d1p2",
            "label": "Col 2",
            "bookId": "col",
            "chapters": [
              2
            ]
          }
        ]
      },
      {
        "id": "w20d2",
        "dayIndex": 2,
        "date": "2027-05-11",
        "passages": [
          {
            "id": "w20d2p1",
            "label": "Num 21\u201323",
            "bookId": "num",
            "chapters": [
              21,
              22,
              23
            ]
          },
          {
            "id": "w20d2p2",
            "label": "Col 3",
            "bookId": "col",
            "chapters": [
              3
            ]
          }
        ]
      },
      {
        "id": "w20d3",
        "dayIndex": 3,
        "date": "2027-05-12",
        "passages": [
          {
            "id": "w20d3p1",
            "label": "Num 24\u201326",
            "bookId": "num",
            "chapters": [
              24,
              25,
              26
            ]
          },
          {
            "id": "w20d3p2",
            "label": "Col 4",
            "bookId": "col",
            "chapters": [
              4
            ]
          },
          {
            "id": "w20d3p3",
            "label": "Prov 18",
            "bookId": "prov",
            "chapters": [
              18
            ]
          }
        ]
      },
      {
        "id": "w20d4",
        "dayIndex": 4,
        "date": "2027-05-13",
        "passages": [
          {
            "id": "w20d4p1",
            "label": "Num 27\u201328",
            "bookId": "num",
            "chapters": [
              27,
              28
            ]
          },
          {
            "id": "w20d4p2",
            "label": "Acts 1",
            "bookId": "acts",
            "chapters": [
              1
            ]
          },
          {
            "id": "w20d4p3",
            "label": "Ps 109",
            "bookId": "ps",
            "chapters": [
              109
            ]
          }
        ]
      },
      {
        "id": "w20d5",
        "dayIndex": 5,
        "date": "2027-05-14",
        "passages": [
          {
            "id": "w20d5p1",
            "label": "Num 29\u201330",
            "bookId": "num",
            "chapters": [
              29,
              30
            ]
          },
          {
            "id": "w20d5p2",
            "label": "Acts 2",
            "bookId": "acts",
            "chapters": [
              2
            ]
          },
          {
            "id": "w20d5p3",
            "label": "Ps 16",
            "bookId": "ps",
            "chapters": [
              16
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 21,
    "dateRange": "5/16\u20135/22",
    "liturgicalLabel": "Pentecost 5/16",
    "days": [
      {
        "id": "w21d1",
        "dayIndex": 1,
        "date": "2027-05-17",
        "passages": [
          {
            "id": "w21d1p1",
            "label": "Num 31\u201332",
            "bookId": "num",
            "chapters": [
              31,
              32
            ]
          },
          {
            "id": "w21d1p2",
            "label": "Acts 3",
            "bookId": "acts",
            "chapters": [
              3
            ]
          }
        ]
      },
      {
        "id": "w21d2",
        "dayIndex": 2,
        "date": "2027-05-18",
        "passages": [
          {
            "id": "w21d2p1",
            "label": "Num 33\u201335",
            "bookId": "num",
            "chapters": [
              33,
              34,
              35
            ]
          },
          {
            "id": "w21d2p2",
            "label": "Acts 4",
            "bookId": "acts",
            "chapters": [
              4
            ]
          },
          {
            "id": "w21d2p3",
            "label": "Ps 2",
            "bookId": "ps",
            "chapters": [
              2
            ]
          }
        ]
      },
      {
        "id": "w21d3",
        "dayIndex": 3,
        "date": "2027-05-19",
        "passages": [
          {
            "id": "w21d3p1",
            "label": "Num 36",
            "bookId": "num",
            "chapters": [
              36
            ]
          },
          {
            "id": "w21d3p2",
            "label": "Deut 1",
            "bookId": "deut",
            "chapters": [
              1
            ]
          },
          {
            "id": "w21d3p3",
            "label": "Acts 5",
            "bookId": "acts",
            "chapters": [
              5
            ]
          },
          {
            "id": "w21d3p4",
            "label": "Ps 57",
            "bookId": "ps",
            "chapters": [
              57
            ]
          }
        ]
      },
      {
        "id": "w21d4",
        "dayIndex": 4,
        "date": "2027-05-20",
        "passages": [
          {
            "id": "w21d4p1",
            "label": "Deut 2\u20133",
            "bookId": "deut",
            "chapters": [
              2,
              3
            ]
          },
          {
            "id": "w21d4p2",
            "label": "Acts 6",
            "bookId": "acts",
            "chapters": [
              6
            ]
          },
          {
            "id": "w21d4p3",
            "label": "Ps 90",
            "bookId": "ps",
            "chapters": [
              90
            ]
          }
        ]
      },
      {
        "id": "w21d5",
        "dayIndex": 5,
        "date": "2027-05-21",
        "passages": [
          {
            "id": "w21d5p1",
            "label": "Deut 4",
            "bookId": "deut",
            "chapters": [
              4
            ]
          },
          {
            "id": "w21d5p2",
            "label": "Acts 7",
            "bookId": "acts",
            "chapters": [
              7
            ]
          },
          {
            "id": "w21d5p3",
            "label": "Ps 105",
            "bookId": "ps",
            "chapters": [
              105
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 22,
    "dateRange": "5/23\u20135/29",
    "liturgicalLabel": "Trinity Sunday 5/23",
    "days": [
      {
        "id": "w22d1",
        "dayIndex": 1,
        "date": "2027-05-24",
        "passages": [
          {
            "id": "w22d1p1",
            "label": "Deut 5\u20136",
            "bookId": "deut",
            "chapters": [
              5,
              6
            ]
          },
          {
            "id": "w22d1p2",
            "label": "Acts 8",
            "bookId": "acts",
            "chapters": [
              8
            ]
          },
          {
            "id": "w22d1p3",
            "label": "Ps 65",
            "bookId": "ps",
            "chapters": [
              65
            ]
          }
        ]
      },
      {
        "id": "w22d2",
        "dayIndex": 2,
        "date": "2027-05-25",
        "passages": [
          {
            "id": "w22d2p1",
            "label": "Deut 7\u20138",
            "bookId": "deut",
            "chapters": [
              7,
              8
            ]
          },
          {
            "id": "w22d2p2",
            "label": "Acts 9",
            "bookId": "acts",
            "chapters": [
              9
            ]
          },
          {
            "id": "w22d2p3",
            "label": "Ps 144",
            "bookId": "ps",
            "chapters": [
              144
            ]
          }
        ]
      },
      {
        "id": "w22d3",
        "dayIndex": 3,
        "date": "2027-05-26",
        "passages": [
          {
            "id": "w22d3p1",
            "label": "Deut 9\u201310",
            "bookId": "deut",
            "chapters": [
              9,
              10
            ]
          },
          {
            "id": "w22d3p2",
            "label": "Acts 10",
            "bookId": "acts",
            "chapters": [
              10
            ]
          },
          {
            "id": "w22d3p3",
            "label": "Ps 24",
            "bookId": "ps",
            "chapters": [
              24
            ]
          }
        ]
      },
      {
        "id": "w22d4",
        "dayIndex": 4,
        "date": "2027-05-27",
        "passages": [
          {
            "id": "w22d4p1",
            "label": "Deut 11\u201313",
            "bookId": "deut",
            "chapters": [
              11,
              12,
              13
            ]
          },
          {
            "id": "w22d4p2",
            "label": "Acts 11",
            "bookId": "acts",
            "chapters": [
              11
            ]
          }
        ]
      },
      {
        "id": "w22d5",
        "dayIndex": 5,
        "date": "2027-05-28",
        "passages": [
          {
            "id": "w22d5p1",
            "label": "Deut 14\u201316",
            "bookId": "deut",
            "chapters": [
              14,
              15,
              16
            ]
          },
          {
            "id": "w22d5p2",
            "label": "Acts 12",
            "bookId": "acts",
            "chapters": [
              12
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 23,
    "dateRange": "5/30\u20136/5",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w23d1",
        "dayIndex": 1,
        "date": "2027-05-31",
        "passages": [
          {
            "id": "w23d1p1",
            "label": "Deut 17\u201318",
            "bookId": "deut",
            "chapters": [
              17,
              18
            ]
          },
          {
            "id": "w23d1p2",
            "label": "Acts 13",
            "bookId": "acts",
            "chapters": [
              13
            ]
          }
        ]
      },
      {
        "id": "w23d2",
        "dayIndex": 2,
        "date": "2027-06-01",
        "passages": [
          {
            "id": "w23d2p1",
            "label": "Deut 19\u201321",
            "bookId": "deut",
            "chapters": [
              19,
              20,
              21
            ]
          },
          {
            "id": "w23d2p2",
            "label": "Acts 14",
            "bookId": "acts",
            "chapters": [
              14
            ]
          },
          {
            "id": "w23d2p3",
            "label": "Prov 19",
            "bookId": "prov",
            "chapters": [
              19
            ]
          }
        ]
      },
      {
        "id": "w23d3",
        "dayIndex": 3,
        "date": "2027-06-02",
        "passages": [
          {
            "id": "w23d3p1",
            "label": "Deut 22\u201324",
            "bookId": "deut",
            "chapters": [
              22,
              23,
              24
            ]
          },
          {
            "id": "w23d3p2",
            "label": "Acts 15",
            "bookId": "acts",
            "chapters": [
              15
            ]
          }
        ]
      },
      {
        "id": "w23d4",
        "dayIndex": 4,
        "date": "2027-06-03",
        "passages": [
          {
            "id": "w23d4p1",
            "label": "Deut 25\u201327",
            "bookId": "deut",
            "chapters": [
              25,
              26,
              27
            ]
          },
          {
            "id": "w23d4p2",
            "label": "Acts 16",
            "bookId": "acts",
            "chapters": [
              16
            ]
          }
        ]
      },
      {
        "id": "w23d5",
        "dayIndex": 5,
        "date": "2027-06-04",
        "passages": [
          {
            "id": "w23d5p1",
            "label": "Deut 28",
            "bookId": "deut",
            "chapters": [
              28
            ]
          },
          {
            "id": "w23d5p2",
            "label": "Acts 17",
            "bookId": "acts",
            "chapters": [
              17
            ]
          },
          {
            "id": "w23d5p3",
            "label": "Ps 128",
            "bookId": "ps",
            "chapters": [
              128
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 24,
    "dateRange": "6/6\u20136/12",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w24d1",
        "dayIndex": 1,
        "date": "2027-06-07",
        "passages": [
          {
            "id": "w24d1p1",
            "label": "Deut 29\u201331",
            "bookId": "deut",
            "chapters": [
              29,
              30,
              31
            ]
          },
          {
            "id": "w24d1p2",
            "label": "Acts 18",
            "bookId": "acts",
            "chapters": [
              18
            ]
          }
        ]
      },
      {
        "id": "w24d2",
        "dayIndex": 2,
        "date": "2027-06-08",
        "passages": [
          {
            "id": "w24d2p1",
            "label": "Deut 32\u201333",
            "bookId": "deut",
            "chapters": [
              32,
              33
            ]
          },
          {
            "id": "w24d2p2",
            "label": "Acts 19",
            "bookId": "acts",
            "chapters": [
              19
            ]
          },
          {
            "id": "w24d2p3",
            "label": "Ps 81",
            "bookId": "ps",
            "chapters": [
              81
            ]
          }
        ]
      },
      {
        "id": "w24d3",
        "dayIndex": 3,
        "date": "2027-06-09",
        "passages": [
          {
            "id": "w24d3p1",
            "label": "Deut 34",
            "bookId": "deut",
            "chapters": [
              34
            ]
          },
          {
            "id": "w24d3p2",
            "label": "Josh 1\u20133",
            "bookId": "josh",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w24d3p3",
            "label": "Acts 20",
            "bookId": "acts",
            "chapters": [
              20
            ]
          },
          {
            "id": "w24d3p4",
            "label": "Ps 114",
            "bookId": "ps",
            "chapters": [
              114
            ]
          }
        ]
      },
      {
        "id": "w24d4",
        "dayIndex": 4,
        "date": "2027-06-10",
        "passages": [
          {
            "id": "w24d4p1",
            "label": "Josh 4\u20136",
            "bookId": "josh",
            "chapters": [
              4,
              5,
              6
            ]
          },
          {
            "id": "w24d4p2",
            "label": "Acts 21",
            "bookId": "acts",
            "chapters": [
              21
            ]
          },
          {
            "id": "w24d4p3",
            "label": "Ps 111",
            "bookId": "ps",
            "chapters": [
              111
            ]
          }
        ]
      },
      {
        "id": "w24d5",
        "dayIndex": 5,
        "date": "2027-06-11",
        "passages": [
          {
            "id": "w24d5p1",
            "label": "Josh 7\u20138",
            "bookId": "josh",
            "chapters": [
              7,
              8
            ]
          },
          {
            "id": "w24d5p2",
            "label": "Acts 22",
            "bookId": "acts",
            "chapters": [
              22
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 25,
    "dateRange": "6/13\u20136/19",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w25d1",
        "dayIndex": 1,
        "date": "2027-06-14",
        "passages": [
          {
            "id": "w25d1p1",
            "label": "Josh 9\u201310",
            "bookId": "josh",
            "chapters": [
              9,
              10
            ]
          },
          {
            "id": "w25d1p2",
            "label": "Acts 23",
            "bookId": "acts",
            "chapters": [
              23
            ]
          },
          {
            "id": "w25d1p3",
            "label": "Ps 149",
            "bookId": "ps",
            "chapters": [
              149
            ]
          }
        ]
      },
      {
        "id": "w25d2",
        "dayIndex": 2,
        "date": "2027-06-15",
        "passages": [
          {
            "id": "w25d2p1",
            "label": "Josh 11\u201314",
            "bookId": "josh",
            "chapters": [
              11,
              12,
              13,
              14
            ]
          },
          {
            "id": "w25d2p2",
            "label": "Acts 24",
            "bookId": "acts",
            "chapters": [
              24
            ]
          }
        ]
      },
      {
        "id": "w25d3",
        "dayIndex": 3,
        "date": "2027-06-16",
        "passages": [
          {
            "id": "w25d3p1",
            "label": "Josh 15\u201317",
            "bookId": "josh",
            "chapters": [
              15,
              16,
              17
            ]
          },
          {
            "id": "w25d3p2",
            "label": "Acts 25",
            "bookId": "acts",
            "chapters": [
              25
            ]
          }
        ]
      },
      {
        "id": "w25d4",
        "dayIndex": 4,
        "date": "2027-06-17",
        "passages": [
          {
            "id": "w25d4p1",
            "label": "Josh 18\u201320",
            "bookId": "josh",
            "chapters": [
              18,
              19,
              20
            ]
          },
          {
            "id": "w25d4p2",
            "label": "Acts 26",
            "bookId": "acts",
            "chapters": [
              26
            ]
          }
        ]
      },
      {
        "id": "w25d5",
        "dayIndex": 5,
        "date": "2027-06-18",
        "passages": [
          {
            "id": "w25d5p1",
            "label": "Josh 21\u201322",
            "bookId": "josh",
            "chapters": [
              21,
              22
            ]
          },
          {
            "id": "w25d5p2",
            "label": "Acts 27",
            "bookId": "acts",
            "chapters": [
              27
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 26,
    "dateRange": "6/20\u20136/26",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w26d1",
        "dayIndex": 1,
        "date": "2027-06-21",
        "passages": [
          {
            "id": "w26d1p1",
            "label": "Josh 23\u201324",
            "bookId": "josh",
            "chapters": [
              23,
              24
            ]
          },
          {
            "id": "w26d1p2",
            "label": "Acts 28",
            "bookId": "acts",
            "chapters": [
              28
            ]
          },
          {
            "id": "w26d1p3",
            "label": "Ps 44",
            "bookId": "ps",
            "chapters": [
              44
            ]
          }
        ]
      },
      {
        "id": "w26d2",
        "dayIndex": 2,
        "date": "2027-06-22",
        "passages": [
          {
            "id": "w26d2p1",
            "label": "Judg 1\u20132",
            "bookId": "judg",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w26d2p2",
            "label": "Mark 1",
            "bookId": "mark",
            "chapters": [
              1
            ]
          },
          {
            "id": "w26d2p3",
            "label": "Ps 106",
            "bookId": "ps",
            "chapters": [
              106
            ]
          }
        ]
      },
      {
        "id": "w26d3",
        "dayIndex": 3,
        "date": "2027-06-23",
        "passages": [
          {
            "id": "w26d3p1",
            "label": "Judg 3\u20134",
            "bookId": "judg",
            "chapters": [
              3,
              4
            ]
          },
          {
            "id": "w26d3p2",
            "label": "Mark 2",
            "bookId": "mark",
            "chapters": [
              2
            ]
          },
          {
            "id": "w26d3p3",
            "label": "Ps 108",
            "bookId": "ps",
            "chapters": [
              108
            ]
          }
        ]
      },
      {
        "id": "w26d4",
        "dayIndex": 4,
        "date": "2027-06-24",
        "passages": [
          {
            "id": "w26d4p1",
            "label": "Judg 5\u20136",
            "bookId": "judg",
            "chapters": [
              5,
              6
            ]
          },
          {
            "id": "w26d4p2",
            "label": "Mark 3",
            "bookId": "mark",
            "chapters": [
              3
            ]
          },
          {
            "id": "w26d4p3",
            "label": "Ps 68",
            "bookId": "ps",
            "chapters": [
              68
            ]
          }
        ]
      },
      {
        "id": "w26d5",
        "dayIndex": 5,
        "date": "2027-06-25",
        "passages": [
          {
            "id": "w26d5p1",
            "label": "Judg 7\u20138",
            "bookId": "judg",
            "chapters": [
              7,
              8
            ]
          },
          {
            "id": "w26d5p2",
            "label": "Mark 4",
            "bookId": "mark",
            "chapters": [
              4
            ]
          },
          {
            "id": "w26d5p3",
            "label": "Ps 83",
            "bookId": "ps",
            "chapters": [
              83
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 27,
    "dateRange": "6/27\u20137/3",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w27d1",
        "dayIndex": 1,
        "date": "2027-06-28",
        "passages": [
          {
            "id": "w27d1p1",
            "label": "Judg 9\u201310",
            "bookId": "judg",
            "chapters": [
              9,
              10
            ]
          },
          {
            "id": "w27d1p2",
            "label": "Mark 5",
            "bookId": "mark",
            "chapters": [
              5
            ]
          },
          {
            "id": "w27d1p3",
            "label": "Prov 1",
            "bookId": "prov",
            "chapters": [
              1
            ]
          }
        ]
      },
      {
        "id": "w27d2",
        "dayIndex": 2,
        "date": "2027-06-29",
        "passages": [
          {
            "id": "w27d2p1",
            "label": "Judg 11\u201312",
            "bookId": "judg",
            "chapters": [
              11,
              12
            ]
          },
          {
            "id": "w27d2p2",
            "label": "Mark 6",
            "bookId": "mark",
            "chapters": [
              6
            ]
          }
        ]
      },
      {
        "id": "w27d3",
        "dayIndex": 3,
        "date": "2027-06-30",
        "passages": [
          {
            "id": "w27d3p1",
            "label": "Judg 13\u201315",
            "bookId": "judg",
            "chapters": [
              13,
              14,
              15
            ]
          },
          {
            "id": "w27d3p2",
            "label": "Mark 7",
            "bookId": "mark",
            "chapters": [
              7
            ]
          }
        ]
      },
      {
        "id": "w27d4",
        "dayIndex": 4,
        "date": "2027-07-01",
        "passages": [
          {
            "id": "w27d4p1",
            "label": "Judg 16\u201317",
            "bookId": "judg",
            "chapters": [
              16,
              17
            ]
          },
          {
            "id": "w27d4p2",
            "label": "Mark 8",
            "bookId": "mark",
            "chapters": [
              8
            ]
          },
          {
            "id": "w27d4p3",
            "label": "Prov 7",
            "bookId": "prov",
            "chapters": [
              7
            ]
          }
        ]
      },
      {
        "id": "w27d5",
        "dayIndex": 5,
        "date": "2027-07-02",
        "passages": [
          {
            "id": "w27d5p1",
            "label": "Judg 18\u201319",
            "bookId": "judg",
            "chapters": [
              18,
              19
            ]
          },
          {
            "id": "w27d5p2",
            "label": "Mark 9",
            "bookId": "mark",
            "chapters": [
              9
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 28,
    "dateRange": "7/4\u20137/10",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w28d1",
        "dayIndex": 1,
        "date": "2027-07-05",
        "passages": [
          {
            "id": "w28d1p1",
            "label": "Judg 20",
            "bookId": "judg",
            "chapters": [
              20
            ]
          },
          {
            "id": "w28d1p2",
            "label": "Mark 10",
            "bookId": "mark",
            "chapters": [
              10
            ]
          }
        ]
      },
      {
        "id": "w28d2",
        "dayIndex": 2,
        "date": "2027-07-06",
        "passages": [
          {
            "id": "w28d2p1",
            "label": "Judg 21",
            "bookId": "judg",
            "chapters": [
              21
            ]
          },
          {
            "id": "w28d2p2",
            "label": "1 Sam 1",
            "bookId": "1sam",
            "chapters": [
              1
            ]
          },
          {
            "id": "w28d2p3",
            "label": "Mark 11",
            "bookId": "mark",
            "chapters": [
              11
            ]
          },
          {
            "id": "w28d2p4",
            "label": "Ps 5",
            "bookId": "ps",
            "chapters": [
              5
            ]
          }
        ]
      },
      {
        "id": "w28d3",
        "dayIndex": 3,
        "date": "2027-07-07",
        "passages": [
          {
            "id": "w28d3p1",
            "label": "1 Sam 2\u20133",
            "bookId": "1sam",
            "chapters": [
              2,
              3
            ]
          },
          {
            "id": "w28d3p2",
            "label": "Mark 12",
            "bookId": "mark",
            "chapters": [
              12
            ]
          },
          {
            "id": "w28d3p3",
            "label": "Ps 121",
            "bookId": "ps",
            "chapters": [
              121
            ]
          }
        ]
      },
      {
        "id": "w28d4",
        "dayIndex": 4,
        "date": "2027-07-08",
        "passages": [
          {
            "id": "w28d4p1",
            "label": "1 Sam 4\u20136",
            "bookId": "1sam",
            "chapters": [
              4,
              5,
              6
            ]
          },
          {
            "id": "w28d4p2",
            "label": "Mark 13",
            "bookId": "mark",
            "chapters": [
              13
            ]
          },
          {
            "id": "w28d4p3",
            "label": "Ps 7",
            "bookId": "ps",
            "chapters": [
              7
            ]
          }
        ]
      },
      {
        "id": "w28d5",
        "dayIndex": 5,
        "date": "2027-07-09",
        "passages": [
          {
            "id": "w28d5p1",
            "label": "1 Sam 7\u20138",
            "bookId": "1sam",
            "chapters": [
              7,
              8
            ]
          },
          {
            "id": "w28d5p2",
            "label": "Mark 14",
            "bookId": "mark",
            "chapters": [
              14
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 29,
    "dateRange": "7/11\u20137/17",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w29d1",
        "dayIndex": 1,
        "date": "2027-07-12",
        "passages": [
          {
            "id": "w29d1p1",
            "label": "1 Sam 9\u201311",
            "bookId": "1sam",
            "chapters": [
              9,
              10,
              11
            ]
          },
          {
            "id": "w29d1p2",
            "label": "Mark 15",
            "bookId": "mark",
            "chapters": [
              15
            ]
          }
        ]
      },
      {
        "id": "w29d2",
        "dayIndex": 2,
        "date": "2027-07-13",
        "passages": [
          {
            "id": "w29d2p1",
            "label": "1 Sam 12\u201314",
            "bookId": "1sam",
            "chapters": [
              12,
              13,
              14
            ]
          },
          {
            "id": "w29d2p2",
            "label": "Mark 16",
            "bookId": "mark",
            "chapters": [
              16
            ]
          },
          {
            "id": "w29d2p3",
            "label": "Ps 99",
            "bookId": "ps",
            "chapters": [
              99
            ]
          }
        ]
      },
      {
        "id": "w29d3",
        "dayIndex": 3,
        "date": "2027-07-14",
        "passages": [
          {
            "id": "w29d3p1",
            "label": "1 Sam 15\u201316",
            "bookId": "1sam",
            "chapters": [
              15,
              16
            ]
          },
          {
            "id": "w29d3p2",
            "label": "Rom 1",
            "bookId": "rom",
            "chapters": [
              1
            ]
          },
          {
            "id": "w29d3p3",
            "label": "Ps 36",
            "bookId": "ps",
            "chapters": [
              36
            ]
          }
        ]
      },
      {
        "id": "w29d4",
        "dayIndex": 4,
        "date": "2027-07-15",
        "passages": [
          {
            "id": "w29d4p1",
            "label": "1 Sam 17\u201318",
            "bookId": "1sam",
            "chapters": [
              17,
              18
            ]
          },
          {
            "id": "w29d4p2",
            "label": "Rom 2",
            "bookId": "rom",
            "chapters": [
              2
            ]
          },
          {
            "id": "w29d4p3",
            "label": "Ps 9",
            "bookId": "ps",
            "chapters": [
              9
            ]
          }
        ]
      },
      {
        "id": "w29d5",
        "dayIndex": 5,
        "date": "2027-07-16",
        "passages": [
          {
            "id": "w29d5p1",
            "label": "1 Sam 19\u201320",
            "bookId": "1sam",
            "chapters": [
              19,
              20
            ]
          },
          {
            "id": "w29d5p2",
            "label": "Rom 3",
            "bookId": "rom",
            "chapters": [
              3
            ]
          },
          {
            "id": "w29d5p3",
            "label": "Ps 59",
            "bookId": "ps",
            "chapters": [
              59
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 30,
    "dateRange": "7/18\u20137/24",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w30d1",
        "dayIndex": 1,
        "date": "2027-07-19",
        "passages": [
          {
            "id": "w30d1p1",
            "label": "1 Sam 21\u201323",
            "bookId": "1sam",
            "chapters": [
              21,
              22,
              23
            ]
          },
          {
            "id": "w30d1p2",
            "label": "Rom 4",
            "bookId": "rom",
            "chapters": [
              4
            ]
          },
          {
            "id": "w30d1p3",
            "label": "Ps 32",
            "bookId": "ps",
            "chapters": [
              32
            ]
          }
        ]
      },
      {
        "id": "w30d2",
        "dayIndex": 2,
        "date": "2027-07-20",
        "passages": [
          {
            "id": "w30d2p1",
            "label": "1 Sam 24\u201326",
            "bookId": "1sam",
            "chapters": [
              24,
              25,
              26
            ]
          },
          {
            "id": "w30d2p2",
            "label": "Rom 5",
            "bookId": "rom",
            "chapters": [
              5
            ]
          },
          {
            "id": "w30d2p3",
            "label": "Ps 142",
            "bookId": "ps",
            "chapters": [
              142
            ]
          }
        ]
      },
      {
        "id": "w30d3",
        "dayIndex": 3,
        "date": "2027-07-21",
        "passages": [
          {
            "id": "w30d3p1",
            "label": "1 Sam 27\u201330",
            "bookId": "1sam",
            "chapters": [
              27,
              28,
              29,
              30
            ]
          },
          {
            "id": "w30d3p2",
            "label": "Rom 6",
            "bookId": "rom",
            "chapters": [
              6
            ]
          },
          {
            "id": "w30d3p3",
            "label": "Ps 42",
            "bookId": "ps",
            "chapters": [
              42
            ]
          }
        ]
      },
      {
        "id": "w30d4",
        "dayIndex": 4,
        "date": "2027-07-22",
        "passages": [
          {
            "id": "w30d4p1",
            "label": "1 Sam 31",
            "bookId": "1sam",
            "chapters": [
              31
            ]
          },
          {
            "id": "w30d4p2",
            "label": "Rom 7",
            "bookId": "rom",
            "chapters": [
              7
            ]
          },
          {
            "id": "w30d4p3",
            "label": "Ps 119",
            "bookId": "ps",
            "chapters": [
              119
            ]
          }
        ]
      },
      {
        "id": "w30d5",
        "dayIndex": 5,
        "date": "2027-07-23",
        "passages": [
          {
            "id": "w30d5p1",
            "label": "2 Sam 1\u20132",
            "bookId": "2sam",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w30d5p2",
            "label": "Rom 8",
            "bookId": "rom",
            "chapters": [
              8
            ]
          },
          {
            "id": "w30d5p3",
            "label": "Ps 143",
            "bookId": "ps",
            "chapters": [
              143
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 31,
    "dateRange": "7/25\u20137/31",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w31d1",
        "dayIndex": 1,
        "date": "2027-07-26",
        "passages": [
          {
            "id": "w31d1p1",
            "label": "2 Sam 3\u20135",
            "bookId": "2sam",
            "chapters": [
              3,
              4,
              5
            ]
          },
          {
            "id": "w31d1p2",
            "label": "Rom 9",
            "bookId": "rom",
            "chapters": [
              9
            ]
          },
          {
            "id": "w31d1p3",
            "label": "Ps 101",
            "bookId": "ps",
            "chapters": [
              101
            ]
          }
        ]
      },
      {
        "id": "w31d2",
        "dayIndex": 2,
        "date": "2027-07-27",
        "passages": [
          {
            "id": "w31d2p1",
            "label": "2 Sam 6\u20137",
            "bookId": "2sam",
            "chapters": [
              6,
              7
            ]
          },
          {
            "id": "w31d2p2",
            "label": "Rom 10",
            "bookId": "rom",
            "chapters": [
              10
            ]
          },
          {
            "id": "w31d2p3",
            "label": "Ps 89",
            "bookId": "ps",
            "chapters": [
              89
            ]
          }
        ]
      },
      {
        "id": "w31d3",
        "dayIndex": 3,
        "date": "2027-07-28",
        "passages": [
          {
            "id": "w31d3p1",
            "label": "2 Sam 8\u201311",
            "bookId": "2sam",
            "chapters": [
              8,
              9,
              10,
              11
            ]
          },
          {
            "id": "w31d3p2",
            "label": "Rom 11",
            "bookId": "rom",
            "chapters": [
              11
            ]
          },
          {
            "id": "w31d3p3",
            "label": "Ps 60",
            "bookId": "ps",
            "chapters": [
              60
            ]
          }
        ]
      },
      {
        "id": "w31d4",
        "dayIndex": 4,
        "date": "2027-07-29",
        "passages": [
          {
            "id": "w31d4p1",
            "label": "2 Sam 12\u201313",
            "bookId": "2sam",
            "chapters": [
              12,
              13
            ]
          },
          {
            "id": "w31d4p2",
            "label": "Rom 12",
            "bookId": "rom",
            "chapters": [
              12
            ]
          },
          {
            "id": "w31d4p3",
            "label": "Prov 25",
            "bookId": "prov",
            "chapters": [
              25
            ]
          }
        ]
      },
      {
        "id": "w31d5",
        "dayIndex": 5,
        "date": "2027-07-30",
        "passages": [
          {
            "id": "w31d5p1",
            "label": "2 Sam 14\u201316",
            "bookId": "2sam",
            "chapters": [
              14,
              15,
              16
            ]
          },
          {
            "id": "w31d5p2",
            "label": "Rom 13",
            "bookId": "rom",
            "chapters": [
              13
            ]
          },
          {
            "id": "w31d5p3",
            "label": "Ps 3",
            "bookId": "ps",
            "chapters": [
              3
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 32,
    "dateRange": "8/1\u20138/7",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w32d1",
        "dayIndex": 1,
        "date": "2027-08-02",
        "passages": [
          {
            "id": "w32d1p1",
            "label": "2 Sam 17\u201318",
            "bookId": "2sam",
            "chapters": [
              17,
              18
            ]
          },
          {
            "id": "w32d1p2",
            "label": "Rom 14",
            "bookId": "rom",
            "chapters": [
              14
            ]
          },
          {
            "id": "w32d1p3",
            "label": "Ps 124",
            "bookId": "ps",
            "chapters": [
              124
            ]
          }
        ]
      },
      {
        "id": "w32d2",
        "dayIndex": 2,
        "date": "2027-08-03",
        "passages": [
          {
            "id": "w32d2p1",
            "label": "2 Sam 19\u201320",
            "bookId": "2sam",
            "chapters": [
              19,
              20
            ]
          },
          {
            "id": "w32d2p2",
            "label": "Rom 15",
            "bookId": "rom",
            "chapters": [
              15
            ]
          },
          {
            "id": "w32d2p3",
            "label": "Ps 117",
            "bookId": "ps",
            "chapters": [
              117
            ]
          }
        ]
      },
      {
        "id": "w32d3",
        "dayIndex": 3,
        "date": "2027-08-04",
        "passages": [
          {
            "id": "w32d3p1",
            "label": "2 Sam 21\u201322",
            "bookId": "2sam",
            "chapters": [
              21,
              22
            ]
          },
          {
            "id": "w32d3p2",
            "label": "Rom 16",
            "bookId": "rom",
            "chapters": [
              16
            ]
          },
          {
            "id": "w32d3p3",
            "label": "Ps 18",
            "bookId": "ps",
            "chapters": [
              18
            ]
          }
        ]
      },
      {
        "id": "w32d4",
        "dayIndex": 4,
        "date": "2027-08-05",
        "passages": [
          {
            "id": "w32d4p1",
            "label": "2 Sam 23\u201324",
            "bookId": "2sam",
            "chapters": [
              23,
              24
            ]
          },
          {
            "id": "w32d4p2",
            "label": "1 Cor 1",
            "bookId": "1cor",
            "chapters": [
              1
            ]
          },
          {
            "id": "w32d4p3",
            "label": "Ps 71",
            "bookId": "ps",
            "chapters": [
              71
            ]
          }
        ]
      },
      {
        "id": "w32d5",
        "dayIndex": 5,
        "date": "2027-08-06",
        "passages": [
          {
            "id": "w32d5p1",
            "label": "1 Kgs 1\u20132",
            "bookId": "1kgs",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w32d5p2",
            "label": "1 Cor 2",
            "bookId": "1cor",
            "chapters": [
              2
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 33,
    "dateRange": "8/8\u20138/14",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w33d1",
        "dayIndex": 1,
        "date": "2027-08-09",
        "passages": [
          {
            "id": "w33d1p1",
            "label": "1 Kgs 3\u20135",
            "bookId": "1kgs",
            "chapters": [
              3,
              4,
              5
            ]
          },
          {
            "id": "w33d1p2",
            "label": "1 Cor 3",
            "bookId": "1cor",
            "chapters": [
              3
            ]
          },
          {
            "id": "w33d1p3",
            "label": "Ps 94",
            "bookId": "ps",
            "chapters": [
              94
            ]
          }
        ]
      },
      {
        "id": "w33d2",
        "dayIndex": 2,
        "date": "2027-08-10",
        "passages": [
          {
            "id": "w33d2p1",
            "label": "1 Kgs 6\u20137",
            "bookId": "1kgs",
            "chapters": [
              6,
              7
            ]
          },
          {
            "id": "w33d2p2",
            "label": "1 Cor 4",
            "bookId": "1cor",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w33d3",
        "dayIndex": 3,
        "date": "2027-08-11",
        "passages": [
          {
            "id": "w33d3p1",
            "label": "1 Kgs 8\u20139",
            "bookId": "1kgs",
            "chapters": [
              8,
              9
            ]
          },
          {
            "id": "w33d3p2",
            "label": "1 Cor 5",
            "bookId": "1cor",
            "chapters": [
              5
            ]
          },
          {
            "id": "w33d3p3",
            "label": "Ps 28",
            "bookId": "ps",
            "chapters": [
              28
            ]
          }
        ]
      },
      {
        "id": "w33d4",
        "dayIndex": 4,
        "date": "2027-08-12",
        "passages": [
          {
            "id": "w33d4p1",
            "label": "1 Kgs 10\u201311",
            "bookId": "1kgs",
            "chapters": [
              10,
              11
            ]
          },
          {
            "id": "w33d4p2",
            "label": "1 Cor 6",
            "bookId": "1cor",
            "chapters": [
              6
            ]
          },
          {
            "id": "w33d4p3",
            "label": "Prov 2",
            "bookId": "prov",
            "chapters": [
              2
            ]
          }
        ]
      },
      {
        "id": "w33d5",
        "dayIndex": 5,
        "date": "2027-08-13",
        "passages": [
          {
            "id": "w33d5p1",
            "label": "1 Kgs 12\u201313",
            "bookId": "1kgs",
            "chapters": [
              12,
              13
            ]
          },
          {
            "id": "w33d5p2",
            "label": "1 Cor 7",
            "bookId": "1cor",
            "chapters": [
              7
            ]
          },
          {
            "id": "w33d5p3",
            "label": "Prov 13",
            "bookId": "prov",
            "chapters": [
              13
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 34,
    "dateRange": "8/15\u20138/21",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w34d1",
        "dayIndex": 1,
        "date": "2027-08-16",
        "passages": [
          {
            "id": "w34d1p1",
            "label": "1 Kgs 14\u201316",
            "bookId": "1kgs",
            "chapters": [
              14,
              15,
              16
            ]
          },
          {
            "id": "w34d1p2",
            "label": "1 Cor 8",
            "bookId": "1cor",
            "chapters": [
              8
            ]
          }
        ]
      },
      {
        "id": "w34d2",
        "dayIndex": 2,
        "date": "2027-08-17",
        "passages": [
          {
            "id": "w34d2p1",
            "label": "1 Kgs 17\u201319",
            "bookId": "1kgs",
            "chapters": [
              17,
              18,
              19
            ]
          },
          {
            "id": "w34d2p2",
            "label": "1 Cor 9",
            "bookId": "1cor",
            "chapters": [
              9
            ]
          }
        ]
      },
      {
        "id": "w34d3",
        "dayIndex": 3,
        "date": "2027-08-18",
        "passages": [
          {
            "id": "w34d3p1",
            "label": "1 Kgs 20\u201321",
            "bookId": "1kgs",
            "chapters": [
              20,
              21
            ]
          },
          {
            "id": "w34d3p2",
            "label": "1 Cor 10",
            "bookId": "1cor",
            "chapters": [
              10
            ]
          },
          {
            "id": "w34d3p3",
            "label": "Prov 29",
            "bookId": "prov",
            "chapters": [
              29
            ]
          }
        ]
      },
      {
        "id": "w34d4",
        "dayIndex": 4,
        "date": "2027-08-19",
        "passages": [
          {
            "id": "w34d4p1",
            "label": "1 Kgs 22",
            "bookId": "1kgs",
            "chapters": [
              22
            ]
          },
          {
            "id": "w34d4p2",
            "label": "2 Kgs 1\u20132",
            "bookId": "2kgs",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w34d4p3",
            "label": "1 Cor 11",
            "bookId": "1cor",
            "chapters": [
              11
            ]
          }
        ]
      },
      {
        "id": "w34d5",
        "dayIndex": 5,
        "date": "2027-08-20",
        "passages": [
          {
            "id": "w34d5p1",
            "label": "2 Kgs 3\u20135",
            "bookId": "2kgs",
            "chapters": [
              3,
              4,
              5
            ]
          },
          {
            "id": "w34d5p2",
            "label": "1 Cor 12",
            "bookId": "1cor",
            "chapters": [
              12
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 35,
    "dateRange": "8/22\u20138/28",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w35d1",
        "dayIndex": 1,
        "date": "2027-08-23",
        "passages": [
          {
            "id": "w35d1p1",
            "label": "2 Kgs 6\u20138",
            "bookId": "2kgs",
            "chapters": [
              6,
              7,
              8
            ]
          },
          {
            "id": "w35d1p2",
            "label": "1 Cor 13",
            "bookId": "1cor",
            "chapters": [
              13
            ]
          }
        ]
      },
      {
        "id": "w35d2",
        "dayIndex": 2,
        "date": "2027-08-24",
        "passages": [
          {
            "id": "w35d2p1",
            "label": "2 Kgs 9\u201310",
            "bookId": "2kgs",
            "chapters": [
              9,
              10
            ]
          },
          {
            "id": "w35d2p2",
            "label": "1 Cor 14",
            "bookId": "1cor",
            "chapters": [
              14
            ]
          },
          {
            "id": "w35d2p3",
            "label": "Ps 47",
            "bookId": "ps",
            "chapters": [
              47
            ]
          }
        ]
      },
      {
        "id": "w35d3",
        "dayIndex": 3,
        "date": "2027-08-25",
        "passages": [
          {
            "id": "w35d3p1",
            "label": "2 Kgs 11\u201313",
            "bookId": "2kgs",
            "chapters": [
              11,
              12,
              13
            ]
          },
          {
            "id": "w35d3p2",
            "label": "1 Cor 15",
            "bookId": "1cor",
            "chapters": [
              15
            ]
          }
        ]
      },
      {
        "id": "w35d4",
        "dayIndex": 4,
        "date": "2027-08-26",
        "passages": [
          {
            "id": "w35d4p1",
            "label": "2 Kgs 14\u201316",
            "bookId": "2kgs",
            "chapters": [
              14,
              15,
              16
            ]
          },
          {
            "id": "w35d4p2",
            "label": "1 Cor 16",
            "bookId": "1cor",
            "chapters": [
              16
            ]
          }
        ]
      },
      {
        "id": "w35d5",
        "dayIndex": 5,
        "date": "2027-08-27",
        "passages": [
          {
            "id": "w35d5p1",
            "label": "2 Kgs 17\u201318",
            "bookId": "2kgs",
            "chapters": [
              17,
              18
            ]
          },
          {
            "id": "w35d5p2",
            "label": "2 Cor 1",
            "bookId": "2cor",
            "chapters": [
              1
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 36,
    "dateRange": "8/29\u20139/4",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w36d1",
        "dayIndex": 1,
        "date": "2027-08-30",
        "passages": [
          {
            "id": "w36d1p1",
            "label": "2 Kgs 19\u201321",
            "bookId": "2kgs",
            "chapters": [
              19,
              20,
              21
            ]
          },
          {
            "id": "w36d1p2",
            "label": "2 Cor 2",
            "bookId": "2cor",
            "chapters": [
              2
            ]
          },
          {
            "id": "w36d1p3",
            "label": "Ps 129",
            "bookId": "ps",
            "chapters": [
              129
            ]
          }
        ]
      },
      {
        "id": "w36d2",
        "dayIndex": 2,
        "date": "2027-08-31",
        "passages": [
          {
            "id": "w36d2p1",
            "label": "2 Kgs 22\u201324",
            "bookId": "2kgs",
            "chapters": [
              22,
              23,
              24
            ]
          },
          {
            "id": "w36d2p2",
            "label": "2 Cor 3",
            "bookId": "2cor",
            "chapters": [
              3
            ]
          }
        ]
      },
      {
        "id": "w36d3",
        "dayIndex": 3,
        "date": "2027-09-01",
        "passages": [
          {
            "id": "w36d3p1",
            "label": "2 Kgs 25",
            "bookId": "2kgs",
            "chapters": [
              25
            ]
          },
          {
            "id": "w36d3p2",
            "label": "Mic 1\u20133",
            "bookId": "mic",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w36d3p3",
            "label": "2 Cor 4",
            "bookId": "2cor",
            "chapters": [
              4
            ]
          },
          {
            "id": "w36d3p4",
            "label": "Ps 116",
            "bookId": "ps",
            "chapters": [
              116
            ]
          }
        ]
      },
      {
        "id": "w36d4",
        "dayIndex": 4,
        "date": "2027-09-02",
        "passages": [
          {
            "id": "w36d4p1",
            "label": "Mic 4\u20137",
            "bookId": "mic",
            "chapters": [
              4,
              5,
              6,
              7
            ]
          },
          {
            "id": "w36d4p2",
            "label": "2 Cor 5",
            "bookId": "2cor",
            "chapters": [
              5
            ]
          },
          {
            "id": "w36d4p3",
            "label": "Ps 85",
            "bookId": "ps",
            "chapters": [
              85
            ]
          }
        ]
      },
      {
        "id": "w36d5",
        "dayIndex": 5,
        "date": "2027-09-03",
        "passages": [
          {
            "id": "w36d5p1",
            "label": "Nah 1\u20133",
            "bookId": "nah",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w36d5p2",
            "label": "Hab 1\u20132",
            "bookId": "hab",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w36d5p3",
            "label": "2 Cor 6",
            "bookId": "2cor",
            "chapters": [
              6
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 37,
    "dateRange": "9/5\u20139/11",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w37d1",
        "dayIndex": 1,
        "date": "2027-09-06",
        "passages": [
          {
            "id": "w37d1p1",
            "label": "Hab 3",
            "bookId": "hab",
            "chapters": [
              3
            ]
          },
          {
            "id": "w37d1p2",
            "label": "Zeph 1\u20133",
            "bookId": "zeph",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w37d1p3",
            "label": "2 Cor 7",
            "bookId": "2cor",
            "chapters": [
              7
            ]
          },
          {
            "id": "w37d1p4",
            "label": "Ps 77",
            "bookId": "ps",
            "chapters": [
              77
            ]
          }
        ]
      },
      {
        "id": "w37d2",
        "dayIndex": 2,
        "date": "2027-09-07",
        "passages": [
          {
            "id": "w37d2p1",
            "label": "1 Chr 1\u20133",
            "bookId": "1chr",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w37d2p2",
            "label": "2 Cor 8",
            "bookId": "2cor",
            "chapters": [
              8
            ]
          }
        ]
      },
      {
        "id": "w37d3",
        "dayIndex": 3,
        "date": "2027-09-08",
        "passages": [
          {
            "id": "w37d3p1",
            "label": "1 Chr 4\u20136",
            "bookId": "1chr",
            "chapters": [
              4,
              5,
              6
            ]
          },
          {
            "id": "w37d3p2",
            "label": "2 Cor 9",
            "bookId": "2cor",
            "chapters": [
              9
            ]
          },
          {
            "id": "w37d3p3",
            "label": "Ps 112",
            "bookId": "ps",
            "chapters": [
              112
            ]
          }
        ]
      },
      {
        "id": "w37d4",
        "dayIndex": 4,
        "date": "2027-09-09",
        "passages": [
          {
            "id": "w37d4p1",
            "label": "1 Chr 7\u20138",
            "bookId": "1chr",
            "chapters": [
              7,
              8
            ]
          },
          {
            "id": "w37d4p2",
            "label": "2 Cor 10",
            "bookId": "2cor",
            "chapters": [
              10
            ]
          },
          {
            "id": "w37d4p3",
            "label": "Prov 27",
            "bookId": "prov",
            "chapters": [
              27
            ]
          }
        ]
      },
      {
        "id": "w37d5",
        "dayIndex": 5,
        "date": "2027-09-10",
        "passages": [
          {
            "id": "w37d5p1",
            "label": "1 Chr 9\u201311",
            "bookId": "1chr",
            "chapters": [
              9,
              10,
              11
            ]
          },
          {
            "id": "w37d5p2",
            "label": "2 Cor 11",
            "bookId": "2cor",
            "chapters": [
              11
            ]
          },
          {
            "id": "w37d5p3",
            "label": "Ps 134",
            "bookId": "ps",
            "chapters": [
              134
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 38,
    "dateRange": "9/12\u20139/18",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w38d1",
        "dayIndex": 1,
        "date": "2027-09-13",
        "passages": [
          {
            "id": "w38d1p1",
            "label": "1 Chr 12\u201315",
            "bookId": "1chr",
            "chapters": [
              12,
              13,
              14,
              15
            ]
          },
          {
            "id": "w38d1p2",
            "label": "2 Cor 12",
            "bookId": "2cor",
            "chapters": [
              12
            ]
          },
          {
            "id": "w38d1p3",
            "label": "Ps 150",
            "bookId": "ps",
            "chapters": [
              150
            ]
          }
        ]
      },
      {
        "id": "w38d2",
        "dayIndex": 2,
        "date": "2027-09-14",
        "passages": [
          {
            "id": "w38d2p1",
            "label": "1 Chr 16\u201319",
            "bookId": "1chr",
            "chapters": [
              16,
              17,
              18,
              19
            ]
          },
          {
            "id": "w38d2p2",
            "label": "2 Cor 13",
            "bookId": "2cor",
            "chapters": [
              13
            ]
          },
          {
            "id": "w38d2p3",
            "label": "Ps 96",
            "bookId": "ps",
            "chapters": [
              96
            ]
          }
        ]
      },
      {
        "id": "w38d3",
        "dayIndex": 3,
        "date": "2027-09-15",
        "passages": [
          {
            "id": "w38d3p1",
            "label": "1 Chr 20\u201323",
            "bookId": "1chr",
            "chapters": [
              20,
              21,
              22,
              23
            ]
          },
          {
            "id": "w38d3p2",
            "label": "Eph 1",
            "bookId": "eph",
            "chapters": [
              1
            ]
          },
          {
            "id": "w38d3p3",
            "label": "Ps 130",
            "bookId": "ps",
            "chapters": [
              130
            ]
          }
        ]
      },
      {
        "id": "w38d4",
        "dayIndex": 4,
        "date": "2027-09-16",
        "passages": [
          {
            "id": "w38d4p1",
            "label": "1 Chr 24\u201327",
            "bookId": "1chr",
            "chapters": [
              24,
              25,
              26,
              27
            ]
          },
          {
            "id": "w38d4p2",
            "label": "Eph 2",
            "bookId": "eph",
            "chapters": [
              2
            ]
          }
        ]
      },
      {
        "id": "w38d5",
        "dayIndex": 5,
        "date": "2027-09-17",
        "passages": [
          {
            "id": "w38d5p1",
            "label": "1 Chr 28\u201329",
            "bookId": "1chr",
            "chapters": [
              28,
              29
            ]
          },
          {
            "id": "w38d5p2",
            "label": "Eph 3",
            "bookId": "eph",
            "chapters": [
              3
            ]
          },
          {
            "id": "w38d5p3",
            "label": "Ps 145",
            "bookId": "ps",
            "chapters": [
              145
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 39,
    "dateRange": "9/19\u20139/25",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w39d1",
        "dayIndex": 1,
        "date": "2027-09-20",
        "passages": [
          {
            "id": "w39d1p1",
            "label": "2 Chr 1\u20134",
            "bookId": "2chr",
            "chapters": [
              1,
              2,
              3,
              4
            ]
          },
          {
            "id": "w39d1p2",
            "label": "Eph 4",
            "bookId": "eph",
            "chapters": [
              4
            ]
          },
          {
            "id": "w39d1p3",
            "label": "Ps 4",
            "bookId": "ps",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w39d2",
        "dayIndex": 2,
        "date": "2027-09-21",
        "passages": [
          {
            "id": "w39d2p1",
            "label": "2 Chr 5\u20137",
            "bookId": "2chr",
            "chapters": [
              5,
              6,
              7
            ]
          },
          {
            "id": "w39d2p2",
            "label": "Eph 5",
            "bookId": "eph",
            "chapters": [
              5
            ]
          },
          {
            "id": "w39d2p3",
            "label": "Ps 132",
            "bookId": "ps",
            "chapters": [
              132
            ]
          }
        ]
      },
      {
        "id": "w39d3",
        "dayIndex": 3,
        "date": "2027-09-22",
        "passages": [
          {
            "id": "w39d3p1",
            "label": "2 Chr 8\u201311",
            "bookId": "2chr",
            "chapters": [
              8,
              9,
              10,
              11
            ]
          },
          {
            "id": "w39d3p2",
            "label": "Eph 6",
            "bookId": "eph",
            "chapters": [
              6
            ]
          }
        ]
      },
      {
        "id": "w39d4",
        "dayIndex": 4,
        "date": "2027-09-23",
        "passages": [
          {
            "id": "w39d4p1",
            "label": "2 Chr 12\u201316",
            "bookId": "2chr",
            "chapters": [
              12,
              13,
              14,
              15,
              16
            ]
          },
          {
            "id": "w39d4p2",
            "label": "Phil 1",
            "bookId": "phil",
            "chapters": [
              1
            ]
          },
          {
            "id": "w39d4p3",
            "label": "Ps 20",
            "bookId": "ps",
            "chapters": [
              20
            ]
          }
        ]
      },
      {
        "id": "w39d5",
        "dayIndex": 5,
        "date": "2027-09-24",
        "passages": [
          {
            "id": "w39d5p1",
            "label": "2 Chr 17\u201319",
            "bookId": "2chr",
            "chapters": [
              17,
              18,
              19
            ]
          },
          {
            "id": "w39d5p2",
            "label": "Phil 2",
            "bookId": "phil",
            "chapters": [
              2
            ]
          },
          {
            "id": "w39d5p3",
            "label": "Ps 15",
            "bookId": "ps",
            "chapters": [
              15
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 40,
    "dateRange": "9/26\u201310/2",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w40d1",
        "dayIndex": 1,
        "date": "2027-09-27",
        "passages": [
          {
            "id": "w40d1p1",
            "label": "2 Chr 20\u201323",
            "bookId": "2chr",
            "chapters": [
              20,
              21,
              22,
              23
            ]
          },
          {
            "id": "w40d1p2",
            "label": "Phil 3",
            "bookId": "phil",
            "chapters": [
              3
            ]
          },
          {
            "id": "w40d1p3",
            "label": "Ps 48",
            "bookId": "ps",
            "chapters": [
              48
            ]
          }
        ]
      },
      {
        "id": "w40d2",
        "dayIndex": 2,
        "date": "2027-09-28",
        "passages": [
          {
            "id": "w40d2p1",
            "label": "2 Chr 24\u201327",
            "bookId": "2chr",
            "chapters": [
              24,
              25,
              26,
              27
            ]
          },
          {
            "id": "w40d2p2",
            "label": "Phil 4",
            "bookId": "phil",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w40d3",
        "dayIndex": 3,
        "date": "2027-09-29",
        "passages": [
          {
            "id": "w40d3p1",
            "label": "2 Chr 28\u201330",
            "bookId": "2chr",
            "chapters": [
              28,
              29,
              30
            ]
          },
          {
            "id": "w40d3p2",
            "label": "Phlm",
            "bookId": "phlm",
            "chapters": [
              1
            ]
          }
        ]
      },
      {
        "id": "w40d4",
        "dayIndex": 4,
        "date": "2027-09-30",
        "passages": [
          {
            "id": "w40d4p1",
            "label": "2 Chr 31\u201333",
            "bookId": "2chr",
            "chapters": [
              31,
              32,
              33
            ]
          },
          {
            "id": "w40d4p2",
            "label": "1 Pet 1",
            "bookId": "1pet",
            "chapters": [
              1
            ]
          },
          {
            "id": "w40d4p3",
            "label": "Ps 38",
            "bookId": "ps",
            "chapters": [
              38
            ]
          }
        ]
      },
      {
        "id": "w40d5",
        "dayIndex": 5,
        "date": "2027-10-01",
        "passages": [
          {
            "id": "w40d5p1",
            "label": "2 Chr 34\u201335",
            "bookId": "2chr",
            "chapters": [
              34,
              35
            ]
          },
          {
            "id": "w40d5p2",
            "label": "1 Pet 2",
            "bookId": "1pet",
            "chapters": [
              2
            ]
          },
          {
            "id": "w40d5p3",
            "label": "Ps 118",
            "bookId": "ps",
            "chapters": [
              118
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 41,
    "dateRange": "10/3\u201310/9",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w41d1",
        "dayIndex": 1,
        "date": "2027-10-04",
        "passages": [
          {
            "id": "w41d1p1",
            "label": "2 Chr 36",
            "bookId": "2chr",
            "chapters": [
              36
            ]
          },
          {
            "id": "w41d1p2",
            "label": "Jer 1\u20132",
            "bookId": "jer",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w41d1p3",
            "label": "1 Pet 3",
            "bookId": "1pet",
            "chapters": [
              3
            ]
          },
          {
            "id": "w41d1p4",
            "label": "Ps 34",
            "bookId": "ps",
            "chapters": [
              34
            ]
          }
        ]
      },
      {
        "id": "w41d2",
        "dayIndex": 2,
        "date": "2027-10-05",
        "passages": [
          {
            "id": "w41d2p1",
            "label": "Jer 3\u20135",
            "bookId": "jer",
            "chapters": [
              3,
              4,
              5
            ]
          },
          {
            "id": "w41d2p2",
            "label": "1 Pet 4",
            "bookId": "1pet",
            "chapters": [
              4
            ]
          },
          {
            "id": "w41d2p3",
            "label": "Prov 10",
            "bookId": "prov",
            "chapters": [
              10
            ]
          }
        ]
      },
      {
        "id": "w41d3",
        "dayIndex": 3,
        "date": "2027-10-06",
        "passages": [
          {
            "id": "w41d3p1",
            "label": "Jer 6\u20138",
            "bookId": "jer",
            "chapters": [
              6,
              7,
              8
            ]
          },
          {
            "id": "w41d3p2",
            "label": "1 Pet 5",
            "bookId": "1pet",
            "chapters": [
              5
            ]
          },
          {
            "id": "w41d3p3",
            "label": "Ps 50",
            "bookId": "ps",
            "chapters": [
              50
            ]
          }
        ]
      },
      {
        "id": "w41d4",
        "dayIndex": 4,
        "date": "2027-10-07",
        "passages": [
          {
            "id": "w41d4p1",
            "label": "Jer 9\u201312",
            "bookId": "jer",
            "chapters": [
              9,
              10,
              11,
              12
            ]
          },
          {
            "id": "w41d4p2",
            "label": "2 Pet 1",
            "bookId": "2pet",
            "chapters": [
              1
            ]
          },
          {
            "id": "w41d4p3",
            "label": "Ps 135",
            "bookId": "ps",
            "chapters": [
              135
            ]
          }
        ]
      },
      {
        "id": "w41d5",
        "dayIndex": 5,
        "date": "2027-10-08",
        "passages": [
          {
            "id": "w41d5p1",
            "label": "Jer 13\u201315",
            "bookId": "jer",
            "chapters": [
              13,
              14,
              15
            ]
          },
          {
            "id": "w41d5p2",
            "label": "2 Pet 2",
            "bookId": "2pet",
            "chapters": [
              2
            ]
          },
          {
            "id": "w41d5p3",
            "label": "Prov 26",
            "bookId": "prov",
            "chapters": [
              26
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 42,
    "dateRange": "10/10\u201310/16",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w42d1",
        "dayIndex": 1,
        "date": "2027-10-11",
        "passages": [
          {
            "id": "w42d1p1",
            "label": "Jer 16\u201319",
            "bookId": "jer",
            "chapters": [
              16,
              17,
              18,
              19
            ]
          },
          {
            "id": "w42d1p2",
            "label": "2 Pet 3",
            "bookId": "2pet",
            "chapters": [
              3
            ]
          },
          {
            "id": "w42d1p3",
            "label": "Ps 64",
            "bookId": "ps",
            "chapters": [
              64
            ]
          }
        ]
      },
      {
        "id": "w42d2",
        "dayIndex": 2,
        "date": "2027-10-12",
        "passages": [
          {
            "id": "w42d2p1",
            "label": "Jer 20\u201323",
            "bookId": "jer",
            "chapters": [
              20,
              21,
              22,
              23
            ]
          },
          {
            "id": "w42d2p2",
            "label": "Jude",
            "bookId": "jude",
            "chapters": [
              1
            ]
          }
        ]
      },
      {
        "id": "w42d3",
        "dayIndex": 3,
        "date": "2027-10-13",
        "passages": [
          {
            "id": "w42d3p1",
            "label": "Jer 24\u201327",
            "bookId": "jer",
            "chapters": [
              24,
              25,
              26,
              27
            ]
          },
          {
            "id": "w42d3p2",
            "label": "1 John 1",
            "bookId": "1john",
            "chapters": [
              1
            ]
          },
          {
            "id": "w42d3p3",
            "label": "Ps 75",
            "bookId": "ps",
            "chapters": [
              75
            ]
          }
        ]
      },
      {
        "id": "w42d4",
        "dayIndex": 4,
        "date": "2027-10-14",
        "passages": [
          {
            "id": "w42d4p1",
            "label": "Jer 28\u201330",
            "bookId": "jer",
            "chapters": [
              28,
              29,
              30
            ]
          },
          {
            "id": "w42d4p2",
            "label": "1 John 2",
            "bookId": "1john",
            "chapters": [
              2
            ]
          },
          {
            "id": "w42d4p3",
            "label": "Ps 125",
            "bookId": "ps",
            "chapters": [
              125
            ]
          }
        ]
      },
      {
        "id": "w42d5",
        "dayIndex": 5,
        "date": "2027-10-15",
        "passages": [
          {
            "id": "w42d5p1",
            "label": "Jer 31\u201332",
            "bookId": "jer",
            "chapters": [
              31,
              32
            ]
          },
          {
            "id": "w42d5p2",
            "label": "1 John 3",
            "bookId": "1john",
            "chapters": [
              3
            ]
          },
          {
            "id": "w42d5p3",
            "label": "Ps 126",
            "bookId": "ps",
            "chapters": [
              126
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 43,
    "dateRange": "10/17\u201310/23",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w43d1",
        "dayIndex": 1,
        "date": "2027-10-18",
        "passages": [
          {
            "id": "w43d1p1",
            "label": "Jer 33\u201336",
            "bookId": "jer",
            "chapters": [
              33,
              34,
              35,
              36
            ]
          },
          {
            "id": "w43d1p2",
            "label": "1 John 4",
            "bookId": "1john",
            "chapters": [
              4
            ]
          },
          {
            "id": "w43d1p3",
            "label": "Ps 100",
            "bookId": "ps",
            "chapters": [
              100
            ]
          }
        ]
      },
      {
        "id": "w43d2",
        "dayIndex": 2,
        "date": "2027-10-19",
        "passages": [
          {
            "id": "w43d2p1",
            "label": "Jer 37\u201340",
            "bookId": "jer",
            "chapters": [
              37,
              38,
              39,
              40
            ]
          },
          {
            "id": "w43d2p2",
            "label": "1 John 5",
            "bookId": "1john",
            "chapters": [
              5
            ]
          }
        ]
      },
      {
        "id": "w43d3",
        "dayIndex": 3,
        "date": "2027-10-20",
        "passages": [
          {
            "id": "w43d3p1",
            "label": "Jer 41\u201345",
            "bookId": "jer",
            "chapters": [
              41,
              42,
              43,
              44,
              45
            ]
          },
          {
            "id": "w43d3p2",
            "label": "2 John",
            "bookId": "2john",
            "chapters": [
              1
            ]
          }
        ]
      },
      {
        "id": "w43d4",
        "dayIndex": 4,
        "date": "2027-10-21",
        "passages": [
          {
            "id": "w43d4p1",
            "label": "Jer 46\u201349",
            "bookId": "jer",
            "chapters": [
              46,
              47,
              48,
              49
            ]
          },
          {
            "id": "w43d4p2",
            "label": "3 John",
            "bookId": "3john",
            "chapters": [
              1
            ]
          }
        ]
      },
      {
        "id": "w43d5",
        "dayIndex": 5,
        "date": "2027-10-22",
        "passages": [
          {
            "id": "w43d5p1",
            "label": "Jer 50\u201351",
            "bookId": "jer",
            "chapters": [
              50,
              51
            ]
          },
          {
            "id": "w43d5p2",
            "label": "Gal 1",
            "bookId": "gal",
            "chapters": [
              1
            ]
          },
          {
            "id": "w43d5p3",
            "label": "Ps 137",
            "bookId": "ps",
            "chapters": [
              137
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 44,
    "dateRange": "10/24\u201310/30",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w44d1",
        "dayIndex": 1,
        "date": "2027-10-25",
        "passages": [
          {
            "id": "w44d1p1",
            "label": "Jer 52",
            "bookId": "jer",
            "chapters": [
              52
            ]
          },
          {
            "id": "w44d1p2",
            "label": "Lam 1",
            "bookId": "lam",
            "chapters": [
              1
            ]
          },
          {
            "id": "w44d1p3",
            "label": "Gal 2",
            "bookId": "gal",
            "chapters": [
              2
            ]
          },
          {
            "id": "w44d1p4",
            "label": "Ps 74",
            "bookId": "ps",
            "chapters": [
              74
            ]
          }
        ]
      },
      {
        "id": "w44d2",
        "dayIndex": 2,
        "date": "2027-10-26",
        "passages": [
          {
            "id": "w44d2p1",
            "label": "Lam 2\u20134",
            "bookId": "lam",
            "chapters": [
              2,
              3,
              4
            ]
          },
          {
            "id": "w44d2p2",
            "label": "Gal 3",
            "bookId": "gal",
            "chapters": [
              3
            ]
          },
          {
            "id": "w44d2p3",
            "label": "Ps 88",
            "bookId": "ps",
            "chapters": [
              88
            ]
          }
        ]
      },
      {
        "id": "w44d3",
        "dayIndex": 3,
        "date": "2027-10-27",
        "passages": [
          {
            "id": "w44d3p1",
            "label": "Lam 5",
            "bookId": "lam",
            "chapters": [
              5
            ]
          },
          {
            "id": "w44d3p2",
            "label": "Ezek 1\u20134",
            "bookId": "ezek",
            "chapters": [
              1,
              2,
              3,
              4
            ]
          },
          {
            "id": "w44d3p3",
            "label": "Gal 4",
            "bookId": "gal",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w44d4",
        "dayIndex": 4,
        "date": "2027-10-28",
        "passages": [
          {
            "id": "w44d4p1",
            "label": "Ezek 5\u20139",
            "bookId": "ezek",
            "chapters": [
              5,
              6,
              7,
              8,
              9
            ]
          },
          {
            "id": "w44d4p2",
            "label": "Gal 5",
            "bookId": "gal",
            "chapters": [
              5
            ]
          }
        ]
      },
      {
        "id": "w44d5",
        "dayIndex": 5,
        "date": "2027-10-29",
        "passages": [
          {
            "id": "w44d5p1",
            "label": "Ezek 10\u201313",
            "bookId": "ezek",
            "chapters": [
              10,
              11,
              12,
              13
            ]
          },
          {
            "id": "w44d5p2",
            "label": "Gal 6",
            "bookId": "gal",
            "chapters": [
              6
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 45,
    "dateRange": "10/31\u201311/6",
    "liturgicalLabel": "Reformation Day 10/31",
    "days": [
      {
        "id": "w45d1",
        "dayIndex": 1,
        "date": "2027-11-01",
        "passages": [
          {
            "id": "w45d1p1",
            "label": "Ezek 14\u201316",
            "bookId": "ezek",
            "chapters": [
              14,
              15,
              16
            ]
          },
          {
            "id": "w45d1p2",
            "label": "1 Thess 1",
            "bookId": "1thess",
            "chapters": [
              1
            ]
          }
        ]
      },
      {
        "id": "w45d2",
        "dayIndex": 2,
        "date": "2027-11-02",
        "passages": [
          {
            "id": "w45d2p1",
            "label": "Ezek 17\u201319",
            "bookId": "ezek",
            "chapters": [
              17,
              18,
              19
            ]
          },
          {
            "id": "w45d2p2",
            "label": "1 Thess 2",
            "bookId": "1thess",
            "chapters": [
              2
            ]
          },
          {
            "id": "w45d2p3",
            "label": "Ps 80",
            "bookId": "ps",
            "chapters": [
              80
            ]
          }
        ]
      },
      {
        "id": "w45d3",
        "dayIndex": 3,
        "date": "2027-11-03",
        "passages": [
          {
            "id": "w45d3p1",
            "label": "Ezek 20\u201321",
            "bookId": "ezek",
            "chapters": [
              20,
              21
            ]
          },
          {
            "id": "w45d3p2",
            "label": "1 Thess 3",
            "bookId": "1thess",
            "chapters": [
              3
            ]
          },
          {
            "id": "w45d3p3",
            "label": "Prov 4",
            "bookId": "prov",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w45d4",
        "dayIndex": 4,
        "date": "2027-11-04",
        "passages": [
          {
            "id": "w45d4p1",
            "label": "Ezek 22\u201324",
            "bookId": "ezek",
            "chapters": [
              22,
              23,
              24
            ]
          },
          {
            "id": "w45d4p2",
            "label": "1 Thess 4",
            "bookId": "1thess",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w45d5",
        "dayIndex": 5,
        "date": "2027-11-05",
        "passages": [
          {
            "id": "w45d5p1",
            "label": "Ezek 25\u201327",
            "bookId": "ezek",
            "chapters": [
              25,
              26,
              27
            ]
          },
          {
            "id": "w45d5p2",
            "label": "1 Thess 5",
            "bookId": "1thess",
            "chapters": [
              5
            ]
          },
          {
            "id": "w45d5p3",
            "label": "Ps 70",
            "bookId": "ps",
            "chapters": [
              70
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 46,
    "dateRange": "11/7\u201311/13",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w46d1",
        "dayIndex": 1,
        "date": "2027-11-08",
        "passages": [
          {
            "id": "w46d1p1",
            "label": "Ezek 28\u201331",
            "bookId": "ezek",
            "chapters": [
              28,
              29,
              30,
              31
            ]
          },
          {
            "id": "w46d1p2",
            "label": "2 Thess 1",
            "bookId": "2thess",
            "chapters": [
              1
            ]
          },
          {
            "id": "w46d1p3",
            "label": "Ps 138",
            "bookId": "ps",
            "chapters": [
              138
            ]
          }
        ]
      },
      {
        "id": "w46d2",
        "dayIndex": 2,
        "date": "2027-11-09",
        "passages": [
          {
            "id": "w46d2p1",
            "label": "Ezek 32\u201334",
            "bookId": "ezek",
            "chapters": [
              32,
              33,
              34
            ]
          },
          {
            "id": "w46d2p2",
            "label": "2 Thess 2",
            "bookId": "2thess",
            "chapters": [
              2
            ]
          },
          {
            "id": "w46d2p3",
            "label": "Ps 23",
            "bookId": "ps",
            "chapters": [
              23
            ]
          }
        ]
      },
      {
        "id": "w46d3",
        "dayIndex": 3,
        "date": "2027-11-10",
        "passages": [
          {
            "id": "w46d3p1",
            "label": "Ezek 35\u201338",
            "bookId": "ezek",
            "chapters": [
              35,
              36,
              37,
              38
            ]
          },
          {
            "id": "w46d3p2",
            "label": "2 Thess 3",
            "bookId": "2thess",
            "chapters": [
              3
            ]
          }
        ]
      },
      {
        "id": "w46d4",
        "dayIndex": 4,
        "date": "2027-11-11",
        "passages": [
          {
            "id": "w46d4p1",
            "label": "Ezek 39\u201340",
            "bookId": "ezek",
            "chapters": [
              39,
              40
            ]
          },
          {
            "id": "w46d4p2",
            "label": "1 Tim 1",
            "bookId": "1tim",
            "chapters": [
              1
            ]
          },
          {
            "id": "w46d4p3",
            "label": "Ps 76",
            "bookId": "ps",
            "chapters": [
              76
            ]
          }
        ]
      },
      {
        "id": "w46d5",
        "dayIndex": 5,
        "date": "2027-11-12",
        "passages": [
          {
            "id": "w46d5p1",
            "label": "Ezek 41\u201344",
            "bookId": "ezek",
            "chapters": [
              41,
              42,
              43,
              44
            ]
          },
          {
            "id": "w46d5p2",
            "label": "1 Tim 2",
            "bookId": "1tim",
            "chapters": [
              2
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 47,
    "dateRange": "11/14\u201311/20",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w47d1",
        "dayIndex": 1,
        "date": "2027-11-15",
        "passages": [
          {
            "id": "w47d1p1",
            "label": "Ezek 45\u201347",
            "bookId": "ezek",
            "chapters": [
              45,
              46,
              47
            ]
          },
          {
            "id": "w47d1p2",
            "label": "1 Tim 3",
            "bookId": "1tim",
            "chapters": [
              3
            ]
          }
        ]
      },
      {
        "id": "w47d2",
        "dayIndex": 2,
        "date": "2027-11-16",
        "passages": [
          {
            "id": "w47d2p1",
            "label": "Ezek 48",
            "bookId": "ezek",
            "chapters": [
              48
            ]
          },
          {
            "id": "w47d2p2",
            "label": "Ezra 1\u20132",
            "bookId": "ezra",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w47d2p3",
            "label": "1 Tim 4",
            "bookId": "1tim",
            "chapters": [
              4
            ]
          }
        ]
      },
      {
        "id": "w47d3",
        "dayIndex": 3,
        "date": "2027-11-17",
        "passages": [
          {
            "id": "w47d3p1",
            "label": "Ezra 3\u20135",
            "bookId": "ezra",
            "chapters": [
              3,
              4,
              5
            ]
          },
          {
            "id": "w47d3p2",
            "label": "1 Tim 5",
            "bookId": "1tim",
            "chapters": [
              5
            ]
          },
          {
            "id": "w47d3p3",
            "label": "Prov 31",
            "bookId": "prov",
            "chapters": [
              31
            ]
          }
        ]
      },
      {
        "id": "w47d4",
        "dayIndex": 4,
        "date": "2027-11-18",
        "passages": [
          {
            "id": "w47d4p1",
            "label": "Ezra 6\u20138",
            "bookId": "ezra",
            "chapters": [
              6,
              7,
              8
            ]
          },
          {
            "id": "w47d4p2",
            "label": "1 Tim 6",
            "bookId": "1tim",
            "chapters": [
              6
            ]
          }
        ]
      },
      {
        "id": "w47d5",
        "dayIndex": 5,
        "date": "2027-11-19",
        "passages": [
          {
            "id": "w47d5p1",
            "label": "Ezra 9\u201310",
            "bookId": "ezra",
            "chapters": [
              9,
              10
            ]
          },
          {
            "id": "w47d5p2",
            "label": "Neh 1\u20132",
            "bookId": "neh",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w47d5p3",
            "label": "2 Tim 1",
            "bookId": "2tim",
            "chapters": [
              1
            ]
          },
          {
            "id": "w47d5p4",
            "label": "Ps 122",
            "bookId": "ps",
            "chapters": [
              122
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 48,
    "dateRange": "11/21\u201311/27",
    "liturgicalLabel": null,
    "days": [
      {
        "id": "w48d1",
        "dayIndex": 1,
        "date": "2027-11-22",
        "passages": [
          {
            "id": "w48d1p1",
            "label": "Neh 3\u20135",
            "bookId": "neh",
            "chapters": [
              3,
              4,
              5
            ]
          },
          {
            "id": "w48d1p2",
            "label": "2 Tim 2",
            "bookId": "2tim",
            "chapters": [
              2
            ]
          },
          {
            "id": "w48d1p3",
            "label": "Ps 147",
            "bookId": "ps",
            "chapters": [
              147
            ]
          }
        ]
      },
      {
        "id": "w48d2",
        "dayIndex": 2,
        "date": "2027-11-23",
        "passages": [
          {
            "id": "w48d2p1",
            "label": "Neh 6\u20138",
            "bookId": "neh",
            "chapters": [
              6,
              7,
              8
            ]
          },
          {
            "id": "w48d2p2",
            "label": "2 Tim 3",
            "bookId": "2tim",
            "chapters": [
              3
            ]
          },
          {
            "id": "w48d2p3",
            "label": "Ps 19",
            "bookId": "ps",
            "chapters": [
              19
            ]
          }
        ]
      },
      {
        "id": "w48d3",
        "dayIndex": 3,
        "date": "2027-11-24",
        "passages": [
          {
            "id": "w48d3p1",
            "label": "Neh 9\u201310",
            "bookId": "neh",
            "chapters": [
              9,
              10
            ]
          },
          {
            "id": "w48d3p2",
            "label": "2 Tim 4",
            "bookId": "2tim",
            "chapters": [
              4
            ]
          },
          {
            "id": "w48d3p3",
            "label": "Ps 136",
            "bookId": "ps",
            "chapters": [
              136
            ]
          }
        ]
      },
      {
        "id": "w48d4",
        "dayIndex": 4,
        "date": "2027-11-25",
        "passages": [
          {
            "id": "w48d4p1",
            "label": "Neh 11\u201312",
            "bookId": "neh",
            "chapters": [
              11,
              12
            ]
          },
          {
            "id": "w48d4p2",
            "label": "Rev 1",
            "bookId": "rev",
            "chapters": [
              1
            ]
          },
          {
            "id": "w48d4p3",
            "label": "Ps 93",
            "bookId": "ps",
            "chapters": [
              93
            ]
          }
        ]
      },
      {
        "id": "w48d5",
        "dayIndex": 5,
        "date": "2027-11-26",
        "passages": [
          {
            "id": "w48d5p1",
            "label": "Neh 13",
            "bookId": "neh",
            "chapters": [
              13
            ]
          },
          {
            "id": "w48d5p2",
            "label": "Esth 1\u20132",
            "bookId": "esth",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w48d5p3",
            "label": "Rev 2",
            "bookId": "rev",
            "chapters": [
              2
            ]
          },
          {
            "id": "w48d5p4",
            "label": "Ps 26",
            "bookId": "ps",
            "chapters": [
              26
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 49,
    "dateRange": "11/28\u201312/4",
    "liturgicalLabel": "Advent begins 11/28",
    "days": [
      {
        "id": "w49d1",
        "dayIndex": 1,
        "date": "2027-11-29",
        "passages": [
          {
            "id": "w49d1p1",
            "label": "Esth 3\u20136",
            "bookId": "esth",
            "chapters": [
              3,
              4,
              5,
              6
            ]
          },
          {
            "id": "w49d1p2",
            "label": "Rev 3",
            "bookId": "rev",
            "chapters": [
              3
            ]
          },
          {
            "id": "w49d1p3",
            "label": "Prov 16",
            "bookId": "prov",
            "chapters": [
              16
            ]
          }
        ]
      },
      {
        "id": "w49d2",
        "dayIndex": 2,
        "date": "2027-11-30",
        "passages": [
          {
            "id": "w49d2p1",
            "label": "Esth 7\u201310",
            "bookId": "esth",
            "chapters": [
              7,
              8,
              9,
              10
            ]
          },
          {
            "id": "w49d2p2",
            "label": "Hag 1",
            "bookId": "hag",
            "chapters": [
              1
            ]
          },
          {
            "id": "w49d2p3",
            "label": "Rev 4",
            "bookId": "rev",
            "chapters": [
              4
            ]
          },
          {
            "id": "w49d2p4",
            "label": "Prov 11",
            "bookId": "prov",
            "chapters": [
              11
            ]
          }
        ]
      },
      {
        "id": "w49d3",
        "dayIndex": 3,
        "date": "2027-12-01",
        "passages": [
          {
            "id": "w49d3p1",
            "label": "Hag 2",
            "bookId": "hag",
            "chapters": [
              2
            ]
          },
          {
            "id": "w49d3p2",
            "label": "Zech 1\u20135",
            "bookId": "zech",
            "chapters": [
              1,
              2,
              3,
              4,
              5
            ]
          },
          {
            "id": "w49d3p3",
            "label": "Rev 5",
            "bookId": "rev",
            "chapters": [
              5
            ]
          },
          {
            "id": "w49d3p4",
            "label": "Ps 148",
            "bookId": "ps",
            "chapters": [
              148
            ]
          }
        ]
      },
      {
        "id": "w49d4",
        "dayIndex": 4,
        "date": "2027-12-02",
        "passages": [
          {
            "id": "w49d4p1",
            "label": "Zech 6\u201311",
            "bookId": "zech",
            "chapters": [
              6,
              7,
              8,
              9,
              10,
              11
            ]
          },
          {
            "id": "w49d4p2",
            "label": "Rev 6",
            "bookId": "rev",
            "chapters": [
              6
            ]
          },
          {
            "id": "w49d4p3",
            "label": "Ps 67",
            "bookId": "ps",
            "chapters": [
              67
            ]
          }
        ]
      },
      {
        "id": "w49d5",
        "dayIndex": 5,
        "date": "2027-12-03",
        "passages": [
          {
            "id": "w49d5p1",
            "label": "Zech 12\u201314",
            "bookId": "zech",
            "chapters": [
              12,
              13,
              14
            ]
          },
          {
            "id": "w49d5p2",
            "label": "Mal 1\u20132",
            "bookId": "mal",
            "chapters": [
              1,
              2
            ]
          },
          {
            "id": "w49d5p3",
            "label": "Rev 7",
            "bookId": "rev",
            "chapters": [
              7
            ]
          },
          {
            "id": "w49d5p4",
            "label": "Ps 66",
            "bookId": "ps",
            "chapters": [
              66
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 50,
    "dateRange": "12/5\u201312/11",
    "liturgicalLabel": "Advent",
    "days": [
      {
        "id": "w50d1",
        "dayIndex": 1,
        "date": "2027-12-06",
        "passages": [
          {
            "id": "w50d1p1",
            "label": "Mal 3\u20134",
            "bookId": "mal",
            "chapters": [
              3,
              4
            ]
          },
          {
            "id": "w50d1p2",
            "label": "Isa 1\u20133",
            "bookId": "isa",
            "chapters": [
              1,
              2,
              3
            ]
          },
          {
            "id": "w50d1p3",
            "label": "Rev 8",
            "bookId": "rev",
            "chapters": [
              8
            ]
          },
          {
            "id": "w50d1p4",
            "label": "Prov 21",
            "bookId": "prov",
            "chapters": [
              21
            ]
          }
        ]
      },
      {
        "id": "w50d2",
        "dayIndex": 2,
        "date": "2027-12-07",
        "passages": [
          {
            "id": "w50d2p1",
            "label": "Isa 4\u20138",
            "bookId": "isa",
            "chapters": [
              4,
              5,
              6,
              7,
              8
            ]
          },
          {
            "id": "w50d2p2",
            "label": "Rev 9",
            "bookId": "rev",
            "chapters": [
              9
            ]
          },
          {
            "id": "w50d2p3",
            "label": "Ps 46",
            "bookId": "ps",
            "chapters": [
              46
            ]
          }
        ]
      },
      {
        "id": "w50d3",
        "dayIndex": 3,
        "date": "2027-12-08",
        "passages": [
          {
            "id": "w50d3p1",
            "label": "Isa 9\u201313",
            "bookId": "isa",
            "chapters": [
              9,
              10,
              11,
              12,
              13
            ]
          },
          {
            "id": "w50d3p2",
            "label": "Rev 10",
            "bookId": "rev",
            "chapters": [
              10
            ]
          },
          {
            "id": "w50d3p3",
            "label": "Ps 72",
            "bookId": "ps",
            "chapters": [
              72
            ]
          }
        ]
      },
      {
        "id": "w50d4",
        "dayIndex": 4,
        "date": "2027-12-09",
        "passages": [
          {
            "id": "w50d4p1",
            "label": "Isa 14\u201319",
            "bookId": "isa",
            "chapters": [
              14,
              15,
              16,
              17,
              18,
              19
            ]
          },
          {
            "id": "w50d4p2",
            "label": "Rev 11",
            "bookId": "rev",
            "chapters": [
              11
            ]
          },
          {
            "id": "w50d4p3",
            "label": "Ps 87",
            "bookId": "ps",
            "chapters": [
              87
            ]
          }
        ]
      },
      {
        "id": "w50d5",
        "dayIndex": 5,
        "date": "2027-12-10",
        "passages": [
          {
            "id": "w50d5p1",
            "label": "Isa 20\u201325",
            "bookId": "isa",
            "chapters": [
              20,
              21,
              22,
              23,
              24,
              25
            ]
          },
          {
            "id": "w50d5p2",
            "label": "Rev 12",
            "bookId": "rev",
            "chapters": [
              12
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 51,
    "dateRange": "12/12\u201312/18",
    "liturgicalLabel": "Advent",
    "days": [
      {
        "id": "w51d1",
        "dayIndex": 1,
        "date": "2027-12-13",
        "passages": [
          {
            "id": "w51d1p1",
            "label": "Isa 26\u201329",
            "bookId": "isa",
            "chapters": [
              26,
              27,
              28,
              29
            ]
          },
          {
            "id": "w51d1p2",
            "label": "Rev 13",
            "bookId": "rev",
            "chapters": [
              13
            ]
          },
          {
            "id": "w51d1p3",
            "label": "Ps 62",
            "bookId": "ps",
            "chapters": [
              62
            ]
          }
        ]
      },
      {
        "id": "w51d2",
        "dayIndex": 2,
        "date": "2027-12-14",
        "passages": [
          {
            "id": "w51d2p1",
            "label": "Isa 30\u201333",
            "bookId": "isa",
            "chapters": [
              30,
              31,
              32,
              33
            ]
          },
          {
            "id": "w51d2p2",
            "label": "Rev 14",
            "bookId": "rev",
            "chapters": [
              14
            ]
          },
          {
            "id": "w51d2p3",
            "label": "Ps 33",
            "bookId": "ps",
            "chapters": [
              33
            ]
          }
        ]
      },
      {
        "id": "w51d3",
        "dayIndex": 3,
        "date": "2027-12-15",
        "passages": [
          {
            "id": "w51d3p1",
            "label": "Isa 34\u201337",
            "bookId": "isa",
            "chapters": [
              34,
              35,
              36,
              37
            ]
          },
          {
            "id": "w51d3p2",
            "label": "Rev 15",
            "bookId": "rev",
            "chapters": [
              15
            ]
          },
          {
            "id": "w51d3p3",
            "label": "Ps 17",
            "bookId": "ps",
            "chapters": [
              17
            ]
          }
        ]
      },
      {
        "id": "w51d4",
        "dayIndex": 4,
        "date": "2027-12-16",
        "passages": [
          {
            "id": "w51d4p1",
            "label": "Isa 38\u201340",
            "bookId": "isa",
            "chapters": [
              38,
              39,
              40
            ]
          },
          {
            "id": "w51d4p2",
            "label": "Rev 16",
            "bookId": "rev",
            "chapters": [
              16
            ]
          },
          {
            "id": "w51d4p3",
            "label": "Ps 102",
            "bookId": "ps",
            "chapters": [
              102
            ]
          }
        ]
      },
      {
        "id": "w51d5",
        "dayIndex": 5,
        "date": "2027-12-17",
        "passages": [
          {
            "id": "w51d5p1",
            "label": "Isa 41\u201343",
            "bookId": "isa",
            "chapters": [
              41,
              42,
              43
            ]
          },
          {
            "id": "w51d5p2",
            "label": "Rev 17",
            "bookId": "rev",
            "chapters": [
              17
            ]
          }
        ]
      }
    ]
  },
  {
    "weekNumber": 52,
    "dateRange": "12/19\u201312/25",
    "liturgicalLabel": "Christmas",
    "days": [
      {
        "id": "w52d1",
        "dayIndex": 1,
        "date": "2027-12-20",
        "passages": [
          {
            "id": "w52d1p1",
            "label": "Isa 44\u201347",
            "bookId": "isa",
            "chapters": [
              44,
              45,
              46,
              47
            ]
          },
          {
            "id": "w52d1p2",
            "label": "Rev 18",
            "bookId": "rev",
            "chapters": [
              18
            ]
          },
          {
            "id": "w52d1p3",
            "label": "Ps 115",
            "bookId": "ps",
            "chapters": [
              115
            ]
          }
        ]
      },
      {
        "id": "w52d2",
        "dayIndex": 2,
        "date": "2027-12-21",
        "passages": [
          {
            "id": "w52d2p1",
            "label": "Isa 48\u201351",
            "bookId": "isa",
            "chapters": [
              48,
              49,
              50,
              51
            ]
          },
          {
            "id": "w52d2p2",
            "label": "Rev 19",
            "bookId": "rev",
            "chapters": [
              19
            ]
          },
          {
            "id": "w52d2p3",
            "label": "Ps 103",
            "bookId": "ps",
            "chapters": [
              103
            ]
          }
        ]
      },
      {
        "id": "w52d3",
        "dayIndex": 3,
        "date": "2027-12-22",
        "passages": [
          {
            "id": "w52d3p1",
            "label": "Isa 52\u201357",
            "bookId": "isa",
            "chapters": [
              52,
              53,
              54,
              55,
              56,
              57
            ]
          },
          {
            "id": "w52d3p2",
            "label": "Rev 20",
            "bookId": "rev",
            "chapters": [
              20
            ]
          },
          {
            "id": "w52d3p3",
            "label": "Ps 69",
            "bookId": "ps",
            "chapters": [
              69
            ]
          }
        ]
      },
      {
        "id": "w52d4",
        "dayIndex": 4,
        "date": "2027-12-23",
        "passages": [
          {
            "id": "w52d4p1",
            "label": "Isa 58\u201361",
            "bookId": "isa",
            "chapters": [
              58,
              59,
              60,
              61
            ]
          },
          {
            "id": "w52d4p2",
            "label": "Rev 21",
            "bookId": "rev",
            "chapters": [
              21
            ]
          },
          {
            "id": "w52d4p3",
            "label": "Ps 37",
            "bookId": "ps",
            "chapters": [
              37
            ]
          }
        ]
      },
      {
        "id": "w52d5",
        "dayIndex": 5,
        "date": "2027-12-24",
        "passages": [
          {
            "id": "w52d5p1",
            "label": "Isa 62\u201366",
            "bookId": "isa",
            "chapters": [
              62,
              63,
              64,
              65,
              66
            ]
          },
          {
            "id": "w52d5p2",
            "label": "Rev 22",
            "bookId": "rev",
            "chapters": [
              22
            ]
          },
          {
            "id": "w52d5p3",
            "label": "Ps 98",
            "bookId": "ps",
            "chapters": [
              98
            ]
          }
        ]
      }
    ]
  }
];

export function chapterKey(bookId: string, chapter: number): string {
  return `${bookId}:${chapter}`;
}

export function getPassageKeys(passage: ReadingPassage): string[] {
  return passage.chapters.map((ch) => chapterKey(passage.bookId, ch));
}

export function getDayKeys(day: ReadingDay): string[] {
  return day.passages.flatMap(getPassageKeys);
}

export function getWeekKeys(week: ReadingWeek): string[] {
  return week.days.flatMap(getDayKeys);
}

export function getBookWeeks(bookId: string): number[] {
  const set = new Set<number>();
  for (const w of READING_PLAN) {
    for (const d of w.days) {
      for (const p of d.passages) {
        if (p.bookId === bookId) set.add(w.weekNumber);
      }
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}
