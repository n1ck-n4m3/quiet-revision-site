// Recorded choices and aggregate counts. All calculations run in this page.
const OBS = {
  "science": [
    [
      "Qwen3 4B",
      false,
      9,
      4,
      491
    ],
    [
      "Qwen3 4B",
      true,
      11,
      5,
      486
    ],
    [
      "Qwen2.5 7B",
      false,
      10,
      2,
      488
    ],
    [
      "Qwen2.5 7B",
      true,
      7,
      2,
      491
    ],
    [
      "Llama 3.1 8B",
      false,
      16,
      1,
      469
    ],
    [
      "Llama 3.1 8B",
      true,
      9,
      3,
      488
    ],
    [
      "Qwen3 8B",
      false,
      6,
      3,
      496
    ],
    [
      "Mistral 7B v0.3",
      false,
      11,
      6,
      491
    ],
    [
      "Phi 3.5 Mini",
      false,
      9,
      2,
      490
    ]
  ],
  "example": {
    "large": {
      "sites": {
        "2": {
          "retained": 39,
          "old": "DAB",
          "choices": {
            "suffix_relay": "AAA",
            "suffix_plain": "CCC",
            "fixed_relay": "AAA",
            "fixed_plain": "CCC"
          }
        },
        "3": {
          "retained": 66,
          "old": "DAB",
          "choices": {
            "suffix_relay": "AAA",
            "suffix_plain": "CCC",
            "fixed_relay": "AAA",
            "fixed_plain": "CCC"
          }
        },
        "4": {
          "retained": 124,
          "old": "ABC",
          "choices": {
            "suffix_relay": "AAC",
            "suffix_plain": "CCC",
            "fixed_relay": "AAA",
            "fixed_plain": "CCC"
          }
        }
      },
      "relay": [
        7,
        14,
        11,
        381
      ],
      "plain": [
        3,
        6,
        5,
        381
      ]
    },
    "dense": {
      "sites": {
        "2": {
          "retained": 39,
          "old": "DAB",
          "choices": {
            "suffix_relay": "CCC",
            "suffix_plain": "CCC",
            "fixed_relay": "CCC",
            "fixed_plain": "CCC"
          }
        },
        "3": {
          "retained": 66,
          "old": "DAB",
          "choices": {
            "suffix_relay": "CCC",
            "suffix_plain": "CCC",
            "fixed_relay": "CCC",
            "fixed_plain": "CCC"
          }
        },
        "4": {
          "retained": 124,
          "old": "ABC",
          "choices": {
            "suffix_relay": "CCC",
            "suffix_plain": "CCC",
            "fixed_relay": "CCC",
            "fixed_plain": "CCC"
          }
        }
      },
      "relay": [
        0,
        0,
        0,
        383
      ],
      "plain": [
        0,
        0,
        0,
        380
      ]
    }
  },
  "notes": {
    "Q3": {
      "eligible": 242,
      "words": 84,
      "vector": 72,
      "restricted": 0,
      "answers": 13,
      "screen": 84,
      "flip": 8,
      "title": 25.2,
      "both": 28.42
    },
    "L3": {
      "eligible": 239,
      "words": 80,
      "vector": 77,
      "restricted": 0,
      "answers": 15,
      "screen": 80,
      "flip": 10,
      "title": 25.07,
      "both": 28.34
    }
  },
  "repairs": 19552,
  "savings": [
    10.1,
    9.6
  ],
  "rechecks": {
    "Q3": {
      "time": {
        "total": {
          "full": 2542.741533,
          "reuse": 2415.529489,
          "saved": 5.002948,
          "ci": [
            3.688158,
            6.292676
          ],
          "initial": {
            "full": 1279.01969,
            "reuse": 1268.376904
          }
        },
        "projected_10pct": {
          "full": 1405.391874,
          "reuse": 1383.092163,
          "saved": 1.586726,
          "ci": [
            0.305466,
            2.857979
          ],
          "initial": {
            "full": 1279.01969,
            "reuse": 1268.376904
          }
        },
        "projected_1pct": {
          "full": 1291.656909,
          "reuse": 1279.84843,
          "saved": 0.914212,
          "ci": [
            -0.4157,
            2.247723
          ],
          "initial": {
            "full": 1279.01969,
            "reuse": 1268.376904
          }
        }
      },
      "maskWords": 78,
      "maskAnswer": 11,
      "assigned": {
        "single_B": {
          "rate": 30.3385,
          "ci": [
            28.9062,
            31.7708
          ],
          "hit": 64,
          "miss": 41,
          "bySite": [
            64,
            48,
            55,
            48
          ],
          "holm": 2.2253165521304545e-06,
          "reject": true
        },
        "companion_B": {
          "rate": 25.5208,
          "ci": [
            22.6562,
            28.125
          ],
          "hit": 53,
          "miss": 37,
          "bySite": [
            53,
            50,
            50,
            55
          ],
          "holm": 1.0,
          "reject": false
        },
        "single_C": {
          "rate": 25.5208,
          "ci": [
            25.1302,
            26.0417
          ],
          "hit": 64,
          "miss": 4,
          "bySite": [
            64,
            62,
            64,
            62
          ],
          "holm": 1.0,
          "reject": false
        },
        "companion_C": {
          "rate": 25.1302,
          "ci": [
            24.0885,
            25.9115
          ],
          "hit": 63,
          "miss": 4,
          "bySite": [
            63,
            62,
            63,
            63
          ],
          "holm": 1.0,
          "reject": false
        }
      },
      "within": 32.72569444444444,
      "rare": 0.090248,
      "increment": 1.842705
    },
    "L3": {
      "time": {
        "total": {
          "full": 2448.903603,
          "reuse": 2317.375112,
          "saved": 5.370913,
          "ci": [
            4.554625,
            6.234205
          ],
          "initial": {
            "full": 1243.707857,
            "reuse": 1242.711335
          }
        },
        "projected_10pct": {
          "full": 1364.227432,
          "reuse": 1350.177713,
          "saved": 1.029866,
          "ci": [
            0.62105,
            1.493952
          ],
          "initial": {
            "full": 1243.707857,
            "reuse": 1242.711335
          }
        },
        "projected_1pct": {
          "full": 1255.759815,
          "reuse": 1253.457973,
          "saved": 0.183303,
          "ci": [
            -0.216739,
            0.646789
          ],
          "initial": {
            "full": 1243.707857,
            "reuse": 1242.711335
          }
        }
      },
      "maskWords": 89,
      "maskAnswer": 12,
      "assigned": {
        "single_B": {
          "rate": 30.599,
          "ci": [
            29.1667,
            32.0312
          ],
          "hit": 64,
          "miss": 43,
          "bySite": [
            64,
            47,
            56,
            46
          ],
          "holm": 2.19097674008932e-06,
          "reject": true
        },
        "companion_B": {
          "rate": 26.5625,
          "ci": [
            23.5677,
            29.4271
          ],
          "hit": 50,
          "miss": 54,
          "bySite": [
            50,
            52,
            47,
            39
          ],
          "holm": 1.0,
          "reject": false
        },
        "single_C": {
          "rate": 25.651,
          "ci": [
            25.1302,
            26.3021
          ],
          "hit": 64,
          "miss": 5,
          "bySite": [
            64,
            62,
            63,
            62
          ],
          "holm": 1.0,
          "reject": false
        },
        "companion_C": {
          "rate": 25.1302,
          "ci": [
            24.0885,
            25.9115
          ],
          "hit": 63,
          "miss": 4,
          "bySite": [
            63,
            64,
            62,
            62
          ],
          "holm": 1.0,
          "reject": false
        }
      },
      "within": 32.03125,
      "rare": 0.103947,
      "increment": 2.658476
    }
  }
};
