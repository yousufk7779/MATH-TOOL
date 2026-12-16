import { ChapterContent } from "../types";

export const c8Math7: ChapterContent = {
  id: "c8-math-7",
  number: 7,
  title: "Cubes and Cube Roots",
  introduction:
    "Cubes and Cube Roots are central concepts in arithmetic, geometry, and 3D spatial mensuration. In this chapter, we explore the properties of perfect cubes, unit digit patterns, Hardy-Ramanujan numbers, prime factorisation triplets, finding smallest multipliers or divisors to make cubes, and extracting cube roots via Prime Factorisation and the Estimation method.",
  definitions: [
    {
      term: "Cube Number (Perfect Cube)",
      description:
        "A natural number m that can be expressed as n<sup>3</sup>, where n is also a natural number (e.g., 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000...).",
    },
    {
      term: "Cube Root (&#8731;)",
      description:
        "The inverse operation of finding a cube. If a<sup>3</sup> = b, then the cube root of b is a, denoted as &#8731;b = a.",
    },
    {
      term: "Hardy-Ramanujan Number (1729)",
      description:
        "The smallest natural number that can be expressed as the sum of two cubes in two different ways: 1729 = 12<sup>3</sup> + 1<sup>3</sup> = 10<sup>3</sup> + 9<sup>3</sup>.",
    },
    {
      term: "Prime Factor Triplet Rule",
      description:
        "In the prime factorisation of any perfect cube, each prime factor appears in triplets of three identical factors: a<sup>3</sup> = (p &times; p &times; p) &times; (q &times; q &times; q)...",
    },
  ],
  keyPoints: [
    "Cubes of even numbers are always even, and cubes of odd numbers are always odd.",
    "A perfect cube ending in zeroes must end in a multiple of 3 zeroes (3, 6, 9 zeroes...).",
    "Numbers ending in 0, 1, 4, 5, 6, 9 have cubes ending in the exact same unit digit.",
    "Numbers ending in 2 have cubes ending in 8 (and vice-versa).",
    "Numbers ending in 3 have cubes ending in 7 (and vice-versa).",
    "Every cube n<sup>3</sup> is equal to the sum of n consecutive odd natural numbers.",
    "The cube of a 2-digit number contains between 4 and 6 digits.",
    "Cube roots of large perfect cubes can be quickly found using the two-group Estimation Method.",
  ],
  formulas: [
    {
      name: "Volume of a Cube",
      formula: "Volume = side<sup>3</sup> = a<sup>3</sup>",
    },
    {
      name: "Cube Root Definition",
      formula: "If a<sup>3</sup> = b &rArr; &#8731;b = a",
    },
    {
      name: "Cube of Fraction",
      formula: "(a / b)<sup>3</sup> = a<sup>3</sup> / b<sup>3</sup>",
    },
    {
      name: "Cube Root of Product",
      formula: "&#8731;(a &times; b) = &#8731;a &times; &#8731;b",
    },
  ],
  crux: [],
  exercises: [
    { id: "ex7-1", name: "Exercise 7.1", questions: [] },
    { id: "ex7-2", name: "Exercise 7.2", questions: [] },
  ],
  examples: [],
  mcqs: [
  {
    "id": "c8-m7-q1",
    "question": "Which of the following is a perfect cube?",
    "options": [
      "A):   100",
      "B):   128",
      "C):   216",
      "D):   72"
    ],
    "correctAnswer": "C",
    "explanation": "216 = 2³ × 3³ = 6³, so 216 is a perfect cube."
  },
  {
    "id": "c8-m7-q2",
    "question": "What is the unit digit of the cube of 27?",
    "options": [
      "A):   3",
      "B):   7",
      "C):   9",
      "D):   1"
    ],
    "correctAnswer": "A",
    "explanation": "27 ends in 7 and 7³ = 343, so the cube of 27 ends in 3."
  },
  {
    "id": "c8-m7-q3",
    "question": "The cube of an even natural number is always:",
    "options": [
      "A):   An odd number",
      "B):   An even number",
      "C):   A negative number",
      "D):   A prime number"
    ],
    "correctAnswer": "B",
    "explanation": "The cube of an even number is even, e.g. 2³ = 8 and 4³ = 64."
  },
  {
    "id": "c8-m7-q4",
    "question": "What is the smallest natural number by which 243 must be multiplied to make it a perfect cube?",
    "options": [
      "A):   2",
      "B):   3",
      "C):   5",
      "D):   9"
    ],
    "correctAnswer": "B",
    "explanation": "243 = 3 × 3 × 3 × 3 × 3 needs one more 3, so 243 × 3 = 729 = 9³."
  },
  {
    "id": "c8-m7-q5",
    "question": "What is the smallest number by which 81 must be divided to obtain a perfect cube?",
    "options": [
      "A):   3",
      "B):   9",
      "C):   27",
      "D):   1"
    ],
    "correctAnswer": "A",
    "explanation": "81 = 3 × 3 × 3 × 3 has one extra 3, so 81 ÷ 3 = 27 = 3³."
  },
  {
    "id": "c8-m7-q6",
    "question": "What is the value of ∛512?",
    "options": [
      "A):   6",
      "B):   7",
      "C):   8",
      "D):   9"
    ],
    "correctAnswer": "C",
    "explanation": "512 = (2 × 2 × 2) × (2 × 2 × 2) × (2 × 2 × 2), so ∛512 = 2 × 2 × 2 = 8."
  },
  {
    "id": "c8-m7-q7",
    "question": "Which of the following is known as the Hardy-Ramanujan Number?",
    "options": [
      "A):   1429",
      "B):   1729",
      "C):   1629",
      "D):   1829"
    ],
    "correctAnswer": "B",
    "explanation": "1729 = 12³ + 1³ = 10³ + 9³, a sum of two cubes in two ways."
  },
  {
    "id": "c8-m7-q8",
    "question": "A plasticine cuboid of dimensions 5 cm × 2 cm × 5 cm is used. How many such cuboids are needed to form a cube?",
    "options": [
      "A):   10",
      "B):   15",
      "C):   20",
      "D):   25"
    ],
    "correctAnswer": "C",
    "explanation": "5 × 2 × 5 needs two more 2s and one more 5, so 2 × 2 × 5 = 20 cuboids."
  },
  {
    "id": "c8-m7-q9",
    "question": "How many zeroes are there at the end of the cube of 100?",
    "options": [
      "A):   2",
      "B):   4",
      "C):   6",
      "D):   8"
    ],
    "correctAnswer": "C",
    "explanation": "100³ = 1000000, which has 6 zeroes at the end."
  },
  {
    "id": "c8-m7-q10",
    "question": "The cube of a two-digit number can have at most how many digits?",
    "options": [
      "A):   4 digits",
      "B):   5 digits",
      "C):   6 digits",
      "D):   7 digits"
    ],
    "correctAnswer": "C",
    "explanation": "The largest two-digit number is 99, and 99³ = 970299 has 6 digits."
  },
  {
    "id": "c8-m7-q11",
    "question": "What is the cube root of 10,648 by prime factorisation?",
    "options": [
      "A):   18",
      "B):   22",
      "C):   24",
      "D):   28"
    ],
    "correctAnswer": "B",
    "explanation": "10648 = (2 × 2 × 2) × (11 × 11 × 11), so the cube root is 2 × 11 = 22."
  },
  {
    "id": "c8-m7-q12",
    "question": "Using estimation, what is the cube root of 4913?",
    "options": [
      "A):   13",
      "B):   17",
      "C):   23",
      "D):   27"
    ],
    "correctAnswer": "B",
    "explanation": "913 ends in 3, so the unit digit is 7; 1³ < 4 < 2³, so the tens digit is 1."
  },
  {
    "id": "c8-m7-q13",
    "question": "What is the sum of the five consecutive odd numbers 21 + 23 + 25 + 27 + 29?",
    "options": [
      "A):   64",
      "B):   100",
      "C):   125",
      "D):   216"
    ],
    "correctAnswer": "C",
    "explanation": "The sum of these 5 consecutive odd numbers is 5³ = 125."
  },
  {
    "id": "c8-m7-q14",
    "question": "What is the cube root of the number 32,768?",
    "options": [
      "A):   28",
      "B):   32",
      "C):   34",
      "D):   38"
    ],
    "correctAnswer": "B",
    "explanation": "768 ends in 8, so the unit digit is 2; 3³ < 32 < 4³, so the tens digit is 3."
  },
  {
    "id": "c8-m7-q15",
    "question": "If a natural number m = n³, then n is called the ______ of m.",
    "options": [
      "A):   Square",
      "B):   Square root",
      "C):   Cube root",
      "D):   Reciprocal"
    ],
    "correctAnswer": "C",
    "explanation": "If m = n³, then n is the cube root of m."
  },
  {
    "id": "c8-m7-q16",
    "question": "What is the value of (−3)³?",
    "options": [
      "A):   9",
      "B):   −9",
      "C):   27",
      "D):   −27"
    ],
    "correctAnswer": "D",
    "explanation": "(−3) × (−3) × (−3) = −27."
  },
  {
    "id": "c8-m7-q17",
    "question": "What is the cube of 2/3?",
    "options": [
      "A):   8/27",
      "B):   6/9",
      "C):   4/9",
      "D):   8/9"
    ],
    "correctAnswer": "A",
    "explanation": "(2/3)³ = 2³/3³ = 8/27."
  },
  {
    "id": "c8-m7-q18",
    "question": "What is the volume of a cube of side 4 cm?",
    "options": [
      "A):   16 cm³",
      "B):   12 cm³",
      "C):   48 cm³",
      "D):   64 cm³"
    ],
    "correctAnswer": "D",
    "explanation": "Volume = side³ = 4 × 4 × 4 = 64 cm³."
  },
  {
    "id": "c8-m7-q19",
    "question": "What is the value of ∛1000?",
    "options": [
      "A):   10",
      "B):   100",
      "C):   30",
      "D):   33"
    ],
    "correctAnswer": "A",
    "explanation": "10 × 10 × 10 = 1000, so ∛1000 = 10."
  },
  {
    "id": "c8-m7-q20",
    "question": "If a number ends in 5, its cube ends in:",
    "options": [
      "A):   0",
      "B):   1",
      "C):   25",
      "D):   5"
    ],
    "correctAnswer": "D",
    "explanation": "5 × 5 × 5 = 125, so the cube of a number ending in 5 ends in 5."
  }
],
  summary: [
    "A natural number m = n<sup>3</sup> is a cube number or perfect cube.",
    "Cubes of even numbers are even; cubes of odd numbers are odd.",
    "Prime factorisation of a perfect cube groups into triplets of equal factors.",
    "Cube roots can be found using Prime Factorisation or the two-group Estimation Method.",
  ],
  isHtmlView: true,
  htmlOverview: "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #CBF3FE; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #CBF3FE; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #CBF3FE; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #CBF3FE; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #CBF3FE !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #CBF3FE; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #CBF3FE; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Cube Numbers</div><div class=\"th\">If a natural number m can be written as n<sup>3</sup>, where n is also a natural number, then m is called a <b>cube number</b> or a <b>perfect cube</b>.</div><div class=\"th m\"><b>Examples:</b> 1 = 1<sup>3</sup>, 8 = 2<sup>3</sup>, 27 = 3<sup>3</sup>, 64 = 4<sup>3</sup>, 125 = 5<sup>3</sup></div><div class=\"th m\">The volume of a cube of side a is a × a × a = a<sup>3</sup>.</div><div class=\"sec\">Hardy–Ramanujan number <span class=\"nb\">(1729)</span></div><div class=\"th\">It is the smallest number that can be written as a sum of two cubes in two different ways.</div><div class=\"th m\">1729 = 1728 + 1 = 12<sup>3</sup> + 1<sup>3</sup></div><div class=\"th m\">1729 = 1000 + 729 = 10<sup>3</sup> + 9<sup>3</sup></div><div class=\"tw\"><table class=\"dt\" style=\"font-size:13px;margin:8px 0\"><tr><th>n</th><th>n<sup>3</sup></th><th>Unit digit</th><th>n</th><th>n<sup>3</sup></th><th>Unit digit</th></tr><tr><td>1</td><td>1</td><td>1</td><td>11</td><td>1331</td><td>1</td></tr><tr><td>2</td><td>8</td><td>8</td><td>12</td><td>1728</td><td>8</td></tr><tr><td>3</td><td>27</td><td>7</td><td>13</td><td>2197</td><td>7</td></tr><tr><td>4</td><td>64</td><td>4</td><td>14</td><td>2744</td><td>4</td></tr><tr><td>5</td><td>125</td><td>5</td><td>15</td><td>3375</td><td>5</td></tr><tr><td>6</td><td>216</td><td>6</td><td>16</td><td>4096</td><td>6</td></tr><tr><td>7</td><td>343</td><td>3</td><td>17</td><td>4913</td><td>3</td></tr><tr><td>8</td><td>512</td><td>2</td><td>18</td><td>5832</td><td>2</td></tr><tr><td>9</td><td>729</td><td>9</td><td>19</td><td>6859</td><td>9</td></tr><tr><td>10</td><td>1000</td><td>0</td><td>20</td><td>8000</td><td>0</td></tr></table></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Properties of Cube Numbers</div><div class=\"sec\">(a) Unit digit</div><div class=\"th\">A cube can end with any digit from 0 to 9.</div><div class=\"th m\">Numbers ending with 0, 1, 4, 5, 6 or 9: the cube ends with the same digit.</div><div class=\"th m\">Ending with 2: the cube ends with 8.</div><div class=\"th m\">Ending with 8: the cube ends with 2.</div><div class=\"th m\">Ending with 3: the cube ends with 7.</div><div class=\"th m\">Ending with 7: the cube ends with 3.</div><div class=\"sec\">(b) Even and odd cubes</div><div class=\"th m\">The cube of an even number is even: 4<sup>3</sup> = 64</div><div class=\"th m\">The cube of an odd number is odd: 5<sup>3</sup> = 125</div><div class=\"sec\">(c) Zeroes at the end</div><div class=\"th\">The number of zeroes at the end of a perfect cube is a <b>multiple of 3</b>. So 50, 100 and 200 are not perfect cubes.</div><div class=\"sec\">(d) Sum of consecutive odd numbers</div><div class=\"th m\">1 = 1<sup>3</sup></div><div class=\"th m\">3 + 5 = 8 = 2<sup>3</sup></div><div class=\"th m\">7 + 9 + 11 = 27 = 3<sup>3</sup></div><div class=\"th m\">13 + 15 + 17 + 19 = 64 = 4<sup>3</sup></div><div class=\"th m\">21 + 23 + 25 + 27 + 29 = 125 = 5<sup>3</sup></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Triplets of Prime Factors</div><div class=\"th\">In a perfect cube, every prime factor comes in <b>triplets</b> <span class=\"nb\">(groups of three).</span></div><div class=\"sec\">To check a perfect cube</div><div class=\"th\">Write the prime factors and make triplets. If no factor is left, the number is a perfect cube.</div><div class=\"sec\">Smallest number to multiply</div><div class=\"th\">Multiply by the factors that are needed to complete the triplets.</div><div class=\"sec\">Smallest number to divide</div><div class=\"th\">Divide by the factors that are left out of the triplets.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Methods to Find the Cube Root (∛)</div><div class=\"sec\">(a) Prime factorisation</div><div class=\"th\">Make triplets of the prime factors. Take one factor from each triplet and multiply.</div><div class=\"sec\">(b) Estimation</div><div class=\"th m\"><b>Step 1:</b> Make groups of three digits from the right.</div><div class=\"th m\"><b>Step 2:</b> The first group gives the unit digit of the cube root.</div><div class=\"th m\"><b>Step 3:</b> From the second group, find the largest number whose cube is not more than that group. It is the tens digit.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Useful Formulas</div><div><span class=\"prop-chip\">n<sup>3</sup> = n × n × n</span></div><div class=\"th m\">If a<sup>3</sup> = b, then <span class=\"nb\">∛<span class=\"ov\">b</span></span> = a.</div><div><span class=\"prop-chip\"><span class=\"nb\">(−a)</span><sup>3</sup> = −a<sup>3</sup></span></div><div><span class=\"prop-chip\"><span class=\"nb\">(<span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span>)</span><sup>3</sup> = <span class=\"frac\"><span class=\"num\">a<sup>3</sup></span><span class=\"den\">b<sup>3</sup></span></span></span></div><div><span class=\"prop-chip\"><span class=\"nb\">∛<span class=\"ov\">a × b</span></span> = <span class=\"nb\">∛<span class=\"ov\">a</span></span> × <span class=\"nb\">∛<span class=\"ov\">b</span></span></span></div><div class=\"th m\">The cube of a 1-digit number has 1 to 3 digits.</div><div class=\"th m\">The cube of a 2-digit number has 4 to 6 digits.</div></div>\n</div>",
  htmlExercises: {
    "ex7-1": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #CBF3FE; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #CBF3FE; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #CBF3FE; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #CBF3FE; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #CBF3FE !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #CBF3FE; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #CBF3FE; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Which of the following numbers are not perfect cubes?</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) 216</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>216</td></tr><tr><td>2</td><td>108</td></tr><tr><td>2</td><td>54</td></tr><tr><td>3</td><td>27</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>216 = 2 × 2 × 2 × 3 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(3 × 3 × 3)</span></div><div>All the factors are in triplets.</div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">216</span></span> = 2 × 3</div><div>= 6</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">216 is a perfect cube (6<sup>3</sup>).</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) 128</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>128</td></tr><tr><td>2</td><td>64</td></tr><tr><td>2</td><td>32</td></tr><tr><td>2</td><td>16</td></tr><tr><td>2</td><td>8</td></tr><tr><td>2</td><td>4</td></tr><tr><td>2</td><td>2</td></tr><tr><td></td><td>1</td></tr></table><div>128 = 2 × 2 × 2 × 2 × 2 × 2 × 2</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × 2</div><div>2 is left out of the triplets.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">128 is not a perfect cube.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) 1000</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>1000</td></tr><tr><td>2</td><td>500</td></tr><tr><td>2</td><td>250</td></tr><tr><td>5</td><td>125</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>1000 = 2 × 2 × 2 × 5 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(5 × 5 × 5)</span></div><div>All the factors are in triplets.</div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">1000</span></span> = 2 × 5</div><div>= 10</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">1000 is a perfect cube (10<sup>3</sup>).</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) 100</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>100</td></tr><tr><td>2</td><td>50</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>100 = 2 × 2 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>2 and 5 are not in triplets.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">100 is not a perfect cube.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) 46656</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>46656</td></tr><tr><td>2</td><td>23328</td></tr><tr><td>2</td><td>11664</td></tr><tr><td>2</td><td>5832</td></tr><tr><td>2</td><td>2916</td></tr><tr><td>2</td><td>1458</td></tr><tr><td>3</td><td>729</td></tr><tr><td>3</td><td>243</td></tr><tr><td>3</td><td>81</td></tr><tr><td>3</td><td>27</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>46656 = 2 × 2 × 2 × 2 × 2 × 2 × 3 × 3 × 3 × 3 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(3 × 3 × 3)</span> × <span class=\"nb\">(3 × 3 × 3)</span></div><div>All the factors are in triplets.</div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">46656</span></span> = 2 × 2 × 3 × 3</div><div>= 36</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">46656 is a perfect cube (36<sup>3</sup>).</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Find the smallest number by which each of the following numbers must be multiplied to obtain a perfect cube.</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) 243</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>3</td><td>243</td></tr><tr><td>3</td><td>81</td></tr><tr><td>3</td><td>27</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>243 = 3 × 3 × 3 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(3 × 3 × 3)</span> × 3 × 3</div><div>One more 3 is needed to complete the triplet.</div><div><span class=\"method\">Multiplying by 3:</span></div><div>243 × 3 = 729</div><div>729 = 9<sup>3</sup></div><div>∴ Smallest number = 3</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 3</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) 256</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>256</td></tr><tr><td>2</td><td>128</td></tr><tr><td>2</td><td>64</td></tr><tr><td>2</td><td>32</td></tr><tr><td>2</td><td>16</td></tr><tr><td>2</td><td>8</td></tr><tr><td>2</td><td>4</td></tr><tr><td>2</td><td>2</td></tr><tr><td></td><td>1</td></tr></table><div>256 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × 2 × 2</div><div>One more 2 is needed to complete the triplet.</div><div><span class=\"method\">Multiplying by 2:</span></div><div>256 × 2 = 512</div><div>512 = 8<sup>3</sup></div><div>∴ Smallest number = 2</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 2</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) 72</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>72</td></tr><tr><td>2</td><td>36</td></tr><tr><td>2</td><td>18</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>72 = 2 × 2 × 2 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × 3 × 3</div><div>One more 3 is needed to complete the triplet.</div><div><span class=\"method\">Multiplying by 3:</span></div><div>72 × 3 = 216</div><div>216 = 6<sup>3</sup></div><div>∴ Smallest number = 3</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 3</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) 675</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>3</td><td>675</td></tr><tr><td>3</td><td>225</td></tr><tr><td>3</td><td>75</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>675 = 3 × 3 × 3 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(3 × 3 × 3)</span> × 5 × 5</div><div>One more 5 is needed to complete the triplet.</div><div><span class=\"method\">Multiplying by 5:</span></div><div>675 × 5 = 3375</div><div>3375 = 15<sup>3</sup></div><div>∴ Smallest number = 5</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 5</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) 100</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>100</td></tr><tr><td>2</td><td>50</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>100 = 2 × 2 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>One more 2 is needed to complete the triplet.</div><div>One more 5 is needed to complete the triplet.</div><div>Number needed = 2 × 5</div><div>= 10</div><div><span class=\"method\">Multiplying by 10:</span></div><div>100 × 10 = 1000</div><div>1000 = 10<sup>3</sup></div><div>∴ Smallest number = 10</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 10</span></span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Find the smallest number by which each of the following numbers must be divided to obtain a perfect cube.</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) 81</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>3</td><td>81</td></tr><tr><td>3</td><td>27</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>81 = 3 × 3 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(3 × 3 × 3)</span> × 3</div><div>3 is left out of the triplets.</div><div><span class=\"method\">Dividing by 3:</span></div><div>81 ÷ 3 = 27</div><div>27 = 3<sup>3</sup></div><div>∴ Smallest number = 3</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 3</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) 128</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>128</td></tr><tr><td>2</td><td>64</td></tr><tr><td>2</td><td>32</td></tr><tr><td>2</td><td>16</td></tr><tr><td>2</td><td>8</td></tr><tr><td>2</td><td>4</td></tr><tr><td>2</td><td>2</td></tr><tr><td></td><td>1</td></tr></table><div>128 = 2 × 2 × 2 × 2 × 2 × 2 × 2</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × 2</div><div>2 is left out of the triplets.</div><div><span class=\"method\">Dividing by 2:</span></div><div>128 ÷ 2 = 64</div><div>64 = 4<sup>3</sup></div><div>∴ Smallest number = 2</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 2</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) 135</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>3</td><td>135</td></tr><tr><td>3</td><td>45</td></tr><tr><td>3</td><td>15</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>135 = 3 × 3 × 3 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(3 × 3 × 3)</span> × 5</div><div>5 is left out of the triplets.</div><div><span class=\"method\">Dividing by 5:</span></div><div>135 ÷ 5 = 27</div><div>27 = 3<sup>3</sup></div><div>∴ Smallest number = 5</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 5</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) 192</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>192</td></tr><tr><td>2</td><td>96</td></tr><tr><td>2</td><td>48</td></tr><tr><td>2</td><td>24</td></tr><tr><td>2</td><td>12</td></tr><tr><td>2</td><td>6</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>192 = 2 × 2 × 2 × 2 × 2 × 2 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × 3</div><div>3 is left out of the triplets.</div><div><span class=\"method\">Dividing by 3:</span></div><div>192 ÷ 3 = 64</div><div>64 = 4<sup>3</sup></div><div>∴ Smallest number = 3</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 3</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) 704</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>704</td></tr><tr><td>2</td><td>352</td></tr><tr><td>2</td><td>176</td></tr><tr><td>2</td><td>88</td></tr><tr><td>2</td><td>44</td></tr><tr><td>2</td><td>22</td></tr><tr><td>11</td><td>11</td></tr><tr><td></td><td>1</td></tr></table><div>704 = 2 × 2 × 2 × 2 × 2 × 2 × 11</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × 11</div><div>11 is left out of the triplets.</div><div><span class=\"method\">Dividing by 11:</span></div><div>704 ÷ 11 = 64</div><div>64 = 4<sup>3</sup></div><div>∴ Smallest number = 11</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">Smallest number = 11</span></span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Parikshit makes a cuboid of plasticine with sides 5 cm, 2 cm, and 5 cm. How many such cuboids will he need to form a cube?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div>Volume of cuboid = length × breadth × height</div><div>= 5 × 2 × 5</div><div>= 50 cm<sup>3</sup></div><table class=\"lad inline-table\"><tr><td>2</td><td>50</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>50 = 2 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>Two more 2s and one more 5 are needed.</div><div>Number of cuboids = 2 × 2 × 5</div><div>= 20</div><div><span class=\"method\">Multiplying by 20:</span></div><div>50 × 20 = 1000</div><div>1000 = 10<sup>3</sup></div><div>∴ Number of cuboids = 20</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">20 cuboids</span></div></div></div>\n</div>",
    "ex7-2": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #CBF3FE; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #CBF3FE; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #CBF3FE; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #CBF3FE; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #CBF3FE !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #CBF3FE; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #CBF3FE; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Find the cube root of each of the following numbers by the prime factorisation method.</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) 64</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>64</td></tr><tr><td>2</td><td>32</td></tr><tr><td>2</td><td>16</td></tr><tr><td>2</td><td>8</td></tr><tr><td>2</td><td>4</td></tr><tr><td>2</td><td>2</td></tr><tr><td></td><td>1</td></tr></table><div>64 = 2 × 2 × 2 × 2 × 2 × 2</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">64</span></span> = 2 × 2</div><div>= 4</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">64</span></span> = 4</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) 512</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>512</td></tr><tr><td>2</td><td>256</td></tr><tr><td>2</td><td>128</td></tr><tr><td>2</td><td>64</td></tr><tr><td>2</td><td>32</td></tr><tr><td>2</td><td>16</td></tr><tr><td>2</td><td>8</td></tr><tr><td>2</td><td>4</td></tr><tr><td>2</td><td>2</td></tr><tr><td></td><td>1</td></tr></table><div>512 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">512</span></span> = 2 × 2 × 2</div><div>= 8</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">512</span></span> = 8</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) 10648</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>10648</td></tr><tr><td>2</td><td>5324</td></tr><tr><td>2</td><td>2662</td></tr><tr><td>11</td><td>1331</td></tr><tr><td>11</td><td>121</td></tr><tr><td>11</td><td>11</td></tr><tr><td></td><td>1</td></tr></table><div>10648 = 2 × 2 × 2 × 11 × 11 × 11</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(11 × 11 × 11)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">10648</span></span> = 2 × 11</div><div>= 22</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">10648</span></span> = 22</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) 27000</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>27000</td></tr><tr><td>2</td><td>13500</td></tr><tr><td>2</td><td>6750</td></tr><tr><td>3</td><td>3375</td></tr><tr><td>3</td><td>1125</td></tr><tr><td>3</td><td>375</td></tr><tr><td>5</td><td>125</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>27000 = 2 × 2 × 2 × 3 × 3 × 3 × 5 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(3 × 3 × 3)</span> × <span class=\"nb\">(5 × 5 × 5)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">27000</span></span> = 2 × 3 × 5</div><div>= 30</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">27000</span></span> = 30</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) 15625</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>5</td><td>15625</td></tr><tr><td>5</td><td>3125</td></tr><tr><td>5</td><td>625</td></tr><tr><td>5</td><td>125</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>15625 = 5 × 5 × 5 × 5 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(5 × 5 × 5)</span> × <span class=\"nb\">(5 × 5 × 5)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">15625</span></span> = 5 × 5</div><div>= 25</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">15625</span></span> = 25</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) 13824</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>13824</td></tr><tr><td>2</td><td>6912</td></tr><tr><td>2</td><td>3456</td></tr><tr><td>2</td><td>1728</td></tr><tr><td>2</td><td>864</td></tr><tr><td>2</td><td>432</td></tr><tr><td>2</td><td>216</td></tr><tr><td>2</td><td>108</td></tr><tr><td>2</td><td>54</td></tr><tr><td>3</td><td>27</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>13824 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 3 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(3 × 3 × 3)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">13824</span></span> = 2 × 2 × 2 × 3</div><div>= 24</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">13824</span></span> = 24</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vii) 110592</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>110592</td></tr><tr><td>2</td><td>55296</td></tr><tr><td>2</td><td>27648</td></tr><tr><td>2</td><td>13824</td></tr><tr><td>2</td><td>6912</td></tr><tr><td>2</td><td>3456</td></tr><tr><td>2</td><td>1728</td></tr><tr><td>2</td><td>864</td></tr><tr><td>2</td><td>432</td></tr><tr><td>2</td><td>216</td></tr><tr><td>2</td><td>108</td></tr><tr><td>2</td><td>54</td></tr><tr><td>3</td><td>27</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>110592 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 3 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(3 × 3 × 3)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">110592</span></span> = 2 × 2 × 2 × 2 × 3</div><div>= 48</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">110592</span></span> = 48</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(viii) 46656</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>46656</td></tr><tr><td>2</td><td>23328</td></tr><tr><td>2</td><td>11664</td></tr><tr><td>2</td><td>5832</td></tr><tr><td>2</td><td>2916</td></tr><tr><td>2</td><td>1458</td></tr><tr><td>3</td><td>729</td></tr><tr><td>3</td><td>243</td></tr><tr><td>3</td><td>81</td></tr><tr><td>3</td><td>27</td></tr><tr><td>3</td><td>9</td></tr><tr><td>3</td><td>3</td></tr><tr><td></td><td>1</td></tr></table><div>46656 = 2 × 2 × 2 × 2 × 2 × 2 × 3 × 3 × 3 × 3 × 3 × 3</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(3 × 3 × 3)</span> × <span class=\"nb\">(3 × 3 × 3)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">46656</span></span> = 2 × 2 × 3 × 3</div><div>= 36</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">46656</span></span> = 36</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ix) 175616</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>2</td><td>175616</td></tr><tr><td>2</td><td>87808</td></tr><tr><td>2</td><td>43904</td></tr><tr><td>2</td><td>21952</td></tr><tr><td>2</td><td>10976</td></tr><tr><td>2</td><td>5488</td></tr><tr><td>2</td><td>2744</td></tr><tr><td>2</td><td>1372</td></tr><tr><td>2</td><td>686</td></tr><tr><td>7</td><td>343</td></tr><tr><td>7</td><td>49</td></tr><tr><td>7</td><td>7</td></tr><tr><td></td><td>1</td></tr></table><div>175616 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 7 × 7 × 7</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(2 × 2 × 2)</span> × <span class=\"nb\">(7 × 7 × 7)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">175616</span></span> = 2 × 2 × 2 × 7</div><div>= 56</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">175616</span></span> = 56</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(x) 91125</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><table class=\"lad inline-table\"><tr><td>3</td><td>91125</td></tr><tr><td>3</td><td>30375</td></tr><tr><td>3</td><td>10125</td></tr><tr><td>3</td><td>3375</td></tr><tr><td>3</td><td>1125</td></tr><tr><td>3</td><td>375</td></tr><tr><td>5</td><td>125</td></tr><tr><td>5</td><td>25</td></tr><tr><td>5</td><td>5</td></tr><tr><td></td><td>1</td></tr></table><div>91125 = 3 × 3 × 3 × 3 × 3 × 3 × 5 × 5 × 5</div><div><span class=\"method\">Making triplets:</span></div><div>= <span class=\"nb\">(3 × 3 × 3)</span> × <span class=\"nb\">(3 × 3 × 3)</span> × <span class=\"nb\">(5 × 5 × 5)</span></div><div><span class=\"method\">Taking one factor from each triplet:</span></div><div><span class=\"nb\">∛<span class=\"ov\">91125</span></span> = 3 × 3 × 5</div><div>= 45</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">91125</span></span> = 45</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">State true or false.</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Cube of any odd number is even.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Taking the odd number 3:</span></div><div>3<sup>3</sup> = 27</div><div>27 is odd.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) A perfect cube does not end with two zeros.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Taking 10 and 20:</span></div><div>10<sup>3</sup> = 1000</div><div>20<sup>3</sup> = 8000</div><div>Zeroes at the end of a cube come in multiples of 3.</div><div>So, a perfect cube cannot end with exactly two zeroes.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">True</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) If the square of a number ends with 5, then its cube ends with 25.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Taking the number 15:</span></div><div>15<sup>2</sup> = 225</div><div>15<sup>3</sup> = 3375</div><div>The square ends with 5, but the cube ends with 75.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) There is no perfect cube which ends with 8.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Taking 2 and 12:</span></div><div>2<sup>3</sup> = 8</div><div>12<sup>3</sup> = 1728</div><div>Both the cubes end with 8.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) The cube of a two-digit number may be a three-digit number.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div>Smallest two-digit number = 10</div><div>10<sup>3</sup> = 1000</div><div>1000 has 4 digits.</div><div>So, the cube of a two-digit number has at least 4 digits.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) The cube of a two-digit number may have seven or more digits.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div>Largest two-digit number = 99</div><div>99<sup>3</sup> = 970299</div><div>970299 has 6 digits.</div><div>So, the cube of a two-digit number has at most 6 digits.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vii) The cube of a single-digit number may be a single-digit number.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Taking 1 and 2:</span></div><div>1<sup>3</sup> = 1</div><div>2<sup>3</sup> = 8</div><div>Both the cubes are single-digit numbers.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">True</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">You are told that 1,331 is a perfect cube. Can you guess without factorisation what its cube root is? Similarly, guess the cube roots of 4913, 12167, and 32768.</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) 1331</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Making groups of three digits from the right:</span></div><div>First group = 331</div><div>Second group = 1</div><div><span class=\"method\">Unit digit from the first group:</span></div><div>331 ends with 1.</div><div>1<sup>3</sup> = 1, which ends with 1.</div><div>Unit digit = 1</div><div><span class=\"method\">Tens digit from the second group:</span></div><div>1<sup>3</sup> = 1</div><div>Tens digit = 1</div><div>∴ <span class=\"nb\">∛<span class=\"ov\">1331</span></span> = 11</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">1331</span></span> = 11</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) 4913</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Making groups of three digits from the right:</span></div><div>First group = 913</div><div>Second group = 4</div><div><span class=\"method\">Unit digit from the first group:</span></div><div>913 ends with 3.</div><div>7<sup>3</sup> = 343, which ends with 3.</div><div>Unit digit = 7</div><div><span class=\"method\">Tens digit from the second group:</span></div><div>1<sup>3</sup> = 1</div><div>2<sup>3</sup> = 8</div><div>1 &lt; 4 &lt; 8</div><div>Tens digit = 1</div><div>∴ <span class=\"nb\">∛<span class=\"ov\">4913</span></span> = 17</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">4913</span></span> = 17</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) 12167</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Making groups of three digits from the right:</span></div><div>First group = 167</div><div>Second group = 12</div><div><span class=\"method\">Unit digit from the first group:</span></div><div>167 ends with 7.</div><div>3<sup>3</sup> = 27, which ends with 7.</div><div>Unit digit = 3</div><div><span class=\"method\">Tens digit from the second group:</span></div><div>2<sup>3</sup> = 8</div><div>3<sup>3</sup> = 27</div><div>8 &lt; 12 &lt; 27</div><div>Tens digit = 2</div><div>∴ <span class=\"nb\">∛<span class=\"ov\">12167</span></span> = 23</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">12167</span></span> = 23</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) 32768</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">Making groups of three digits from the right:</span></div><div>First group = 768</div><div>Second group = 32</div><div><span class=\"method\">Unit digit from the first group:</span></div><div>768 ends with 8.</div><div>2<sup>3</sup> = 8, which ends with 8.</div><div>Unit digit = 2</div><div><span class=\"method\">Tens digit from the second group:</span></div><div>3<sup>3</sup> = 27</div><div>4<sup>3</sup> = 64</div><div>27 &lt; 32 &lt; 64</div><div>Tens digit = 3</div><div>∴ <span class=\"nb\">∛<span class=\"ov\">32768</span></span> = 32</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"nb\">∛<span class=\"ov\">32768</span></span> = 32</span></div></div></div></div>\n</div>",
  },
};
