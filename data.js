// 4TH & GOAL v3 — Verified NFL Single-Season Dataset (177 seasons, 1984-2025)
// Verified from ESPN (2023-2025 regular-season leaderboards)
// and Pro-Football-Reference / Wikipedia NFL season & annual leaderboards (1984-2022).
window.FOURTH_AND_GOAL_DATA = {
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
    "SD": "#0080C6",
    "SEA": "#69BE28",
    "SF": "#AA0000",
    "TB": "#D50A0A",
    "TEN": "#4B92DB",
    "WSH": "#773141"
  },
  "categories": [
    {
      "id": "rec_yds",
      "name": "Receiving Yards",
      "shortName": "Rec Yds",
      "unit": "yds",
      "target": 4800,
      "players": [
        {
          "name": "Calvin Johnson",
          "pos": "WR",
          "team": "DET",
          "year": 2012,
          "val": 1964,
          "tier": "high",
          "note": "All-time NFL single-season record (16 games)"
        },
        {
          "name": "Cooper Kupp",
          "pos": "WR",
          "team": "LAR",
          "year": 2021,
          "val": 1947,
          "tier": "high",
          "note": "Receiving Triple Crown & Super Bowl LVI MVP"
        },
        {
          "name": "Julio Jones",
          "pos": "WR",
          "team": "ATL",
          "year": 2015,
          "val": 1871,
          "tier": "high",
          "note": "Led NFL in yards; tied for the receptions lead (136)"
        },
        {
          "name": "Jerry Rice",
          "pos": "WR",
          "team": "SF",
          "year": 1995,
          "val": 1848,
          "tier": "high",
          "note": "Hall of Fame peak at age 33"
        },
        {
          "name": "Justin Jefferson",
          "pos": "WR",
          "team": "MIN",
          "year": 2022,
          "val": 1809,
          "tier": "high",
          "note": "2022 NFL Offensive Player of the Year"
        },
        {
          "name": "Tyreek Hill",
          "pos": "WR",
          "team": "MIA",
          "year": 2023,
          "val": 1799,
          "tier": "high",
          "note": "Led NFL in yards across just 16 games"
        },
        {
          "name": "Jaxon Smith-Njigba",
          "pos": "WR",
          "team": "SEA",
          "year": 2025,
          "val": 1793,
          "tier": "high",
          "note": "2025 NFL receiving yards champion"
        },
        {
          "name": "CeeDee Lamb",
          "pos": "WR",
          "team": "DAL",
          "year": 2023,
          "val": 1749,
          "tier": "high",
          "note": "135 catches in First-Team All-Pro season"
        },
        {
          "name": "Michael Thomas",
          "pos": "WR",
          "team": "NO",
          "year": 2019,
          "val": 1725,
          "tier": "high",
          "note": "OPOY with NFL-record 149 receptions"
        },
        {
          "name": "Puka Nacua",
          "pos": "WR",
          "team": "LAR",
          "year": 2025,
          "val": 1715,
          "tier": "high",
          "note": "129 catches in 2025 for the Rams"
        },
        {
          "name": "Ja'Marr Chase",
          "pos": "WR",
          "team": "CIN",
          "year": 2024,
          "val": 1708,
          "tier": "high",
          "note": "2024 NFL Receiving Triple Crown winner"
        },
        {
          "name": "Stefon Diggs",
          "pos": "WR",
          "team": "BUF",
          "year": 2020,
          "val": 1535,
          "tier": "mid",
          "note": "Led NFL in first season with Buffalo"
        },
        {
          "name": "Justin Jefferson",
          "pos": "WR",
          "team": "MIN",
          "year": 2024,
          "val": 1533,
          "tier": "mid",
          "note": "103 catches and 10 TDs in 2024"
        },
        {
          "name": "Amon-Ra St. Brown",
          "pos": "WR",
          "team": "DET",
          "year": 2023,
          "val": 1515,
          "tier": "mid",
          "note": "First-Team All-Pro slot powerhouse"
        },
        {
          "name": "George Pickens",
          "pos": "WR",
          "team": "DAL",
          "year": 2025,
          "val": 1429,
          "tier": "mid",
          "note": "Breakout 2025 season in Dallas"
        },
        {
          "name": "Brandon Aiyuk",
          "pos": "WR",
          "team": "SF",
          "year": 2023,
          "val": 1342,
          "tier": "mid",
          "note": "Hyper-efficient 17.9 yards per catch"
        },
        {
          "name": "Brian Thomas Jr.",
          "pos": "WR",
          "team": "JAX",
          "year": 2024,
          "val": 1282,
          "tier": "mid",
          "note": "Explosive rookie WR1 campaign"
        },
        {
          "name": "Drake London",
          "pos": "WR",
          "team": "ATL",
          "year": 2024,
          "val": 1271,
          "tier": "mid",
          "note": "100 catches in breakout 2024"
        },
        {
          "name": "Keenan Allen",
          "pos": "WR",
          "team": "LAC",
          "year": 2023,
          "val": 1243,
          "tier": "mid",
          "note": "108 receptions in just 13 games"
        },
        {
          "name": "Jerry Jeudy",
          "pos": "WR",
          "team": "CLE",
          "year": 2024,
          "val": 1229,
          "tier": "mid",
          "note": "Career-high yardage in Cleveland"
        },
        {
          "name": "Brock Bowers",
          "pos": "TE",
          "team": "LV",
          "year": 2024,
          "val": 1194,
          "tier": "low",
          "note": "Rookie tight end reception record (112)"
        },
        {
          "name": "Chris Olave",
          "pos": "WR",
          "team": "NO",
          "year": 2023,
          "val": 1123,
          "tier": "low",
          "note": "Second straight 1,000-yard season"
        },
        {
          "name": "Nico Collins",
          "pos": "WR",
          "team": "HOU",
          "year": 2025,
          "val": 1117,
          "tier": "low",
          "note": "Houston's go-to alpha receiver"
        },
        {
          "name": "George Kittle",
          "pos": "TE",
          "team": "SF",
          "year": 2024,
          "val": 1106,
          "tier": "low",
          "note": "All-Pro tight end efficiency"
        },
        {
          "name": "Zay Flowers",
          "pos": "WR",
          "team": "BAL",
          "year": 2024,
          "val": 1059,
          "tier": "low",
          "note": "Pro Bowl WR1 in Baltimore"
        },
        {
          "name": "Chris Godwin Jr.",
          "pos": "WR",
          "team": "TB",
          "year": 2023,
          "val": 1024,
          "tier": "low",
          "note": "Reliable chain-mover in Tampa"
        },
        {
          "name": "Courtland Sutton",
          "pos": "WR",
          "team": "DEN",
          "year": 2025,
          "val": 1017,
          "tier": "low",
          "note": "Denver's contested-catch leader"
        },
        {
          "name": "A.J. Brown",
          "pos": "WR",
          "team": "PHI",
          "year": 2025,
          "val": 1003,
          "tier": "low",
          "note": "Cleared 1,000 yards by 3 in 2025"
        },
        {
          "name": "DK Metcalf",
          "pos": "WR",
          "team": "SEA",
          "year": 2024,
          "val": 992,
          "tier": "low",
          "note": "Finished 8 yards shy of 1,000"
        },
        {
          "name": "T.J. Hockenson",
          "pos": "TE",
          "team": "MIN",
          "year": 2023,
          "val": 960,
          "tier": "low",
          "note": "95 catches before late-season injury"
        },
        {
          "name": "Jaylen Waddle",
          "pos": "WR",
          "team": "MIA",
          "year": 2025,
          "val": 910,
          "tier": "low",
          "note": "Speed threat in Miami's passing game"
        },
        {
          "name": "Jordan Addison",
          "pos": "WR",
          "team": "MIN",
          "year": 2024,
          "val": 875,
          "tier": "low",
          "note": "Dynamic WR2 opposite Justin Jefferson"
        },
        {
          "name": "Tyler Warren",
          "pos": "TE",
          "team": "IND",
          "year": 2025,
          "val": 817,
          "tier": "low",
          "note": "Standout rookie TE season in Indy"
        },
        {
          "name": "A.J. Brown",
          "pos": "WR",
          "team": "TEN",
          "year": 2020,
          "val": 1075,
          "tier": "low",
          "note": "70 catches, 1,075 yards & 11 TDs in 14 games"
        },
        {
          "name": "A.J. Brown",
          "pos": "WR",
          "team": "PHI",
          "year": 2022,
          "val": 1496,
          "tier": "mid",
          "note": "88 catches, 1,496 yards & 11 TDs in his Eagles debut"
        },
        {
          "name": "Ja'Marr Chase",
          "pos": "WR",
          "team": "CIN",
          "year": 2025,
          "val": 1412,
          "tier": "mid",
          "note": "1,412 yards and 125 catches in 16 games"
        }
      ]
    },
    {
      "id": "rush_yds",
      "name": "Rushing Yards",
      "shortName": "Rush Yds",
      "unit": "yds",
      "target": 5000,
      "players": [
        {
          "name": "Eric Dickerson",
          "pos": "RB",
          "team": "LAR",
          "year": 1984,
          "val": 2105,
          "tier": "high",
          "note": "All-time NFL single-season rushing record"
        },
        {
          "name": "Adrian Peterson",
          "pos": "RB",
          "team": "MIN",
          "year": 2012,
          "val": 2097,
          "tier": "high",
          "note": "NFL MVP, 9 yards shy of Dickerson's record"
        },
        {
          "name": "Jamal Lewis",
          "pos": "RB",
          "team": "BAL",
          "year": 2003,
          "val": 2066,
          "tier": "high",
          "note": "2003 OPOY — ran for 295 in one game vs CLE"
        },
        {
          "name": "Barry Sanders",
          "pos": "RB",
          "team": "DET",
          "year": 1997,
          "val": 2053,
          "tier": "high",
          "note": "NFL Co-MVP with 14 straight 100-yd games"
        },
        {
          "name": "Derrick Henry",
          "pos": "RB",
          "team": "TEN",
          "year": 2020,
          "val": 2027,
          "tier": "high",
          "note": "King Henry's 2,000-yard OPOY crown in Tennessee"
        },
        {
          "name": "Terrell Davis",
          "pos": "RB",
          "team": "DEN",
          "year": 1998,
          "val": 2008,
          "tier": "high",
          "note": "NFL MVP & Super Bowl XXXIII champion"
        },
        {
          "name": "Chris Johnson",
          "pos": "RB",
          "team": "TEN",
          "year": 2009,
          "val": 2006,
          "tier": "high",
          "note": "CJ2K — NFL-record 2,509 scrimmage yards"
        },
        {
          "name": "Saquon Barkley",
          "pos": "RB",
          "team": "PHI",
          "year": 2024,
          "val": 2005,
          "tier": "high",
          "note": "2024 OPOY in first season with Philadelphia"
        },
        {
          "name": "Derrick Henry",
          "pos": "RB",
          "team": "BAL",
          "year": 2024,
          "val": 1921,
          "tier": "high",
          "note": "5.9 YPC & 16 TDs at age 30 in Baltimore"
        },
        {
          "name": "Jonathan Taylor",
          "pos": "RB",
          "team": "IND",
          "year": 2021,
          "val": 1811,
          "tier": "high",
          "note": "Led NFL in rushing yards and TDs (18)"
        },
        {
          "name": "Josh Jacobs",
          "pos": "RB",
          "team": "LV",
          "year": 2022,
          "val": 1653,
          "tier": "high",
          "note": "2022 NFL rushing champion"
        },
        {
          "name": "James Cook III",
          "pos": "RB",
          "team": "BUF",
          "year": 2025,
          "val": 1621,
          "tier": "high",
          "note": "2025 NFL rushing yards champion"
        },
        {
          "name": "Jonathan Taylor",
          "pos": "RB",
          "team": "IND",
          "year": 2025,
          "val": 1585,
          "tier": "mid",
          "note": "1,585 yards and NFL-high 18 rushing TDs"
        },
        {
          "name": "Bijan Robinson",
          "pos": "RB",
          "team": "ATL",
          "year": 2025,
          "val": 1478,
          "tier": "mid",
          "note": "Back-to-back 1,450+ yard seasons"
        },
        {
          "name": "Christian McCaffrey",
          "pos": "RB",
          "team": "SF",
          "year": 2023,
          "val": 1459,
          "tier": "mid",
          "note": "2023 NFL Offensive Player of the Year"
        },
        {
          "name": "Bijan Robinson",
          "pos": "RB",
          "team": "ATL",
          "year": 2024,
          "val": 1456,
          "tier": "mid",
          "note": "1,456 yards and 14 TDs in year two"
        },
        {
          "name": "Jahmyr Gibbs",
          "pos": "RB",
          "team": "DET",
          "year": 2024,
          "val": 1412,
          "tier": "mid",
          "note": "Explosive 5.6 YPC in Detroit"
        },
        {
          "name": "De'Von Achane",
          "pos": "RB",
          "team": "MIA",
          "year": 2025,
          "val": 1350,
          "tier": "mid",
          "note": "Home-run speed in Miami's backfield"
        },
        {
          "name": "Javonte Williams",
          "pos": "RB",
          "team": "DAL",
          "year": 2025,
          "val": 1201,
          "tier": "mid",
          "note": "Resurgent 1,200-yard season in Dallas"
        },
        {
          "name": "Chuba Hubbard",
          "pos": "RB",
          "team": "CAR",
          "year": 2024,
          "val": 1195,
          "tier": "mid",
          "note": "Workhorse breakout in Carolina"
        },
        {
          "name": "Kyren Williams",
          "pos": "RB",
          "team": "LAR",
          "year": 2023,
          "val": 1144,
          "tier": "mid",
          "note": "1,144 yards in just 12 games"
        },
        {
          "name": "Tony Pollard",
          "pos": "RB",
          "team": "TEN",
          "year": 2025,
          "val": 1082,
          "tier": "low",
          "note": "Second straight 1,000-yard year in Tennessee"
        },
        {
          "name": "D'Andre Swift",
          "pos": "RB",
          "team": "PHI",
          "year": 2023,
          "val": 1049,
          "tier": "low",
          "note": "Pro Bowl year behind Philly's O-line"
        },
        {
          "name": "Chase Brown",
          "pos": "RB",
          "team": "CIN",
          "year": 2025,
          "val": 1019,
          "tier": "low",
          "note": "First 1,000-yard season in Cincinnati"
        },
        {
          "name": "David Montgomery",
          "pos": "RB",
          "team": "DET",
          "year": 2023,
          "val": 1015,
          "tier": "low",
          "note": "13 rushing TDs in Detroit debut"
        },
        {
          "name": "Bijan Robinson",
          "pos": "RB",
          "team": "ATL",
          "year": 2023,
          "val": 976,
          "tier": "low",
          "note": "Rookie campaign in Atlanta"
        },
        {
          "name": "Devin Singletary",
          "pos": "RB",
          "team": "HOU",
          "year": 2023,
          "val": 898,
          "tier": "low",
          "note": "Led Texans rushing attack"
        },
        {
          "name": "Jayden Daniels",
          "pos": "QB",
          "team": "WSH",
          "year": 2024,
          "val": 891,
          "tier": "low",
          "note": "NFL rookie QB rushing record"
        },
        {
          "name": "Zack Moss",
          "pos": "RB",
          "team": "IND",
          "year": 2023,
          "val": 794,
          "tier": "low",
          "note": "Filled in strong for Indianapolis"
        },
        {
          "name": "David Montgomery",
          "pos": "RB",
          "team": "DET",
          "year": 2024,
          "val": 775,
          "tier": "low",
          "note": "Split carries with Jahmyr Gibbs"
        },
        {
          "name": "Zach Charbonnet",
          "pos": "RB",
          "team": "SEA",
          "year": 2025,
          "val": 730,
          "tier": "low",
          "note": "Seahawks physical runner"
        },
        {
          "name": "Eddie George",
          "pos": "RB",
          "team": "TEN",
          "year": 2000,
          "val": 1509,
          "tier": "mid",
          "note": "403 carries for 1,509 yards in Tennessee"
        }
      ]
    },
    {
      "id": "pass_yds",
      "name": "Passing Yards",
      "shortName": "Pass Yds",
      "unit": "yds",
      "target": 14000,
      "players": [
        {
          "name": "Peyton Manning",
          "pos": "QB",
          "team": "DEN",
          "year": 2013,
          "val": 5477,
          "tier": "high",
          "note": "All-time NFL single-season passing record"
        },
        {
          "name": "Drew Brees",
          "pos": "QB",
          "team": "NO",
          "year": 2011,
          "val": 5476,
          "tier": "high",
          "note": "1 yard shy of Manning's 2013 record"
        },
        {
          "name": "Dan Marino",
          "pos": "QB",
          "team": "MIA",
          "year": 1984,
          "val": 5084,
          "tier": "high",
          "note": "First 5,000-yard passer in NFL history"
        },
        {
          "name": "Joe Burrow",
          "pos": "QB",
          "team": "CIN",
          "year": 2024,
          "val": 4918,
          "tier": "high",
          "note": "2024 NFL passing yards & TD leader"
        },
        {
          "name": "Tom Brady",
          "pos": "QB",
          "team": "NE",
          "year": 2007,
          "val": 4806,
          "tier": "high",
          "note": "16-0 regular season & MVP"
        },
        {
          "name": "Matthew Stafford",
          "pos": "QB",
          "team": "LAR",
          "year": 2025,
          "val": 4707,
          "tier": "high",
          "note": "2025 NFL passing yards & TD leader"
        },
        {
          "name": "Jared Goff",
          "pos": "QB",
          "team": "DET",
          "year": 2024,
          "val": 4629,
          "tier": "high",
          "note": "72.4% completion rate in 15-win season"
        },
        {
          "name": "Tua Tagovailoa",
          "pos": "QB",
          "team": "MIA",
          "year": 2023,
          "val": 4624,
          "tier": "high",
          "note": "2023 NFL passing yards champion"
        },
        {
          "name": "Jared Goff",
          "pos": "QB",
          "team": "DET",
          "year": 2023,
          "val": 4575,
          "tier": "mid",
          "note": "Led Lions to NFC Championship Game"
        },
        {
          "name": "Jared Goff",
          "pos": "QB",
          "team": "DET",
          "year": 2025,
          "val": 4564,
          "tier": "mid",
          "note": "Third straight 4,500+ yard season"
        },
        {
          "name": "Dak Prescott",
          "pos": "QB",
          "team": "DAL",
          "year": 2025,
          "val": 4552,
          "tier": "mid",
          "note": "30 passing TDs in 2025"
        },
        {
          "name": "Dak Prescott",
          "pos": "QB",
          "team": "DAL",
          "year": 2023,
          "val": 4516,
          "tier": "mid",
          "note": "2023 NFL MVP runner-up"
        },
        {
          "name": "Baker Mayfield",
          "pos": "QB",
          "team": "TB",
          "year": 2024,
          "val": 4500,
          "tier": "mid",
          "note": "4,500 yards on the nose + 41 TDs"
        },
        {
          "name": "Drake Maye",
          "pos": "QB",
          "team": "NE",
          "year": 2025,
          "val": 4394,
          "tier": "mid",
          "note": "Huge Year 2 leap in New England"
        },
        {
          "name": "Geno Smith",
          "pos": "QB",
          "team": "SEA",
          "year": 2024,
          "val": 4320,
          "tier": "mid",
          "note": "407 completions for Seattle"
        },
        {
          "name": "Josh Allen",
          "pos": "QB",
          "team": "BUF",
          "year": 2023,
          "val": 4306,
          "tier": "mid",
          "note": "4,306 passing + 15 rushing TDs"
        },
        {
          "name": "Patrick Mahomes",
          "pos": "QB",
          "team": "KC",
          "year": 2023,
          "val": 4183,
          "tier": "mid",
          "note": "Super Bowl LVIII champion"
        },
        {
          "name": "Lamar Jackson",
          "pos": "QB",
          "team": "BAL",
          "year": 2024,
          "val": 4172,
          "tier": "mid",
          "note": "Career-high passing yards + 41 TDs"
        },
        {
          "name": "Sam Darnold",
          "pos": "QB",
          "team": "SEA",
          "year": 2025,
          "val": 4048,
          "tier": "mid",
          "note": "4K yards in first Seattle season"
        },
        {
          "name": "Baker Mayfield",
          "pos": "QB",
          "team": "TB",
          "year": 2023,
          "val": 4044,
          "tier": "mid",
          "note": "Pro Bowl revival in Tampa Bay"
        },
        {
          "name": "Justin Herbert",
          "pos": "QB",
          "team": "LAC",
          "year": 2024,
          "val": 3870,
          "tier": "mid",
          "note": "Threw only 3 interceptions all year"
        },
        {
          "name": "Jalen Hurts",
          "pos": "QB",
          "team": "PHI",
          "year": 2023,
          "val": 3858,
          "tier": "mid",
          "note": "Career-high passing yardage"
        },
        {
          "name": "Matthew Stafford",
          "pos": "QB",
          "team": "LAR",
          "year": 2024,
          "val": 3762,
          "tier": "low",
          "note": "Guided Rams to NFC West crown"
        },
        {
          "name": "Justin Herbert",
          "pos": "QB",
          "team": "LAC",
          "year": 2025,
          "val": 3727,
          "tier": "low",
          "note": "26 TDs in 2025"
        },
        {
          "name": "Caleb Williams",
          "pos": "QB",
          "team": "CHI",
          "year": 2024,
          "val": 3541,
          "tier": "low",
          "note": "Rookie season in Chicago"
        },
        {
          "name": "Jordan Love",
          "pos": "QB",
          "team": "GB",
          "year": 2025,
          "val": 3381,
          "tier": "low",
          "note": "Green Bay's franchise QB"
        },
        {
          "name": "Cam Ward",
          "pos": "QB",
          "team": "TEN",
          "year": 2025,
          "val": 3169,
          "tier": "low",
          "note": "Titans rookie QB1 campaign"
        },
        {
          "name": "Russell Wilson",
          "pos": "QB",
          "team": "DEN",
          "year": 2023,
          "val": 3070,
          "tier": "low",
          "note": "Final season in Denver"
        },
        {
          "name": "Bryce Young",
          "pos": "QB",
          "team": "CAR",
          "year": 2025,
          "val": 3011,
          "tier": "low",
          "note": "First 3,000-yard NFL season"
        },
        {
          "name": "Tua Tagovailoa",
          "pos": "QB",
          "team": "MIA",
          "year": 2024,
          "val": 2867,
          "tier": "low",
          "note": "Missed time with injury in 2024"
        },
        {
          "name": "Tyler Shough",
          "pos": "QB",
          "team": "NO",
          "year": 2025,
          "val": 2384,
          "tier": "low",
          "note": "Rookie starting stint in New Orleans"
        },
        {
          "name": "Derek Carr",
          "pos": "QB",
          "team": "NO",
          "year": 2024,
          "val": 2145,
          "tier": "low",
          "note": "10 starts before injury"
        },
        {
          "name": "Steve McNair",
          "pos": "QB",
          "team": "TEN",
          "year": 2003,
          "val": 3215,
          "tier": "low",
          "note": "2003 NFL Co-MVP with the Titans"
        }
      ]
    },
    {
      "id": "pass_td",
      "name": "Passing TDs",
      "shortName": "Pass TD",
      "unit": "TD",
      "target": 120,
      "players": [
        {
          "name": "Peyton Manning",
          "pos": "QB",
          "team": "DEN",
          "year": 2013,
          "val": 55,
          "tier": "high",
          "note": "All-time NFL single-season TD record"
        },
        {
          "name": "Tom Brady",
          "pos": "QB",
          "team": "NE",
          "year": 2007,
          "val": 50,
          "tier": "high",
          "note": "First 50-TD season in NFL history"
        },
        {
          "name": "Peyton Manning",
          "pos": "QB",
          "team": "IND",
          "year": 2004,
          "val": 49,
          "tier": "high",
          "note": "Broke Marino's 20-year-old mark"
        },
        {
          "name": "Dan Marino",
          "pos": "QB",
          "team": "MIA",
          "year": 1984,
          "val": 48,
          "tier": "high",
          "note": "Sophomore MVP air raid"
        },
        {
          "name": "Drew Brees",
          "pos": "QB",
          "team": "NO",
          "year": 2011,
          "val": 46,
          "tier": "high",
          "note": "5,476 yards & 46 TDs"
        },
        {
          "name": "Matthew Stafford",
          "pos": "QB",
          "team": "LAR",
          "year": 2025,
          "val": 46,
          "tier": "high",
          "note": "2025 NFL passing TD champion"
        },
        {
          "name": "Joe Burrow",
          "pos": "QB",
          "team": "CIN",
          "year": 2024,
          "val": 43,
          "tier": "high",
          "note": "2024 NFL passing TD champion"
        },
        {
          "name": "Baker Mayfield",
          "pos": "QB",
          "team": "TB",
          "year": 2024,
          "val": 41,
          "tier": "high",
          "note": "Career-high 41 TDs in Tampa Bay"
        },
        {
          "name": "Lamar Jackson",
          "pos": "QB",
          "team": "BAL",
          "year": 2024,
          "val": 41,
          "tier": "high",
          "note": "41 TDs to only 4 interceptions"
        },
        {
          "name": "Jared Goff",
          "pos": "QB",
          "team": "DET",
          "year": 2024,
          "val": 37,
          "tier": "mid",
          "note": "Career-high TD season in Detroit"
        },
        {
          "name": "Sam Darnold",
          "pos": "QB",
          "team": "MIN",
          "year": 2024,
          "val": 35,
          "tier": "mid",
          "note": "Pro Bowl breakout in Minnesota"
        },
        {
          "name": "Jared Goff",
          "pos": "QB",
          "team": "DET",
          "year": 2025,
          "val": 34,
          "tier": "mid",
          "note": "Runner-up in 2025 passing TDs"
        },
        {
          "name": "Drake Maye",
          "pos": "QB",
          "team": "NE",
          "year": 2025,
          "val": 31,
          "tier": "mid",
          "note": "31 TDs in Year 2 with New England"
        },
        {
          "name": "Dak Prescott",
          "pos": "QB",
          "team": "DAL",
          "year": 2025,
          "val": 30,
          "tier": "mid",
          "note": "30 TDs & 4,552 yards in 2025"
        },
        {
          "name": "Aaron Rodgers",
          "pos": "QB",
          "team": "NYJ",
          "year": 2024,
          "val": 28,
          "tier": "mid",
          "note": "Full season under center for NYJ"
        },
        {
          "name": "Caleb Williams",
          "pos": "QB",
          "team": "CHI",
          "year": 2025,
          "val": 27,
          "tier": "mid",
          "note": "Second-year jump in Chicago"
        },
        {
          "name": "Justin Herbert",
          "pos": "QB",
          "team": "LAC",
          "year": 2025,
          "val": 26,
          "tier": "low",
          "note": "Steady red-zone production in LA"
        },
        {
          "name": "Jayden Daniels",
          "pos": "QB",
          "team": "WSH",
          "year": 2024,
          "val": 25,
          "tier": "low",
          "note": "2024 Offensive Rookie of the Year"
        },
        {
          "name": "Josh Allen",
          "pos": "QB",
          "team": "BUF",
          "year": 2025,
          "val": 25,
          "tier": "low",
          "note": "Paired with big rushing TD volume"
        },
        {
          "name": "Sam Darnold",
          "pos": "QB",
          "team": "SEA",
          "year": 2025,
          "val": 25,
          "tier": "low",
          "note": "First season in Seattle"
        },
        {
          "name": "Aaron Rodgers",
          "pos": "QB",
          "team": "PIT",
          "year": 2025,
          "val": 24,
          "tier": "low",
          "note": "Veteran campaign in Pittsburgh"
        },
        {
          "name": "Lamar Jackson",
          "pos": "QB",
          "team": "BAL",
          "year": 2025,
          "val": 21,
          "tier": "low",
          "note": "2025 passing TD output"
        },
        {
          "name": "Brock Purdy",
          "pos": "QB",
          "team": "SF",
          "year": 2024,
          "val": 20,
          "tier": "low",
          "note": "Injury-hit 49ers offense in 2024"
        },
        {
          "name": "Matthew Stafford",
          "pos": "QB",
          "team": "LAR",
          "year": 2024,
          "val": 20,
          "tier": "low",
          "note": "20 TDs before exploding for 46 in 2025"
        },
        {
          "name": "C.J. Stroud",
          "pos": "QB",
          "team": "HOU",
          "year": 2025,
          "val": 19,
          "tier": "low",
          "note": "2025 passing TD total"
        },
        {
          "name": "Jalen Hurts",
          "pos": "QB",
          "team": "PHI",
          "year": 2024,
          "val": 18,
          "tier": "low",
          "note": "Run-heavy Super Bowl LIX champions"
        },
        {
          "name": "Steve McNair",
          "pos": "QB",
          "team": "TEN",
          "year": 2003,
          "val": 24,
          "tier": "low",
          "note": "2003 NFL Co-MVP with the Titans"
        },
        {
          "name": "Trevor Lawrence",
          "pos": "QB",
          "team": "JAX",
          "year": 2025,
          "val": 29,
          "tier": "mid",
          "note": "29 passing TDs in 2025"
        }
      ]
    },
    {
      "id": "rec",
      "name": "Receptions",
      "shortName": "Rec",
      "unit": "rec",
      "target": 360,
      "players": [
        {
          "name": "Michael Thomas",
          "pos": "WR",
          "team": "NO",
          "year": 2019,
          "val": 149,
          "tier": "high",
          "note": "All-time NFL single-season reception record"
        },
        {
          "name": "Marvin Harrison",
          "pos": "WR",
          "team": "IND",
          "year": 2002,
          "val": 143,
          "tier": "high",
          "note": "Held the NFL record for 17 seasons"
        },
        {
          "name": "Antonio Brown",
          "pos": "WR",
          "team": "PIT",
          "year": 2015,
          "val": 136,
          "tier": "high",
          "note": "1,834 yards on 136 receptions"
        },
        {
          "name": "Puka Nacua",
          "pos": "WR",
          "team": "LAR",
          "year": 2025,
          "val": 129,
          "tier": "high",
          "note": "2025 NFL receptions leader"
        },
        {
          "name": "Ja'Marr Chase",
          "pos": "WR",
          "team": "CIN",
          "year": 2024,
          "val": 127,
          "tier": "high",
          "note": "2024 Receiving Triple Crown"
        },
        {
          "name": "Trey McBride",
          "pos": "TE",
          "team": "ARI",
          "year": 2025,
          "val": 126,
          "tier": "high",
          "note": "Monster tight end catch volume in 2025"
        },
        {
          "name": "Michael Thomas",
          "pos": "WR",
          "team": "NO",
          "year": 2018,
          "val": 125,
          "tier": "high",
          "note": "Led NFL in catches in back-to-back years"
        },
        {
          "name": "Ja'Marr Chase",
          "pos": "WR",
          "team": "CIN",
          "year": 2025,
          "val": 125,
          "tier": "high",
          "note": "Back-to-back 125+ catch campaigns"
        },
        {
          "name": "Jaxon Smith-Njigba",
          "pos": "WR",
          "team": "SEA",
          "year": 2025,
          "val": 119,
          "tier": "high",
          "note": "1,793 yards on 119 catches"
        },
        {
          "name": "Amon-Ra St. Brown",
          "pos": "WR",
          "team": "DET",
          "year": 2024,
          "val": 115,
          "tier": "mid",
          "note": "PPR cheat code in Detroit"
        },
        {
          "name": "Justin Jefferson",
          "pos": "WR",
          "team": "MIN",
          "year": 2024,
          "val": 103,
          "tier": "mid",
          "note": "1,533 yards on 103 grabs"
        },
        {
          "name": "CeeDee Lamb",
          "pos": "WR",
          "team": "DAL",
          "year": 2024,
          "val": 101,
          "tier": "mid",
          "note": "Fourth straight 1,000+ yd season"
        },
        {
          "name": "Jaxon Smith-Njigba",
          "pos": "WR",
          "team": "SEA",
          "year": 2024,
          "val": 100,
          "tier": "mid",
          "note": "Breakout 100-catch sophomore year"
        },
        {
          "name": "George Pickens",
          "pos": "WR",
          "team": "DAL",
          "year": 2025,
          "val": 93,
          "tier": "mid",
          "note": "93 grabs for 1,429 yards in Dallas"
        },
        {
          "name": "Brian Thomas Jr.",
          "pos": "WR",
          "team": "JAX",
          "year": 2024,
          "val": 87,
          "tier": "mid",
          "note": "1,282 yards as a rookie WR1"
        },
        {
          "name": "Michael Pittman Jr.",
          "pos": "WR",
          "team": "IND",
          "year": 2025,
          "val": 80,
          "tier": "low",
          "note": "Colts reliable possession target"
        },
        {
          "name": "Mike Evans",
          "pos": "WR",
          "team": "TB",
          "year": 2024,
          "val": 74,
          "tier": "low",
          "note": "11th straight 1,000-yard season"
        },
        {
          "name": "Tee Higgins",
          "pos": "WR",
          "team": "CIN",
          "year": 2024,
          "val": 73,
          "tier": "low",
          "note": "10 TDs in 12 games for Cincinnati"
        },
        {
          "name": "Tetairoa McMillan",
          "pos": "WR",
          "team": "CAR",
          "year": 2025,
          "val": 70,
          "tier": "low",
          "note": "Rookie WR1 in Carolina"
        },
        {
          "name": "A.J. Brown",
          "pos": "WR",
          "team": "PHI",
          "year": 2024,
          "val": 67,
          "tier": "low",
          "note": "1,079 yards on just 67 grabs"
        },
        {
          "name": "Jameson Williams",
          "pos": "WR",
          "team": "DET",
          "year": 2025,
          "val": 65,
          "tier": "low",
          "note": "Big-play field stretcher in Detroit"
        },
        {
          "name": "Emeka Egbuka",
          "pos": "WR",
          "team": "TB",
          "year": 2025,
          "val": 63,
          "tier": "low",
          "note": "Rookie slot threat in Tampa"
        },
        {
          "name": "Parker Washington",
          "pos": "WR",
          "team": "JAX",
          "year": 2025,
          "val": 58,
          "tier": "low",
          "note": "Jaguars slot target in 2025"
        },
        {
          "name": "Brock Bowers",
          "pos": "TE",
          "team": "LV",
          "year": 2024,
          "val": 112,
          "tier": "mid",
          "note": "NFL rookie TE reception record (112 catches)"
        }
      ]
    },
    {
      "id": "rush_td",
      "name": "Rushing TDs",
      "shortName": "Rush TD",
      "unit": "TD",
      "target": 60,
      "players": [
        {
          "name": "LaDainian Tomlinson",
          "pos": "RB",
          "team": "SD",
          "year": 2006,
          "val": 28,
          "tier": "high",
          "note": "All-time NFL single-season rushing TD record"
        },
        {
          "name": "Priest Holmes",
          "pos": "RB",
          "team": "KC",
          "year": 2003,
          "val": 27,
          "tier": "high",
          "note": "Chiefs red-zone legend"
        },
        {
          "name": "Shaun Alexander",
          "pos": "RB",
          "team": "SEA",
          "year": 2005,
          "val": 27,
          "tier": "high",
          "note": "2005 NFL MVP"
        },
        {
          "name": "Emmitt Smith",
          "pos": "RB",
          "team": "DAL",
          "year": 1995,
          "val": 25,
          "tier": "high",
          "note": "Super Bowl XXX champion"
        },
        {
          "name": "Jonathan Taylor",
          "pos": "RB",
          "team": "IND",
          "year": 2025,
          "val": 18,
          "tier": "high",
          "note": "2025 NFL rushing TD leader"
        },
        {
          "name": "Derrick Henry",
          "pos": "RB",
          "team": "BAL",
          "year": 2024,
          "val": 16,
          "tier": "high",
          "note": "1,921 yards & 16 TDs in Baltimore"
        },
        {
          "name": "Josh Jacobs",
          "pos": "RB",
          "team": "GB",
          "year": 2024,
          "val": 15,
          "tier": "mid",
          "note": "Debut season in Green Bay"
        },
        {
          "name": "Bijan Robinson",
          "pos": "RB",
          "team": "ATL",
          "year": 2024,
          "val": 14,
          "tier": "mid",
          "note": "1,456 yards & 14 rushing TDs"
        },
        {
          "name": "Saquon Barkley",
          "pos": "RB",
          "team": "PHI",
          "year": 2024,
          "val": 13,
          "tier": "mid",
          "note": "2,005-yard OPOY campaign"
        },
        {
          "name": "James Cook III",
          "pos": "RB",
          "team": "BUF",
          "year": 2025,
          "val": 12,
          "tier": "mid",
          "note": "2025 NFL rushing yards champion"
        },
        {
          "name": "Jonathan Taylor",
          "pos": "RB",
          "team": "IND",
          "year": 2024,
          "val": 11,
          "tier": "mid",
          "note": "1,431 yards in 14 games"
        },
        {
          "name": "Kyren Williams",
          "pos": "RB",
          "team": "LAR",
          "year": 2025,
          "val": 10,
          "tier": "mid",
          "note": "Rams goal-line staple"
        },
        {
          "name": "Christian McCaffrey",
          "pos": "RB",
          "team": "SF",
          "year": 2025,
          "val": 10,
          "tier": "mid",
          "note": "2025 bounce-back season"
        },
        {
          "name": "J.K. Dobbins",
          "pos": "RB",
          "team": "LAC",
          "year": 2024,
          "val": 9,
          "tier": "low",
          "note": "Comeback season with the Chargers"
        },
        {
          "name": "Bijan Robinson",
          "pos": "RB",
          "team": "ATL",
          "year": 2025,
          "val": 7,
          "tier": "low",
          "note": "1,478 yards with lower TD luck"
        },
        {
          "name": "Travis Etienne Jr.",
          "pos": "RB",
          "team": "JAX",
          "year": 2025,
          "val": 7,
          "tier": "low",
          "note": "Jaguars primary ballcarrier"
        },
        {
          "name": "Chase Brown",
          "pos": "RB",
          "team": "CIN",
          "year": 2024,
          "val": 7,
          "tier": "low",
          "note": "Breakout Bengals RB1"
        },
        {
          "name": "Jaylen Warren",
          "pos": "RB",
          "team": "PIT",
          "year": 2025,
          "val": 6,
          "tier": "low",
          "note": "Steelers sparkplug runner"
        },
        {
          "name": "Aaron Jones Sr.",
          "pos": "RB",
          "team": "MIN",
          "year": 2024,
          "val": 5,
          "tier": "low",
          "note": "First year in Minnesota"
        },
        {
          "name": "Breece Hall",
          "pos": "RB",
          "team": "NYJ",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "Jets lead back in 2025"
        },
        {
          "name": "J.K. Dobbins",
          "pos": "RB",
          "team": "DEN",
          "year": 2025,
          "val": 4,
          "tier": "low",
          "note": "Broncos backfield committee"
        },
        {
          "name": "Eddie George",
          "pos": "RB",
          "team": "TEN",
          "year": 2000,
          "val": 14,
          "tier": "mid",
          "note": "14 rushing TDs in 2000"
        },
        {
          "name": "Derrick Henry",
          "pos": "RB",
          "team": "TEN",
          "year": 2020,
          "val": 17,
          "tier": "high",
          "note": "NFL-best 17 rushing TDs in his 2,027-yard season"
        },
        {
          "name": "Chris Johnson",
          "pos": "RB",
          "team": "TEN",
          "year": 2009,
          "val": 14,
          "tier": "mid",
          "note": "14 rushing TDs in the CJ2K season"
        }
      ]
    }
  ]
};
