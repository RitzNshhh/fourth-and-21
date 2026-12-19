// 4TH & GOAL — Literal-21 Verified NFL Dataset (v21-v1)
// 100% verified from nflverse (1999-2025 regular-season player stats & games.csv)
// and Pro-Football-Reference (nflverse draft_picks.csv) cross-checked with Wikipedia.
window.FOURTH_AND_GOAL_DATA = {
  "version": "21-v1",
  "target": 21,
  "dealerStand": 17,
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
          "name": "Derrick Henry",
          "pos": "RB",
          "team": "BAL",
          "year": 2024,
          "val": 16,
          "tier": "high",
          "note": "1,921 rush yds on 325 carries (16 rush TDs)"
        },
        {
          "name": "Jahmyr Gibbs",
          "pos": "RB",
          "team": "DET",
          "year": 2024,
          "val": 16,
          "tier": "high",
          "note": "1,412 rush yds on 250 carries (16 rush TDs)"
        },
        {
          "name": "Dalvin Cook",
          "pos": "RB",
          "team": "MIN",
          "year": 2020,
          "val": 16,
          "tier": "high",
          "note": "1,557 rush yds on 312 carries (16 rush TDs)"
        },
        {
          "name": "Alvin Kamara",
          "pos": "RB",
          "team": "NO",
          "year": 2020,
          "val": 16,
          "tier": "high",
          "note": "932 rush yds on 187 carries (16 rush TDs)"
        },
        {
          "name": "Josh Jacobs",
          "pos": "RB",
          "team": "GB",
          "year": 2024,
          "val": 15,
          "tier": "high",
          "note": "1,329 rush yds on 301 carries (15 rush TDs)"
        },
        {
          "name": "Christian McCaffrey",
          "pos": "RB",
          "team": "SF",
          "year": 2023,
          "val": 14,
          "tier": "high",
          "note": "1,459 rush yds on 272 carries (14 rush TDs)"
        },
        {
          "name": "Bijan Robinson",
          "pos": "RB",
          "team": "ATL",
          "year": 2024,
          "val": 14,
          "tier": "high",
          "note": "1,456 rush yds on 304 carries (14 rush TDs)"
        },
        {
          "name": "Saquon Barkley",
          "pos": "RB",
          "team": "PHI",
          "year": 2024,
          "val": 13,
          "tier": "high",
          "note": "2,005 rush yds on 345 carries (13 rush TDs)"
        },
        {
          "name": "James Cook",
          "pos": "RB",
          "team": "BUF",
          "year": 2025,
          "val": 12,
          "tier": "high",
          "note": "1,621 rush yds on 309 carries (12 rush TDs)"
        },
        {
          "name": "Nick Chubb",
          "pos": "RB",
          "team": "CLE",
          "year": 2022,
          "val": 12,
          "tier": "high",
          "note": "1,525 rush yds on 302 carries (12 rush TDs)"
        },
        {
          "name": "Kyren Williams",
          "pos": "RB",
          "team": "LAR",
          "year": 2025,
          "val": 10,
          "tier": "mid",
          "note": "1,252 rush yds on 259 carries (10 rush TDs)"
        },
        {
          "name": "Chuba Hubbard",
          "pos": "RB",
          "team": "CAR",
          "year": 2024,
          "val": 10,
          "tier": "mid",
          "note": "1,195 rush yds on 250 carries (10 rush TDs)"
        },
        {
          "name": "Saquon Barkley",
          "pos": "RB",
          "team": "NYG",
          "year": 2022,
          "val": 10,
          "tier": "mid",
          "note": "1,312 rush yds on 295 carries (10 rush TDs)"
        },
        {
          "name": "Ezekiel Elliott",
          "pos": "RB",
          "team": "DAL",
          "year": 2021,
          "val": 10,
          "tier": "mid",
          "note": "1,002 rush yds on 237 carries (10 rush TDs)"
        },
        {
          "name": "D'Andre Swift",
          "pos": "RB",
          "team": "CHI",
          "year": 2025,
          "val": 9,
          "tier": "mid",
          "note": "1,087 rush yds on 223 carries (9 rush TDs)"
        },
        {
          "name": "J.K. Dobbins",
          "pos": "RB",
          "team": "LAC",
          "year": 2024,
          "val": 9,
          "tier": "mid",
          "note": "905 rush yds on 195 carries (9 rush TDs)"
        },
        {
          "name": "TreVeyon Henderson",
          "pos": "RB",
          "team": "NE",
          "year": 2025,
          "val": 9,
          "tier": "mid",
          "note": "911 rush yds on 180 carries (9 rush TDs)"
        },
        {
          "name": "De'Von Achane",
          "pos": "RB",
          "team": "MIA",
          "year": 2025,
          "val": 8,
          "tier": "mid",
          "note": "1,350 rush yds on 238 carries (8 rush TDs)"
        },
        {
          "name": "James Conner",
          "pos": "RB",
          "team": "ARI",
          "year": 2024,
          "val": 8,
          "tier": "mid",
          "note": "1,094 rush yds on 236 carries (8 rush TDs)"
        },
        {
          "name": "Bucky Irving",
          "pos": "RB",
          "team": "TB",
          "year": 2024,
          "val": 8,
          "tier": "mid",
          "note": "1,122 rush yds on 207 carries (8 rush TDs)"
        },
        {
          "name": "Kenneth Walker III",
          "pos": "RB",
          "team": "SEA",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "note": "905 rush yds on 219 carries (8 rush TDs)"
        },
        {
          "name": "Najee Harris",
          "pos": "RB",
          "team": "PIT",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "note": "1,035 rush yds on 255 carries (8 rush TDs)"
        },
        {
          "name": "Travis Etienne",
          "pos": "RB",
          "team": "JAX",
          "year": 2025,
          "val": 7,
          "tier": "mid",
          "note": "1,107 rush yds on 260 carries (7 rush TDs)"
        },
        {
          "name": "Isiah Pacheco",
          "pos": "RB",
          "team": "KC",
          "year": 2023,
          "val": 7,
          "tier": "mid",
          "note": "935 rush yds on 205 carries (7 rush TDs)"
        },
        {
          "name": "Jayden Daniels",
          "pos": "QB",
          "team": "WAS",
          "year": 2024,
          "val": 6,
          "tier": "low",
          "note": "891 rush yds on 148 carries (6 rush TDs)"
        },
        {
          "name": "Chase Brown",
          "pos": "RB",
          "team": "CIN",
          "year": 2025,
          "val": 6,
          "tier": "low",
          "note": "1,019 rush yds on 232 carries (6 rush TDs)"
        },
        {
          "name": "Tony Pollard",
          "pos": "RB",
          "team": "DAL",
          "year": 2023,
          "val": 6,
          "tier": "low",
          "note": "1,005 rush yds on 252 carries (6 rush TDs)"
        },
        {
          "name": "LeSean McCoy",
          "pos": "RB",
          "team": "BUF",
          "year": 2017,
          "val": 6,
          "tier": "low",
          "note": "1,138 rush yds on 287 carries (6 rush TDs)"
        },
        {
          "name": "Ashton Jeanty",
          "pos": "RB",
          "team": "LV",
          "year": 2025,
          "val": 5,
          "tier": "low",
          "note": "975 rush yds on 266 carries (5 rush TDs)"
        },
        {
          "name": "Aaron Jones",
          "pos": "RB",
          "team": "MIN",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "1,138 rush yds on 255 carries (5 rush TDs)"
        },
        {
          "name": "Tony Pollard",
          "pos": "RB",
          "team": "TEN",
          "year": 2025,
          "val": 5,
          "tier": "low",
          "note": "1,082 rush yds on 242 carries (5 rush TDs)"
        },
        {
          "name": "D'Andre Swift",
          "pos": "RB",
          "team": "PHI",
          "year": 2023,
          "val": 5,
          "tier": "low",
          "note": "1,049 rush yds on 229 carries (5 rush TDs)"
        },
        {
          "name": "Elijah Mitchell",
          "pos": "RB",
          "team": "SF",
          "year": 2021,
          "val": 5,
          "tier": "low",
          "note": "963 rush yds on 207 carries (5 rush TDs)"
        },
        {
          "name": "Lamar Jackson",
          "pos": "QB",
          "team": "BAL",
          "year": 2024,
          "val": 4,
          "tier": "low",
          "note": "915 rush yds on 139 carries (4 rush TDs)"
        },
        {
          "name": "Breece Hall",
          "pos": "RB",
          "team": "NYJ",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "1,065 rush yds on 243 carries (4 rush TDs)"
        },
        {
          "name": "Jonathan Taylor",
          "pos": "RB",
          "team": "IND",
          "year": 2022,
          "val": 4,
          "tier": "low",
          "note": "861 rush yds on 192 carries (4 rush TDs)"
        },
        {
          "name": "Devin Singletary",
          "pos": "RB",
          "team": "HOU",
          "year": 2023,
          "val": 4,
          "tier": "low",
          "note": "898 rush yds on 216 carries (4 rush TDs)"
        },
        {
          "name": "Javonte Williams",
          "pos": "RB",
          "team": "DEN",
          "year": 2021,
          "val": 4,
          "tier": "low",
          "note": "903 rush yds on 203 carries (4 rush TDs)"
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
          "name": "Antonio Brown",
          "pos": "WR",
          "team": "PIT",
          "year": 2018,
          "val": 15,
          "tier": "high",
          "note": "104 rec, 1,297 rec yds & 15 rec TDs"
        },
        {
          "name": "Davante Adams",
          "pos": "WR",
          "team": "LV",
          "year": 2022,
          "val": 14,
          "tier": "high",
          "note": "100 rec, 1,516 rec yds & 14 rec TDs"
        },
        {
          "name": "Tyreek Hill",
          "pos": "WR",
          "team": "MIA",
          "year": 2023,
          "val": 13,
          "tier": "high",
          "note": "119 rec, 1,799 rec yds & 13 rec TDs"
        },
        {
          "name": "Ja'Marr Chase",
          "pos": "WR",
          "team": "CIN",
          "year": 2021,
          "val": 13,
          "tier": "high",
          "note": "81 rec, 1,455 rec yds & 13 rec TDs"
        },
        {
          "name": "Terry McLaurin",
          "pos": "WR",
          "team": "WAS",
          "year": 2024,
          "val": 13,
          "tier": "high",
          "note": "82 rec, 1,096 rec yds & 13 rec TDs"
        },
        {
          "name": "Odell Beckham Jr.",
          "pos": "WR",
          "team": "NYG",
          "year": 2015,
          "val": 13,
          "tier": "high",
          "note": "96 rec, 1,450 rec yds & 13 rec TDs"
        },
        {
          "name": "CeeDee Lamb",
          "pos": "WR",
          "team": "DAL",
          "year": 2023,
          "val": 12,
          "tier": "high",
          "note": "135 rec, 1,749 rec yds & 12 rec TDs"
        },
        {
          "name": "Travis Kelce",
          "pos": "TE",
          "team": "KC",
          "year": 2022,
          "val": 12,
          "tier": "high",
          "note": "110 rec, 1,338 rec yds & 12 rec TDs"
        },
        {
          "name": "Trey McBride",
          "pos": "TE",
          "team": "ARI",
          "year": 2025,
          "val": 11,
          "tier": "high",
          "note": "126 rec, 1,239 rec yds & 11 rec TDs"
        },
        {
          "name": "Mike Evans",
          "pos": "WR",
          "team": "TB",
          "year": 2024,
          "val": 11,
          "tier": "high",
          "note": "74 rec, 1,004 rec yds & 11 rec TDs"
        },
        {
          "name": "Justin Jefferson",
          "pos": "WR",
          "team": "MIN",
          "year": 2024,
          "val": 10,
          "tier": "mid",
          "note": "103 rec, 1,533 rec yds & 10 rec TDs"
        },
        {
          "name": "Jaxon Smith-Njigba",
          "pos": "WR",
          "team": "SEA",
          "year": 2025,
          "val": 10,
          "tier": "mid",
          "note": "119 rec, 1,793 rec yds & 10 rec TDs"
        },
        {
          "name": "Puka Nacua",
          "pos": "WR",
          "team": "LAR",
          "year": 2025,
          "val": 10,
          "tier": "mid",
          "note": "129 rec, 1,715 rec yds & 10 rec TDs"
        },
        {
          "name": "Brian Thomas Jr.",
          "pos": "WR",
          "team": "JAX",
          "year": 2024,
          "val": 10,
          "tier": "mid",
          "note": "87 rec, 1,282 rec yds & 10 rec TDs"
        },
        {
          "name": "Davante Adams",
          "pos": "WR",
          "team": "GB",
          "year": 2017,
          "val": 10,
          "tier": "mid",
          "note": "74 rec, 885 rec yds & 10 rec TDs"
        },
        {
          "name": "Mark Andrews",
          "pos": "TE",
          "team": "BAL",
          "year": 2021,
          "val": 9,
          "tier": "mid",
          "note": "107 rec, 1,361 rec yds & 9 rec TDs"
        },
        {
          "name": "Amari Cooper",
          "pos": "WR",
          "team": "CLE",
          "year": 2022,
          "val": 9,
          "tier": "mid",
          "note": "78 rec, 1,160 rec yds & 9 rec TDs"
        },
        {
          "name": "Chris Olave",
          "pos": "WR",
          "team": "NO",
          "year": 2025,
          "val": 9,
          "tier": "mid",
          "note": "100 rec, 1,163 rec yds & 9 rec TDs"
        },
        {
          "name": "DJ Moore",
          "pos": "WR",
          "team": "CHI",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "note": "96 rec, 1,364 rec yds & 8 rec TDs"
        },
        {
          "name": "Stefon Diggs",
          "pos": "WR",
          "team": "BUF",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "note": "107 rec, 1,183 rec yds & 8 rec TDs"
        },
        {
          "name": "Drake London",
          "pos": "WR",
          "team": "ATL",
          "year": 2025,
          "val": 7,
          "tier": "mid",
          "note": "68 rec, 919 rec yds & 7 rec TDs"
        },
        {
          "name": "Ladd McConkey",
          "pos": "WR",
          "team": "LAC",
          "year": 2024,
          "val": 7,
          "tier": "mid",
          "note": "82 rec, 1,149 rec yds & 7 rec TDs"
        },
        {
          "name": "Nico Collins",
          "pos": "WR",
          "team": "HOU",
          "year": 2024,
          "val": 7,
          "tier": "mid",
          "note": "68 rec, 1,006 rec yds & 7 rec TDs"
        },
        {
          "name": "Courtland Sutton",
          "pos": "WR",
          "team": "DEN",
          "year": 2025,
          "val": 7,
          "tier": "mid",
          "note": "74 rec, 1,017 rec yds & 7 rec TDs"
        },
        {
          "name": "Amon-Ra St. Brown",
          "pos": "WR",
          "team": "DET",
          "year": 2022,
          "val": 6,
          "tier": "low",
          "note": "106 rec, 1,161 rec yds & 6 rec TDs"
        },
        {
          "name": "Jaylen Waddle",
          "pos": "WR",
          "team": "MIA",
          "year": 2025,
          "val": 6,
          "tier": "low",
          "note": "64 rec, 910 rec yds & 6 rec TDs"
        },
        {
          "name": "Tee Higgins",
          "pos": "WR",
          "team": "CIN",
          "year": 2021,
          "val": 6,
          "tier": "low",
          "note": "74 rec, 1,091 rec yds & 6 rec TDs"
        },
        {
          "name": "Jayden Reed",
          "pos": "WR",
          "team": "GB",
          "year": 2024,
          "val": 6,
          "tier": "low",
          "note": "55 rec, 857 rec yds & 6 rec TDs"
        },
        {
          "name": "Jaxon Smith-Njigba",
          "pos": "WR",
          "team": "SEA",
          "year": 2024,
          "val": 6,
          "tier": "low",
          "note": "100 rec, 1,130 rec yds & 6 rec TDs"
        },
        {
          "name": "Emeka Egbuka",
          "pos": "WR",
          "team": "TB",
          "year": 2025,
          "val": 6,
          "tier": "low",
          "note": "63 rec, 938 rec yds & 6 rec TDs"
        },
        {
          "name": "Jauan Jennings",
          "pos": "WR",
          "team": "SF",
          "year": 2024,
          "val": 6,
          "tier": "low",
          "note": "77 rec, 975 rec yds & 6 rec TDs"
        },
        {
          "name": "Alec Pierce",
          "pos": "WR",
          "team": "IND",
          "year": 2025,
          "val": 6,
          "tier": "low",
          "note": "47 rec, 1,003 rec yds & 6 rec TDs"
        },
        {
          "name": "Adam Thielen",
          "pos": "WR",
          "team": "CAR",
          "year": 2023,
          "val": 4,
          "tier": "low",
          "note": "103 rec, 1,014 rec yds & 4 rec TDs"
        },
        {
          "name": "Stefon Diggs",
          "pos": "WR",
          "team": "NE",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "85 rec, 1,013 rec yds & 4 rec TDs"
        },
        {
          "name": "DeVonta Smith",
          "pos": "WR",
          "team": "PHI",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "77 rec, 1,008 rec yds & 4 rec TDs"
        },
        {
          "name": "Calvin Ridley",
          "pos": "WR",
          "team": "TEN",
          "year": 2024,
          "val": 4,
          "tier": "low",
          "note": "64 rec, 1,017 rec yds & 4 rec TDs"
        },
        {
          "name": "Wan'Dale Robinson",
          "pos": "WR",
          "team": "NYG",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "92 rec, 1,014 rec yds & 4 rec TDs"
        },
        {
          "name": "Garrett Wilson",
          "pos": "WR",
          "team": "NYJ",
          "year": 2023,
          "val": 3,
          "tier": "low",
          "note": "95 rec, 1,042 rec yds & 3 rec TDs"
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
          "name": "Haason Reddick",
          "pos": "OLB",
          "team": "PHI",
          "year": 2022,
          "val": 16,
          "tier": "high",
          "note": "16 sacks · 11 TFL · 26 QB hits"
        },
        {
          "name": "Myles Garrett",
          "pos": "LB",
          "team": "CLE",
          "year": 2022,
          "val": 16,
          "tier": "high",
          "note": "16 sacks · 15 TFL · 26 QB hits"
        },
        {
          "name": "T.J. Watt",
          "pos": "OLB",
          "team": "PIT",
          "year": 2020,
          "val": 15,
          "tier": "high",
          "note": "15 sacks · 23 TFL · 41 QB hits"
        },
        {
          "name": "Danielle Hunter",
          "pos": "DE",
          "team": "HOU",
          "year": 2025,
          "val": 15,
          "tier": "high",
          "note": "15 sacks · 15 TFL · 22 QB hits"
        },
        {
          "name": "Nik Bonitto",
          "pos": "LB",
          "team": "DEN",
          "year": 2025,
          "val": 14,
          "tier": "high",
          "note": "14 sacks · 14 TFL · 28 QB hits"
        },
        {
          "name": "Trey Hendrickson",
          "pos": "LB",
          "team": "CIN",
          "year": 2021,
          "val": 14,
          "tier": "high",
          "note": "14 sacks · 12 TFL · 27 QB hits"
        },
        {
          "name": "Chandler Jones",
          "pos": "DE",
          "team": "ARI",
          "year": 2018,
          "val": 13,
          "tier": "high",
          "note": "13 sacks · 12 TFL · 18 QB hits"
        },
        {
          "name": "Micah Parsons",
          "pos": "LB",
          "team": "DAL",
          "year": 2024,
          "val": 12,
          "tier": "high",
          "note": "12 sacks · 12 TFL · 23 QB hits"
        },
        {
          "name": "Quinnen Williams",
          "pos": "DT",
          "team": "NYJ",
          "year": 2022,
          "val": 12,
          "tier": "high",
          "note": "12 sacks · 12 TFL · 28 QB hits"
        },
        {
          "name": "Jonathan Greenard",
          "pos": "LB",
          "team": "MIN",
          "year": 2024,
          "val": 12,
          "tier": "high",
          "note": "12 sacks · 18 TFL · 22 QB hits"
        },
        {
          "name": "Maxx Crosby",
          "pos": "DE",
          "team": "LV",
          "year": 2025,
          "val": 10,
          "tier": "mid",
          "note": "10 sacks · 28 TFL · 20 QB hits"
        },
        {
          "name": "Montez Sweat",
          "pos": "DE",
          "team": "CHI",
          "year": 2025,
          "val": 10,
          "tier": "mid",
          "note": "10 sacks · 13 TFL · 18 QB hits"
        },
        {
          "name": "Ndamukong Suh",
          "pos": "NT",
          "team": "DET",
          "year": 2010,
          "val": 10,
          "tier": "mid",
          "note": "10 sacks · 18 QB hits"
        },
        {
          "name": "Nick Bosa",
          "pos": "DE",
          "team": "SF",
          "year": 2024,
          "val": 9,
          "tier": "mid",
          "note": "9 sacks · 15 TFL · 24 QB hits"
        },
        {
          "name": "Dexter Lawrence",
          "pos": "DT",
          "team": "NYG",
          "year": 2024,
          "val": 9,
          "tier": "mid",
          "note": "9 sacks · 8 TFL · 16 QB hits"
        },
        {
          "name": "Rashan Gary",
          "pos": "LB",
          "team": "GB",
          "year": 2023,
          "val": 9,
          "tier": "mid",
          "note": "9 sacks · 7 TFL · 22 QB hits"
        },
        {
          "name": "Von Miller",
          "pos": "OLB",
          "team": "WAS",
          "year": 2025,
          "val": 9,
          "tier": "mid",
          "note": "9 sacks · 6 TFL · 15 QB hits"
        },
        {
          "name": "Aaron Donald",
          "pos": "DE",
          "team": "LAR",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "note": "8 sacks · 15 TFL · 23 QB hits"
        },
        {
          "name": "Brian Burns",
          "pos": "LB",
          "team": "CAR",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "note": "8 sacks · 13 TFL · 18 QB hits"
        },
        {
          "name": "Josh Hines-Allen",
          "pos": "DE",
          "team": "JAX",
          "year": 2024,
          "val": 8,
          "tier": "mid",
          "note": "8 sacks · 10 TFL · 19 QB hits"
        },
        {
          "name": "Nik Bonitto",
          "pos": "LB",
          "team": "DEN",
          "year": 2023,
          "val": 8,
          "tier": "mid",
          "note": "8 sacks · 10 TFL · 20 QB hits"
        },
        {
          "name": "Vita Vea",
          "pos": "DT",
          "team": "TB",
          "year": 2024,
          "val": 7,
          "tier": "mid",
          "note": "7 sacks · 10 TFL · 13 QB hits"
        },
        {
          "name": "T.J. Watt",
          "pos": "OLB",
          "team": "PIT",
          "year": 2025,
          "val": 7,
          "tier": "mid",
          "note": "7 sacks · 10 TFL · 19 QB hits"
        },
        {
          "name": "Leonard Williams",
          "pos": "DE",
          "team": "SEA",
          "year": 2025,
          "val": 7,
          "tier": "mid",
          "note": "7 sacks · 9 TFL · 22 QB hits"
        },
        {
          "name": "Grady Jarrett",
          "pos": "DT",
          "team": "ATL",
          "year": 2022,
          "val": 6,
          "tier": "low",
          "note": "6 sacks · 11 TFL · 17 QB hits"
        },
        {
          "name": "Matthew Judon",
          "pos": "OLB",
          "team": "BAL",
          "year": 2020,
          "val": 6,
          "tier": "low",
          "note": "6 sacks · 9 TFL · 21 QB hits"
        },
        {
          "name": "Khalil Mack",
          "pos": "OLB",
          "team": "LAC",
          "year": 2024,
          "val": 6,
          "tier": "low",
          "note": "6 sacks · 6 TFL · 15 QB hits"
        },
        {
          "name": "Joey Bosa",
          "pos": "DE",
          "team": "BUF",
          "year": 2025,
          "val": 5,
          "tier": "low",
          "note": "5 sacks · 9 TFL · 16 QB hits"
        },
        {
          "name": "Chris Jones",
          "pos": "DE",
          "team": "KC",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "5 sacks · 9 TFL · 20 QB hits"
        },
        {
          "name": "Calais Campbell",
          "pos": "DE",
          "team": "MIA",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "5 sacks · 12 TFL · 12 QB hits"
        },
        {
          "name": "Jeffery Simmons",
          "pos": "DT",
          "team": "TEN",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "5 sacks · 11 TFL · 9 QB hits"
        },
        {
          "name": "Aaron Donald",
          "pos": "DE",
          "team": "LAR",
          "year": 2022,
          "val": 5,
          "tier": "low",
          "note": "5 sacks · 9 TFL · 11 QB hits"
        },
        {
          "name": "DeForest Buckner",
          "pos": "DT",
          "team": "IND",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "4 sacks · 9 TFL · 13 QB hits"
        },
        {
          "name": "Matthew Judon",
          "pos": "OLB",
          "team": "NE",
          "year": 2023,
          "val": 4,
          "tier": "low",
          "note": "4 sacks · 5 TFL · 9 QB hits"
        },
        {
          "name": "Cameron Jordan",
          "pos": "LB",
          "team": "NO",
          "year": 2024,
          "val": 4,
          "tier": "low",
          "note": "4 sacks · 7 TFL · 8 QB hits"
        },
        {
          "name": "Alex Wright",
          "pos": "DE",
          "team": "CLE",
          "year": 2023,
          "val": 5,
          "tier": "low",
          "note": "5 sacks · 4 TFL · 5 QB hits"
        },
        {
          "name": "Derek Barnett",
          "pos": "DE",
          "team": "HOU",
          "year": 2025,
          "val": 5,
          "tier": "low",
          "note": "5 sacks · 8 TFL · 10 QB hits"
        },
        {
          "name": "Tyree Wilson",
          "pos": "DE",
          "team": "LV",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "4 sacks · 8 TFL · 6 QB hits"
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
          "year": 2007,
          "val": 16,
          "tier": "high",
          "note": "16-0 · Only 16-0 regular season in NFL history"
        },
        {
          "name": "Detroit Lions",
          "pos": "TEAM",
          "team": "DET",
          "year": 2024,
          "val": 15,
          "tier": "high",
          "note": "15-2 · Franchise-record wins & NFC No. 1 seed"
        },
        {
          "name": "Kansas City Chiefs",
          "pos": "TEAM",
          "team": "KC",
          "year": 2024,
          "val": 15,
          "tier": "high",
          "note": "15-2 · AFC No. 1 seed & Super Bowl LIX finalist"
        },
        {
          "name": "Philadelphia Eagles",
          "pos": "TEAM",
          "team": "PHI",
          "year": 2024,
          "val": 14,
          "tier": "high",
          "note": "14-3 · Super Bowl LIX champions"
        },
        {
          "name": "Seattle Seahawks",
          "pos": "TEAM",
          "team": "SEA",
          "year": 2025,
          "val": 14,
          "tier": "high",
          "note": "14-3 · NFC West champions"
        },
        {
          "name": "Denver Broncos",
          "pos": "TEAM",
          "team": "DEN",
          "year": 2025,
          "val": 14,
          "tier": "high",
          "note": "14-3 · AFC West champions"
        },
        {
          "name": "Jacksonville Jaguars",
          "pos": "TEAM",
          "team": "JAX",
          "year": 2025,
          "val": 13,
          "tier": "high",
          "note": "13-4 · AFC South champions"
        },
        {
          "name": "Buffalo Bills",
          "pos": "TEAM",
          "team": "BUF",
          "year": 2024,
          "val": 13,
          "tier": "high",
          "note": "13-4 · AFC East champions"
        },
        {
          "name": "Baltimore Ravens",
          "pos": "TEAM",
          "team": "BAL",
          "year": 2023,
          "val": 13,
          "tier": "high",
          "note": "13-4 · AFC No. 1 seed (Lamar Jackson MVP)"
        },
        {
          "name": "Washington Commanders",
          "pos": "TEAM",
          "team": "WAS",
          "year": 2024,
          "val": 12,
          "tier": "high",
          "note": "12-5 · Jayden Daniels rookie breakout & NFC title game"
        },
        {
          "name": "Kansas City Chiefs",
          "pos": "TEAM",
          "team": "KC",
          "year": 2023,
          "val": 11,
          "tier": "high",
          "note": "11-6 · Super Bowl LVIII champions"
        },
        {
          "name": "Houston Texans",
          "pos": "TEAM",
          "team": "HOU",
          "year": 2024,
          "val": 10,
          "tier": "mid",
          "note": "10-7 · Back-to-back AFC South champions"
        },
        {
          "name": "Pittsburgh Steelers",
          "pos": "TEAM",
          "team": "PIT",
          "year": 2024,
          "val": 10,
          "tier": "mid",
          "note": "10-7 · Mike Tomlin's 18th straight non-losing season"
        },
        {
          "name": "Tampa Bay Buccaneers",
          "pos": "TEAM",
          "team": "TB",
          "year": 2024,
          "val": 10,
          "tier": "mid",
          "note": "10-7 · Fourth straight NFC South title"
        },
        {
          "name": "Los Angeles Rams",
          "pos": "TEAM",
          "team": "LAR",
          "year": 2024,
          "val": 10,
          "tier": "mid",
          "note": "10-7 · NFC West champions"
        },
        {
          "name": "Green Bay Packers",
          "pos": "TEAM",
          "team": "GB",
          "year": 2023,
          "val": 9,
          "tier": "mid",
          "note": "9-8 · Jordan Love's first year as starter & playoff win"
        },
        {
          "name": "Cincinnati Bengals",
          "pos": "TEAM",
          "team": "CIN",
          "year": 2024,
          "val": 9,
          "tier": "mid",
          "note": "9-8 · Joe Burrow led NFL in passing yards & TDs"
        },
        {
          "name": "Indianapolis Colts",
          "pos": "TEAM",
          "team": "IND",
          "year": 2023,
          "val": 9,
          "tier": "mid",
          "note": "9-8 · Narrowly missed AFC South title in Week 18"
        },
        {
          "name": "New Orleans Saints",
          "pos": "TEAM",
          "team": "NO",
          "year": 2023,
          "val": 9,
          "tier": "mid",
          "note": "9-8 · Finished tied atop NFC South"
        },
        {
          "name": "Atlanta Falcons",
          "pos": "TEAM",
          "team": "ATL",
          "year": 2024,
          "val": 8,
          "tier": "mid",
          "note": "8-9 · Bijan Robinson 1,456 rush yds"
        },
        {
          "name": "Miami Dolphins",
          "pos": "TEAM",
          "team": "MIA",
          "year": 2024,
          "val": 8,
          "tier": "mid",
          "note": "8-9 · Late-season playoff push fell short"
        },
        {
          "name": "Arizona Cardinals",
          "pos": "TEAM",
          "team": "ARI",
          "year": 2024,
          "val": 8,
          "tier": "mid",
          "note": "8-9 · Doubled win total from 2023"
        },
        {
          "name": "Dallas Cowboys",
          "pos": "TEAM",
          "team": "DAL",
          "year": 2024,
          "val": 7,
          "tier": "mid",
          "note": "7-10 · Injury-riddled season without Dak Prescott"
        },
        {
          "name": "Minnesota Vikings",
          "pos": "TEAM",
          "team": "MIN",
          "year": 2023,
          "val": 7,
          "tier": "mid",
          "note": "7-10 · Started four different quarterbacks"
        },
        {
          "name": "New York Jets",
          "pos": "TEAM",
          "team": "NYJ",
          "year": 2023,
          "val": 7,
          "tier": "mid",
          "note": "7-10 · Top-5 defense after Aaron Rodgers' Week 1 injury"
        },
        {
          "name": "San Francisco 49ers",
          "pos": "TEAM",
          "team": "SF",
          "year": 2024,
          "val": 6,
          "tier": "low",
          "note": "6-11 · Injury-plagued follow-up to Super Bowl LVIII"
        },
        {
          "name": "Tennessee Titans",
          "pos": "TEAM",
          "team": "TEN",
          "year": 2023,
          "val": 6,
          "tier": "low",
          "note": "6-11 · Derrick Henry's final season in Tennessee"
        },
        {
          "name": "Carolina Panthers",
          "pos": "TEAM",
          "team": "CAR",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "5-12 · Bryce Young's late-season resurgence"
        },
        {
          "name": "Chicago Bears",
          "pos": "TEAM",
          "team": "CHI",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "5-12 · Caleb Williams' rookie campaign"
        },
        {
          "name": "Los Angeles Chargers",
          "pos": "TEAM",
          "team": "LAC",
          "year": 2023,
          "val": 5,
          "tier": "low",
          "note": "5-12 · Final season before Jim Harbaugh's arrival"
        },
        {
          "name": "New Orleans Saints",
          "pos": "TEAM",
          "team": "NO",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "5-12 · Started 2-0 before injuries derailed season"
        },
        {
          "name": "New York Jets",
          "pos": "TEAM",
          "team": "NYJ",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "5-12 · Missed playoffs despite star-studded roster"
        },
        {
          "name": "Indianapolis Colts",
          "pos": "TEAM",
          "team": "IND",
          "year": 2022,
          "val": 4,
          "tier": "low",
          "note": "4-12-1 · Turbulent season with three starting QBs"
        },
        {
          "name": "Las Vegas Raiders",
          "pos": "TEAM",
          "team": "LV",
          "year": 2024,
          "val": 4,
          "tier": "low",
          "note": "4-13 · Brock Bowers set rookie TE receptions record"
        },
        {
          "name": "Washington Commanders",
          "pos": "TEAM",
          "team": "WAS",
          "year": 2023,
          "val": 4,
          "tier": "low",
          "note": "4-13 · Earned No. 2 pick used to draft Jayden Daniels"
        },
        {
          "name": "Cleveland Browns",
          "pos": "TEAM",
          "team": "CLE",
          "year": 2024,
          "val": 3,
          "tier": "low",
          "note": "3-14 · Finished last in AFC North"
        },
        {
          "name": "New York Giants",
          "pos": "TEAM",
          "team": "NYG",
          "year": 2024,
          "val": 3,
          "tier": "low",
          "note": "3-14 · Malik Nabers' 109-catch rookie year"
        },
        {
          "name": "Tennessee Titans",
          "pos": "TEAM",
          "team": "TEN",
          "year": 2024,
          "val": 3,
          "tier": "low",
          "note": "3-14 · Earned No. 1 overall pick in 2025 NFL Draft"
        },
        {
          "name": "Arizona Cardinals",
          "pos": "TEAM",
          "team": "ARI",
          "year": 2025,
          "val": 3,
          "tier": "low",
          "note": "3-14 · Rough 2025 finish in a loaded NFC West"
        },
        {
          "name": "Los Angeles Chargers",
          "pos": "TEAM",
          "team": "LAC",
          "year": 2024,
          "val": 11,
          "tier": "high",
          "note": "11-6 · Jim Harbaugh's playoff turnaround in Year 1"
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
          "name": "Tom Brady",
          "pos": "QB",
          "team": "NE",
          "year": "2000–2022",
          "era": "2000–2022",
          "val": 15,
          "tier": "high",
          "note": "15× Pro Bowl · 7× Super Bowl champion & 3× MVP"
        },
        {
          "name": "Peyton Manning",
          "pos": "QB",
          "team": "IND",
          "year": "1998–2015",
          "era": "1998–2015",
          "val": 14,
          "tier": "high",
          "note": "14× Pro Bowl · 5× NFL MVP & 2× Super Bowl champion"
        },
        {
          "name": "Tony Gonzalez",
          "pos": "TE",
          "team": "KC",
          "year": "1997–2013",
          "era": "1997–2013",
          "val": 14,
          "tier": "high",
          "note": "14× Pro Bowl · Hall of Fame TE (1,325 career catches)"
        },
        {
          "name": "Bruce Matthews",
          "pos": "G",
          "team": "TEN",
          "year": "1983–2001",
          "era": "1983–2001",
          "val": 14,
          "tier": "high",
          "note": "14× Pro Bowl · Oilers/Titans Hall of Fame lineman"
        },
        {
          "name": "Jerry Rice",
          "pos": "WR",
          "team": "SF",
          "year": "1985–2004",
          "era": "1985–2004",
          "val": 13,
          "tier": "high",
          "note": "13× Pro Bowl · NFL all-time leader in rec yds & TDs"
        },
        {
          "name": "Drew Brees",
          "pos": "QB",
          "team": "NO",
          "year": "2001–2020",
          "era": "2001–2020",
          "val": 13,
          "tier": "high",
          "note": "13× Pro Bowl · Super Bowl XLIV MVP & 80,358 pass yds"
        },
        {
          "name": "Champ Bailey",
          "pos": "CB",
          "team": "DEN",
          "year": "1999–2013",
          "era": "1999–2013",
          "val": 12,
          "tier": "high",
          "note": "12× Pro Bowl · Most Pro Bowls ever by a cornerback"
        },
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
          "name": "Aaron Donald",
          "pos": "DT",
          "team": "LAR",
          "year": "2014–2023",
          "era": "2014–2023",
          "val": 10,
          "tier": "mid",
          "note": "10× Pro Bowl · 3× NFL Defensive Player of the Year"
        },
        {
          "name": "Barry Sanders",
          "pos": "RB",
          "team": "DET",
          "year": "1989–1998",
          "era": "1989–1998",
          "val": 10,
          "tier": "mid",
          "note": "10× Pro Bowl · Made Pro Bowl in all 10 NFL seasons"
        },
        {
          "name": "Joe Thomas",
          "pos": "OT",
          "team": "CLE",
          "year": "2007–2017",
          "era": "2007–2017",
          "val": 10,
          "tier": "mid",
          "note": "10× Pro Bowl · 10,363 consecutive snaps played"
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
          "name": "Clinton Portis",
          "pos": "RB",
          "team": "WAS",
          "year": "2002–2010",
          "era": "2002–2010",
          "val": 2,
          "tier": "low",
          "note": "2× Pro Bowl · 9,923 career rushing yards"
        },
        {
          "name": "Matt Forte",
          "pos": "RB",
          "team": "CHI",
          "year": "2008–2017",
          "era": "2008–2017",
          "val": 2,
          "tier": "low",
          "note": "2× Pro Bowl · 14,468 career scrimmage yards"
        }
      ]
    }
  ]
};
