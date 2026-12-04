// Dataset for KCET Colleges, Cutoffs, Categories, and Branches

export const CATEGORIES = [
  {
    "id": "GM",
    "name": "General Merit (GM)"
  },
  {
    "id": "1G",
    "name": "Category 1 General (1G)"
  },
  {
    "id": "2AG",
    "name": "Category 2A General (2AG)"
  },
  {
    "id": "2BG",
    "name": "Category 2B General (2BG)"
  },
  {
    "id": "3AG",
    "name": "Category 3A General (3AG)"
  },
  {
    "id": "3BG",
    "name": "Category 3B General (3BG)"
  },
  {
    "id": "SCG",
    "name": "Scheduled Caste General (SCG)"
  },
  {
    "id": "STG",
    "name": "Scheduled Tribe General (STG)"
  },
  {
    "id": "GMR",
    "name": "General Merit Rural (GMR)"
  },
  {
    "id": "GMK",
    "name": "General Merit Kannada (GMK)"
  },
  {
    "id": "SNQ",
    "name": "Supernumerary Quota (SNQ)"
  }
];

export const BRANCHES = [
  {
    "code": "CS",
    "name": "Computer Science & Engineering",
    "icon": "💻"
  },
  {
    "code": "AI",
    "name": "Artificial Intelligence & Machine Learning",
    "icon": "🤖"
  },
  {
    "code": "DS",
    "name": "Computer Science (Data Science)",
    "icon": "📊"
  },
  {
    "code": "IS",
    "name": "Information Science & Engineering",
    "icon": "🌐"
  },
  {
    "code": "EC",
    "name": "Electronics & Communication Engineering",
    "icon": "⚡"
  },
  {
    "code": "EE",
    "name": "Electrical & Electronics Engineering",
    "icon": "🔌"
  },
  {
    "code": "ME",
    "name": "Mechanical Engineering",
    "icon": "⚙️"
  },
  {
    "code": "CV",
    "name": "Civil Engineering",
    "icon": "🏗️"
  },
  {
    "code": "BT",
    "name": "Biotechnology Engineering",
    "icon": "🧬"
  },
  {
    "code": "CY",
    "name": "Cyber Security",
    "icon": "🛡️"
  },
  {
    "code": "RO",
    "name": "Robotics & Automation",
    "icon": "🦾"
  },
  {
    "code": "AE",
    "name": "Aeronautical Engineering",
    "icon": "✈️"
  }
];

export const LOCATIONS = [
  "All Regions",
  "Bengaluru",
  "Mysuru",
  "Mangaluru",
  "Hubballi-Dharwad",
  "Tumakuru",
  "Hassan",
  "Bagalkot",
  "Shivamogga",
  "Belagavi",
  "Davanagere",
  "Mandya",
  "Bidar",
  "Vijayapura",
  "Ballari",
  "Kalaburagi",
  "Yadgir",
  "Gadag",
  "Ramanagara",
  "Karwar",
  "Bhatkal",
  "Nitte",
  "Moodabidri",
  "Chamarajanagar",
  "Chikmagalur",
  "Kolar",
  "Chikkaballapur",
  "Hosapete"
];

export const COLLEGES = [
  {
    "id": "E001",
    "code": "E001",
    "name": "RV College of Engineering (RVCE)",
    "location": "Bengaluru",
    "established": 1963,
    "type": "Autonomous / Private",
    "nirf": 89,
    "naac": "A+",
    "avgPackage": "18.5 LPA",
    "highestPackage": "62.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹12,00,000 / yr",
    "campusSize": "51 Acres",
    "facilities": [
      "Wi-Fi Campus",
      "Advanced Robotics Lab",
      "Hostel",
      "Center for Cognitive Studies",
      "Sports Complex"
    ],
    "website": "https://rvce.edu.in",
    "phone": "080-68188100",
    "email": "principal@rvce.edu.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 320,
          "2AG": 710,
          "3AG": 450,
          "SCG": 3400,
          "STG": 4100,
          "SNQ": 180,
          "GMK": 356,
          "GMR": 384,
          "1G": 527,
          "3BG": 481,
          "2BG": 786
        },
        "round2": {
          "GM": 395,
          "2AG": 840,
          "3AG": 530,
          "SCG": 3850,
          "STG": 4600,
          "GMK": 452,
          "GMR": 470,
          "1G": 633,
          "3BG": 581,
          "2BG": 910
        },
        "history": {
          "2023": 290,
          "2024": 310,
          "2025": 320
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 580,
          "2AG": 1150,
          "3AG": 820,
          "SCG": 5200,
          "STG": 6400,
          "SNQ": 320,
          "GMK": 649,
          "GMR": 675,
          "1G": 883,
          "3BG": 887,
          "2BG": 1248
        },
        "round2": {
          "GM": 690,
          "2AG": 1300,
          "3AG": 950,
          "SCG": 5800,
          "STG": 7100,
          "GMK": 771,
          "GMR": 817,
          "1G": 1018,
          "3BG": 1036,
          "2BG": 1380
        },
        "history": {
          "2023": 510,
          "2024": 550,
          "2025": 580
        }
      },
      {
        "branch": "DS",
        "round1": {
          "GM": 720,
          "2AG": 1420,
          "3AG": 980,
          "SCG": 6100,
          "STG": 7500,
          "SNQ": 410,
          "GMK": 813,
          "GMR": 862,
          "1G": 1039,
          "3BG": 1074,
          "2BG": 1544
        },
        "round2": {
          "GM": 840,
          "2AG": 1600,
          "3AG": 1100,
          "SCG": 6700,
          "STG": 8200,
          "GMK": 973,
          "GMR": 1006,
          "1G": 1235,
          "3BG": 1217,
          "2BG": 1720
        },
        "history": {
          "2023": 650,
          "2024": 690,
          "2025": 720
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 850,
          "2AG": 1680,
          "3AG": 1180,
          "SCG": 6900,
          "STG": 8300,
          "SNQ": 520,
          "GMK": 953,
          "GMR": 995,
          "1G": 1285,
          "3BG": 1275,
          "2BG": 1849
        },
        "round2": {
          "GM": 990,
          "2AG": 1890,
          "3AG": 1350,
          "SCG": 7450,
          "STG": 9100,
          "GMK": 1135,
          "GMR": 1139,
          "1G": 1458,
          "3BG": 1430,
          "2BG": 1995
        },
        "history": {
          "2023": 790,
          "2024": 820,
          "2025": 850
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 1450,
          "2AG": 2850,
          "3AG": 1950,
          "SCG": 11200,
          "STG": 13500,
          "SNQ": 890,
          "GMK": 1686,
          "GMR": 1668,
          "1G": 2146,
          "3BG": 2074,
          "2BG": 3028
        },
        "round2": {
          "GM": 1720,
          "2AG": 3200,
          "3AG": 2250,
          "SCG": 12600,
          "STG": 14900,
          "GMK": 1919,
          "GMR": 2051,
          "1G": 2470,
          "3BG": 2388,
          "2BG": 3536
        },
        "history": {
          "2023": 1320,
          "2024": 1390,
          "2025": 1450
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 3400,
          "2AG": 6200,
          "3AG": 4500,
          "SCG": 21000,
          "STG": 24500,
          "SNQ": 2100,
          "GMK": 3953,
          "GMR": 3936,
          "1G": 4709,
          "3BG": 4837,
          "2BG": 6512
        },
        "round2": {
          "GM": 3950,
          "2AG": 7100,
          "3AG": 5200,
          "SCG": 23500,
          "STG": 27000,
          "GMK": 4539,
          "GMR": 4545,
          "1G": 5629,
          "3BG": 5700,
          "2BG": 7622
        },
        "history": {
          "2023": 3100,
          "2024": 3250,
          "2025": 3400
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 8900,
          "2AG": 15400,
          "3AG": 11200,
          "SCG": 45000,
          "STG": 52000,
          "SNQ": 5800,
          "GMK": 9932,
          "GMR": 10618,
          "1G": 11973,
          "3BG": 11994,
          "2BG": 16371
        },
        "round2": {
          "GM": 10400,
          "2AG": 17800,
          "3AG": 13100,
          "SCG": 49000,
          "STG": 56000,
          "GMK": 11837,
          "GMR": 12573,
          "1G": 14493,
          "3BG": 14551,
          "2BG": 19537
        },
        "history": {
          "2023": 8200,
          "2024": 8600,
          "2025": 8900
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 14200,
          "2AG": 24000,
          "3AG": 18500,
          "SCG": 62000,
          "STG": 71000,
          "SNQ": 9500,
          "GMK": 15981,
          "GMR": 16865,
          "1G": 19531,
          "3BG": 19839,
          "2BG": 26039
        },
        "round2": {
          "GM": 16500,
          "2AG": 27500,
          "3AG": 21000,
          "SCG": 68000,
          "STG": 78000,
          "GMK": 18484,
          "GMR": 19799,
          "1G": 22631,
          "3BG": 23002,
          "2BG": 29813
        },
        "history": {
          "2023": 13100,
          "2024": 13800,
          "2025": 14200
        }
      }
    ]
  },
  {
    "id": "E003",
    "code": "E003",
    "name": "BMS College of Engineering (BMSCE)",
    "location": "Bengaluru",
    "established": 1946,
    "type": "Autonomous / Govt Aided",
    "nirf": 95,
    "naac": "A++",
    "avgPackage": "11.8 LPA",
    "highestPackage": "50.0 LPA",
    "feeGovt": "₹98,400 / yr",
    "feeManagement": "₹9,50,000 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Heritage Campus",
      "Incubation Center",
      "Central Library",
      "Girls & Boys Hostel",
      "Auditorium"
    ],
    "website": "https://bmsce.ac.in",
    "phone": "080-26622130",
    "email": "principal@bmsce.ac.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 890,
          "2AG": 1750,
          "3AG": 1210,
          "SCG": 7200,
          "STG": 8900,
          "SNQ": 510,
          "GMK": 1012,
          "GMR": 1040,
          "1G": 1306,
          "3BG": 1316,
          "2BG": 1890
        },
        "round2": {
          "GM": 1050,
          "2AG": 2020,
          "3AG": 1410,
          "SCG": 8100,
          "STG": 9800,
          "GMK": 1221,
          "GMR": 1237,
          "1G": 1537,
          "3BG": 1548,
          "2BG": 2155
        },
        "history": {
          "2023": 810,
          "2024": 850,
          "2025": 890
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 1320,
          "2AG": 2450,
          "3AG": 1780,
          "SCG": 9500,
          "STG": 11400,
          "SNQ": 820,
          "GMK": 1470,
          "GMR": 1515,
          "1G": 1882,
          "3BG": 1918,
          "2BG": 2693
        },
        "round2": {
          "GM": 1540,
          "2AG": 2890,
          "3AG": 2050,
          "SCG": 10800,
          "STG": 12800,
          "GMK": 1742,
          "GMR": 1781,
          "1G": 2213,
          "3BG": 2185,
          "2BG": 3118
        },
        "history": {
          "2023": 1210,
          "2024": 1270,
          "2025": 1320
        }
      },
      {
        "branch": "DS",
        "round1": {
          "GM": 1650,
          "2AG": 3100,
          "3AG": 2200,
          "SCG": 11200,
          "STG": 13800,
          "SNQ": 1050,
          "GMK": 1884,
          "GMR": 1955,
          "1G": 2308,
          "3BG": 2354,
          "2BG": 3354
        },
        "round2": {
          "GM": 1890,
          "2AG": 3550,
          "3AG": 2540,
          "SCG": 12400,
          "STG": 15100,
          "GMK": 2153,
          "GMR": 2255,
          "1G": 2673,
          "3BG": 2735,
          "2BG": 3861
        },
        "history": {
          "2023": 1510,
          "2024": 1580,
          "2025": 1650
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 1980,
          "2AG": 3650,
          "3AG": 2680,
          "SCG": 12900,
          "STG": 15400,
          "SNQ": 1290,
          "GMK": 2240,
          "GMR": 2296,
          "1G": 2831,
          "3BG": 2814,
          "2BG": 3999
        },
        "round2": {
          "GM": 2250,
          "2AG": 4150,
          "3AG": 3050,
          "SCG": 14200,
          "STG": 17100,
          "GMK": 2538,
          "GMR": 2715,
          "1G": 3236,
          "3BG": 3392,
          "2BG": 4532
        },
        "history": {
          "2023": 1820,
          "2024": 1910,
          "2025": 1980
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 3200,
          "2AG": 5800,
          "3AG": 4100,
          "SCG": 19500,
          "STG": 23000,
          "SNQ": 2100,
          "GMK": 3515,
          "GMR": 3672,
          "1G": 4510,
          "3BG": 4393,
          "2BG": 6116
        },
        "round2": {
          "GM": 3750,
          "2AG": 6650,
          "3AG": 4800,
          "SCG": 21800,
          "STG": 25500,
          "GMK": 4161,
          "GMR": 4351,
          "1G": 5352,
          "3BG": 5133,
          "2BG": 6969
        },
        "history": {
          "2023": 2950,
          "2024": 3100,
          "2025": 3200
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 7500,
          "2AG": 13200,
          "3AG": 9800,
          "SCG": 38000,
          "STG": 44000,
          "SNQ": 4600,
          "GMK": 8481,
          "GMR": 8943,
          "1G": 10460,
          "3BG": 10512,
          "2BG": 14092
        },
        "round2": {
          "GM": 8650,
          "2AG": 15100,
          "3AG": 11300,
          "SCG": 42000,
          "STG": 49000,
          "GMK": 9853,
          "GMR": 10262,
          "1G": 11792,
          "3BG": 11849,
          "2BG": 16354
        },
        "history": {
          "2023": 7100,
          "2024": 7300,
          "2025": 7500
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 18500,
          "2AG": 29000,
          "3AG": 23500,
          "SCG": 68000,
          "STG": 79000,
          "SNQ": 11200,
          "GMK": 20462,
          "GMR": 21404,
          "1G": 24235,
          "3BG": 24925,
          "2BG": 31826
        },
        "round2": {
          "GM": 21200,
          "2AG": 33500,
          "3AG": 27000,
          "SCG": 75000,
          "STG": 86000,
          "GMK": 23243,
          "GMR": 25328,
          "1G": 27954,
          "3BG": 29779,
          "2BG": 37161
        },
        "history": {
          "2023": 17200,
          "2024": 17900,
          "2025": 18500
        }
      }
    ]
  },
  {
    "id": "E005",
    "code": "E005",
    "name": "MS Ramaiah Institute of Technology (MSRIT)",
    "location": "Bengaluru",
    "established": 1962,
    "type": "Autonomous / Private",
    "nirf": 78,
    "naac": "A+",
    "avgPackage": "12.2 LPA",
    "highestPackage": "55.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹10,50,000 / yr",
    "campusSize": "25 Acres",
    "facilities": [
      "Tech Parks",
      "Digital Library",
      "Sports Arena",
      "Research Centers",
      "Innovation Cell"
    ],
    "website": "https://msrit.edu",
    "phone": "080-23600822",
    "email": "principal@msrit.edu",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 1120,
          "2AG": 2100,
          "3AG": 1490,
          "SCG": 8400,
          "STG": 10200,
          "SNQ": 680,
          "GMK": 1273,
          "GMR": 1299,
          "1G": 1592,
          "3BG": 1632,
          "2BG": 2233
        },
        "round2": {
          "GM": 1310,
          "2AG": 2450,
          "3AG": 1720,
          "SCG": 9400,
          "STG": 11500,
          "GMK": 1480,
          "GMR": 1521,
          "1G": 1849,
          "3BG": 1858,
          "2BG": 2615
        },
        "history": {
          "2023": 1020,
          "2024": 1080,
          "2025": 1120
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 1580,
          "2AG": 2950,
          "3AG": 2100,
          "SCG": 10900,
          "STG": 13100,
          "SNQ": 980,
          "GMK": 1797,
          "GMR": 1868,
          "1G": 2223,
          "3BG": 2335,
          "2BG": 3210
        },
        "round2": {
          "GM": 1820,
          "2AG": 3400,
          "3AG": 2450,
          "SCG": 12200,
          "STG": 14700,
          "GMK": 2026,
          "GMR": 2094,
          "1G": 2541,
          "3BG": 2622,
          "2BG": 3586
        },
        "history": {
          "2023": 1450,
          "2024": 1510,
          "2025": 1580
        }
      },
      {
        "branch": "DS",
        "round1": {
          "GM": 1920,
          "2AG": 3580,
          "3AG": 2510,
          "SCG": 12800,
          "STG": 15200,
          "SNQ": 1210,
          "GMK": 2224,
          "GMR": 2205,
          "1G": 2695,
          "3BG": 2790,
          "2BG": 3952
        },
        "round2": {
          "GM": 2210,
          "2AG": 4100,
          "3AG": 2900,
          "SCG": 14100,
          "STG": 16900,
          "GMK": 2434,
          "GMR": 2626,
          "1G": 3146,
          "3BG": 3198,
          "2BG": 4306
        },
        "history": {
          "2023": 1780,
          "2024": 1850,
          "2025": 1920
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 2350,
          "2AG": 4300,
          "3AG": 3100,
          "SCG": 14500,
          "STG": 17600,
          "SNQ": 1520,
          "GMK": 2680,
          "GMR": 2825,
          "1G": 3234,
          "3BG": 3252,
          "2BG": 4687
        },
        "round2": {
          "GM": 2680,
          "2AG": 4900,
          "3AG": 3550,
          "SCG": 16000,
          "STG": 19200,
          "GMK": 2990,
          "GMR": 3240,
          "1G": 3836,
          "3BG": 3742,
          "2BG": 5148
        },
        "history": {
          "2023": 2180,
          "2024": 2260,
          "2025": 2350
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 4100,
          "2AG": 7200,
          "3AG": 5300,
          "SCG": 23500,
          "STG": 27800,
          "SNQ": 2600,
          "GMK": 4580,
          "GMR": 4907,
          "1G": 5649,
          "3BG": 5774,
          "2BG": 7830
        },
        "round2": {
          "GM": 4750,
          "2AG": 8200,
          "3AG": 6100,
          "SCG": 26100,
          "STG": 30500,
          "GMK": 5231,
          "GMR": 5562,
          "1G": 6568,
          "3BG": 6424,
          "2BG": 8667
        },
        "history": {
          "2023": 3850,
          "2024": 3980,
          "2025": 4100
        }
      }
    ]
  },
  {
    "id": "E008",
    "code": "E008",
    "name": "PES University (RR Campus)",
    "location": "Bengaluru",
    "established": 1972,
    "type": "Private University",
    "nirf": 101,
    "naac": "A+",
    "avgPackage": "13.5 LPA",
    "highestPackage": "65.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹11,00,000 / yr",
    "campusSize": "30 Acres",
    "facilities": [
      "Supercomputing Lab",
      "Incubation Hub",
      "Indoor Sports Complex",
      "Air-conditioned Classrooms"
    ],
    "website": "https://pes.edu",
    "phone": "080-26721983",
    "email": "admissions@pes.edu",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 1350,
          "2AG": 2550,
          "3AG": 1820,
          "SCG": 9800,
          "STG": 11900,
          "SNQ": 850,
          "GMK": 1524,
          "GMR": 1585,
          "1G": 1973,
          "3BG": 1969,
          "2BG": 2759
        },
        "round2": {
          "GM": 1580,
          "2AG": 2980,
          "3AG": 2120,
          "SCG": 11100,
          "STG": 13400,
          "GMK": 1793,
          "GMR": 1874,
          "1G": 2221,
          "3BG": 2331,
          "2BG": 3284
        },
        "history": {
          "2023": 1220,
          "2024": 1290,
          "2025": 1350
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 1850,
          "2AG": 3450,
          "3AG": 2480,
          "SCG": 12800,
          "STG": 15400,
          "SNQ": 1190,
          "GMK": 2104,
          "GMR": 2204,
          "1G": 2634,
          "3BG": 2670,
          "2BG": 3790
        },
        "round2": {
          "GM": 2150,
          "2AG": 3950,
          "3AG": 2850,
          "SCG": 14200,
          "STG": 17200,
          "GMK": 2369,
          "GMR": 2470,
          "1G": 3045,
          "3BG": 3043,
          "2BG": 4215
        },
        "history": {
          "2023": 1690,
          "2024": 1770,
          "2025": 1850
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 4800,
          "2AG": 8400,
          "3AG": 6200,
          "SCG": 26500,
          "STG": 31200,
          "SNQ": 3100,
          "GMK": 5556,
          "GMR": 5679,
          "1G": 6415,
          "3BG": 6535,
          "2BG": 9284
        },
        "round2": {
          "GM": 5550,
          "2AG": 9600,
          "3AG": 7100,
          "SCG": 29500,
          "STG": 34800,
          "GMK": 6165,
          "GMR": 6473,
          "1G": 7591,
          "3BG": 7733,
          "2BG": 10226
        },
        "history": {
          "2023": 4400,
          "2024": 4620,
          "2025": 4800
        }
      }
    ]
  },
  {
    "id": "E009",
    "code": "E009",
    "name": "Bangalore Institute of Technology (BIT)",
    "location": "Bengaluru",
    "established": 1979,
    "type": "Autonomous / Private",
    "nirf": 151,
    "naac": "A",
    "avgPackage": "8.2 LPA",
    "highestPackage": "38.0 LPA",
    "feeGovt": "₹98,400 / yr",
    "feeManagement": "₹6,50,000 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "City Heart Location",
      "Central Auditorium",
      "R&D Labs",
      "Library",
      "Hostel"
    ],
    "website": "https://bit-bangalore.edu.in",
    "phone": "080-26615865",
    "email": "principal@bit-bangalore.edu.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 3400,
          "2AG": 6100,
          "3AG": 4400,
          "SCG": 21500,
          "STG": 26000,
          "SNQ": 2100,
          "GMK": 3817,
          "GMR": 3992,
          "1G": 4735,
          "3BG": 4739,
          "2BG": 6558
        },
        "round2": {
          "GM": 3950,
          "2AG": 7050,
          "3AG": 5100,
          "SCG": 24200,
          "STG": 29100,
          "GMK": 4373,
          "GMR": 4666,
          "1G": 5642,
          "3BG": 5607,
          "2BG": 7690
        },
        "history": {
          "2023": 3100,
          "2024": 3250,
          "2025": 3400
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 4500,
          "2AG": 8100,
          "3AG": 5900,
          "SCG": 26800,
          "STG": 32000,
          "SNQ": 2900,
          "GMK": 5198,
          "GMR": 5286,
          "1G": 6162,
          "3BG": 6319,
          "2BG": 8968
        },
        "round2": {
          "GM": 5200,
          "2AG": 9200,
          "3AG": 6750,
          "SCG": 30100,
          "STG": 35800,
          "GMK": 6002,
          "GMR": 6212,
          "1G": 7279,
          "3BG": 7223,
          "2BG": 9807
        },
        "history": {
          "2023": 4100,
          "2024": 4300,
          "2025": 4500
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 5200,
          "2AG": 9400,
          "3AG": 6800,
          "SCG": 30500,
          "STG": 36200,
          "SNQ": 3400,
          "GMK": 5713,
          "GMR": 6217,
          "1G": 7428,
          "3BG": 7559,
          "2BG": 9848
        },
        "round2": {
          "GM": 6050,
          "2AG": 10700,
          "3AG": 7800,
          "SCG": 34200,
          "STG": 40500,
          "GMK": 6653,
          "GMR": 7219,
          "1G": 8390,
          "3BG": 8475,
          "2BG": 11427
        },
        "history": {
          "2023": 4800,
          "2024": 5000,
          "2025": 5200
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 9800,
          "2AG": 16800,
          "3AG": 12500,
          "SCG": 48000,
          "STG": 56000,
          "SNQ": 6400,
          "GMK": 11250,
          "GMR": 11276,
          "1G": 13018,
          "3BG": 13861,
          "2BG": 18053
        },
        "round2": {
          "GM": 11200,
          "2AG": 19200,
          "3AG": 14200,
          "SCG": 53500,
          "STG": 62000,
          "GMK": 12786,
          "GMR": 13085,
          "1G": 15268,
          "3BG": 15010,
          "2BG": 21182
        },
        "history": {
          "2023": 9100,
          "2024": 9450,
          "2025": 9800
        }
      }
    ]
  },
  {
    "id": "E030",
    "code": "E030",
    "name": "JSS Science and Technology University (SJCE)",
    "location": "Mysuru",
    "established": 1963,
    "type": "University / Govt Aided",
    "nirf": 120,
    "naac": "A+",
    "avgPackage": "10.5 LPA",
    "highestPackage": "46.0 LPA",
    "feeGovt": "₹98,400 / yr",
    "feeManagement": "₹7,50,000 / yr",
    "campusSize": "102 Acres",
    "facilities": [
      "Lush Green Campus",
      "STEP Incubation Center",
      "Robotics Lab",
      "Hostels",
      "Sports Ground"
    ],
    "website": "https://jssstuniv.in",
    "phone": "0821-2548285",
    "email": "principal@sjce.ac.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 2400,
          "2AG": 4500,
          "3AG": 3200,
          "SCG": 16500,
          "STG": 19800,
          "SNQ": 1500,
          "GMK": 2780,
          "GMR": 2784,
          "1G": 3479,
          "3BG": 3462,
          "2BG": 4790
        },
        "round2": {
          "GM": 2800,
          "2AG": 5150,
          "3AG": 3700,
          "SCG": 18500,
          "STG": 22100,
          "GMK": 3171,
          "GMR": 3294,
          "1G": 4021,
          "3BG": 4028,
          "2BG": 5461
        },
        "history": {
          "2023": 2150,
          "2024": 2280,
          "2025": 2400
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 3400,
          "2AG": 6200,
          "3AG": 4500,
          "SCG": 21000,
          "STG": 25200,
          "SNQ": 2200,
          "GMK": 3734,
          "GMR": 4055,
          "1G": 4863,
          "3BG": 4845,
          "2BG": 6871
        },
        "round2": {
          "GM": 3950,
          "2AG": 7100,
          "3AG": 5200,
          "SCG": 23600,
          "STG": 28400,
          "GMK": 4406,
          "GMR": 4699,
          "1G": 5686,
          "3BG": 5461,
          "2BG": 7485
        },
        "history": {
          "2023": 3100,
          "2024": 3250,
          "2025": 3400
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 4100,
          "2AG": 7400,
          "3AG": 5300,
          "SCG": 24500,
          "STG": 29500,
          "SNQ": 2700,
          "GMK": 4537,
          "GMR": 4888,
          "1G": 5815,
          "3BG": 5645,
          "2BG": 7987
        },
        "round2": {
          "GM": 4750,
          "2AG": 8450,
          "3AG": 6100,
          "SCG": 27800,
          "STG": 33100,
          "GMK": 5476,
          "GMR": 5611,
          "1G": 6420,
          "3BG": 6544,
          "2BG": 9075
        },
        "history": {
          "2023": 3750,
          "2024": 3920,
          "2025": 4100
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 7200,
          "2AG": 12800,
          "3AG": 9200,
          "SCG": 38000,
          "STG": 45000,
          "SNQ": 4700,
          "GMK": 8292,
          "GMR": 8304,
          "1G": 9732,
          "3BG": 9867,
          "2BG": 13838
        },
        "round2": {
          "GM": 8300,
          "2AG": 14600,
          "3AG": 10500,
          "SCG": 42500,
          "STG": 50500,
          "GMK": 9153,
          "GMR": 9878,
          "1G": 11217,
          "3BG": 11379,
          "2BG": 16192
        },
        "history": {
          "2023": 6600,
          "2024": 6900,
          "2025": 7200
        }
      }
    ]
  },
  {
    "id": "E031",
    "code": "E031",
    "name": "The National Institute of Engineering (NIE)",
    "location": "Mysuru",
    "established": 1946,
    "type": "Autonomous / Govt Aided",
    "nirf": 135,
    "naac": "A",
    "avgPackage": "9.4 LPA",
    "highestPackage": "44.0 LPA",
    "feeGovt": "₹98,400 / yr",
    "feeManagement": "₹6,80,000 / yr",
    "campusSize": "25 Acres",
    "facilities": [
      "Renewable Energy Center",
      "Digital Labs",
      "Hostel",
      "Indoor Games Arena"
    ],
    "website": "https://nie.ac.in",
    "phone": "0821-2480478",
    "email": "principal@nie.ac.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 3800,
          "2AG": 6900,
          "3AG": 5100,
          "SCG": 23000,
          "STG": 27500,
          "SNQ": 2400,
          "GMK": 4167,
          "GMR": 4518,
          "1G": 5284,
          "3BG": 5444,
          "2BG": 7461
        },
        "round2": {
          "GM": 4400,
          "2AG": 7850,
          "3AG": 5800,
          "SCG": 25800,
          "STG": 30900,
          "GMK": 4903,
          "GMR": 5299,
          "1G": 6290,
          "3BG": 6278,
          "2BG": 8662
        },
        "history": {
          "2023": 3450,
          "2024": 3620,
          "2025": 3800
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 5100,
          "2AG": 9100,
          "3AG": 6700,
          "SCG": 29500,
          "STG": 35000,
          "SNQ": 3300,
          "GMK": 5820,
          "GMR": 5884,
          "1G": 7220,
          "3BG": 7313,
          "2BG": 9972
        },
        "round2": {
          "GM": 5850,
          "2AG": 10300,
          "3AG": 7650,
          "SCG": 33100,
          "STG": 39200,
          "GMK": 6739,
          "GMR": 6728,
          "1G": 7874,
          "3BG": 8260,
          "2BG": 11449
        },
        "history": {
          "2023": 4650,
          "2024": 4880,
          "2025": 5100
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 10200,
          "2AG": 17600,
          "3AG": 13100,
          "SCG": 51000,
          "STG": 59000,
          "SNQ": 6800,
          "GMK": 11308,
          "GMR": 11678,
          "1G": 13651,
          "3BG": 14479,
          "2BG": 18822
        },
        "round2": {
          "GM": 11700,
          "2AG": 20100,
          "3AG": 14900,
          "SCG": 56800,
          "STG": 65500,
          "GMK": 12901,
          "GMR": 13921,
          "1G": 15758,
          "3BG": 16241,
          "2BG": 21881
        },
        "history": {
          "2023": 9400,
          "2024": 9800,
          "2025": 10200
        }
      }
    ]
  },
  {
    "id": "E056",
    "code": "E056",
    "name": "Dayananda Sagar College of Engineering (DSCE)",
    "location": "Bengaluru",
    "established": 1979,
    "type": "Autonomous / Private",
    "nirf": 140,
    "naac": "A",
    "avgPackage": "9.8 LPA",
    "highestPackage": "42.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹7,80,000 / yr",
    "campusSize": "29 Acres",
    "facilities": [
      "NVIDIA AI Center",
      "Innovation Center",
      "Multiple Cafeterias",
      "Hostels",
      "Sports Complex"
    ],
    "website": "https://dayanandasagar.edu",
    "phone": "080-26662226",
    "email": "admissions@dayanandasagar.edu",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 4100,
          "2AG": 7300,
          "3AG": 5400,
          "SCG": 24500,
          "STG": 29500,
          "SNQ": 2600,
          "GMK": 4650,
          "GMR": 4851,
          "1G": 5726,
          "3BG": 5987,
          "2BG": 7862
        },
        "round2": {
          "GM": 4750,
          "2AG": 8300,
          "3AG": 6150,
          "SCG": 27500,
          "STG": 33000,
          "GMK": 5411,
          "GMR": 5463,
          "1G": 6688,
          "3BG": 6627,
          "2BG": 8800
        },
        "history": {
          "2023": 3750,
          "2024": 3950,
          "2025": 4100
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 5400,
          "2AG": 9600,
          "3AG": 7100,
          "SCG": 31000,
          "STG": 37000,
          "SNQ": 3500,
          "GMK": 5969,
          "GMR": 6236,
          "1G": 7519,
          "3BG": 7558,
          "2BG": 10580
        },
        "round2": {
          "GM": 6200,
          "2AG": 10900,
          "3AG": 8100,
          "SCG": 34800,
          "STG": 41200,
          "GMK": 7002,
          "GMR": 7396,
          "1G": 8749,
          "3BG": 8936,
          "2BG": 11758
        },
        "history": {
          "2023": 4900,
          "2024": 5150,
          "2025": 5400
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 6100,
          "2AG": 10800,
          "3AG": 8000,
          "SCG": 35000,
          "STG": 41500,
          "SNQ": 4000,
          "GMK": 7047,
          "GMR": 7100,
          "1G": 8657,
          "3BG": 8804,
          "2BG": 11693
        },
        "round2": {
          "GM": 7000,
          "2AG": 12200,
          "3AG": 9100,
          "SCG": 39200,
          "STG": 46100,
          "GMK": 7963,
          "GMR": 8438,
          "1G": 9423,
          "3BG": 10107,
          "2BG": 13553
        },
        "history": {
          "2023": 5500,
          "2024": 5800,
          "2025": 6100
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 11500,
          "2AG": 19800,
          "3AG": 14800,
          "SCG": 56000,
          "STG": 64500,
          "SNQ": 7500,
          "GMK": 12932,
          "GMR": 13911,
          "1G": 16084,
          "3BG": 15789,
          "2BG": 21705
        },
        "round2": {
          "GM": 13200,
          "2AG": 22500,
          "3AG": 16900,
          "SCG": 62500,
          "STG": 71500,
          "GMK": 14873,
          "GMR": 15383,
          "1G": 17367,
          "3BG": 18086,
          "2BG": 23930
        },
        "history": {
          "2023": 10500,
          "2024": 11000,
          "2025": 11500
        }
      }
    ]
  },
  {
    "id": "E092",
    "code": "E092",
    "name": "BMS Institute of Technology and Management (BMSIT)",
    "location": "Bengaluru",
    "established": 2002,
    "type": "Autonomous / Private",
    "nirf": 165,
    "naac": "A+",
    "avgPackage": "8.9 LPA",
    "highestPackage": "46.5 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,90,000 / yr",
    "campusSize": "21 Acres",
    "facilities": [
      "Smart Classrooms",
      "Robotics & Embedded Systems Lab",
      "Library",
      "Hostel"
    ],
    "website": "https://bmsit.ac.in",
    "phone": "080-68730429",
    "email": "principal@bmsit.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 5800,
          "2AG": 10200,
          "3AG": 7600,
          "SCG": 33000,
          "STG": 39000,
          "SNQ": 3700,
          "GMK": 6719,
          "GMR": 6836,
          "1G": 7937,
          "3BG": 8189,
          "2BG": 11285
        },
        "round2": {
          "GM": 6650,
          "2AG": 11600,
          "3AG": 8650,
          "SCG": 37100,
          "STG": 43500,
          "GMK": 7702,
          "GMR": 7614,
          "1G": 9247,
          "3BG": 9411,
          "2BG": 12694
        },
        "history": {
          "2023": 5200,
          "2024": 5500,
          "2025": 5800
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 7500,
          "2AG": 13100,
          "3AG": 9800,
          "SCG": 41000,
          "STG": 48000,
          "SNQ": 4900,
          "GMK": 8714,
          "GMR": 8855,
          "1G": 10188,
          "3BG": 10563,
          "2BG": 13966
        },
        "round2": {
          "GM": 8600,
          "2AG": 14900,
          "3AG": 11100,
          "SCG": 46000,
          "STG": 53500,
          "GMK": 9710,
          "GMR": 9899,
          "1G": 11878,
          "3BG": 12338,
          "2BG": 15999
        },
        "history": {
          "2023": 6800,
          "2024": 7150,
          "2025": 7500
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 15200,
          "2AG": 25500,
          "3AG": 19500,
          "SCG": 69000,
          "STG": 79000,
          "SNQ": 9800,
          "GMK": 17556,
          "GMR": 17758,
          "1G": 20689,
          "3BG": 21359,
          "2BG": 27112
        },
        "round2": {
          "GM": 17400,
          "2AG": 29100,
          "3AG": 22200,
          "SCG": 76000,
          "STG": 87000,
          "GMK": 19829,
          "GMR": 19976,
          "1G": 23238,
          "3BG": 24431,
          "2BG": 31829
        },
        "history": {
          "2023": 13800,
          "2024": 14500,
          "2025": 15200
        }
      }
    ]
  },
  {
    "id": "E076",
    "code": "E076",
    "name": "Nitte Meenakshi Institute of Technology (NMIT)",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Autonomous / Private",
    "nirf": 170,
    "naac": "A+",
    "avgPackage": "8.4 LPA",
    "highestPackage": "41.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,20,000 / yr",
    "campusSize": "23 Acres",
    "facilities": [
      "Center of Excellence for Aerospace",
      "Green Campus",
      "Hostels",
      "Sports Stadium"
    ],
    "website": "https://nmit.ac.in",
    "phone": "080-22167800",
    "email": "principal@nmit.ac.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 7200,
          "2AG": 12500,
          "3AG": 9300,
          "SCG": 39500,
          "STG": 46000,
          "SNQ": 4600,
          "GMK": 8132,
          "GMR": 8566,
          "1G": 9868,
          "3BG": 10255,
          "2BG": 13905
        },
        "round2": {
          "GM": 8250,
          "2AG": 14200,
          "3AG": 10600,
          "SCG": 44200,
          "STG": 51500,
          "GMK": 9251,
          "GMR": 10015,
          "1G": 11045,
          "3BG": 11170,
          "2BG": 15108
        },
        "history": {
          "2023": 6500,
          "2024": 6850,
          "2025": 7200
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 9100,
          "2AG": 15800,
          "3AG": 11800,
          "SCG": 47000,
          "STG": 54500,
          "SNQ": 5900,
          "GMK": 10459,
          "GMR": 10587,
          "1G": 12525,
          "3BG": 12452,
          "2BG": 16887
        },
        "round2": {
          "GM": 10400,
          "2AG": 17900,
          "3AG": 13300,
          "SCG": 52500,
          "STG": 61000,
          "GMK": 11880,
          "GMR": 12346,
          "1G": 14357,
          "3BG": 14791,
          "2BG": 19819
        },
        "history": {
          "2023": 8200,
          "2024": 8600,
          "2025": 9100
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 18500,
          "2AG": 30500,
          "3AG": 23500,
          "SCG": 78000,
          "STG": 89000,
          "SNQ": 12000,
          "GMK": 21059,
          "GMR": 22480,
          "1G": 24074,
          "3BG": 26009,
          "2BG": 32914
        },
        "round2": {
          "GM": 21100,
          "2AG": 34800,
          "3AG": 26800,
          "SCG": 86000,
          "STG": 97000,
          "GMK": 23915,
          "GMR": 24596,
          "1G": 27425,
          "3BG": 29617,
          "2BG": 37272
        },
        "history": {
          "2023": 16800,
          "2024": 17600,
          "2025": 18500
        }
      }
    ]
  },
  {
    "id": "E041",
    "code": "E041",
    "name": "Siddaganga Institute of Technology (SIT)",
    "location": "Tumakuru",
    "established": 1963,
    "type": "Autonomous / Govt Aided",
    "nirf": 100,
    "naac": "A++",
    "avgPackage": "7.8 LPA",
    "highestPackage": "36.5 LPA",
    "feeGovt": "₹98,400 / yr",
    "feeManagement": "₹5,50,000 / yr",
    "campusSize": "65 Acres",
    "facilities": [
      "Sprawling Campus",
      "Nanotechnology Lab",
      "Free Wi-Fi",
      "Gymnasium & Swimming Pool"
    ],
    "website": "https://sit.ac.in",
    "phone": "0816-2214001",
    "email": "principal@sit.ac.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 6500,
          "2AG": 11400,
          "3AG": 8400,
          "SCG": 36000,
          "STG": 42000,
          "SNQ": 4100,
          "GMK": 7144,
          "GMR": 7450,
          "1G": 9056,
          "3BG": 9168,
          "2BG": 12082
        },
        "round2": {
          "GM": 7450,
          "2AG": 12900,
          "3AG": 9550,
          "SCG": 40500,
          "STG": 47200,
          "GMK": 8173,
          "GMR": 8648,
          "1G": 10226,
          "3BG": 10437,
          "2BG": 14163
        },
        "history": {
          "2023": 5900,
          "2024": 6200,
          "2025": 6500
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 8400,
          "2AG": 14600,
          "3AG": 10900,
          "SCG": 44000,
          "STG": 51000,
          "SNQ": 5400,
          "GMK": 9400,
          "GMR": 9815,
          "1G": 11804,
          "3BG": 11570,
          "2BG": 15834
        },
        "round2": {
          "GM": 9600,
          "2AG": 16600,
          "3AG": 12400,
          "SCG": 49000,
          "STG": 57000,
          "GMK": 11116,
          "GMR": 11248,
          "1G": 13129,
          "3BG": 13046,
          "2BG": 17681
        },
        "history": {
          "2023": 7600,
          "2024": 8000,
          "2025": 8400
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 16800,
          "2AG": 28000,
          "3AG": 21400,
          "SCG": 72000,
          "STG": 83000,
          "SNQ": 10800,
          "GMK": 19464,
          "GMR": 19410,
          "1G": 21844,
          "3BG": 22845,
          "2BG": 30814
        },
        "round2": {
          "GM": 19200,
          "2AG": 32100,
          "3AG": 24500,
          "SCG": 80000,
          "STG": 91500,
          "GMK": 22255,
          "GMR": 23051,
          "1G": 25668,
          "3BG": 25863,
          "2BG": 33658
        },
        "history": {
          "2023": 15200,
          "2024": 16000,
          "2025": 16800
        }
      }
    ]
  },
  {
    "id": "E036",
    "code": "E036",
    "name": "KLE Technological University (BVBCET)",
    "location": "Hubballi-Dharwad",
    "established": 1947,
    "type": "Private University",
    "nirf": 110,
    "naac": "A",
    "avgPackage": "7.6 LPA",
    "highestPackage": "43.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,80,000 / yr",
    "campusSize": "64 Acres",
    "facilities": [
      "CTIE Entrepreneurship Hub",
      "VLSI Design Lab",
      "Hostels",
      "Sports Complex"
    ],
    "website": "https://kletech.ac.in",
    "phone": "0836-2378101",
    "email": "info@kletech.ac.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 7800,
          "2AG": 13600,
          "3AG": 10100,
          "SCG": 41000,
          "STG": 48000,
          "SNQ": 5000,
          "GMK": 8664,
          "GMR": 9429,
          "1G": 10806,
          "3BG": 11103,
          "2BG": 14710
        },
        "round2": {
          "GM": 8900,
          "2AG": 15400,
          "3AG": 11500,
          "SCG": 46000,
          "STG": 54000,
          "GMK": 9896,
          "GMR": 10786,
          "1G": 12120,
          "3BG": 12639,
          "2BG": 16737
        },
        "history": {
          "2023": 7100,
          "2024": 7450,
          "2025": 7800
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 10200,
          "2AG": 17800,
          "3AG": 13200,
          "SCG": 51000,
          "STG": 59000,
          "SNQ": 6600,
          "GMK": 11196,
          "GMR": 12389,
          "1G": 14373,
          "3BG": 14175,
          "2BG": 18677
        },
        "round2": {
          "GM": 11700,
          "2AG": 20200,
          "3AG": 15000,
          "SCG": 56800,
          "STG": 66000,
          "GMK": 13594,
          "GMR": 14087,
          "1G": 15732,
          "3BG": 15814,
          "2BG": 21407
        },
        "history": {
          "2023": 9200,
          "2024": 9700,
          "2025": 10200
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 19500,
          "2AG": 32000,
          "3AG": 24800,
          "SCG": 82000,
          "STG": 94000,
          "SNQ": 13000,
          "GMK": 22178,
          "GMR": 22798,
          "1G": 25561,
          "3BG": 26093,
          "2BG": 34051
        },
        "round2": {
          "GM": 22200,
          "2AG": 36500,
          "3AG": 28200,
          "SCG": 91000,
          "STG": 103000,
          "GMK": 24856,
          "GMR": 25958,
          "1G": 28999,
          "3BG": 31352,
          "2BG": 39494
        },
        "history": {
          "2023": 17700,
          "2024": 18600,
          "2025": 19500
        }
      }
    ]
  },
  {
    "id": "E095",
    "code": "E095",
    "name": "RNS Institute of Technology (RNSIT)",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Autonomous / Private",
    "nirf": 180,
    "naac": "A+",
    "avgPackage": "7.2 LPA",
    "highestPackage": "32.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,50,000 / yr",
    "campusSize": "108 Acres",
    "facilities": [
      "Lush Green Environment",
      "R&D Labs",
      "Hostels",
      "Cricket Ground"
    ],
    "website": "https://rnsit.ac.in",
    "phone": "080-28611880",
    "email": "principal@rnsit.ac.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 8900,
          "2AG": 15500,
          "3AG": 11500,
          "SCG": 46000,
          "STG": 54000,
          "SNQ": 5700,
          "GMK": 10356,
          "GMR": 10208,
          "1G": 12430,
          "3BG": 12367,
          "2BG": 16437
        },
        "round2": {
          "GM": 10200,
          "2AG": 17600,
          "3AG": 13100,
          "SCG": 51800,
          "STG": 60500,
          "GMK": 11721,
          "GMR": 11772,
          "1G": 13927,
          "3BG": 14051,
          "2BG": 18668
        },
        "history": {
          "2023": 8100,
          "2024": 8500,
          "2025": 8900
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 11800,
          "2AG": 20200,
          "3AG": 15200,
          "SCG": 56000,
          "STG": 65000,
          "SNQ": 7600,
          "GMK": 13150,
          "GMR": 13635,
          "1G": 16312,
          "3BG": 16493,
          "2BG": 21320
        },
        "round2": {
          "GM": 13500,
          "2AG": 23000,
          "3AG": 17300,
          "SCG": 63000,
          "STG": 72800,
          "GMK": 15609,
          "GMR": 16394,
          "1G": 18492,
          "3BG": 18638,
          "2BG": 25236
        },
        "history": {
          "2023": 10600,
          "2024": 11200,
          "2025": 11800
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 22500,
          "2AG": 37000,
          "3AG": 28800,
          "SCG": 91000,
          "STG": 104000,
          "SNQ": 14500,
          "GMK": 26104,
          "GMR": 27113,
          "1G": 29680,
          "3BG": 30944,
          "2BG": 40013
        },
        "round2": {
          "GM": 25600,
          "2AG": 42000,
          "3AG": 32800,
          "SCG": 101000,
          "STG": 114000,
          "GMK": 28969,
          "GMR": 29761,
          "1G": 34173,
          "3BG": 35690,
          "2BG": 45437
        },
        "history": {
          "2023": 20400,
          "2024": 21400,
          "2025": 22500
        }
      }
    ]
  },
  {
    "id": "E083",
    "code": "E083",
    "name": "CMR Institute of Technology (CMRIT)",
    "location": "Bengaluru",
    "established": 2000,
    "type": "Autonomous / Private",
    "nirf": 190,
    "naac": "A++",
    "avgPackage": "6.8 LPA",
    "highestPackage": "26.5 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,20,000 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Makerspace Lab",
      "Co-working Pods",
      "Library",
      "Hostel"
    ],
    "website": "https://cmrit.ac.in",
    "phone": "080-28524466",
    "email": "info@cmrit.ac.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 11500,
          "2AG": 19800,
          "3AG": 14800,
          "SCG": 58000,
          "STG": 67000,
          "SNQ": 7500,
          "GMK": 13254,
          "GMR": 13657,
          "1G": 15348,
          "3BG": 16031,
          "2BG": 20911
        },
        "round2": {
          "GM": 13100,
          "2AG": 22500,
          "3AG": 16800,
          "SCG": 65200,
          "STG": 75100,
          "GMK": 14451,
          "GMR": 15434,
          "1G": 17444,
          "3BG": 18535,
          "2BG": 24490
        },
        "history": {
          "2023": 10500,
          "2024": 11000,
          "2025": 11500
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 14800,
          "2AG": 25200,
          "3AG": 19000,
          "SCG": 68000,
          "STG": 78000,
          "SNQ": 9600,
          "GMK": 16975,
          "GMR": 17601,
          "1G": 19460,
          "3BG": 20739,
          "2BG": 27548
        },
        "round2": {
          "GM": 16900,
          "2AG": 28700,
          "3AG": 21600,
          "SCG": 76000,
          "STG": 87000,
          "GMK": 19384,
          "GMR": 19541,
          "1G": 22132,
          "3BG": 23923,
          "2BG": 30405
        },
        "history": {
          "2023": 13400,
          "2024": 14100,
          "2025": 14800
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 28000,
          "2AG": 45500,
          "3AG": 35600,
          "SCG": 108000,
          "STG": 122000,
          "SNQ": 18200,
          "GMK": 32254,
          "GMR": 33978,
          "1G": 37183,
          "3BG": 39330,
          "2BG": 50430
        },
        "round2": {
          "GM": 31800,
          "2AG": 51500,
          "3AG": 40400,
          "SCG": 119000,
          "STG": 133000,
          "GMK": 36609,
          "GMR": 38168,
          "1G": 41178,
          "3BG": 44766,
          "2BG": 56950
        },
        "history": {
          "2023": 25500,
          "2024": 26800,
          "2025": 28000
        }
      }
    ]
  },
  {
    "id": "E082",
    "code": "E082",
    "name": "New Horizon College of Engineering (NHCE)",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Autonomous / Private",
    "nirf": 155,
    "naac": "A",
    "avgPackage": "7.4 LPA",
    "highestPackage": "28.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,60,000 / yr",
    "campusSize": "12 Acres",
    "facilities": [
      "Indo-French CoE",
      "Sports Arena",
      "Digital Classrooms",
      "Placements Hub"
    ],
    "website": "https://newhorizonindia.edu",
    "phone": "080-66297777",
    "email": "admissions@newhorizonindia.edu",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 12800,
          "2AG": 21800,
          "3AG": 16400,
          "SCG": 63000,
          "STG": 72000,
          "SNQ": 8300,
          "GMK": 14771,
          "GMR": 15127,
          "1G": 17653,
          "3BG": 17334,
          "2BG": 23023
        },
        "round2": {
          "GM": 14600,
          "2AG": 24800,
          "3AG": 18600,
          "SCG": 70800,
          "STG": 80600,
          "GMK": 16225,
          "GMR": 16856,
          "1G": 19892,
          "3BG": 20487,
          "2BG": 27378
        },
        "history": {
          "2023": 11600,
          "2024": 12200,
          "2025": 12800
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 16200,
          "2AG": 27500,
          "3AG": 20800,
          "SCG": 74000,
          "STG": 85000,
          "SNQ": 10500,
          "GMK": 18672,
          "GMR": 18713,
          "1G": 21690,
          "3BG": 22183,
          "2BG": 29048
        },
        "round2": {
          "GM": 18500,
          "2AG": 31300,
          "3AG": 23600,
          "SCG": 83000,
          "STG": 95000,
          "GMK": 20328,
          "GMR": 22335,
          "1G": 24158,
          "3BG": 24932,
          "2BG": 33874
        },
        "history": {
          "2023": 14700,
          "2024": 15400,
          "2025": 16200
        }
      }
    ]
  },
  {
    "id": "E115",
    "code": "E115",
    "name": "The Oxford College of Engineering",
    "location": "Bengaluru",
    "established": 2000,
    "type": "Private",
    "nirf": 220,
    "naac": "B++",
    "avgPackage": "5.2 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,80,000 / yr",
    "campusSize": "11 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Seminar Halls",
      "Labs"
    ],
    "website": "https://theoxford.edu",
    "phone": "080-61754603",
    "email": "enggprincipal@theoxford.edu",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 28500,
          "2AG": 46000,
          "3AG": 36000,
          "SCG": 112000,
          "STG": 128000,
          "SNQ": 18500,
          "GMK": 32434,
          "GMR": 33776,
          "1G": 37535,
          "3BG": 38600,
          "2BG": 50150
        },
        "round2": {
          "GM": 32400,
          "2AG": 52100,
          "3AG": 40800,
          "SCG": 124000,
          "STG": 139000,
          "GMK": 35653,
          "GMR": 38275,
          "1G": 41796,
          "3BG": 43570,
          "2BG": 55006
        },
        "history": {
          "2023": 26000,
          "2024": 27200,
          "2025": 28500
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 56000,
          "2AG": 85000,
          "3AG": 69000,
          "SCG": 155000,
          "STG": 172000,
          "SNQ": 37000,
          "GMK": 62103,
          "GMR": 65726,
          "1G": 70266,
          "3BG": 74361,
          "2BG": 89470
        },
        "round2": {
          "GM": 63500,
          "2AG": 96000,
          "3AG": 78000,
          "SCG": 168000,
          "STG": 185000,
          "GMK": 71983,
          "GMR": 74515,
          "1G": 81822,
          "3BG": 86011,
          "2BG": 105691
        },
        "history": {
          "2023": 51000,
          "2024": 53500,
          "2025": 56000
        }
      }
    ]
  },
  {
    "id": "E145",
    "code": "E145",
    "name": "REVA University",
    "location": "Bengaluru",
    "established": 2012,
    "type": "Private University",
    "nirf": 145,
    "naac": "A+",
    "avgPackage": "7.1 LPA",
    "highestPackage": "30.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹4,80,000 / yr",
    "campusSize": "45 Acres",
    "facilities": [
      "Open-air Theatre",
      "Food Court",
      "Incubation Hub",
      "State-of-the-Art Labs"
    ],
    "website": "https://reva.edu.in",
    "phone": "080-46966966",
    "email": "admissions@reva.edu.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 16500,
          "2AG": 28200,
          "3AG": 21200,
          "SCG": 75000,
          "STG": 86000,
          "SNQ": 10800,
          "GMK": 18525,
          "GMR": 19538,
          "1G": 21902,
          "3BG": 23573,
          "2BG": 29858
        },
        "round2": {
          "GM": 18800,
          "2AG": 32000,
          "3AG": 24000,
          "SCG": 84000,
          "STG": 96000,
          "GMK": 21030,
          "GMR": 21965,
          "1G": 25190,
          "3BG": 25821,
          "2BG": 35591
        },
        "history": {
          "2023": 15000,
          "2024": 15800,
          "2025": 16500
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 21000,
          "2AG": 35500,
          "3AG": 26800,
          "SCG": 89000,
          "STG": 102000,
          "SNQ": 13600,
          "GMK": 24263,
          "GMR": 24356,
          "1G": 28633,
          "3BG": 28461,
          "2BG": 38991
        },
        "round2": {
          "GM": 23900,
          "2AG": 40200,
          "3AG": 30400,
          "SCG": 99000,
          "STG": 112000,
          "GMK": 26877,
          "GMR": 28064,
          "1G": 31437,
          "3BG": 33197,
          "2BG": 44212
        },
        "history": {
          "2023": 19100,
          "2024": 20000,
          "2025": 21000
        }
      }
    ]
  },
  {
    "id": "E016",
    "code": "E016",
    "name": "University Visvesvaraya College of Engineering (UVCE)",
    "location": "Bengaluru",
    "established": 1917,
    "type": "State Autonomous / Public",
    "nirf": 85,
    "naac": "A",
    "avgPackage": "9.2 LPA",
    "highestPackage": "58.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "50 Acres",
    "facilities": [
      "Historic Campus",
      "Central Library",
      "Alumni Association",
      "Hostels"
    ],
    "website": "https://uvce.ac.in",
    "phone": "080-22961801",
    "email": "principal@uvce.ac.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 2100,
          "2AG": 4100,
          "3AG": 2800,
          "SCG": 14500,
          "STG": 17800,
          "SNQ": 1300,
          "GMK": 2322,
          "GMR": 2539,
          "1G": 3069,
          "3BG": 3030,
          "2BG": 4506
        },
        "round2": {
          "GM": 2450,
          "2AG": 4680,
          "3AG": 3250,
          "SCG": 16400,
          "STG": 19900,
          "GMK": 2783,
          "GMR": 2850,
          "1G": 3668,
          "3BG": 3591,
          "2BG": 5203
        },
        "history": {
          "2023": 1890,
          "2024": 1980,
          "2025": 2100
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 6200,
          "2AG": 11100,
          "3AG": 8100,
          "SCG": 34000,
          "STG": 41000,
          "SNQ": 3900,
          "GMK": 6894,
          "GMR": 7394,
          "1G": 8429,
          "3BG": 8838,
          "2BG": 11846
        },
        "round2": {
          "GM": 7150,
          "2AG": 12650,
          "3AG": 9250,
          "SCG": 38200,
          "STG": 46000,
          "GMK": 8222,
          "GMR": 8682,
          "1G": 9989,
          "3BG": 9726,
          "2BG": 13759
        },
        "history": {
          "2023": 5600,
          "2024": 5900,
          "2025": 6200
        }
      }
    ]
  },
  {
    "id": "E002",
    "code": "E002",
    "name": "SKSJT Institute of Engineering",
    "location": "Bengaluru",
    "established": 1938,
    "type": "State Government",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "5.5 LPA",
    "highestPackage": "15.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "5 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://sksjt.ac.in",
    "phone": "080-9485763",
    "email": "info@sksjt.ac.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 17447,
          "2AG": 31405,
          "3AG": 23553,
          "SCG": 78512,
          "STG": 87235,
          "SNQ": 11341,
          "GMK": 19936,
          "GMR": 20376,
          "1G": 25154,
          "3BG": 25224,
          "2BG": 33886
        },
        "round2": {
          "GM": 20064,
          "2AG": 35174,
          "3AG": 27086,
          "SCG": 86363,
          "STG": 95959,
          "GMK": 22937,
          "GMR": 23554,
          "1G": 27638,
          "3BG": 29454,
          "2BG": 37132
        },
        "history": {
          "2023": 15702,
          "2024": 16575,
          "2025": 17447
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 21835,
          "2AG": 39303,
          "3AG": 29477,
          "SCG": 98258,
          "STG": 109175,
          "SNQ": 14193,
          "GMK": 24074,
          "GMR": 25114,
          "1G": 31263,
          "3BG": 32056,
          "2BG": 43575
        },
        "round2": {
          "GM": 25110,
          "2AG": 44019,
          "3AG": 33899,
          "SCG": 108084,
          "STG": 120093,
          "GMK": 27536,
          "GMR": 28770,
          "1G": 34771,
          "3BG": 37445,
          "2BG": 48275
        },
        "history": {
          "2023": 19652,
          "2024": 20743,
          "2025": 21835
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 21889,
          "2AG": 39400,
          "3AG": 29550,
          "SCG": 98501,
          "STG": 109445,
          "SNQ": 14228,
          "GMK": 24199,
          "GMR": 25311,
          "1G": 30991,
          "3BG": 32182,
          "2BG": 41540
        },
        "round2": {
          "GM": 25172,
          "2AG": 44128,
          "3AG": 33983,
          "SCG": 108351,
          "STG": 120390,
          "GMK": 28125,
          "GMR": 29958,
          "1G": 34804,
          "3BG": 36648,
          "2BG": 47403
        },
        "history": {
          "2023": 19700,
          "2024": 20795,
          "2025": 21889
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 33685,
          "2AG": 60633,
          "3AG": 45475,
          "SCG": 151583,
          "STG": 168425,
          "SNQ": 21895,
          "GMK": 38329,
          "GMR": 38984,
          "1G": 47656,
          "3BG": 49426,
          "2BG": 65083
        },
        "round2": {
          "GM": 38738,
          "2AG": 67909,
          "3AG": 52296,
          "SCG": 166741,
          "STG": 185268,
          "GMK": 43012,
          "GMR": 46419,
          "1G": 53343,
          "3BG": 56937,
          "2BG": 74099
        },
        "history": {
          "2023": 30317,
          "2024": 32001,
          "2025": 33685
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 54598,
          "2AG": 98276,
          "3AG": 73707,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35489,
          "GMK": 62822,
          "GMR": 63003,
          "1G": 77197,
          "3BG": 81677,
          "2BG": 105914
        },
        "round2": {
          "GM": 62788,
          "2AG": 110069,
          "3AG": 84763,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 69648,
          "GMR": 74950,
          "1G": 86845,
          "3BG": 90074,
          "2BG": 115808
        },
        "history": {
          "2023": 49138,
          "2024": 51868,
          "2025": 54598
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 91814,
          "2AG": 165265,
          "3AG": 123949,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 59679,
          "GMK": 103000,
          "GMR": 106613,
          "1G": 131836,
          "3BG": 132332,
          "2BG": 180742
        },
        "round2": {
          "GM": 105586,
          "2AG": 185097,
          "3AG": 142541,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 117892,
          "GMR": 122675,
          "1G": 143591,
          "3BG": 158010,
          "2BG": 194185
        },
        "history": {
          "2023": 82633,
          "2024": 87223,
          "2025": 91814
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 110289,
          "2AG": 198520,
          "3AG": 148890,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 71688,
          "GMK": 126687,
          "GMR": 134004,
          "1G": 152638,
          "3BG": 156634,
          "2BG": 208811
        },
        "round2": {
          "GM": 126832,
          "2AG": 200000,
          "3AG": 171224,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 146654,
          "GMR": 151841,
          "1G": 158615,
          "3BG": 187659,
          "2BG": 216832
        },
        "history": {
          "2023": 99260,
          "2024": 104775,
          "2025": 110289
        }
      }
    ]
  },
  {
    "id": "E004",
    "code": "E004",
    "name": "Dr. Ambedkar Institute of Technology",
    "location": "Bengaluru",
    "established": 1980,
    "type": "Autonomous / Govt Aided",
    "nirf": 160,
    "naac": "A",
    "avgPackage": "6.5 LPA",
    "highestPackage": "22.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,26,712 / yr",
    "campusSize": "20 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://dr-ait.org",
    "phone": "080-4988086",
    "email": "info@dr-ait.org",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 12560,
          "2AG": 22608,
          "3AG": 16956,
          "SCG": 56520,
          "STG": 62800,
          "SNQ": 8164,
          "GMK": 13872,
          "GMR": 15248,
          "1G": 17978,
          "3BG": 18740,
          "2BG": 24426
        },
        "round2": {
          "GM": 14444,
          "2AG": 25321,
          "3AG": 19499,
          "SCG": 62172,
          "STG": 69080,
          "GMK": 16399,
          "GMR": 16900,
          "1G": 20213,
          "3BG": 21258,
          "2BG": 27432
        },
        "history": {
          "2023": 11304,
          "2024": 11932,
          "2025": 12560
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 14697,
          "2AG": 26455,
          "3AG": 19841,
          "SCG": 66137,
          "STG": 73485,
          "SNQ": 9553,
          "GMK": 16283,
          "GMR": 17053,
          "1G": 20578,
          "3BG": 21439,
          "2BG": 28247
        },
        "round2": {
          "GM": 16902,
          "2AG": 29630,
          "3AG": 22817,
          "SCG": 72751,
          "STG": 80834,
          "GMK": 19007,
          "GMR": 19632,
          "1G": 23925,
          "3BG": 24345,
          "2BG": 31126
        },
        "history": {
          "2023": 13227,
          "2024": 13962,
          "2025": 14697
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 14774,
          "2AG": 26593,
          "3AG": 19945,
          "SCG": 66483,
          "STG": 73870,
          "SNQ": 9603,
          "GMK": 16604,
          "GMR": 17376,
          "1G": 20365,
          "3BG": 21358,
          "2BG": 28064
        },
        "round2": {
          "GM": 16990,
          "2AG": 29784,
          "3AG": 22937,
          "SCG": 73131,
          "STG": 81257,
          "GMK": 18642,
          "GMR": 19495,
          "1G": 23596,
          "3BG": 24351,
          "2BG": 31773
        },
        "history": {
          "2023": 13297,
          "2024": 14035,
          "2025": 14774
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 20653,
          "2AG": 37175,
          "3AG": 27882,
          "SCG": 92939,
          "STG": 103265,
          "SNQ": 13424,
          "GMK": 24038,
          "GMR": 24396,
          "1G": 28232,
          "3BG": 30705,
          "2BG": 39573
        },
        "round2": {
          "GM": 23751,
          "2AG": 41636,
          "3AG": 32064,
          "SCG": 102233,
          "STG": 113592,
          "GMK": 26882,
          "GMR": 27546,
          "1G": 33632,
          "3BG": 34088,
          "2BG": 45037
        },
        "history": {
          "2023": 18588,
          "2024": 19620,
          "2025": 20653
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 34511,
          "2AG": 62120,
          "3AG": 46590,
          "SCG": 155300,
          "STG": 172555,
          "SNQ": 22432,
          "GMK": 39338,
          "GMR": 40235,
          "1G": 49701,
          "3BG": 51668,
          "2BG": 67235
        },
        "round2": {
          "GM": 39688,
          "2AG": 69574,
          "3AG": 53578,
          "SCG": 170830,
          "STG": 189811,
          "GMK": 43835,
          "GMR": 45597,
          "1G": 55864,
          "3BG": 56949,
          "2BG": 76146
        },
        "history": {
          "2023": 31060,
          "2024": 32785,
          "2025": 34511
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 62067,
          "2AG": 111721,
          "3AG": 83790,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 40344,
          "GMK": 69084,
          "GMR": 73631,
          "1G": 89358,
          "3BG": 89398,
          "2BG": 123136
        },
        "round2": {
          "GM": 71377,
          "2AG": 125128,
          "3AG": 96358,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 78708,
          "GMR": 84919,
          "1G": 96650,
          "3BG": 102165,
          "2BG": 137282
        },
        "history": {
          "2023": 55860,
          "2024": 58964,
          "2025": 62067
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 69742,
          "2AG": 125536,
          "3AG": 94152,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 45332,
          "GMK": 79935,
          "GMR": 80101,
          "1G": 95061,
          "3BG": 104520,
          "2BG": 133878
        },
        "round2": {
          "GM": 80203,
          "2AG": 140600,
          "3AG": 108275,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 92128,
          "GMR": 93955,
          "1G": 110871,
          "3BG": 113983,
          "2BG": 155958
        },
        "history": {
          "2023": 62768,
          "2024": 66255,
          "2025": 69742
        }
      }
    ]
  },
  {
    "id": "E011",
    "code": "E011",
    "name": "MVJ College of Engineering",
    "location": "Bengaluru",
    "established": 1982,
    "type": "Private",
    "nirf": 195,
    "naac": "A",
    "avgPackage": "5.8 LPA",
    "highestPackage": "24.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,69,055 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://mvjce.edu.in",
    "phone": "080-5072976",
    "email": "info@mvjce.edu.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 23048,
          "2AG": 41486,
          "3AG": 31115,
          "SCG": 103716,
          "STG": 115240,
          "SNQ": 14981,
          "GMK": 26176,
          "GMR": 26852,
          "1G": 33097,
          "3BG": 32769,
          "2BG": 45247
        },
        "round2": {
          "GM": 26505,
          "2AG": 46464,
          "3AG": 35782,
          "SCG": 114088,
          "STG": 126764,
          "GMK": 29594,
          "GMR": 31363,
          "1G": 37259,
          "3BG": 39451,
          "2BG": 50082
        },
        "history": {
          "2023": 20743,
          "2024": 21896,
          "2025": 23048
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 28366,
          "2AG": 51059,
          "3AG": 38294,
          "SCG": 127647,
          "STG": 141830,
          "SNQ": 18438,
          "GMK": 31550,
          "GMR": 32924,
          "1G": 40120,
          "3BG": 40371,
          "2BG": 56105
        },
        "round2": {
          "GM": 32621,
          "2AG": 57186,
          "3AG": 44038,
          "SCG": 140412,
          "STG": 156013,
          "GMK": 35890,
          "GMR": 38667,
          "1G": 43737,
          "3BG": 47407,
          "2BG": 62549
        },
        "history": {
          "2023": 25529,
          "2024": 26948,
          "2025": 28366
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 29872,
          "2AG": 53770,
          "3AG": 40327,
          "SCG": 134424,
          "STG": 149360,
          "SNQ": 19417,
          "GMK": 34040,
          "GMR": 35320,
          "1G": 43061,
          "3BG": 44743,
          "2BG": 58063
        },
        "round2": {
          "GM": 34353,
          "2AG": 60222,
          "3AG": 46376,
          "SCG": 147866,
          "STG": 164296,
          "GMK": 38246,
          "GMR": 40725,
          "1G": 45948,
          "3BG": 49541,
          "2BG": 65750
        },
        "history": {
          "2023": 26885,
          "2024": 28378,
          "2025": 29872
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 41728,
          "2AG": 75110,
          "3AG": 56333,
          "SCG": 187776,
          "STG": 200000,
          "SNQ": 27123,
          "GMK": 46925,
          "GMR": 49129,
          "1G": 59359,
          "3BG": 60567,
          "2BG": 82461
        },
        "round2": {
          "GM": 47987,
          "2AG": 84123,
          "3AG": 64783,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 55550,
          "GMR": 57694,
          "1G": 67202,
          "3BG": 69374,
          "2BG": 91434
        },
        "history": {
          "2023": 37555,
          "2024": 39642,
          "2025": 41728
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 75480,
          "2AG": 135864,
          "3AG": 101898,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49062,
          "GMK": 86765,
          "GMR": 90498,
          "1G": 106529,
          "3BG": 110835,
          "2BG": 149667
        },
        "round2": {
          "GM": 86802,
          "2AG": 152168,
          "3AG": 117183,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 96646,
          "GMR": 105211,
          "1G": 122904,
          "3BG": 126060,
          "2BG": 167275
        },
        "history": {
          "2023": 67932,
          "2024": 71706,
          "2025": 75480
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 120861,
          "2AG": 200000,
          "3AG": 163162,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 78560,
          "GMK": 132763,
          "GMR": 142876,
          "1G": 165137,
          "3BG": 173901,
          "2BG": 215073
        },
        "round2": {
          "GM": 138990,
          "2AG": 200000,
          "3AG": 187636,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 158950,
          "GMR": 163982,
          "1G": 166457,
          "3BG": 197714,
          "2BG": 210387
        },
        "history": {
          "2023": 108775,
          "2024": 114818,
          "2025": 120861
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 141460,
          "2AG": 200000,
          "3AG": 190971,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 91949,
          "GMK": 161140,
          "GMR": 170380,
          "1G": 166139,
          "3BG": 204686,
          "2BG": 216514
        },
        "round2": {
          "GM": 162679,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 178344,
          "GMR": 195561,
          "1G": 186498,
          "3BG": 220541,
          "2BG": 216606
        },
        "history": {
          "2023": 127314,
          "2024": 134387,
          "2025": 141460
        }
      }
    ]
  },
  {
    "id": "E012",
    "code": "E012",
    "name": "Sir M. Visvesvaraya Institute of Technology",
    "location": "Bengaluru",
    "established": 1986,
    "type": "Private",
    "nirf": 148,
    "naac": "A",
    "avgPackage": "7.2 LPA",
    "highestPackage": "31.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,84,379 / yr",
    "campusSize": "133 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sirmvit.edu",
    "phone": "080-2611581",
    "email": "info@sirmvit.edu",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 9600,
          "2AG": 17280,
          "3AG": 12960,
          "SCG": 43200,
          "STG": 48000,
          "SNQ": 6240,
          "GMK": 11084,
          "GMR": 11014,
          "1G": 13051,
          "3BG": 13815,
          "2BG": 19074
        },
        "round2": {
          "GM": 11040,
          "2AG": 19354,
          "3AG": 14904,
          "SCG": 47520,
          "STG": 52800,
          "GMK": 12791,
          "GMR": 12905,
          "1G": 14869,
          "3BG": 16161,
          "2BG": 20736
        },
        "history": {
          "2023": 8640,
          "2024": 9120,
          "2025": 9600
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 11928,
          "2AG": 21470,
          "3AG": 16103,
          "SCG": 53676,
          "STG": 59640,
          "SNQ": 7753,
          "GMK": 13148,
          "GMR": 14346,
          "1G": 17135,
          "3BG": 16953,
          "2BG": 23639
        },
        "round2": {
          "GM": 13717,
          "2AG": 24046,
          "3AG": 18518,
          "SCG": 59044,
          "STG": 65604,
          "GMK": 15474,
          "GMR": 16492,
          "1G": 18388,
          "3BG": 19429,
          "2BG": 26337
        },
        "history": {
          "2023": 10735,
          "2024": 11332,
          "2025": 11928
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 11926,
          "2AG": 21467,
          "3AG": 16100,
          "SCG": 53667,
          "STG": 59630,
          "SNQ": 7752,
          "GMK": 13658,
          "GMR": 14235,
          "1G": 16336,
          "3BG": 17252,
          "2BG": 22995
        },
        "round2": {
          "GM": 13715,
          "2AG": 24043,
          "3AG": 18515,
          "SCG": 59034,
          "STG": 65593,
          "GMK": 15229,
          "GMR": 16318,
          "1G": 18697,
          "3BG": 20319,
          "2BG": 25653
        },
        "history": {
          "2023": 10733,
          "2024": 11330,
          "2025": 11926
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 16614,
          "2AG": 29905,
          "3AG": 22429,
          "SCG": 74763,
          "STG": 83070,
          "SNQ": 10799,
          "GMK": 18770,
          "GMR": 19357,
          "1G": 23854,
          "3BG": 23590,
          "2BG": 33138
        },
        "round2": {
          "GM": 19106,
          "2AG": 33494,
          "3AG": 25793,
          "SCG": 82239,
          "STG": 91377,
          "GMK": 21428,
          "GMR": 22909,
          "1G": 26680,
          "3BG": 27911,
          "2BG": 35979
        },
        "history": {
          "2023": 14953,
          "2024": 15783,
          "2025": 16614
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 27773,
          "2AG": 49991,
          "3AG": 37494,
          "SCG": 124979,
          "STG": 138865,
          "SNQ": 18052,
          "GMK": 31789,
          "GMR": 32777,
          "1G": 39157,
          "3BG": 39567,
          "2BG": 54263
        },
        "round2": {
          "GM": 31939,
          "2AG": 55990,
          "3AG": 43118,
          "SCG": 137477,
          "STG": 152752,
          "GMK": 35504,
          "GMR": 38184,
          "1G": 43744,
          "3BG": 45679,
          "2BG": 61468
        },
        "history": {
          "2023": 24996,
          "2024": 26384,
          "2025": 27773
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 46013,
          "2AG": 82823,
          "3AG": 62118,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29908,
          "GMK": 52989,
          "GMR": 53271,
          "1G": 64656,
          "3BG": 68877,
          "2BG": 87899
        },
        "round2": {
          "GM": 52915,
          "2AG": 92762,
          "3AG": 71436,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 58119,
          "GMR": 63242,
          "1G": 70685,
          "3BG": 78264,
          "2BG": 102740
        },
        "history": {
          "2023": 41412,
          "2024": 43712,
          "2025": 46013
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 55893,
          "2AG": 100607,
          "3AG": 75456,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36330,
          "GMK": 64337,
          "GMR": 64714,
          "1G": 77787,
          "3BG": 82914,
          "2BG": 107829
        },
        "round2": {
          "GM": 64277,
          "2AG": 112680,
          "3AG": 86774,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 72848,
          "GMR": 75568,
          "1G": 87625,
          "3BG": 91527,
          "2BG": 121161
        },
        "history": {
          "2023": 50304,
          "2024": 53098,
          "2025": 55893
        }
      },
      {
        "branch": "DS",
        "round1": {
          "GM": 12646,
          "2AG": 22763,
          "3AG": 17072,
          "SCG": 56907,
          "STG": 63230,
          "SNQ": 8220,
          "GMK": 14557,
          "GMR": 15319,
          "1G": 17292,
          "3BG": 18923,
          "2BG": 24607
        },
        "round2": {
          "GM": 14543,
          "2AG": 25495,
          "3AG": 19633,
          "SCG": 62598,
          "STG": 69553,
          "GMK": 16728,
          "GMR": 17566,
          "1G": 19525,
          "3BG": 21611,
          "2BG": 27502
        },
        "history": {
          "2023": 11381,
          "2024": 12014,
          "2025": 12646
        }
      },
      {
        "branch": "CY",
        "round1": {
          "GM": 13248,
          "2AG": 23846,
          "3AG": 17885,
          "SCG": 59616,
          "STG": 66240,
          "SNQ": 8611,
          "GMK": 15383,
          "GMR": 15968,
          "1G": 18081,
          "3BG": 19092,
          "2BG": 25159
        },
        "round2": {
          "GM": 15235,
          "2AG": 26708,
          "3AG": 20568,
          "SCG": 65578,
          "STG": 72864,
          "GMK": 17162,
          "GMR": 18330,
          "1G": 21520,
          "3BG": 21989,
          "2BG": 29447
        },
        "history": {
          "2023": 11923,
          "2024": 12586,
          "2025": 13248
        }
      },
      {
        "branch": "RO",
        "round1": {
          "GM": 32879,
          "2AG": 59182,
          "3AG": 44387,
          "SCG": 147956,
          "STG": 164395,
          "SNQ": 21371,
          "GMK": 36344,
          "GMR": 39023,
          "1G": 46406,
          "3BG": 48795,
          "2BG": 63664
        },
        "round2": {
          "GM": 37811,
          "2AG": 66284,
          "3AG": 51045,
          "SCG": 162752,
          "STG": 180835,
          "GMK": 43802,
          "GMR": 45764,
          "1G": 51715,
          "3BG": 55878,
          "2BG": 71570
        },
        "history": {
          "2023": 29591,
          "2024": 31235,
          "2025": 32879
        }
      }
    ]
  },
  {
    "id": "E014",
    "code": "E014",
    "name": "SJB Institute of Technology (SJBIT)",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "6.2 LPA",
    "highestPackage": "25.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,26,291 / yr",
    "campusSize": "50 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sjbit.edu.in",
    "phone": "080-6139198",
    "email": "info@sjbit.edu.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 15327,
          "2AG": 27589,
          "3AG": 20691,
          "SCG": 68972,
          "STG": 76635,
          "SNQ": 9963,
          "GMK": 17589,
          "GMR": 18469,
          "1G": 20963,
          "3BG": 21785,
          "2BG": 30492
        },
        "round2": {
          "GM": 17626,
          "2AG": 30900,
          "3AG": 23795,
          "SCG": 75869,
          "STG": 84299,
          "GMK": 19724,
          "GMR": 20601,
          "1G": 23946,
          "3BG": 25812,
          "2BG": 34054
        },
        "history": {
          "2023": 13794,
          "2024": 14561,
          "2025": 15327
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 18811,
          "2AG": 33860,
          "3AG": 25395,
          "SCG": 84650,
          "STG": 94055,
          "SNQ": 12227,
          "GMK": 21662,
          "GMR": 22457,
          "1G": 26738,
          "3BG": 27083,
          "2BG": 36685
        },
        "round2": {
          "GM": 21633,
          "2AG": 37923,
          "3AG": 29204,
          "SCG": 93115,
          "STG": 103461,
          "GMK": 25036,
          "GMR": 25984,
          "1G": 29795,
          "3BG": 32137,
          "2BG": 41975
        },
        "history": {
          "2023": 16930,
          "2024": 17870,
          "2025": 18811
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 19496,
          "2AG": 35093,
          "3AG": 26320,
          "SCG": 87732,
          "STG": 97480,
          "SNQ": 12672,
          "GMK": 21663,
          "GMR": 23226,
          "1G": 27693,
          "3BG": 29213,
          "2BG": 37544
        },
        "round2": {
          "GM": 22420,
          "2AG": 39304,
          "3AG": 30268,
          "SCG": 96505,
          "STG": 107228,
          "GMK": 24847,
          "GMR": 26534,
          "1G": 31049,
          "3BG": 33160,
          "2BG": 42623
        },
        "history": {
          "2023": 17546,
          "2024": 18521,
          "2025": 19496
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 26646,
          "2AG": 47963,
          "3AG": 35972,
          "SCG": 119907,
          "STG": 133230,
          "SNQ": 17320,
          "GMK": 29856,
          "GMR": 30551,
          "1G": 37333,
          "3BG": 39487,
          "2BG": 50707
        },
        "round2": {
          "GM": 30643,
          "2AG": 53719,
          "3AG": 41368,
          "SCG": 131898,
          "STG": 146553,
          "GMK": 35379,
          "GMR": 35437,
          "1G": 41566,
          "3BG": 45381,
          "2BG": 58227
        },
        "history": {
          "2023": 23981,
          "2024": 25314,
          "2025": 26646
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 46246,
          "2AG": 83243,
          "3AG": 62432,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30060,
          "GMK": 52616,
          "GMR": 55524,
          "1G": 66556,
          "3BG": 68272,
          "2BG": 89879
        },
        "round2": {
          "GM": 53183,
          "2AG": 93232,
          "3AG": 71797,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 59463,
          "GMR": 62392,
          "1G": 72972,
          "3BG": 75273,
          "2BG": 99233
        },
        "history": {
          "2023": 41621,
          "2024": 43934,
          "2025": 46246
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 72064,
          "2AG": 129715,
          "3AG": 97286,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 46842,
          "GMK": 82540,
          "GMR": 84831,
          "1G": 98038,
          "3BG": 104439,
          "2BG": 142993
        },
        "round2": {
          "GM": 82874,
          "2AG": 145281,
          "3AG": 111879,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 95778,
          "GMR": 97317,
          "1G": 116641,
          "3BG": 117408,
          "2BG": 158415
        },
        "history": {
          "2023": 64858,
          "2024": 68461,
          "2025": 72064
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 93624,
          "2AG": 168523,
          "3AG": 126392,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 60856,
          "GMK": 105371,
          "GMR": 108982,
          "1G": 134991,
          "3BG": 139858,
          "2BG": 187295
        },
        "round2": {
          "GM": 107668,
          "2AG": 188746,
          "3AG": 145351,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 122772,
          "GMR": 125053,
          "1G": 144772,
          "3BG": 154214,
          "2BG": 209565
        },
        "history": {
          "2023": 84262,
          "2024": 88943,
          "2025": 93624
        }
      }
    ]
  },
  {
    "id": "E015",
    "code": "E015",
    "name": "HKBK College of Engineering",
    "location": "Bengaluru",
    "established": 1997,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,87,471 / yr",
    "campusSize": "17 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://hkbk.edu.in",
    "phone": "080-7471290",
    "email": "info@hkbk.edu.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 29085,
          "2AG": 52353,
          "3AG": 39265,
          "SCG": 130883,
          "STG": 145425,
          "SNQ": 18905,
          "GMK": 32754,
          "GMR": 35106,
          "1G": 41912,
          "3BG": 43503,
          "2BG": 55960
        },
        "round2": {
          "GM": 33448,
          "2AG": 58635,
          "3AG": 45155,
          "SCG": 143971,
          "STG": 159968,
          "GMK": 36713,
          "GMR": 38703,
          "1G": 45979,
          "3BG": 50122,
          "2BG": 65017
        },
        "history": {
          "2023": 26177,
          "2024": 27631,
          "2025": 29085
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 32530,
          "2AG": 58554,
          "3AG": 43916,
          "SCG": 146385,
          "STG": 162650,
          "SNQ": 21145,
          "GMK": 36080,
          "GMR": 39111,
          "1G": 45534,
          "3BG": 47099,
          "2BG": 62941
        },
        "round2": {
          "GM": 37410,
          "2AG": 65580,
          "3AG": 50503,
          "SCG": 161024,
          "STG": 178915,
          "GMK": 41283,
          "GMR": 43445,
          "1G": 51769,
          "3BG": 53231,
          "2BG": 69552
        },
        "history": {
          "2023": 29277,
          "2024": 30904,
          "2025": 32530
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 33613,
          "2AG": 60503,
          "3AG": 45378,
          "SCG": 151259,
          "STG": 168065,
          "SNQ": 21848,
          "GMK": 37442,
          "GMR": 40138,
          "1G": 47535,
          "3BG": 48033,
          "2BG": 66224
        },
        "round2": {
          "GM": 38655,
          "2AG": 67763,
          "3AG": 52185,
          "SCG": 166385,
          "STG": 184872,
          "GMK": 42521,
          "GMR": 46509,
          "1G": 52837,
          "3BG": 54752,
          "2BG": 72278
        },
        "history": {
          "2023": 30252,
          "2024": 31932,
          "2025": 33613
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 49154,
          "2AG": 88477,
          "3AG": 66358,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31950,
          "GMK": 57196,
          "GMR": 57461,
          "1G": 70035,
          "3BG": 71326,
          "2BG": 95344
        },
        "round2": {
          "GM": 56527,
          "2AG": 99094,
          "3AG": 76312,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 65441,
          "GMR": 66390,
          "1G": 75923,
          "3BG": 81840,
          "2BG": 104985
        },
        "history": {
          "2023": 44239,
          "2024": 46696,
          "2025": 49154
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 84974,
          "2AG": 152953,
          "3AG": 114715,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 55233,
          "GMK": 97881,
          "GMR": 97305,
          "1G": 121058,
          "3BG": 121367,
          "2BG": 162153
        },
        "round2": {
          "GM": 97720,
          "2AG": 171307,
          "3AG": 131922,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 108758,
          "GMR": 116829,
          "1G": 133219,
          "3BG": 145446,
          "2BG": 182609
        },
        "history": {
          "2023": 76477,
          "2024": 80725,
          "2025": 84974
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 135686,
          "2AG": 200000,
          "3AG": 183176,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 88196,
          "GMK": 151173,
          "GMR": 158385,
          "1G": 163253,
          "3BG": 196861,
          "2BG": 213636
        },
        "round2": {
          "GM": 156039,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 178808,
          "GMR": 186990,
          "1G": 175638,
          "3BG": 216161,
          "2BG": 220699
        },
        "history": {
          "2023": 122117,
          "2024": 128902,
          "2025": 135686
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 174958,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 113723,
          "GMK": 199380,
          "GMR": 206491,
          "1G": 186061,
          "3BG": 212258,
          "2BG": 213805
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 220361,
          "GMR": 232336,
          "1G": 198485,
          "3BG": 211006,
          "2BG": 219818
        },
        "history": {
          "2023": 157462,
          "2024": 166210,
          "2025": 174958
        }
      }
    ]
  },
  {
    "id": "E017",
    "code": "E017",
    "name": "Sri Sairam College of Engineering",
    "location": "Bengaluru",
    "established": 1997,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.8 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,08,062 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sairamce.edu.in",
    "phone": "080-5077799",
    "email": "info@sairamce.edu.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 34195,
          "2AG": 61551,
          "3AG": 46163,
          "SCG": 153878,
          "STG": 170975,
          "SNQ": 22227,
          "GMK": 37515,
          "GMR": 40514,
          "1G": 49278,
          "3BG": 49528,
          "2BG": 65189
        },
        "round2": {
          "GM": 39324,
          "2AG": 68937,
          "3AG": 53087,
          "SCG": 169266,
          "STG": 188073,
          "GMK": 44383,
          "GMR": 45067,
          "1G": 54865,
          "3BG": 58588,
          "2BG": 72923
        },
        "history": {
          "2023": 30776,
          "2024": 32485,
          "2025": 34195
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 43978,
          "2AG": 79160,
          "3AG": 59370,
          "SCG": 197901,
          "STG": 200000,
          "SNQ": 28586,
          "GMK": 49197,
          "GMR": 50914,
          "1G": 62155,
          "3BG": 65390,
          "2BG": 83354
        },
        "round2": {
          "GM": 50575,
          "2AG": 88659,
          "3AG": 68276,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 55903,
          "GMR": 60918,
          "1G": 70936,
          "3BG": 73273,
          "2BG": 94513
        },
        "history": {
          "2023": 39580,
          "2024": 41779,
          "2025": 43978
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 42593,
          "2AG": 76667,
          "3AG": 57501,
          "SCG": 191669,
          "STG": 200000,
          "SNQ": 27685,
          "GMK": 47542,
          "GMR": 50444,
          "1G": 58837,
          "3BG": 60530,
          "2BG": 84885
        },
        "round2": {
          "GM": 48982,
          "2AG": 85867,
          "3AG": 66126,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 56735,
          "GMR": 57367,
          "1G": 66075,
          "3BG": 70325,
          "2BG": 90590
        },
        "history": {
          "2023": 38334,
          "2024": 40463,
          "2025": 42593
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 65361,
          "2AG": 117650,
          "3AG": 88237,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 42485,
          "GMK": 72228,
          "GMR": 79159,
          "1G": 93875,
          "3BG": 94399,
          "2BG": 130624
        },
        "round2": {
          "GM": 75165,
          "2AG": 131768,
          "3AG": 101473,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 85406,
          "GMR": 89283,
          "1G": 102522,
          "3BG": 112210,
          "2BG": 140316
        },
        "history": {
          "2023": 58825,
          "2024": 62093,
          "2025": 65361
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 107422,
          "2AG": 193360,
          "3AG": 145020,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 69824,
          "GMK": 124168,
          "GMR": 129830,
          "1G": 150049,
          "3BG": 155494,
          "2BG": 206150
        },
        "round2": {
          "GM": 123535,
          "2AG": 200000,
          "3AG": 166773,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 136778,
          "GMR": 148655,
          "1G": 164031,
          "3BG": 178508,
          "2BG": 219352
        },
        "history": {
          "2023": 96680,
          "2024": 102051,
          "2025": 107422
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 167628,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 108958,
          "GMK": 191855,
          "GMR": 197425,
          "1G": 184635,
          "3BG": 213889,
          "2BG": 218333
        },
        "round2": {
          "GM": 192772,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 212709,
          "GMR": 224183,
          "1G": 194866,
          "3BG": 213239,
          "2BG": 217730
        },
        "history": {
          "2023": 150865,
          "2024": 159247,
          "2025": 167628
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 225484,
          "GMR": 237235,
          "1G": 200810,
          "3BG": 219130,
          "2BG": 220771
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 222117,
          "GMR": 240848,
          "1G": 203439,
          "3BG": 213958,
          "2BG": 221616
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E019",
    "code": "E019",
    "name": "Acharya Institute of Technology (AIT)",
    "location": "Bengaluru",
    "established": 2000,
    "type": "Private",
    "nirf": 185,
    "naac": "A",
    "avgPackage": "6 LPA",
    "highestPackage": "26.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,83,172 / yr",
    "campusSize": "120 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://acharya.ac.in",
    "phone": "080-7905291",
    "email": "info@acharya.ac.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 20928,
          "2AG": 37670,
          "3AG": 28253,
          "SCG": 94176,
          "STG": 104640,
          "SNQ": 13603,
          "GMK": 23504,
          "GMR": 24735,
          "1G": 29068,
          "3BG": 30577,
          "2BG": 40948
        },
        "round2": {
          "GM": 24067,
          "2AG": 42190,
          "3AG": 32491,
          "SCG": 103594,
          "STG": 115104,
          "GMK": 26823,
          "GMR": 27856,
          "1G": 34002,
          "3BG": 34960,
          "2BG": 46881
        },
        "history": {
          "2023": 18835,
          "2024": 19882,
          "2025": 20928
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 26186,
          "2AG": 47135,
          "3AG": 35351,
          "SCG": 117837,
          "STG": 130930,
          "SNQ": 17021,
          "GMK": 28829,
          "GMR": 30002,
          "1G": 36396,
          "3BG": 37068,
          "2BG": 51017
        },
        "round2": {
          "GM": 30114,
          "2AG": 52791,
          "3AG": 40654,
          "SCG": 129621,
          "STG": 144023,
          "GMK": 34977,
          "GMR": 36114,
          "1G": 40901,
          "3BG": 44245,
          "2BG": 55882
        },
        "history": {
          "2023": 23567,
          "2024": 24877,
          "2025": 26186
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 25899,
          "2AG": 46618,
          "3AG": 34964,
          "SCG": 116546,
          "STG": 129495,
          "SNQ": 16834,
          "GMK": 30051,
          "GMR": 29962,
          "1G": 35533,
          "3BG": 38653,
          "2BG": 49539
        },
        "round2": {
          "GM": 29784,
          "2AG": 52212,
          "3AG": 40209,
          "SCG": 128201,
          "STG": 142445,
          "GMK": 34154,
          "GMR": 34370,
          "1G": 41819,
          "3BG": 43677,
          "2BG": 56658
        },
        "history": {
          "2023": 23309,
          "2024": 24604,
          "2025": 25899
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 36218,
          "2AG": 65192,
          "3AG": 48894,
          "SCG": 162981,
          "STG": 181090,
          "SNQ": 23542,
          "GMK": 41836,
          "GMR": 42039,
          "1G": 50290,
          "3BG": 51325,
          "2BG": 71564
        },
        "round2": {
          "GM": 41651,
          "2AG": 73015,
          "3AG": 56228,
          "SCG": 179279,
          "STG": 199199,
          "GMK": 46077,
          "GMR": 48683,
          "1G": 57997,
          "3BG": 61211,
          "2BG": 80638
        },
        "history": {
          "2023": 32596,
          "2024": 34407,
          "2025": 36218
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 65806,
          "2AG": 118451,
          "3AG": 88838,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 42774,
          "GMK": 74476,
          "GMR": 75714,
          "1G": 93306,
          "3BG": 94685,
          "2BG": 125076
        },
        "round2": {
          "GM": 75677,
          "2AG": 132665,
          "3AG": 102164,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 87618,
          "GMR": 88681,
          "1G": 103044,
          "3BG": 107058,
          "2BG": 140670
        },
        "history": {
          "2023": 59225,
          "2024": 62516,
          "2025": 65806
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 106970,
          "2AG": 192546,
          "3AG": 144410,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 69531,
          "GMK": 124394,
          "GMR": 125664,
          "1G": 145806,
          "3BG": 158029,
          "2BG": 209809
        },
        "round2": {
          "GM": 123015,
          "2AG": 200000,
          "3AG": 166072,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 137952,
          "GMR": 147337,
          "1G": 160656,
          "3BG": 183583,
          "2BG": 210756
        },
        "history": {
          "2023": 96273,
          "2024": 101622,
          "2025": 106970
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 122971,
          "2AG": 200000,
          "3AG": 166011,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 79931,
          "GMK": 142600,
          "GMR": 148440,
          "1G": 161817,
          "3BG": 178043,
          "2BG": 215523
        },
        "round2": {
          "GM": 141417,
          "2AG": 200000,
          "3AG": 190913,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 158316,
          "GMR": 169093,
          "1G": 167833,
          "3BG": 201659,
          "2BG": 217716
        },
        "history": {
          "2023": 110674,
          "2024": 116822,
          "2025": 122971
        }
      }
    ]
  },
  {
    "id": "E020",
    "code": "E020",
    "name": "Don Bosco Institute of Technology (DBIT)",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "5.2 LPA",
    "highestPackage": "20.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,26,226 / yr",
    "campusSize": "36 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://dbit.co.in",
    "phone": "080-9879287",
    "email": "info@dbit.co.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 26184,
          "2AG": 47131,
          "3AG": 35348,
          "SCG": 117828,
          "STG": 130920,
          "SNQ": 17020,
          "GMK": 29548,
          "GMR": 30810,
          "1G": 35768,
          "3BG": 38721,
          "2BG": 52348
        },
        "round2": {
          "GM": 30112,
          "2AG": 52787,
          "3AG": 40650,
          "SCG": 129611,
          "STG": 144012,
          "GMK": 34199,
          "GMR": 35695,
          "1G": 42493,
          "3BG": 43403,
          "2BG": 57671
        },
        "history": {
          "2023": 23566,
          "2024": 24875,
          "2025": 26184
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 31409,
          "2AG": 56536,
          "3AG": 42402,
          "SCG": 141341,
          "STG": 157045,
          "SNQ": 20416,
          "GMK": 36363,
          "GMR": 36470,
          "1G": 44325,
          "3BG": 44890,
          "2BG": 62238
        },
        "round2": {
          "GM": 36120,
          "2AG": 63320,
          "3AG": 48762,
          "SCG": 155475,
          "STG": 172750,
          "GMK": 41060,
          "GMR": 42722,
          "1G": 51168,
          "3BG": 53443,
          "2BG": 66562
        },
        "history": {
          "2023": 28268,
          "2024": 29839,
          "2025": 31409
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 32641,
          "2AG": 58754,
          "3AG": 44065,
          "SCG": 146885,
          "STG": 163205,
          "SNQ": 21217,
          "GMK": 37575,
          "GMR": 38575,
          "1G": 45343,
          "3BG": 48533,
          "2BG": 62667
        },
        "round2": {
          "GM": 37537,
          "2AG": 65804,
          "3AG": 50675,
          "SCG": 161574,
          "STG": 179526,
          "GMK": 41979,
          "GMR": 45580,
          "1G": 51966,
          "3BG": 53336,
          "2BG": 71161
        },
        "history": {
          "2023": 29377,
          "2024": 31009,
          "2025": 32641
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 48853,
          "2AG": 87935,
          "3AG": 65952,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31754,
          "GMK": 55841,
          "GMR": 58944,
          "1G": 66577,
          "3BG": 72279,
          "2BG": 94989
        },
        "round2": {
          "GM": 56181,
          "2AG": 98487,
          "3AG": 75845,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62739,
          "GMR": 67489,
          "1G": 75731,
          "3BG": 81018,
          "2BG": 107151
        },
        "history": {
          "2023": 43968,
          "2024": 46410,
          "2025": 48853
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 75513,
          "2AG": 135923,
          "3AG": 101943,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49083,
          "GMK": 86037,
          "GMR": 86900,
          "1G": 106922,
          "3BG": 112909,
          "2BG": 151094
        },
        "round2": {
          "GM": 86840,
          "2AG": 152234,
          "3AG": 117234,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 98159,
          "GMR": 101083,
          "1G": 120340,
          "3BG": 123170,
          "2BG": 161690
        },
        "history": {
          "2023": 67962,
          "2024": 71737,
          "2025": 75513
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 133856,
          "2AG": 200000,
          "3AG": 180706,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 87006,
          "GMK": 154181,
          "GMR": 155334,
          "1G": 166887,
          "3BG": 197512,
          "2BG": 213377
        },
        "round2": {
          "GM": 153934,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 176892,
          "GMR": 185728,
          "1G": 174164,
          "3BG": 222409,
          "2BG": 214107
        },
        "history": {
          "2023": 120470,
          "2024": 127163,
          "2025": 133856
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 156530,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 101745,
          "GMK": 174285,
          "GMR": 184956,
          "1G": 176711,
          "3BG": 217317,
          "2BG": 216829
        },
        "round2": {
          "GM": 180010,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 201266,
          "GMR": 210879,
          "1G": 191966,
          "3BG": 219098,
          "2BG": 221188
        },
        "history": {
          "2023": 140877,
          "2024": 148704,
          "2025": 156530
        }
      }
    ]
  },
  {
    "id": "E057",
    "code": "E057",
    "name": "Global Academy of Technology (GAT)",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "6.8 LPA",
    "highestPackage": "28.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,86,513 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://gat.ac.in",
    "phone": "080-5166759",
    "email": "info@gat.ac.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 12845,
          "2AG": 23121,
          "3AG": 17341,
          "SCG": 57803,
          "STG": 64225,
          "SNQ": 8349,
          "GMK": 14193,
          "GMR": 15213,
          "1G": 17734,
          "3BG": 18958,
          "2BG": 24267
        },
        "round2": {
          "GM": 14772,
          "2AG": 25896,
          "3AG": 19942,
          "SCG": 63583,
          "STG": 70648,
          "GMK": 16951,
          "GMR": 17742,
          "1G": 20905,
          "3BG": 21915,
          "2BG": 27963
        },
        "history": {
          "2023": 11561,
          "2024": 12203,
          "2025": 12845
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 15168,
          "2AG": 27302,
          "3AG": 20477,
          "SCG": 68256,
          "STG": 75840,
          "SNQ": 9859,
          "GMK": 17012,
          "GMR": 18189,
          "1G": 21850,
          "3BG": 21722,
          "2BG": 29652
        },
        "round2": {
          "GM": 17443,
          "2AG": 30578,
          "3AG": 23549,
          "SCG": 75082,
          "STG": 83424,
          "GMK": 19357,
          "GMR": 20244,
          "1G": 24081,
          "3BG": 24958,
          "2BG": 33540
        },
        "history": {
          "2023": 13651,
          "2024": 14410,
          "2025": 15168
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 15971,
          "2AG": 28748,
          "3AG": 21561,
          "SCG": 71870,
          "STG": 79855,
          "SNQ": 10381,
          "GMK": 18554,
          "GMR": 18928,
          "1G": 22900,
          "3BG": 23525,
          "2BG": 30870
        },
        "round2": {
          "GM": 18367,
          "2AG": 32198,
          "3AG": 24795,
          "SCG": 79057,
          "STG": 87841,
          "GMK": 20902,
          "GMR": 21757,
          "1G": 25206,
          "3BG": 27133,
          "2BG": 34543
        },
        "history": {
          "2023": 14374,
          "2024": 15172,
          "2025": 15971
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 23189,
          "2AG": 41740,
          "3AG": 31305,
          "SCG": 104351,
          "STG": 115945,
          "SNQ": 15073,
          "GMK": 26880,
          "GMR": 27215,
          "1G": 33384,
          "3BG": 34127,
          "2BG": 45642
        },
        "round2": {
          "GM": 26667,
          "2AG": 46749,
          "3AG": 36001,
          "SCG": 114786,
          "STG": 127540,
          "GMK": 30643,
          "GMR": 31408,
          "1G": 35731,
          "3BG": 38215,
          "2BG": 51807
        },
        "history": {
          "2023": 20870,
          "2024": 22030,
          "2025": 23189
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 39232,
          "2AG": 70618,
          "3AG": 52963,
          "SCG": 176544,
          "STG": 196160,
          "SNQ": 25501,
          "GMK": 43668,
          "GMR": 47052,
          "1G": 54602,
          "3BG": 58270,
          "2BG": 77565
        },
        "round2": {
          "GM": 45117,
          "2AG": 79092,
          "3AG": 60907,
          "SCG": 194198,
          "STG": 200000,
          "GMK": 51132,
          "GMR": 54208,
          "1G": 63832,
          "3BG": 67369,
          "2BG": 86519
        },
        "history": {
          "2023": 35309,
          "2024": 37270,
          "2025": 39232
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 66194,
          "2AG": 119149,
          "3AG": 89362,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 43026,
          "GMK": 73677,
          "GMR": 75822,
          "1G": 94958,
          "3BG": 96933,
          "2BG": 125569
        },
        "round2": {
          "GM": 76123,
          "2AG": 133447,
          "3AG": 102766,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 86853,
          "GMR": 87564,
          "1G": 104299,
          "3BG": 111059,
          "2BG": 143587
        },
        "history": {
          "2023": 59575,
          "2024": 62884,
          "2025": 66194
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 81074,
          "2AG": 145933,
          "3AG": 109450,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 52698,
          "GMK": 93931,
          "GMR": 94539,
          "1G": 113110,
          "3BG": 119756,
          "2BG": 158108
        },
        "round2": {
          "GM": 93235,
          "2AG": 163445,
          "3AG": 125867,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 104873,
          "GMR": 107979,
          "1G": 126274,
          "3BG": 133748,
          "2BG": 181250
        },
        "history": {
          "2023": 72967,
          "2024": 77020,
          "2025": 81074
        }
      }
    ]
  },
  {
    "id": "E058",
    "code": "E058",
    "name": "Sapthagiri College of Engineering",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.6 LPA",
    "highestPackage": "21.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,62,638 / yr",
    "campusSize": "8 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sapthagiri.edu.in",
    "phone": "080-3548804",
    "email": "info@sapthagiri.edu.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 20748,
          "2AG": 37346,
          "3AG": 28010,
          "SCG": 93366,
          "STG": 103740,
          "SNQ": 13486,
          "GMK": 23696,
          "GMR": 24184,
          "1G": 28554,
          "3BG": 29761,
          "2BG": 41182
        },
        "round2": {
          "GM": 23860,
          "2AG": 41828,
          "3AG": 32211,
          "SCG": 102703,
          "STG": 114114,
          "GMK": 27330,
          "GMR": 27986,
          "1G": 32903,
          "3BG": 34160,
          "2BG": 45319
        },
        "history": {
          "2023": 18673,
          "2024": 19711,
          "2025": 20748
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 23986,
          "2AG": 43175,
          "3AG": 32381,
          "SCG": 107937,
          "STG": 119930,
          "SNQ": 15591,
          "GMK": 26315,
          "GMR": 27788,
          "1G": 32621,
          "3BG": 35448,
          "2BG": 47822
        },
        "round2": {
          "GM": 27584,
          "2AG": 48356,
          "3AG": 37238,
          "SCG": 118731,
          "STG": 131923,
          "GMK": 32044,
          "GMR": 31766,
          "1G": 37005,
          "3BG": 39031,
          "2BG": 51126
        },
        "history": {
          "2023": 21587,
          "2024": 22787,
          "2025": 23986
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 26184,
          "2AG": 47131,
          "3AG": 35348,
          "SCG": 117828,
          "STG": 130920,
          "SNQ": 17020,
          "GMK": 29289,
          "GMR": 31374,
          "1G": 36500,
          "3BG": 37756,
          "2BG": 52363
        },
        "round2": {
          "GM": 30112,
          "2AG": 52787,
          "3AG": 40650,
          "SCG": 129611,
          "STG": 144012,
          "GMK": 34193,
          "GMR": 36128,
          "1G": 41863,
          "3BG": 43560,
          "2BG": 57000
        },
        "history": {
          "2023": 23566,
          "2024": 24875,
          "2025": 26184
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 35240,
          "2AG": 63432,
          "3AG": 47574,
          "SCG": 158580,
          "STG": 176200,
          "SNQ": 22906,
          "GMK": 40199,
          "GMR": 42437,
          "1G": 48036,
          "3BG": 51202,
          "2BG": 68016
        },
        "round2": {
          "GM": 40526,
          "2AG": 71044,
          "3AG": 54710,
          "SCG": 174438,
          "STG": 193820,
          "GMK": 44612,
          "GMR": 47448,
          "1G": 57453,
          "3BG": 59833,
          "2BG": 77521
        },
        "history": {
          "2023": 31716,
          "2024": 33478,
          "2025": 35240
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 61426,
          "2AG": 110567,
          "3AG": 82925,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 39927,
          "GMK": 68650,
          "GMR": 71766,
          "1G": 86706,
          "3BG": 87007,
          "2BG": 122526
        },
        "round2": {
          "GM": 70640,
          "2AG": 123835,
          "3AG": 95364,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 80295,
          "GMR": 82160,
          "1G": 98739,
          "3BG": 100812,
          "2BG": 132506
        },
        "history": {
          "2023": 55283,
          "2024": 58355,
          "2025": 61426
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 98563,
          "2AG": 177413,
          "3AG": 133060,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 64066,
          "GMK": 108563,
          "GMR": 113837,
          "1G": 140964,
          "3BG": 146359,
          "2BG": 195024
        },
        "round2": {
          "GM": 113347,
          "2AG": 198703,
          "3AG": 153019,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 124630,
          "GMR": 131618,
          "1G": 151505,
          "3BG": 163232,
          "2BG": 214647
        },
        "history": {
          "2023": 88707,
          "2024": 93635,
          "2025": 98563
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 118819,
          "2AG": 200000,
          "3AG": 160406,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 77232,
          "GMK": 133713,
          "GMR": 141218,
          "1G": 161491,
          "3BG": 178210,
          "2BG": 210550
        },
        "round2": {
          "GM": 136642,
          "2AG": 200000,
          "3AG": 184467,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 151777,
          "GMR": 164304,
          "1G": 172016,
          "3BG": 199180,
          "2BG": 222226
        },
        "history": {
          "2023": 106937,
          "2024": 112878,
          "2025": 118819
        }
      }
    ]
  },
  {
    "id": "E059",
    "code": "E059",
    "name": "Atria Institute of Technology",
    "location": "Bengaluru",
    "established": 2000,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.5 LPA",
    "highestPackage": "20.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,25,098 / yr",
    "campusSize": "17 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://atria.edu",
    "phone": "080-1600768",
    "email": "info@atria.edu",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 22906,
          "2AG": 41231,
          "3AG": 30923,
          "SCG": 103077,
          "STG": 114530,
          "SNQ": 14889,
          "GMK": 25738,
          "GMR": 26477,
          "1G": 32041,
          "3BG": 32452,
          "2BG": 43459
        },
        "round2": {
          "GM": 26342,
          "2AG": 46179,
          "3AG": 35561,
          "SCG": 113385,
          "STG": 125983,
          "GMK": 29083,
          "GMR": 30348,
          "1G": 35731,
          "3BG": 38029,
          "2BG": 50815
        },
        "history": {
          "2023": 20615,
          "2024": 21761,
          "2025": 22906
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 25151,
          "2AG": 45272,
          "3AG": 33954,
          "SCG": 113180,
          "STG": 125755,
          "SNQ": 16348,
          "GMK": 29228,
          "GMR": 29524,
          "1G": 34850,
          "3BG": 37214,
          "2BG": 49956
        },
        "round2": {
          "GM": 28924,
          "2AG": 50705,
          "3AG": 39047,
          "SCG": 124498,
          "STG": 138331,
          "GMK": 32006,
          "GMR": 33279,
          "1G": 40712,
          "3BG": 43355,
          "2BG": 56154
        },
        "history": {
          "2023": 22636,
          "2024": 23893,
          "2025": 25151
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 27208,
          "2AG": 48974,
          "3AG": 36731,
          "SCG": 122436,
          "STG": 136040,
          "SNQ": 17685,
          "GMK": 31074,
          "GMR": 32208,
          "1G": 39181,
          "3BG": 39138,
          "2BG": 53526
        },
        "round2": {
          "GM": 31289,
          "2AG": 54851,
          "3AG": 42241,
          "SCG": 134680,
          "STG": 149644,
          "GMK": 35700,
          "GMR": 37048,
          "1G": 42099,
          "3BG": 46437,
          "2BG": 59225
        },
        "history": {
          "2023": 24487,
          "2024": 25848,
          "2025": 27208
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 40269,
          "2AG": 72484,
          "3AG": 54363,
          "SCG": 181211,
          "STG": 200000,
          "SNQ": 26175,
          "GMK": 45601,
          "GMR": 47355,
          "1G": 56218,
          "3BG": 60336,
          "2BG": 79552
        },
        "round2": {
          "GM": 46309,
          "2AG": 81182,
          "3AG": 62517,
          "SCG": 199332,
          "STG": 200000,
          "GMK": 51320,
          "GMR": 55344,
          "1G": 63154,
          "3BG": 67783,
          "2BG": 90119
        },
        "history": {
          "2023": 36242,
          "2024": 38256,
          "2025": 40269
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 63887,
          "2AG": 114997,
          "3AG": 86247,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 41527,
          "GMK": 72893,
          "GMR": 76377,
          "1G": 91938,
          "3BG": 92205,
          "2BG": 127443
        },
        "round2": {
          "GM": 73470,
          "2AG": 128797,
          "3AG": 99184,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 81154,
          "GMR": 88487,
          "1G": 103561,
          "3BG": 105874,
          "2BG": 135916
        },
        "history": {
          "2023": 57498,
          "2024": 60693,
          "2025": 63887
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 112446,
          "2AG": 200000,
          "3AG": 151802,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 73090,
          "GMK": 124364,
          "GMR": 134589,
          "1G": 154519,
          "3BG": 163279,
          "2BG": 212757
        },
        "round2": {
          "GM": 129313,
          "2AG": 200000,
          "3AG": 174572,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 143306,
          "GMR": 154676,
          "1G": 168954,
          "3BG": 191561,
          "2BG": 212214
        },
        "history": {
          "2023": 101201,
          "2024": 106824,
          "2025": 112446
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 138370,
          "2AG": 200000,
          "3AG": 186800,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 89941,
          "GMK": 154908,
          "GMR": 167893,
          "1G": 165552,
          "3BG": 207490,
          "2BG": 217015
        },
        "round2": {
          "GM": 159126,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 178678,
          "GMR": 189323,
          "1G": 176389,
          "3BG": 220689,
          "2BG": 220904
        },
        "history": {
          "2023": 124533,
          "2024": 131452,
          "2025": 138370
        }
      }
    ]
  },
  {
    "id": "E061",
    "code": "E061",
    "name": "KS Institute of Technology (KSIT)",
    "location": "Bengaluru",
    "established": 1999,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "5.4 LPA",
    "highestPackage": "19.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,74,670 / yr",
    "campusSize": "5 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://ksit.ac.in",
    "phone": "080-2229696",
    "email": "info@ksit.ac.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 23857,
          "2AG": 42943,
          "3AG": 32207,
          "SCG": 107357,
          "STG": 119285,
          "SNQ": 15507,
          "GMK": 26728,
          "GMR": 28585,
          "1G": 32592,
          "3BG": 33848,
          "2BG": 45401
        },
        "round2": {
          "GM": 27436,
          "2AG": 48096,
          "3AG": 37038,
          "SCG": 118093,
          "STG": 131214,
          "GMK": 31008,
          "GMR": 32159,
          "1G": 38239,
          "3BG": 39694,
          "2BG": 52520
        },
        "history": {
          "2023": 21471,
          "2024": 22664,
          "2025": 23857
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 28572,
          "2AG": 51430,
          "3AG": 38572,
          "SCG": 128574,
          "STG": 142860,
          "SNQ": 18572,
          "GMK": 33035,
          "GMR": 33170,
          "1G": 39972,
          "3BG": 40447,
          "2BG": 54105
        },
        "round2": {
          "GM": 32858,
          "2AG": 57602,
          "3AG": 44358,
          "SCG": 141431,
          "STG": 157146,
          "GMK": 37306,
          "GMR": 39156,
          "1G": 46184,
          "3BG": 48476,
          "2BG": 63195
        },
        "history": {
          "2023": 25715,
          "2024": 27143,
          "2025": 28572
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 31633,
          "2AG": 56939,
          "3AG": 42705,
          "SCG": 142349,
          "STG": 158165,
          "SNQ": 20561,
          "GMK": 34841,
          "GMR": 37171,
          "1G": 45275,
          "3BG": 45108,
          "2BG": 61648
        },
        "round2": {
          "GM": 36378,
          "2AG": 63772,
          "3AG": 49111,
          "SCG": 156584,
          "STG": 173982,
          "GMK": 40962,
          "GMR": 42713,
          "1G": 50872,
          "3BG": 52511,
          "2BG": 67849
        },
        "history": {
          "2023": 28470,
          "2024": 30051,
          "2025": 31633
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 46720,
          "2AG": 84096,
          "3AG": 63072,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30368,
          "GMK": 53207,
          "GMR": 53709,
          "1G": 67001,
          "3BG": 67515,
          "2BG": 88772
        },
        "round2": {
          "GM": 53728,
          "2AG": 94188,
          "3AG": 72533,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 61545,
          "GMR": 61652,
          "1G": 73584,
          "3BG": 76199,
          "2BG": 101492
        },
        "history": {
          "2023": 42048,
          "2024": 44384,
          "2025": 46720
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 71700,
          "2AG": 129060,
          "3AG": 96795,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 46605,
          "GMK": 80402,
          "GMR": 83316,
          "1G": 97660,
          "3BG": 106260,
          "2BG": 143344
        },
        "round2": {
          "GM": 82455,
          "2AG": 144547,
          "3AG": 111314,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 95334,
          "GMR": 98882,
          "1G": 110227,
          "3BG": 117976,
          "2BG": 153412
        },
        "history": {
          "2023": 64530,
          "2024": 68115,
          "2025": 71700
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 121273,
          "2AG": 200000,
          "3AG": 163719,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 78827,
          "GMK": 139317,
          "GMR": 142905,
          "1G": 164564,
          "3BG": 173334,
          "2BG": 218778
        },
        "round2": {
          "GM": 139464,
          "2AG": 200000,
          "3AG": 188277,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 158076,
          "GMR": 165697,
          "1G": 167858,
          "3BG": 202679,
          "2BG": 217416
        },
        "history": {
          "2023": 109146,
          "2024": 115209,
          "2025": 121273
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 150034,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 97522,
          "GMK": 171064,
          "GMR": 176372,
          "1G": 175036,
          "3BG": 217641,
          "2BG": 214092
        },
        "round2": {
          "GM": 172539,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 195305,
          "GMR": 206761,
          "1G": 184281,
          "3BG": 216125,
          "2BG": 216671
        },
        "history": {
          "2023": 135031,
          "2024": 142532,
          "2025": 150034
        }
      }
    ]
  },
  {
    "id": "E062",
    "code": "E062",
    "name": "BNM Institute of Technology (BNMIT)",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Private",
    "nirf": 156,
    "naac": "A",
    "avgPackage": "7.8 LPA",
    "highestPackage": "40.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,87,388 / yr",
    "campusSize": "4 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://bnmit.org",
    "phone": "080-5885086",
    "email": "info@bnmit.org",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 8522,
          "2AG": 15340,
          "3AG": 11505,
          "SCG": 38349,
          "STG": 42610,
          "SNQ": 5539,
          "GMK": 9477,
          "GMR": 10276,
          "1G": 11657,
          "3BG": 12691,
          "2BG": 16281
        },
        "round2": {
          "GM": 9800,
          "2AG": 17181,
          "3AG": 13231,
          "SCG": 42184,
          "STG": 46871,
          "GMK": 10785,
          "GMR": 11595,
          "1G": 13710,
          "3BG": 14471,
          "2BG": 18779
        },
        "history": {
          "2023": 7670,
          "2024": 8096,
          "2025": 8522
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 10251,
          "2AG": 18452,
          "3AG": 13839,
          "SCG": 46130,
          "STG": 51255,
          "SNQ": 6663,
          "GMK": 11447,
          "GMR": 12148,
          "1G": 14401,
          "3BG": 15013,
          "2BG": 20139
        },
        "round2": {
          "GM": 11789,
          "2AG": 20666,
          "3AG": 15915,
          "SCG": 50743,
          "STG": 56381,
          "GMK": 12980,
          "GMR": 14012,
          "1G": 16643,
          "3BG": 17529,
          "2BG": 21993
        },
        "history": {
          "2023": 9226,
          "2024": 9738,
          "2025": 10251
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 10304,
          "2AG": 18547,
          "3AG": 13910,
          "SCG": 46368,
          "STG": 51520,
          "SNQ": 6698,
          "GMK": 11966,
          "GMR": 12273,
          "1G": 14811,
          "3BG": 15118,
          "2BG": 19701
        },
        "round2": {
          "GM": 11850,
          "2AG": 20773,
          "3AG": 15996,
          "SCG": 51005,
          "STG": 56672,
          "GMK": 13459,
          "GMR": 13599,
          "1G": 15930,
          "3BG": 16773,
          "2BG": 22570
        },
        "history": {
          "2023": 9274,
          "2024": 9789,
          "2025": 10304
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 15582,
          "2AG": 28048,
          "3AG": 21036,
          "SCG": 70119,
          "STG": 77910,
          "SNQ": 10128,
          "GMK": 17371,
          "GMR": 18514,
          "1G": 22184,
          "3BG": 22961,
          "2BG": 30499
        },
        "round2": {
          "GM": 17919,
          "2AG": 31414,
          "3AG": 24191,
          "SCG": 77131,
          "STG": 85701,
          "GMK": 20833,
          "GMR": 21510,
          "1G": 23962,
          "3BG": 26594,
          "2BG": 33986
        },
        "history": {
          "2023": 14024,
          "2024": 14803,
          "2025": 15582
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 24558,
          "2AG": 44204,
          "3AG": 33153,
          "SCG": 110511,
          "STG": 122790,
          "SNQ": 15963,
          "GMK": 27757,
          "GMR": 29738,
          "1G": 34322,
          "3BG": 36339,
          "2BG": 47748
        },
        "round2": {
          "GM": 28242,
          "2AG": 49508,
          "3AG": 38126,
          "SCG": 121562,
          "STG": 135069,
          "GMK": 31712,
          "GMR": 34165,
          "1G": 39296,
          "3BG": 42168,
          "2BG": 53327
        },
        "history": {
          "2023": 22102,
          "2024": 23330,
          "2025": 24558
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 43333,
          "2AG": 77999,
          "3AG": 58500,
          "SCG": 194999,
          "STG": 200000,
          "SNQ": 28166,
          "GMK": 49034,
          "GMR": 51669,
          "1G": 59743,
          "3BG": 63374,
          "2BG": 82555
        },
        "round2": {
          "GM": 49833,
          "2AG": 87359,
          "3AG": 67275,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 55034,
          "GMR": 57638,
          "1G": 69856,
          "3BG": 74501,
          "2BG": 94270
        },
        "history": {
          "2023": 39000,
          "2024": 41166,
          "2025": 43333
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 48524,
          "2AG": 87343,
          "3AG": 65507,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31541,
          "GMK": 54254,
          "GMR": 57580,
          "1G": 69126,
          "3BG": 71017,
          "2BG": 93706
        },
        "round2": {
          "GM": 55803,
          "2AG": 97824,
          "3AG": 75333,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 63824,
          "GMR": 67058,
          "1G": 78774,
          "3BG": 80732,
          "2BG": 107147
        },
        "history": {
          "2023": 43672,
          "2024": 46098,
          "2025": 48524
        }
      },
      {
        "branch": "DS",
        "round1": {
          "GM": 11979,
          "2AG": 21562,
          "3AG": 16172,
          "SCG": 53906,
          "STG": 59895,
          "SNQ": 7786,
          "GMK": 13503,
          "GMR": 13920,
          "1G": 17098,
          "3BG": 17627,
          "2BG": 23971
        },
        "round2": {
          "GM": 13776,
          "2AG": 24149,
          "3AG": 18598,
          "SCG": 59297,
          "STG": 65885,
          "GMK": 15551,
          "GMR": 16424,
          "1G": 18625,
          "3BG": 19499,
          "2BG": 25521
        },
        "history": {
          "2023": 10781,
          "2024": 11380,
          "2025": 11979
        }
      },
      {
        "branch": "CY",
        "round1": {
          "GM": 11808,
          "2AG": 21254,
          "3AG": 15941,
          "SCG": 53136,
          "STG": 59040,
          "SNQ": 7675,
          "GMK": 13251,
          "GMR": 13812,
          "1G": 16608,
          "3BG": 16803,
          "2BG": 23264
        },
        "round2": {
          "GM": 13579,
          "2AG": 23804,
          "3AG": 18332,
          "SCG": 58450,
          "STG": 64944,
          "GMK": 15046,
          "GMR": 16351,
          "1G": 18955,
          "3BG": 19762,
          "2BG": 25281
        },
        "history": {
          "2023": 10627,
          "2024": 11218,
          "2025": 11808
        }
      },
      {
        "branch": "RO",
        "round1": {
          "GM": 29561,
          "2AG": 53210,
          "3AG": 39907,
          "SCG": 133025,
          "STG": 147805,
          "SNQ": 19215,
          "GMK": 34234,
          "GMR": 35271,
          "1G": 42560,
          "3BG": 42028,
          "2BG": 59008
        },
        "round2": {
          "GM": 33995,
          "2AG": 59595,
          "3AG": 45893,
          "SCG": 146328,
          "STG": 162586,
          "GMK": 37919,
          "GMR": 41095,
          "1G": 47109,
          "3BG": 49865,
          "2BG": 65275
        },
        "history": {
          "2023": 26605,
          "2024": 28083,
          "2025": 29561
        }
      }
    ]
  },
  {
    "id": "E063",
    "code": "E063",
    "name": "Alliance University",
    "location": "Bengaluru",
    "established": 2010,
    "type": "Private University",
    "nirf": 125,
    "naac": "A+",
    "avgPackage": "6.8 LPA",
    "highestPackage": "30.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,24,740 / yr",
    "campusSize": "60 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Smart Classrooms",
      "Incubation Center",
      "Gymnasium & Cafeteria",
      "Wi-Fi Campus"
    ],
    "website": "https://alliance.edu.in",
    "phone": "080-2319701",
    "email": "info@alliance.edu.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 18134,
          "2AG": 32641,
          "3AG": 24481,
          "SCG": 81603,
          "STG": 90670,
          "SNQ": 11787,
          "GMK": 19896,
          "GMR": 21527,
          "1G": 26028,
          "3BG": 26515,
          "2BG": 35161
        },
        "round2": {
          "GM": 20854,
          "2AG": 36558,
          "3AG": 28153,
          "SCG": 89763,
          "STG": 99737,
          "GMK": 23236,
          "GMR": 24658,
          "1G": 29246,
          "3BG": 30027,
          "2BG": 40648
        },
        "history": {
          "2023": 16321,
          "2024": 17227,
          "2025": 18134
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 21878,
          "2AG": 39380,
          "3AG": 29535,
          "SCG": 98451,
          "STG": 109390,
          "SNQ": 14221,
          "GMK": 24674,
          "GMR": 25213,
          "1G": 29775,
          "3BG": 31796,
          "2BG": 42327
        },
        "round2": {
          "GM": 25160,
          "2AG": 44106,
          "3AG": 33965,
          "SCG": 108296,
          "STG": 120329,
          "GMK": 28489,
          "GMR": 30048,
          "1G": 34237,
          "3BG": 36735,
          "2BG": 48563
        },
        "history": {
          "2023": 19690,
          "2024": 20784,
          "2025": 21878
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 23714,
          "2AG": 42685,
          "3AG": 32014,
          "SCG": 106713,
          "STG": 118570,
          "SNQ": 15414,
          "GMK": 26409,
          "GMR": 27722,
          "1G": 32440,
          "3BG": 34388,
          "2BG": 44783
        },
        "round2": {
          "GM": 27271,
          "2AG": 47807,
          "3AG": 36816,
          "SCG": 117384,
          "STG": 130427,
          "GMK": 30531,
          "GMR": 32478,
          "1G": 37879,
          "3BG": 38730,
          "2BG": 51756
        },
        "history": {
          "2023": 21343,
          "2024": 22528,
          "2025": 23714
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 32728,
          "2AG": 58910,
          "3AG": 44183,
          "SCG": 147276,
          "STG": 163640,
          "SNQ": 21273,
          "GMK": 38010,
          "GMR": 38151,
          "1G": 47102,
          "3BG": 46458,
          "2BG": 65074
        },
        "round2": {
          "GM": 37637,
          "2AG": 65979,
          "3AG": 50810,
          "SCG": 162004,
          "STG": 180004,
          "GMK": 43314,
          "GMR": 44007,
          "1G": 51441,
          "3BG": 53800,
          "2BG": 73143
        },
        "history": {
          "2023": 29455,
          "2024": 31092,
          "2025": 32728
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 55746,
          "2AG": 100343,
          "3AG": 75257,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36235,
          "GMK": 64729,
          "GMR": 67017,
          "1G": 80315,
          "3BG": 81444,
          "2BG": 107519
        },
        "round2": {
          "GM": 64108,
          "2AG": 112384,
          "3AG": 86546,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 71488,
          "GMR": 74477,
          "1G": 87016,
          "3BG": 93420,
          "2BG": 123424
        },
        "history": {
          "2023": 50171,
          "2024": 52959,
          "2025": 55746
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 92704,
          "2AG": 166867,
          "3AG": 125150,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 60258,
          "GMK": 103120,
          "GMR": 106226,
          "1G": 132854,
          "3BG": 131675,
          "2BG": 185151
        },
        "round2": {
          "GM": 106610,
          "2AG": 186891,
          "3AG": 143923,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 119021,
          "GMR": 124215,
          "1G": 143471,
          "3BG": 156655,
          "2BG": 207418
        },
        "history": {
          "2023": 83434,
          "2024": 88069,
          "2025": 92704
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 118995,
          "2AG": 200000,
          "3AG": 160643,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 77347,
          "GMK": 136898,
          "GMR": 136933,
          "1G": 158830,
          "3BG": 168691,
          "2BG": 217727
        },
        "round2": {
          "GM": 136844,
          "2AG": 200000,
          "3AG": 184739,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 157651,
          "GMR": 164658,
          "1G": 168787,
          "3BG": 194882,
          "2BG": 220947
        },
        "history": {
          "2023": 107096,
          "2024": 113045,
          "2025": 118995
        }
      }
    ]
  },
  {
    "id": "E064",
    "code": "E064",
    "name": "Dayananda Sagar University (DSU)",
    "location": "Bengaluru",
    "established": 2014,
    "type": "Private University",
    "nirf": null,
    "naac": "A",
    "avgPackage": "7.5 LPA",
    "highestPackage": "32.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,95,899 / yr",
    "campusSize": "130 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Smart Classrooms",
      "Incubation Center",
      "Gymnasium & Cafeteria",
      "Wi-Fi Campus"
    ],
    "website": "https://dsu.edu.in",
    "phone": "080-7335851",
    "email": "info@dsu.edu.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 10636,
          "2AG": 19145,
          "3AG": 14359,
          "SCG": 47862,
          "STG": 53180,
          "SNQ": 6913,
          "GMK": 12107,
          "GMR": 12917,
          "1G": 14696,
          "3BG": 15242,
          "2BG": 20463
        },
        "round2": {
          "GM": 12231,
          "2AG": 21442,
          "3AG": 16513,
          "SCG": 52648,
          "STG": 58498,
          "GMK": 14160,
          "GMR": 14096,
          "1G": 16942,
          "3BG": 17625,
          "2BG": 22653
        },
        "history": {
          "2023": 9572,
          "2024": 10104,
          "2025": 10636
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 13405,
          "2AG": 24129,
          "3AG": 18097,
          "SCG": 60323,
          "STG": 67025,
          "SNQ": 8713,
          "GMK": 15485,
          "GMR": 15449,
          "1G": 18509,
          "3BG": 19128,
          "2BG": 25422
        },
        "round2": {
          "GM": 15416,
          "2AG": 27024,
          "3AG": 20812,
          "SCG": 66355,
          "STG": 73728,
          "GMK": 17172,
          "GMR": 17965,
          "1G": 20635,
          "3BG": 22030,
          "2BG": 28328
        },
        "history": {
          "2023": 12065,
          "2024": 12735,
          "2025": 13405
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 14009,
          "2AG": 25216,
          "3AG": 18912,
          "SCG": 63041,
          "STG": 70045,
          "SNQ": 9106,
          "GMK": 15512,
          "GMR": 16275,
          "1G": 19483,
          "3BG": 20293,
          "2BG": 26641
        },
        "round2": {
          "GM": 16110,
          "2AG": 28242,
          "3AG": 21749,
          "SCG": 69345,
          "STG": 77050,
          "GMK": 18119,
          "GMR": 19033,
          "1G": 22124,
          "3BG": 23038,
          "2BG": 30315
        },
        "history": {
          "2023": 12608,
          "2024": 13309,
          "2025": 14009
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 20266,
          "2AG": 36479,
          "3AG": 27359,
          "SCG": 91197,
          "STG": 101330,
          "SNQ": 13173,
          "GMK": 23328,
          "GMR": 23231,
          "1G": 28560,
          "3BG": 29825,
          "2BG": 38492
        },
        "round2": {
          "GM": 23306,
          "2AG": 40856,
          "3AG": 31463,
          "SCG": 100317,
          "STG": 111463,
          "GMK": 26910,
          "GMR": 27945,
          "1G": 31348,
          "3BG": 33220,
          "2BG": 44102
        },
        "history": {
          "2023": 18239,
          "2024": 19253,
          "2025": 20266
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 31520,
          "2AG": 56736,
          "3AG": 42552,
          "SCG": 141840,
          "STG": 157600,
          "SNQ": 20488,
          "GMK": 35121,
          "GMR": 37193,
          "1G": 44792,
          "3BG": 46742,
          "2BG": 62532
        },
        "round2": {
          "GM": 36248,
          "2AG": 63544,
          "3AG": 48935,
          "SCG": 156024,
          "STG": 173360,
          "GMK": 42117,
          "GMR": 42749,
          "1G": 50426,
          "3BG": 51805,
          "2BG": 68987
        },
        "history": {
          "2023": 28368,
          "2024": 29944,
          "2025": 31520
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 56111,
          "2AG": 101000,
          "3AG": 75750,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36472,
          "GMK": 64189,
          "GMR": 67075,
          "1G": 78601,
          "3BG": 79408,
          "2BG": 108088
        },
        "round2": {
          "GM": 64528,
          "2AG": 113120,
          "3AG": 87113,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 74716,
          "GMR": 75658,
          "1G": 90117,
          "3BG": 94787,
          "2BG": 124921
        },
        "history": {
          "2023": 50500,
          "2024": 53305,
          "2025": 56111
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 65775,
          "2AG": 118395,
          "3AG": 88796,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 42754,
          "GMK": 76018,
          "GMR": 78003,
          "1G": 90632,
          "3BG": 97624,
          "2BG": 125101
        },
        "round2": {
          "GM": 75641,
          "2AG": 132602,
          "3AG": 102115,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 83723,
          "GMR": 91056,
          "1G": 104587,
          "3BG": 111859,
          "2BG": 141120
        },
        "history": {
          "2023": 59198,
          "2024": 62486,
          "2025": 65775
        }
      }
    ]
  },
  {
    "id": "E065",
    "code": "E065",
    "name": "PES University (Electronic City Campus)",
    "location": "Bengaluru",
    "established": 1988,
    "type": "Private University",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "11.2 LPA",
    "highestPackage": "48.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,49,325 / yr",
    "campusSize": "25 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Smart Classrooms",
      "Incubation Center",
      "Gymnasium & Cafeteria",
      "Wi-Fi Campus"
    ],
    "website": "https://pes.edu",
    "phone": "080-8582769",
    "email": "info@pes.edu",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 3479,
          "2AG": 6262,
          "3AG": 4697,
          "SCG": 15656,
          "STG": 17395,
          "SNQ": 2261,
          "GMK": 3947,
          "GMR": 4111,
          "1G": 4823,
          "3BG": 5192,
          "2BG": 6620
        },
        "round2": {
          "GM": 4001,
          "2AG": 7013,
          "3AG": 5402,
          "SCG": 17222,
          "STG": 19135,
          "GMK": 4623,
          "GMR": 4744,
          "1G": 5395,
          "3BG": 5724,
          "2BG": 7602
        },
        "history": {
          "2023": 3131,
          "2024": 3305,
          "2025": 3479
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 4305,
          "2AG": 7749,
          "3AG": 5812,
          "SCG": 19373,
          "STG": 21525,
          "SNQ": 2798,
          "GMK": 4978,
          "GMR": 5079,
          "1G": 6034,
          "3BG": 6112,
          "2BG": 8278
        },
        "round2": {
          "GM": 4951,
          "2AG": 8679,
          "3AG": 6684,
          "SCG": 21310,
          "STG": 23678,
          "GMK": 5510,
          "GMR": 5816,
          "1G": 7001,
          "3BG": 7097,
          "2BG": 9508
        },
        "history": {
          "2023": 3875,
          "2024": 4090,
          "2025": 4305
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 4307,
          "2AG": 7753,
          "3AG": 5814,
          "SCG": 19382,
          "STG": 21535,
          "SNQ": 2800,
          "GMK": 4753,
          "GMR": 4990,
          "1G": 6144,
          "3BG": 6185,
          "2BG": 8360
        },
        "round2": {
          "GM": 4953,
          "2AG": 8683,
          "3AG": 6686,
          "SCG": 21320,
          "STG": 23689,
          "GMK": 5461,
          "GMR": 5689,
          "1G": 6742,
          "3BG": 7191,
          "2BG": 9183
        },
        "history": {
          "2023": 3876,
          "2024": 4092,
          "2025": 4307
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 6488,
          "2AG": 11678,
          "3AG": 8759,
          "SCG": 29196,
          "STG": 32440,
          "SNQ": 4217,
          "GMK": 7322,
          "GMR": 7636,
          "1G": 9138,
          "3BG": 9411,
          "2BG": 12856
        },
        "round2": {
          "GM": 7461,
          "2AG": 13079,
          "3AG": 10073,
          "SCG": 32116,
          "STG": 35684,
          "GMK": 8321,
          "GMR": 8901,
          "1G": 10320,
          "3BG": 11104,
          "2BG": 14146
        },
        "history": {
          "2023": 5839,
          "2024": 6164,
          "2025": 6488
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 10527,
          "2AG": 18949,
          "3AG": 14211,
          "SCG": 47372,
          "STG": 52635,
          "SNQ": 6843,
          "GMK": 12179,
          "GMR": 12075,
          "1G": 14985,
          "3BG": 15204,
          "2BG": 20501
        },
        "round2": {
          "GM": 12106,
          "2AG": 21223,
          "3AG": 16343,
          "SCG": 52109,
          "STG": 57899,
          "GMK": 14042,
          "GMR": 14642,
          "1G": 17106,
          "3BG": 17439,
          "2BG": 23207
        },
        "history": {
          "2023": 9474,
          "2024": 10001,
          "2025": 10527
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 17622,
          "2AG": 31720,
          "3AG": 23790,
          "SCG": 79299,
          "STG": 88110,
          "SNQ": 11454,
          "GMK": 19853,
          "GMR": 21411,
          "1G": 25016,
          "3BG": 26069,
          "2BG": 33425
        },
        "round2": {
          "GM": 20265,
          "2AG": 35526,
          "3AG": 27358,
          "SCG": 87229,
          "STG": 96921,
          "GMK": 22557,
          "GMR": 24005,
          "1G": 28496,
          "3BG": 29090,
          "2BG": 37488
        },
        "history": {
          "2023": 15860,
          "2024": 16741,
          "2025": 17622
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 20501,
          "2AG": 36902,
          "3AG": 27676,
          "SCG": 92255,
          "STG": 102505,
          "SNQ": 13326,
          "GMK": 23520,
          "GMR": 24372,
          "1G": 28418,
          "3BG": 29463,
          "2BG": 40757
        },
        "round2": {
          "GM": 23576,
          "2AG": 41330,
          "3AG": 31827,
          "SCG": 101481,
          "STG": 112756,
          "GMK": 26773,
          "GMR": 27646,
          "1G": 33089,
          "3BG": 34106,
          "2BG": 44211
        },
        "history": {
          "2023": 18451,
          "2024": 19476,
          "2025": 20501
        }
      },
      {
        "branch": "DS",
        "round1": {
          "GM": 4741,
          "2AG": 8534,
          "3AG": 6400,
          "SCG": 21335,
          "STG": 23705,
          "SNQ": 3082,
          "GMK": 5518,
          "GMR": 5476,
          "1G": 6546,
          "3BG": 7030,
          "2BG": 9391
        },
        "round2": {
          "GM": 5452,
          "2AG": 9558,
          "3AG": 7360,
          "SCG": 23469,
          "STG": 26076,
          "GMK": 6082,
          "GMR": 6378,
          "1G": 7535,
          "3BG": 7824,
          "2BG": 10070
        },
        "history": {
          "2023": 4267,
          "2024": 4504,
          "2025": 4741
        }
      },
      {
        "branch": "CY",
        "round1": {
          "GM": 4722,
          "2AG": 8500,
          "3AG": 6375,
          "SCG": 21249,
          "STG": 23610,
          "SNQ": 3069,
          "GMK": 5417,
          "GMR": 5497,
          "1G": 6595,
          "3BG": 6693,
          "2BG": 9309
        },
        "round2": {
          "GM": 5430,
          "2AG": 9520,
          "3AG": 7331,
          "SCG": 23374,
          "STG": 25971,
          "GMK": 6126,
          "GMR": 6492,
          "1G": 7556,
          "3BG": 8120,
          "2BG": 10427
        },
        "history": {
          "2023": 4250,
          "2024": 4486,
          "2025": 4722
        }
      },
      {
        "branch": "RO",
        "round1": {
          "GM": 12764,
          "2AG": 22975,
          "3AG": 17231,
          "SCG": 57438,
          "STG": 63820,
          "SNQ": 8297,
          "GMK": 14076,
          "GMR": 14772,
          "1G": 18335,
          "3BG": 18135,
          "2BG": 24890
        },
        "round2": {
          "GM": 14679,
          "2AG": 25732,
          "3AG": 19816,
          "SCG": 63182,
          "STG": 70202,
          "GMK": 16821,
          "GMR": 17695,
          "1G": 19610,
          "3BG": 21304,
          "2BG": 27226
        },
        "history": {
          "2023": 11488,
          "2024": 12126,
          "2025": 12764
        }
      }
    ]
  },
  {
    "id": "E066",
    "code": "E066",
    "name": "Cambridge Institute of Technology",
    "location": "Bengaluru",
    "established": 2007,
    "type": "Private",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "5.5 LPA",
    "highestPackage": "22.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,21,767 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://cambridge.edu.in",
    "phone": "080-1849777",
    "email": "info@cambridge.edu.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 23619,
          "2AG": 42514,
          "3AG": 31886,
          "SCG": 106286,
          "STG": 118095,
          "SNQ": 15352,
          "GMK": 27249,
          "GMR": 27204,
          "1G": 34027,
          "3BG": 35301,
          "2BG": 45980
        },
        "round2": {
          "GM": 27162,
          "2AG": 47616,
          "3AG": 36669,
          "SCG": 116915,
          "STG": 129905,
          "GMK": 31354,
          "GMR": 31946,
          "1G": 37252,
          "3BG": 40008,
          "2BG": 51929
        },
        "history": {
          "2023": 21257,
          "2024": 22438,
          "2025": 23619
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 27503,
          "2AG": 49505,
          "3AG": 37129,
          "SCG": 123764,
          "STG": 137515,
          "SNQ": 17877,
          "GMK": 30375,
          "GMR": 31617,
          "1G": 38120,
          "3BG": 39850,
          "2BG": 53240
        },
        "round2": {
          "GM": 31628,
          "2AG": 55446,
          "3AG": 42698,
          "SCG": 136140,
          "STG": 151267,
          "GMK": 35250,
          "GMR": 37922,
          "1G": 44466,
          "3BG": 45078,
          "2BG": 59705
        },
        "history": {
          "2023": 24753,
          "2024": 26128,
          "2025": 27503
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 29658,
          "2AG": 53384,
          "3AG": 40038,
          "SCG": 133461,
          "STG": 148290,
          "SNQ": 19278,
          "GMK": 32860,
          "GMR": 34500,
          "1G": 40958,
          "3BG": 42682,
          "2BG": 58546
        },
        "round2": {
          "GM": 34107,
          "2AG": 59790,
          "3AG": 46044,
          "SCG": 146807,
          "STG": 163119,
          "GMK": 39069,
          "GMR": 39265,
          "1G": 47072,
          "3BG": 49403,
          "2BG": 65539
        },
        "history": {
          "2023": 26692,
          "2024": 28175,
          "2025": 29658
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 41225,
          "2AG": 74205,
          "3AG": 55654,
          "SCG": 185513,
          "STG": 200000,
          "SNQ": 26796,
          "GMK": 45767,
          "GMR": 48655,
          "1G": 57804,
          "3BG": 58585,
          "2BG": 81344
        },
        "round2": {
          "GM": 47409,
          "2AG": 83110,
          "3AG": 64002,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 52027,
          "GMR": 55975,
          "1G": 65091,
          "3BG": 67562,
          "2BG": 89882
        },
        "history": {
          "2023": 37103,
          "2024": 39164,
          "2025": 41225
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 67543,
          "2AG": 121577,
          "3AG": 91183,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 43903,
          "GMK": 77567,
          "GMR": 81157,
          "1G": 94915,
          "3BG": 99823,
          "2BG": 128091
        },
        "round2": {
          "GM": 77674,
          "2AG": 136166,
          "3AG": 104860,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 87488,
          "GMR": 94329,
          "1G": 108294,
          "3BG": 112462,
          "2BG": 151146
        },
        "history": {
          "2023": 60789,
          "2024": 64166,
          "2025": 67543
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 118568,
          "2AG": 200000,
          "3AG": 160067,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 77069,
          "GMK": 132652,
          "GMR": 142917,
          "1G": 157496,
          "3BG": 168252,
          "2BG": 212426
        },
        "round2": {
          "GM": 136353,
          "2AG": 200000,
          "3AG": 184077,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 156126,
          "GMR": 159964,
          "1G": 170416,
          "3BG": 202535,
          "2BG": 217832
        },
        "history": {
          "2023": 106711,
          "2024": 112640,
          "2025": 118568
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 131906,
          "2AG": 200000,
          "3AG": 178073,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 85739,
          "GMK": 144924,
          "GMR": 154760,
          "1G": 166071,
          "3BG": 197227,
          "2BG": 222002
        },
        "round2": {
          "GM": 151692,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 173350,
          "GMR": 181420,
          "1G": 175967,
          "3BG": 216191,
          "2BG": 221351
        },
        "history": {
          "2023": 118715,
          "2024": 125311,
          "2025": 131906
        }
      }
    ]
  },
  {
    "id": "E067",
    "code": "E067",
    "name": "East Point College of Engineering",
    "location": "Bengaluru",
    "established": 1998,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.5 LPA",
    "highestPackage": "15.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,71,770 / yr",
    "campusSize": "40 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://eastpoint.ac.in",
    "phone": "080-9152000",
    "email": "info@eastpoint.ac.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 36074,
          "2AG": 64933,
          "3AG": 48700,
          "SCG": 162333,
          "STG": 180370,
          "SNQ": 23448,
          "GMK": 40638,
          "GMR": 42312,
          "1G": 50543,
          "3BG": 51506,
          "2BG": 71071
        },
        "round2": {
          "GM": 41485,
          "2AG": 72725,
          "3AG": 56005,
          "SCG": 178566,
          "STG": 198407,
          "GMK": 45552,
          "GMR": 49657,
          "1G": 56603,
          "3BG": 59447,
          "2BG": 77883
        },
        "history": {
          "2023": 32467,
          "2024": 34270,
          "2025": 36074
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 42936,
          "2AG": 77285,
          "3AG": 57964,
          "SCG": 193212,
          "STG": 200000,
          "SNQ": 27908,
          "GMK": 48650,
          "GMR": 51804,
          "1G": 58784,
          "3BG": 62200,
          "2BG": 81399
        },
        "round2": {
          "GM": 49376,
          "2AG": 86559,
          "3AG": 66659,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 55953,
          "GMR": 57939,
          "1G": 68677,
          "3BG": 72367,
          "2BG": 95922
        },
        "history": {
          "2023": 38642,
          "2024": 40789,
          "2025": 42936
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 43203,
          "2AG": 77765,
          "3AG": 58324,
          "SCG": 194414,
          "STG": 200000,
          "SNQ": 28082,
          "GMK": 48214,
          "GMR": 50022,
          "1G": 61004,
          "3BG": 62496,
          "2BG": 85391
        },
        "round2": {
          "GM": 49683,
          "2AG": 87097,
          "3AG": 67073,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 56687,
          "GMR": 57911,
          "1G": 69098,
          "3BG": 71183,
          "2BG": 94083
        },
        "history": {
          "2023": 38883,
          "2024": 41043,
          "2025": 43203
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 63434,
          "2AG": 114181,
          "3AG": 85636,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 41232,
          "GMK": 70190,
          "GMR": 74615,
          "1G": 88483,
          "3BG": 94976,
          "2BG": 122369
        },
        "round2": {
          "GM": 72949,
          "2AG": 127883,
          "3AG": 98481,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 82718,
          "GMR": 84217,
          "1G": 101005,
          "3BG": 103761,
          "2BG": 134215
        },
        "history": {
          "2023": 57091,
          "2024": 60262,
          "2025": 63434
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 103314,
          "2AG": 185965,
          "3AG": 139474,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 67154,
          "GMK": 114507,
          "GMR": 120806,
          "1G": 146662,
          "3BG": 148062,
          "2BG": 195279
        },
        "round2": {
          "GM": 118811,
          "2AG": 200000,
          "3AG": 160395,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 132332,
          "GMR": 140360,
          "1G": 157893,
          "3BG": 177538,
          "2BG": 217637
        },
        "history": {
          "2023": 92983,
          "2024": 98148,
          "2025": 103314
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 178319,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 115907,
          "GMK": 201986,
          "GMR": 214430,
          "1G": 191135,
          "3BG": 211492,
          "2BG": 218514
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 221592,
          "GMR": 236657,
          "1G": 198039,
          "3BG": 217439,
          "2BG": 220982
        },
        "history": {
          "2023": 160487,
          "2024": 169403,
          "2025": 178319
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 221331,
          "GMR": 230518,
          "1G": 196156,
          "3BG": 214444,
          "2BG": 210893
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 232713,
          "GMR": 233690,
          "1G": 195403,
          "3BG": 213277,
          "2BG": 213615
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E068",
    "code": "E068",
    "name": "Sambhram Institute of Technology",
    "location": "Bengaluru",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4.4 LPA",
    "highestPackage": "14.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,46,422 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sambhram.org",
    "phone": "080-3825460",
    "email": "info@sambhram.org",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 36156,
          "2AG": 65081,
          "3AG": 48811,
          "SCG": 162702,
          "STG": 180780,
          "SNQ": 23501,
          "GMK": 41119,
          "GMR": 41869,
          "1G": 50972,
          "3BG": 52619,
          "2BG": 68923
        },
        "round2": {
          "GM": 41579,
          "2AG": 72891,
          "3AG": 56133,
          "SCG": 178972,
          "STG": 198858,
          "GMK": 47664,
          "GMR": 48991,
          "1G": 57575,
          "3BG": 62278,
          "2BG": 80803
        },
        "history": {
          "2023": 32540,
          "2024": 34348,
          "2025": 36156
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 44638,
          "2AG": 80348,
          "3AG": 60261,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29015,
          "GMK": 51870,
          "GMR": 53164,
          "1G": 60855,
          "3BG": 63253,
          "2BG": 86448
        },
        "round2": {
          "GM": 51334,
          "2AG": 89990,
          "3AG": 69300,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 57267,
          "GMR": 59481,
          "1G": 68684,
          "3BG": 74882,
          "2BG": 96917
        },
        "history": {
          "2023": 40174,
          "2024": 42406,
          "2025": 44638
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 45940,
          "2AG": 82692,
          "3AG": 62019,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29861,
          "GMK": 50791,
          "GMR": 55158,
          "1G": 64035,
          "3BG": 68038,
          "2BG": 87887
        },
        "round2": {
          "GM": 52831,
          "2AG": 92615,
          "3AG": 71322,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 58657,
          "GMR": 62719,
          "1G": 72389,
          "3BG": 76565,
          "2BG": 102267
        },
        "history": {
          "2023": 41346,
          "2024": 43643,
          "2025": 45940
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 68277,
          "2AG": 122899,
          "3AG": 92174,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 44380,
          "GMK": 78659,
          "GMR": 81519,
          "1G": 97034,
          "3BG": 98066,
          "2BG": 133768
        },
        "round2": {
          "GM": 78519,
          "2AG": 137647,
          "3AG": 106000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 88117,
          "GMR": 92274,
          "1G": 105727,
          "3BG": 114973,
          "2BG": 147182
        },
        "history": {
          "2023": 61449,
          "2024": 64863,
          "2025": 68277
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 115332,
          "2AG": 200000,
          "3AG": 155698,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 74966,
          "GMK": 130172,
          "GMR": 138623,
          "1G": 155412,
          "3BG": 170091,
          "2BG": 221534
        },
        "round2": {
          "GM": 132632,
          "2AG": 200000,
          "3AG": 179053,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 147109,
          "GMR": 152453,
          "1G": 165044,
          "3BG": 188762,
          "2BG": 212451
        },
        "history": {
          "2023": 103799,
          "2024": 109565,
          "2025": 115332
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 182031,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 118320,
          "GMK": 201249,
          "GMR": 217943,
          "1G": 195013,
          "3BG": 210859,
          "2BG": 214874
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 228514,
          "GMR": 233956,
          "1G": 205420,
          "3BG": 211763,
          "2BG": 215213
        },
        "history": {
          "2023": 163828,
          "2024": 172929,
          "2025": 182031
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 232080,
          "GMR": 241231,
          "1G": 199164,
          "3BG": 216186,
          "2BG": 218410
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 228805,
          "GMR": 240830,
          "1G": 198128,
          "3BG": 213679,
          "2BG": 222079
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E101",
    "code": "E101",
    "name": "Christ University Faculty of Engineering",
    "location": "Bengaluru",
    "established": 1969,
    "type": "Private University",
    "nirf": 115,
    "naac": "A+",
    "avgPackage": "6.5 LPA",
    "highestPackage": "26.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,97,781 / yr",
    "campusSize": "75 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Smart Classrooms",
      "Incubation Center",
      "Gymnasium & Cafeteria",
      "Wi-Fi Campus"
    ],
    "website": "https://christuniversity.in",
    "phone": "080-4012401",
    "email": "info@christuniversity.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 16703,
          "2AG": 30065,
          "3AG": 22549,
          "SCG": 75164,
          "STG": 83515,
          "SNQ": 10857,
          "GMK": 19264,
          "GMR": 20273,
          "1G": 23748,
          "3BG": 25015,
          "2BG": 32570
        },
        "round2": {
          "GM": 19208,
          "2AG": 33673,
          "3AG": 25931,
          "SCG": 82680,
          "STG": 91867,
          "GMK": 21774,
          "GMR": 23283,
          "1G": 26805,
          "3BG": 27874,
          "2BG": 35848
        },
        "history": {
          "2023": 15033,
          "2024": 15868,
          "2025": 16703
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 18276,
          "2AG": 32897,
          "3AG": 24673,
          "SCG": 82242,
          "STG": 91380,
          "SNQ": 11879,
          "GMK": 20123,
          "GMR": 21345,
          "1G": 25613,
          "3BG": 27030,
          "2BG": 35728
        },
        "round2": {
          "GM": 21017,
          "2AG": 36845,
          "3AG": 28374,
          "SCG": 90466,
          "STG": 100518,
          "GMK": 23980,
          "GMR": 25464,
          "1G": 29550,
          "3BG": 31242,
          "2BG": 39320
        },
        "history": {
          "2023": 16448,
          "2024": 17362,
          "2025": 18276
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 19302,
          "2AG": 34744,
          "3AG": 26058,
          "SCG": 86859,
          "STG": 96510,
          "SNQ": 12546,
          "GMK": 21734,
          "GMR": 23179,
          "1G": 26398,
          "3BG": 28987,
          "2BG": 36434
        },
        "round2": {
          "GM": 22197,
          "2AG": 38913,
          "3AG": 29967,
          "SCG": 95545,
          "STG": 106161,
          "GMK": 24802,
          "GMR": 26290,
          "1G": 31452,
          "3BG": 32567,
          "2BG": 41294
        },
        "history": {
          "2023": 17372,
          "2024": 18337,
          "2025": 19302
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 27822,
          "2AG": 50080,
          "3AG": 37560,
          "SCG": 125199,
          "STG": 139110,
          "SNQ": 18084,
          "GMK": 30658,
          "GMR": 32248,
          "1G": 38734,
          "3BG": 40355,
          "2BG": 54854
        },
        "round2": {
          "GM": 31995,
          "2AG": 56090,
          "3AG": 43194,
          "SCG": 137719,
          "STG": 153021,
          "GMK": 35875,
          "GMR": 37934,
          "1G": 44867,
          "3BG": 46595,
          "2BG": 61950
        },
        "history": {
          "2023": 25040,
          "2024": 26431,
          "2025": 27822
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 48370,
          "2AG": 87066,
          "3AG": 65300,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31441,
          "GMK": 55301,
          "GMR": 58191,
          "1G": 69688,
          "3BG": 69511,
          "2BG": 95319
        },
        "round2": {
          "GM": 55625,
          "2AG": 97514,
          "3AG": 75095,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 61856,
          "GMR": 65135,
          "1G": 75885,
          "3BG": 80917,
          "2BG": 108000
        },
        "history": {
          "2023": 43533,
          "2024": 45952,
          "2025": 48370
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 76804,
          "2AG": 138247,
          "3AG": 103685,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49923,
          "GMK": 84325,
          "GMR": 89930,
          "1G": 105194,
          "3BG": 114997,
          "2BG": 152406
        },
        "round2": {
          "GM": 88325,
          "2AG": 154837,
          "3AG": 119238,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 100179,
          "GMR": 104698,
          "1G": 120925,
          "3BG": 127603,
          "2BG": 165577
        },
        "history": {
          "2023": 69124,
          "2024": 72964,
          "2025": 76804
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 92032,
          "2AG": 165658,
          "3AG": 124243,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 59821,
          "GMK": 103007,
          "GMR": 108138,
          "1G": 126202,
          "3BG": 138184,
          "2BG": 179804
        },
        "round2": {
          "GM": 105837,
          "2AG": 185537,
          "3AG": 142879,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 120432,
          "GMR": 126744,
          "1G": 144274,
          "3BG": 153586,
          "2BG": 195426
        },
        "history": {
          "2023": 82829,
          "2024": 87430,
          "2025": 92032
        }
      }
    ]
  },
  {
    "id": "E104",
    "code": "E104",
    "name": "Vemana Institute of Technology",
    "location": "Bengaluru",
    "established": 1999,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "5.1 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,10,753 / yr",
    "campusSize": "5 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://vemanait.edu.in",
    "phone": "080-6874994",
    "email": "info@vemanait.edu.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 27188,
          "2AG": 48938,
          "3AG": 36704,
          "SCG": 122346,
          "STG": 135940,
          "SNQ": 17672,
          "GMK": 31441,
          "GMR": 32253,
          "1G": 37441,
          "3BG": 39271,
          "2BG": 51793
        },
        "round2": {
          "GM": 31266,
          "2AG": 54811,
          "3AG": 42210,
          "SCG": 134581,
          "STG": 149534,
          "GMK": 35773,
          "GMR": 36382,
          "1G": 42226,
          "3BG": 45180,
          "2BG": 58531
        },
        "history": {
          "2023": 24469,
          "2024": 25829,
          "2025": 27188
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 33881,
          "2AG": 60986,
          "3AG": 45739,
          "SCG": 152465,
          "STG": 169405,
          "SNQ": 22023,
          "GMK": 37345,
          "GMR": 39639,
          "1G": 46039,
          "3BG": 50765,
          "2BG": 65224
        },
        "round2": {
          "GM": 38963,
          "2AG": 68304,
          "3AG": 52600,
          "SCG": 167712,
          "STG": 186346,
          "GMK": 43966,
          "GMR": 46363,
          "1G": 55036,
          "3BG": 57487,
          "2BG": 71797
        },
        "history": {
          "2023": 30493,
          "2024": 32187,
          "2025": 33881
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 34951,
          "2AG": 62912,
          "3AG": 47184,
          "SCG": 157280,
          "STG": 174755,
          "SNQ": 22718,
          "GMK": 38493,
          "GMR": 40542,
          "1G": 49526,
          "3BG": 51500,
          "2BG": 69345
        },
        "round2": {
          "GM": 40194,
          "2AG": 70461,
          "3AG": 54262,
          "SCG": 173008,
          "STG": 192231,
          "GMK": 46572,
          "GMR": 46881,
          "1G": 53819,
          "3BG": 57293,
          "2BG": 76444
        },
        "history": {
          "2023": 31456,
          "2024": 33203,
          "2025": 34951
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 47556,
          "2AG": 85601,
          "3AG": 64201,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30911,
          "GMK": 53465,
          "GMR": 57682,
          "1G": 64666,
          "3BG": 67553,
          "2BG": 91002
        },
        "round2": {
          "GM": 54689,
          "2AG": 95873,
          "3AG": 73831,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 61802,
          "GMR": 65390,
          "1G": 74831,
          "3BG": 81600,
          "2BG": 103462
        },
        "history": {
          "2023": 42800,
          "2024": 45178,
          "2025": 47556
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 82335,
          "2AG": 148203,
          "3AG": 111152,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 53518,
          "GMK": 90901,
          "GMR": 100056,
          "1G": 113343,
          "3BG": 120308,
          "2BG": 161372
        },
        "round2": {
          "GM": 94685,
          "2AG": 165987,
          "3AG": 127825,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 109201,
          "GMR": 113795,
          "1G": 133562,
          "3BG": 139570,
          "2BG": 178303
        },
        "history": {
          "2023": 74102,
          "2024": 78218,
          "2025": 82335
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 135384,
          "2AG": 200000,
          "3AG": 182768,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 88000,
          "GMK": 149046,
          "GMR": 159356,
          "1G": 166218,
          "3BG": 198304,
          "2BG": 220466
        },
        "round2": {
          "GM": 155692,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 180412,
          "GMR": 188362,
          "1G": 182741,
          "3BG": 221503,
          "2BG": 214880
        },
        "history": {
          "2023": 121846,
          "2024": 128615,
          "2025": 135384
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 167694,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 109001,
          "GMK": 186734,
          "GMR": 203444,
          "1G": 189010,
          "3BG": 222017,
          "2BG": 219520
        },
        "round2": {
          "GM": 192848,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 212504,
          "GMR": 234110,
          "1G": 191575,
          "3BG": 211110,
          "2BG": 222104
        },
        "history": {
          "2023": 150925,
          "2024": 159309,
          "2025": 167694
        }
      }
    ]
  },
  {
    "id": "E109",
    "code": "E109",
    "name": "AMC Engineering College",
    "location": "Bengaluru",
    "established": 1999,
    "type": "Private",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "4.9 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,53,549 / yr",
    "campusSize": "52 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://amcgroup.edu.in",
    "phone": "080-5928525",
    "email": "info@amcgroup.edu.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 31700,
          "2AG": 57060,
          "3AG": 42795,
          "SCG": 142650,
          "STG": 158500,
          "SNQ": 20605,
          "GMK": 35599,
          "GMR": 37969,
          "1G": 45061,
          "3BG": 47411,
          "2BG": 61664
        },
        "round2": {
          "GM": 36455,
          "2AG": 63907,
          "3AG": 49214,
          "SCG": 156915,
          "STG": 174350,
          "GMK": 41673,
          "GMR": 42704,
          "1G": 51485,
          "3BG": 52379,
          "2BG": 69606
        },
        "history": {
          "2023": 28530,
          "2024": 30115,
          "2025": 31700
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 38146,
          "2AG": 68663,
          "3AG": 51497,
          "SCG": 171657,
          "STG": 190730,
          "SNQ": 24795,
          "GMK": 43092,
          "GMR": 44472,
          "1G": 52103,
          "3BG": 55387,
          "2BG": 73241
        },
        "round2": {
          "GM": 43868,
          "2AG": 76903,
          "3AG": 59222,
          "SCG": 188823,
          "STG": 200000,
          "GMK": 48445,
          "GMR": 51009,
          "1G": 59638,
          "3BG": 63243,
          "2BG": 82099
        },
        "history": {
          "2023": 34331,
          "2024": 36239,
          "2025": 38146
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 39200,
          "2AG": 70560,
          "3AG": 52920,
          "SCG": 176400,
          "STG": 196000,
          "SNQ": 25480,
          "GMK": 45232,
          "GMR": 45733,
          "1G": 54460,
          "3BG": 57568,
          "2BG": 76398
        },
        "round2": {
          "GM": 45080,
          "2AG": 79027,
          "3AG": 60858,
          "SCG": 194040,
          "STG": 200000,
          "GMK": 52086,
          "GMR": 53323,
          "1G": 62004,
          "3BG": 64127,
          "2BG": 83927
        },
        "history": {
          "2023": 35280,
          "2024": 37240,
          "2025": 39200
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 55474,
          "2AG": 99853,
          "3AG": 74890,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36058,
          "GMK": 61196,
          "GMR": 66656,
          "1G": 78804,
          "3BG": 78953,
          "2BG": 108179
        },
        "round2": {
          "GM": 63795,
          "2AG": 111835,
          "3AG": 86124,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 73972,
          "GMR": 74540,
          "1G": 86424,
          "3BG": 94098,
          "2BG": 118410
        },
        "history": {
          "2023": 49927,
          "2024": 52700,
          "2025": 55474
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 91598,
          "2AG": 164876,
          "3AG": 123657,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 59539,
          "GMK": 104618,
          "GMR": 109768,
          "1G": 130890,
          "3BG": 135865,
          "2BG": 178994
        },
        "round2": {
          "GM": 105338,
          "2AG": 184661,
          "3AG": 142206,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 117929,
          "GMR": 122691,
          "1G": 147042,
          "3BG": 153616,
          "2BG": 195368
        },
        "history": {
          "2023": 82438,
          "2024": 87018,
          "2025": 91598
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 160312,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 104203,
          "GMK": 183533,
          "GMR": 189591,
          "1G": 176459,
          "3BG": 216017,
          "2BG": 222128
        },
        "round2": {
          "GM": 184359,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 205226,
          "GMR": 220007,
          "1G": 187377,
          "3BG": 216268,
          "2BG": 214795
        },
        "history": {
          "2023": 144281,
          "2024": 152296,
          "2025": 160312
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 221471,
          "GMR": 235310,
          "1G": 199939,
          "3BG": 213716,
          "2BG": 218301
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223439,
          "GMR": 235903,
          "1G": 198593,
          "3BG": 211440,
          "2BG": 217874
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E032",
    "code": "E032",
    "name": "Vidyavardhaka College of Engineering",
    "location": "Mysuru",
    "established": 1997,
    "type": "Autonomous / Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "6.4 LPA",
    "highestPackage": "33.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,89,660 / yr",
    "campusSize": "23 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://vvce.ac.in",
    "phone": "080-8336900",
    "email": "info@vvce.ac.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 11601,
          "2AG": 20882,
          "3AG": 15661,
          "SCG": 52205,
          "STG": 58005,
          "SNQ": 7541,
          "GMK": 13441,
          "GMR": 14013,
          "1G": 16148,
          "3BG": 17393,
          "2BG": 22704
        },
        "round2": {
          "GM": 13341,
          "2AG": 23388,
          "3AG": 18010,
          "SCG": 57426,
          "STG": 63806,
          "GMK": 15449,
          "GMR": 15958,
          "1G": 18811,
          "3BG": 19173,
          "2BG": 25770
        },
        "history": {
          "2023": 10441,
          "2024": 11021,
          "2025": 11601
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 14151,
          "2AG": 25472,
          "3AG": 19104,
          "SCG": 63680,
          "STG": 70755,
          "SNQ": 9198,
          "GMK": 15709,
          "GMR": 16640,
          "1G": 19483,
          "3BG": 21031,
          "2BG": 28226
        },
        "round2": {
          "GM": 16274,
          "2AG": 28529,
          "3AG": 21970,
          "SCG": 70048,
          "STG": 77831,
          "GMK": 18220,
          "GMR": 19201,
          "1G": 22085,
          "3BG": 23810,
          "2BG": 31490
        },
        "history": {
          "2023": 12736,
          "2024": 13443,
          "2025": 14151
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 13749,
          "2AG": 24748,
          "3AG": 18561,
          "SCG": 61871,
          "STG": 68745,
          "SNQ": 8937,
          "GMK": 15158,
          "GMR": 15980,
          "1G": 18840,
          "3BG": 20330,
          "2BG": 26991
        },
        "round2": {
          "GM": 15811,
          "2AG": 27718,
          "3AG": 21345,
          "SCG": 68058,
          "STG": 75620,
          "GMK": 17545,
          "GMR": 18604,
          "1G": 22333,
          "3BG": 22525,
          "2BG": 29844
        },
        "history": {
          "2023": 12374,
          "2024": 13062,
          "2025": 13749
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 21445,
          "2AG": 38601,
          "3AG": 28951,
          "SCG": 96503,
          "STG": 107225,
          "SNQ": 13939,
          "GMK": 24045,
          "GMR": 25093,
          "1G": 29808,
          "3BG": 31605,
          "2BG": 41198
        },
        "round2": {
          "GM": 24662,
          "2AG": 43233,
          "3AG": 33294,
          "SCG": 106153,
          "STG": 117948,
          "GMK": 27422,
          "GMR": 28533,
          "1G": 34804,
          "3BG": 35960,
          "2BG": 45821
        },
        "history": {
          "2023": 19301,
          "2024": 20373,
          "2025": 21445
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 33762,
          "2AG": 60772,
          "3AG": 45579,
          "SCG": 151929,
          "STG": 168810,
          "SNQ": 21945,
          "GMK": 38520,
          "GMR": 40931,
          "1G": 47175,
          "3BG": 48378,
          "2BG": 65590
        },
        "round2": {
          "GM": 38826,
          "2AG": 68065,
          "3AG": 52416,
          "SCG": 167122,
          "STG": 185691,
          "GMK": 43149,
          "GMR": 45221,
          "1G": 55039,
          "3BG": 56943,
          "2BG": 74811
        },
        "history": {
          "2023": 30386,
          "2024": 32074,
          "2025": 33762
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 55171,
          "2AG": 99308,
          "3AG": 74481,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35861,
          "GMK": 63961,
          "GMR": 64817,
          "1G": 75840,
          "3BG": 80426,
          "2BG": 107869
        },
        "round2": {
          "GM": 63447,
          "2AG": 111225,
          "3AG": 85653,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 71457,
          "GMR": 76752,
          "1G": 88633,
          "3BG": 91103,
          "2BG": 119969
        },
        "history": {
          "2023": 49654,
          "2024": 52412,
          "2025": 55171
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 71277,
          "2AG": 128299,
          "3AG": 96224,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 46330,
          "GMK": 80232,
          "GMR": 83874,
          "1G": 101832,
          "3BG": 106639,
          "2BG": 138240
        },
        "round2": {
          "GM": 81969,
          "2AG": 143695,
          "3AG": 110658,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 93458,
          "GMR": 95743,
          "1G": 111199,
          "3BG": 118433,
          "2BG": 155144
        },
        "history": {
          "2023": 64149,
          "2024": 67713,
          "2025": 71277
        }
      }
    ]
  },
  {
    "id": "E033",
    "code": "E033",
    "name": "GSSS Institute of Engineering and Technology",
    "location": "Mysuru",
    "established": 2003,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.2 LPA",
    "highestPackage": "20.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,48,475 / yr",
    "campusSize": "14 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://gecgsssietw.co.in",
    "phone": "080-4253989",
    "email": "info@gecgsssietw.co.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 23020,
          "2AG": 41436,
          "3AG": 31077,
          "SCG": 103590,
          "STG": 115100,
          "SNQ": 14963,
          "GMK": 26150,
          "GMR": 27280,
          "1G": 31953,
          "3BG": 33326,
          "2BG": 44832
        },
        "round2": {
          "GM": 26473,
          "2AG": 46408,
          "3AG": 35739,
          "SCG": 113949,
          "STG": 126610,
          "GMK": 30413,
          "GMR": 30483,
          "1G": 37190,
          "3BG": 38875,
          "2BG": 48644
        },
        "history": {
          "2023": 20718,
          "2024": 21869,
          "2025": 23020
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 25807,
          "2AG": 46453,
          "3AG": 34839,
          "SCG": 116132,
          "STG": 129035,
          "SNQ": 16775,
          "GMK": 28380,
          "GMR": 29618,
          "1G": 37133,
          "3BG": 38532,
          "2BG": 50593
        },
        "round2": {
          "GM": 29678,
          "2AG": 52027,
          "3AG": 40065,
          "SCG": 127745,
          "STG": 141939,
          "GMK": 32589,
          "GMR": 35577,
          "1G": 40271,
          "3BG": 44288,
          "2BG": 55966
        },
        "history": {
          "2023": 23226,
          "2024": 24517,
          "2025": 25807
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 26855,
          "2AG": 48339,
          "3AG": 36254,
          "SCG": 120848,
          "STG": 134275,
          "SNQ": 17456,
          "GMK": 30901,
          "GMR": 31810,
          "1G": 36653,
          "3BG": 38040,
          "2BG": 52287
        },
        "round2": {
          "GM": 30883,
          "2AG": 54140,
          "3AG": 41692,
          "SCG": 132933,
          "STG": 147703,
          "GMK": 35169,
          "GMR": 37509,
          "1G": 41485,
          "3BG": 43678,
          "2BG": 58670
        },
        "history": {
          "2023": 24170,
          "2024": 25512,
          "2025": 26855
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 37799,
          "2AG": 68038,
          "3AG": 51029,
          "SCG": 170096,
          "STG": 188995,
          "SNQ": 24569,
          "GMK": 43398,
          "GMR": 45762,
          "1G": 54446,
          "3BG": 56638,
          "2BG": 71504
        },
        "round2": {
          "GM": 43469,
          "2AG": 76203,
          "3AG": 58683,
          "SCG": 187106,
          "STG": 200000,
          "GMK": 48706,
          "GMR": 51210,
          "1G": 60927,
          "3BG": 61750,
          "2BG": 79927
        },
        "history": {
          "2023": 34019,
          "2024": 35909,
          "2025": 37799
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 65795,
          "2AG": 118431,
          "3AG": 88823,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 42767,
          "GMK": 75830,
          "GMR": 78445,
          "1G": 91676,
          "3BG": 96505,
          "2BG": 131214
        },
        "round2": {
          "GM": 75664,
          "2AG": 132643,
          "3AG": 102146,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 83857,
          "GMR": 88362,
          "1G": 101110,
          "3BG": 109540,
          "2BG": 143175
        },
        "history": {
          "2023": 59216,
          "2024": 62505,
          "2025": 65795
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 107640,
          "2AG": 193752,
          "3AG": 145314,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 69966,
          "GMK": 120493,
          "GMR": 130487,
          "1G": 150612,
          "3BG": 153478,
          "2BG": 206407
        },
        "round2": {
          "GM": 123786,
          "2AG": 200000,
          "3AG": 167111,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 140337,
          "GMR": 145628,
          "1G": 163021,
          "3BG": 185527,
          "2BG": 220857
        },
        "history": {
          "2023": 96876,
          "2024": 102258,
          "2025": 107640
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 135662,
          "2AG": 200000,
          "3AG": 183144,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 88180,
          "GMK": 153844,
          "GMR": 158167,
          "1G": 171942,
          "3BG": 199975,
          "2BG": 211836
        },
        "round2": {
          "GM": 156011,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 180679,
          "GMR": 180536,
          "1G": 179446,
          "3BG": 213704,
          "2BG": 212214
        },
        "history": {
          "2023": 122096,
          "2024": 128879,
          "2025": 135662
        }
      }
    ]
  },
  {
    "id": "E034",
    "code": "E034",
    "name": "Maharaja Institute of Technology",
    "location": "Mysuru",
    "established": 2007,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "5 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,73,027 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://mitmysore.in",
    "phone": "080-7665594",
    "email": "info@mitmysore.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 25496,
          "2AG": 45893,
          "3AG": 34420,
          "SCG": 114732,
          "STG": 127480,
          "SNQ": 16572,
          "GMK": 27992,
          "GMR": 29537,
          "1G": 36366,
          "3BG": 36576,
          "2BG": 49878
        },
        "round2": {
          "GM": 29320,
          "2AG": 51400,
          "3AG": 39583,
          "SCG": 126205,
          "STG": 140228,
          "GMK": 33549,
          "GMR": 35074,
          "1G": 40001,
          "3BG": 43349,
          "2BG": 56245
        },
        "history": {
          "2023": 22946,
          "2024": 24221,
          "2025": 25496
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 31880,
          "2AG": 57384,
          "3AG": 43038,
          "SCG": 143460,
          "STG": 159400,
          "SNQ": 20722,
          "GMK": 35595,
          "GMR": 37151,
          "1G": 43958,
          "3BG": 47501,
          "2BG": 61494
        },
        "round2": {
          "GM": 36662,
          "2AG": 64270,
          "3AG": 49494,
          "SCG": 157806,
          "STG": 175340,
          "GMK": 41305,
          "GMR": 44512,
          "1G": 50901,
          "3BG": 53969,
          "2BG": 68337
        },
        "history": {
          "2023": 28692,
          "2024": 30286,
          "2025": 31880
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 33836,
          "2AG": 60905,
          "3AG": 45679,
          "SCG": 152262,
          "STG": 169180,
          "SNQ": 21993,
          "GMK": 38531,
          "GMR": 40319,
          "1G": 46532,
          "3BG": 49276,
          "2BG": 64348
        },
        "round2": {
          "GM": 38911,
          "2AG": 68214,
          "3AG": 52531,
          "SCG": 167488,
          "STG": 186098,
          "GMK": 44964,
          "GMR": 47061,
          "1G": 53705,
          "3BG": 57564,
          "2BG": 72536
        },
        "history": {
          "2023": 30452,
          "2024": 32144,
          "2025": 33836
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 48707,
          "2AG": 87673,
          "3AG": 65754,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31660,
          "GMK": 56000,
          "GMR": 58029,
          "1G": 68972,
          "3BG": 69536,
          "2BG": 94799
        },
        "round2": {
          "GM": 56013,
          "2AG": 98194,
          "3AG": 75617,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62263,
          "GMR": 65532,
          "1G": 77540,
          "3BG": 82172,
          "2BG": 104724
        },
        "history": {
          "2023": 43836,
          "2024": 46272,
          "2025": 48707
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 76488,
          "2AG": 137678,
          "3AG": 103259,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49717,
          "GMK": 86629,
          "GMR": 88440,
          "1G": 108229,
          "3BG": 112871,
          "2BG": 151990
        },
        "round2": {
          "GM": 87961,
          "2AG": 154199,
          "3AG": 118748,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 98868,
          "GMR": 104036,
          "1G": 120651,
          "3BG": 128161,
          "2BG": 167145
        },
        "history": {
          "2023": 68839,
          "2024": 72664,
          "2025": 76488
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 132392,
          "2AG": 200000,
          "3AG": 178729,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 86055,
          "GMK": 150454,
          "GMR": 152789,
          "1G": 169903,
          "3BG": 193204,
          "2BG": 220564
        },
        "round2": {
          "GM": 152251,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 170374,
          "GMR": 180505,
          "1G": 178572,
          "3BG": 210713,
          "2BG": 214944
        },
        "history": {
          "2023": 119153,
          "2024": 125772,
          "2025": 132392
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 155320,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 100958,
          "GMK": 177864,
          "GMR": 183936,
          "1G": 178548,
          "3BG": 209831,
          "2BG": 222447
        },
        "round2": {
          "GM": 178618,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 196953,
          "GMR": 206985,
          "1G": 187708,
          "3BG": 216652,
          "2BG": 215703
        },
        "history": {
          "2023": 139788,
          "2024": 147554,
          "2025": 155320
        }
      }
    ]
  },
  {
    "id": "E035",
    "code": "E035",
    "name": "ATME College of Engineering",
    "location": "Mysuru",
    "established": 2010,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "4.8 LPA",
    "highestPackage": "15.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,33,827 / yr",
    "campusSize": "20 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://atme.in",
    "phone": "080-2854703",
    "email": "info@atme.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 32077,
          "2AG": 57739,
          "3AG": 43304,
          "SCG": 144347,
          "STG": 160385,
          "SNQ": 20850,
          "GMK": 36087,
          "GMR": 37762,
          "1G": 43688,
          "3BG": 47704,
          "2BG": 64077
        },
        "round2": {
          "GM": 36889,
          "2AG": 64668,
          "3AG": 49800,
          "SCG": 158782,
          "STG": 176424,
          "GMK": 40558,
          "GMR": 44419,
          "1G": 50902,
          "3BG": 52894,
          "2BG": 69758
        },
        "history": {
          "2023": 28869,
          "2024": 30473,
          "2025": 32077
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 41520,
          "2AG": 74736,
          "3AG": 56052,
          "SCG": 186840,
          "STG": 200000,
          "SNQ": 26988,
          "GMK": 48236,
          "GMR": 47971,
          "1G": 57233,
          "3BG": 60478,
          "2BG": 79828
        },
        "round2": {
          "GM": 47748,
          "2AG": 83704,
          "3AG": 64460,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 52510,
          "GMR": 57373,
          "1G": 64151,
          "3BG": 68031,
          "2BG": 89150
        },
        "history": {
          "2023": 37368,
          "2024": 39444,
          "2025": 41520
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 41101,
          "2AG": 73982,
          "3AG": 55486,
          "SCG": 184955,
          "STG": 200000,
          "SNQ": 26716,
          "GMK": 45418,
          "GMR": 48733,
          "1G": 58480,
          "3BG": 60923,
          "2BG": 81428
        },
        "round2": {
          "GM": 47266,
          "2AG": 82860,
          "3AG": 63809,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 52925,
          "GMR": 55028,
          "1G": 64133,
          "3BG": 70665,
          "2BG": 87344
        },
        "history": {
          "2023": 36991,
          "2024": 39046,
          "2025": 41101
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 56700,
          "2AG": 102060,
          "3AG": 76545,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36855,
          "GMK": 65115,
          "GMR": 66462,
          "1G": 80317,
          "3BG": 81161,
          "2BG": 111608
        },
        "round2": {
          "GM": 65205,
          "2AG": 114307,
          "3AG": 88027,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 72602,
          "GMR": 75886,
          "1G": 90587,
          "3BG": 96192,
          "2BG": 122228
        },
        "history": {
          "2023": 51030,
          "2024": 53865,
          "2025": 56700
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 100873,
          "2AG": 181571,
          "3AG": 136179,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 65567,
          "GMK": 111006,
          "GMR": 119433,
          "1G": 142249,
          "3BG": 147377,
          "2BG": 194686
        },
        "round2": {
          "GM": 116004,
          "2AG": 200000,
          "3AG": 156606,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 131233,
          "GMR": 132977,
          "1G": 154805,
          "3BG": 174134,
          "2BG": 218653
        },
        "history": {
          "2023": 90786,
          "2024": 95829,
          "2025": 100873
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 161071,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 104696,
          "GMK": 186061,
          "GMR": 188481,
          "1G": 181369,
          "3BG": 220766,
          "2BG": 211279
        },
        "round2": {
          "GM": 185232,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 208479,
          "GMR": 218868,
          "1G": 190299,
          "3BG": 213142,
          "2BG": 222283
        },
        "history": {
          "2023": 144964,
          "2024": 153017,
          "2025": 161071
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 230524,
          "GMR": 236117,
          "1G": 201003,
          "3BG": 210145,
          "2BG": 212915
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 224895,
          "GMR": 240755,
          "1G": 200400,
          "3BG": 214801,
          "2BG": 212941
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E110",
    "code": "E110",
    "name": "NIE Institute of Technology",
    "location": "Mysuru",
    "established": 2008,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.3 LPA",
    "highestPackage": "19.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,04,593 / yr",
    "campusSize": "12 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://nieit.ac.in",
    "phone": "080-3305418",
    "email": "info@nieit.ac.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 25232,
          "2AG": 45418,
          "3AG": 34063,
          "SCG": 113544,
          "STG": 126160,
          "SNQ": 16401,
          "GMK": 28500,
          "GMR": 30457,
          "1G": 34713,
          "3BG": 35782,
          "2BG": 50064
        },
        "round2": {
          "GM": 29017,
          "2AG": 50868,
          "3AG": 39172,
          "SCG": 124898,
          "STG": 138776,
          "GMK": 31823,
          "GMR": 33659,
          "1G": 40900,
          "3BG": 43339,
          "2BG": 56036
        },
        "history": {
          "2023": 22709,
          "2024": 23970,
          "2025": 25232
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 29308,
          "2AG": 52754,
          "3AG": 39566,
          "SCG": 131886,
          "STG": 146540,
          "SNQ": 19050,
          "GMK": 32501,
          "GMR": 34684,
          "1G": 42224,
          "3BG": 41943,
          "2BG": 57560
        },
        "round2": {
          "GM": 33704,
          "2AG": 59084,
          "3AG": 45501,
          "SCG": 145075,
          "STG": 161194,
          "GMK": 39159,
          "GMR": 40500,
          "1G": 45877,
          "3BG": 49973,
          "2BG": 65563
        },
        "history": {
          "2023": 26377,
          "2024": 27843,
          "2025": 29308
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 31081,
          "2AG": 55946,
          "3AG": 41959,
          "SCG": 139865,
          "STG": 155405,
          "SNQ": 20203,
          "GMK": 36024,
          "GMR": 36799,
          "1G": 44781,
          "3BG": 45768,
          "2BG": 60982
        },
        "round2": {
          "GM": 35743,
          "2AG": 62660,
          "3AG": 48253,
          "SCG": 153852,
          "STG": 170946,
          "GMK": 41418,
          "GMR": 42524,
          "1G": 50054,
          "3BG": 50581,
          "2BG": 68337
        },
        "history": {
          "2023": 27973,
          "2024": 29527,
          "2025": 31081
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 46629,
          "2AG": 83932,
          "3AG": 62949,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30309,
          "GMK": 52459,
          "GMR": 56106,
          "1G": 66795,
          "3BG": 66772,
          "2BG": 88762
        },
        "round2": {
          "GM": 53623,
          "2AG": 94004,
          "3AG": 72391,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 59234,
          "GMR": 61687,
          "1G": 75084,
          "3BG": 79133,
          "2BG": 99539
        },
        "history": {
          "2023": 41966,
          "2024": 44298,
          "2025": 46629
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 73781,
          "2AG": 132806,
          "3AG": 99604,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 47958,
          "GMK": 84412,
          "GMR": 87456,
          "1G": 101080,
          "3BG": 110235,
          "2BG": 143110
        },
        "round2": {
          "GM": 84848,
          "2AG": 148743,
          "3AG": 114545,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 97629,
          "GMR": 98034,
          "1G": 119717,
          "3BG": 126260,
          "2BG": 160649
        },
        "history": {
          "2023": 66403,
          "2024": 70092,
          "2025": 73781
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 128397,
          "2AG": 200000,
          "3AG": 173336,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 83458,
          "GMK": 143350,
          "GMR": 151007,
          "1G": 168381,
          "3BG": 185160,
          "2BG": 214792
        },
        "round2": {
          "GM": 147657,
          "2AG": 200000,
          "3AG": 199336,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 168194,
          "GMR": 177888,
          "1G": 172106,
          "3BG": 214943,
          "2BG": 220511
        },
        "history": {
          "2023": 115557,
          "2024": 121977,
          "2025": 128397
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 150666,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 97933,
          "GMK": 165615,
          "GMR": 178540,
          "1G": 173857,
          "3BG": 222410,
          "2BG": 210795
        },
        "round2": {
          "GM": 173266,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 194874,
          "GMR": 201925,
          "1G": 184883,
          "3BG": 213349,
          "2BG": 212695
        },
        "history": {
          "2023": 135599,
          "2024": 143133,
          "2025": 150666
        }
      }
    ]
  },
  {
    "id": "E037",
    "code": "E037",
    "name": "Sahyadri College of Engineering & Mgmt",
    "location": "Mangaluru",
    "established": 2007,
    "type": "Autonomous / Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "6.2 LPA",
    "highestPackage": "40.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,36,627 / yr",
    "campusSize": "30 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sahyadri.edu.in",
    "phone": "080-1288159",
    "email": "info@sahyadri.edu.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 14023,
          "2AG": 25241,
          "3AG": 18931,
          "SCG": 63104,
          "STG": 70115,
          "SNQ": 9115,
          "GMK": 15575,
          "GMR": 16295,
          "1G": 19053,
          "3BG": 21014,
          "2BG": 27913
        },
        "round2": {
          "GM": 16126,
          "2AG": 28270,
          "3AG": 21771,
          "SCG": 69414,
          "STG": 77127,
          "GMK": 18625,
          "GMR": 18958,
          "1G": 22133,
          "3BG": 24166,
          "2BG": 30976
        },
        "history": {
          "2023": 12621,
          "2024": 13322,
          "2025": 14023
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 17544,
          "2AG": 31579,
          "3AG": 23684,
          "SCG": 78948,
          "STG": 87720,
          "SNQ": 11404,
          "GMK": 20370,
          "GMR": 20518,
          "1G": 24512,
          "3BG": 24960,
          "2BG": 33497
        },
        "round2": {
          "GM": 20176,
          "2AG": 35368,
          "3AG": 27237,
          "SCG": 86843,
          "STG": 96492,
          "GMK": 22824,
          "GMR": 23943,
          "1G": 27960,
          "3BG": 29568,
          "2BG": 37376
        },
        "history": {
          "2023": 15790,
          "2024": 16667,
          "2025": 17544
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 18146,
          "2AG": 32663,
          "3AG": 24497,
          "SCG": 81657,
          "STG": 90730,
          "SNQ": 11795,
          "GMK": 20799,
          "GMR": 21954,
          "1G": 26131,
          "3BG": 26591,
          "2BG": 34561
        },
        "round2": {
          "GM": 20868,
          "2AG": 36583,
          "3AG": 28172,
          "SCG": 89823,
          "STG": 99803,
          "GMK": 24274,
          "GMR": 24301,
          "1G": 28805,
          "3BG": 30238,
          "2BG": 40521
        },
        "history": {
          "2023": 16331,
          "2024": 17239,
          "2025": 18146
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 24027,
          "2AG": 43249,
          "3AG": 32436,
          "SCG": 108122,
          "STG": 120135,
          "SNQ": 15618,
          "GMK": 26713,
          "GMR": 28018,
          "1G": 33921,
          "3BG": 34276,
          "2BG": 46836
        },
        "round2": {
          "GM": 27631,
          "2AG": 48439,
          "3AG": 37301,
          "SCG": 118934,
          "STG": 132149,
          "GMK": 30606,
          "GMR": 31758,
          "1G": 37669,
          "3BG": 39079,
          "2BG": 51473
        },
        "history": {
          "2023": 21624,
          "2024": 22826,
          "2025": 24027
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 40826,
          "2AG": 73487,
          "3AG": 55115,
          "SCG": 183717,
          "STG": 200000,
          "SNQ": 26537,
          "GMK": 47380,
          "GMR": 49140,
          "1G": 56277,
          "3BG": 59586,
          "2BG": 81047
        },
        "round2": {
          "GM": 46950,
          "2AG": 82305,
          "3AG": 63382,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 53893,
          "GMR": 55421,
          "1G": 64603,
          "3BG": 67399,
          "2BG": 90506
        },
        "history": {
          "2023": 36743,
          "2024": 38785,
          "2025": 40826
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 71144,
          "2AG": 128059,
          "3AG": 96044,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 46244,
          "GMK": 81757,
          "GMR": 85799,
          "1G": 98522,
          "3BG": 101784,
          "2BG": 134358
        },
        "round2": {
          "GM": 81816,
          "2AG": 143426,
          "3AG": 110451,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 93573,
          "GMR": 97673,
          "1G": 112261,
          "3BG": 120736,
          "2BG": 154754
        },
        "history": {
          "2023": 64030,
          "2024": 67587,
          "2025": 71144
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 82195,
          "2AG": 147951,
          "3AG": 110963,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 53427,
          "GMK": 94426,
          "GMR": 97470,
          "1G": 114817,
          "3BG": 123434,
          "2BG": 162091
        },
        "round2": {
          "GM": 94524,
          "2AG": 165705,
          "3AG": 127607,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 106269,
          "GMR": 109384,
          "1G": 127209,
          "3BG": 137663,
          "2BG": 182589
        },
        "history": {
          "2023": 73976,
          "2024": 78085,
          "2025": 82195
        }
      }
    ]
  },
  {
    "id": "E038",
    "code": "E038",
    "name": "St. Joseph Engineering College (SJEC)",
    "location": "Mangaluru",
    "established": 2002,
    "type": "Autonomous / Private",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "6 LPA",
    "highestPackage": "28.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,11,196 / yr",
    "campusSize": "30 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sjec.ac.in",
    "phone": "080-7493043",
    "email": "info@sjec.ac.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 16684,
          "2AG": 30031,
          "3AG": 22523,
          "SCG": 75078,
          "STG": 83420,
          "SNQ": 10845,
          "GMK": 19221,
          "GMR": 20029,
          "1G": 22962,
          "3BG": 24591,
          "2BG": 31905
        },
        "round2": {
          "GM": 19187,
          "2AG": 33635,
          "3AG": 25901,
          "SCG": 82586,
          "STG": 91762,
          "GMK": 21590,
          "GMR": 22513,
          "1G": 27108,
          "3BG": 28546,
          "2BG": 36314
        },
        "history": {
          "2023": 15016,
          "2024": 15850,
          "2025": 16684
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 18729,
          "2AG": 33712,
          "3AG": 25284,
          "SCG": 84281,
          "STG": 93645,
          "SNQ": 12174,
          "GMK": 21375,
          "GMR": 21682,
          "1G": 25675,
          "3BG": 26493,
          "2BG": 37155
        },
        "round2": {
          "GM": 21538,
          "2AG": 37757,
          "3AG": 29077,
          "SCG": 92709,
          "STG": 103010,
          "GMK": 24292,
          "GMR": 25281,
          "1G": 29191,
          "3BG": 31812,
          "2BG": 40902
        },
        "history": {
          "2023": 16856,
          "2024": 17793,
          "2025": 18729
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 19363,
          "2AG": 34853,
          "3AG": 26140,
          "SCG": 87134,
          "STG": 96815,
          "SNQ": 12586,
          "GMK": 21733,
          "GMR": 23312,
          "1G": 27099,
          "3BG": 28600,
          "2BG": 38144
        },
        "round2": {
          "GM": 22267,
          "2AG": 39035,
          "3AG": 30061,
          "SCG": 95847,
          "STG": 106497,
          "GMK": 25119,
          "GMR": 26965,
          "1G": 31547,
          "3BG": 32713,
          "2BG": 42704
        },
        "history": {
          "2023": 17427,
          "2024": 18395,
          "2025": 19363
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 28330,
          "2AG": 50994,
          "3AG": 38246,
          "SCG": 127485,
          "STG": 141650,
          "SNQ": 18415,
          "GMK": 32191,
          "GMR": 32753,
          "1G": 40362,
          "3BG": 40650,
          "2BG": 53684
        },
        "round2": {
          "GM": 32579,
          "2AG": 57113,
          "3AG": 43983,
          "SCG": 140234,
          "STG": 155815,
          "GMK": 37247,
          "GMR": 38528,
          "1G": 45215,
          "3BG": 47854,
          "2BG": 62857
        },
        "history": {
          "2023": 25497,
          "2024": 26914,
          "2025": 28330
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 45973,
          "2AG": 82751,
          "3AG": 62064,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29882,
          "GMK": 51797,
          "GMR": 53274,
          "1G": 65393,
          "3BG": 68402,
          "2BG": 87439
        },
        "round2": {
          "GM": 52869,
          "2AG": 92681,
          "3AG": 71374,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 58776,
          "GMR": 63127,
          "1G": 74668,
          "3BG": 77183,
          "2BG": 98181
        },
        "history": {
          "2023": 41376,
          "2024": 43674,
          "2025": 45973
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 76488,
          "2AG": 137678,
          "3AG": 103259,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49717,
          "GMK": 88929,
          "GMR": 90280,
          "1G": 105438,
          "3BG": 110910,
          "2BG": 151876
        },
        "round2": {
          "GM": 87961,
          "2AG": 154199,
          "3AG": 118748,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 101175,
          "GMR": 100958,
          "1G": 120600,
          "3BG": 130365,
          "2BG": 168846
        },
        "history": {
          "2023": 68839,
          "2024": 72664,
          "2025": 76488
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 98299,
          "2AG": 176938,
          "3AG": 132704,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63894,
          "GMK": 113020,
          "GMR": 115772,
          "1G": 136218,
          "3BG": 143146,
          "2BG": 188020
        },
        "round2": {
          "GM": 113044,
          "2AG": 198171,
          "3AG": 152610,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 128829,
          "GMR": 131141,
          "1G": 151425,
          "3BG": 164475,
          "2BG": 218561
        },
        "history": {
          "2023": 88469,
          "2024": 93384,
          "2025": 98299
        }
      }
    ]
  },
  {
    "id": "E039",
    "code": "E039",
    "name": "NMAM Institute of Technology (NMAMIT)",
    "location": "Nitte",
    "established": 1986,
    "type": "Autonomous / Private",
    "nirf": 138,
    "naac": "A",
    "avgPackage": "8 LPA",
    "highestPackage": "42.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,94,956 / yr",
    "campusSize": "110 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://nmamit.nitte.edu.in",
    "phone": "080-5929686",
    "email": "info@nmamit.nitte.edu.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 7765,
          "2AG": 13977,
          "3AG": 10483,
          "SCG": 34943,
          "STG": 38825,
          "SNQ": 5047,
          "GMK": 8828,
          "GMR": 9137,
          "1G": 10909,
          "3BG": 11265,
          "2BG": 15338
        },
        "round2": {
          "GM": 8930,
          "2AG": 15654,
          "3AG": 12055,
          "SCG": 38437,
          "STG": 42708,
          "GMK": 9995,
          "GMR": 10820,
          "1G": 12211,
          "3BG": 13116,
          "2BG": 17123
        },
        "history": {
          "2023": 6989,
          "2024": 7377,
          "2025": 7765
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 9481,
          "2AG": 17066,
          "3AG": 12799,
          "SCG": 42665,
          "STG": 47405,
          "SNQ": 6163,
          "GMK": 10691,
          "GMR": 11249,
          "1G": 13498,
          "3BG": 14029,
          "2BG": 18833
        },
        "round2": {
          "GM": 10903,
          "2AG": 19114,
          "3AG": 14719,
          "SCG": 46932,
          "STG": 52146,
          "GMK": 12659,
          "GMR": 12585,
          "1G": 14996,
          "3BG": 16348,
          "2BG": 20030
        },
        "history": {
          "2023": 8533,
          "2024": 9007,
          "2025": 9481
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 9953,
          "2AG": 17915,
          "3AG": 13437,
          "SCG": 44789,
          "STG": 49765,
          "SNQ": 6469,
          "GMK": 11025,
          "GMR": 11901,
          "1G": 14011,
          "3BG": 14789,
          "2BG": 19281
        },
        "round2": {
          "GM": 11446,
          "2AG": 20065,
          "3AG": 15453,
          "SCG": 49268,
          "STG": 54742,
          "GMK": 12605,
          "GMR": 13345,
          "1G": 15362,
          "3BG": 16959,
          "2BG": 21475
        },
        "history": {
          "2023": 8958,
          "2024": 9455,
          "2025": 9953
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 13785,
          "2AG": 24813,
          "3AG": 18610,
          "SCG": 62033,
          "STG": 68925,
          "SNQ": 8960,
          "GMK": 15363,
          "GMR": 15959,
          "1G": 19041,
          "3BG": 20017,
          "2BG": 26233
        },
        "round2": {
          "GM": 15853,
          "2AG": 27791,
          "3AG": 21402,
          "SCG": 68236,
          "STG": 75818,
          "GMK": 17937,
          "GMR": 18238,
          "1G": 22341,
          "3BG": 23149,
          "2BG": 30207
        },
        "history": {
          "2023": 12407,
          "2024": 13096,
          "2025": 13785
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 23981,
          "2AG": 43166,
          "3AG": 32374,
          "SCG": 107915,
          "STG": 119905,
          "SNQ": 15588,
          "GMK": 26876,
          "GMR": 28826,
          "1G": 33437,
          "3BG": 34707,
          "2BG": 45611
        },
        "round2": {
          "GM": 27578,
          "2AG": 48346,
          "3AG": 37230,
          "SCG": 118707,
          "STG": 131896,
          "GMK": 31748,
          "GMR": 32702,
          "1G": 38252,
          "3BG": 40615,
          "2BG": 52071
        },
        "history": {
          "2023": 21583,
          "2024": 22782,
          "2025": 23981
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 38183,
          "2AG": 68729,
          "3AG": 51547,
          "SCG": 171824,
          "STG": 190915,
          "SNQ": 24819,
          "GMK": 43601,
          "GMR": 45492,
          "1G": 53813,
          "3BG": 56624,
          "2BG": 76123
        },
        "round2": {
          "GM": 43910,
          "2AG": 76976,
          "3AG": 59279,
          "SCG": 189006,
          "STG": 200000,
          "GMK": 50579,
          "GMR": 50802,
          "1G": 59018,
          "3BG": 65182,
          "2BG": 82848
        },
        "history": {
          "2023": 34365,
          "2024": 36274,
          "2025": 38183
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 48562,
          "2AG": 87412,
          "3AG": 65559,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31565,
          "GMK": 54456,
          "GMR": 57023,
          "1G": 66347,
          "3BG": 70574,
          "2BG": 94740
        },
        "round2": {
          "GM": 55846,
          "2AG": 97901,
          "3AG": 75393,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62076,
          "GMR": 63983,
          "1G": 76974,
          "3BG": 79875,
          "2BG": 105068
        },
        "history": {
          "2023": 43706,
          "2024": 46134,
          "2025": 48562
        }
      },
      {
        "branch": "DS",
        "round1": {
          "GM": 10852,
          "2AG": 19534,
          "3AG": 14650,
          "SCG": 48834,
          "STG": 54260,
          "SNQ": 7054,
          "GMK": 12469,
          "GMR": 12605,
          "1G": 14864,
          "3BG": 15773,
          "2BG": 20655
        },
        "round2": {
          "GM": 12480,
          "2AG": 21878,
          "3AG": 16848,
          "SCG": 53717,
          "STG": 59686,
          "GMK": 13990,
          "GMR": 14323,
          "1G": 17566,
          "3BG": 17882,
          "2BG": 24154
        },
        "history": {
          "2023": 9767,
          "2024": 10309,
          "2025": 10852
        }
      },
      {
        "branch": "CY",
        "round1": {
          "GM": 11225,
          "2AG": 20205,
          "3AG": 15154,
          "SCG": 50513,
          "STG": 56125,
          "SNQ": 7296,
          "GMK": 12345,
          "GMR": 13515,
          "1G": 15601,
          "3BG": 15998,
          "2BG": 21722
        },
        "round2": {
          "GM": 12909,
          "2AG": 22630,
          "3AG": 17427,
          "SCG": 55564,
          "STG": 61738,
          "GMK": 14291,
          "GMR": 15378,
          "1G": 18132,
          "3BG": 18593,
          "2BG": 24527
        },
        "history": {
          "2023": 10103,
          "2024": 10664,
          "2025": 11225
        }
      },
      {
        "branch": "RO",
        "round1": {
          "GM": 26738,
          "2AG": 48128,
          "3AG": 36096,
          "SCG": 120321,
          "STG": 133690,
          "SNQ": 17380,
          "GMK": 30735,
          "GMR": 31188,
          "1G": 37863,
          "3BG": 38905,
          "2BG": 53474
        },
        "round2": {
          "GM": 30749,
          "2AG": 53903,
          "3AG": 41510,
          "SCG": 132353,
          "STG": 147059,
          "GMK": 34240,
          "GMR": 36886,
          "1G": 41647,
          "3BG": 45120,
          "2BG": 59619
        },
        "history": {
          "2023": 24064,
          "2024": 25401,
          "2025": 26738
        }
      }
    ]
  },
  {
    "id": "E040",
    "code": "E040",
    "name": "Mangalore Institute of Tech & Engg",
    "location": "Moodabidri",
    "established": 2007,
    "type": "Private",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "5.6 LPA",
    "highestPackage": "24.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,61,603 / yr",
    "campusSize": "74 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://mite.ac.in",
    "phone": "080-4741049",
    "email": "info@mite.ac.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 21188,
          "2AG": 38138,
          "3AG": 28604,
          "SCG": 95346,
          "STG": 105940,
          "SNQ": 13772,
          "GMK": 24535,
          "GMR": 24487,
          "1G": 29477,
          "3BG": 31325,
          "2BG": 41523
        },
        "round2": {
          "GM": 24366,
          "2AG": 42715,
          "3AG": 32895,
          "SCG": 104881,
          "STG": 116534,
          "GMK": 27544,
          "GMR": 29533,
          "1G": 33932,
          "3BG": 35766,
          "2BG": 46712
        },
        "history": {
          "2023": 19069,
          "2024": 20129,
          "2025": 21188
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 26375,
          "2AG": 47475,
          "3AG": 35606,
          "SCG": 118688,
          "STG": 131875,
          "SNQ": 17144,
          "GMK": 30123,
          "GMR": 31361,
          "1G": 35916,
          "3BG": 39187,
          "2BG": 49926
        },
        "round2": {
          "GM": 30331,
          "2AG": 53172,
          "3AG": 40947,
          "SCG": 130557,
          "STG": 145063,
          "GMK": 34432,
          "GMR": 36574,
          "1G": 42326,
          "3BG": 44135,
          "2BG": 56968
        },
        "history": {
          "2023": 23738,
          "2024": 25056,
          "2025": 26375
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 26402,
          "2AG": 47524,
          "3AG": 35643,
          "SCG": 118809,
          "STG": 132010,
          "SNQ": 17161,
          "GMK": 30524,
          "GMR": 30975,
          "1G": 36595,
          "3BG": 38451,
          "2BG": 50318
        },
        "round2": {
          "GM": 30362,
          "2AG": 53227,
          "3AG": 40989,
          "SCG": 130690,
          "STG": 145211,
          "GMK": 35261,
          "GMR": 35898,
          "1G": 41822,
          "3BG": 43623,
          "2BG": 55887
        },
        "history": {
          "2023": 23762,
          "2024": 25082,
          "2025": 26402
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 36243,
          "2AG": 65237,
          "3AG": 48928,
          "SCG": 163094,
          "STG": 181215,
          "SNQ": 23558,
          "GMK": 41153,
          "GMR": 42681,
          "1G": 52172,
          "3BG": 52606,
          "2BG": 71201
        },
        "round2": {
          "GM": 41679,
          "2AG": 73065,
          "3AG": 56267,
          "SCG": 179403,
          "STG": 199337,
          "GMK": 45993,
          "GMR": 49721,
          "1G": 59055,
          "3BG": 61215,
          "2BG": 78288
        },
        "history": {
          "2023": 32619,
          "2024": 34431,
          "2025": 36243
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 63214,
          "2AG": 113785,
          "3AG": 85339,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 41089,
          "GMK": 71019,
          "GMR": 74596,
          "1G": 90926,
          "3BG": 93538,
          "2BG": 125489
        },
        "round2": {
          "GM": 72696,
          "2AG": 127439,
          "3AG": 98140,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 83896,
          "GMR": 85420,
          "1G": 101248,
          "3BG": 105646,
          "2BG": 135890
        },
        "history": {
          "2023": 56893,
          "2024": 60053,
          "2025": 63214
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 105830,
          "2AG": 190494,
          "3AG": 142871,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 68790,
          "GMK": 117340,
          "GMR": 123397,
          "1G": 148263,
          "3BG": 155493,
          "2BG": 210561
        },
        "round2": {
          "GM": 121704,
          "2AG": 200000,
          "3AG": 164302,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 134123,
          "GMR": 142691,
          "1G": 161469,
          "3BG": 172606,
          "2BG": 211940
        },
        "history": {
          "2023": 95247,
          "2024": 100539,
          "2025": 105830
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 121261,
          "2AG": 200000,
          "3AG": 163702,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 78820,
          "GMK": 139123,
          "GMR": 139502,
          "1G": 157933,
          "3BG": 175953,
          "2BG": 216224
        },
        "round2": {
          "GM": 139450,
          "2AG": 200000,
          "3AG": 188257,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 154827,
          "GMR": 168859,
          "1G": 172800,
          "3BG": 203016,
          "2BG": 217623
        },
        "history": {
          "2023": 109135,
          "2024": 115198,
          "2025": 121261
        }
      }
    ]
  },
  {
    "id": "E042",
    "code": "E042",
    "name": "Canara Engineering College",
    "location": "Mangaluru",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.1 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,89,337 / yr",
    "campusSize": "26 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://canaraengineering.in",
    "phone": "080-5238192",
    "email": "info@canaraengineering.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 25408,
          "2AG": 45734,
          "3AG": 34301,
          "SCG": 114336,
          "STG": 127040,
          "SNQ": 16515,
          "GMK": 29285,
          "GMR": 30789,
          "1G": 35744,
          "3BG": 35963,
          "2BG": 48373
        },
        "round2": {
          "GM": 29219,
          "2AG": 51222,
          "3AG": 39446,
          "SCG": 125770,
          "STG": 139744,
          "GMK": 33848,
          "GMR": 34806,
          "1G": 39839,
          "3BG": 41695,
          "2BG": 54896
        },
        "history": {
          "2023": 22867,
          "2024": 24138,
          "2025": 25408
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 28949,
          "2AG": 52108,
          "3AG": 39081,
          "SCG": 130271,
          "STG": 144745,
          "SNQ": 18817,
          "GMK": 31981,
          "GMR": 34828,
          "1G": 41038,
          "3BG": 43087,
          "2BG": 55608
        },
        "round2": {
          "GM": 33291,
          "2AG": 58361,
          "3AG": 44943,
          "SCG": 143298,
          "STG": 159220,
          "GMK": 36579,
          "GMR": 38575,
          "1G": 46118,
          "3BG": 48993,
          "2BG": 63700
        },
        "history": {
          "2023": 26054,
          "2024": 27502,
          "2025": 28949
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 31606,
          "2AG": 56891,
          "3AG": 42668,
          "SCG": 142227,
          "STG": 158030,
          "SNQ": 20544,
          "GMK": 34931,
          "GMR": 37505,
          "1G": 44736,
          "3BG": 46069,
          "2BG": 62253
        },
        "round2": {
          "GM": 36347,
          "2AG": 63718,
          "3AG": 49068,
          "SCG": 156450,
          "STG": 173833,
          "GMK": 40591,
          "GMR": 43815,
          "1G": 50087,
          "3BG": 53179,
          "2BG": 68134
        },
        "history": {
          "2023": 28445,
          "2024": 30026,
          "2025": 31606
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 43933,
          "2AG": 79079,
          "3AG": 59310,
          "SCG": 197699,
          "STG": 200000,
          "SNQ": 28556,
          "GMK": 49304,
          "GMR": 51774,
          "1G": 62322,
          "3BG": 63669,
          "2BG": 85978
        },
        "round2": {
          "GM": 50523,
          "2AG": 88568,
          "3AG": 68207,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 56262,
          "GMR": 59613,
          "1G": 69180,
          "3BG": 73511,
          "2BG": 97682
        },
        "history": {
          "2023": 39540,
          "2024": 41736,
          "2025": 43933
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 76136,
          "2AG": 137045,
          "3AG": 102784,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49488,
          "GMK": 85155,
          "GMR": 91593,
          "1G": 108905,
          "3BG": 108137,
          "2BG": 145790
        },
        "round2": {
          "GM": 87556,
          "2AG": 153490,
          "3AG": 118202,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 99420,
          "GMR": 104440,
          "1G": 118367,
          "3BG": 124054,
          "2BG": 164435
        },
        "history": {
          "2023": 68522,
          "2024": 72329,
          "2025": 76136
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 128394,
          "2AG": 200000,
          "3AG": 173332,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 83456,
          "GMK": 144182,
          "GMR": 149836,
          "1G": 160945,
          "3BG": 182018,
          "2BG": 212251
        },
        "round2": {
          "GM": 147653,
          "2AG": 200000,
          "3AG": 199332,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 161851,
          "GMR": 170694,
          "1G": 169686,
          "3BG": 217180,
          "2BG": 215578
        },
        "history": {
          "2023": 115555,
          "2024": 121974,
          "2025": 128394
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 142991,
          "2AG": 200000,
          "3AG": 193038,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 92944,
          "GMK": 159476,
          "GMR": 165145,
          "1G": 169665,
          "3BG": 205915,
          "2BG": 218100
        },
        "round2": {
          "GM": 164440,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 182190,
          "GMR": 198635,
          "1G": 185862,
          "3BG": 222444,
          "2BG": 211876
        },
        "history": {
          "2023": 128692,
          "2024": 135841,
          "2025": 142991
        }
      }
    ]
  },
  {
    "id": "E043",
    "code": "E043",
    "name": "Srinivas Institute of Technology",
    "location": "Mangaluru",
    "established": 2006,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.6 LPA",
    "highestPackage": "15.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,44,248 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://srinivasgroup.com",
    "phone": "080-2787318",
    "email": "info@srinivasgroup.com",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 34246,
          "2AG": 61643,
          "3AG": 46232,
          "SCG": 154107,
          "STG": 171230,
          "SNQ": 22260,
          "GMK": 38442,
          "GMR": 40275,
          "1G": 47089,
          "3BG": 49729,
          "2BG": 65607
        },
        "round2": {
          "GM": 39383,
          "2AG": 69040,
          "3AG": 53167,
          "SCG": 169518,
          "STG": 188353,
          "GMK": 44375,
          "GMR": 45079,
          "1G": 54539,
          "3BG": 58638,
          "2BG": 74272
        },
        "history": {
          "2023": 30821,
          "2024": 32534,
          "2025": 34246
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 41770,
          "2AG": 75186,
          "3AG": 56390,
          "SCG": 187965,
          "STG": 200000,
          "SNQ": 27151,
          "GMK": 45956,
          "GMR": 50545,
          "1G": 57579,
          "3BG": 59724,
          "2BG": 79823
        },
        "round2": {
          "GM": 48035,
          "2AG": 84208,
          "3AG": 64848,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 54296,
          "GMR": 56322,
          "1G": 66166,
          "3BG": 69521,
          "2BG": 92653
        },
        "history": {
          "2023": 37593,
          "2024": 39682,
          "2025": 41770
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 40957,
          "2AG": 73723,
          "3AG": 55292,
          "SCG": 184307,
          "STG": 200000,
          "SNQ": 26622,
          "GMK": 45951,
          "GMR": 49684,
          "1G": 56599,
          "3BG": 58854,
          "2BG": 80870
        },
        "round2": {
          "GM": 47101,
          "2AG": 82570,
          "3AG": 63586,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 54688,
          "GMR": 55835,
          "1G": 66144,
          "3BG": 66783,
          "2BG": 90435
        },
        "history": {
          "2023": 36861,
          "2024": 38909,
          "2025": 40957
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 61655,
          "2AG": 110979,
          "3AG": 83234,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 40076,
          "GMK": 68960,
          "GMR": 74113,
          "1G": 86434,
          "3BG": 90739,
          "2BG": 121014
        },
        "round2": {
          "GM": 70903,
          "2AG": 124296,
          "3AG": 95719,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 78396,
          "GMR": 85326,
          "1G": 99732,
          "3BG": 103619,
          "2BG": 137898
        },
        "history": {
          "2023": 55490,
          "2024": 58572,
          "2025": 61655
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 105902,
          "2AG": 190624,
          "3AG": 142968,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 68836,
          "GMK": 118922,
          "GMR": 126889,
          "1G": 147548,
          "3BG": 150020,
          "2BG": 203989
        },
        "round2": {
          "GM": 121787,
          "2AG": 200000,
          "3AG": 164413,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 138085,
          "GMR": 140601,
          "1G": 160608,
          "3BG": 176898,
          "2BG": 221639
        },
        "history": {
          "2023": 95312,
          "2024": 100607,
          "2025": 105902
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 165148,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 107346,
          "GMK": 186337,
          "GMR": 193353,
          "1G": 186061,
          "3BG": 210207,
          "2BG": 210127
        },
        "round2": {
          "GM": 189920,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 210337,
          "GMR": 229528,
          "1G": 197324,
          "3BG": 221404,
          "2BG": 218251
        },
        "history": {
          "2023": 148633,
          "2024": 156891,
          "2025": 165148
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 196599,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 127789,
          "GMK": 218074,
          "GMR": 235838,
          "1G": 192921,
          "3BG": 221280,
          "2BG": 213122
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223835,
          "GMR": 232325,
          "1G": 196906,
          "3BG": 218368,
          "2BG": 217043
        },
        "history": {
          "2023": 176939,
          "2024": 186769,
          "2025": 196599
        }
      }
    ]
  },
  {
    "id": "E044",
    "code": "E044",
    "name": "Alva's Institute of Engineering & Tech",
    "location": "Moodabidri",
    "established": 2008,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,47,109 / yr",
    "campusSize": "25 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://aiet.org.in",
    "phone": "080-1748539",
    "email": "info@aiet.org.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 27606,
          "2AG": 49691,
          "3AG": 37268,
          "SCG": 124227,
          "STG": 138030,
          "SNQ": 17944,
          "GMK": 30327,
          "GMR": 33429,
          "1G": 39493,
          "3BG": 39486,
          "2BG": 52346
        },
        "round2": {
          "GM": 31747,
          "2AG": 55654,
          "3AG": 42858,
          "SCG": 136650,
          "STG": 151833,
          "GMK": 35506,
          "GMR": 37407,
          "1G": 43241,
          "3BG": 46087,
          "2BG": 61192
        },
        "history": {
          "2023": 24845,
          "2024": 26226,
          "2025": 27606
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 35221,
          "2AG": 63398,
          "3AG": 47548,
          "SCG": 158495,
          "STG": 176105,
          "SNQ": 22894,
          "GMK": 40727,
          "GMR": 41909,
          "1G": 49907,
          "3BG": 51465,
          "2BG": 67212
        },
        "round2": {
          "GM": 40504,
          "2AG": 71006,
          "3AG": 54680,
          "SCG": 174345,
          "STG": 193716,
          "GMK": 45280,
          "GMR": 47363,
          "1G": 54271,
          "3BG": 60047,
          "2BG": 75856
        },
        "history": {
          "2023": 31699,
          "2024": 33460,
          "2025": 35221
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 33860,
          "2AG": 60948,
          "3AG": 45711,
          "SCG": 152370,
          "STG": 169300,
          "SNQ": 22009,
          "GMK": 38523,
          "GMR": 38794,
          "1G": 48285,
          "3BG": 49166,
          "2BG": 65494
        },
        "round2": {
          "GM": 38939,
          "2AG": 68262,
          "3AG": 52568,
          "SCG": 167607,
          "STG": 186230,
          "GMK": 42712,
          "GMR": 47148,
          "1G": 53373,
          "3BG": 58109,
          "2BG": 74726
        },
        "history": {
          "2023": 30474,
          "2024": 32167,
          "2025": 33860
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 52069,
          "2AG": 93724,
          "3AG": 70293,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 33845,
          "GMK": 60421,
          "GMR": 60330,
          "1G": 72186,
          "3BG": 73920,
          "2BG": 103973
        },
        "round2": {
          "GM": 59879,
          "2AG": 104971,
          "3AG": 80837,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 69126,
          "GMR": 72752,
          "1G": 82428,
          "3BG": 87639,
          "2BG": 116745
        },
        "history": {
          "2023": 46862,
          "2024": 49466,
          "2025": 52069
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 86113,
          "2AG": 155003,
          "3AG": 116253,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 55973,
          "GMK": 99095,
          "GMR": 100614,
          "1G": 117020,
          "3BG": 125932,
          "2BG": 165173
        },
        "round2": {
          "GM": 99030,
          "2AG": 173603,
          "3AG": 133691,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 110582,
          "GMR": 117475,
          "1G": 137420,
          "3BG": 145436,
          "2BG": 193061
        },
        "history": {
          "2023": 77502,
          "2024": 81807,
          "2025": 86113
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 141165,
          "2AG": 200000,
          "3AG": 190573,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 91757,
          "GMK": 161127,
          "GMR": 170379,
          "1G": 168863,
          "3BG": 207191,
          "2BG": 213816
        },
        "round2": {
          "GM": 162340,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 180110,
          "GMR": 186308,
          "1G": 186398,
          "3BG": 221182,
          "2BG": 213424
        },
        "history": {
          "2023": 127049,
          "2024": 134107,
          "2025": 141165
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 175558,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 114113,
          "GMK": 195938,
          "GMR": 202094,
          "1G": 182778,
          "3BG": 214201,
          "2BG": 217829
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223717,
          "GMR": 235524,
          "1G": 203224,
          "3BG": 216646,
          "2BG": 216777
        },
        "history": {
          "2023": 158002,
          "2024": 166780,
          "2025": 175558
        }
      }
    ]
  },
  {
    "id": "E045",
    "code": "E045",
    "name": "Moodlakatte Institute of Technology",
    "location": "Moodabidri",
    "established": 2004,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,84,771 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://mitkundapura.com",
    "phone": "080-3388701",
    "email": "info@mitkundapura.com",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 46906,
          "2AG": 84431,
          "3AG": 63323,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30489,
          "GMK": 53217,
          "GMR": 56730,
          "1G": 66088,
          "3BG": 69940,
          "2BG": 88765
        },
        "round2": {
          "GM": 53942,
          "2AG": 94563,
          "3AG": 72821,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62194,
          "GMR": 63663,
          "1G": 72102,
          "3BG": 80835,
          "2BG": 104999
        },
        "history": {
          "2023": 42215,
          "2024": 44561,
          "2025": 46906
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 58359,
          "2AG": 105046,
          "3AG": 78785,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37933,
          "GMK": 64990,
          "GMR": 67208,
          "1G": 79492,
          "3BG": 87521,
          "2BG": 112074
        },
        "round2": {
          "GM": 67113,
          "2AG": 117652,
          "3AG": 90603,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 73952,
          "GMR": 81184,
          "1G": 92804,
          "3BG": 97995,
          "2BG": 130580
        },
        "history": {
          "2023": 52523,
          "2024": 55441,
          "2025": 58359
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 62051,
          "2AG": 111692,
          "3AG": 83769,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 40333,
          "GMK": 71470,
          "GMR": 73892,
          "1G": 88663,
          "3BG": 88534,
          "2BG": 122504
        },
        "round2": {
          "GM": 71359,
          "2AG": 125095,
          "3AG": 96334,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 79980,
          "GMR": 83845,
          "1G": 98754,
          "3BG": 101294,
          "2BG": 138892
        },
        "history": {
          "2023": 55846,
          "2024": 58948,
          "2025": 62051
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 86820,
          "2AG": 156276,
          "3AG": 117207,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 56433,
          "GMK": 99769,
          "GMR": 101013,
          "1G": 121352,
          "3BG": 130200,
          "2BG": 166276
        },
        "round2": {
          "GM": 99843,
          "2AG": 175029,
          "3AG": 134788,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 115260,
          "GMR": 120621,
          "1G": 133866,
          "3BG": 149624,
          "2BG": 183404
        },
        "history": {
          "2023": 78138,
          "2024": 82479,
          "2025": 86820
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 139370,
          "2AG": 200000,
          "3AG": 188150,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 90591,
          "GMK": 156234,
          "GMR": 160858,
          "1G": 171313,
          "3BG": 198990,
          "2BG": 218694
        },
        "round2": {
          "GM": 160276,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 183770,
          "GMR": 190676,
          "1G": 182116,
          "3BG": 219980,
          "2BG": 218648
        },
        "history": {
          "2023": 125433,
          "2024": 132402,
          "2025": 139370
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 226622,
          "GMR": 230820,
          "1G": 199056,
          "3BG": 214719,
          "2BG": 210677
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 221597,
          "GMR": 236521,
          "1G": 195389,
          "3BG": 212721,
          "2BG": 217414
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 220015,
          "GMR": 231143,
          "1G": 195395,
          "3BG": 218367,
          "2BG": 222352
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225038,
          "GMR": 236416,
          "1G": 204598,
          "3BG": 212247,
          "2BG": 222463
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E046",
    "code": "E046",
    "name": "Shri Madhwa Vadiraja Inst of Tech",
    "location": "Nitte",
    "established": 2010,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "4.8 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,08,656 / yr",
    "campusSize": "12 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sode-edu.in",
    "phone": "080-1759788",
    "email": "info@sode-edu.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 32689,
          "2AG": 58840,
          "3AG": 44130,
          "SCG": 147101,
          "STG": 163445,
          "SNQ": 21248,
          "GMK": 37317,
          "GMR": 38714,
          "1G": 46707,
          "3BG": 48668,
          "2BG": 63338
        },
        "round2": {
          "GM": 37592,
          "2AG": 65901,
          "3AG": 50749,
          "SCG": 161811,
          "STG": 179790,
          "GMK": 43252,
          "GMR": 43657,
          "1G": 52890,
          "3BG": 55680,
          "2BG": 69872
        },
        "history": {
          "2023": 29420,
          "2024": 31055,
          "2025": 32689
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 36710,
          "2AG": 66078,
          "3AG": 49559,
          "SCG": 165195,
          "STG": 183550,
          "SNQ": 23862,
          "GMK": 42593,
          "GMR": 42446,
          "1G": 52306,
          "3BG": 53166,
          "2BG": 71660
        },
        "round2": {
          "GM": 42217,
          "2AG": 74007,
          "3AG": 56993,
          "SCG": 181715,
          "STG": 200000,
          "GMK": 48606,
          "GMR": 49074,
          "1G": 59369,
          "3BG": 60544,
          "2BG": 81934
        },
        "history": {
          "2023": 33039,
          "2024": 34875,
          "2025": 36710
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 41285,
          "2AG": 74313,
          "3AG": 55735,
          "SCG": 185783,
          "STG": 200000,
          "SNQ": 26835,
          "GMK": 45639,
          "GMR": 49454,
          "1G": 58430,
          "3BG": 60537,
          "2BG": 80889
        },
        "round2": {
          "GM": 47478,
          "2AG": 83231,
          "3AG": 64095,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 54140,
          "GMR": 55177,
          "1G": 65037,
          "3BG": 68395,
          "2BG": 90234
        },
        "history": {
          "2023": 37157,
          "2024": 39221,
          "2025": 41285
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 57621,
          "2AG": 103718,
          "3AG": 77788,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37454,
          "GMK": 65842,
          "GMR": 66473,
          "1G": 78432,
          "3BG": 84119,
          "2BG": 114348
        },
        "round2": {
          "GM": 66264,
          "2AG": 116164,
          "3AG": 89456,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 73432,
          "GMR": 79098,
          "1G": 93850,
          "3BG": 98344,
          "2BG": 124514
        },
        "history": {
          "2023": 51859,
          "2024": 54740,
          "2025": 57621
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 98112,
          "2AG": 176602,
          "3AG": 132451,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63773,
          "GMK": 108839,
          "GMR": 114723,
          "1G": 133891,
          "3BG": 142899,
          "2BG": 196396
        },
        "round2": {
          "GM": 112829,
          "2AG": 197794,
          "3AG": 152319,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 126907,
          "GMR": 131855,
          "1G": 153522,
          "3BG": 161558,
          "2BG": 219227
        },
        "history": {
          "2023": 88301,
          "2024": 93206,
          "2025": 98112
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 166090,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 107959,
          "GMK": 187395,
          "GMR": 191328,
          "1G": 180241,
          "3BG": 217396,
          "2BG": 210640
        },
        "round2": {
          "GM": 191003,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 216126,
          "GMR": 226269,
          "1G": 197711,
          "3BG": 219732,
          "2BG": 210896
        },
        "history": {
          "2023": 149481,
          "2024": 157786,
          "2025": 166090
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 183957,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 119572,
          "GMK": 211139,
          "GMR": 210869,
          "1G": 186340,
          "3BG": 220077,
          "2BG": 214306
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223916,
          "GMR": 239820,
          "1G": 195834,
          "3BG": 215516,
          "2BG": 213146
        },
        "history": {
          "2023": 165561,
          "2024": 174759,
          "2025": 183957
        }
      }
    ]
  },
  {
    "id": "E047",
    "code": "E047",
    "name": "Bearys Institute of Technology",
    "location": "Mangaluru",
    "established": 2009,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4 LPA",
    "highestPackage": "11.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,78,577 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://bitmangalore.edu.in",
    "phone": "080-9002600",
    "email": "info@bitmangalore.edu.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 49674,
          "2AG": 89413,
          "3AG": 67060,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 32288,
          "GMK": 54518,
          "GMR": 60312,
          "1G": 67570,
          "3BG": 71417,
          "2BG": 95095
        },
        "round2": {
          "GM": 57125,
          "2AG": 100143,
          "3AG": 77119,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 65212,
          "GMR": 67152,
          "1G": 78746,
          "3BG": 83345,
          "2BG": 107652
        },
        "history": {
          "2023": 44707,
          "2024": 47190,
          "2025": 49674
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 62349,
          "2AG": 112228,
          "3AG": 84171,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 40527,
          "GMK": 70686,
          "GMR": 72587,
          "1G": 85518,
          "3BG": 89295,
          "2BG": 118311
        },
        "round2": {
          "GM": 71701,
          "2AG": 125695,
          "3AG": 96797,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 79414,
          "GMR": 84933,
          "1G": 101249,
          "3BG": 106928,
          "2BG": 135911
        },
        "history": {
          "2023": 56114,
          "2024": 59232,
          "2025": 62349
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 64980,
          "2AG": 116964,
          "3AG": 87723,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 42237,
          "GMK": 74480,
          "GMR": 75099,
          "1G": 92734,
          "3BG": 92238,
          "2BG": 130082
        },
        "round2": {
          "GM": 74727,
          "2AG": 131000,
          "3AG": 100881,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 83799,
          "GMR": 86660,
          "1G": 100663,
          "3BG": 106853,
          "2BG": 144607
        },
        "history": {
          "2023": 58482,
          "2024": 61731,
          "2025": 64980
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 93372,
          "2AG": 168070,
          "3AG": 126052,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 60692,
          "GMK": 106840,
          "GMR": 109606,
          "1G": 130455,
          "3BG": 132683,
          "2BG": 182273
        },
        "round2": {
          "GM": 107378,
          "2AG": 188238,
          "3AG": 144960,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 122387,
          "GMR": 129772,
          "1G": 145774,
          "3BG": 156361,
          "2BG": 208427
        },
        "history": {
          "2023": 84035,
          "2024": 88703,
          "2025": 93372
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 149008,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 96855,
          "GMK": 173397,
          "GMR": 174321,
          "1G": 178976,
          "3BG": 214590,
          "2BG": 218326
        },
        "round2": {
          "GM": 171359,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 196679,
          "GMR": 206233,
          "1G": 184700,
          "3BG": 215713,
          "2BG": 216652
        },
        "history": {
          "2023": 134107,
          "2024": 141558,
          "2025": 149008
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 221057,
          "GMR": 229519,
          "1G": 202509,
          "3BG": 219380,
          "2BG": 214615
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223750,
          "GMR": 230613,
          "1G": 194250,
          "3BG": 213604,
          "2BG": 214475
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 228316,
          "GMR": 238221,
          "1G": 196259,
          "3BG": 218722,
          "2BG": 210385
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 222976,
          "GMR": 231755,
          "1G": 198931,
          "3BG": 210598,
          "2BG": 217467
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E096",
    "code": "E096",
    "name": "Shree Devi Institute of Technology",
    "location": "Mangaluru",
    "established": 2006,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.5 LPA",
    "highestPackage": "14.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,24,548 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sdit.in",
    "phone": "080-9634418",
    "email": "info@sdit.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 37304,
          "2AG": 67147,
          "3AG": 50360,
          "SCG": 167868,
          "STG": 186520,
          "SNQ": 24248,
          "GMK": 43310,
          "GMR": 45283,
          "1G": 53348,
          "3BG": 53906,
          "2BG": 72441
        },
        "round2": {
          "GM": 42900,
          "2AG": 75205,
          "3AG": 57914,
          "SCG": 184655,
          "STG": 200000,
          "GMK": 48517,
          "GMR": 49265,
          "1G": 59557,
          "3BG": 63915,
          "2BG": 79379
        },
        "history": {
          "2023": 33574,
          "2024": 35439,
          "2025": 37304
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 45285,
          "2AG": 81513,
          "3AG": 61135,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29435,
          "GMK": 51759,
          "GMR": 52516,
          "1G": 61626,
          "3BG": 65124,
          "2BG": 85778
        },
        "round2": {
          "GM": 52078,
          "2AG": 91295,
          "3AG": 70305,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 58772,
          "GMR": 61530,
          "1G": 70783,
          "3BG": 77269,
          "2BG": 96038
        },
        "history": {
          "2023": 40757,
          "2024": 43021,
          "2025": 45285
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 43610,
          "2AG": 78498,
          "3AG": 58874,
          "SCG": 196245,
          "STG": 200000,
          "SNQ": 28347,
          "GMK": 48133,
          "GMR": 50611,
          "1G": 61954,
          "3BG": 64092,
          "2BG": 82789
        },
        "round2": {
          "GM": 50151,
          "2AG": 87918,
          "3AG": 67705,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 58340,
          "GMR": 58251,
          "1G": 69973,
          "3BG": 73039,
          "2BG": 92128
        },
        "history": {
          "2023": 39249,
          "2024": 41430,
          "2025": 43610
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 64525,
          "2AG": 116145,
          "3AG": 87109,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 41941,
          "GMK": 71153,
          "GMR": 78151,
          "1G": 90377,
          "3BG": 93388,
          "2BG": 128985
        },
        "round2": {
          "GM": 74204,
          "2AG": 130082,
          "3AG": 100175,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 85857,
          "GMR": 88163,
          "1G": 102020,
          "3BG": 110467,
          "2BG": 142865
        },
        "history": {
          "2023": 58073,
          "2024": 61299,
          "2025": 64525
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 111044,
          "2AG": 199879,
          "3AG": 149909,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 72179,
          "GMK": 124268,
          "GMR": 127147,
          "1G": 157992,
          "3BG": 158816,
          "2BG": 215947
        },
        "round2": {
          "GM": 127701,
          "2AG": 200000,
          "3AG": 172395,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 140364,
          "GMR": 154769,
          "1G": 164909,
          "3BG": 191528,
          "2BG": 218186
        },
        "history": {
          "2023": 99940,
          "2024": 105492,
          "2025": 111044
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 179759,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 116843,
          "GMK": 199608,
          "GMR": 217325,
          "1G": 187000,
          "3BG": 219896,
          "2BG": 221060
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225227,
          "GMR": 235714,
          "1G": 205047,
          "3BG": 221481,
          "2BG": 213817
        },
        "history": {
          "2023": 161783,
          "2024": 170771,
          "2025": 179759
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 225603,
          "GMR": 240543,
          "1G": 204401,
          "3BG": 220664,
          "2BG": 217762
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223130,
          "GMR": 240635,
          "1G": 199505,
          "3BG": 217532,
          "2BG": 215612
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E025",
    "code": "E025",
    "name": "SDM College of Engineering & Tech",
    "location": "Hubballi-Dharwad",
    "established": 1984,
    "type": "Autonomous / Private",
    "nirf": 180,
    "naac": "A",
    "avgPackage": "6.5 LPA",
    "highestPackage": "26.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,94,481 / yr",
    "campusSize": "72 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sdmcet.ac.in",
    "phone": "080-2806400",
    "email": "info@sdmcet.ac.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 12749,
          "2AG": 22948,
          "3AG": 17211,
          "SCG": 57371,
          "STG": 63745,
          "SNQ": 8287,
          "GMK": 14094,
          "GMR": 14921,
          "1G": 18282,
          "3BG": 18584,
          "2BG": 24792
        },
        "round2": {
          "GM": 14661,
          "2AG": 25702,
          "3AG": 19793,
          "SCG": 63108,
          "STG": 70120,
          "GMK": 16246,
          "GMR": 17421,
          "1G": 20192,
          "3BG": 21512,
          "2BG": 27457
        },
        "history": {
          "2023": 11474,
          "2024": 12112,
          "2025": 12749
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 14314,
          "2AG": 25765,
          "3AG": 19324,
          "SCG": 64413,
          "STG": 71570,
          "SNQ": 9304,
          "GMK": 16344,
          "GMR": 17298,
          "1G": 20070,
          "3BG": 20277,
          "2BG": 27871
        },
        "round2": {
          "GM": 16461,
          "2AG": 28857,
          "3AG": 22223,
          "SCG": 70854,
          "STG": 78727,
          "GMK": 18644,
          "GMR": 19711,
          "1G": 23057,
          "3BG": 23409,
          "2BG": 30951
        },
        "history": {
          "2023": 12883,
          "2024": 13598,
          "2025": 14314
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 15779,
          "2AG": 28402,
          "3AG": 21302,
          "SCG": 71006,
          "STG": 78895,
          "SNQ": 10256,
          "GMK": 18283,
          "GMR": 18892,
          "1G": 22385,
          "3BG": 23312,
          "2BG": 31518
        },
        "round2": {
          "GM": 18146,
          "2AG": 31810,
          "3AG": 24497,
          "SCG": 78107,
          "STG": 86785,
          "GMK": 20797,
          "GMR": 21904,
          "1G": 24437,
          "3BG": 27138,
          "2BG": 33957
        },
        "history": {
          "2023": 14201,
          "2024": 14990,
          "2025": 15779
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 22480,
          "2AG": 40464,
          "3AG": 30348,
          "SCG": 101160,
          "STG": 112400,
          "SNQ": 14612,
          "GMK": 25656,
          "GMR": 26053,
          "1G": 32340,
          "3BG": 33527,
          "2BG": 43586
        },
        "round2": {
          "GM": 25852,
          "2AG": 45320,
          "3AG": 34900,
          "SCG": 111276,
          "STG": 123640,
          "GMK": 28763,
          "GMR": 30718,
          "1G": 34680,
          "3BG": 37353,
          "2BG": 48390
        },
        "history": {
          "2023": 20232,
          "2024": 21356,
          "2025": 22480
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 36043,
          "2AG": 64877,
          "3AG": 48658,
          "SCG": 162194,
          "STG": 180215,
          "SNQ": 23428,
          "GMK": 41612,
          "GMR": 41861,
          "1G": 50046,
          "3BG": 52880,
          "2BG": 71473
        },
        "round2": {
          "GM": 41449,
          "2AG": 72662,
          "3AG": 55957,
          "SCG": 178413,
          "STG": 198237,
          "GMK": 46716,
          "GMR": 49465,
          "1G": 58072,
          "3BG": 62190,
          "2BG": 78972
        },
        "history": {
          "2023": 32439,
          "2024": 34241,
          "2025": 36043
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 62654,
          "2AG": 112777,
          "3AG": 84583,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 40725,
          "GMK": 69946,
          "GMR": 74662,
          "1G": 88977,
          "3BG": 91411,
          "2BG": 124143
        },
        "round2": {
          "GM": 72052,
          "2AG": 126310,
          "3AG": 97270,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 80916,
          "GMR": 83319,
          "1G": 97542,
          "3BG": 102944,
          "2BG": 135180
        },
        "history": {
          "2023": 56389,
          "2024": 59521,
          "2025": 62654
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 76076,
          "2AG": 136937,
          "3AG": 102703,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49449,
          "GMK": 84070,
          "GMR": 89793,
          "1G": 106526,
          "3BG": 110800,
          "2BG": 151437
        },
        "round2": {
          "GM": 87487,
          "2AG": 153369,
          "3AG": 118108,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 100083,
          "GMR": 106154,
          "1G": 117323,
          "3BG": 127261,
          "2BG": 161174
        },
        "history": {
          "2023": 68468,
          "2024": 72272,
          "2025": 76076
        }
      }
    ]
  },
  {
    "id": "E027",
    "code": "E027",
    "name": "KLS Gogte Institute of Technology",
    "location": "Belagavi",
    "established": 1979,
    "type": "Autonomous / Private",
    "nirf": 162,
    "naac": "A+",
    "avgPackage": "6.6 LPA",
    "highestPackage": "32.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹6,19,137 / yr",
    "campusSize": "23 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://git.edu",
    "phone": "080-2913164",
    "email": "info@git.edu",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 11720,
          "2AG": 21096,
          "3AG": 15822,
          "SCG": 52740,
          "STG": 58600,
          "SNQ": 7618,
          "GMK": 13516,
          "GMR": 13907,
          "1G": 16308,
          "3BG": 16737,
          "2BG": 22771
        },
        "round2": {
          "GM": 13478,
          "2AG": 23628,
          "3AG": 18195,
          "SCG": 58014,
          "STG": 64460,
          "GMK": 15569,
          "GMR": 15706,
          "1G": 18306,
          "3BG": 20096,
          "2BG": 25781
        },
        "history": {
          "2023": 10548,
          "2024": 11134,
          "2025": 11720
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 13766,
          "2AG": 24779,
          "3AG": 18584,
          "SCG": 61947,
          "STG": 68830,
          "SNQ": 8948,
          "GMK": 15373,
          "GMR": 16305,
          "1G": 19293,
          "3BG": 19840,
          "2BG": 26433
        },
        "round2": {
          "GM": 15831,
          "2AG": 27752,
          "3AG": 21372,
          "SCG": 68142,
          "STG": 75713,
          "GMK": 18090,
          "GMR": 18905,
          "1G": 21380,
          "3BG": 23520,
          "2BG": 30745
        },
        "history": {
          "2023": 12389,
          "2024": 13078,
          "2025": 13766
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 14958,
          "2AG": 26924,
          "3AG": 20193,
          "SCG": 67311,
          "STG": 74790,
          "SNQ": 9723,
          "GMK": 17078,
          "GMR": 17604,
          "1G": 21094,
          "3BG": 21523,
          "2BG": 29574
        },
        "round2": {
          "GM": 17202,
          "2AG": 30155,
          "3AG": 23222,
          "SCG": 74042,
          "STG": 82269,
          "GMK": 19242,
          "GMR": 19912,
          "1G": 23577,
          "3BG": 24992,
          "2BG": 32251
        },
        "history": {
          "2023": 13462,
          "2024": 14210,
          "2025": 14958
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 21168,
          "2AG": 38102,
          "3AG": 28577,
          "SCG": 95256,
          "STG": 105840,
          "SNQ": 13759,
          "GMK": 24227,
          "GMR": 24307,
          "1G": 30265,
          "3BG": 30691,
          "2BG": 42301
        },
        "round2": {
          "GM": 24343,
          "2AG": 42674,
          "3AG": 32864,
          "SCG": 104782,
          "STG": 116424,
          "GMK": 27538,
          "GMR": 29219,
          "1G": 33813,
          "3BG": 34758,
          "2BG": 46667
        },
        "history": {
          "2023": 19051,
          "2024": 20110,
          "2025": 21168
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 34279,
          "2AG": 61702,
          "3AG": 46277,
          "SCG": 154256,
          "STG": 171395,
          "SNQ": 22281,
          "GMK": 38978,
          "GMR": 40055,
          "1G": 49107,
          "3BG": 49089,
          "2BG": 67052
        },
        "round2": {
          "GM": 39421,
          "2AG": 69106,
          "3AG": 53219,
          "SCG": 169682,
          "STG": 188535,
          "GMK": 43671,
          "GMR": 47013,
          "1G": 54232,
          "3BG": 56113,
          "2BG": 76229
        },
        "history": {
          "2023": 30851,
          "2024": 32565,
          "2025": 34279
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 56277,
          "2AG": 101299,
          "3AG": 75974,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36580,
          "GMK": 62076,
          "GMR": 65853,
          "1G": 78308,
          "3BG": 81833,
          "2BG": 110013
        },
        "round2": {
          "GM": 64719,
          "2AG": 113455,
          "3AG": 87370,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 75320,
          "GMR": 75872,
          "1G": 90156,
          "3BG": 93404,
          "2BG": 122182
        },
        "history": {
          "2023": 50649,
          "2024": 53463,
          "2025": 56277
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 70466,
          "2AG": 126839,
          "3AG": 95129,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 45803,
          "GMK": 78066,
          "GMR": 83554,
          "1G": 99702,
          "3BG": 99821,
          "2BG": 132989
        },
        "round2": {
          "GM": 81036,
          "2AG": 142060,
          "3AG": 109398,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 90160,
          "GMR": 97538,
          "1G": 111066,
          "3BG": 115375,
          "2BG": 152215
        },
        "history": {
          "2023": 63419,
          "2024": 66943,
          "2025": 70466
        }
      }
    ]
  },
  {
    "id": "E028",
    "code": "E028",
    "name": "KLE Society's M.S. Sheshgiri College",
    "location": "Belagavi",
    "established": 1979,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.2 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,42,868 / yr",
    "campusSize": "17 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://klescet.ac.in",
    "phone": "080-1118859",
    "email": "info@klescet.ac.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 25241,
          "2AG": 45434,
          "3AG": 34075,
          "SCG": 113585,
          "STG": 126205,
          "SNQ": 16407,
          "GMK": 27707,
          "GMR": 29861,
          "1G": 34902,
          "3BG": 37411,
          "2BG": 47844
        },
        "round2": {
          "GM": 29027,
          "2AG": 50886,
          "3AG": 39186,
          "SCG": 124944,
          "STG": 138826,
          "GMK": 32013,
          "GMR": 33315,
          "1G": 39367,
          "3BG": 42650,
          "2BG": 53519
        },
        "history": {
          "2023": 22717,
          "2024": 23979,
          "2025": 25241
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 31310,
          "2AG": 56358,
          "3AG": 42269,
          "SCG": 140895,
          "STG": 156550,
          "SNQ": 20352,
          "GMK": 35414,
          "GMR": 35864,
          "1G": 42879,
          "3BG": 45401,
          "2BG": 60270
        },
        "round2": {
          "GM": 36007,
          "2AG": 63121,
          "3AG": 48609,
          "SCG": 154985,
          "STG": 172205,
          "GMK": 41751,
          "GMR": 42574,
          "1G": 49853,
          "3BG": 53752,
          "2BG": 68115
        },
        "history": {
          "2023": 28179,
          "2024": 29745,
          "2025": 31310
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 31129,
          "2AG": 56032,
          "3AG": 42024,
          "SCG": 140081,
          "STG": 155645,
          "SNQ": 20234,
          "GMK": 35329,
          "GMR": 36262,
          "1G": 42933,
          "3BG": 46139,
          "2BG": 59473
        },
        "round2": {
          "GM": 35798,
          "2AG": 62756,
          "3AG": 48328,
          "SCG": 154089,
          "STG": 171210,
          "GMK": 39524,
          "GMR": 41935,
          "1G": 50215,
          "3BG": 50776,
          "2BG": 68563
        },
        "history": {
          "2023": 28016,
          "2024": 29573,
          "2025": 31129
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 48370,
          "2AG": 87066,
          "3AG": 65300,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31441,
          "GMK": 54084,
          "GMR": 58788,
          "1G": 68842,
          "3BG": 71388,
          "2BG": 93263
        },
        "round2": {
          "GM": 55625,
          "2AG": 97514,
          "3AG": 75095,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 64440,
          "GMR": 65423,
          "1G": 77030,
          "3BG": 81801,
          "2BG": 105444
        },
        "history": {
          "2023": 43533,
          "2024": 45952,
          "2025": 48370
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 78179,
          "2AG": 140722,
          "3AG": 105542,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 50816,
          "GMK": 86584,
          "GMR": 94027,
          "1G": 112157,
          "3BG": 116995,
          "2BG": 153606
        },
        "round2": {
          "GM": 89906,
          "2AG": 157609,
          "3AG": 121373,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 101339,
          "GMR": 108031,
          "1G": 121694,
          "3BG": 134437,
          "2BG": 167833
        },
        "history": {
          "2023": 70361,
          "2024": 74270,
          "2025": 78179
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 135037,
          "2AG": 200000,
          "3AG": 182300,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 87774,
          "GMK": 150408,
          "GMR": 155848,
          "1G": 170385,
          "3BG": 192864,
          "2BG": 209744
        },
        "round2": {
          "GM": 155293,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 179951,
          "GMR": 182338,
          "1G": 175085,
          "3BG": 220729,
          "2BG": 212018
        },
        "history": {
          "2023": 121533,
          "2024": 128285,
          "2025": 135037
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 154736,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 100578,
          "GMK": 174425,
          "GMR": 180292,
          "1G": 176167,
          "3BG": 217918,
          "2BG": 215465
        },
        "round2": {
          "GM": 177946,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 201479,
          "GMR": 209431,
          "1G": 193839,
          "3BG": 216378,
          "2BG": 216392
        },
        "history": {
          "2023": 139262,
          "2024": 146999,
          "2025": 154736
        }
      }
    ]
  },
  {
    "id": "E029",
    "code": "E029",
    "name": "Angadi Institute of Tech & Mgmt",
    "location": "Belagavi",
    "established": 2009,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.2 LPA",
    "highestPackage": "13.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,78,736 / yr",
    "campusSize": "30 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://aitmbg.ac.in",
    "phone": "080-4852266",
    "email": "info@aitmbg.ac.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 45894,
          "2AG": 82609,
          "3AG": 61957,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29831,
          "GMK": 51507,
          "GMR": 53816,
          "1G": 65718,
          "3BG": 67799,
          "2BG": 89556
        },
        "round2": {
          "GM": 52778,
          "2AG": 92522,
          "3AG": 71251,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 59030,
          "GMR": 62693,
          "1G": 72991,
          "3BG": 75381,
          "2BG": 97427
        },
        "history": {
          "2023": 41305,
          "2024": 43599,
          "2025": 45894
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 54136,
          "2AG": 97445,
          "3AG": 73084,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35188,
          "GMK": 61005,
          "GMR": 65395,
          "1G": 74840,
          "3BG": 81244,
          "2BG": 105907
        },
        "round2": {
          "GM": 62256,
          "2AG": 109138,
          "3AG": 84047,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 69464,
          "GMR": 71750,
          "1G": 85173,
          "3BG": 91295,
          "2BG": 115003
        },
        "history": {
          "2023": 48722,
          "2024": 51429,
          "2025": 54136
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 55562,
          "2AG": 100012,
          "3AG": 75009,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36115,
          "GMK": 62276,
          "GMR": 67259,
          "1G": 76919,
          "3BG": 79016,
          "2BG": 106466
        },
        "round2": {
          "GM": 63896,
          "2AG": 112013,
          "3AG": 86260,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 70625,
          "GMR": 73353,
          "1G": 87881,
          "3BG": 90923,
          "2BG": 117783
        },
        "history": {
          "2023": 50006,
          "2024": 52784,
          "2025": 55562
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 82874,
          "2AG": 149173,
          "3AG": 111880,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 53868,
          "GMK": 94111,
          "GMR": 98501,
          "1G": 116366,
          "3BG": 122485,
          "2BG": 158553
        },
        "round2": {
          "GM": 95305,
          "2AG": 167074,
          "3AG": 128662,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 107901,
          "GMR": 111053,
          "1G": 128425,
          "3BG": 137628,
          "2BG": 181701
        },
        "history": {
          "2023": 74587,
          "2024": 78730,
          "2025": 82874
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 137561,
          "2AG": 200000,
          "3AG": 185707,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 89415,
          "GMK": 159266,
          "GMR": 166611,
          "1G": 164866,
          "3BG": 196283,
          "2BG": 216649
        },
        "round2": {
          "GM": 158195,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 183267,
          "GMR": 188389,
          "1G": 179356,
          "3BG": 214950,
          "2BG": 214557
        },
        "history": {
          "2023": 123805,
          "2024": 130683,
          "2025": 137561
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 227796,
          "GMR": 237164,
          "1G": 197400,
          "3BG": 220544,
          "2BG": 220587
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 224201,
          "GMR": 239015,
          "1G": 202916,
          "3BG": 215505,
          "2BG": 219471
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 231932,
          "GMR": 242646,
          "1G": 199936,
          "3BG": 217589,
          "2BG": 213914
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 222526,
          "GMR": 237511,
          "1G": 198642,
          "3BG": 221509,
          "2BG": 216499
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E088",
    "code": "E088",
    "name": "Maratha Mandal Engineering College",
    "location": "Belagavi",
    "established": 1997,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "3.8 LPA",
    "highestPackage": "10.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,63,299 / yr",
    "campusSize": "12 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://mmec.edu.in",
    "phone": "080-4218289",
    "email": "info@mmec.edu.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 53979,
          "2AG": 97162,
          "3AG": 72872,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35086,
          "GMK": 62153,
          "GMR": 62262,
          "1G": 75661,
          "3BG": 78838,
          "2BG": 107701
        },
        "round2": {
          "GM": 62076,
          "2AG": 108821,
          "3AG": 83803,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 70600,
          "GMR": 71104,
          "1G": 85278,
          "3BG": 92999,
          "2BG": 117360
        },
        "history": {
          "2023": 48581,
          "2024": 51280,
          "2025": 53979
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 65289,
          "2AG": 117520,
          "3AG": 88140,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 42438,
          "GMK": 71874,
          "GMR": 76426,
          "1G": 93259,
          "3BG": 95228,
          "2BG": 126139
        },
        "round2": {
          "GM": 75082,
          "2AG": 131622,
          "3AG": 101361,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 85904,
          "GMR": 90308,
          "1G": 103494,
          "3BG": 108686,
          "2BG": 146374
        },
        "history": {
          "2023": 58760,
          "2024": 62025,
          "2025": 65289
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 66802,
          "2AG": 120244,
          "3AG": 90183,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 43421,
          "GMK": 74863,
          "GMR": 80960,
          "1G": 95425,
          "3BG": 98022,
          "2BG": 132393
        },
        "round2": {
          "GM": 76822,
          "2AG": 134673,
          "3AG": 103710,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 84747,
          "GMR": 91672,
          "1G": 103884,
          "3BG": 115183,
          "2BG": 141835
        },
        "history": {
          "2023": 60122,
          "2024": 63462,
          "2025": 66802
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 95794,
          "2AG": 172429,
          "3AG": 129322,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 62266,
          "GMK": 105095,
          "GMR": 115928,
          "1G": 130233,
          "3BG": 141166,
          "2BG": 186962
        },
        "round2": {
          "GM": 110163,
          "2AG": 193120,
          "3AG": 148720,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 122494,
          "GMR": 130892,
          "1G": 154037,
          "3BG": 164392,
          "2BG": 206562
        },
        "history": {
          "2023": 86215,
          "2024": 91004,
          "2025": 95794
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 162880,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 105872,
          "GMK": 180749,
          "GMR": 194228,
          "1G": 178891,
          "3BG": 217201,
          "2BG": 220417
        },
        "round2": {
          "GM": 187312,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 207903,
          "GMR": 225140,
          "1G": 192102,
          "3BG": 219385,
          "2BG": 209683
        },
        "history": {
          "2023": 146592,
          "2024": 154736,
          "2025": 162880
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 231721,
          "GMR": 239006,
          "1G": 204420,
          "3BG": 220222,
          "2BG": 218089
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 227638,
          "GMR": 238101,
          "1G": 195174,
          "3BG": 211461,
          "2BG": 214648
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 230498,
          "GMR": 242257,
          "1G": 196644,
          "3BG": 213410,
          "2BG": 218980
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 230977,
          "GMR": 241968,
          "1G": 199787,
          "3BG": 217135,
          "2BG": 217186
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E089",
    "code": "E089",
    "name": "S.G. Balekundri Institute of Tech",
    "location": "Belagavi",
    "established": 2008,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.6 LPA",
    "highestPackage": "14.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,31,907 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://sgbit.edu.in",
    "phone": "080-9019080",
    "email": "info@sgbit.edu.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 31900,
          "2AG": 57420,
          "3AG": 43065,
          "SCG": 143550,
          "STG": 159500,
          "SNQ": 20735,
          "GMK": 35312,
          "GMR": 36569,
          "1G": 43989,
          "3BG": 46883,
          "2BG": 61654
        },
        "round2": {
          "GM": 36685,
          "2AG": 64310,
          "3AG": 49525,
          "SCG": 157905,
          "STG": 175450,
          "GMK": 40701,
          "GMR": 42461,
          "1G": 49773,
          "3BG": 54478,
          "2BG": 70079
        },
        "history": {
          "2023": 28710,
          "2024": 30305,
          "2025": 31900
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 41274,
          "2AG": 74293,
          "3AG": 55720,
          "SCG": 185733,
          "STG": 200000,
          "SNQ": 26828,
          "GMK": 46438,
          "GMR": 47981,
          "1G": 56379,
          "3BG": 60031,
          "2BG": 82387
        },
        "round2": {
          "GM": 47465,
          "2AG": 83208,
          "3AG": 64078,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 54707,
          "GMR": 55510,
          "1G": 63869,
          "3BG": 69795,
          "2BG": 90437
        },
        "history": {
          "2023": 37147,
          "2024": 39210,
          "2025": 41274
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 40300,
          "2AG": 72540,
          "3AG": 54405,
          "SCG": 181350,
          "STG": 200000,
          "SNQ": 26195,
          "GMK": 46209,
          "GMR": 48120,
          "1G": 57178,
          "3BG": 59264,
          "2BG": 79151
        },
        "round2": {
          "GM": 46345,
          "2AG": 81245,
          "3AG": 62566,
          "SCG": 199485,
          "STG": 200000,
          "GMK": 52648,
          "GMR": 55737,
          "1G": 63728,
          "3BG": 66812,
          "2BG": 86233
        },
        "history": {
          "2023": 36270,
          "2024": 38285,
          "2025": 40300
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 60304,
          "2AG": 108547,
          "3AG": 81410,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 39198,
          "GMK": 70111,
          "GMR": 72365,
          "1G": 83255,
          "3BG": 90106,
          "2BG": 118293
        },
        "round2": {
          "GM": 69350,
          "2AG": 121573,
          "3AG": 93622,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 76054,
          "GMR": 82668,
          "1G": 94805,
          "3BG": 98456,
          "2BG": 129469
        },
        "history": {
          "2023": 54274,
          "2024": 57289,
          "2025": 60304
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 99116,
          "2AG": 178409,
          "3AG": 133807,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 64425,
          "GMK": 110016,
          "GMR": 113469,
          "1G": 137132,
          "3BG": 142784,
          "2BG": 193103
        },
        "round2": {
          "GM": 113983,
          "2AG": 199818,
          "3AG": 153878,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 126932,
          "GMR": 138009,
          "1G": 158210,
          "3BG": 166280,
          "2BG": 210669
        },
        "history": {
          "2023": 89204,
          "2024": 94160,
          "2025": 99116
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 157802,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 102571,
          "GMK": 178833,
          "GMR": 185184,
          "1G": 181143,
          "3BG": 217248,
          "2BG": 222184
        },
        "round2": {
          "GM": 181472,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 210086,
          "GMR": 207933,
          "1G": 190013,
          "3BG": 220673,
          "2BG": 213447
        },
        "history": {
          "2023": 142022,
          "2024": 149912,
          "2025": 157802
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 226910,
          "GMR": 231305,
          "1G": 203580,
          "3BG": 210136,
          "2BG": 217368
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 222454,
          "GMR": 232233,
          "1G": 195006,
          "3BG": 217808,
          "2BG": 216835
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E090",
    "code": "E090",
    "name": "Hirasugar Institute of Technology",
    "location": "Belagavi",
    "established": 1996,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "4.3 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,13,459 / yr",
    "campusSize": "48 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://hsit.ac.in",
    "phone": "080-8115873",
    "email": "info@hsit.ac.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 42646,
          "2AG": 76763,
          "3AG": 57572,
          "SCG": 191907,
          "STG": 200000,
          "SNQ": 27720,
          "GMK": 47972,
          "GMR": 49505,
          "1G": 58506,
          "3BG": 63046,
          "2BG": 83836
        },
        "round2": {
          "GM": 49043,
          "2AG": 85975,
          "3AG": 66208,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 54956,
          "GMR": 57448,
          "1G": 67805,
          "3BG": 71502,
          "2BG": 92286
        },
        "history": {
          "2023": 38381,
          "2024": 40514,
          "2025": 42646
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 49548,
          "2AG": 89186,
          "3AG": 66890,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 32206,
          "GMK": 55586,
          "GMR": 58168,
          "1G": 69524,
          "3BG": 71865,
          "2BG": 95917
        },
        "round2": {
          "GM": 56980,
          "2AG": 99888,
          "3AG": 76924,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 65103,
          "GMR": 67480,
          "1G": 80210,
          "3BG": 84718,
          "2BG": 108914
        },
        "history": {
          "2023": 44593,
          "2024": 47071,
          "2025": 49548
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 54354,
          "2AG": 97837,
          "3AG": 73378,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35330,
          "GMK": 62603,
          "GMR": 65696,
          "1G": 76554,
          "3BG": 77770,
          "2BG": 103110
        },
        "round2": {
          "GM": 62507,
          "2AG": 109577,
          "3AG": 84385,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 72348,
          "GMR": 74799,
          "1G": 85081,
          "3BG": 91459,
          "2BG": 120891
        },
        "history": {
          "2023": 48919,
          "2024": 51636,
          "2025": 54354
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 72961,
          "2AG": 131330,
          "3AG": 98497,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 47425,
          "GMK": 81598,
          "GMR": 87598,
          "1G": 100109,
          "3BG": 107229,
          "2BG": 143492
        },
        "round2": {
          "GM": 83905,
          "2AG": 147090,
          "3AG": 113272,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 92178,
          "GMR": 99031,
          "1G": 118524,
          "3BG": 125582,
          "2BG": 160761
        },
        "history": {
          "2023": 65665,
          "2024": 69313,
          "2025": 72961
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 129770,
          "2AG": 200000,
          "3AG": 175190,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 84351,
          "GMK": 145351,
          "GMR": 154091,
          "1G": 162395,
          "3BG": 184776,
          "2BG": 220548
        },
        "round2": {
          "GM": 149236,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 165187,
          "GMR": 175104,
          "1G": 175277,
          "3BG": 218376,
          "2BG": 218453
        },
        "history": {
          "2023": 116793,
          "2024": 123282,
          "2025": 129770
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 228254,
          "GMR": 235560,
          "1G": 199019,
          "3BG": 210762,
          "2BG": 212342
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225050,
          "GMR": 241164,
          "1G": 199330,
          "3BG": 215071,
          "2BG": 214984
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 230009,
          "GMR": 241364,
          "1G": 198815,
          "3BG": 221152,
          "2BG": 222380
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 229027,
          "GMR": 233856,
          "1G": 204529,
          "3BG": 221382,
          "2BG": 209594
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E116",
    "code": "E116",
    "name": "KLE Institute of Technology",
    "location": "Hubballi-Dharwad",
    "established": 2008,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.5 LPA",
    "highestPackage": "20.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,16,863 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://kleit.ac.in",
    "phone": "080-1310720",
    "email": "info@kleit.ac.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 18160,
          "2AG": 32688,
          "3AG": 24516,
          "SCG": 81720,
          "STG": 90800,
          "SNQ": 11804,
          "GMK": 20404,
          "GMR": 21631,
          "1G": 25215,
          "3BG": 27217,
          "2BG": 35833
        },
        "round2": {
          "GM": 20884,
          "2AG": 36611,
          "3AG": 28193,
          "SCG": 89892,
          "STG": 99880,
          "GMK": 23578,
          "GMR": 24054,
          "1G": 29375,
          "3BG": 30204,
          "2BG": 39103
        },
        "history": {
          "2023": 16344,
          "2024": 17252,
          "2025": 18160
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 23173,
          "2AG": 41711,
          "3AG": 31284,
          "SCG": 104279,
          "STG": 115865,
          "SNQ": 15062,
          "GMK": 25585,
          "GMR": 27462,
          "1G": 31665,
          "3BG": 33814,
          "2BG": 45592
        },
        "round2": {
          "GM": 26649,
          "2AG": 46716,
          "3AG": 35977,
          "SCG": 114707,
          "STG": 127452,
          "GMK": 30902,
          "GMR": 31604,
          "1G": 37588,
          "3BG": 39761,
          "2BG": 51216
        },
        "history": {
          "2023": 20856,
          "2024": 22014,
          "2025": 23173
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 23829,
          "2AG": 42892,
          "3AG": 32169,
          "SCG": 107231,
          "STG": 119145,
          "SNQ": 15489,
          "GMK": 27023,
          "GMR": 28671,
          "1G": 33943,
          "3BG": 35213,
          "2BG": 46539
        },
        "round2": {
          "GM": 27403,
          "2AG": 48039,
          "3AG": 36994,
          "SCG": 117954,
          "STG": 131060,
          "GMK": 30054,
          "GMR": 31604,
          "1G": 37005,
          "3BG": 40492,
          "2BG": 50835
        },
        "history": {
          "2023": 21446,
          "2024": 22638,
          "2025": 23829
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 32926,
          "2AG": 59267,
          "3AG": 44450,
          "SCG": 148167,
          "STG": 164630,
          "SNQ": 21402,
          "GMK": 36231,
          "GMR": 38303,
          "1G": 46480,
          "3BG": 46750,
          "2BG": 62337
        },
        "round2": {
          "GM": 37865,
          "2AG": 66379,
          "3AG": 51117,
          "SCG": 162984,
          "STG": 181093,
          "GMK": 42908,
          "GMR": 45390,
          "1G": 51723,
          "3BG": 54316,
          "2BG": 72299
        },
        "history": {
          "2023": 29633,
          "2024": 31280,
          "2025": 32926
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 54634,
          "2AG": 98341,
          "3AG": 73756,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35512,
          "GMK": 60075,
          "GMR": 64577,
          "1G": 75867,
          "3BG": 79313,
          "2BG": 105956
        },
        "round2": {
          "GM": 62829,
          "2AG": 110142,
          "3AG": 84819,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 71023,
          "GMR": 73012,
          "1G": 85043,
          "3BG": 89455,
          "2BG": 122190
        },
        "history": {
          "2023": 49171,
          "2024": 51902,
          "2025": 54634
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 94383,
          "2AG": 169889,
          "3AG": 127417,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 61349,
          "GMK": 104725,
          "GMR": 113045,
          "1G": 128995,
          "3BG": 135886,
          "2BG": 179795
        },
        "round2": {
          "GM": 108540,
          "2AG": 190276,
          "3AG": 146530,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 121261,
          "GMR": 126235,
          "1G": 151837,
          "3BG": 162620,
          "2BG": 201894
        },
        "history": {
          "2023": 84945,
          "2024": 89664,
          "2025": 94383
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 111845,
          "2AG": 200000,
          "3AG": 150991,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 72699,
          "GMK": 123340,
          "GMR": 134513,
          "1G": 154151,
          "3BG": 164246,
          "2BG": 212983
        },
        "round2": {
          "GM": 128622,
          "2AG": 200000,
          "3AG": 173640,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 144494,
          "GMR": 155658,
          "1G": 167888,
          "3BG": 184029,
          "2BG": 215466
        },
        "history": {
          "2023": 100661,
          "2024": 106253,
          "2025": 111845
        }
      }
    ]
  },
  {
    "id": "E117",
    "code": "E117",
    "name": "Jain College of Engineering",
    "location": "Belagavi",
    "established": 2010,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "5 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,63,413 / yr",
    "campusSize": "14 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://jce.bgm.edu.in",
    "phone": "080-2750505",
    "email": "info@jce.bgm.edu.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 27711,
          "2AG": 49880,
          "3AG": 37410,
          "SCG": 124700,
          "STG": 138555,
          "SNQ": 18012,
          "GMK": 31977,
          "GMR": 33033,
          "1G": 39397,
          "3BG": 39293,
          "2BG": 54303
        },
        "round2": {
          "GM": 31868,
          "2AG": 55866,
          "3AG": 43022,
          "SCG": 137170,
          "STG": 152411,
          "GMK": 36724,
          "GMR": 38716,
          "1G": 44641,
          "3BG": 45797,
          "2BG": 61418
        },
        "history": {
          "2023": 24940,
          "2024": 26325,
          "2025": 27711
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 32331,
          "2AG": 58196,
          "3AG": 43647,
          "SCG": 145490,
          "STG": 161655,
          "SNQ": 21015,
          "GMK": 36660,
          "GMR": 37712,
          "1G": 44763,
          "3BG": 46631,
          "2BG": 61484
        },
        "round2": {
          "GM": 37181,
          "2AG": 65180,
          "3AG": 50194,
          "SCG": 160039,
          "STG": 177821,
          "GMK": 41515,
          "GMR": 42706,
          "1G": 51737,
          "3BG": 54252,
          "2BG": 69322
        },
        "history": {
          "2023": 29098,
          "2024": 30714,
          "2025": 32331
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 35414,
          "2AG": 63745,
          "3AG": 47809,
          "SCG": 159363,
          "STG": 177070,
          "SNQ": 23019,
          "GMK": 40910,
          "GMR": 41805,
          "1G": 49070,
          "3BG": 50424,
          "2BG": 70679
        },
        "round2": {
          "GM": 40726,
          "2AG": 71394,
          "3AG": 54980,
          "SCG": 175299,
          "STG": 194777,
          "GMK": 46705,
          "GMR": 47697,
          "1G": 56180,
          "3BG": 58645,
          "2BG": 75634
        },
        "history": {
          "2023": 31873,
          "2024": 33643,
          "2025": 35414
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 50208,
          "2AG": 90374,
          "3AG": 67781,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 32635,
          "GMK": 55722,
          "GMR": 58193,
          "1G": 71169,
          "3BG": 74410,
          "2BG": 98437
        },
        "round2": {
          "GM": 57739,
          "2AG": 101219,
          "3AG": 77948,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 65570,
          "GMR": 69340,
          "1G": 79132,
          "3BG": 84397,
          "2BG": 110439
        },
        "history": {
          "2023": 45187,
          "2024": 47698,
          "2025": 50208
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 82534,
          "2AG": 148561,
          "3AG": 111421,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 53647,
          "GMK": 94825,
          "GMR": 97645,
          "1G": 114895,
          "3BG": 120259,
          "2BG": 158079
        },
        "round2": {
          "GM": 94914,
          "2AG": 166388,
          "3AG": 128134,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 106641,
          "GMR": 109199,
          "1G": 133311,
          "3BG": 142113,
          "2BG": 181432
        },
        "history": {
          "2023": 74281,
          "2024": 78407,
          "2025": 82534
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 138637,
          "2AG": 200000,
          "3AG": 187160,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 90114,
          "GMK": 152948,
          "GMR": 166074,
          "1G": 166285,
          "3BG": 206944,
          "2BG": 217801
        },
        "round2": {
          "GM": 159433,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 177216,
          "GMR": 184013,
          "1G": 179675,
          "3BG": 219782,
          "2BG": 210872
        },
        "history": {
          "2023": 124773,
          "2024": 131705,
          "2025": 138637
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 166930,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 108505,
          "GMK": 188001,
          "GMR": 191100,
          "1G": 180013,
          "3BG": 215186,
          "2BG": 212652
        },
        "round2": {
          "GM": 191969,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 211496,
          "GMR": 221961,
          "1G": 195149,
          "3BG": 219108,
          "2BG": 213581
        },
        "history": {
          "2023": 150237,
          "2024": 158584,
          "2025": 166930
        }
      }
    ]
  },
  {
    "id": "E018",
    "code": "E018",
    "name": "H.M.S. Institute of Technology",
    "location": "Tumakuru",
    "established": 1997,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4.1 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,74,480 / yr",
    "campusSize": "30 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://hmsit.ac.in",
    "phone": "080-5020295",
    "email": "info@hmsit.ac.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 47015,
          "2AG": 84627,
          "3AG": 63470,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30560,
          "GMK": 52757,
          "GMR": 55714,
          "1G": 67324,
          "3BG": 68878,
          "2BG": 93977
        },
        "round2": {
          "GM": 54067,
          "2AG": 94782,
          "3AG": 72991,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62679,
          "GMR": 62282,
          "1G": 73602,
          "3BG": 79883,
          "2BG": 105423
        },
        "history": {
          "2023": 42314,
          "2024": 44664,
          "2025": 47015
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 54205,
          "2AG": 97569,
          "3AG": 73177,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35233,
          "GMK": 60820,
          "GMR": 64056,
          "1G": 77425,
          "3BG": 81247,
          "2BG": 107039
        },
        "round2": {
          "GM": 62336,
          "2AG": 109277,
          "3AG": 84154,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 69712,
          "GMR": 74374,
          "1G": 85658,
          "3BG": 89209,
          "2BG": 115596
        },
        "history": {
          "2023": 48785,
          "2024": 51495,
          "2025": 54205
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 60131,
          "2AG": 108236,
          "3AG": 81177,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 39085,
          "GMK": 66613,
          "GMR": 71732,
          "1G": 85872,
          "3BG": 88916,
          "2BG": 119992
        },
        "round2": {
          "GM": 69151,
          "2AG": 121224,
          "3AG": 93354,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 76825,
          "GMR": 81114,
          "1G": 93918,
          "3BG": 99154,
          "2BG": 131425
        },
        "history": {
          "2023": 54118,
          "2024": 57124,
          "2025": 60131
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 86507,
          "2AG": 155713,
          "3AG": 116784,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 56230,
          "GMK": 96739,
          "GMR": 99277,
          "1G": 124711,
          "3BG": 129522,
          "2BG": 169459
        },
        "round2": {
          "GM": 99483,
          "2AG": 174399,
          "3AG": 134302,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 111887,
          "GMR": 118717,
          "1G": 139697,
          "3BG": 141339,
          "2BG": 187448
        },
        "history": {
          "2023": 77856,
          "2024": 82182,
          "2025": 86507
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 140394,
          "2AG": 200000,
          "3AG": 189532,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 91256,
          "GMK": 157923,
          "GMR": 169944,
          "1G": 171556,
          "3BG": 209921,
          "2BG": 212304
        },
        "round2": {
          "GM": 161453,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 185488,
          "GMR": 187264,
          "1G": 177995,
          "3BG": 218438,
          "2BG": 218929
        },
        "history": {
          "2023": 126355,
          "2024": 133374,
          "2025": 140394
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 220611,
          "GMR": 231232,
          "1G": 198772,
          "3BG": 217205,
          "2BG": 217920
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 231902,
          "GMR": 230010,
          "1G": 200569,
          "3BG": 212923,
          "2BG": 218422
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 230105,
          "GMR": 241092,
          "1G": 198231,
          "3BG": 222070,
          "2BG": 211909
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 224887,
          "GMR": 233761,
          "1G": 202809,
          "3BG": 214107,
          "2BG": 215458
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E053",
    "code": "E053",
    "name": "Channabasaveshwara Institute of Tech",
    "location": "Tumakuru",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,12,052 / yr",
    "campusSize": "20 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://cittumkur.org",
    "phone": "080-4408307",
    "email": "info@cittumkur.org",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 25446,
          "2AG": 45803,
          "3AG": 34352,
          "SCG": 114507,
          "STG": 127230,
          "SNQ": 16540,
          "GMK": 29433,
          "GMR": 30870,
          "1G": 35034,
          "3BG": 38064,
          "2BG": 48250
        },
        "round2": {
          "GM": 29263,
          "2AG": 51299,
          "3AG": 39505,
          "SCG": 125958,
          "STG": 139953,
          "GMK": 32878,
          "GMR": 33631,
          "1G": 39714,
          "3BG": 43706,
          "2BG": 56308
        },
        "history": {
          "2023": 22901,
          "2024": 24174,
          "2025": 25446
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 28732,
          "2AG": 51718,
          "3AG": 38788,
          "SCG": 129294,
          "STG": 143660,
          "SNQ": 18676,
          "GMK": 31657,
          "GMR": 34307,
          "1G": 39772,
          "3BG": 41576,
          "2BG": 54891
        },
        "round2": {
          "GM": 33042,
          "2AG": 57924,
          "3AG": 44606,
          "SCG": 142223,
          "STG": 158026,
          "GMK": 37682,
          "GMR": 39880,
          "1G": 44876,
          "3BG": 48757,
          "2BG": 63271
        },
        "history": {
          "2023": 25859,
          "2024": 27295,
          "2025": 28732
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 30410,
          "2AG": 54738,
          "3AG": 41054,
          "SCG": 136845,
          "STG": 152050,
          "SNQ": 19767,
          "GMK": 33453,
          "GMR": 35053,
          "1G": 42762,
          "3BG": 43814,
          "2BG": 59844
        },
        "round2": {
          "GM": 34972,
          "2AG": 61307,
          "3AG": 47212,
          "SCG": 150530,
          "STG": 167255,
          "GMK": 39145,
          "GMR": 42253,
          "1G": 49098,
          "3BG": 51957,
          "2BG": 67201
        },
        "history": {
          "2023": 27369,
          "2024": 28890,
          "2025": 30410
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 44677,
          "2AG": 80419,
          "3AG": 60314,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29040,
          "GMK": 50293,
          "GMR": 51574,
          "1G": 62909,
          "3BG": 64391,
          "2BG": 88259
        },
        "round2": {
          "GM": 51379,
          "2AG": 90069,
          "3AG": 69361,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 56436,
          "GMR": 60988,
          "1G": 71062,
          "3BG": 74330,
          "2BG": 97832
        },
        "history": {
          "2023": 40209,
          "2024": 42443,
          "2025": 44677
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 77550,
          "2AG": 139590,
          "3AG": 104693,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 50408,
          "GMK": 89207,
          "GMR": 90471,
          "1G": 111493,
          "3BG": 111019,
          "2BG": 153255
        },
        "round2": {
          "GM": 89183,
          "2AG": 156341,
          "3AG": 120397,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 99637,
          "GMR": 107183,
          "1G": 123151,
          "3BG": 129004,
          "2BG": 165223
        },
        "history": {
          "2023": 69795,
          "2024": 73673,
          "2025": 77550
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 124314,
          "2AG": 200000,
          "3AG": 167824,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 80804,
          "GMK": 139031,
          "GMR": 147515,
          "1G": 164756,
          "3BG": 176600,
          "2BG": 211467
        },
        "round2": {
          "GM": 142961,
          "2AG": 200000,
          "3AG": 192998,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 157381,
          "GMR": 167676,
          "1G": 169529,
          "3BG": 209828,
          "2BG": 209732
        },
        "history": {
          "2023": 111883,
          "2024": 118098,
          "2025": 124314
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 156102,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 101466,
          "GMK": 171855,
          "GMR": 188443,
          "1G": 179486,
          "3BG": 211381,
          "2BG": 213832
        },
        "round2": {
          "GM": 179517,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 204164,
          "GMR": 207095,
          "1G": 190065,
          "3BG": 210336,
          "2BG": 213684
        },
        "history": {
          "2023": 140492,
          "2024": 148297,
          "2025": 156102
        }
      }
    ]
  },
  {
    "id": "E054",
    "code": "E054",
    "name": "Kalpataru Institute of Technology",
    "location": "Tumakuru",
    "established": 1986,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "4.9 LPA",
    "highestPackage": "15.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,30,989 / yr",
    "campusSize": "18 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://kittiptur.ac.in",
    "phone": "080-2440838",
    "email": "info@kittiptur.ac.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 27196,
          "2AG": 48953,
          "3AG": 36715,
          "SCG": 122382,
          "STG": 135980,
          "SNQ": 17677,
          "GMK": 31413,
          "GMR": 31506,
          "1G": 38624,
          "3BG": 39156,
          "2BG": 52864
        },
        "round2": {
          "GM": 31275,
          "2AG": 54827,
          "3AG": 42222,
          "SCG": 134620,
          "STG": 149578,
          "GMK": 36192,
          "GMR": 37177,
          "1G": 43049,
          "3BG": 44295,
          "2BG": 59359
        },
        "history": {
          "2023": 24476,
          "2024": 25836,
          "2025": 27196
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 34669,
          "2AG": 62404,
          "3AG": 46803,
          "SCG": 156011,
          "STG": 173345,
          "SNQ": 22535,
          "GMK": 39731,
          "GMR": 40684,
          "1G": 48353,
          "3BG": 49178,
          "2BG": 66376
        },
        "round2": {
          "GM": 39869,
          "2AG": 69892,
          "3AG": 53823,
          "SCG": 171612,
          "STG": 190680,
          "GMK": 46095,
          "GMR": 47889,
          "1G": 55262,
          "3BG": 58410,
          "2BG": 75971
        },
        "history": {
          "2023": 31202,
          "2024": 32936,
          "2025": 34669
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 34194,
          "2AG": 61549,
          "3AG": 46162,
          "SCG": 153873,
          "STG": 170970,
          "SNQ": 22226,
          "GMK": 38095,
          "GMR": 40429,
          "1G": 47551,
          "3BG": 50589,
          "2BG": 64747
        },
        "round2": {
          "GM": 39323,
          "2AG": 68935,
          "3AG": 53086,
          "SCG": 169260,
          "STG": 188067,
          "GMK": 43808,
          "GMR": 46207,
          "1G": 52973,
          "3BG": 57633,
          "2BG": 72770
        },
        "history": {
          "2023": 30775,
          "2024": 32484,
          "2025": 34194
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 50858,
          "2AG": 91544,
          "3AG": 68658,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 33058,
          "GMK": 56370,
          "GMR": 58528,
          "1G": 71855,
          "3BG": 71984,
          "2BG": 96456
        },
        "round2": {
          "GM": 58487,
          "2AG": 102529,
          "3AG": 78957,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 64712,
          "GMR": 68618,
          "1G": 78499,
          "3BG": 85267,
          "2BG": 111971
        },
        "history": {
          "2023": 45772,
          "2024": 48315,
          "2025": 50858
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 81569,
          "2AG": 146824,
          "3AG": 110118,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 53020,
          "GMK": 92611,
          "GMR": 93473,
          "1G": 113160,
          "3BG": 119599,
          "2BG": 157610
        },
        "round2": {
          "GM": 93804,
          "2AG": 164443,
          "3AG": 126636,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 106733,
          "GMR": 111410,
          "1G": 130131,
          "3BG": 139309,
          "2BG": 181661
        },
        "history": {
          "2023": 73412,
          "2024": 77491,
          "2025": 81569
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 146216,
          "2AG": 200000,
          "3AG": 197392,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 95040,
          "GMK": 164824,
          "GMR": 171639,
          "1G": 172473,
          "3BG": 215706,
          "2BG": 210327
        },
        "round2": {
          "GM": 168148,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 194294,
          "GMR": 204042,
          "1G": 182337,
          "3BG": 222065,
          "2BG": 219113
        },
        "history": {
          "2023": 131594,
          "2024": 138905,
          "2025": 146216
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 174070,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 113146,
          "GMK": 194852,
          "GMR": 208211,
          "1G": 185729,
          "3BG": 214641,
          "2BG": 211872
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 227470,
          "GMR": 231057,
          "1G": 195086,
          "3BG": 214973,
          "2BG": 218531
        },
        "history": {
          "2023": 156663,
          "2024": 165367,
          "2025": 174070
        }
      }
    ]
  },
  {
    "id": "E055",
    "code": "E055",
    "name": "Sri Siddhartha Institute of Tech",
    "location": "Tumakuru",
    "established": 1979,
    "type": "Private University",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.6 LPA",
    "highestPackage": "22.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,03,355 / yr",
    "campusSize": "65 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Smart Classrooms",
      "Incubation Center",
      "Gymnasium & Cafeteria",
      "Wi-Fi Campus"
    ],
    "website": "https://ssit.edu.in",
    "phone": "080-3271017",
    "email": "info@ssit.edu.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 16373,
          "2AG": 29471,
          "3AG": 22104,
          "SCG": 73679,
          "STG": 81865,
          "SNQ": 10642,
          "GMK": 18260,
          "GMR": 19011,
          "1G": 23434,
          "3BG": 24550,
          "2BG": 30879
        },
        "round2": {
          "GM": 18829,
          "2AG": 33008,
          "3AG": 25420,
          "SCG": 81047,
          "STG": 90052,
          "GMK": 21685,
          "GMR": 22215,
          "1G": 26644,
          "3BG": 27990,
          "2BG": 35896
        },
        "history": {
          "2023": 14736,
          "2024": 15554,
          "2025": 16373
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 19423,
          "2AG": 34961,
          "3AG": 26221,
          "SCG": 87404,
          "STG": 97115,
          "SNQ": 12625,
          "GMK": 22288,
          "GMR": 23087,
          "1G": 27088,
          "3BG": 28188,
          "2BG": 38557
        },
        "round2": {
          "GM": 22336,
          "2AG": 39156,
          "3AG": 30154,
          "SCG": 96144,
          "STG": 106827,
          "GMK": 25128,
          "GMR": 25931,
          "1G": 31595,
          "3BG": 32792,
          "2BG": 41082
        },
        "history": {
          "2023": 17481,
          "2024": 18452,
          "2025": 19423
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 21959,
          "2AG": 39526,
          "3AG": 29645,
          "SCG": 98816,
          "STG": 109795,
          "SNQ": 14273,
          "GMK": 25212,
          "GMR": 26156,
          "1G": 30386,
          "3BG": 31846,
          "2BG": 43302
        },
        "round2": {
          "GM": 25253,
          "2AG": 44269,
          "3AG": 34092,
          "SCG": 108698,
          "STG": 120775,
          "GMK": 27733,
          "GMR": 30177,
          "1G": 34635,
          "3BG": 36803,
          "2BG": 47274
        },
        "history": {
          "2023": 19763,
          "2024": 20861,
          "2025": 21959
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 30600,
          "2AG": 55080,
          "3AG": 41310,
          "SCG": 137700,
          "STG": 153000,
          "SNQ": 19890,
          "GMK": 35315,
          "GMR": 35997,
          "1G": 43644,
          "3BG": 45720,
          "2BG": 57904
        },
        "round2": {
          "GM": 35190,
          "2AG": 61690,
          "3AG": 47506,
          "SCG": 151470,
          "STG": 168300,
          "GMK": 40808,
          "GMR": 41173,
          "1G": 48721,
          "3BG": 51300,
          "2BG": 66971
        },
        "history": {
          "2023": 27540,
          "2024": 29070,
          "2025": 30600
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 52790,
          "2AG": 95022,
          "3AG": 71267,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 34314,
          "GMK": 61035,
          "GMR": 63210,
          "1G": 72273,
          "3BG": 76114,
          "2BG": 104575
        },
        "round2": {
          "GM": 60708,
          "2AG": 106425,
          "3AG": 81957,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 70162,
          "GMR": 70752,
          "1G": 83433,
          "3BG": 90076,
          "2BG": 113988
        },
        "history": {
          "2023": 47511,
          "2024": 50151,
          "2025": 52790
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 86026,
          "2AG": 154847,
          "3AG": 116135,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 55917,
          "GMK": 99500,
          "GMR": 101642,
          "1G": 117206,
          "3BG": 127176,
          "2BG": 170615
        },
        "round2": {
          "GM": 98930,
          "2AG": 173429,
          "3AG": 133555,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 114013,
          "GMR": 114664,
          "1G": 133785,
          "3BG": 141811,
          "2BG": 190999
        },
        "history": {
          "2023": 77423,
          "2024": 81725,
          "2025": 86026
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 101351,
          "2AG": 182432,
          "3AG": 136824,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 65878,
          "GMK": 114613,
          "GMR": 118748,
          "1G": 142036,
          "3BG": 151772,
          "2BG": 199981
        },
        "round2": {
          "GM": 116554,
          "2AG": 200000,
          "3AG": 157348,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 127966,
          "GMR": 136362,
          "1G": 156266,
          "3BG": 165199,
          "2BG": 211394
        },
        "history": {
          "2023": 91216,
          "2024": 96283,
          "2025": 101351
        }
      }
    ]
  },
  {
    "id": "E049",
    "code": "E049",
    "name": "Rajeev Institute of Technology",
    "location": "Hassan",
    "established": 2008,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.3 LPA",
    "highestPackage": "13.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,98,653 / yr",
    "campusSize": "12 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://rit.ac.in",
    "phone": "080-4409508",
    "email": "info@rit.ac.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 38779,
          "2AG": 69802,
          "3AG": 52352,
          "SCG": 174506,
          "STG": 193895,
          "SNQ": 25206,
          "GMK": 42628,
          "GMR": 45511,
          "1G": 55605,
          "3BG": 55707,
          "2BG": 76753
        },
        "round2": {
          "GM": 44596,
          "2AG": 78178,
          "3AG": 60205,
          "SCG": 191957,
          "STG": 200000,
          "GMK": 51859,
          "GMR": 51951,
          "1G": 60995,
          "3BG": 64019,
          "2BG": 85188
        },
        "history": {
          "2023": 34901,
          "2024": 36840,
          "2025": 38779
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 46213,
          "2AG": 83183,
          "3AG": 62388,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30038,
          "GMK": 52923,
          "GMR": 54753,
          "1G": 65850,
          "3BG": 68011,
          "2BG": 89507
        },
        "round2": {
          "GM": 53145,
          "2AG": 93165,
          "3AG": 71746,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 59775,
          "GMR": 61699,
          "1G": 74396,
          "3BG": 78577,
          "2BG": 102052
        },
        "history": {
          "2023": 41592,
          "2024": 43902,
          "2025": 46213
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 48644,
          "2AG": 87559,
          "3AG": 65669,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31619,
          "GMK": 56066,
          "GMR": 56637,
          "1G": 68473,
          "3BG": 71448,
          "2BG": 91800
        },
        "round2": {
          "GM": 55941,
          "2AG": 98066,
          "3AG": 75519,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62471,
          "GMR": 64865,
          "1G": 76164,
          "3BG": 83664,
          "2BG": 107677
        },
        "history": {
          "2023": 43780,
          "2024": 46212,
          "2025": 48644
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 71803,
          "2AG": 129245,
          "3AG": 96934,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 46672,
          "GMK": 81504,
          "GMR": 84045,
          "1G": 99129,
          "3BG": 106861,
          "2BG": 137786
        },
        "round2": {
          "GM": 82573,
          "2AG": 144754,
          "3AG": 111474,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 93888,
          "GMR": 97777,
          "1G": 111393,
          "3BG": 116954,
          "2BG": 160975
        },
        "history": {
          "2023": 64623,
          "2024": 68213,
          "2025": 71803
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 109354,
          "2AG": 196837,
          "3AG": 147628,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 71080,
          "GMK": 123113,
          "GMR": 131330,
          "1G": 152673,
          "3BG": 158354,
          "2BG": 207212
        },
        "round2": {
          "GM": 125757,
          "2AG": 200000,
          "3AG": 169772,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 142974,
          "GMR": 146066,
          "1G": 166673,
          "3BG": 178527,
          "2BG": 221967
        },
        "history": {
          "2023": 98419,
          "2024": 103886,
          "2025": 109354
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 195643,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 127168,
          "GMK": 224096,
          "GMR": 232891,
          "1G": 198561,
          "3BG": 213065,
          "2BG": 218345
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 231220,
          "GMR": 242269,
          "1G": 204185,
          "3BG": 217127,
          "2BG": 216719
        },
        "history": {
          "2023": 176079,
          "2024": 185861,
          "2025": 195643
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 230963,
          "GMR": 231588,
          "1G": 199043,
          "3BG": 215739,
          "2BG": 221223
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 221007,
          "GMR": 231158,
          "1G": 204367,
          "3BG": 214091,
          "2BG": 210851
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E050",
    "code": "E050",
    "name": "Malnad College of Engineering",
    "location": "Hassan",
    "established": 1960,
    "type": "Autonomous / Govt Aided",
    "nirf": 175,
    "naac": "A+",
    "avgPackage": "6.2 LPA",
    "highestPackage": "25.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,91,279 / yr",
    "campusSize": "44 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://mcehassan.ac.in",
    "phone": "080-5627205",
    "email": "info@mcehassan.ac.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 12354,
          "2AG": 22237,
          "3AG": 16678,
          "SCG": 55593,
          "STG": 61770,
          "SNQ": 8030,
          "GMK": 13846,
          "GMR": 14684,
          "1G": 16980,
          "3BG": 18071,
          "2BG": 23949
        },
        "round2": {
          "GM": 14207,
          "2AG": 24905,
          "3AG": 19180,
          "SCG": 61152,
          "STG": 67947,
          "GMK": 15890,
          "GMR": 17262,
          "1G": 19514,
          "3BG": 20814,
          "2BG": 26150
        },
        "history": {
          "2023": 11119,
          "2024": 11736,
          "2025": 12354
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 14369,
          "2AG": 25864,
          "3AG": 19398,
          "SCG": 64661,
          "STG": 71845,
          "SNQ": 9340,
          "GMK": 16506,
          "GMR": 16476,
          "1G": 20587,
          "3BG": 21232,
          "2BG": 27527
        },
        "round2": {
          "GM": 16524,
          "2AG": 28968,
          "3AG": 22308,
          "SCG": 71127,
          "STG": 79030,
          "GMK": 18831,
          "GMR": 19837,
          "1G": 22969,
          "3BG": 24207,
          "2BG": 31452
        },
        "history": {
          "2023": 12932,
          "2024": 13651,
          "2025": 14369
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 15386,
          "2AG": 27695,
          "3AG": 20771,
          "SCG": 69237,
          "STG": 76930,
          "SNQ": 10001,
          "GMK": 16959,
          "GMR": 18485,
          "1G": 21474,
          "3BG": 22423,
          "2BG": 29198
        },
        "round2": {
          "GM": 17694,
          "2AG": 31018,
          "3AG": 23887,
          "SCG": 76161,
          "STG": 84623,
          "GMK": 19443,
          "GMR": 20324,
          "1G": 24664,
          "3BG": 25154,
          "2BG": 33180
        },
        "history": {
          "2023": 13847,
          "2024": 14617,
          "2025": 15386
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 22184,
          "2AG": 39931,
          "3AG": 29948,
          "SCG": 99828,
          "STG": 110920,
          "SNQ": 14420,
          "GMK": 25395,
          "GMR": 26023,
          "1G": 30458,
          "3BG": 32716,
          "2BG": 43470
        },
        "round2": {
          "GM": 25512,
          "2AG": 44723,
          "3AG": 34440,
          "SCG": 109811,
          "STG": 122012,
          "GMK": 28732,
          "GMR": 30794,
          "1G": 34484,
          "3BG": 37491,
          "2BG": 47402
        },
        "history": {
          "2023": 19966,
          "2024": 21075,
          "2025": 22184
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 36116,
          "2AG": 65009,
          "3AG": 48757,
          "SCG": 162522,
          "STG": 180580,
          "SNQ": 23475,
          "GMK": 41265,
          "GMR": 43268,
          "1G": 51186,
          "3BG": 51662,
          "2BG": 70001
        },
        "round2": {
          "GM": 41533,
          "2AG": 72810,
          "3AG": 56071,
          "SCG": 178774,
          "STG": 198638,
          "GMK": 45685,
          "GMR": 48069,
          "1G": 58463,
          "3BG": 62010,
          "2BG": 80377
        },
        "history": {
          "2023": 32504,
          "2024": 34310,
          "2025": 36116
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 58746,
          "2AG": 105743,
          "3AG": 79307,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 38185,
          "GMK": 65538,
          "GMR": 69417,
          "1G": 82691,
          "3BG": 85930,
          "2BG": 116201
        },
        "round2": {
          "GM": 67558,
          "2AG": 118432,
          "3AG": 91203,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 76228,
          "GMR": 81523,
          "1G": 91163,
          "3BG": 98214,
          "2BG": 129372
        },
        "history": {
          "2023": 52871,
          "2024": 55809,
          "2025": 58746
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 70420,
          "2AG": 126756,
          "3AG": 95067,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 45773,
          "GMK": 78216,
          "GMR": 80924,
          "1G": 100148,
          "3BG": 99690,
          "2BG": 133153
        },
        "round2": {
          "GM": 80983,
          "2AG": 141967,
          "3AG": 109327,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 92068,
          "GMR": 97927,
          "1G": 110059,
          "3BG": 118110,
          "2BG": 154700
        },
        "history": {
          "2023": 63378,
          "2024": 66899,
          "2025": 70420
        }
      }
    ]
  },
  {
    "id": "E120",
    "code": "E120",
    "name": "Government Engineering College Hassan",
    "location": "Hassan",
    "established": 2007,
    "type": "State Government",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.8 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://gechassan.ac.in",
    "phone": "080-8582865",
    "email": "info@gechassan.ac.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 22876,
          "2AG": 41177,
          "3AG": 30883,
          "SCG": 102942,
          "STG": 114380,
          "SNQ": 14869,
          "GMK": 26281,
          "GMR": 26345,
          "1G": 31319,
          "3BG": 32971,
          "2BG": 45623
        },
        "round2": {
          "GM": 26307,
          "2AG": 46118,
          "3AG": 35515,
          "SCG": 113236,
          "STG": 125818,
          "GMK": 29040,
          "GMR": 30346,
          "1G": 36646,
          "3BG": 37213,
          "2BG": 48648
        },
        "history": {
          "2023": 20588,
          "2024": 21732,
          "2025": 22876
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 26873,
          "2AG": 48371,
          "3AG": 36279,
          "SCG": 120929,
          "STG": 134365,
          "SNQ": 17467,
          "GMK": 31258,
          "GMR": 31641,
          "1G": 37566,
          "3BG": 38563,
          "2BG": 52471
        },
        "round2": {
          "GM": 30904,
          "2AG": 54176,
          "3AG": 41721,
          "SCG": 133022,
          "STG": 147802,
          "GMK": 34446,
          "GMR": 37521,
          "1G": 42638,
          "3BG": 44290,
          "2BG": 56810
        },
        "history": {
          "2023": 24186,
          "2024": 25529,
          "2025": 26873
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 27789,
          "2AG": 50020,
          "3AG": 37515,
          "SCG": 125051,
          "STG": 138945,
          "SNQ": 18063,
          "GMK": 30537,
          "GMR": 33465,
          "1G": 38350,
          "3BG": 41236,
          "2BG": 53301
        },
        "round2": {
          "GM": 31957,
          "2AG": 56022,
          "3AG": 43142,
          "SCG": 137556,
          "STG": 152840,
          "GMK": 36130,
          "GMR": 38544,
          "1G": 44268,
          "3BG": 45998,
          "2BG": 61532
        },
        "history": {
          "2023": 25010,
          "2024": 26400,
          "2025": 27789
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 41356,
          "2AG": 74441,
          "3AG": 55831,
          "SCG": 186102,
          "STG": 200000,
          "SNQ": 26881,
          "GMK": 46251,
          "GMR": 49809,
          "1G": 57491,
          "3BG": 58697,
          "2BG": 80272
        },
        "round2": {
          "GM": 47559,
          "2AG": 83374,
          "3AG": 64206,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 52252,
          "GMR": 55318,
          "1G": 66576,
          "3BG": 67779,
          "2BG": 87652
        },
        "history": {
          "2023": 37220,
          "2024": 39288,
          "2025": 41356
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 68370,
          "2AG": 123066,
          "3AG": 92300,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 44441,
          "GMK": 78723,
          "GMR": 82868,
          "1G": 93337,
          "3BG": 97945,
          "2BG": 129381
        },
        "round2": {
          "GM": 78626,
          "2AG": 137834,
          "3AG": 106145,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 91161,
          "GMR": 91628,
          "1G": 106804,
          "3BG": 118054,
          "2BG": 147200
        },
        "history": {
          "2023": 61533,
          "2024": 64952,
          "2025": 68370
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 109635,
          "2AG": 197343,
          "3AG": 148007,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 71263,
          "GMK": 125286,
          "GMR": 132792,
          "1G": 155279,
          "3BG": 156208,
          "2BG": 218336
        },
        "round2": {
          "GM": 126080,
          "2AG": 200000,
          "3AG": 170208,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 139197,
          "GMR": 145776,
          "1G": 160841,
          "3BG": 182702,
          "2BG": 221819
        },
        "history": {
          "2023": 98672,
          "2024": 104153,
          "2025": 109635
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 136433,
          "2AG": 200000,
          "3AG": 184185,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 88681,
          "GMK": 157403,
          "GMR": 164321,
          "1G": 171534,
          "3BG": 196347,
          "2BG": 209535
        },
        "round2": {
          "GM": 156898,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 180289,
          "GMR": 183959,
          "1G": 180211,
          "3BG": 220156,
          "2BG": 219277
        },
        "history": {
          "2023": 122790,
          "2024": 129611,
          "2025": 136433
        }
      }
    ]
  },
  {
    "id": "E024",
    "code": "E024",
    "name": "Basaveshwar Engineering College",
    "location": "Bagalkot",
    "established": 1963,
    "type": "Autonomous / Govt Aided",
    "nirf": 182,
    "naac": "A",
    "avgPackage": "5.8 LPA",
    "highestPackage": "22.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,02,686 / yr",
    "campusSize": "100 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://becbgk.edu",
    "phone": "080-9291157",
    "email": "info@becbgk.edu",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 14273,
          "2AG": 25691,
          "3AG": 19269,
          "SCG": 64229,
          "STG": 71365,
          "SNQ": 9277,
          "GMK": 16287,
          "GMR": 17339,
          "1G": 20578,
          "3BG": 20553,
          "2BG": 28384
        },
        "round2": {
          "GM": 16414,
          "2AG": 28774,
          "3AG": 22159,
          "SCG": 70652,
          "STG": 78502,
          "GMK": 18063,
          "GMR": 19264,
          "1G": 22701,
          "3BG": 24019,
          "2BG": 31616
        },
        "history": {
          "2023": 12846,
          "2024": 13559,
          "2025": 14273
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 18741,
          "2AG": 33734,
          "3AG": 25300,
          "SCG": 84335,
          "STG": 93705,
          "SNQ": 12182,
          "GMK": 21388,
          "GMR": 22332,
          "1G": 25507,
          "3BG": 27883,
          "2BG": 36332
        },
        "round2": {
          "GM": 21552,
          "2AG": 37782,
          "3AG": 29095,
          "SCG": 92769,
          "STG": 103076,
          "GMK": 23928,
          "GMR": 25094,
          "1G": 30048,
          "3BG": 30538,
          "2BG": 40922
        },
        "history": {
          "2023": 16867,
          "2024": 17804,
          "2025": 18741
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 18111,
          "2AG": 32600,
          "3AG": 24450,
          "SCG": 81500,
          "STG": 90555,
          "SNQ": 11772,
          "GMK": 20138,
          "GMR": 21443,
          "1G": 24701,
          "3BG": 27028,
          "2BG": 35072
        },
        "round2": {
          "GM": 20828,
          "2AG": 36512,
          "3AG": 28117,
          "SCG": 89650,
          "STG": 99611,
          "GMK": 24214,
          "GMR": 24798,
          "1G": 28551,
          "3BG": 30844,
          "2BG": 39971
        },
        "history": {
          "2023": 16300,
          "2024": 17205,
          "2025": 18111
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 26386,
          "2AG": 47495,
          "3AG": 35621,
          "SCG": 118737,
          "STG": 131930,
          "SNQ": 17151,
          "GMK": 30376,
          "GMR": 31083,
          "1G": 37785,
          "3BG": 38502,
          "2BG": 52310
        },
        "round2": {
          "GM": 30344,
          "2AG": 53194,
          "3AG": 40964,
          "SCG": 130611,
          "STG": 145123,
          "GMK": 35196,
          "GMR": 35916,
          "1G": 41076,
          "3BG": 43342,
          "2BG": 57757
        },
        "history": {
          "2023": 23747,
          "2024": 25067,
          "2025": 26386
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 44769,
          "2AG": 80584,
          "3AG": 60438,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29100,
          "GMK": 51432,
          "GMR": 51513,
          "1G": 61931,
          "3BG": 63352,
          "2BG": 88794
        },
        "round2": {
          "GM": 51484,
          "2AG": 90254,
          "3AG": 69504,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 58481,
          "GMR": 61333,
          "1G": 70102,
          "3BG": 73586,
          "2BG": 100060
        },
        "history": {
          "2023": 40292,
          "2024": 42531,
          "2025": 44769
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 71303,
          "2AG": 128345,
          "3AG": 96259,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 46347,
          "GMK": 82137,
          "GMR": 85091,
          "1G": 102088,
          "3BG": 104031,
          "2BG": 134640
        },
        "round2": {
          "GM": 81998,
          "2AG": 143746,
          "3AG": 110698,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 92717,
          "GMR": 95131,
          "1G": 111079,
          "3BG": 120395,
          "2BG": 154601
        },
        "history": {
          "2023": 64173,
          "2024": 67738,
          "2025": 71303
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 91187,
          "2AG": 164137,
          "3AG": 123102,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 59272,
          "GMK": 100141,
          "GMR": 104958,
          "1G": 123955,
          "3BG": 134911,
          "2BG": 181343
        },
        "round2": {
          "GM": 104865,
          "2AG": 183833,
          "3AG": 141567,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 117758,
          "GMR": 121764,
          "1G": 144979,
          "3BG": 151524,
          "2BG": 201895
        },
        "history": {
          "2023": 82068,
          "2024": 86628,
          "2025": 91187
        }
      }
    ]
  },
  {
    "id": "E121",
    "code": "E121",
    "name": "Biluru Gurubasava Mahaswamiji Inst",
    "location": "Bagalkot",
    "established": 2013,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "3.9 LPA",
    "highestPackage": "10.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,13,886 / yr",
    "campusSize": "15 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://bgmit.ac.in",
    "phone": "080-4373174",
    "email": "info@bgmit.ac.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 52242,
          "2AG": 94036,
          "3AG": 70527,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 33957,
          "GMK": 59203,
          "GMR": 62196,
          "1G": 73018,
          "3BG": 74538,
          "2BG": 103659
        },
        "round2": {
          "GM": 60078,
          "2AG": 105320,
          "3AG": 81106,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 68486,
          "GMR": 69945,
          "1G": 82525,
          "3BG": 89589,
          "2BG": 117097
        },
        "history": {
          "2023": 47018,
          "2024": 49630,
          "2025": 52242
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 62713,
          "2AG": 112883,
          "3AG": 84663,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 40763,
          "GMK": 71212,
          "GMR": 74267,
          "1G": 86192,
          "3BG": 92869,
          "2BG": 119736
        },
        "round2": {
          "GM": 72120,
          "2AG": 126429,
          "3AG": 97362,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 79068,
          "GMR": 85801,
          "1G": 99688,
          "3BG": 104979,
          "2BG": 132589
        },
        "history": {
          "2023": 56442,
          "2024": 59577,
          "2025": 62713
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 66809,
          "2AG": 120256,
          "3AG": 90192,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 43426,
          "GMK": 74720,
          "GMR": 78572,
          "1G": 93449,
          "3BG": 95941,
          "2BG": 126286
        },
        "round2": {
          "GM": 76830,
          "2AG": 134687,
          "3AG": 103721,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 85316,
          "GMR": 91202,
          "1G": 103280,
          "3BG": 112951,
          "2BG": 148281
        },
        "history": {
          "2023": 60128,
          "2024": 63469,
          "2025": 66809
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 89148,
          "2AG": 160466,
          "3AG": 120350,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 57946,
          "GMK": 101226,
          "GMR": 108343,
          "1G": 122669,
          "3BG": 132588,
          "2BG": 173571
        },
        "round2": {
          "GM": 102520,
          "2AG": 179722,
          "3AG": 138403,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 116291,
          "GMR": 123074,
          "1G": 143850,
          "3BG": 151906,
          "2BG": 193815
        },
        "history": {
          "2023": 80233,
          "2024": 84691,
          "2025": 89148
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 161809,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 105176,
          "GMK": 184253,
          "GMR": 189948,
          "1G": 186039,
          "3BG": 220293,
          "2BG": 217333
        },
        "round2": {
          "GM": 186080,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 212931,
          "GMR": 223657,
          "1G": 187327,
          "3BG": 211614,
          "2BG": 216115
        },
        "history": {
          "2023": 145628,
          "2024": 153719,
          "2025": 161809
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 219304,
          "GMR": 234949,
          "1G": 196843,
          "3BG": 219393,
          "2BG": 213258
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 231505,
          "GMR": 239872,
          "1G": 201603,
          "3BG": 210131,
          "2BG": 216957
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 232754,
          "GMR": 237753,
          "1G": 196847,
          "3BG": 216295,
          "2BG": 214244
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 230802,
          "GMR": 234660,
          "1G": 197727,
          "3BG": 222185,
          "2BG": 217912
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E051",
    "code": "E051",
    "name": "Jawaharlal Nehru National College",
    "location": "Shivamogga",
    "established": 1980,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.9 LPA",
    "highestPackage": "26.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,31,176 / yr",
    "campusSize": "39 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://jnnce.ac.in",
    "phone": "080-8243882",
    "email": "info@jnnce.ac.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 15651,
          "2AG": 28172,
          "3AG": 21129,
          "SCG": 70430,
          "STG": 78255,
          "SNQ": 10173,
          "GMK": 17629,
          "GMR": 18424,
          "1G": 22015,
          "3BG": 22747,
          "2BG": 29875
        },
        "round2": {
          "GM": 17999,
          "2AG": 31553,
          "3AG": 24298,
          "SCG": 77473,
          "STG": 86081,
          "GMK": 20223,
          "GMR": 21696,
          "1G": 25246,
          "3BG": 26067,
          "2BG": 33106
        },
        "history": {
          "2023": 14086,
          "2024": 14868,
          "2025": 15651
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 18916,
          "2AG": 34049,
          "3AG": 25537,
          "SCG": 85122,
          "STG": 94580,
          "SNQ": 12295,
          "GMK": 21137,
          "GMR": 21748,
          "1G": 26857,
          "3BG": 27357,
          "2BG": 36912
        },
        "round2": {
          "GM": 21753,
          "2AG": 38135,
          "3AG": 29368,
          "SCG": 93634,
          "STG": 104038,
          "GMK": 24951,
          "GMR": 25095,
          "1G": 29860,
          "3BG": 31794,
          "2BG": 42276
        },
        "history": {
          "2023": 17024,
          "2024": 17970,
          "2025": 18916
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 19636,
          "2AG": 35345,
          "3AG": 26509,
          "SCG": 88362,
          "STG": 98180,
          "SNQ": 12763,
          "GMK": 22671,
          "GMR": 23849,
          "1G": 27682,
          "3BG": 27982,
          "2BG": 37180
        },
        "round2": {
          "GM": 22581,
          "2AG": 39586,
          "3AG": 30485,
          "SCG": 97198,
          "STG": 107998,
          "GMK": 25367,
          "GMR": 27192,
          "1G": 30426,
          "3BG": 32434,
          "2BG": 41773
        },
        "history": {
          "2023": 17672,
          "2024": 18654,
          "2025": 19636
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 29471,
          "2AG": 53048,
          "3AG": 39786,
          "SCG": 132620,
          "STG": 147355,
          "SNQ": 19156,
          "GMK": 34278,
          "GMR": 33777,
          "1G": 42404,
          "3BG": 42258,
          "2BG": 56927
        },
        "round2": {
          "GM": 33892,
          "2AG": 59414,
          "3AG": 45754,
          "SCG": 145882,
          "STG": 162091,
          "GMK": 38627,
          "GMR": 38882,
          "1G": 46280,
          "3BG": 49248,
          "2BG": 64813
        },
        "history": {
          "2023": 26524,
          "2024": 27997,
          "2025": 29471
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 48617,
          "2AG": 87511,
          "3AG": 65633,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31601,
          "GMK": 54250,
          "GMR": 58732,
          "1G": 69495,
          "3BG": 71468,
          "2BG": 97156
        },
        "round2": {
          "GM": 55910,
          "2AG": 98012,
          "3AG": 75478,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 64741,
          "GMR": 65469,
          "1G": 77957,
          "3BG": 81590,
          "2BG": 107920
        },
        "history": {
          "2023": 43755,
          "2024": 46186,
          "2025": 48617
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 80693,
          "2AG": 145247,
          "3AG": 108936,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 52450,
          "GMK": 90213,
          "GMR": 94992,
          "1G": 110279,
          "3BG": 117879,
          "2BG": 157502
        },
        "round2": {
          "GM": 92797,
          "2AG": 162677,
          "3AG": 125276,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 102652,
          "GMR": 111277,
          "1G": 125544,
          "3BG": 138835,
          "2BG": 178427
        },
        "history": {
          "2023": 72624,
          "2024": 76658,
          "2025": 80693
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 93209,
          "2AG": 167776,
          "3AG": 125832,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 60586,
          "GMK": 105560,
          "GMR": 112531,
          "1G": 128347,
          "3BG": 133298,
          "2BG": 179311
        },
        "round2": {
          "GM": 107190,
          "2AG": 187909,
          "3AG": 144707,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 123135,
          "GMR": 128103,
          "1G": 151099,
          "3BG": 157034,
          "2BG": 199703
        },
        "history": {
          "2023": 83888,
          "2024": 88549,
          "2025": 93209
        }
      }
    ]
  },
  {
    "id": "E052",
    "code": "E052",
    "name": "PES Institute of Tech and Mgmt",
    "location": "Shivamogga",
    "established": 2007,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.1 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,96,237 / yr",
    "campusSize": "40 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://pesitm.ac.in",
    "phone": "080-3983541",
    "email": "info@pesitm.ac.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 24681,
          "2AG": 44426,
          "3AG": 33319,
          "SCG": 111065,
          "STG": 123405,
          "SNQ": 16043,
          "GMK": 27630,
          "GMR": 29363,
          "1G": 35156,
          "3BG": 37050,
          "2BG": 47811
        },
        "round2": {
          "GM": 28383,
          "2AG": 49757,
          "3AG": 38317,
          "SCG": 122172,
          "STG": 135746,
          "GMK": 32137,
          "GMR": 33137,
          "1G": 39001,
          "3BG": 40537,
          "2BG": 54913
        },
        "history": {
          "2023": 22213,
          "2024": 23447,
          "2025": 24681
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 29009,
          "2AG": 52216,
          "3AG": 39162,
          "SCG": 130541,
          "STG": 145045,
          "SNQ": 18856,
          "GMK": 32621,
          "GMR": 34113,
          "1G": 39396,
          "3BG": 42962,
          "2BG": 56519
        },
        "round2": {
          "GM": 33360,
          "2AG": 58482,
          "3AG": 45036,
          "SCG": 143595,
          "STG": 159550,
          "GMK": 38505,
          "GMR": 38731,
          "1G": 46435,
          "3BG": 49551,
          "2BG": 62210
        },
        "history": {
          "2023": 26108,
          "2024": 27559,
          "2025": 29009
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 29343,
          "2AG": 52817,
          "3AG": 39613,
          "SCG": 132044,
          "STG": 146715,
          "SNQ": 19073,
          "GMK": 32789,
          "GMR": 35425,
          "1G": 41011,
          "3BG": 41648,
          "2BG": 56524
        },
        "round2": {
          "GM": 33744,
          "2AG": 59155,
          "3AG": 45555,
          "SCG": 145248,
          "STG": 161387,
          "GMK": 37737,
          "GMR": 40026,
          "1G": 46710,
          "3BG": 48060,
          "2BG": 62674
        },
        "history": {
          "2023": 26409,
          "2024": 27876,
          "2025": 29343
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 44326,
          "2AG": 79787,
          "3AG": 59840,
          "SCG": 199467,
          "STG": 200000,
          "SNQ": 28812,
          "GMK": 51372,
          "GMR": 53732,
          "1G": 61468,
          "3BG": 63917,
          "2BG": 88432
        },
        "round2": {
          "GM": 50975,
          "2AG": 89361,
          "3AG": 68816,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 56074,
          "GMR": 58474,
          "1G": 71026,
          "3BG": 73326,
          "2BG": 95192
        },
        "history": {
          "2023": 39893,
          "2024": 42110,
          "2025": 44326
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 71268,
          "2AG": 128282,
          "3AG": 96212,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 46324,
          "GMK": 82827,
          "GMR": 85936,
          "1G": 100413,
          "3BG": 105709,
          "2BG": 141337
        },
        "round2": {
          "GM": 81958,
          "2AG": 143676,
          "3AG": 110644,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 94778,
          "GMR": 95491,
          "1G": 111826,
          "3BG": 122994,
          "2BG": 158991
        },
        "history": {
          "2023": 64141,
          "2024": 67705,
          "2025": 71268
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 123658,
          "2AG": 200000,
          "3AG": 166938,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 80378,
          "GMK": 140370,
          "GMR": 148432,
          "1G": 165546,
          "3BG": 182126,
          "2BG": 219030
        },
        "round2": {
          "GM": 142207,
          "2AG": 200000,
          "3AG": 191979,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 164948,
          "GMR": 166996,
          "1G": 170094,
          "3BG": 211341,
          "2BG": 216785
        },
        "history": {
          "2023": 111292,
          "2024": 117475,
          "2025": 123658
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 139104,
          "2AG": 200000,
          "3AG": 187790,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 90418,
          "GMK": 161613,
          "GMR": 168259,
          "1G": 171916,
          "3BG": 198821,
          "2BG": 217883
        },
        "round2": {
          "GM": 159970,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 177240,
          "GMR": 193693,
          "1G": 179574,
          "3BG": 214609,
          "2BG": 213583
        },
        "history": {
          "2023": 125194,
          "2024": 132149,
          "2025": 139104
        }
      }
    ]
  },
  {
    "id": "E122",
    "code": "E122",
    "name": "Government Engineering College Shimoga",
    "location": "Shivamogga",
    "established": 2007,
    "type": "State Government",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.7 LPA",
    "highestPackage": "11.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "14 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://gecshg.ac.in",
    "phone": "080-6804050",
    "email": "info@gecshg.ac.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 26504,
          "2AG": 47707,
          "3AG": 35780,
          "SCG": 119268,
          "STG": 132520,
          "SNQ": 17228,
          "GMK": 30355,
          "GMR": 32038,
          "1G": 37036,
          "3BG": 38084,
          "2BG": 50264
        },
        "round2": {
          "GM": 30480,
          "2AG": 53432,
          "3AG": 41147,
          "SCG": 131195,
          "STG": 145772,
          "GMK": 33697,
          "GMR": 36608,
          "1G": 42114,
          "3BG": 44731,
          "2BG": 57584
        },
        "history": {
          "2023": 23854,
          "2024": 25179,
          "2025": 26504
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 29940,
          "2AG": 53892,
          "3AG": 40419,
          "SCG": 134730,
          "STG": 149700,
          "SNQ": 19461,
          "GMK": 33096,
          "GMR": 35903,
          "1G": 42227,
          "3BG": 43771,
          "2BG": 59594
        },
        "round2": {
          "GM": 34431,
          "2AG": 60359,
          "3AG": 46482,
          "SCG": 148203,
          "STG": 164670,
          "GMK": 39261,
          "GMR": 40819,
          "1G": 48122,
          "3BG": 49564,
          "2BG": 65434
        },
        "history": {
          "2023": 26946,
          "2024": 28443,
          "2025": 29940
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 33490,
          "2AG": 60282,
          "3AG": 45212,
          "SCG": 150705,
          "STG": 167450,
          "SNQ": 21769,
          "GMK": 37049,
          "GMR": 39045,
          "1G": 47947,
          "3BG": 48784,
          "2BG": 63258
        },
        "round2": {
          "GM": 38514,
          "2AG": 67516,
          "3AG": 51994,
          "SCG": 165776,
          "STG": 184195,
          "GMK": 44006,
          "GMR": 46771,
          "1G": 51557,
          "3BG": 56193,
          "2BG": 70851
        },
        "history": {
          "2023": 30141,
          "2024": 31816,
          "2025": 33490
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 48443,
          "2AG": 87197,
          "3AG": 65398,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31488,
          "GMK": 53392,
          "GMR": 55822,
          "1G": 67493,
          "3BG": 70990,
          "2BG": 92610
        },
        "round2": {
          "GM": 55709,
          "2AG": 97661,
          "3AG": 75208,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62991,
          "GMR": 67540,
          "1G": 77465,
          "3BG": 81400,
          "2BG": 104674
        },
        "history": {
          "2023": 43599,
          "2024": 46021,
          "2025": 48443
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 76717,
          "2AG": 138091,
          "3AG": 103568,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 49866,
          "GMK": 86852,
          "GMR": 88633,
          "1G": 107238,
          "3BG": 112022,
          "2BG": 152571
        },
        "round2": {
          "GM": 88225,
          "2AG": 154662,
          "3AG": 119103,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 97503,
          "GMR": 102475,
          "1G": 119646,
          "3BG": 130108,
          "2BG": 170919
        },
        "history": {
          "2023": 69045,
          "2024": 72881,
          "2025": 76717
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 128507,
          "2AG": 200000,
          "3AG": 173484,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 83530,
          "GMK": 141583,
          "GMR": 149185,
          "1G": 162309,
          "3BG": 189459,
          "2BG": 215392
        },
        "round2": {
          "GM": 147783,
          "2AG": 200000,
          "3AG": 199507,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 162177,
          "GMR": 170432,
          "1G": 177561,
          "3BG": 215301,
          "2BG": 213280
        },
        "history": {
          "2023": 115656,
          "2024": 122082,
          "2025": 128507
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 148324,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 96411,
          "GMK": 171083,
          "GMR": 176206,
          "1G": 176990,
          "3BG": 219365,
          "2BG": 217027
        },
        "round2": {
          "GM": 170573,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 191207,
          "GMR": 205173,
          "1G": 186133,
          "3BG": 219291,
          "2BG": 209826
        },
        "history": {
          "2023": 133492,
          "2024": 140908,
          "2025": 148324
        }
      }
    ]
  },
  {
    "id": "E021",
    "code": "E021",
    "name": "Bapuji Institute of Engineering & Tech",
    "location": "Davanagere",
    "established": 1977,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.4 LPA",
    "highestPackage": "20.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,38,956 / yr",
    "campusSize": "61 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://bietdvg.edu",
    "phone": "080-8217878",
    "email": "info@bietdvg.edu",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 18689,
          "2AG": 33640,
          "3AG": 25230,
          "SCG": 84101,
          "STG": 93445,
          "SNQ": 12148,
          "GMK": 20711,
          "GMR": 22097,
          "1G": 25878,
          "3BG": 27210,
          "2BG": 36629
        },
        "round2": {
          "GM": 21492,
          "2AG": 37677,
          "3AG": 29014,
          "SCG": 92511,
          "STG": 102790,
          "GMK": 24010,
          "GMR": 25830,
          "1G": 29309,
          "3BG": 30615,
          "2BG": 41476
        },
        "history": {
          "2023": 16820,
          "2024": 17755,
          "2025": 18689
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 21551,
          "2AG": 38792,
          "3AG": 29094,
          "SCG": 96980,
          "STG": 107755,
          "SNQ": 14008,
          "GMK": 24708,
          "GMR": 26144,
          "1G": 30334,
          "3BG": 30942,
          "2BG": 42453
        },
        "round2": {
          "GM": 24784,
          "2AG": 43447,
          "3AG": 33458,
          "SCG": 106678,
          "STG": 118531,
          "GMK": 27746,
          "GMR": 28620,
          "1G": 33341,
          "3BG": 36711,
          "2BG": 46605
        },
        "history": {
          "2023": 19396,
          "2024": 20473,
          "2025": 21551
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 22923,
          "2AG": 41261,
          "3AG": 30946,
          "SCG": 103154,
          "STG": 114615,
          "SNQ": 14900,
          "GMK": 25549,
          "GMR": 26962,
          "1G": 32126,
          "3BG": 33543,
          "2BG": 43723
        },
        "round2": {
          "GM": 26361,
          "2AG": 46212,
          "3AG": 35588,
          "SCG": 113469,
          "STG": 126077,
          "GMK": 30495,
          "GMR": 31961,
          "1G": 36852,
          "3BG": 38065,
          "2BG": 49723
        },
        "history": {
          "2023": 20631,
          "2024": 21777,
          "2025": 22923
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 31769,
          "2AG": 57184,
          "3AG": 42888,
          "SCG": 142961,
          "STG": 158845,
          "SNQ": 20650,
          "GMK": 36934,
          "GMR": 38479,
          "1G": 45291,
          "3BG": 45838,
          "2BG": 62755
        },
        "round2": {
          "GM": 36534,
          "2AG": 64046,
          "3AG": 49321,
          "SCG": 157257,
          "STG": 174730,
          "GMK": 41067,
          "GMR": 42939,
          "1G": 51518,
          "3BG": 54196,
          "2BG": 68314
        },
        "history": {
          "2023": 28592,
          "2024": 30181,
          "2025": 31769
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 54253,
          "2AG": 97655,
          "3AG": 73242,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35264,
          "GMK": 60695,
          "GMR": 64572,
          "1G": 75032,
          "3BG": 77750,
          "2BG": 107150
        },
        "round2": {
          "GM": 62391,
          "2AG": 109374,
          "3AG": 84228,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 69375,
          "GMR": 72943,
          "1G": 86132,
          "3BG": 89648,
          "2BG": 118246
        },
        "history": {
          "2023": 48828,
          "2024": 51540,
          "2025": 54253
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 86614,
          "2AG": 155905,
          "3AG": 116929,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 56299,
          "GMK": 95189,
          "GMR": 100266,
          "1G": 121011,
          "3BG": 127620,
          "2BG": 168281
        },
        "round2": {
          "GM": 99606,
          "2AG": 174614,
          "3AG": 134468,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 110829,
          "GMR": 115995,
          "1G": 135352,
          "3BG": 145045,
          "2BG": 185471
        },
        "history": {
          "2023": 77953,
          "2024": 82283,
          "2025": 86614
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 107131,
          "2AG": 192836,
          "3AG": 144627,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 69635,
          "GMK": 118907,
          "GMR": 125867,
          "1G": 148876,
          "3BG": 155616,
          "2BG": 206095
        },
        "round2": {
          "GM": 123201,
          "2AG": 200000,
          "3AG": 166321,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 140313,
          "GMR": 142921,
          "1G": 165130,
          "3BG": 182620,
          "2BG": 217993
        },
        "history": {
          "2023": 96418,
          "2024": 101774,
          "2025": 107131
        }
      }
    ]
  },
  {
    "id": "E084",
    "code": "E084",
    "name": "UBDT College of Engineering",
    "location": "Davanagere",
    "established": 1951,
    "type": "State Government",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "5 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "25 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://ubdtce.org",
    "phone": "080-9805774",
    "email": "info@ubdtce.org",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 20012,
          "2AG": 36022,
          "3AG": 27016,
          "SCG": 90054,
          "STG": 100060,
          "SNQ": 13008,
          "GMK": 22725,
          "GMR": 22906,
          "1G": 27829,
          "3BG": 29834,
          "2BG": 39079
        },
        "round2": {
          "GM": 23014,
          "2AG": 40345,
          "3AG": 31068,
          "SCG": 99059,
          "STG": 110066,
          "GMK": 25690,
          "GMR": 27112,
          "1G": 31990,
          "3BG": 33570,
          "2BG": 42503
        },
        "history": {
          "2023": 18011,
          "2024": 19011,
          "2025": 20012
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 23670,
          "2AG": 42606,
          "3AG": 31955,
          "SCG": 106515,
          "STG": 118350,
          "SNQ": 15386,
          "GMK": 26458,
          "GMR": 28489,
          "1G": 32687,
          "3BG": 33557,
          "2BG": 45277
        },
        "round2": {
          "GM": 27220,
          "2AG": 47719,
          "3AG": 36748,
          "SCG": 117167,
          "STG": 130185,
          "GMK": 31157,
          "GMR": 31549,
          "1G": 38515,
          "3BG": 40753,
          "2BG": 50629
        },
        "history": {
          "2023": 21303,
          "2024": 22487,
          "2025": 23670
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 25058,
          "2AG": 45104,
          "3AG": 33828,
          "SCG": 112761,
          "STG": 125290,
          "SNQ": 16288,
          "GMK": 27740,
          "GMR": 28906,
          "1G": 35372,
          "3BG": 36257,
          "2BG": 49159
        },
        "round2": {
          "GM": 28817,
          "2AG": 50516,
          "3AG": 38902,
          "SCG": 124037,
          "STG": 137819,
          "GMK": 32683,
          "GMR": 33536,
          "1G": 39887,
          "3BG": 42820,
          "2BG": 54842
        },
        "history": {
          "2023": 22552,
          "2024": 23805,
          "2025": 25058
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 34597,
          "2AG": 62275,
          "3AG": 46706,
          "SCG": 155687,
          "STG": 172985,
          "SNQ": 22488,
          "GMK": 39615,
          "GMR": 41164,
          "1G": 47539,
          "3BG": 49829,
          "2BG": 67089
        },
        "round2": {
          "GM": 39787,
          "2AG": 69748,
          "3AG": 53712,
          "SCG": 171256,
          "STG": 190284,
          "GMK": 44679,
          "GMR": 47059,
          "1G": 54716,
          "3BG": 57470,
          "2BG": 75559
        },
        "history": {
          "2023": 31137,
          "2024": 32867,
          "2025": 34597
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 58279,
          "2AG": 104902,
          "3AG": 78677,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37881,
          "GMK": 66557,
          "GMR": 67576,
          "1G": 79583,
          "3BG": 84615,
          "2BG": 116105
        },
        "round2": {
          "GM": 67021,
          "2AG": 117490,
          "3AG": 90479,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 76566,
          "GMR": 78609,
          "1G": 94441,
          "3BG": 98664,
          "2BG": 124150
        },
        "history": {
          "2023": 52451,
          "2024": 55365,
          "2025": 58279
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 98351,
          "2AG": 177032,
          "3AG": 132774,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63928,
          "GMK": 108047,
          "GMR": 116776,
          "1G": 139793,
          "3BG": 146441,
          "2BG": 193918
        },
        "round2": {
          "GM": 113104,
          "2AG": 198276,
          "3AG": 152690,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 127418,
          "GMR": 133091,
          "1G": 157604,
          "3BG": 160944,
          "2BG": 219972
        },
        "history": {
          "2023": 88516,
          "2024": 93433,
          "2025": 98351
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 125952,
          "2AG": 200000,
          "3AG": 170035,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 81869,
          "GMK": 142948,
          "GMR": 152161,
          "1G": 162226,
          "3BG": 185882,
          "2BG": 210656
        },
        "round2": {
          "GM": 144845,
          "2AG": 200000,
          "3AG": 195540,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 163982,
          "GMR": 175798,
          "1G": 168582,
          "3BG": 216711,
          "2BG": 218720
        },
        "history": {
          "2023": 113357,
          "2024": 119654,
          "2025": 125952
        }
      }
    ]
  },
  {
    "id": "E085",
    "code": "E085",
    "name": "GM Institute of Technology (GMIT)",
    "location": "Davanagere",
    "established": 2001,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.2 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,53,934 / yr",
    "campusSize": "54 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://gmit.ac.in",
    "phone": "080-2372841",
    "email": "info@gmit.ac.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 22720,
          "2AG": 40896,
          "3AG": 30672,
          "SCG": 102240,
          "STG": 113600,
          "SNQ": 14768,
          "GMK": 25791,
          "GMR": 26697,
          "1G": 31326,
          "3BG": 33527,
          "2BG": 44693
        },
        "round2": {
          "GM": 26128,
          "2AG": 45804,
          "3AG": 35273,
          "SCG": 112464,
          "STG": 124960,
          "GMK": 29966,
          "GMR": 31044,
          "1G": 36409,
          "3BG": 38673,
          "2BG": 48476
        },
        "history": {
          "2023": 20448,
          "2024": 21584,
          "2025": 22720
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 27428,
          "2AG": 49370,
          "3AG": 37028,
          "SCG": 123426,
          "STG": 137140,
          "SNQ": 17828,
          "GMK": 31564,
          "GMR": 32397,
          "1G": 38151,
          "3BG": 39406,
          "2BG": 54681
        },
        "round2": {
          "GM": 31542,
          "2AG": 55294,
          "3AG": 42582,
          "SCG": 135769,
          "STG": 150854,
          "GMK": 35482,
          "GMR": 36723,
          "1G": 42336,
          "3BG": 44626,
          "2BG": 60874
        },
        "history": {
          "2023": 24685,
          "2024": 26057,
          "2025": 27428
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 27874,
          "2AG": 50173,
          "3AG": 37630,
          "SCG": 125433,
          "STG": 139370,
          "SNQ": 18118,
          "GMK": 31643,
          "GMR": 32690,
          "1G": 38826,
          "3BG": 41761,
          "2BG": 55770
        },
        "round2": {
          "GM": 32055,
          "2AG": 56194,
          "3AG": 43275,
          "SCG": 137976,
          "STG": 153307,
          "GMK": 36712,
          "GMR": 36926,
          "1G": 42834,
          "3BG": 47206,
          "2BG": 60601
        },
        "history": {
          "2023": 25087,
          "2024": 26480,
          "2025": 27874
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 39841,
          "2AG": 71714,
          "3AG": 53785,
          "SCG": 179285,
          "STG": 199205,
          "SNQ": 25897,
          "GMK": 44209,
          "GMR": 46899,
          "1G": 56848,
          "3BG": 58389,
          "2BG": 76476
        },
        "round2": {
          "GM": 45817,
          "2AG": 80320,
          "3AG": 61853,
          "SCG": 197214,
          "STG": 200000,
          "GMK": 53099,
          "GMR": 53706,
          "1G": 62329,
          "3BG": 67064,
          "2BG": 88927
        },
        "history": {
          "2023": 35857,
          "2024": 37849,
          "2025": 39841
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 67689,
          "2AG": 121840,
          "3AG": 91380,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 43998,
          "GMK": 78257,
          "GMR": 78923,
          "1G": 93781,
          "3BG": 100076,
          "2BG": 132326
        },
        "round2": {
          "GM": 77842,
          "2AG": 136461,
          "3AG": 105087,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 87056,
          "GMR": 94254,
          "1G": 107241,
          "3BG": 114479,
          "2BG": 148223
        },
        "history": {
          "2023": 60920,
          "2024": 64305,
          "2025": 67689
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 108322,
          "2AG": 194980,
          "3AG": 146235,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 70409,
          "GMK": 121492,
          "GMR": 131187,
          "1G": 150920,
          "3BG": 161815,
          "2BG": 212375
        },
        "round2": {
          "GM": 124570,
          "2AG": 200000,
          "3AG": 168170,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 144629,
          "GMR": 142698,
          "1G": 161522,
          "3BG": 181994,
          "2BG": 212188
        },
        "history": {
          "2023": 97490,
          "2024": 102906,
          "2025": 108322
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 138258,
          "2AG": 200000,
          "3AG": 186648,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 89868,
          "GMK": 151682,
          "GMR": 159513,
          "1G": 168423,
          "3BG": 198768,
          "2BG": 212371
        },
        "round2": {
          "GM": 158997,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 181006,
          "GMR": 188172,
          "1G": 181469,
          "3BG": 213080,
          "2BG": 217168
        },
        "history": {
          "2023": 124432,
          "2024": 131345,
          "2025": 138258
        }
      }
    ]
  },
  {
    "id": "E022",
    "code": "E022",
    "name": "PES College of Engineering",
    "location": "Mandya",
    "established": 1962,
    "type": "Autonomous / Govt Aided",
    "nirf": 147,
    "naac": "A",
    "avgPackage": "6 LPA",
    "highestPackage": "24.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹5,48,568 / yr",
    "campusSize": "62 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://pescemandya.org",
    "phone": "080-9055483",
    "email": "info@pescemandya.org",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 13495,
          "2AG": 24291,
          "3AG": 18218,
          "SCG": 60728,
          "STG": 67475,
          "SNQ": 8772,
          "GMK": 15662,
          "GMR": 16198,
          "1G": 19353,
          "3BG": 19444,
          "2BG": 26383
        },
        "round2": {
          "GM": 15519,
          "2AG": 27206,
          "3AG": 20951,
          "SCG": 66801,
          "STG": 74223,
          "GMK": 17304,
          "GMR": 18710,
          "1G": 21394,
          "3BG": 22586,
          "2BG": 28842
        },
        "history": {
          "2023": 12146,
          "2024": 12820,
          "2025": 13495
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 15196,
          "2AG": 27353,
          "3AG": 20515,
          "SCG": 68382,
          "STG": 75980,
          "SNQ": 9877,
          "GMK": 16935,
          "GMR": 18137,
          "1G": 21163,
          "3BG": 21992,
          "2BG": 30014
        },
        "round2": {
          "GM": 17475,
          "2AG": 30635,
          "3AG": 23592,
          "SCG": 75220,
          "STG": 83578,
          "GMK": 19354,
          "GMR": 20339,
          "1G": 23661,
          "3BG": 25931,
          "2BG": 33521
        },
        "history": {
          "2023": 13676,
          "2024": 14436,
          "2025": 15196
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 15647,
          "2AG": 28165,
          "3AG": 21123,
          "SCG": 70412,
          "STG": 78235,
          "SNQ": 10171,
          "GMK": 17389,
          "GMR": 18173,
          "1G": 21830,
          "3BG": 22644,
          "2BG": 30149
        },
        "round2": {
          "GM": 17994,
          "2AG": 31545,
          "3AG": 24291,
          "SCG": 77453,
          "STG": 86059,
          "GMK": 20688,
          "GMR": 21709,
          "1G": 24661,
          "3BG": 26393,
          "2BG": 34070
        },
        "history": {
          "2023": 14082,
          "2024": 14865,
          "2025": 15647
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 22627,
          "2AG": 40729,
          "3AG": 30546,
          "SCG": 101822,
          "STG": 113135,
          "SNQ": 14708,
          "GMK": 25096,
          "GMR": 26445,
          "1G": 31901,
          "3BG": 32658,
          "2BG": 44553
        },
        "round2": {
          "GM": 26021,
          "2AG": 45616,
          "3AG": 35128,
          "SCG": 112004,
          "STG": 124449,
          "GMK": 29887,
          "GMR": 31106,
          "1G": 36399,
          "3BG": 38767,
          "2BG": 49138
        },
        "history": {
          "2023": 20364,
          "2024": 21496,
          "2025": 22627
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 37382,
          "2AG": 67288,
          "3AG": 50466,
          "SCG": 168219,
          "STG": 186910,
          "SNQ": 24298,
          "GMK": 42690,
          "GMR": 42957,
          "1G": 52897,
          "3BG": 52990,
          "2BG": 70821
        },
        "round2": {
          "GM": 42989,
          "2AG": 75363,
          "3AG": 58036,
          "SCG": 185041,
          "STG": 200000,
          "GMK": 47648,
          "GMR": 51068,
          "1G": 59663,
          "3BG": 61666,
          "2BG": 79660
        },
        "history": {
          "2023": 33644,
          "2024": 35513,
          "2025": 37382
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 68161,
          "2AG": 122690,
          "3AG": 92017,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 44305,
          "GMK": 77231,
          "GMR": 79924,
          "1G": 96529,
          "3BG": 99115,
          "2BG": 135967
        },
        "round2": {
          "GM": 78385,
          "2AG": 137413,
          "3AG": 105820,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 85927,
          "GMR": 92938,
          "1G": 107438,
          "3BG": 111126,
          "2BG": 148761
        },
        "history": {
          "2023": 61345,
          "2024": 64753,
          "2025": 68161
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 81442,
          "2AG": 146596,
          "3AG": 109947,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 52937,
          "GMK": 92788,
          "GMR": 96015,
          "1G": 112651,
          "3BG": 121382,
          "2BG": 161287
        },
        "round2": {
          "GM": 93658,
          "2AG": 164188,
          "3AG": 126439,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 105793,
          "GMR": 109278,
          "1G": 125968,
          "3BG": 139483,
          "2BG": 178854
        },
        "history": {
          "2023": 73298,
          "2024": 77370,
          "2025": 81442
        }
      }
    ]
  },
  {
    "id": "E123",
    "code": "E123",
    "name": "Government Engineering College KR Pet",
    "location": "Mandya",
    "established": 2007,
    "type": "State Government",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.5 LPA",
    "highestPackage": "11.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://geckrpet.ac.in",
    "phone": "080-3225543",
    "email": "info@geckrpet.ac.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 31769,
          "2AG": 57184,
          "3AG": 42888,
          "SCG": 142961,
          "STG": 158845,
          "SNQ": 20650,
          "GMK": 35090,
          "GMR": 38046,
          "1G": 44007,
          "3BG": 46310,
          "2BG": 60286
        },
        "round2": {
          "GM": 36534,
          "2AG": 64046,
          "3AG": 49321,
          "SCG": 157257,
          "STG": 174730,
          "GMK": 41300,
          "GMR": 42857,
          "1G": 51220,
          "3BG": 53460,
          "2BG": 68567
        },
        "history": {
          "2023": 28592,
          "2024": 30181,
          "2025": 31769
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 39320,
          "2AG": 70776,
          "3AG": 53082,
          "SCG": 176940,
          "STG": 196600,
          "SNQ": 25558,
          "GMK": 45568,
          "GMR": 45453,
          "1G": 55224,
          "3BG": 57798,
          "2BG": 74859
        },
        "round2": {
          "GM": 45218,
          "2AG": 79269,
          "3AG": 61044,
          "SCG": 194634,
          "STG": 200000,
          "GMK": 49707,
          "GMR": 52191,
          "1G": 63722,
          "3BG": 64943,
          "2BG": 86880
        },
        "history": {
          "2023": 35388,
          "2024": 37354,
          "2025": 39320
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 38542,
          "2AG": 69376,
          "3AG": 52032,
          "SCG": 173439,
          "STG": 192710,
          "SNQ": 25052,
          "GMK": 43368,
          "GMR": 45298,
          "1G": 52663,
          "3BG": 57163,
          "2BG": 73614
        },
        "round2": {
          "GM": 44323,
          "2AG": 77701,
          "3AG": 59837,
          "SCG": 190783,
          "STG": 200000,
          "GMK": 51340,
          "GMR": 52451,
          "1G": 59455,
          "3BG": 65579,
          "2BG": 85691
        },
        "history": {
          "2023": 34688,
          "2024": 36615,
          "2025": 38542
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 57055,
          "2AG": 102699,
          "3AG": 77024,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37086,
          "GMK": 66374,
          "GMR": 65753,
          "1G": 78635,
          "3BG": 81131,
          "2BG": 107901
        },
        "round2": {
          "GM": 65613,
          "2AG": 115023,
          "3AG": 88578,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 75910,
          "GMR": 78710,
          "1G": 89765,
          "3BG": 97155,
          "2BG": 123383
        },
        "history": {
          "2023": 51350,
          "2024": 54202,
          "2025": 57055
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 97291,
          "2AG": 175124,
          "3AG": 131343,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63239,
          "GMK": 106809,
          "GMR": 113430,
          "1G": 133079,
          "3BG": 137969,
          "2BG": 188845
        },
        "round2": {
          "GM": 111885,
          "2AG": 196139,
          "3AG": 151044,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 125373,
          "GMR": 130556,
          "1G": 156617,
          "3BG": 160429,
          "2BG": 217092
        },
        "history": {
          "2023": 87562,
          "2024": 92426,
          "2025": 97291
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 158235,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 102853,
          "GMK": 180022,
          "GMR": 183253,
          "1G": 179888,
          "3BG": 221675,
          "2BG": 221381
        },
        "round2": {
          "GM": 181970,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 204221,
          "GMR": 221162,
          "1G": 195588,
          "3BG": 211007,
          "2BG": 210298
        },
        "history": {
          "2023": 142412,
          "2024": 150323,
          "2025": 158235
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 195250,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 126913,
          "GMK": 217877,
          "GMR": 227435,
          "1G": 192428,
          "3BG": 209835,
          "2BG": 220999
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225850,
          "GMR": 235565,
          "1G": 205322,
          "3BG": 215947,
          "2BG": 215072
        },
        "history": {
          "2023": 175725,
          "2024": 185488,
          "2025": 195250
        }
      }
    ]
  },
  {
    "id": "E071",
    "code": "E071",
    "name": "Rao Bahadur Y Mahabaleswarappa College",
    "location": "Ballari",
    "established": 1980,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5 LPA",
    "highestPackage": "17.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,01,428 / yr",
    "campusSize": "52 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://rymec.in",
    "phone": "080-7908157",
    "email": "info@rymec.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 25004,
          "2AG": 45007,
          "3AG": 33755,
          "SCG": 112518,
          "STG": 125020,
          "SNQ": 16253,
          "GMK": 27530,
          "GMR": 30161,
          "1G": 34378,
          "3BG": 36622,
          "2BG": 50013
        },
        "round2": {
          "GM": 28755,
          "2AG": 50408,
          "3AG": 38818,
          "SCG": 123770,
          "STG": 137522,
          "GMK": 32188,
          "GMR": 33246,
          "1G": 39846,
          "3BG": 42133,
          "2BG": 56002
        },
        "history": {
          "2023": 22504,
          "2024": 23754,
          "2025": 25004
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 27425,
          "2AG": 49365,
          "3AG": 37024,
          "SCG": 123413,
          "STG": 137125,
          "SNQ": 17826,
          "GMK": 31786,
          "GMR": 32291,
          "1G": 38583,
          "3BG": 40659,
          "2BG": 54323
        },
        "round2": {
          "GM": 31539,
          "2AG": 55289,
          "3AG": 42578,
          "SCG": 135754,
          "STG": 150838,
          "GMK": 35876,
          "GMR": 36963,
          "1G": 42149,
          "3BG": 44775,
          "2BG": 60518
        },
        "history": {
          "2023": 24683,
          "2024": 26054,
          "2025": 27425
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 29326,
          "2AG": 52787,
          "3AG": 39590,
          "SCG": 131967,
          "STG": 146630,
          "SNQ": 19062,
          "GMK": 34104,
          "GMR": 34238,
          "1G": 40818,
          "3BG": 41926,
          "2BG": 58668
        },
        "round2": {
          "GM": 33725,
          "2AG": 59121,
          "3AG": 45529,
          "SCG": 145164,
          "STG": 161293,
          "GMK": 36969,
          "GMR": 38623,
          "1G": 45260,
          "3BG": 48038,
          "2BG": 61937
        },
        "history": {
          "2023": 26393,
          "2024": 27860,
          "2025": 29326
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 43565,
          "2AG": 78417,
          "3AG": 58813,
          "SCG": 196043,
          "STG": 200000,
          "SNQ": 28317,
          "GMK": 50255,
          "GMR": 52099,
          "1G": 59225,
          "3BG": 62031,
          "2BG": 85374
        },
        "round2": {
          "GM": 50100,
          "2AG": 87827,
          "3AG": 67635,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 56991,
          "GMR": 59734,
          "1G": 70110,
          "3BG": 73671,
          "2BG": 96313
        },
        "history": {
          "2023": 39209,
          "2024": 41387,
          "2025": 43565
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 72915,
          "2AG": 131247,
          "3AG": 98435,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 47395,
          "GMK": 82801,
          "GMR": 83754,
          "1G": 99486,
          "3BG": 105094,
          "2BG": 139818
        },
        "round2": {
          "GM": 83852,
          "2AG": 146997,
          "3AG": 113200,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 92525,
          "GMR": 98932,
          "1G": 112132,
          "3BG": 125785,
          "2BG": 162969
        },
        "history": {
          "2023": 65624,
          "2024": 69269,
          "2025": 72915
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 123976,
          "2AG": 200000,
          "3AG": 167368,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 80584,
          "GMK": 143533,
          "GMR": 144323,
          "1G": 157960,
          "3BG": 185884,
          "2BG": 214020
        },
        "round2": {
          "GM": 142572,
          "2AG": 200000,
          "3AG": 192473,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 162570,
          "GMR": 172666,
          "1G": 169283,
          "3BG": 205173,
          "2BG": 219355
        },
        "history": {
          "2023": 111578,
          "2024": 117777,
          "2025": 123976
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 149912,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 97443,
          "GMK": 169551,
          "GMR": 172214,
          "1G": 180145,
          "3BG": 218909,
          "2BG": 212149
        },
        "round2": {
          "GM": 172399,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 199598,
          "GMR": 208855,
          "1G": 180639,
          "3BG": 217689,
          "2BG": 217514
        },
        "history": {
          "2023": 134921,
          "2024": 142416,
          "2025": 149912
        }
      }
    ]
  },
  {
    "id": "E072",
    "code": "E072",
    "name": "Bellary Institute of Tech & Mgmt",
    "location": "Ballari",
    "established": 1997,
    "type": "Private",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "5.3 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,09,147 / yr",
    "campusSize": "11 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://bitm.edu.in",
    "phone": "080-2212536",
    "email": "info@bitm.edu.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 22892,
          "2AG": 41206,
          "3AG": 30904,
          "SCG": 103014,
          "STG": 114460,
          "SNQ": 14880,
          "GMK": 25128,
          "GMR": 26819,
          "1G": 32697,
          "3BG": 34080,
          "2BG": 43859
        },
        "round2": {
          "GM": 26326,
          "2AG": 46151,
          "3AG": 35540,
          "SCG": 113315,
          "STG": 125906,
          "GMK": 29634,
          "GMR": 31042,
          "1G": 35606,
          "3BG": 37489,
          "2BG": 49653
        },
        "history": {
          "2023": 20603,
          "2024": 21747,
          "2025": 22892
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 27592,
          "2AG": 49666,
          "3AG": 37249,
          "SCG": 124164,
          "STG": 137960,
          "SNQ": 17935,
          "GMK": 31005,
          "GMR": 33341,
          "1G": 38296,
          "3BG": 41271,
          "2BG": 53787
        },
        "round2": {
          "GM": 31731,
          "2AG": 55626,
          "3AG": 42836,
          "SCG": 136580,
          "STG": 151756,
          "GMK": 35878,
          "GMR": 38021,
          "1G": 43197,
          "3BG": 47113,
          "2BG": 58546
        },
        "history": {
          "2023": 24833,
          "2024": 26212,
          "2025": 27592
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 26769,
          "2AG": 48184,
          "3AG": 36138,
          "SCG": 120461,
          "STG": 133845,
          "SNQ": 17400,
          "GMK": 30992,
          "GMR": 30978,
          "1G": 38537,
          "3BG": 39338,
          "2BG": 51044
        },
        "round2": {
          "GM": 30784,
          "2AG": 53966,
          "3AG": 41559,
          "SCG": 132507,
          "STG": 147230,
          "GMK": 35356,
          "GMR": 36975,
          "1G": 41846,
          "3BG": 45415,
          "2BG": 57925
        },
        "history": {
          "2023": 24092,
          "2024": 25431,
          "2025": 26769
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 39404,
          "2AG": 70927,
          "3AG": 53195,
          "SCG": 177318,
          "STG": 197020,
          "SNQ": 25613,
          "GMK": 44613,
          "GMR": 46025,
          "1G": 55088,
          "3BG": 58393,
          "2BG": 76354
        },
        "round2": {
          "GM": 45315,
          "2AG": 79438,
          "3AG": 61174,
          "SCG": 195050,
          "STG": 200000,
          "GMK": 52315,
          "GMR": 52144,
          "1G": 61650,
          "3BG": 65747,
          "2BG": 84426
        },
        "history": {
          "2023": 35464,
          "2024": 37434,
          "2025": 39404
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 66397,
          "2AG": 119515,
          "3AG": 89636,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 43158,
          "GMK": 74913,
          "GMR": 77937,
          "1G": 93932,
          "3BG": 94526,
          "2BG": 125314
        },
        "round2": {
          "GM": 76357,
          "2AG": 133857,
          "3AG": 103081,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 84797,
          "GMR": 91774,
          "1G": 103881,
          "3BG": 113719,
          "2BG": 144052
        },
        "history": {
          "2023": 59757,
          "2024": 63077,
          "2025": 66397
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 113475,
          "2AG": 200000,
          "3AG": 153191,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 73759,
          "GMK": 127494,
          "GMR": 135210,
          "1G": 152742,
          "3BG": 164756,
          "2BG": 221781
        },
        "round2": {
          "GM": 130496,
          "2AG": 200000,
          "3AG": 176170,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 147686,
          "GMR": 156984,
          "1G": 165334,
          "3BG": 195530,
          "2BG": 215522
        },
        "history": {
          "2023": 102128,
          "2024": 107801,
          "2025": 113475
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 133662,
          "2AG": 200000,
          "3AG": 180444,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 86880,
          "GMK": 149438,
          "GMR": 155966,
          "1G": 168215,
          "3BG": 191360,
          "2BG": 218408
        },
        "round2": {
          "GM": 153711,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 177058,
          "GMR": 183851,
          "1G": 174450,
          "3BG": 217562,
          "2BG": 216366
        },
        "history": {
          "2023": 120296,
          "2024": 126979,
          "2025": 133662
        }
      }
    ]
  },
  {
    "id": "E073",
    "code": "E073",
    "name": "PDA College of Engineering",
    "location": "Kalaburagi",
    "established": 1958,
    "type": "Autonomous / Govt Aided",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.1 LPA",
    "highestPackage": "19.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,91,775 / yr",
    "campusSize": "70 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://pda.res.in",
    "phone": "080-8889738",
    "email": "info@pda.res.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 21434,
          "2AG": 38581,
          "3AG": 28936,
          "SCG": 96453,
          "STG": 107170,
          "SNQ": 13932,
          "GMK": 24747,
          "GMR": 25736,
          "1G": 29302,
          "3BG": 31847,
          "2BG": 42090
        },
        "round2": {
          "GM": 24649,
          "2AG": 43211,
          "3AG": 33276,
          "SCG": 106098,
          "STG": 117887,
          "GMK": 28215,
          "GMR": 28436,
          "1G": 33745,
          "3BG": 35773,
          "2BG": 45442
        },
        "history": {
          "2023": 19291,
          "2024": 20362,
          "2025": 21434
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 24610,
          "2AG": 44298,
          "3AG": 33224,
          "SCG": 110745,
          "STG": 123050,
          "SNQ": 15997,
          "GMK": 28361,
          "GMR": 28831,
          "1G": 34233,
          "3BG": 36509,
          "2BG": 48069
        },
        "round2": {
          "GM": 28301,
          "2AG": 49614,
          "3AG": 38208,
          "SCG": 121820,
          "STG": 135355,
          "GMK": 31924,
          "GMR": 32865,
          "1G": 39107,
          "3BG": 41423,
          "2BG": 52564
        },
        "history": {
          "2023": 22149,
          "2024": 23380,
          "2025": 24610
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 26651,
          "2AG": 47972,
          "3AG": 35979,
          "SCG": 119930,
          "STG": 133255,
          "SNQ": 17323,
          "GMK": 30060,
          "GMR": 31940,
          "1G": 36847,
          "3BG": 38387,
          "2BG": 51308
        },
        "round2": {
          "GM": 30649,
          "2AG": 53729,
          "3AG": 41376,
          "SCG": 131923,
          "STG": 146581,
          "GMK": 33776,
          "GMR": 36553,
          "1G": 42677,
          "3BG": 45110,
          "2BG": 56326
        },
        "history": {
          "2023": 23986,
          "2024": 25318,
          "2025": 26651
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 36858,
          "2AG": 66344,
          "3AG": 49758,
          "SCG": 165861,
          "STG": 184290,
          "SNQ": 23958,
          "GMK": 41605,
          "GMR": 43074,
          "1G": 52624,
          "3BG": 53964,
          "2BG": 71850
        },
        "round2": {
          "GM": 42387,
          "2AG": 74305,
          "3AG": 57222,
          "SCG": 182447,
          "STG": 200000,
          "GMK": 47672,
          "GMR": 48550,
          "1G": 58282,
          "3BG": 62741,
          "2BG": 79435
        },
        "history": {
          "2023": 33172,
          "2024": 35015,
          "2025": 36858
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 63519,
          "2AG": 114334,
          "3AG": 85751,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 41287,
          "GMK": 72429,
          "GMR": 77122,
          "1G": 91524,
          "3BG": 94224,
          "2BG": 122427
        },
        "round2": {
          "GM": 73047,
          "2AG": 128054,
          "3AG": 98614,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 83654,
          "GMR": 87633,
          "1G": 101695,
          "3BG": 108382,
          "2BG": 139096
        },
        "history": {
          "2023": 57167,
          "2024": 60343,
          "2025": 63519
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 100209,
          "2AG": 180376,
          "3AG": 135282,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 65136,
          "GMK": 111254,
          "GMR": 115836,
          "1G": 137948,
          "3BG": 149833,
          "2BG": 200426
        },
        "round2": {
          "GM": 115240,
          "2AG": 200000,
          "3AG": 155574,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 128969,
          "GMR": 136640,
          "1G": 153240,
          "3BG": 168894,
          "2BG": 211172
        },
        "history": {
          "2023": 90188,
          "2024": 95199,
          "2025": 100209
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 128661,
          "2AG": 200000,
          "3AG": 173692,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 83630,
          "GMK": 147657,
          "GMR": 152194,
          "1G": 161090,
          "3BG": 182214,
          "2BG": 218106
        },
        "round2": {
          "GM": 147960,
          "2AG": 200000,
          "3AG": 199746,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 164807,
          "GMR": 177594,
          "1G": 168922,
          "3BG": 220221,
          "2BG": 213506
        },
        "history": {
          "2023": 115795,
          "2024": 122228,
          "2025": 128661
        }
      }
    ]
  },
  {
    "id": "E074",
    "code": "E074",
    "name": "Appa Institute of Engg & Tech",
    "location": "Kalaburagi",
    "established": 2002,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.6 LPA",
    "highestPackage": "15.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,65,583 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://aiet.org",
    "phone": "080-4161722",
    "email": "info@aiet.org",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 28639,
          "2AG": 51550,
          "3AG": 38663,
          "SCG": 128876,
          "STG": 143195,
          "SNQ": 18615,
          "GMK": 32610,
          "GMR": 34673,
          "1G": 39694,
          "3BG": 40666,
          "2BG": 57290
        },
        "round2": {
          "GM": 32935,
          "2AG": 57736,
          "3AG": 44462,
          "SCG": 141764,
          "STG": 157515,
          "GMK": 37537,
          "GMR": 39416,
          "1G": 46282,
          "3BG": 48665,
          "2BG": 63194
        },
        "history": {
          "2023": 25775,
          "2024": 27207,
          "2025": 28639
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 36301,
          "2AG": 65342,
          "3AG": 49006,
          "SCG": 163355,
          "STG": 181505,
          "SNQ": 23596,
          "GMK": 40403,
          "GMR": 41692,
          "1G": 49656,
          "3BG": 53689,
          "2BG": 71209
        },
        "round2": {
          "GM": 41746,
          "2AG": 73183,
          "3AG": 56357,
          "SCG": 179691,
          "STG": 199656,
          "GMK": 48116,
          "GMR": 49025,
          "1G": 58401,
          "3BG": 60862,
          "2BG": 77564
        },
        "history": {
          "2023": 32671,
          "2024": 34486,
          "2025": 36301
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 36015,
          "2AG": 64827,
          "3AG": 48620,
          "SCG": 162068,
          "STG": 180075,
          "SNQ": 23410,
          "GMK": 39831,
          "GMR": 42793,
          "1G": 48987,
          "3BG": 52573,
          "2BG": 68092
        },
        "round2": {
          "GM": 41417,
          "2AG": 72606,
          "3AG": 55913,
          "SCG": 178275,
          "STG": 198083,
          "GMK": 47022,
          "GMR": 48674,
          "1G": 56754,
          "3BG": 59049,
          "2BG": 76207
        },
        "history": {
          "2023": 32414,
          "2024": 34214,
          "2025": 36015
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 54371,
          "2AG": 97868,
          "3AG": 73401,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 35341,
          "GMK": 62594,
          "GMR": 62850,
          "1G": 77840,
          "3BG": 77959,
          "2BG": 103470
        },
        "round2": {
          "GM": 62527,
          "2AG": 109612,
          "3AG": 84411,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 71757,
          "GMR": 75127,
          "1G": 87357,
          "3BG": 89186,
          "2BG": 115904
        },
        "history": {
          "2023": 48934,
          "2024": 51652,
          "2025": 54371
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 92477,
          "2AG": 166459,
          "3AG": 124844,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 60110,
          "GMK": 106588,
          "GMR": 110732,
          "1G": 130454,
          "3BG": 137851,
          "2BG": 182156
        },
        "round2": {
          "GM": 106349,
          "2AG": 186434,
          "3AG": 143571,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 117868,
          "GMR": 128021,
          "1G": 148856,
          "3BG": 155069,
          "2BG": 200674
        },
        "history": {
          "2023": 83229,
          "2024": 87853,
          "2025": 92477
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 143083,
          "2AG": 200000,
          "3AG": 193162,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 93004,
          "GMK": 162736,
          "GMR": 168075,
          "1G": 170109,
          "3BG": 214232,
          "2BG": 220150
        },
        "round2": {
          "GM": 164545,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 187905,
          "GMR": 188628,
          "1G": 177473,
          "3BG": 211403,
          "2BG": 215613
        },
        "history": {
          "2023": 128775,
          "2024": 135929,
          "2025": 143083
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 175724,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 114221,
          "GMK": 203028,
          "GMR": 204272,
          "1G": 190230,
          "3BG": 216556,
          "2BG": 221152
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 229589,
          "GMR": 230379,
          "1G": 202714,
          "3BG": 210511,
          "2BG": 217802
        },
        "history": {
          "2023": 158152,
          "2024": 166938,
          "2025": 175724
        }
      }
    ]
  },
  {
    "id": "E023",
    "code": "E023",
    "name": "Basavakalyan Engineering College",
    "location": "Bidar",
    "established": 1999,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4.2 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,99,384 / yr",
    "campusSize": "30 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://betbkec.org",
    "phone": "080-7116243",
    "email": "info@betbkec.org",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 44665,
          "2AG": 80397,
          "3AG": 60298,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29032,
          "GMK": 49265,
          "GMR": 52364,
          "1G": 63485,
          "3BG": 64740,
          "2BG": 86640
        },
        "round2": {
          "GM": 51365,
          "2AG": 90045,
          "3AG": 69343,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 57982,
          "GMR": 61950,
          "1G": 70087,
          "3BG": 73995,
          "2BG": 98409
        },
        "history": {
          "2023": 40199,
          "2024": 42432,
          "2025": 44665
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 56001,
          "2AG": 100802,
          "3AG": 75601,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36401,
          "GMK": 62862,
          "GMR": 68000,
          "1G": 79699,
          "3BG": 81373,
          "2BG": 105664
        },
        "round2": {
          "GM": 64401,
          "2AG": 112898,
          "3AG": 86941,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 71624,
          "GMR": 78155,
          "1G": 86594,
          "3BG": 95467,
          "2BG": 119241
        },
        "history": {
          "2023": 50401,
          "2024": 53201,
          "2025": 56001
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 57063,
          "2AG": 102713,
          "3AG": 77035,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37091,
          "GMK": 65869,
          "GMR": 67860,
          "1G": 81381,
          "3BG": 83081,
          "2BG": 109546
        },
        "round2": {
          "GM": 65622,
          "2AG": 115039,
          "3AG": 88590,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 74477,
          "GMR": 76764,
          "1G": 92616,
          "3BG": 98467,
          "2BG": 126128
        },
        "history": {
          "2023": 51357,
          "2024": 54210,
          "2025": 57063
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 78125,
          "2AG": 140625,
          "3AG": 105469,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 50781,
          "GMK": 86876,
          "GMR": 90995,
          "1G": 108978,
          "3BG": 116319,
          "2BG": 149073
        },
        "round2": {
          "GM": 89844,
          "2AG": 157500,
          "3AG": 121289,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 102338,
          "GMR": 104167,
          "1G": 125983,
          "3BG": 130862,
          "2BG": 171979
        },
        "history": {
          "2023": 70313,
          "2024": 74219,
          "2025": 78125
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 132368,
          "2AG": 200000,
          "3AG": 178697,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 86039,
          "GMK": 146228,
          "GMR": 152921,
          "1G": 170437,
          "3BG": 193962,
          "2BG": 219432
        },
        "round2": {
          "GM": 152223,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 177136,
          "GMR": 179266,
          "1G": 176106,
          "3BG": 221692,
          "2BG": 219816
        },
        "history": {
          "2023": 119131,
          "2024": 125750,
          "2025": 132368
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 227003,
          "GMR": 240281,
          "1G": 201282,
          "3BG": 216916,
          "2BG": 219415
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223568,
          "GMR": 231013,
          "1G": 196535,
          "3BG": 219682,
          "2BG": 217501
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 220094,
          "GMR": 241757,
          "1G": 203430,
          "3BG": 222173,
          "2BG": 222192
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 232616,
          "GMR": 237445,
          "1G": 202022,
          "3BG": 211791,
          "2BG": 212707
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E077",
    "code": "E077",
    "name": "Guru Nanak Dev Engineering College",
    "location": "Bidar",
    "established": 1980,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "4.8 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,04,004 / yr",
    "campusSize": "26 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://gndecbidar.in",
    "phone": "080-9161572",
    "email": "info@gndecbidar.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 27887,
          "2AG": 50197,
          "3AG": 37647,
          "SCG": 125492,
          "STG": 139435,
          "SNQ": 18127,
          "GMK": 30890,
          "GMR": 33679,
          "1G": 39816,
          "3BG": 41054,
          "2BG": 53327
        },
        "round2": {
          "GM": 32070,
          "2AG": 56221,
          "3AG": 43294,
          "SCG": 138041,
          "STG": 153379,
          "GMK": 36413,
          "GMR": 36790,
          "1G": 44195,
          "3BG": 46369,
          "2BG": 62199
        },
        "history": {
          "2023": 25098,
          "2024": 26493,
          "2025": 27887
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 34018,
          "2AG": 61232,
          "3AG": 45924,
          "SCG": 153081,
          "STG": 170090,
          "SNQ": 22112,
          "GMK": 39066,
          "GMR": 39700,
          "1G": 46897,
          "3BG": 49371,
          "2BG": 67788
        },
        "round2": {
          "GM": 39121,
          "2AG": 68580,
          "3AG": 52813,
          "SCG": 168389,
          "STG": 187099,
          "GMK": 43963,
          "GMR": 47437,
          "1G": 53808,
          "3BG": 55748,
          "2BG": 72852
        },
        "history": {
          "2023": 30616,
          "2024": 32317,
          "2025": 34018
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 34682,
          "2AG": 62428,
          "3AG": 46821,
          "SCG": 156069,
          "STG": 173410,
          "SNQ": 22543,
          "GMK": 38931,
          "GMR": 41088,
          "1G": 48646,
          "3BG": 50721,
          "2BG": 68369
        },
        "round2": {
          "GM": 39884,
          "2AG": 69919,
          "3AG": 53844,
          "SCG": 171676,
          "STG": 190751,
          "GMK": 43802,
          "GMR": 47198,
          "1G": 54635,
          "3BG": 58563,
          "2BG": 77589
        },
        "history": {
          "2023": 31214,
          "2024": 32948,
          "2025": 34682
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 50275,
          "2AG": 90495,
          "3AG": 67871,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 32679,
          "GMK": 57931,
          "GMR": 58001,
          "1G": 71587,
          "3BG": 72983,
          "2BG": 99080
        },
        "round2": {
          "GM": 57816,
          "2AG": 101354,
          "3AG": 78052,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 63592,
          "GMR": 70056,
          "1G": 81300,
          "3BG": 86251,
          "2BG": 110307
        },
        "history": {
          "2023": 45248,
          "2024": 47761,
          "2025": 50275
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 83334,
          "2AG": 150001,
          "3AG": 112501,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 54167,
          "GMK": 92508,
          "GMR": 99378,
          "1G": 117244,
          "3BG": 119950,
          "2BG": 157833
        },
        "round2": {
          "GM": 95834,
          "2AG": 168001,
          "3AG": 129376,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 109917,
          "GMR": 115362,
          "1G": 131050,
          "3BG": 138458,
          "2BG": 184322
        },
        "history": {
          "2023": 75001,
          "2024": 79167,
          "2025": 83334
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 134392,
          "2AG": 200000,
          "3AG": 181429,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 87355,
          "GMK": 156075,
          "GMR": 161801,
          "1G": 166202,
          "3BG": 200103,
          "2BG": 215993
        },
        "round2": {
          "GM": 154551,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 178569,
          "GMR": 182236,
          "1G": 174709,
          "3BG": 210843,
          "2BG": 215442
        },
        "history": {
          "2023": 120953,
          "2024": 127672,
          "2025": 134392
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 168929,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 109804,
          "GMK": 185516,
          "GMR": 200426,
          "1G": 189483,
          "3BG": 210175,
          "2BG": 210581
        },
        "round2": {
          "GM": 194268,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225424,
          "GMR": 226395,
          "1G": 196279,
          "3BG": 215517,
          "2BG": 221163
        },
        "history": {
          "2023": 152036,
          "2024": 160483,
          "2025": 168929
        }
      }
    ]
  },
  {
    "id": "E080",
    "code": "E080",
    "name": "BKIT Bhalki",
    "location": "Bidar",
    "established": 1982,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.5 LPA",
    "highestPackage": "14.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,80,500 / yr",
    "campusSize": "35 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://bkitbhalki.org",
    "phone": "080-5462284",
    "email": "info@bkitbhalki.org",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 31758,
          "2AG": 57164,
          "3AG": 42873,
          "SCG": 142911,
          "STG": 158790,
          "SNQ": 20643,
          "GMK": 35810,
          "GMR": 36514,
          "1G": 45491,
          "3BG": 47633,
          "2BG": 63317
        },
        "round2": {
          "GM": 36522,
          "2AG": 64024,
          "3AG": 49304,
          "SCG": 157202,
          "STG": 174669,
          "GMK": 40925,
          "GMR": 44109,
          "1G": 51195,
          "3BG": 54120,
          "2BG": 67900
        },
        "history": {
          "2023": 28582,
          "2024": 30170,
          "2025": 31758
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 38969,
          "2AG": 70144,
          "3AG": 52608,
          "SCG": 175361,
          "STG": 194845,
          "SNQ": 25330,
          "GMK": 44607,
          "GMR": 46432,
          "1G": 55940,
          "3BG": 58131,
          "2BG": 76273
        },
        "round2": {
          "GM": 44814,
          "2AG": 78561,
          "3AG": 60499,
          "SCG": 192897,
          "STG": 200000,
          "GMK": 49452,
          "GMR": 53959,
          "1G": 61408,
          "3BG": 65461,
          "2BG": 85347
        },
        "history": {
          "2023": 35072,
          "2024": 37021,
          "2025": 38969
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 40430,
          "2AG": 72774,
          "3AG": 54581,
          "SCG": 181935,
          "STG": 200000,
          "SNQ": 26280,
          "GMK": 46862,
          "GMR": 47572,
          "1G": 55512,
          "3BG": 59169,
          "2BG": 79463
        },
        "round2": {
          "GM": 46495,
          "2AG": 81507,
          "3AG": 62768,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 53130,
          "GMR": 54630,
          "1G": 63911,
          "3BG": 69564,
          "2BG": 85892
        },
        "history": {
          "2023": 36387,
          "2024": 38409,
          "2025": 40430
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 58377,
          "2AG": 105079,
          "3AG": 78809,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37945,
          "GMK": 64843,
          "GMR": 67937,
          "1G": 79315,
          "3BG": 86842,
          "2BG": 110813
        },
        "round2": {
          "GM": 67134,
          "2AG": 117688,
          "3AG": 90630,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 74842,
          "GMR": 80689,
          "1G": 92737,
          "3BG": 95831,
          "2BG": 129613
        },
        "history": {
          "2023": 52539,
          "2024": 55458,
          "2025": 58377
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 97926,
          "2AG": 176267,
          "3AG": 132200,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63652,
          "GMK": 112212,
          "GMR": 113619,
          "1G": 139710,
          "3BG": 141862,
          "2BG": 184802
        },
        "round2": {
          "GM": 112615,
          "2AG": 197419,
          "3AG": 152030,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 124037,
          "GMR": 133570,
          "1G": 158960,
          "3BG": 167558,
          "2BG": 209361
        },
        "history": {
          "2023": 88133,
          "2024": 93030,
          "2025": 97926
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 165434,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 107532,
          "GMK": 183184,
          "GMR": 191805,
          "1G": 178824,
          "3BG": 218580,
          "2BG": 220563
        },
        "round2": {
          "GM": 190249,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 212099,
          "GMR": 225619,
          "1G": 194686,
          "3BG": 210639,
          "2BG": 211463
        },
        "history": {
          "2023": 148891,
          "2024": 157162,
          "2025": 165434
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 195200,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 126880,
          "GMK": 222753,
          "GMR": 228309,
          "1G": 202905,
          "3BG": 221137,
          "2BG": 212239
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 221209,
          "GMR": 233018,
          "1G": 194121,
          "3BG": 209849,
          "2BG": 211479
        },
        "history": {
          "2023": 175680,
          "2024": 185440,
          "2025": 195200
        }
      }
    ]
  },
  {
    "id": "E026",
    "code": "E026",
    "name": "BLDEA's Dr PG Halakatti College",
    "location": "Vijayapura",
    "established": 1980,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.1 LPA",
    "highestPackage": "20.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,27,710 / yr",
    "campusSize": "18 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://bldeacet.ac.in",
    "phone": "080-4784721",
    "email": "info@bldeacet.ac.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 25597,
          "2AG": 46075,
          "3AG": 34556,
          "SCG": 115187,
          "STG": 127985,
          "SNQ": 16638,
          "GMK": 28405,
          "GMR": 29676,
          "1G": 36036,
          "3BG": 37782,
          "2BG": 50625
        },
        "round2": {
          "GM": 29437,
          "2AG": 51604,
          "3AG": 39739,
          "SCG": 126706,
          "STG": 140784,
          "GMK": 33228,
          "GMR": 34303,
          "1G": 39328,
          "3BG": 42002,
          "2BG": 57123
        },
        "history": {
          "2023": 23037,
          "2024": 24317,
          "2025": 25597
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 30545,
          "2AG": 54981,
          "3AG": 41236,
          "SCG": 137453,
          "STG": 152725,
          "SNQ": 19854,
          "GMK": 34845,
          "GMR": 37065,
          "1G": 43892,
          "3BG": 43869,
          "2BG": 58584
        },
        "round2": {
          "GM": 35127,
          "2AG": 61579,
          "3AG": 47421,
          "SCG": 151198,
          "STG": 167998,
          "GMK": 39671,
          "GMR": 41183,
          "1G": 47837,
          "3BG": 50916,
          "2BG": 65046
        },
        "history": {
          "2023": 27491,
          "2024": 29018,
          "2025": 30545
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 30029,
          "2AG": 54052,
          "3AG": 40539,
          "SCG": 135131,
          "STG": 150145,
          "SNQ": 19519,
          "GMK": 34482,
          "GMR": 35750,
          "1G": 41631,
          "3BG": 43015,
          "2BG": 58219
        },
        "round2": {
          "GM": 34533,
          "2AG": 60538,
          "3AG": 46620,
          "SCG": 148644,
          "STG": 165160,
          "GMK": 38772,
          "GMR": 39595,
          "1G": 48572,
          "3BG": 51821,
          "2BG": 64600
        },
        "history": {
          "2023": 27026,
          "2024": 28528,
          "2025": 30029
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 45451,
          "2AG": 81812,
          "3AG": 61359,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 29543,
          "GMK": 50505,
          "GMR": 53899,
          "1G": 64426,
          "3BG": 65429,
          "2BG": 89647
        },
        "round2": {
          "GM": 52269,
          "2AG": 91629,
          "3AG": 70563,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 59901,
          "GMR": 60769,
          "1G": 70893,
          "3BG": 77978,
          "2BG": 101838
        },
        "history": {
          "2023": 40906,
          "2024": 43178,
          "2025": 45451
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 74012,
          "2AG": 133222,
          "3AG": 99916,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 48108,
          "GMK": 83864,
          "GMR": 85038,
          "1G": 104416,
          "3BG": 109463,
          "2BG": 143139
        },
        "round2": {
          "GM": 85114,
          "2AG": 149209,
          "3AG": 114903,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 97736,
          "GMR": 103278,
          "1G": 120336,
          "3BG": 124523,
          "2BG": 157760
        },
        "history": {
          "2023": 66611,
          "2024": 70311,
          "2025": 74012
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 120752,
          "2AG": 200000,
          "3AG": 163015,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 78489,
          "GMK": 140278,
          "GMR": 143804,
          "1G": 158316,
          "3BG": 174293,
          "2BG": 211053
        },
        "round2": {
          "GM": 138865,
          "2AG": 200000,
          "3AG": 187467,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 161592,
          "GMR": 166430,
          "1G": 168541,
          "3BG": 203167,
          "2BG": 210076
        },
        "history": {
          "2023": 108677,
          "2024": 114714,
          "2025": 120752
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 146791,
          "2AG": 200000,
          "3AG": 198168,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 95414,
          "GMK": 161688,
          "GMR": 177195,
          "1G": 172338,
          "3BG": 212089,
          "2BG": 215329
        },
        "round2": {
          "GM": 168810,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 195392,
          "GMR": 203784,
          "1G": 185923,
          "3BG": 215150,
          "2BG": 215528
        },
        "history": {
          "2023": 132112,
          "2024": 139451,
          "2025": 146791
        }
      }
    ]
  },
  {
    "id": "E070",
    "code": "E070",
    "name": "SECAB Institute of Engg & Tech",
    "location": "Vijayapura",
    "established": 2002,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.4 LPA",
    "highestPackage": "14.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,51,825 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://secab.org",
    "phone": "080-1216211",
    "email": "info@secab.org",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 37017,
          "2AG": 66631,
          "3AG": 49973,
          "SCG": 166577,
          "STG": 185085,
          "SNQ": 24061,
          "GMK": 42740,
          "GMR": 42976,
          "1G": 52611,
          "3BG": 52454,
          "2BG": 71638
        },
        "round2": {
          "GM": 42570,
          "2AG": 74627,
          "3AG": 57469,
          "SCG": 183235,
          "STG": 200000,
          "GMK": 47647,
          "GMR": 48800,
          "1G": 57210,
          "3BG": 62840,
          "2BG": 82710
        },
        "history": {
          "2023": 33315,
          "2024": 35166,
          "2025": 37017
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 47645,
          "2AG": 85761,
          "3AG": 64321,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 30969,
          "GMK": 54201,
          "GMR": 57462,
          "1G": 66349,
          "3BG": 68306,
          "2BG": 90640
        },
        "round2": {
          "GM": 54792,
          "2AG": 96052,
          "3AG": 73969,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 62444,
          "GMR": 64857,
          "1G": 75863,
          "3BG": 78205,
          "2BG": 101396
        },
        "history": {
          "2023": 42881,
          "2024": 45263,
          "2025": 47645
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 48024,
          "2AG": 86443,
          "3AG": 64832,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31216,
          "GMK": 55861,
          "GMR": 57397,
          "1G": 65569,
          "3BG": 69864,
          "2BG": 93593
        },
        "round2": {
          "GM": 55228,
          "2AG": 96816,
          "3AG": 74557,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 60547,
          "GMR": 63722,
          "1G": 76828,
          "3BG": 81488,
          "2BG": 107425
        },
        "history": {
          "2023": 43222,
          "2024": 45623,
          "2025": 48024
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 70236,
          "2AG": 126425,
          "3AG": 94819,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 45653,
          "GMK": 80068,
          "GMR": 81103,
          "1G": 98119,
          "3BG": 101719,
          "2BG": 136256
        },
        "round2": {
          "GM": 80771,
          "2AG": 141596,
          "3AG": 109042,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 92509,
          "GMR": 93292,
          "1G": 110052,
          "3BG": 115870,
          "2BG": 153505
        },
        "history": {
          "2023": 63212,
          "2024": 66724,
          "2025": 70236
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 119512,
          "2AG": 200000,
          "3AG": 161341,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 77683,
          "GMK": 134343,
          "GMR": 138348,
          "1G": 163028,
          "3BG": 174877,
          "2BG": 212961
        },
        "round2": {
          "GM": 137439,
          "2AG": 200000,
          "3AG": 185542,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 151211,
          "GMR": 166725,
          "1G": 165673,
          "3BG": 202892,
          "2BG": 213435
        },
        "history": {
          "2023": 107561,
          "2024": 113536,
          "2025": 119512
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 195060,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 126789,
          "GMK": 214581,
          "GMR": 235621,
          "1G": 197962,
          "3BG": 213604,
          "2BG": 222053
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225606,
          "GMR": 229516,
          "1G": 198892,
          "3BG": 212263,
          "2BG": 214139
        },
        "history": {
          "2023": 175554,
          "2024": 185307,
          "2025": 195060
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 220702,
          "GMR": 231399,
          "1G": 204482,
          "3BG": 211688,
          "2BG": 221858
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223219,
          "GMR": 231353,
          "1G": 196023,
          "3BG": 214884,
          "2BG": 217965
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E081",
    "code": "E081",
    "name": "Veerappa Nisty Engineering College",
    "location": "Yadgir",
    "established": 2010,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "3.8 LPA",
    "highestPackage": "10.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,47,832 / yr",
    "campusSize": "20 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://vnec.org",
    "phone": "080-9251275",
    "email": "info@vnec.org",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 56272,
          "2AG": 101290,
          "3AG": 75967,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36577,
          "GMK": 64027,
          "GMR": 68357,
          "1G": 80338,
          "3BG": 81788,
          "2BG": 109939
        },
        "round2": {
          "GM": 64713,
          "2AG": 113445,
          "3AG": 87362,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 72370,
          "GMR": 77619,
          "1G": 90069,
          "3BG": 91696,
          "2BG": 119143
        },
        "history": {
          "2023": 50645,
          "2024": 53458,
          "2025": 56272
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 68471,
          "2AG": 123248,
          "3AG": 92436,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 44506,
          "GMK": 76062,
          "GMR": 78707,
          "1G": 94587,
          "3BG": 98466,
          "2BG": 134724
        },
        "round2": {
          "GM": 78742,
          "2AG": 138038,
          "3AG": 106301,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 86318,
          "GMR": 90593,
          "1G": 108520,
          "3BG": 111844,
          "2BG": 144927
        },
        "history": {
          "2023": 61624,
          "2024": 65047,
          "2025": 68471
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 66392,
          "2AG": 119506,
          "3AG": 89629,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 43155,
          "GMK": 75082,
          "GMR": 77034,
          "1G": 94138,
          "3BG": 95627,
          "2BG": 131307
        },
        "round2": {
          "GM": 76351,
          "2AG": 133847,
          "3AG": 103073,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 85926,
          "GMR": 88260,
          "1G": 105547,
          "3BG": 111783,
          "2BG": 144066
        },
        "history": {
          "2023": 59753,
          "2024": 63072,
          "2025": 66392
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 100932,
          "2AG": 181678,
          "3AG": 136258,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 65606,
          "GMK": 112094,
          "GMR": 116946,
          "1G": 142670,
          "3BG": 151015,
          "2BG": 196417
        },
        "round2": {
          "GM": 116072,
          "2AG": 200000,
          "3AG": 156697,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 128919,
          "GMR": 139484,
          "1G": 156492,
          "3BG": 168485,
          "2BG": 214966
        },
        "history": {
          "2023": 90839,
          "2024": 95885,
          "2025": 100932
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 164770,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 107101,
          "GMK": 183350,
          "GMR": 189572,
          "1G": 185573,
          "3BG": 209618,
          "2BG": 210273
        },
        "round2": {
          "GM": 189485,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 210283,
          "GMR": 220117,
          "1G": 200177,
          "3BG": 215466,
          "2BG": 216525
        },
        "history": {
          "2023": 148293,
          "2024": 156532,
          "2025": 164770
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 223713,
          "GMR": 235857,
          "1G": 196345,
          "3BG": 217256,
          "2BG": 219454
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 219612,
          "GMR": 237250,
          "1G": 199404,
          "3BG": 218328,
          "2BG": 221564
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 231587,
          "GMR": 238495,
          "1G": 199037,
          "3BG": 221712,
          "2BG": 209733
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 227269,
          "GMR": 233260,
          "1G": 204626,
          "3BG": 210564,
          "2BG": 212668
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E126",
    "code": "E126",
    "name": "Government Engineering College Yadgir",
    "location": "Yadgir",
    "established": 2007,
    "type": "State Government",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4.4 LPA",
    "highestPackage": "10.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://gecyadgir.ac.in",
    "phone": "080-6247461",
    "email": "info@gecyadgir.ac.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 33485,
          "2AG": 60273,
          "3AG": 45205,
          "SCG": 150683,
          "STG": 167425,
          "SNQ": 21765,
          "GMK": 38484,
          "GMR": 39124,
          "1G": 46923,
          "3BG": 49816,
          "2BG": 64535
        },
        "round2": {
          "GM": 38508,
          "2AG": 67506,
          "3AG": 51986,
          "SCG": 165751,
          "STG": 184168,
          "GMK": 44506,
          "GMR": 45050,
          "1G": 52766,
          "3BG": 56793,
          "2BG": 71291
        },
        "history": {
          "2023": 30137,
          "2024": 31811,
          "2025": 33485
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 41446,
          "2AG": 74603,
          "3AG": 55952,
          "SCG": 186507,
          "STG": 200000,
          "SNQ": 26940,
          "GMK": 47090,
          "GMR": 47991,
          "1G": 59516,
          "3BG": 59873,
          "2BG": 82562
        },
        "round2": {
          "GM": 47663,
          "2AG": 83555,
          "3AG": 64345,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 55431,
          "GMR": 57342,
          "1G": 65115,
          "3BG": 69602,
          "2BG": 92491
        },
        "history": {
          "2023": 37301,
          "2024": 39374,
          "2025": 41446
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 42139,
          "2AG": 75850,
          "3AG": 56888,
          "SCG": 189626,
          "STG": 200000,
          "SNQ": 27390,
          "GMK": 46755,
          "GMR": 49024,
          "1G": 59281,
          "3BG": 62014,
          "2BG": 81660
        },
        "round2": {
          "GM": 48460,
          "2AG": 84952,
          "3AG": 65421,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 53982,
          "GMR": 57386,
          "1G": 65032,
          "3BG": 71519,
          "2BG": 90405
        },
        "history": {
          "2023": 37925,
          "2024": 40032,
          "2025": 42139
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 64324,
          "2AG": 115783,
          "3AG": 86837,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 41811,
          "GMK": 72881,
          "GMR": 73816,
          "1G": 87611,
          "3BG": 92228,
          "2BG": 124071
        },
        "round2": {
          "GM": 73973,
          "2AG": 129677,
          "3AG": 99863,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 83184,
          "GMR": 87708,
          "1G": 100997,
          "3BG": 107797,
          "2BG": 141781
        },
        "history": {
          "2023": 57892,
          "2024": 61108,
          "2025": 64324
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 105389,
          "2AG": 189700,
          "3AG": 142275,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 68503,
          "GMK": 119703,
          "GMR": 125992,
          "1G": 148819,
          "3BG": 154194,
          "2BG": 206514
        },
        "round2": {
          "GM": 121197,
          "2AG": 200000,
          "3AG": 163616,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 134738,
          "GMR": 140531,
          "1G": 161887,
          "3BG": 173405,
          "2BG": 215135
        },
        "history": {
          "2023": 94850,
          "2024": 100120,
          "2025": 105389
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 180211,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 117137,
          "GMK": 205480,
          "GMR": 215114,
          "1G": 185363,
          "3BG": 209644,
          "2BG": 215643
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 231072,
          "GMR": 233155,
          "1G": 194006,
          "3BG": 211923,
          "2BG": 216958
        },
        "history": {
          "2023": 162190,
          "2024": 171200,
          "2025": 180211
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 227411,
          "GMR": 242021,
          "1G": 198676,
          "3BG": 218993,
          "2BG": 218724
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225604,
          "GMR": 229803,
          "1G": 203262,
          "3BG": 211509,
          "2BG": 216849
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E069",
    "code": "E069",
    "name": "Tontadarya College of Engineering",
    "location": "Gadag",
    "established": 1997,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.6 LPA",
    "highestPackage": "14.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,53,572 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://tcegadag.org",
    "phone": "080-7517832",
    "email": "info@tcegadag.org",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 33248,
          "2AG": 59846,
          "3AG": 44885,
          "SCG": 149616,
          "STG": 166240,
          "SNQ": 21611,
          "GMK": 38004,
          "GMR": 39305,
          "1G": 45743,
          "3BG": 47098,
          "2BG": 64859
        },
        "round2": {
          "GM": 38235,
          "2AG": 67028,
          "3AG": 51618,
          "SCG": 164578,
          "STG": 182864,
          "GMK": 43231,
          "GMR": 46169,
          "1G": 51746,
          "3BG": 57134,
          "2BG": 73466
        },
        "history": {
          "2023": 29923,
          "2024": 31586,
          "2025": 33248
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 40116,
          "2AG": 72209,
          "3AG": 54157,
          "SCG": 180522,
          "STG": 200000,
          "SNQ": 26075,
          "GMK": 44448,
          "GMR": 46007,
          "1G": 56335,
          "3BG": 57131,
          "2BG": 76498
        },
        "round2": {
          "GM": 46133,
          "2AG": 80874,
          "3AG": 62281,
          "SCG": 198574,
          "STG": 200000,
          "GMK": 53138,
          "GMR": 55012,
          "1G": 63914,
          "3BG": 67590,
          "2BG": 85861
        },
        "history": {
          "2023": 36104,
          "2024": 38110,
          "2025": 40116
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 41969,
          "2AG": 75544,
          "3AG": 56658,
          "SCG": 188861,
          "STG": 200000,
          "SNQ": 27280,
          "GMK": 46545,
          "GMR": 50146,
          "1G": 60466,
          "3BG": 59779,
          "2BG": 82776
        },
        "round2": {
          "GM": 48264,
          "2AG": 84609,
          "3AG": 65157,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 55858,
          "GMR": 57564,
          "1G": 67215,
          "3BG": 70118,
          "2BG": 93021
        },
        "history": {
          "2023": 37772,
          "2024": 39871,
          "2025": 41969
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 55768,
          "2AG": 100382,
          "3AG": 75287,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 36249,
          "GMK": 63457,
          "GMR": 65674,
          "1G": 78439,
          "3BG": 81066,
          "2BG": 110846
        },
        "round2": {
          "GM": 64133,
          "2AG": 112428,
          "3AG": 86580,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 70521,
          "GMR": 77382,
          "1G": 90242,
          "3BG": 94529,
          "2BG": 119645
        },
        "history": {
          "2023": 50191,
          "2024": 52980,
          "2025": 55768
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 97152,
          "2AG": 174874,
          "3AG": 131155,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63149,
          "GMK": 111719,
          "GMR": 111509,
          "1G": 134161,
          "3BG": 142920,
          "2BG": 186834
        },
        "round2": {
          "GM": 111725,
          "2AG": 195859,
          "3AG": 150828,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 122838,
          "GMR": 129144,
          "1G": 150206,
          "3BG": 162538,
          "2BG": 212952
        },
        "history": {
          "2023": 87437,
          "2024": 92294,
          "2025": 97152
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 157680,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 102492,
          "GMK": 180931,
          "GMR": 184271,
          "1G": 176297,
          "3BG": 214152,
          "2BG": 215223
        },
        "round2": {
          "GM": 181332,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 205305,
          "GMR": 210939,
          "1G": 186741,
          "3BG": 210309,
          "2BG": 219376
        },
        "history": {
          "2023": 141912,
          "2024": 149796,
          "2025": 157680
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 184791,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 120114,
          "GMK": 213580,
          "GMR": 220814,
          "1G": 191421,
          "3BG": 218107,
          "2BG": 218793
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 228080,
          "GMR": 236290,
          "1G": 197320,
          "3BG": 220001,
          "2BG": 218102
        },
        "history": {
          "2023": 166312,
          "2024": 175551,
          "2025": 184791
        }
      }
    ]
  },
  {
    "id": "E127",
    "code": "E127",
    "name": "Government Engineering College Gadag",
    "location": "Gadag",
    "established": 2007,
    "type": "State Government",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4.6 LPA",
    "highestPackage": "11.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://gecgadag.ac.in",
    "phone": "080-9613339",
    "email": "info@gecgadag.ac.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 27565,
          "2AG": 49617,
          "3AG": 37213,
          "SCG": 124043,
          "STG": 137825,
          "SNQ": 17917,
          "GMK": 30538,
          "GMR": 32495,
          "1G": 38078,
          "3BG": 41297,
          "2BG": 52020
        },
        "round2": {
          "GM": 31700,
          "2AG": 55571,
          "3AG": 42795,
          "SCG": 136447,
          "STG": 151608,
          "GMK": 36701,
          "GMR": 36939,
          "1G": 44721,
          "3BG": 45344,
          "2BG": 59397
        },
        "history": {
          "2023": 24809,
          "2024": 26187,
          "2025": 27565
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 32568,
          "2AG": 58622,
          "3AG": 43967,
          "SCG": 146556,
          "STG": 162840,
          "SNQ": 21169,
          "GMK": 36401,
          "GMR": 38753,
          "1G": 46876,
          "3BG": 47699,
          "2BG": 63334
        },
        "round2": {
          "GM": 37453,
          "2AG": 65657,
          "3AG": 50562,
          "SCG": 161212,
          "STG": 179124,
          "GMK": 41930,
          "GMR": 44800,
          "1G": 51880,
          "3BG": 53388,
          "2BG": 70490
        },
        "history": {
          "2023": 29311,
          "2024": 30940,
          "2025": 32568
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 36048,
          "2AG": 64886,
          "3AG": 48665,
          "SCG": 162216,
          "STG": 180240,
          "SNQ": 23431,
          "GMK": 39901,
          "GMR": 42519,
          "1G": 49890,
          "3BG": 54013,
          "2BG": 69842
        },
        "round2": {
          "GM": 41455,
          "2AG": 72672,
          "3AG": 55965,
          "SCG": 178438,
          "STG": 198264,
          "GMK": 45448,
          "GMR": 49528,
          "1G": 55935,
          "3BG": 60439,
          "2BG": 80132
        },
        "history": {
          "2023": 32443,
          "2024": 34246,
          "2025": 36048
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 50233,
          "2AG": 90419,
          "3AG": 67815,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 32651,
          "GMK": 56034,
          "GMR": 59029,
          "1G": 70102,
          "3BG": 71247,
          "2BG": 95715
        },
        "round2": {
          "GM": 57768,
          "2AG": 101269,
          "3AG": 77987,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 66087,
          "GMR": 69016,
          "1G": 80444,
          "3BG": 84078,
          "2BG": 108644
        },
        "history": {
          "2023": 45210,
          "2024": 47721,
          "2025": 50233
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 80298,
          "2AG": 144536,
          "3AG": 108402,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 52194,
          "GMK": 89550,
          "GMR": 93325,
          "1G": 113745,
          "3BG": 113978,
          "2BG": 159545
        },
        "round2": {
          "GM": 92343,
          "2AG": 161880,
          "3AG": 124662,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 101844,
          "GMR": 110285,
          "1G": 125339,
          "3BG": 132521,
          "2BG": 169634
        },
        "history": {
          "2023": 72268,
          "2024": 76283,
          "2025": 80298
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 139942,
          "2AG": 200000,
          "3AG": 188922,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 90962,
          "GMK": 158450,
          "GMR": 164227,
          "1G": 174712,
          "3BG": 200160,
          "2BG": 219173
        },
        "round2": {
          "GM": 160933,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 181553,
          "GMR": 194987,
          "1G": 184892,
          "3BG": 220094,
          "2BG": 215125
        },
        "history": {
          "2023": 125948,
          "2024": 132945,
          "2025": 139942
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 175756,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 114241,
          "GMK": 193287,
          "GMR": 207414,
          "1G": 186574,
          "3BG": 215487,
          "2BG": 216564
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 230661,
          "GMR": 239807,
          "1G": 204350,
          "3BG": 215988,
          "2BG": 222281
        },
        "history": {
          "2023": 158180,
          "2024": 166968,
          "2025": 175756
        }
      }
    ]
  },
  {
    "id": "E013",
    "code": "E013",
    "name": "Ghousia College of Engineering",
    "location": "Ramanagara",
    "established": 1980,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "4.9 LPA",
    "highestPackage": "16.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,58,188 / yr",
    "campusSize": "24 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://ghousiaedu.org",
    "phone": "080-4064588",
    "email": "info@ghousiaedu.org",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 28378,
          "2AG": 51080,
          "3AG": 38310,
          "SCG": 127701,
          "STG": 141890,
          "SNQ": 18446,
          "GMK": 31811,
          "GMR": 34111,
          "1G": 40031,
          "3BG": 41662,
          "2BG": 54804
        },
        "round2": {
          "GM": 32635,
          "2AG": 57210,
          "3AG": 44057,
          "SCG": 140471,
          "STG": 156079,
          "GMK": 36413,
          "GMR": 37632,
          "1G": 45142,
          "3BG": 48890,
          "2BG": 62157
        },
        "history": {
          "2023": 25540,
          "2024": 26959,
          "2025": 28378
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 34661,
          "2AG": 62390,
          "3AG": 46792,
          "SCG": 155975,
          "STG": 173305,
          "SNQ": 22530,
          "GMK": 38988,
          "GMR": 40677,
          "1G": 48526,
          "3BG": 51255,
          "2BG": 66363
        },
        "round2": {
          "GM": 39860,
          "2AG": 69877,
          "3AG": 53811,
          "SCG": 171573,
          "STG": 190636,
          "GMK": 44048,
          "GMR": 46955,
          "1G": 54747,
          "3BG": 59057,
          "2BG": 75884
        },
        "history": {
          "2023": 31195,
          "2024": 32928,
          "2025": 34661
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 36745,
          "2AG": 66141,
          "3AG": 49606,
          "SCG": 165353,
          "STG": 183725,
          "SNQ": 23884,
          "GMK": 41403,
          "GMR": 44544,
          "1G": 51881,
          "3BG": 54250,
          "2BG": 71693
        },
        "round2": {
          "GM": 42257,
          "2AG": 74078,
          "3AG": 57047,
          "SCG": 181888,
          "STG": 200000,
          "GMK": 46428,
          "GMR": 51262,
          "1G": 58018,
          "3BG": 63322,
          "2BG": 78655
        },
        "history": {
          "2023": 33071,
          "2024": 34908,
          "2025": 36745
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 48123,
          "2AG": 86621,
          "3AG": 64966,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 31280,
          "GMK": 55856,
          "GMR": 56667,
          "1G": 68102,
          "3BG": 70844,
          "2BG": 94876
        },
        "round2": {
          "GM": 55341,
          "2AG": 97016,
          "3AG": 74711,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 61468,
          "GMR": 63438,
          "1G": 74524,
          "3BG": 82887,
          "2BG": 104327
        },
        "history": {
          "2023": 43311,
          "2024": 45717,
          "2025": 48123
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 86440,
          "2AG": 155592,
          "3AG": 116694,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 56186,
          "GMK": 96126,
          "GMR": 99916,
          "1G": 117768,
          "3BG": 126043,
          "2BG": 168789
        },
        "round2": {
          "GM": 99406,
          "2AG": 174263,
          "3AG": 134198,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 110843,
          "GMR": 116310,
          "1G": 139390,
          "3BG": 145554,
          "2BG": 192693
        },
        "history": {
          "2023": 77796,
          "2024": 82118,
          "2025": 86440
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 144146,
          "2AG": 200000,
          "3AG": 194597,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 93695,
          "GMK": 164926,
          "GMR": 174409,
          "1G": 173033,
          "3BG": 207722,
          "2BG": 210412
        },
        "round2": {
          "GM": 165768,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 191165,
          "GMR": 199416,
          "1G": 183971,
          "3BG": 220084,
          "2BG": 222017
        },
        "history": {
          "2023": 129731,
          "2024": 136939,
          "2025": 144146
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 167216,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 108690,
          "GMK": 193730,
          "GMR": 199280,
          "1G": 186468,
          "3BG": 211717,
          "2BG": 210529
        },
        "round2": {
          "GM": 192298,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 222076,
          "GMR": 221643,
          "1G": 191349,
          "3BG": 213212,
          "2BG": 212841
        },
        "history": {
          "2023": 150494,
          "2024": 158855,
          "2025": 167216
        }
      }
    ]
  },
  {
    "id": "E128",
    "code": "E128",
    "name": "Government Engineering College Ramanagara",
    "location": "Ramanagara",
    "established": 2007,
    "type": "State Government",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.9 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "12 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://gecramanagara.ac.in",
    "phone": "080-9078608",
    "email": "info@gecramanagara.ac.in",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 24961,
          "2AG": 44930,
          "3AG": 33697,
          "SCG": 112325,
          "STG": 124805,
          "SNQ": 16225,
          "GMK": 27556,
          "GMR": 29424,
          "1G": 34977,
          "3BG": 35523,
          "2BG": 48316
        },
        "round2": {
          "GM": 28705,
          "2AG": 50322,
          "3AG": 38752,
          "SCG": 123558,
          "STG": 137286,
          "GMK": 33290,
          "GMR": 33292,
          "1G": 39138,
          "3BG": 41755,
          "2BG": 53688
        },
        "history": {
          "2023": 22465,
          "2024": 23713,
          "2025": 24961
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 27582,
          "2AG": 49648,
          "3AG": 37236,
          "SCG": 124119,
          "STG": 137910,
          "SNQ": 17928,
          "GMK": 31205,
          "GMR": 32895,
          "1G": 37645,
          "3BG": 40034,
          "2BG": 52631
        },
        "round2": {
          "GM": 31719,
          "2AG": 55606,
          "3AG": 42821,
          "SCG": 136531,
          "STG": 151701,
          "GMK": 35391,
          "GMR": 36749,
          "1G": 44200,
          "3BG": 46020,
          "2BG": 59159
        },
        "history": {
          "2023": 24824,
          "2024": 26203,
          "2025": 27582
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 30562,
          "2AG": 55012,
          "3AG": 41259,
          "SCG": 137529,
          "STG": 152810,
          "SNQ": 19865,
          "GMK": 34426,
          "GMR": 35930,
          "1G": 43846,
          "3BG": 45532,
          "2BG": 58780
        },
        "round2": {
          "GM": 35146,
          "2AG": 61613,
          "3AG": 47448,
          "SCG": 151282,
          "STG": 168091,
          "GMK": 39653,
          "GMR": 42411,
          "1G": 47779,
          "3BG": 51715,
          "2BG": 66063
        },
        "history": {
          "2023": 27506,
          "2024": 29034,
          "2025": 30562
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 43628,
          "2AG": 78530,
          "3AG": 58898,
          "SCG": 196326,
          "STG": 200000,
          "SNQ": 28358,
          "GMK": 48813,
          "GMR": 51728,
          "1G": 59994,
          "3BG": 63163,
          "2BG": 83456
        },
        "round2": {
          "GM": 50172,
          "2AG": 87954,
          "3AG": 67733,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 55270,
          "GMR": 59600,
          "1G": 67632,
          "3BG": 71840,
          "2BG": 93086
        },
        "history": {
          "2023": 39265,
          "2024": 41447,
          "2025": 43628
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 68815,
          "2AG": 123867,
          "3AG": 92900,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 44730,
          "GMK": 78304,
          "GMR": 80516,
          "1G": 97981,
          "3BG": 102372,
          "2BG": 136341
        },
        "round2": {
          "GM": 79137,
          "2AG": 138731,
          "3AG": 106835,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 90944,
          "GMR": 91483,
          "1G": 109936,
          "3BG": 113046,
          "2BG": 151467
        },
        "history": {
          "2023": 61934,
          "2024": 65374,
          "2025": 68815
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 116382,
          "2AG": 200000,
          "3AG": 157116,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 75648,
          "GMK": 128087,
          "GMR": 133302,
          "1G": 157039,
          "3BG": 170412,
          "2BG": 213896
        },
        "round2": {
          "GM": 133839,
          "2AG": 200000,
          "3AG": 180683,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 151418,
          "GMR": 153826,
          "1G": 164117,
          "3BG": 198169,
          "2BG": 217056
        },
        "history": {
          "2023": 104744,
          "2024": 110563,
          "2025": 116382
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 137163,
          "2AG": 200000,
          "3AG": 185170,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 89156,
          "GMK": 157439,
          "GMR": 157782,
          "1G": 170384,
          "3BG": 201402,
          "2BG": 220169
        },
        "round2": {
          "GM": 157737,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 182790,
          "GMR": 189384,
          "1G": 179339,
          "3BG": 221432,
          "2BG": 215230
        },
        "history": {
          "2023": 123447,
          "2024": 130305,
          "2025": 137163
        }
      }
    ]
  },
  {
    "id": "E093",
    "code": "E093",
    "name": "Girijabai Sail Institute of Tech",
    "location": "Karwar",
    "established": 2012,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "3.7 LPA",
    "highestPackage": "9.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,95,304 / yr",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://gsit.edu.in",
    "phone": "080-4479951",
    "email": "info@gsit.edu.in",
    "image": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 57264,
          "2AG": 103075,
          "3AG": 77306,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37222,
          "GMK": 66117,
          "GMR": 66449,
          "1G": 82324,
          "3BG": 84973,
          "2BG": 109193
        },
        "round2": {
          "GM": 65854,
          "2AG": 115444,
          "3AG": 88902,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 73282,
          "GMR": 76579,
          "1G": 89227,
          "3BG": 97319,
          "2BG": 127455
        },
        "history": {
          "2023": 51538,
          "2024": 54401,
          "2025": 57264
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 72426,
          "2AG": 130367,
          "3AG": 97775,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 47077,
          "GMK": 83016,
          "GMR": 87902,
          "1G": 103444,
          "3BG": 108461,
          "2BG": 144230
        },
        "round2": {
          "GM": 83290,
          "2AG": 146011,
          "3AG": 112441,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 93139,
          "GMR": 96295,
          "1G": 116570,
          "3BG": 119078,
          "2BG": 159382
        },
        "history": {
          "2023": 65183,
          "2024": 68805,
          "2025": 72426
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 69935,
          "2AG": 125883,
          "3AG": 94412,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 45458,
          "GMK": 79829,
          "GMR": 81796,
          "1G": 95647,
          "3BG": 102640,
          "2BG": 133310
        },
        "round2": {
          "GM": 80425,
          "2AG": 140989,
          "3AG": 108574,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 88654,
          "GMR": 97469,
          "1G": 111770,
          "3BG": 115153,
          "2BG": 150442
        },
        "history": {
          "2023": 62942,
          "2024": 66438,
          "2025": 69935
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 103284,
          "2AG": 185911,
          "3AG": 139433,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 67135,
          "GMK": 117262,
          "GMR": 121628,
          "1G": 141827,
          "3BG": 151131,
          "2BG": 201851
        },
        "round2": {
          "GM": 118777,
          "2AG": 200000,
          "3AG": 160348,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 137583,
          "GMR": 144116,
          "1G": 159070,
          "3BG": 170524,
          "2BG": 213723
        },
        "history": {
          "2023": 92956,
          "2024": 98120,
          "2025": 103284
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 175139,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 113840,
          "GMK": 201695,
          "GMR": 201506,
          "1G": 187974,
          "3BG": 221763,
          "2BG": 217093
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 226295,
          "GMR": 240660,
          "1G": 198360,
          "3BG": 219644,
          "2BG": 211173
        },
        "history": {
          "2023": 157625,
          "2024": 166382,
          "2025": 175139
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 228231,
          "GMR": 234187,
          "1G": 194532,
          "3BG": 213143,
          "2BG": 212814
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 222328,
          "GMR": 230674,
          "1G": 199192,
          "3BG": 210656,
          "2BG": 220369
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 224297,
          "GMR": 230457,
          "1G": 195926,
          "3BG": 220527,
          "2BG": 215849
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 231757,
          "GMR": 230567,
          "1G": 198836,
          "3BG": 216661,
          "2BG": 214479
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E094",
    "code": "E094",
    "name": "Anjuman Institute of Tech & Mgmt",
    "location": "Bhatkal",
    "established": 1980,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.3 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,18,568 / yr",
    "campusSize": "50 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://aitmbhatkal.ac.in",
    "phone": "080-8410507",
    "email": "info@aitmbhatkal.ac.in",
    "image": "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 42951,
          "2AG": 77312,
          "3AG": 57984,
          "SCG": 193280,
          "STG": 200000,
          "SNQ": 27918,
          "GMK": 48993,
          "GMR": 51854,
          "1G": 61903,
          "3BG": 61242,
          "2BG": 84433
        },
        "round2": {
          "GM": 49394,
          "2AG": 86589,
          "3AG": 66682,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 56663,
          "GMR": 56985,
          "1G": 67550,
          "3BG": 70329,
          "2BG": 93609
        },
        "history": {
          "2023": 38656,
          "2024": 40803,
          "2025": 42951
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 51729,
          "2AG": 93112,
          "3AG": 69834,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 33624,
          "GMK": 58572,
          "GMR": 59637,
          "1G": 73503,
          "3BG": 74302,
          "2BG": 101527
        },
        "round2": {
          "GM": 59488,
          "2AG": 104285,
          "3AG": 80309,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 65705,
          "GMR": 68710,
          "1G": 80521,
          "3BG": 86498,
          "2BG": 111056
        },
        "history": {
          "2023": 46556,
          "2024": 49143,
          "2025": 51729
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 53202,
          "2AG": 95764,
          "3AG": 71823,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 34581,
          "GMK": 61581,
          "GMR": 64267,
          "1G": 75617,
          "3BG": 76818,
          "2BG": 103629
        },
        "round2": {
          "GM": 61182,
          "2AG": 107256,
          "3AG": 82596,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 67175,
          "GMR": 73193,
          "1G": 85514,
          "3BG": 87501,
          "2BG": 118274
        },
        "history": {
          "2023": 47882,
          "2024": 50542,
          "2025": 53202
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 72618,
          "2AG": 130712,
          "3AG": 98034,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 47202,
          "GMK": 83290,
          "GMR": 83148,
          "1G": 100210,
          "3BG": 104267,
          "2BG": 141140
        },
        "round2": {
          "GM": 83511,
          "2AG": 146397,
          "3AG": 112739,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 91769,
          "GMR": 100128,
          "1G": 117692,
          "3BG": 121760,
          "2BG": 161454
        },
        "history": {
          "2023": 65356,
          "2024": 68987,
          "2025": 72618
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 125109,
          "2AG": 200000,
          "3AG": 168897,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 81321,
          "GMK": 141172,
          "GMR": 147322,
          "1G": 164327,
          "3BG": 181030,
          "2BG": 219555
        },
        "round2": {
          "GM": 143875,
          "2AG": 200000,
          "3AG": 194232,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 161999,
          "GMR": 174246,
          "1G": 174281,
          "3BG": 209831,
          "2BG": 210534
        },
        "history": {
          "2023": 112598,
          "2024": 118854,
          "2025": 125109
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 224467,
          "GMR": 241773,
          "1G": 197422,
          "3BG": 219961,
          "2BG": 213736
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 225729,
          "GMR": 229660,
          "1G": 202458,
          "3BG": 213684,
          "2BG": 212679
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 223963,
          "GMR": 232751,
          "1G": 205559,
          "3BG": 212079,
          "2BG": 212260
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 232125,
          "GMR": 229282,
          "1G": 200421,
          "3BG": 214470,
          "2BG": 217786
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E130",
    "code": "E130",
    "name": "Government Engineering College Chamarajanagar",
    "location": "Chamarajanagar",
    "established": 2007,
    "type": "State Government",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.5 LPA",
    "highestPackage": "10.0 LPA",
    "feeGovt": "₹45,000 / yr",
    "feeManagement": "N/A (Govt Seats Only)",
    "campusSize": "10 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "State Scholarships Cell",
      "NSS/NCC Unit"
    ],
    "website": "https://geccnagar.ac.in",
    "phone": "080-3821069",
    "email": "info@geccnagar.ac.in",
    "image": "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 27796,
          "2AG": 50033,
          "3AG": 37525,
          "SCG": 125082,
          "STG": 138980,
          "SNQ": 18067,
          "GMK": 32293,
          "GMR": 33521,
          "1G": 39542,
          "3BG": 41512,
          "2BG": 55146
        },
        "round2": {
          "GM": 31965,
          "2AG": 56037,
          "3AG": 43154,
          "SCG": 137590,
          "STG": 152878,
          "GMK": 35120,
          "GMR": 36963,
          "1G": 43162,
          "3BG": 45628,
          "2BG": 60209
        },
        "history": {
          "2023": 25016,
          "2024": 26406,
          "2025": 27796
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 35395,
          "2AG": 63711,
          "3AG": 47783,
          "SCG": 159278,
          "STG": 176975,
          "SNQ": 23007,
          "GMK": 40327,
          "GMR": 42662,
          "1G": 49327,
          "3BG": 50611,
          "2BG": 70198
        },
        "round2": {
          "GM": 40704,
          "2AG": 71356,
          "3AG": 54950,
          "SCG": 175206,
          "STG": 194673,
          "GMK": 46425,
          "GMR": 47846,
          "1G": 55677,
          "3BG": 60531,
          "2BG": 77787
        },
        "history": {
          "2023": 31856,
          "2024": 33625,
          "2025": 35395
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 35143,
          "2AG": 63257,
          "3AG": 47443,
          "SCG": 158144,
          "STG": 175715,
          "SNQ": 22843,
          "GMK": 38633,
          "GMR": 41509,
          "1G": 47997,
          "3BG": 50347,
          "2BG": 67974
        },
        "round2": {
          "GM": 40414,
          "2AG": 70848,
          "3AG": 54559,
          "SCG": 173958,
          "STG": 193287,
          "GMK": 45782,
          "GMR": 48712,
          "1G": 56505,
          "3BG": 59616,
          "2BG": 77362
        },
        "history": {
          "2023": 31629,
          "2024": 33386,
          "2025": 35143
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 51820,
          "2AG": 93276,
          "3AG": 69957,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 33683,
          "GMK": 57437,
          "GMR": 60694,
          "1G": 74236,
          "3BG": 75847,
          "2BG": 100522
        },
        "round2": {
          "GM": 59593,
          "2AG": 104469,
          "3AG": 80451,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 66968,
          "GMR": 70768,
          "1G": 79793,
          "3BG": 85789,
          "2BG": 111349
        },
        "history": {
          "2023": 46638,
          "2024": 49229,
          "2025": 51820
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 88395,
          "2AG": 159111,
          "3AG": 119333,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 57457,
          "GMK": 101437,
          "GMR": 103909,
          "1G": 121249,
          "3BG": 125914,
          "2BG": 171244
        },
        "round2": {
          "GM": 101654,
          "2AG": 178204,
          "3AG": 137233,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 116799,
          "GMR": 117670,
          "1G": 135843,
          "3BG": 147786,
          "2BG": 193091
        },
        "history": {
          "2023": 79556,
          "2024": 83975,
          "2025": 88395
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 148676,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 96639,
          "GMK": 169510,
          "GMR": 173208,
          "1G": 173391,
          "3BG": 217641,
          "2BG": 222203
        },
        "round2": {
          "GM": 170977,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 198194,
          "GMR": 200444,
          "1G": 190519,
          "3BG": 220278,
          "2BG": 220255
        },
        "history": {
          "2023": 133808,
          "2024": 141242,
          "2025": 148676
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 166945,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 108514,
          "GMK": 185184,
          "GMR": 199759,
          "1G": 179935,
          "3BG": 220507,
          "2BG": 217509
        },
        "round2": {
          "GM": 191987,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 214251,
          "GMR": 221610,
          "1G": 201055,
          "3BG": 222340,
          "2BG": 212223
        },
        "history": {
          "2023": 150251,
          "2024": 158598,
          "2025": 166945
        }
      }
    ]
  },
  {
    "id": "E131",
    "code": "E131",
    "name": "Adichunchanagiri Institute of Technology",
    "location": "Chikmagalur",
    "established": 1980,
    "type": "Private",
    "nirf": null,
    "naac": "A",
    "avgPackage": "5.3 LPA",
    "highestPackage": "18.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,08,126 / yr",
    "campusSize": "40 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://aitckm.in",
    "phone": "080-2406772",
    "email": "info@aitckm.in",
    "image": "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 22845,
          "2AG": 41121,
          "3AG": 30841,
          "SCG": 102803,
          "STG": 114225,
          "SNQ": 14849,
          "GMK": 25828,
          "GMR": 26545,
          "1G": 31165,
          "3BG": 33758,
          "2BG": 45552
        },
        "round2": {
          "GM": 26272,
          "2AG": 46056,
          "3AG": 35467,
          "SCG": 113083,
          "STG": 125648,
          "GMK": 29108,
          "GMR": 31470,
          "1G": 35417,
          "3BG": 37639,
          "2BG": 49302
        },
        "history": {
          "2023": 20561,
          "2024": 21703,
          "2025": 22845
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 26442,
          "2AG": 47596,
          "3AG": 35697,
          "SCG": 118989,
          "STG": 132210,
          "SNQ": 17187,
          "GMK": 29266,
          "GMR": 31119,
          "1G": 36342,
          "3BG": 38759,
          "2BG": 52915
        },
        "round2": {
          "GM": 30408,
          "2AG": 53308,
          "3AG": 41052,
          "SCG": 130888,
          "STG": 145431,
          "GMK": 34784,
          "GMR": 36370,
          "1G": 43003,
          "3BG": 43762,
          "2BG": 57518
        },
        "history": {
          "2023": 23798,
          "2024": 25120,
          "2025": 26442
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 27734,
          "2AG": 49921,
          "3AG": 37441,
          "SCG": 124803,
          "STG": 138670,
          "SNQ": 18027,
          "GMK": 32044,
          "GMR": 33349,
          "1G": 38512,
          "3BG": 41591,
          "2BG": 54637
        },
        "round2": {
          "GM": 31894,
          "2AG": 55912,
          "3AG": 43057,
          "SCG": 137283,
          "STG": 152537,
          "GMK": 36291,
          "GMR": 38022,
          "1G": 42597,
          "3BG": 45322,
          "2BG": 61333
        },
        "history": {
          "2023": 24961,
          "2024": 26347,
          "2025": 27734
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 38568,
          "2AG": 69422,
          "3AG": 52067,
          "SCG": 173556,
          "STG": 192840,
          "SNQ": 25069,
          "GMK": 42751,
          "GMR": 46395,
          "1G": 55152,
          "3BG": 57753,
          "2BG": 73816
        },
        "round2": {
          "GM": 44353,
          "2AG": 77753,
          "3AG": 59877,
          "SCG": 190912,
          "STG": 200000,
          "GMK": 51377,
          "GMR": 53780,
          "1G": 59312,
          "3BG": 63830,
          "2BG": 85169
        },
        "history": {
          "2023": 34711,
          "2024": 36640,
          "2025": 38568
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 66116,
          "2AG": 119009,
          "3AG": 89257,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 42975,
          "GMK": 74798,
          "GMR": 78483,
          "1G": 91378,
          "3BG": 98210,
          "2BG": 130975
        },
        "round2": {
          "GM": 76033,
          "2AG": 133290,
          "3AG": 102646,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 87384,
          "GMR": 90530,
          "1G": 105345,
          "3BG": 108665,
          "2BG": 145934
        },
        "history": {
          "2023": 59504,
          "2024": 62810,
          "2025": 66116
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 108225,
          "2AG": 194805,
          "3AG": 146104,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 70346,
          "GMK": 120287,
          "GMR": 125426,
          "1G": 149262,
          "3BG": 160407,
          "2BG": 211778
        },
        "round2": {
          "GM": 124459,
          "2AG": 200000,
          "3AG": 168020,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 138511,
          "GMR": 148629,
          "1G": 165774,
          "3BG": 182493,
          "2BG": 215220
        },
        "history": {
          "2023": 97403,
          "2024": 102814,
          "2025": 108225
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 137558,
          "2AG": 200000,
          "3AG": 185703,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 89413,
          "GMK": 159652,
          "GMR": 164843,
          "1G": 170190,
          "3BG": 195327,
          "2BG": 209682
        },
        "round2": {
          "GM": 158192,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 179193,
          "GMR": 192041,
          "1G": 180097,
          "3BG": 214412,
          "2BG": 217824
        },
        "history": {
          "2023": 123802,
          "2024": 130680,
          "2025": 137558
        }
      }
    ]
  },
  {
    "id": "E134",
    "code": "E134",
    "name": "C. Byregowda Institute of Technology",
    "location": "Kolar",
    "established": 2009,
    "type": "Private",
    "nirf": null,
    "naac": "B",
    "avgPackage": "4.2 LPA",
    "highestPackage": "12.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,40,186 / yr",
    "campusSize": "18 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://cbitkolar.edu.in",
    "phone": "080-9906262",
    "email": "info@cbitkolar.edu.in",
    "image": "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 42111,
          "2AG": 75800,
          "3AG": 56850,
          "SCG": 189500,
          "STG": 200000,
          "SNQ": 27372,
          "GMK": 48477,
          "GMR": 48491,
          "1G": 58421,
          "3BG": 61773,
          "2BG": 84138
        },
        "round2": {
          "GM": 48428,
          "2AG": 84896,
          "3AG": 65377,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 53317,
          "GMR": 55995,
          "1G": 65108,
          "3BG": 70576,
          "2BG": 94316
        },
        "history": {
          "2023": 37900,
          "2024": 40005,
          "2025": 42111
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 53006,
          "2AG": 95411,
          "3AG": 71558,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 34454,
          "GMK": 61524,
          "GMR": 61006,
          "1G": 75017,
          "3BG": 77948,
          "2BG": 104196
        },
        "round2": {
          "GM": 60957,
          "2AG": 106860,
          "3AG": 82292,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 70680,
          "GMR": 70200,
          "1G": 82684,
          "3BG": 88836,
          "2BG": 112665
        },
        "history": {
          "2023": 47705,
          "2024": 50356,
          "2025": 53006
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 56975,
          "2AG": 102555,
          "3AG": 76916,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 37034,
          "GMK": 63400,
          "GMR": 68955,
          "1G": 79229,
          "3BG": 82299,
          "2BG": 113922
        },
        "round2": {
          "GM": 65521,
          "2AG": 114862,
          "3AG": 88453,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 74514,
          "GMR": 78758,
          "1G": 89054,
          "3BG": 97674,
          "2BG": 121581
        },
        "history": {
          "2023": 51278,
          "2024": 54126,
          "2025": 56975
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 82108,
          "2AG": 147794,
          "3AG": 110846,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 53370,
          "GMK": 93903,
          "GMR": 95238,
          "1G": 112557,
          "3BG": 122294,
          "2BG": 158246
        },
        "round2": {
          "GM": 94424,
          "2AG": 165529,
          "3AG": 127473,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 104815,
          "GMR": 109817,
          "1G": 132421,
          "3BG": 134164,
          "2BG": 180171
        },
        "history": {
          "2023": 73897,
          "2024": 78003,
          "2025": 82108
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 128074,
          "2AG": 200000,
          "3AG": 172900,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 83248,
          "GMK": 141738,
          "GMR": 152947,
          "1G": 159978,
          "3BG": 183897,
          "2BG": 214430
        },
        "round2": {
          "GM": 147285,
          "2AG": 200000,
          "3AG": 198835,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 169738,
          "GMR": 175806,
          "1G": 169631,
          "3BG": 218653,
          "2BG": 212086
        },
        "history": {
          "2023": 115267,
          "2024": 121670,
          "2025": 128074
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 220200,
          "GMR": 233467,
          "1G": 199228,
          "3BG": 213156,
          "2BG": 218621
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 229811,
          "GMR": 231693,
          "1G": 200132,
          "3BG": 217829,
          "2BG": 219513
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 130000,
          "GMK": 221743,
          "GMR": 240141,
          "1G": 195972,
          "3BG": 221605,
          "2BG": 216742
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 222773,
          "GMR": 233822,
          "1G": 195152,
          "3BG": 215903,
          "2BG": 216114
        },
        "history": {
          "2023": 180000,
          "2024": 190000,
          "2025": 200000
        }
      }
    ]
  },
  {
    "id": "E136",
    "code": "E136",
    "name": "Nagarjuna College of Engineering",
    "location": "Chikkaballapur",
    "established": 2001,
    "type": "Autonomous / Private",
    "nirf": null,
    "naac": "A+",
    "avgPackage": "5.8 LPA",
    "highestPackage": "22.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,77,819 / yr",
    "campusSize": "100 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://ncet.co.in",
    "phone": "080-3970536",
    "email": "info@ncet.co.in",
    "image": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 18116,
          "2AG": 32609,
          "3AG": 24457,
          "SCG": 81522,
          "STG": 90580,
          "SNQ": 11775,
          "GMK": 20761,
          "GMR": 20802,
          "1G": 24774,
          "3BG": 26990,
          "2BG": 35267
        },
        "round2": {
          "GM": 20833,
          "2AG": 36522,
          "3AG": 28126,
          "SCG": 89674,
          "STG": 99638,
          "GMK": 22951,
          "GMR": 24572,
          "1G": 28852,
          "3BG": 30635,
          "2BG": 40564
        },
        "history": {
          "2023": 16304,
          "2024": 17210,
          "2025": 18116
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 23797,
          "2AG": 42835,
          "3AG": 32126,
          "SCG": 107087,
          "STG": 118985,
          "SNQ": 15468,
          "GMK": 26371,
          "GMR": 27703,
          "1G": 32908,
          "3BG": 35035,
          "2BG": 47234
        },
        "round2": {
          "GM": 27367,
          "2AG": 47975,
          "3AG": 36945,
          "SCG": 117796,
          "STG": 130884,
          "GMK": 31851,
          "GMR": 32209,
          "1G": 37966,
          "3BG": 40461,
          "2BG": 51706
        },
        "history": {
          "2023": 21417,
          "2024": 22607,
          "2025": 23797
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 22597,
          "2AG": 40675,
          "3AG": 30506,
          "SCG": 101687,
          "STG": 112985,
          "SNQ": 14688,
          "GMK": 25013,
          "GMR": 27138,
          "1G": 32472,
          "3BG": 32341,
          "2BG": 44271
        },
        "round2": {
          "GM": 25987,
          "2AG": 45556,
          "3AG": 35082,
          "SCG": 111856,
          "STG": 124284,
          "GMK": 30160,
          "GMR": 30033,
          "1G": 36583,
          "3BG": 38008,
          "2BG": 49172
        },
        "history": {
          "2023": 20337,
          "2024": 21467,
          "2025": 22597
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 35489,
          "2AG": 63880,
          "3AG": 47910,
          "SCG": 159701,
          "STG": 177445,
          "SNQ": 23068,
          "GMK": 38920,
          "GMR": 42629,
          "1G": 49715,
          "3BG": 51550,
          "2BG": 70874
        },
        "round2": {
          "GM": 40812,
          "2AG": 71546,
          "3AG": 55096,
          "SCG": 175671,
          "STG": 195190,
          "GMK": 45586,
          "GMR": 48225,
          "1G": 57388,
          "3BG": 61196,
          "2BG": 78413
        },
        "history": {
          "2023": 31940,
          "2024": 33715,
          "2025": 35489
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 59630,
          "2AG": 107334,
          "3AG": 80501,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 38760,
          "GMK": 66380,
          "GMR": 70847,
          "1G": 83405,
          "3BG": 87365,
          "2BG": 114567
        },
        "round2": {
          "GM": 68575,
          "2AG": 120214,
          "3AG": 92576,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 77283,
          "GMR": 82768,
          "1G": 93711,
          "3BG": 98174,
          "2BG": 129228
        },
        "history": {
          "2023": 53667,
          "2024": 56649,
          "2025": 59630
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 98367,
          "2AG": 177061,
          "3AG": 132795,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63939,
          "GMK": 113339,
          "GMR": 113465,
          "1G": 136728,
          "3BG": 141127,
          "2BG": 187752
        },
        "round2": {
          "GM": 113122,
          "2AG": 198308,
          "3AG": 152714,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 126904,
          "GMR": 131595,
          "1G": 152850,
          "3BG": 160895,
          "2BG": 208046
        },
        "history": {
          "2023": 88530,
          "2024": 93449,
          "2025": 98367
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 118748,
          "2AG": 200000,
          "3AG": 160310,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 77186,
          "GMK": 134408,
          "GMR": 138371,
          "1G": 161427,
          "3BG": 176019,
          "2BG": 216244
        },
        "round2": {
          "GM": 136560,
          "2AG": 200000,
          "3AG": 184357,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 155296,
          "GMR": 157581,
          "1G": 168310,
          "3BG": 193729,
          "2BG": 219788
        },
        "history": {
          "2023": 106873,
          "2024": 112811,
          "2025": 118748
        }
      }
    ]
  },
  {
    "id": "E124",
    "code": "E124",
    "name": "Proudadevaraya Institute of Technology",
    "location": "Hosapete",
    "established": 1997,
    "type": "Private",
    "nirf": null,
    "naac": "B++",
    "avgPackage": "4.8 LPA",
    "highestPackage": "14.0 LPA",
    "feeGovt": "₹1,07,840 / yr",
    "feeManagement": "₹3,74,967 / yr",
    "campusSize": "20 Acres",
    "facilities": [
      "Library",
      "Hostel",
      "Computer Labs",
      "Sports Ground",
      "Seminar Hall",
      "Wi-Fi Campus",
      "Placement Cell",
      "Advanced Seminar Halls"
    ],
    "website": "https://pdithsp.org",
    "phone": "080-2950743",
    "email": "info@pdithsp.org",
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    "cutoffs": [
      {
        "branch": "CS",
        "round1": {
          "GM": 31663,
          "2AG": 56993,
          "3AG": 42745,
          "SCG": 142484,
          "STG": 158315,
          "SNQ": 20581,
          "GMK": 34872,
          "GMR": 37466,
          "1G": 44842,
          "3BG": 46847,
          "2BG": 63137
        },
        "round2": {
          "GM": 36412,
          "2AG": 63832,
          "3AG": 49157,
          "SCG": 156732,
          "STG": 174147,
          "GMK": 42287,
          "GMR": 42893,
          "1G": 50878,
          "3BG": 51571,
          "2BG": 70041
        },
        "history": {
          "2023": 28497,
          "2024": 30080,
          "2025": 31663
        }
      },
      {
        "branch": "IS",
        "round1": {
          "GM": 38259,
          "2AG": 68866,
          "3AG": 51650,
          "SCG": 172166,
          "STG": 191295,
          "SNQ": 24868,
          "GMK": 43381,
          "GMR": 44337,
          "1G": 52721,
          "3BG": 55156,
          "2BG": 75732
        },
        "round2": {
          "GM": 43998,
          "2AG": 77130,
          "3AG": 59397,
          "SCG": 189383,
          "STG": 200000,
          "GMK": 48401,
          "GMR": 53466,
          "1G": 60155,
          "3BG": 65588,
          "2BG": 84543
        },
        "history": {
          "2023": 34433,
          "2024": 36346,
          "2025": 38259
        }
      },
      {
        "branch": "AI",
        "round1": {
          "GM": 40469,
          "2AG": 72844,
          "3AG": 54633,
          "SCG": 182111,
          "STG": 200000,
          "SNQ": 26305,
          "GMK": 45557,
          "GMR": 47742,
          "1G": 57016,
          "3BG": 60221,
          "2BG": 79170
        },
        "round2": {
          "GM": 46539,
          "2AG": 81585,
          "3AG": 62828,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 51453,
          "GMR": 54006,
          "1G": 65689,
          "3BG": 68358,
          "2BG": 87793
        },
        "history": {
          "2023": 36422,
          "2024": 38446,
          "2025": 40469
        }
      },
      {
        "branch": "EC",
        "round1": {
          "GM": 61132,
          "2AG": 110038,
          "3AG": 82528,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 39736,
          "GMK": 68838,
          "GMR": 73481,
          "1G": 87566,
          "3BG": 87901,
          "2BG": 119613
        },
        "round2": {
          "GM": 70302,
          "2AG": 123243,
          "3AG": 94907,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 77298,
          "GMR": 81881,
          "1G": 97235,
          "3BG": 104204,
          "2BG": 131791
        },
        "history": {
          "2023": 55019,
          "2024": 58075,
          "2025": 61132
        }
      },
      {
        "branch": "EE",
        "round1": {
          "GM": 97819,
          "2AG": 176074,
          "3AG": 132056,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 63582,
          "GMK": 112777,
          "GMR": 113791,
          "1G": 139150,
          "3BG": 141955,
          "2BG": 187909
        },
        "round2": {
          "GM": 112492,
          "2AG": 197203,
          "3AG": 151864,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 126972,
          "GMR": 135737,
          "1G": 151340,
          "3BG": 167702,
          "2BG": 215281
        },
        "history": {
          "2023": 88037,
          "2024": 92928,
          "2025": 97819
        }
      },
      {
        "branch": "ME",
        "round1": {
          "GM": 171857,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 111707,
          "GMK": 193750,
          "GMR": 208174,
          "1G": 187157,
          "3BG": 221524,
          "2BG": 211635
        },
        "round2": {
          "GM": 197636,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 223827,
          "GMR": 239919,
          "1G": 202097,
          "3BG": 210223,
          "2BG": 211914
        },
        "history": {
          "2023": 154671,
          "2024": 163264,
          "2025": 171857
        }
      },
      {
        "branch": "CV",
        "round1": {
          "GM": 196330,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "SNQ": 127615,
          "GMK": 225534,
          "GMR": 234403,
          "1G": 194335,
          "3BG": 215566,
          "2BG": 215704
        },
        "round2": {
          "GM": 200000,
          "2AG": 200000,
          "3AG": 200000,
          "SCG": 200000,
          "STG": 200000,
          "GMK": 228640,
          "GMR": 236851,
          "1G": 200315,
          "3BG": 219606,
          "2BG": 217711
        },
        "history": {
          "2023": 176697,
          "2024": 186514,
          "2025": 196330
        }
      }
    ]
  }
];
