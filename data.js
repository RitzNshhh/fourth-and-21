// 4TH & 21 — Era-Balanced Literal-21 NFL Dataset (v21-era-v1)
// Values strictly 2-11; each single-season category split 12/12/12 across 1999-2009, 2010-2019, 2020-2025.
// 100% verified from nflverse (1999-2025 regular-season player stats & games.csv)
// and Pro-Football-Reference (nflverse draft_picks.csv) cross-checked with Wikipedia.
window.FOURTH_AND_GOAL_DATA = {
  "version": "21-era-v1",
  "target": 21,
  "dealerStand": 17,
  "valueRange": [
    2,
    11
  ],
  "teamColors": {
    "ARI": "#97233F",
    "ATL": "#A71930",
    "BAL": "#4B2E83",
    "BUF": "#00338D",
    "CAR": "#0085CA",
    "CHI": "#C83803",
    "CIN": "#FB4F14",
    "CLE": "#FF3C00",
    "DAL": "#003594",
    "DEN": "#FB4F14",
    "DET": "#0076B6",
    "GB": "#203731",
    "HOU": "#A71930",
    "IND": "#002C5F",
    "JAX": "#006778",
    "KC": "#E31837",
    "LAC": "#0080C6",
    "LAR": "#003594",
    "LV": "#A5ACAF",
    "MIA": "#008E97",
    "MIN": "#4F2683",
    "NE": "#002244",
    "NO": "#D3BC8D",
    "NYG": "#0B2265",
    "NYJ": "#125740",
    "PHI": "#004C54",
    "PIT": "#FFB612",
    "SEA": "#69BE28",
    "SF": "#AA0000",
    "TB": "#D50A0A",
    "TEN": "#4B92DB",
    "WAS": "#773141"
  },
  "categories": [
    {
      "id": "rush_td",
      "name": "Single-Season Rushing TDs",
      "shortName": "Rush TDs",
      "unit": "TDs",
      "target": 21,
      "players": [
        {
          "name": "Corey Dillon",
          "pos": "RB",
          "team": "CIN",
          "year": 1999,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "1,200 rush yds on 263 carries (5 rush TDs)"
        },
        {
          "name": "Shaun Alexander",
          "pos": "RB",
          "team": "SEA",
          "year": 2007,
          "val": 4,
          "tier": "low",
          "era": "1999–2009",
          "note": "716 rush yds on 207 carries (4 rush TDs)"
        },
        {
          "name": "Emmitt Smith",
          "pos": "RB",
          "team": "DAL",
          "year": 1999,
          "val": 11,
          "tier": "high",
          "era": "1999–2009",
          "note": "1,397 rush yds on 329 carries (11 rush TDs)"
        },
        {
          "name": "Marshall Faulk",
          "pos": "RB",
          "team": "LAR",
          "year": 2004,
          "val": 3,
          "tier": "low",
          "era": "1999–2009",
          "note": "774 rush yds on 195 carries (3 rush TDs) · St. Louis Rams"
        },
        {
          "name": "Ahman Green",
          "pos": "RB",
          "team": "GB",
          "year": 2006,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "1,059 rush yds on 266 carries (5 rush TDs)"
        },
        {
          "name": "Curtis Martin",
          "pos": "RB",
          "team": "NYJ",
          "year": 2005,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "735 rush yds on 220 carries (5 rush TDs)"
        },
        {
          "name": "LaDainian Tomlinson",
          "pos": "RB",
          "team": "LAC",
          "year": 2001,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "1,236 rush yds on 339 carries (10 rush TDs) · San Diego Chargers"
        },
        {
          "name": "Adrian Peterson",
          "pos": "RB",
          "team": "MIN",
          "year": 2008,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "1,757 rush yds on 364 carries (10 rush TDs)"
        },
        {
          "name": "Edgerrin James",
          "pos": "RB",
          "team": "IND",
          "year": 2001,
          "val": 3,
          "tier": "low",
          "era": "1999–2009",
          "note": "662 rush yds on 151 carries (3 rush TDs)"
        },
        {
          "name": "Ricky Williams",
          "pos": "RB",
          "team": "MIA",
          "year": 2008,
          "val": 4,
          "tier": "low",
          "era": "1999–2009",
          "note": "659 rush yds on 161 carries (4 rush TDs)"
        },
        {
          "name": "Deuce McAllister",
          "pos": "RB",
          "team": "NO",
          "year": 2004,
          "val": 9,
          "tier": "mid",
          "era": "1999–2009",
          "note": "1,074 rush yds on 269 carries (9 rush TDs)"
        },
        {
          "name": "Jerome Bettis",
          "pos": "RB",
          "team": "PIT",
          "year": 2001,
          "val": 4,
          "tier": "low",
          "era": "1999–2009",
          "note": "1,072 rush yds on 225 carries (4 rush TDs)"
        },
        {
          "name": "Michael Turner",
          "pos": "RB",
          "team": "ATL",
          "year": 2012,
          "val": 10,
          "tier": "high",
          "era": "2010–2019",
          "note": "800 rush yds on 222 carries (10 rush TDs)"
        },
        {
          "name": "LeSean McCoy",
          "pos": "RB",
          "team": "BUF",
          "year": 2017,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "1,138 rush yds on 287 carries (6 rush TDs)"
        },
        {
          "name": "Jonathan Stewart",
          "pos": "RB",
          "team": "CAR",
          "year": 2014,
          "val": 3,
          "tier": "low",
          "era": "2010–2019",
          "note": "809 rush yds on 175 carries (3 rush TDs)"
        },
        {
          "name": "Matt Forte",
          "pos": "RB",
          "team": "CHI",
          "year": 2015,
          "val": 4,
          "tier": "low",
          "era": "2010–2019",
          "note": "898 rush yds on 218 carries (4 rush TDs)"
        },
        {
          "name": "Frank Gore",
          "pos": "RB",
          "team": "SF",
          "year": 2014,
          "val": 4,
          "tier": "low",
          "era": "2010–2019",
          "note": "1,106 rush yds on 255 carries (4 rush TDs)"
        },
        {
          "name": "Ezekiel Elliott",
          "pos": "RB",
          "team": "DAL",
          "year": 2018,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "1,434 rush yds on 304 carries (6 rush TDs)"
        },
        {
          "name": "Arian Foster",
          "pos": "RB",
          "team": "HOU",
          "year": 2014,
          "val": 8,
          "tier": "mid",
          "era": "2010–2019",
          "note": "1,246 rush yds on 260 carries (8 rush TDs)"
        },
        {
          "name": "Jamaal Charles",
          "pos": "RB",
          "team": "KC",
          "year": 2015,
          "val": 4,
          "tier": "low",
          "era": "2010–2019",
          "note": "364 rush yds on 71 carries (4 rush TDs)"
        },
        {
          "name": "Darren McFadden",
          "pos": "RB",
          "team": "LV",
          "year": 2013,
          "val": 5,
          "tier": "low",
          "era": "2010–2019",
          "note": "379 rush yds on 114 carries (5 rush TDs) · Oakland Raiders"
        },
        {
          "name": "LeGarrette Blount",
          "pos": "RB",
          "team": "NE",
          "year": 2014,
          "val": 5,
          "tier": "low",
          "era": "2010–2019",
          "note": "547 rush yds on 125 carries (5 rush TDs)"
        },
        {
          "name": "Knowshon Moreno",
          "pos": "RB",
          "team": "DEN",
          "year": 2013,
          "val": 10,
          "tier": "high",
          "era": "2010–2019",
          "note": "1,038 rush yds on 241 carries (10 rush TDs)"
        },
        {
          "name": "Alfred Morris",
          "pos": "RB",
          "team": "WAS",
          "year": 2014,
          "val": 8,
          "tier": "mid",
          "era": "2010–2019",
          "note": "1,074 rush yds on 265 carries (8 rush TDs)"
        },
        {
          "name": "Kyler Murray",
          "pos": "QB",
          "team": "ARI",
          "year": 2020,
          "val": 11,
          "tier": "high",
          "era": "2020–2025",
          "note": "819 rush yds on 133 carries (11 rush TDs)"
        },
        {
          "name": "Nick Chubb",
          "pos": "RB",
          "team": "CLE",
          "year": 2021,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "1,259 rush yds on 228 carries (8 rush TDs)"
        },
        {
          "name": "Adrian Peterson",
          "pos": "RB",
          "team": "DET",
          "year": 2020,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "604 rush yds on 156 carries (7 rush TDs)"
        },
        {
          "name": "Travis Etienne",
          "pos": "RB",
          "team": "JAX",
          "year": 2025,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "1,107 rush yds on 260 carries (7 rush TDs)"
        },
        {
          "name": "Saquon Barkley",
          "pos": "RB",
          "team": "NYG",
          "year": 2022,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "1,312 rush yds on 295 carries (10 rush TDs)"
        },
        {
          "name": "Miles Sanders",
          "pos": "RB",
          "team": "PHI",
          "year": 2022,
          "val": 11,
          "tier": "high",
          "era": "2020–2025",
          "note": "1,269 rush yds on 259 carries (11 rush TDs)"
        },
        {
          "name": "Leonard Fournette",
          "pos": "RB",
          "team": "TB",
          "year": 2021,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "812 rush yds on 180 carries (8 rush TDs)"
        },
        {
          "name": "Derrick Henry",
          "pos": "RB",
          "team": "TEN",
          "year": 2021,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "937 rush yds on 219 carries (10 rush TDs)"
        },
        {
          "name": "Najee Harris",
          "pos": "RB",
          "team": "PIT",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "1,035 rush yds on 255 carries (8 rush TDs)"
        },
        {
          "name": "Kenneth Walker III",
          "pos": "RB",
          "team": "SEA",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "905 rush yds on 219 carries (8 rush TDs)"
        },
        {
          "name": "Melvin Gordon",
          "pos": "RB",
          "team": "DEN",
          "year": 2021,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "918 rush yds on 203 carries (8 rush TDs)"
        },
        {
          "name": "Lamar Jackson",
          "pos": "QB",
          "team": "BAL",
          "year": 2020,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "1,005 rush yds on 159 carries (7 rush TDs)"
        }
      ]
    },
    {
      "id": "rec_td",
      "name": "Single-Season Receiving TDs",
      "shortName": "Rec TDs",
      "unit": "TDs",
      "target": 21,
      "players": [
        {
          "name": "Randy Moss",
          "pos": "WR",
          "team": "MIN",
          "year": 1999,
          "val": 11,
          "tier": "high",
          "era": "1999–2009",
          "note": "80 catches for 1,413 yds (11 rec TDs)"
        },
        {
          "name": "Marvin Harrison",
          "pos": "WR",
          "team": "IND",
          "year": 2003,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "94 catches for 1,272 yds (10 rec TDs)"
        },
        {
          "name": "Tony Gonzalez",
          "pos": "TE",
          "team": "KC",
          "year": 2003,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "71 catches for 915 yds (10 rec TDs)"
        },
        {
          "name": "Anquan Boldin",
          "pos": "WR",
          "team": "ARI",
          "year": 2006,
          "val": 4,
          "tier": "low",
          "era": "1999–2009",
          "note": "83 catches for 1,203 yds (4 rec TDs)"
        },
        {
          "name": "Donald Driver",
          "pos": "WR",
          "team": "GB",
          "year": 2002,
          "val": 9,
          "tier": "mid",
          "era": "1999–2009",
          "note": "70 catches for 1,064 yds (9 rec TDs)"
        },
        {
          "name": "Terrell Owens",
          "pos": "WR",
          "team": "BUF",
          "year": 2009,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "55 catches for 829 yds (5 rec TDs)"
        },
        {
          "name": "Randy Moss",
          "pos": "WR",
          "team": "LV",
          "year": 2005,
          "val": 8,
          "tier": "mid",
          "era": "1999–2009",
          "note": "60 catches for 1,005 yds (8 rec TDs) · Oakland Raiders"
        },
        {
          "name": "Rod Smith",
          "pos": "WR",
          "team": "DEN",
          "year": 2004,
          "val": 7,
          "tier": "mid",
          "era": "1999–2009",
          "note": "79 catches for 1,144 yds (7 rec TDs)"
        },
        {
          "name": "Derrick Mason",
          "pos": "WR",
          "team": "TEN",
          "year": 2003,
          "val": 8,
          "tier": "mid",
          "era": "1999–2009",
          "note": "95 catches for 1,303 yds (8 rec TDs)"
        },
        {
          "name": "Santana Moss",
          "pos": "WR",
          "team": "NYJ",
          "year": 2003,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "74 catches for 1,105 yds (10 rec TDs)"
        },
        {
          "name": "Terrell Owens",
          "pos": "WR",
          "team": "SF",
          "year": 1999,
          "val": 4,
          "tier": "low",
          "era": "1999–2009",
          "note": "60 catches for 754 yds (4 rec TDs)"
        },
        {
          "name": "Santana Moss",
          "pos": "WR",
          "team": "WAS",
          "year": 2008,
          "val": 6,
          "tier": "low",
          "era": "1999–2009",
          "note": "79 catches for 1,044 yds (6 rec TDs)"
        },
        {
          "name": "Julio Jones",
          "pos": "WR",
          "team": "ATL",
          "year": 2012,
          "val": 10,
          "tier": "high",
          "era": "2010–2019",
          "note": "79 catches for 1,198 yds (10 rec TDs)"
        },
        {
          "name": "Calvin Johnson",
          "pos": "WR",
          "team": "DET",
          "year": 2015,
          "val": 9,
          "tier": "mid",
          "era": "2010–2019",
          "note": "88 catches for 1,214 yds (9 rec TDs)"
        },
        {
          "name": "Dez Bryant",
          "pos": "WR",
          "team": "DAL",
          "year": 2011,
          "val": 9,
          "tier": "mid",
          "era": "2010–2019",
          "note": "63 catches for 928 yds (9 rec TDs)"
        },
        {
          "name": "Rob Gronkowski",
          "pos": "TE",
          "team": "NE",
          "year": 2010,
          "val": 10,
          "tier": "high",
          "era": "2010–2019",
          "note": "42 catches for 546 yds (10 rec TDs)"
        },
        {
          "name": "Jimmy Graham",
          "pos": "TE",
          "team": "SEA",
          "year": 2017,
          "val": 10,
          "tier": "high",
          "era": "2010–2019",
          "note": "57 catches for 520 yds (10 rec TDs)"
        },
        {
          "name": "Steve Smith",
          "pos": "WR",
          "team": "BAL",
          "year": 2014,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "79 catches for 1,065 yds (6 rec TDs)"
        },
        {
          "name": "Brandon Marshall",
          "pos": "WR",
          "team": "MIA",
          "year": 2011,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "81 catches for 1,214 yds (6 rec TDs)"
        },
        {
          "name": "Brandon Marshall",
          "pos": "WR",
          "team": "CHI",
          "year": 2014,
          "val": 8,
          "tier": "mid",
          "era": "2010–2019",
          "note": "61 catches for 721 yds (8 rec TDs)"
        },
        {
          "name": "DeAndre Hopkins",
          "pos": "WR",
          "team": "HOU",
          "year": 2016,
          "val": 4,
          "tier": "low",
          "era": "2010–2019",
          "note": "78 catches for 954 yds (4 rec TDs)"
        },
        {
          "name": "Marcedes Lewis",
          "pos": "TE",
          "team": "JAX",
          "year": 2012,
          "val": 4,
          "tier": "low",
          "era": "2010–2019",
          "note": "52 catches for 540 yds (4 rec TDs)"
        },
        {
          "name": "Marques Colston",
          "pos": "WR",
          "team": "NO",
          "year": 2014,
          "val": 5,
          "tier": "low",
          "era": "2010–2019",
          "note": "59 catches for 902 yds (5 rec TDs)"
        },
        {
          "name": "Odell Beckham Jr.",
          "pos": "WR",
          "team": "NYG",
          "year": 2018,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "77 catches for 1,052 yds (6 rec TDs)"
        },
        {
          "name": "Ja'Marr Chase",
          "pos": "WR",
          "team": "CIN",
          "year": 2023,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "100 catches for 1,216 yds (7 rec TDs)"
        },
        {
          "name": "Amari Cooper",
          "pos": "WR",
          "team": "CLE",
          "year": 2022,
          "val": 9,
          "tier": "mid",
          "era": "2020–2025",
          "note": "78 catches for 1,160 yds (9 rec TDs)"
        },
        {
          "name": "Stefon Diggs",
          "pos": "WR",
          "team": "BUF",
          "year": 2021,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "103 catches for 1,225 yds (10 rec TDs)"
        },
        {
          "name": "DJ Moore",
          "pos": "WR",
          "team": "CAR",
          "year": 2022,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "63 catches for 888 yds (7 rec TDs)"
        },
        {
          "name": "Keenan Allen",
          "pos": "WR",
          "team": "LAC",
          "year": 2021,
          "val": 6,
          "tier": "low",
          "era": "2020–2025",
          "note": "106 catches for 1,138 yds (6 rec TDs)"
        },
        {
          "name": "Cooper Kupp",
          "pos": "WR",
          "team": "LAR",
          "year": 2023,
          "val": 5,
          "tier": "low",
          "era": "2020–2025",
          "note": "59 catches for 737 yds (5 rec TDs)"
        },
        {
          "name": "A.J. Brown",
          "pos": "WR",
          "team": "PHI",
          "year": 2023,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "106 catches for 1,456 yds (7 rec TDs)"
        },
        {
          "name": "JuJu Smith-Schuster",
          "pos": "WR",
          "team": "PIT",
          "year": 2020,
          "val": 9,
          "tier": "mid",
          "era": "2020–2025",
          "note": "97 catches for 831 yds (9 rec TDs)"
        },
        {
          "name": "Mike Evans",
          "pos": "WR",
          "team": "TB",
          "year": 2022,
          "val": 6,
          "tier": "low",
          "era": "2020–2025",
          "note": "77 catches for 1,124 yds (6 rec TDs)"
        },
        {
          "name": "A.J. Brown",
          "pos": "WR",
          "team": "TEN",
          "year": 2021,
          "val": 5,
          "tier": "low",
          "era": "2020–2025",
          "note": "63 catches for 869 yds (5 rec TDs)"
        },
        {
          "name": "Terry McLaurin",
          "pos": "WR",
          "team": "WAS",
          "year": 2021,
          "val": 5,
          "tier": "low",
          "era": "2020–2025",
          "note": "77 catches for 1,053 yds (5 rec TDs)"
        },
        {
          "name": "Justin Jefferson",
          "pos": "WR",
          "team": "MIN",
          "year": 2023,
          "val": 5,
          "tier": "low",
          "era": "2020–2025",
          "note": "68 catches for 1,074 yds (5 rec TDs)"
        }
      ]
    },
    {
      "id": "sacks",
      "name": "Single-Season Sacks",
      "shortName": "Sacks",
      "unit": "sacks",
      "target": 21,
      "players": [
        {
          "name": "Michael Strahan",
          "pos": "DE",
          "team": "NYG",
          "year": 2007,
          "val": 9,
          "tier": "mid",
          "era": "1999–2009",
          "note": "9 sacks · 17 QB hits"
        },
        {
          "name": "Julius Peppers",
          "pos": "DE",
          "team": "CAR",
          "year": 2003,
          "val": 7,
          "tier": "mid",
          "era": "1999–2009",
          "note": "7 sacks"
        },
        {
          "name": "Terrell Suggs",
          "pos": "OLB",
          "team": "BAL",
          "year": 2007,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "5 sacks · 14 QB hits"
        },
        {
          "name": "Richard Seymour",
          "pos": "DT",
          "team": "NE",
          "year": 2004,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "5 sacks"
        },
        {
          "name": "Clay Matthews",
          "pos": "OLB",
          "team": "GB",
          "year": 2009,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "10 sacks · 21 QB hits"
        },
        {
          "name": "Robert Porcher",
          "pos": "DE",
          "team": "DET",
          "year": 2003,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "5 sacks"
        },
        {
          "name": "Kamerion Wimbley",
          "pos": "OLB",
          "team": "CLE",
          "year": 2009,
          "val": 6,
          "tier": "low",
          "era": "1999–2009",
          "note": "6 sacks · 14 QB hits"
        },
        {
          "name": "Dwight Freeney",
          "pos": "DE",
          "team": "IND",
          "year": 2003,
          "val": 11,
          "tier": "high",
          "era": "1999–2009",
          "note": "11 sacks"
        },
        {
          "name": "Jason Taylor",
          "pos": "OLB",
          "team": "MIA",
          "year": 2007,
          "val": 11,
          "tier": "high",
          "era": "1999–2009",
          "note": "11 sacks · 15 QB hits"
        },
        {
          "name": "Warren Sapp",
          "pos": "DT",
          "team": "LV",
          "year": 2006,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "10 sacks · 16 QB hits · Oakland Raiders"
        },
        {
          "name": "Tony Brackens",
          "pos": "DE",
          "team": "JAX",
          "year": 2001,
          "val": 11,
          "tier": "high",
          "era": "1999–2009",
          "note": "11 sacks · 11 TFL · 6 QB hits"
        },
        {
          "name": "John Abraham",
          "pos": "OLB",
          "team": "ATL",
          "year": 2009,
          "val": 6,
          "tier": "low",
          "era": "1999–2009",
          "note": "6 sacks · 14 QB hits"
        },
        {
          "name": "DeMarcus Ware",
          "pos": "OLB",
          "team": "DAL",
          "year": 2013,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "6 sacks · 9 TFL · 12 QB hits"
        },
        {
          "name": "Carlos Dunlap",
          "pos": "DE",
          "team": "CIN",
          "year": 2012,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "6 sacks · 8 TFL · 12 QB hits"
        },
        {
          "name": "Chris Clemons",
          "pos": "DE",
          "team": "SEA",
          "year": 2010,
          "val": 11,
          "tier": "high",
          "era": "2010–2019",
          "note": "11 sacks · 21 QB hits"
        },
        {
          "name": "Gerald McCoy",
          "pos": "DT",
          "team": "TB",
          "year": 2016,
          "val": 7,
          "tier": "mid",
          "era": "2010–2019",
          "note": "7 sacks · 4 TFL · 14 QB hits"
        },
        {
          "name": "Ryan Kerrigan",
          "pos": "DE",
          "team": "WAS",
          "year": 2016,
          "val": 11,
          "tier": "high",
          "era": "2010–2019",
          "note": "11 sacks · 13 TFL · 20 QB hits"
        },
        {
          "name": "Jurrell Casey",
          "pos": "DE",
          "team": "TEN",
          "year": 2016,
          "val": 5,
          "tier": "low",
          "era": "2010–2019",
          "note": "5 sacks · 8 TFL · 18 QB hits"
        },
        {
          "name": "Julius Peppers",
          "pos": "DE",
          "team": "CHI",
          "year": 2010,
          "val": 8,
          "tier": "mid",
          "era": "2010–2019",
          "note": "8 sacks · 18 QB hits"
        },
        {
          "name": "Trent Cole",
          "pos": "OLB",
          "team": "PHI",
          "year": 2012,
          "val": 3,
          "tier": "low",
          "era": "2010–2019",
          "note": "3 sacks · 5 TFL · 9 QB hits"
        },
        {
          "name": "Cameron Jordan",
          "pos": "LB",
          "team": "NO",
          "year": 2015,
          "val": 10,
          "tier": "high",
          "era": "2010–2019",
          "note": "10 sacks · 15 TFL · 20 QB hits"
        },
        {
          "name": "Von Miller",
          "pos": "OLB",
          "team": "DEN",
          "year": 2013,
          "val": 5,
          "tier": "low",
          "era": "2010–2019",
          "note": "5 sacks · 9 TFL · 10 QB hits"
        },
        {
          "name": "Justin Houston",
          "pos": "OLB",
          "team": "KC",
          "year": 2018,
          "val": 9,
          "tier": "mid",
          "era": "2010–2019",
          "note": "9 sacks · 7 TFL · 12 QB hits"
        },
        {
          "name": "Cameron Wake",
          "pos": "LB",
          "team": "MIA",
          "year": 2015,
          "val": 7,
          "tier": "mid",
          "era": "2010–2019",
          "note": "7 sacks · 3 TFL · 7 QB hits"
        },
        {
          "name": "Markus Golden",
          "pos": "LB",
          "team": "ARI",
          "year": 2021,
          "val": 11,
          "tier": "high",
          "era": "2020–2025",
          "note": "11 sacks · 9 TFL · 19 QB hits"
        },
        {
          "name": "Von Miller",
          "pos": "OLB",
          "team": "BUF",
          "year": 2022,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "8 sacks · 10 TFL · 12 QB hits"
        },
        {
          "name": "J.J. Watt",
          "pos": "DE",
          "team": "HOU",
          "year": 2020,
          "val": 5,
          "tier": "low",
          "era": "2020–2025",
          "note": "5 sacks · 11 TFL · 17 QB hits"
        },
        {
          "name": "Khalil Mack",
          "pos": "OLB",
          "team": "LAC",
          "year": 2024,
          "val": 6,
          "tier": "low",
          "era": "2020–2025",
          "note": "6 sacks · 6 TFL · 15 QB hits"
        },
        {
          "name": "Aaron Donald",
          "pos": "DE",
          "team": "LAR",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "8 sacks · 15 TFL · 23 QB hits"
        },
        {
          "name": "Danielle Hunter",
          "pos": "DE",
          "team": "MIN",
          "year": 2021,
          "val": 6,
          "tier": "low",
          "era": "2020–2025",
          "note": "6 sacks · 6 TFL · 11 QB hits"
        },
        {
          "name": "T.J. Watt",
          "pos": "OLB",
          "team": "PIT",
          "year": 2025,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "7 sacks · 10 TFL · 19 QB hits"
        },
        {
          "name": "Nick Bosa",
          "pos": "DE",
          "team": "SF",
          "year": 2024,
          "val": 9,
          "tier": "mid",
          "era": "2020–2025",
          "note": "9 sacks · 15 TFL · 24 QB hits"
        },
        {
          "name": "Quinnen Williams",
          "pos": "DT",
          "team": "NYJ",
          "year": 2020,
          "val": 7,
          "tier": "mid",
          "era": "2020–2025",
          "note": "7 sacks · 10 TFL · 14 QB hits"
        },
        {
          "name": "Ndamukong Suh",
          "pos": "NT",
          "team": "TB",
          "year": 2020,
          "val": 6,
          "tier": "low",
          "era": "2020–2025",
          "note": "6 sacks · 9 TFL · 19 QB hits"
        },
        {
          "name": "Trey Hendrickson",
          "pos": "LB",
          "team": "CIN",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "era": "2020–2025",
          "note": "4 sacks · 3 TFL · 8 QB hits"
        },
        {
          "name": "Cameron Jordan",
          "pos": "LB",
          "team": "NO",
          "year": 2024,
          "val": 4,
          "tier": "low",
          "era": "2020–2025",
          "note": "4 sacks · 7 TFL · 8 QB hits"
        }
      ]
    },
    {
      "id": "team_wins",
      "name": "Team Regular-Season Wins",
      "shortName": "Team Wins",
      "unit": "wins",
      "target": 21,
      "players": [
        {
          "name": "New England Patriots",
          "pos": "TEAM",
          "team": "NE",
          "year": 2000,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "5-11 regular-season record"
        },
        {
          "name": "Pittsburgh Steelers",
          "pos": "TEAM",
          "team": "PIT",
          "year": 2003,
          "val": 6,
          "tier": "low",
          "era": "1999–2009",
          "note": "6-10 regular-season record"
        },
        {
          "name": "New York Giants",
          "pos": "TEAM",
          "team": "NYG",
          "year": 2004,
          "val": 6,
          "tier": "low",
          "era": "1999–2009",
          "note": "6-10 regular-season record"
        },
        {
          "name": "Indianapolis Colts",
          "pos": "TEAM",
          "team": "IND",
          "year": 2001,
          "val": 6,
          "tier": "low",
          "era": "1999–2009",
          "note": "6-10 regular-season record"
        },
        {
          "name": "New Orleans Saints",
          "pos": "TEAM",
          "team": "NO",
          "year": 2005,
          "val": 3,
          "tier": "low",
          "era": "1999–2009",
          "note": "3-13 regular-season record"
        },
        {
          "name": "Tampa Bay Buccaneers",
          "pos": "TEAM",
          "team": "TB",
          "year": 2004,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "5-11 regular-season record"
        },
        {
          "name": "Baltimore Ravens",
          "pos": "TEAM",
          "team": "BAL",
          "year": 2005,
          "val": 6,
          "tier": "low",
          "era": "1999–2009",
          "note": "6-10 regular-season record"
        },
        {
          "name": "Carolina Panthers",
          "pos": "TEAM",
          "team": "CAR",
          "year": 2007,
          "val": 7,
          "tier": "mid",
          "era": "1999–2009",
          "note": "7-9 regular-season record"
        },
        {
          "name": "Jacksonville Jaguars",
          "pos": "TEAM",
          "team": "JAX",
          "year": 2008,
          "val": 5,
          "tier": "low",
          "era": "1999–2009",
          "note": "5-11 regular-season record"
        },
        {
          "name": "Cleveland Browns",
          "pos": "TEAM",
          "team": "CLE",
          "year": 2007,
          "val": 10,
          "tier": "high",
          "era": "1999–2009",
          "note": "10-6 regular-season record"
        },
        {
          "name": "Detroit Lions",
          "pos": "TEAM",
          "team": "DET",
          "year": 2002,
          "val": 3,
          "tier": "low",
          "era": "1999–2009",
          "note": "3-13 regular-season record"
        },
        {
          "name": "Houston Texans",
          "pos": "TEAM",
          "team": "HOU",
          "year": 2005,
          "val": 2,
          "tier": "low",
          "era": "1999–2009",
          "note": "2-14 regular-season record"
        },
        {
          "name": "Green Bay Packers",
          "pos": "TEAM",
          "team": "GB",
          "year": 2018,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "6-9-1 regular-season record"
        },
        {
          "name": "Seattle Seahawks",
          "pos": "TEAM",
          "team": "SEA",
          "year": 2016,
          "val": 10,
          "tier": "high",
          "era": "2010–2019",
          "note": "10-5-1 regular-season record"
        },
        {
          "name": "Denver Broncos",
          "pos": "TEAM",
          "team": "DEN",
          "year": 2016,
          "val": 9,
          "tier": "mid",
          "era": "2010–2019",
          "note": "9-7 regular-season record"
        },
        {
          "name": "Philadelphia Eagles",
          "pos": "TEAM",
          "team": "PHI",
          "year": 2012,
          "val": 4,
          "tier": "low",
          "era": "2010–2019",
          "note": "4-12 regular-season record"
        },
        {
          "name": "Kansas City Chiefs",
          "pos": "TEAM",
          "team": "KC",
          "year": 2014,
          "val": 9,
          "tier": "mid",
          "era": "2010–2019",
          "note": "9-7 regular-season record"
        },
        {
          "name": "Atlanta Falcons",
          "pos": "TEAM",
          "team": "ATL",
          "year": 2013,
          "val": 4,
          "tier": "low",
          "era": "2010–2019",
          "note": "4-12 regular-season record"
        },
        {
          "name": "San Francisco 49ers",
          "pos": "TEAM",
          "team": "SF",
          "year": 2016,
          "val": 2,
          "tier": "low",
          "era": "2010–2019",
          "note": "2-14 regular-season record"
        },
        {
          "name": "Chicago Bears",
          "pos": "TEAM",
          "team": "CHI",
          "year": 2015,
          "val": 6,
          "tier": "low",
          "era": "2010–2019",
          "note": "6-10 regular-season record"
        },
        {
          "name": "Dallas Cowboys",
          "pos": "TEAM",
          "team": "DAL",
          "year": 2017,
          "val": 9,
          "tier": "mid",
          "era": "2010–2019",
          "note": "9-7 regular-season record"
        },
        {
          "name": "Minnesota Vikings",
          "pos": "TEAM",
          "team": "MIN",
          "year": 2016,
          "val": 8,
          "tier": "mid",
          "era": "2010–2019",
          "note": "8-8 regular-season record"
        },
        {
          "name": "Washington Commanders",
          "pos": "TEAM",
          "team": "WAS",
          "year": 2015,
          "val": 9,
          "tier": "mid",
          "era": "2010–2019",
          "note": "9-7 regular-season record"
        },
        {
          "name": "New York Jets",
          "pos": "TEAM",
          "team": "NYJ",
          "year": 2010,
          "val": 11,
          "tier": "high",
          "era": "2010–2019",
          "note": "11-5 regular-season record"
        },
        {
          "name": "Los Angeles Rams",
          "pos": "TEAM",
          "team": "LAR",
          "year": 2023,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "10-7 regular-season record"
        },
        {
          "name": "Cincinnati Bengals",
          "pos": "TEAM",
          "team": "CIN",
          "year": 2023,
          "val": 9,
          "tier": "mid",
          "era": "2020–2025",
          "note": "9-8 regular-season record"
        },
        {
          "name": "Buffalo Bills",
          "pos": "TEAM",
          "team": "BUF",
          "year": 2021,
          "val": 11,
          "tier": "high",
          "era": "2020–2025",
          "note": "11-6 regular-season record"
        },
        {
          "name": "Arizona Cardinals",
          "pos": "TEAM",
          "team": "ARI",
          "year": 2020,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "8-8 regular-season record"
        },
        {
          "name": "Tennessee Titans",
          "pos": "TEAM",
          "team": "TEN",
          "year": 2024,
          "val": 3,
          "tier": "low",
          "era": "2020–2025",
          "note": "3-14 regular-season record"
        },
        {
          "name": "Las Vegas Raiders",
          "pos": "TEAM",
          "team": "LV",
          "year": 2020,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "8-8 regular-season record"
        },
        {
          "name": "Los Angeles Chargers",
          "pos": "TEAM",
          "team": "LAC",
          "year": 2021,
          "val": 9,
          "tier": "mid",
          "era": "2020–2025",
          "note": "9-8 regular-season record"
        },
        {
          "name": "Miami Dolphins",
          "pos": "TEAM",
          "team": "MIA",
          "year": 2020,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "10-6 regular-season record"
        },
        {
          "name": "New England Patriots",
          "pos": "TEAM",
          "team": "NE",
          "year": 2021,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "10-7 regular-season record"
        },
        {
          "name": "Baltimore Ravens",
          "pos": "TEAM",
          "team": "BAL",
          "year": 2022,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "10-7 regular-season record"
        },
        {
          "name": "Cleveland Browns",
          "pos": "TEAM",
          "team": "CLE",
          "year": 2021,
          "val": 8,
          "tier": "mid",
          "era": "2020–2025",
          "note": "8-9 regular-season record"
        },
        {
          "name": "Houston Texans",
          "pos": "TEAM",
          "team": "HOU",
          "year": 2023,
          "val": 10,
          "tier": "high",
          "era": "2020–2025",
          "note": "10-7 regular-season record"
        }
      ]
    },
    {
      "id": "pro_bowls",
      "name": "Career Pro Bowls",
      "shortName": "Pro Bowls",
      "unit": "Pro Bowls",
      "target": 21,
      "players": [
        {
          "name": "Larry Fitzgerald",
          "pos": "WR",
          "team": "ARI",
          "year": "2004–2020",
          "era": "2004–2020",
          "val": 11,
          "tier": "high",
          "note": "11× Pro Bowl · 17 seasons all with Arizona Cardinals"
        },
        {
          "name": "Bruce Smith",
          "pos": "DE",
          "team": "BUF",
          "year": "1985–2003",
          "era": "1985–2003",
          "val": 11,
          "tier": "high",
          "note": "11× Pro Bowl · NFL all-time sack leader (200.0)"
        },
        {
          "name": "Derrick Brooks",
          "pos": "LB",
          "team": "TB",
          "year": "1995–2008",
          "era": "1995–2008",
          "val": 11,
          "tier": "high",
          "note": "11× Pro Bowl · 2002 DPOY & Super Bowl XXXVII champ"
        },
        {
          "name": "Willie Roaf",
          "pos": "OT",
          "team": "NO",
          "year": "1993–2005",
          "era": "1993–2005",
          "val": 11,
          "note": "11× Pro Bowl · Hall of Fame left tackle (Saints & Chiefs)",
          "tier": "high"
        },
        {
          "name": "Aaron Donald",
          "pos": "DT",
          "team": "LAR",
          "year": "2014–2023",
          "era": "2014–2023",
          "val": 10,
          "tier": "high",
          "note": "10× Pro Bowl · 3× NFL Defensive Player of the Year"
        },
        {
          "name": "Barry Sanders",
          "pos": "RB",
          "team": "DET",
          "year": "1989–1998",
          "era": "1989–1998",
          "val": 10,
          "tier": "high",
          "note": "10× Pro Bowl · Made Pro Bowl in all 10 NFL seasons"
        },
        {
          "name": "Joe Thomas",
          "pos": "OT",
          "team": "CLE",
          "year": "2007–2017",
          "era": "2007–2017",
          "val": 10,
          "tier": "high",
          "note": "10× Pro Bowl · 10,363 consecutive snaps played"
        },
        {
          "name": "Ronnie Lott",
          "pos": "S",
          "team": "SF",
          "year": "1981–1994",
          "era": "1981–1994",
          "val": 10,
          "note": "10× Pro Bowl · Hall of Fame safety & 4× Super Bowl champion",
          "tier": "high"
        },
        {
          "name": "Ed Reed",
          "pos": "S",
          "team": "BAL",
          "year": "2002–2013",
          "era": "2002–2013",
          "val": 9,
          "tier": "mid",
          "note": "9× Pro Bowl · 2004 DPOY & 64 career interceptions"
        },
        {
          "name": "Brian Dawkins",
          "pos": "S",
          "team": "PHI",
          "year": "1996–2011",
          "era": "1996–2011",
          "val": 9,
          "tier": "mid",
          "note": "9× Pro Bowl · Hall of Fame Eagles safety ('Weapon X')"
        },
        {
          "name": "Dan Marino",
          "pos": "QB",
          "team": "MIA",
          "year": "1983–1999",
          "era": "1983–1999",
          "val": 9,
          "tier": "mid",
          "note": "9× Pro Bowl · 1984 NFL MVP & 420 career pass TDs"
        },
        {
          "name": "Walter Jones",
          "pos": "OT",
          "team": "SEA",
          "year": "1997–2008",
          "era": "1997–2008",
          "val": 9,
          "tier": "mid",
          "note": "9× Pro Bowl · Hall of Fame Seahawks left tackle"
        },
        {
          "name": "Tim Brown",
          "pos": "WR",
          "team": "LV",
          "year": "1988–2004",
          "era": "1988–2004",
          "val": 9,
          "tier": "mid",
          "note": "9× Pro Bowl · Hall of Fame Raiders WR (Los Angeles/Oakland)"
        },
        {
          "name": "DeMarcus Ware",
          "pos": "OLB",
          "team": "DAL",
          "year": "2005–2016",
          "era": "2005–2016",
          "val": 9,
          "tier": "mid",
          "note": "9× Pro Bowl · 138.5 career sacks & Super Bowl 50 champ"
        },
        {
          "name": "Derrick Thomas",
          "pos": "LB",
          "team": "KC",
          "year": "1989–1999",
          "era": "1989–1999",
          "val": 9,
          "note": "9× Pro Bowl · NFL-record 7 sacks in one game (1990)",
          "tier": "mid"
        },
        {
          "name": "Brian Urlacher",
          "pos": "LB",
          "team": "CHI",
          "year": "2000–2012",
          "era": "2000–2012",
          "val": 8,
          "tier": "mid",
          "note": "8× Pro Bowl · 2005 DPOY & Bears Hall of Fame MLB"
        },
        {
          "name": "Troy Polamalu",
          "pos": "S",
          "team": "PIT",
          "year": "2003–2014",
          "era": "2003–2014",
          "val": 8,
          "tier": "mid",
          "note": "8× Pro Bowl · 2010 DPOY & 2× Super Bowl champion"
        },
        {
          "name": "Luke Kuechly",
          "pos": "LB",
          "team": "CAR",
          "year": "2012–2019",
          "era": "2012–2019",
          "val": 7,
          "tier": "mid",
          "note": "7× Pro Bowl · 2013 DPOY & 5× First-Team All-Pro"
        },
        {
          "name": "Julio Jones",
          "pos": "WR",
          "team": "ATL",
          "year": "2011–2023",
          "era": "2011–2023",
          "val": 7,
          "tier": "mid",
          "note": "7× Pro Bowl · 13,703 career receiving yards"
        },
        {
          "name": "Darrelle Revis",
          "pos": "CB",
          "team": "NYJ",
          "year": "2007–2017",
          "era": "2007–2017",
          "val": 7,
          "tier": "mid",
          "note": "7× Pro Bowl · 'Revis Island' Hall of Fame cornerback"
        },
        {
          "name": "Calvin Johnson",
          "pos": "WR",
          "team": "DET",
          "year": "2007–2015",
          "era": "2007–2015",
          "val": 6,
          "tier": "low",
          "note": "6× Pro Bowl · 'Megatron' & 1,964-yd record holder"
        },
        {
          "name": "Randy Moss",
          "pos": "WR",
          "team": "MIN",
          "year": "1998–2012",
          "era": "1998–2012",
          "val": 6,
          "tier": "low",
          "note": "6× Pro Bowl · 156 career receiving TDs (2nd all-time)"
        },
        {
          "name": "Clay Matthews",
          "pos": "LB",
          "team": "GB",
          "year": "2009–2019",
          "era": "2009–2019",
          "val": 6,
          "tier": "low",
          "note": "6× Pro Bowl · Super Bowl XLV champion pass rusher"
        },
        {
          "name": "Reggie Wayne",
          "pos": "WR",
          "team": "IND",
          "year": "2001–2014",
          "era": "2001–2014",
          "val": 6,
          "note": "6× Pro Bowl · 14,345 career receiving yards with the Colts",
          "tier": "low"
        },
        {
          "name": "J.J. Watt",
          "pos": "DE",
          "team": "HOU",
          "year": "2011–2022",
          "era": "2011–2022",
          "val": 5,
          "tier": "low",
          "note": "5× Pro Bowl · 3× NFL Defensive Player of the Year"
        },
        {
          "name": "LaDainian Tomlinson",
          "pos": "RB",
          "team": "LAC",
          "year": "2001–2011",
          "era": "2001–2011",
          "val": 5,
          "tier": "low",
          "note": "5× Pro Bowl · 2006 NFL MVP (San Diego Chargers)"
        },
        {
          "name": "Tony Boselli",
          "pos": "OT",
          "team": "JAX",
          "year": "1995–2001",
          "era": "1995–2001",
          "val": 5,
          "tier": "low",
          "note": "5× Pro Bowl · First Jaguars player in Hall of Fame"
        },
        {
          "name": "Rob Gronkowski",
          "pos": "TE",
          "team": "NE",
          "year": "2010–2021",
          "era": "2010–2021",
          "val": 5,
          "tier": "low",
          "note": "5× Pro Bowl · 4× Super Bowl champion tight end"
        },
        {
          "name": "Eli Manning",
          "pos": "QB",
          "team": "NYG",
          "year": "2004–2019",
          "era": "2004–2019",
          "val": 4,
          "tier": "low",
          "note": "4× Pro Bowl · 2× Super Bowl MVP"
        },
        {
          "name": "Matt Ryan",
          "pos": "QB",
          "team": "ATL",
          "year": "2008–2022",
          "era": "2008–2022",
          "val": 4,
          "tier": "low",
          "note": "4× Pro Bowl · 2016 NFL MVP & 62,792 career pass yds"
        },
        {
          "name": "Boomer Esiason",
          "pos": "QB",
          "team": "CIN",
          "year": "1984–1997",
          "era": "1984–1997",
          "val": 4,
          "tier": "low",
          "note": "4× Pro Bowl · 1988 NFL MVP & AFC champion"
        },
        {
          "name": "Eddie George",
          "pos": "RB",
          "team": "TEN",
          "year": "1996–2004",
          "era": "1996–2004",
          "val": 4,
          "note": "4× Pro Bowl · 10,441 career rushing yards (Oilers/Titans)",
          "tier": "low"
        },
        {
          "name": "Cam Newton",
          "pos": "QB",
          "team": "CAR",
          "year": "2011–2021",
          "era": "2011–2021",
          "val": 3,
          "tier": "low",
          "note": "3× Pro Bowl · 2015 NFL MVP & 75 career rush TDs"
        },
        {
          "name": "Maurice Jones-Drew",
          "pos": "RB",
          "team": "JAX",
          "year": "2006–2014",
          "era": "2006–2014",
          "val": 3,
          "tier": "low",
          "note": "3× Pro Bowl · 2011 NFL rushing champion (1,606 yds)"
        },
        {
          "name": "Terrell Davis",
          "pos": "RB",
          "team": "DEN",
          "year": "1995–2001",
          "era": "1995–2001",
          "val": 3,
          "note": "3× Pro Bowl · 1998 NFL MVP & Super Bowl XXXII MVP",
          "tier": "low"
        },
        {
          "name": "Clinton Portis",
          "pos": "RB",
          "team": "WAS",
          "year": "2002–2010",
          "era": "2002–2010",
          "val": 2,
          "tier": "low",
          "note": "2× Pro Bowl · 9,923 career rushing yards"
        }
      ]
    }
  ]
};
