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
  ]
};
