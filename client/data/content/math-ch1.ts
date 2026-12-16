import { ChapterContent } from "../types";

export const mathCh1: ChapterContent = {
  id: "ch1",
  number: 1,
  title: "Real Numbers",
  introduction:
    "Real numbers constitute the foundation of modern mathematics. Every number that can be plotted on the continuous real number line is a real number. In this chapter, we explore the Fundamental Theorem of Arithmetic, prime factorisation techniques for finding HCF and LCM, and rigorous proofs of irrationality for numbers like √2, √3, and √5.",
  definitions: [
    {
      term: "Real Numbers (R)",
      description:
        "The collection of all rational and irrational numbers together forms the set of real numbers (&#8477;). Every real number can be represented by a unique point on the number line.",
    },
    {
      term: "Fundamental Theorem of Arithmetic",
      description:
        "Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.",
    },
    {
      term: "Highest Common Factor (HCF)",
      description:
        "The product of the smallest power of each common prime factor involved in the numbers.",
    },
    {
      term: "Lowest Common Multiple (LCM)",
      description:
        "The product of the greatest power of each prime factor involved in the numbers.",
    },
    {
      term: "Co-prime Numbers",
      description:
        "Two positive integers a and b are said to be co-prime if their highest common factor is 1, i.e., HCF(a, b) = 1.",
    },
    {
      term: "Irrational Number",
      description:
        "A number that cannot be written in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span> (where p and q are integers and q &ne; 0). Its decimal expansion is non-terminating and non-repeating.",
    },
  ],
  keyPoints: [
    "Every composite number can be uniquely factorised as a product of prime powers.",
    "For any two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b.",
    "If p is a prime number and p divides a², then p divides a (where a is a positive integer).",
    "Numbers of the form 4ⁿ and 6ⁿ cannot end with digit 0 because their prime factorisations do not contain the factor 5.",
    "The sum or difference of a rational and an irrational number is always irrational; the product of a non-zero rational and an irrational number is always irrational.",
    "The numbers √2, √3, √5, √p (for any prime p) are irrational numbers.",
  ],
  formulas: [
    {
      name: "Fundamental Product Identity",
      formula: "HCF(a, b) × LCM(a, b) = a × b",
    },
    {
      name: "LCM Formula",
      formula: "LCM(a, b) = (a × b) / HCF(a, b)",
    },
  ],
  crux: [
    "Composite numbers are built uniquely from prime building blocks.",
    "Two-number identity: HCF × LCM = a × b.",
    "Square root of any prime number is strictly irrational.",
    "Contradiction is the premier tool for proving irrationality.",
  ],
  summary: [
    "Fundamental Theorem of Arithmetic guarantees unique prime factorisation for every composite number.",
    "HCF takes smallest powers of common prime factors; LCM takes highest powers of all prime factors.",
    "Two-number product rule: HCF(a, b) &times; LCM(a, b) = a &times; b.",
    "&radic;2, &radic;3, and &radic;5 are proved irrational through the method of contradiction.",
  ],
  exercises: [
    { id: "examples", name: "Examples", questions: [] },
    { id: "exercise1", name: "Exercise 1.1", questions: [] },
    { id: "exercise2", name: "Exercise 1.2", questions: [] },
  ],
  examples: [],
  mcqs: [
  {
    "id": "ch1-mcq-1",
    "question": "The HCF of 135 and 225 is:",
    "options": [
      "A):   15",
      "B):   30",
      "C):   45",
      "D):   60"
    ],
    "correctAnswer": "C",
    "explanation": "135 = 3³ × 5 and 225 = 3² × 5². Smallest common powers are 3² and 5¹, so HCF = 9 × 5 = 45."
  },
  {
    "id": "ch1-mcq-2",
    "question": "Every composite number can be uniquely expressed as a product of:",
    "options": [
      "A):   Odd numbers",
      "B):   Even numbers",
      "C):   Prime numbers",
      "D):   Natural numbers"
    ],
    "correctAnswer": "C",
    "explanation": "By the Fundamental Theorem of Arithmetic, every composite number is a product of primes."
  },
  {
    "id": "ch1-mcq-3",
    "question": "For any two positive integers a and b, the relationship between HCF and LCM is:",
    "options": [
      "A):   HCF + LCM = a × b",
      "B):   HCF − LCM = a × b",
      "C):   HCF × LCM = a × b",
      "D):   HCF ÷ LCM = a × b"
    ],
    "correctAnswer": "C",
    "explanation": "For two positive integers a and b, HCF × LCM is always equal to a × b."
  },
  {
    "id": "ch1-mcq-4",
    "question": "The number √5 is:",
    "options": [
      "A):   A rational number",
      "B):   An irrational number",
      "C):   A terminating decimal",
      "D):   An integer"
    ],
    "correctAnswer": "B",
    "explanation": "√5 cannot be written in the form p/q, so it is an irrational number."
  },
  {
    "id": "ch1-mcq-5",
    "question": "The prime factorisation of 15 is:",
    "options": [
      "A):   2 × 7",
      "B):   3 × 5",
      "C):   2 × 3 × 5",
      "D):   5 × 5"
    ],
    "correctAnswer": "B",
    "explanation": "15 is divisible by 3 and 5, both of which are prime numbers. Hence 15 = 3 × 5."
  },
  {
    "id": "ch1-mcq-6",
    "question": "If a natural number n ends with the digit 0, then its prime factorisation must contain:",
    "options": [
      "A):   Both 2 and 3",
      "B):   Both 2 and 5",
      "C):   Both 3 and 5",
      "D):   Both 2 and 7"
    ],
    "correctAnswer": "B",
    "explanation": "A number ending in 0 is divisible by 10 = 2 × 5, so it has both 2 and 5 as factors."
  },
  {
    "id": "ch1-mcq-7",
    "question": "The sum of a rational number and an irrational number is always:",
    "options": [
      "A):   Rational",
      "B):   Zero",
      "C):   An integer",
      "D):   Irrational"
    ],
    "correctAnswer": "D",
    "explanation": "The sum of a rational number and an irrational number is always irrational."
  },
  {
    "id": "ch1-mcq-8",
    "question": "Which of the following is an irrational number?",
    "options": [
      "A):   2",
      "B):   0.5",
      "C):   √2",
      "D):   √4"
    ],
    "correctAnswer": "C",
    "explanation": "√2 is irrational, while 2, 0.5 and √4 = 2 are all rational."
  },
  {
    "id": "ch1-mcq-9",
    "question": "The LCM of 12 and 15 is:",
    "options": [
      "A):   30",
      "B):   45",
      "C):   60",
      "D):   90"
    ],
    "correctAnswer": "C",
    "explanation": "12 = 2² × 3 and 15 = 3 × 5. LCM = 2² × 3 × 5 = 4 × 15 = 60."
  },
  {
    "id": "ch1-mcq-10",
    "question": "The product of a non-zero rational number and an irrational number is:",
    "options": [
      "A):   Always rational",
      "B):   Sometimes rational",
      "C):   Zero",
      "D):   Always irrational"
    ],
    "correctAnswer": "D",
    "explanation": "A non-zero rational number times an irrational number is always irrational."
  },
  {
    "id": "ch1-mcq-11",
    "question": "Given that HCF (306, 657) = 9, what is the value of LCM (306, 657)?",
    "options": [
      "A):   22338",
      "B):   21338",
      "C):   23238",
      "D):   22438"
    ],
    "correctAnswer": "A",
    "explanation": "LCM = (306 × 657) / 9 = 34 × 657 = 22338."
  },
  {
    "id": "ch1-mcq-12",
    "question": "The total number of factors of any prime number is:",
    "options": [
      "A):   1",
      "B):   2",
      "C):   3",
      "D):   Infinite"
    ],
    "correctAnswer": "B",
    "explanation": "A prime number has exactly two distinct factors: 1 and the number itself."
  },
  {
    "id": "ch1-mcq-13",
    "question": "If p and q are two co-prime natural numbers, then HCF(p, q) is equal to:",
    "options": [
      "A):   0",
      "B):   1",
      "C):   p × q",
      "D):   p / q"
    ],
    "correctAnswer": "B",
    "explanation": "Co-prime numbers have no common factor other than 1, so their HCF is 1."
  },
  {
    "id": "ch1-mcq-14",
    "question": "The number 7 × 11 × 13 + 13 is:",
    "options": [
      "A):   A prime number",
      "B):   A composite number",
      "C):   An irrational number",
      "D):   Neither prime nor composite"
    ],
    "correctAnswer": "B",
    "explanation": "7 × 11 × 13 + 13 = 13 × 78, so it is a composite number."
  },
  {
    "id": "ch1-mcq-15",
    "question": "The exponent of 2 in the prime factorisation of 144 is:",
    "options": [
      "A):   2",
      "B):   3",
      "C):   4",
      "D):   5"
    ],
    "correctAnswer": "C",
    "explanation": "144 = 2 × 2 × 2 × 2 × 3 × 3 = 2⁴ × 3². The exponent of 2 is 4."
  },
  {
    "id": "ch1-mcq-16",
    "question": "The prime factorisation of 156 is:",
    "options": [
      "A):   2² × 3 × 13",
      "B):   2 × 3² × 13",
      "C):   2² × 3² × 13",
      "D):   2³ × 3 × 13"
    ],
    "correctAnswer": "A",
    "explanation": "156 = 2 × 2 × 3 × 13 = 2² × 3 × 13."
  },
  {
    "id": "ch1-mcq-17",
    "question": "Why can the number 6ⁿ never end with the digit 0?",
    "options": [
      "A):   Its prime factors do not include 5",
      "B):   It is always an odd number",
      "C):   It is always a prime number",
      "D):   Its prime factors include 7"
    ],
    "correctAnswer": "A",
    "explanation": "6ⁿ = 2ⁿ × 3ⁿ has no factor 5, so it is not divisible by 10."
  },
  {
    "id": "ch1-mcq-18",
    "question": "If HCF(a, b) = 4 and a × b = 96, then LCM(a, b) is:",
    "options": [
      "A):   12",
      "B):   384",
      "C):   92",
      "D):   24"
    ],
    "correctAnswer": "D",
    "explanation": "LCM = (a × b) ÷ HCF = 96 ÷ 4 = 24."
  },
  {
    "id": "ch1-mcq-19",
    "question": "The HCF of 8, 9 and 25 is:",
    "options": [
      "A):   0",
      "B):   2",
      "C):   5",
      "D):   1"
    ],
    "correctAnswer": "D",
    "explanation": "8 = 2³, 9 = 3² and 25 = 5² have no common prime factor, so HCF = 1."
  },
  {
    "id": "ch1-mcq-20",
    "question": "To prove that √2 is irrational, we first assume that √2 is:",
    "options": [
      "A):   irrational",
      "B):   a prime number",
      "C):   an integer",
      "D):   rational"
    ],
    "correctAnswer": "D",
    "explanation": "We assume √2 is rational and then reach a contradiction."
  }
],
  isHtmlView: true,
  htmlOverview: "\n\n\n\n<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 2.1; margin-bottom: 14px; font-weight: 500; }\n  .sub-item { margin-top: 18px; padding-top: 18px; border-top: 1px dashed rgba(255, 62, 165, 0.2); }\n  .sub-item:first-child { margin-top: 0; padding-top: 0; border-top: none; }\n  .sub-q { font-size: 15.5px; color: #FFFFFF; font-weight: 600; margin-bottom: 12px; line-height: 2.3; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FE9CCE; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step div { margin-top: 6px; margin-bottom: 6px; }\n  .reason { color: #94A3B8; font-size: 13.5px; font-style: italic; display: inline-block; margin-left: 8px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FE9CCE; padding: 3px 8px; border-radius: 6px; font-size: 13px; font-weight: 600; display: inline-block; margin: 6px 0; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 14px; margin: 16px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 10px 8px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; box-shadow: 0 3px 12px rgba(0,0,0,0.25); }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 10px; font-weight: 500; }\n</style>\n\n<div style=\"padding: 4px 2px;\">\n\n\n  <!-- 1. Real Numbers -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 1. Real Numbers (&#8477;)</div>\n    <div class=\"q-text\">Real numbers = Rational numbers + Irrational numbers</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-step\">\n        <div><b style=\"color: #FF3EA5;\">Natural (&#8469;):</b> 1, 2, 3, ...</div>\n        <div><b style=\"color: #FF3EA5;\">Whole (W):</b> 0, 1, 2, 3, ...</div>\n        <div><b style=\"color: #FF3EA5;\">Integers (&#8484;):</b> ..., &minus;2, &minus;1, 0, 1, 2, ...</div>\n        <div><b style=\"color: #FF3EA5;\">Rational (&#8474;):</b> <span class=\"frac\"><span class=\"num\">p</span><span class=\"den\">q</span></span>, p and q integers, q &ne; 0</div>\n        <div><b style=\"color: #FF3EA5;\">Irrational:</b> cannot be written as <span class=\"frac\"><span class=\"num\">p</span><span class=\"den\">q</span></span>; e.g. &radic;2, &radic;3, &radic;5, &pi;</div>\n        <div><b style=\"color: #4CAF50;\">&#8469; &sub; W &sub; &#8484; &sub; &#8474; &sub; &#8477;</b></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- 2. Fundamental Theorem of Arithmetic -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 2. Fundamental Theorem of Arithmetic</div>\n    <div class=\"q-text\">Every composite number can be written as a product of primes, and this factorisation is unique (apart from the order of the factors).</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-step\">\n        <div>Example:</div>\n        <div>140 = 2 &times; 2 &times; 5 &times; 7</div>\n        <div>= 2<sup>2</sup> &times; 5 &times; 7</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- 3. HCF and LCM -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 3. HCF and LCM by Prime Factorisation</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-step\">\n        <div><b style=\"color: #FF3EA5;\">HCF</b> = product of the <b>smallest</b> power of each <b>common</b> prime factor</div>\n        <div><b style=\"color: #00E676;\">LCM</b> = product of the <b>greatest</b> power of <b>every</b> prime factor</div>\n        <div>Example: 6 = 2 &times; 3, &nbsp;20 = 2<sup>2</sup> &times; 5</div>\n        <div>HCF(6, 20) = 2</div>\n        <div>LCM(6, 20) = 2<sup>2</sup> &times; 3 &times; 5 = 60</div>\n      </div>\n    </div>\n    <div class=\"sol-box\" style=\"margin-top: 14px;\">\n      <div class=\"sol-step\">\n        <div>For any <b>two</b> positive integers a and b:</div>\n        <div style=\"text-align: center;\"><span class=\"prop-chip\" style=\"font-size: 15.5px; padding: 6px 14px; border-color: #FFD54F; color: #FFE082;\">HCF(a, b) &times; LCM(a, b) = a &times; b</span></div>\n        <div>LCM(a, b) = <span class=\"frac\"><span class=\"num\">a &times; b</span><span class=\"den\">HCF(a, b)</span></span></div>\n        <div><span class=\"reason\">This is true only for two numbers, not for three.</span></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- 4. Numbers ending in 0 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 4. When Can a Number End in 0?</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-step\">\n        <div>A number ends in 0 only if it is divisible by 10 = 2 &times; 5.</div>\n        <div>So its prime factors must include both 2 and 5.</div>\n        <div>4<sup>n</sup> = 2<sup>2n</sup> &nbsp;(no factor 5)</div>\n        <div>6<sup>n</sup> = 2<sup>n</sup> &times; 3<sup>n</sup> &nbsp;(no factor 5)</div>\n        <div>So 4<sup>n</sup> and 6<sup>n</sup> never end in 0.</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- 5. Irrationality proofs -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 5. Proving a Number Irrational</div>\n    <div class=\"q-text\"><b>Theorem 1.2:</b> If a prime p divides a<sup>2</sup>, then p divides a (a is a positive integer).</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-step\">\n        <div style=\"font-weight: 700; color: #FE9CCE;\">Method of contradiction (for &radic;p, p prime):</div>\n        <div>1. Assume &radic;p = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span>, a and b co-prime, b &ne; 0.</div>\n        <div>2. Squaring: a<sup>2</sup> = pb<sup>2</sup>, so p divides a.</div>\n        <div>3. Put a = pc: b<sup>2</sup> = pc<sup>2</sup>, so p divides b.</div>\n        <div>4. p is a common factor of a and b &mdash; contradiction.</div>\n        <div>So &radic;p is irrational.</div>\n      </div>\n    </div>\n  </div>\n\n  <!-- 6. Quick Revision -->\n  <div class=\"q-card\" style=\"border-color: #4CAF50;\">\n    <div class=\"q-title\" style=\"color: #4CAF50;\">✦ 6. Quick Revision</div>\n    <div class=\"sol-step\" style=\"color: #FFFFFF;\">\n      <div><b>Prime:</b> exactly two factors, 1 and itself.</div>\n      <div><b>Composite:</b> more than two factors.</div>\n      <div><b>Co-prime:</b> HCF(a, b) = 1.</div>\n      <div><b>Rational &plusmn; Irrational</b> = Irrational</div>\n      <div><b>Non-zero Rational &times; Irrational</b> = Irrational</div>\n    </div>\n  </div>\n\n</div>\n",
  htmlExercises: {
    examples: "\n\n\n\n<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 2.1; margin-bottom: 14px; font-weight: 500; }\n  .sub-item { margin-top: 18px; padding-top: 18px; border-top: 1px dashed rgba(255, 62, 165, 0.2); }\n  .sub-item:first-child { margin-top: 0; padding-top: 0; border-top: none; }\n  .sub-q { font-size: 15.5px; color: #FFFFFF; font-weight: 600; margin-bottom: 12px; line-height: 2.3; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FE9CCE; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step div { margin-top: 6px; margin-bottom: 6px; }\n  .reason { color: #94A3B8; font-size: 13.5px; font-style: italic; display: inline-block; margin-left: 8px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FE9CCE; padding: 3px 8px; border-radius: 6px; font-size: 13px; font-weight: 600; display: inline-block; margin: 6px 0; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 14px; margin: 16px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 10px 8px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; box-shadow: 0 3px 12px rgba(0,0,0,0.25); }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 10px; font-weight: 500; }\n  .q-card .q-text, .q-card .sub-q { color: #FF3EA5 !important; text-align: justify !important; }\n</style>\n\n<div style=\"padding: 4px 2px;\">\n\n\n  <!-- EXAMPLE 1 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Example 1:</div>\n    <div class=\"q-text\">Check whether 4<sup>n</sup> can end with the digit 0 for any natural number <i>n</i>.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>4ⁿ = (2²)ⁿ</div>\n        <div>= 2²ⁿ</div>\n        <div>The only prime factor of 4ⁿ is 2.</div>\n        <div>A number ending with the digit 0 is divisible by 10.</div>\n        <div>10 = 2 × 5</div>\n        <div>So, 5 must be a prime factor of that number.</div>\n        <div>But 5 is not a prime factor of 4ⁿ. &nbsp;(Fundamental Theorem of Arithmetic)</div>\n        <div>∴ 4ⁿ cannot end with the digit 0.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">No, 4ⁿ cannot end with the digit 0 for any natural number <i>n</i>.</span></div>\n    </div>\n  </div>\n\n  <!-- EXAMPLE 2 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Example 2:</div>\n    <div class=\"q-text\">Find the LCM and HCF of 6 and 20 by the prime factorisation method.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div><span class=\"method\">By prime factorisation:</span></div>\n        <div>6 = 2 × 3</div>\n        <div>20 = 2 × 2 × 5</div>\n        <div>= 2² × 5</div>\n        <div>HCF(6, 20) = 2</div>\n        <div>LCM(6, 20) = 2² × 3 × 5</div>\n        <div>= 4 × 3 × 5</div>\n        <div>= 60</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 2, &nbsp;LCM = 60</span></div>\n    </div>\n  </div>\n\n  <!-- EXAMPLE 3 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Example 3:</div>\n    <div class=\"q-text\">Find the HCF of 96 and 404 by the prime factorisation method. Hence, find their LCM.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div><span class=\"method\">By prime factorisation:</span></div>\n        <div>96 = 2 × 2 × 2 × 2 × 2 × 3</div>\n        <div>= 2⁵ × 3</div>\n        <div>404 = 2 × 2 × 101</div>\n        <div>= 2² × 101</div>\n        <div>HCF(96, 404) = 2²</div>\n        <div>= 4</div>\n        <div><span class=\"method\">Using HCF × LCM = product of the numbers:</span></div>\n        <div>4 × LCM = 96 × 404</div>\n        <div>LCM = <span class=\"frac\"><span class=\"num\">96 × 404</span><span class=\"den\">4</span></span></div>\n        <div>= 96 × 101</div>\n        <div>= 9696</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 4, &nbsp;LCM = 9696</span></div>\n    </div>\n  </div>\n\n  <!-- EXAMPLE 4 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Example 4:</div>\n    <div class=\"q-text\">Find the HCF and LCM of 6, 72 and 120, using the prime factorisation method.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div><span class=\"method\">By prime factorisation:</span></div>\n        <div>6 = 2 × 3</div>\n        <div>72 = 2 × 2 × 2 × 3 × 3</div>\n        <div>= 2³ × 3²</div>\n        <div>120 = 2 × 2 × 2 × 3 × 5</div>\n        <div>= 2³ × 3 × 5</div>\n        <div>HCF(6, 72, 120) = 2 × 3</div>\n        <div>= 6</div>\n        <div>LCM(6, 72, 120) = 2³ × 3² × 5</div>\n        <div>= 8 × 9 × 5</div>\n        <div>= 360</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 6, &nbsp;LCM = 360</span></div>\n    </div>\n  </div>\n\n  <!-- EXAMPLE 5 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Example 5:</div>\n    <div class=\"q-text\">Prove that &radic;3 is irrational.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>To prove: √3 is irrational</div>\n        <div><span class=\"method\">Proof:</span></div>\n        <div>Let √3 be rational.</div>\n        <div>∴ √3 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, b ≠ 0)</div>\n        <div>b√3 = a</div>\n        <div><span class=\"method\">Squaring both sides:</span></div>\n        <div>3b² = a² &nbsp;...(1)</div>\n        <div>∴ 3 divides a²</div>\n        <div>∴ 3 divides a &nbsp;(Theorem 1.2)</div>\n        <div>Let a = 3c &nbsp;(c is an integer)</div>\n        <div><span class=\"method\">Putting a = 3c in (1):</span></div>\n        <div>3b² = (3c)²</div>\n        <div>3b² = 9c²</div>\n        <div><span class=\"method\">Dividing both sides by 3:</span></div>\n        <div>b² = 3c²</div>\n        <div>∴ 3 divides b²</div>\n        <div>∴ 3 divides b &nbsp;(Theorem 1.2)</div>\n        <div>∴ 3 is a common factor of a and b.</div>\n        <div>But this contradicts that a and b are co-prime.</div>\n        <div>∴ √3 is irrational.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">√3 is irrational (Hence proved)</span></div>\n    </div>\n  </div>\n\n  <!-- EXAMPLE 6 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Example 6:</div>\n    <div class=\"q-text\">Show that 5 &minus; &radic;3 is irrational.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>To prove: 5 − √3 is irrational</div>\n        <div><span class=\"method\">Proof:</span></div>\n        <div>Let 5 − √3 be rational.</div>\n        <div>∴ 5 − √3 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, b ≠ 0)</div>\n        <div><span class=\"method\">Transposing √3 to RHS:</span></div>\n        <div>5 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> + √3</div>\n        <div><span class=\"method\">Transposing <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> to LHS:</span></div>\n        <div>5 − <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> = √3</div>\n        <div><span class=\"method\">Taking LCM:</span></div>\n        <div><span class=\"frac\"><span class=\"num\">5b − a</span><span class=\"den\">b</span></span> = √3</div>\n        <div>a and b are integers, so <span class=\"frac\"><span class=\"num\">5b − a</span><span class=\"den\">b</span></span> is rational.</div>\n        <div>∴ √3 is rational.</div>\n        <div>But this contradicts the fact that √3 is irrational.</div>\n        <div>∴ 5 − √3 is irrational.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">5 − √3 is irrational (Hence proved)</span></div>\n    </div>\n  </div>\n\n  <!-- EXAMPLE 7 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Example 7:</div>\n    <div class=\"q-text\">Show that 3&radic;2 is irrational.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>To prove: 3√2 is irrational</div>\n        <div><span class=\"method\">Proof:</span></div>\n        <div>Let 3√2 be rational.</div>\n        <div>∴ 3√2 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, b ≠ 0)</div>\n        <div><span class=\"method\">Dividing both sides by 3:</span></div>\n        <div>√2 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">3b</span></span></div>\n        <div>a and b are integers, so <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">3b</span></span> is rational.</div>\n        <div>∴ √2 is rational.</div>\n        <div>But this contradicts the fact that √2 is irrational.</div>\n        <div>∴ 3√2 is irrational.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">3√2 is irrational (Hence proved)</span></div>\n    </div>\n  </div>\n\n</div>\n",
    exercise1: "\n\n\n\n<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 2.1; margin-bottom: 14px; font-weight: 500; }\n  .sub-item { margin-top: 18px; padding-top: 18px; border-top: 1px dashed rgba(255, 62, 165, 0.2); }\n  .sub-item:first-child { margin-top: 0; padding-top: 0; border-top: none; }\n  .sub-q { font-size: 15.5px; color: #FFFFFF; font-weight: 600; margin-bottom: 12px; line-height: 2.3; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FE9CCE; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step div { margin-top: 6px; margin-bottom: 6px; }\n  .reason { color: #94A3B8; font-size: 13.5px; font-style: italic; display: inline-block; margin-left: 8px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FE9CCE; padding: 3px 8px; border-radius: 6px; font-size: 13px; font-weight: 600; display: inline-block; margin: 6px 0; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 14px; margin: 16px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 10px 8px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; box-shadow: 0 3px 12px rgba(0,0,0,0.25); }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 10px; font-weight: 500; }\n  .q-card .q-text, .q-card .sub-q { color: #FF3EA5 !important; text-align: justify !important; }\n</style>\n\n<div style=\"padding: 4px 2px;\">\n\n\n  <!-- QUESTION 1 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 1:</div>\n    <div class=\"q-text\">Express each number as a product of its prime factors:</div>\n\n    <!-- Part (i) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(i)</b> 140</div>\n      <div class=\"diagram-card\">\n        <div class=\"diagram-wrapper\">\n          <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 245\"><rect width=\"320\" height=\"245\" fill=\"#1E1E2E\" rx=\"8\"/><line x1=\"130\" x2=\"70\" y1=\"28\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><line x1=\"130\" x2=\"190\" y1=\"28\" y2=\"90\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><line x1=\"190\" x2=\"140\" y1=\"90\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><line x1=\"190\" x2=\"240\" y1=\"90\" y2=\"152\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><line x1=\"240\" x2=\"200\" y1=\"152\" y2=\"214\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><line x1=\"240\" x2=\"280\" y1=\"152\" y2=\"214\" stroke=\"#CBD5E1\" stroke-width=\"2\"/><circle cx=\"130\" cy=\"28\" r=\"21\" fill=\"#5B2749\" stroke=\"#FF3EA5\" stroke-width=\"2.5\"/><text x=\"130\" y=\"33\" fill=\"#FFF\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\">140</text><circle cx=\"70\" cy=\"90\" r=\"19\" fill=\"#1B3A24\" stroke=\"#4CAF50\" stroke-width=\"2.5\"/><text x=\"70\" y=\"95\" fill=\"#FFF\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\">2</text><circle cx=\"190\" cy=\"90\" r=\"19\" fill=\"#5B2749\" stroke=\"#FF3EA5\" stroke-width=\"2.5\"/><text x=\"190\" y=\"95\" fill=\"#FFF\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\">70</text><circle cx=\"140\" cy=\"152\" r=\"19\" fill=\"#1B3A24\" stroke=\"#4CAF50\" stroke-width=\"2.5\"/><text x=\"140\" y=\"157\" fill=\"#FFF\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\">2</text><circle cx=\"240\" cy=\"152\" r=\"19\" fill=\"#5B2749\" stroke=\"#FF3EA5\" stroke-width=\"2.5\"/><text x=\"240\" y=\"157\" fill=\"#FFF\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\">35</text><circle cx=\"200\" cy=\"214\" r=\"19\" fill=\"#1B3A24\" stroke=\"#4CAF50\" stroke-width=\"2.5\"/><text x=\"200\" y=\"219\" fill=\"#FFF\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\">5</text><circle cx=\"280\" cy=\"214\" r=\"19\" fill=\"#1B3A24\" stroke=\"#4CAF50\" stroke-width=\"2.5\"/><text x=\"280\" y=\"219\" fill=\"#FFF\" font-size=\"15\" font-weight=\"800\" text-anchor=\"middle\">7</text><circle cx=\"22\" cy=\"200\" r=\"6\" fill=\"#1B3A24\" stroke=\"#4CAF50\" stroke-width=\"2\"/><text x=\"33\" y=\"204\" fill=\"#A5D6A7\" font-size=\"12\" font-weight=\"700\">Prime</text><circle cx=\"22\" cy=\"222\" r=\"6\" fill=\"#5B2749\" stroke=\"#FF3EA5\" stroke-width=\"2\"/><text x=\"33\" y=\"226\" fill=\"#FE9CCE\" font-size=\"12\" font-weight=\"700\">Composite</text></svg>\n        </div>\n        <div class=\"diagram-caption\">Factor tree: 140 = 2 &times; 2 &times; 5 &times; 7</div>\n      </div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>140 = 2 × 70</div>\n          <div>= 2 × 2 × 35</div>\n          <div>= 2 × 2 × 5 × 7</div>\n          <div>= 2² × 5 × 7</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">140 = 2² × 5 × 7</span></div>\n      </div>\n    </div>\n\n    <!-- Part (ii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(ii)</b> 156</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>156 = 2 × 78</div>\n          <div>= 2 × 2 × 39</div>\n          <div>= 2 × 2 × 3 × 13</div>\n          <div>= 2² × 3 × 13</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">156 = 2² × 3 × 13</span></div>\n      </div>\n    </div>\n\n    <!-- Part (iii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(iii)</b> 3825</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>3825 = 3 × 1275</div>\n          <div>= 3 × 3 × 425</div>\n          <div>= 3 × 3 × 5 × 85</div>\n          <div>= 3 × 3 × 5 × 5 × 17</div>\n          <div>= 3² × 5² × 17</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">3825 = 3² × 5² × 17</span></div>\n      </div>\n    </div>\n\n    <!-- Part (iv) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(iv)</b> 5005</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>5005 = 5 × 1001</div>\n          <div>= 5 × 7 × 143</div>\n          <div>= 5 × 7 × 11 × 13</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">5005 = 5 × 7 × 11 × 13</span></div>\n      </div>\n    </div>\n\n    <!-- Part (v) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(v)</b> 7429</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>7429 = 17 × 437</div>\n          <div>= 17 × 19 × 23</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">7429 = 17 × 19 × 23</span></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- QUESTION 2 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 2:</div>\n    <div class=\"q-text\">Find the LCM and HCF of the following pairs of integers and verify that LCM &times; HCF = product of the two numbers.</div>\n\n    <!-- Part (i) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(i)</b> 26 and 91</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div><span class=\"method\">By prime factorisation:</span></div>\n          <div>26 = 2 × 13</div>\n          <div>91 = 7 × 13</div>\n          <div>HCF(26, 91) = 13</div>\n          <div>LCM(26, 91) = 2 × 7 × 13</div>\n          <div>= 182</div>\n          <div><span class=\"method\">Verification:</span></div>\n          <div>LCM × HCF = 182 × 13</div>\n          <div>= 2366</div>\n          <div>Product of the numbers = 26 × 91</div>\n          <div>= 2366</div>\n          <div>∴ LCM × HCF = Product of the two numbers</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 13, &nbsp;LCM = 182 &nbsp;(Verified)</span></div>\n      </div>\n    </div>\n\n    <!-- Part (ii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(ii)</b> 510 and 92</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div><span class=\"method\">By prime factorisation:</span></div>\n          <div>510 = 2 × 3 × 5 × 17</div>\n          <div>92 = 2 × 2 × 23</div>\n          <div>= 2² × 23</div>\n          <div>HCF(510, 92) = 2</div>\n          <div>LCM(510, 92) = 2² × 3 × 5 × 17 × 23</div>\n          <div>= 4 × 3 × 5 × 17 × 23</div>\n          <div>= 60 × 391</div>\n          <div>= 23460</div>\n          <div><span class=\"method\">Verification:</span></div>\n          <div>LCM × HCF = 23460 × 2</div>\n          <div>= 46920</div>\n          <div>Product of the numbers = 510 × 92</div>\n          <div>= 46920</div>\n          <div>∴ LCM × HCF = Product of the two numbers</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 2, &nbsp;LCM = 23460 &nbsp;(Verified)</span></div>\n      </div>\n    </div>\n\n    <!-- Part (iii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(iii)</b> 336 and 54</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div><span class=\"method\">By prime factorisation:</span></div>\n          <div>336 = 2 × 2 × 2 × 2 × 3 × 7</div>\n          <div>= 2⁴ × 3 × 7</div>\n          <div>54 = 2 × 3 × 3 × 3</div>\n          <div>= 2 × 3³</div>\n          <div>HCF(336, 54) = 2 × 3</div>\n          <div>= 6</div>\n          <div>LCM(336, 54) = 2⁴ × 3³ × 7</div>\n          <div>= 16 × 27 × 7</div>\n          <div>= 432 × 7</div>\n          <div>= 3024</div>\n          <div><span class=\"method\">Verification:</span></div>\n          <div>LCM × HCF = 3024 × 6</div>\n          <div>= 18144</div>\n          <div>Product of the numbers = 336 × 54</div>\n          <div>= 18144</div>\n          <div>∴ LCM × HCF = Product of the two numbers</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 6, &nbsp;LCM = 3024 &nbsp;(Verified)</span></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- QUESTION 3 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 3:</div>\n    <div class=\"q-text\">Find the LCM and HCF of the following integers by applying the prime factorisation method:</div>\n\n    <!-- Part (i) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(i)</b> 12, 15 and 21</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div><span class=\"method\">By prime factorisation:</span></div>\n          <div>12 = 2 × 2 × 3</div>\n          <div>= 2² × 3</div>\n          <div>15 = 3 × 5</div>\n          <div>21 = 3 × 7</div>\n          <div>HCF(12, 15, 21) = 3</div>\n          <div>LCM(12, 15, 21) = 2² × 3 × 5 × 7</div>\n          <div>= 4 × 3 × 5 × 7</div>\n          <div>= 420</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 3, &nbsp;LCM = 420</span></div>\n      </div>\n    </div>\n\n    <!-- Part (ii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(ii)</b> 17, 23 and 29</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div><span class=\"method\">By prime factorisation:</span></div>\n          <div>17 = 1 × 17</div>\n          <div>23 = 1 × 23</div>\n          <div>29 = 1 × 29</div>\n          <div>HCF(17, 23, 29) = 1</div>\n          <div>LCM(17, 23, 29) = 17 × 23 × 29</div>\n          <div>= 391 × 29</div>\n          <div>= 11339</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 1, &nbsp;LCM = 11339</span></div>\n      </div>\n    </div>\n\n    <!-- Part (iii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(iii)</b> 8, 9 and 25</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div><span class=\"method\">By prime factorisation:</span></div>\n          <div>8 = 2 × 2 × 2</div>\n          <div>= 2³</div>\n          <div>9 = 3 × 3</div>\n          <div>= 3²</div>\n          <div>25 = 5 × 5</div>\n          <div>= 5²</div>\n          <div>HCF(8, 9, 25) = 1</div>\n          <div>LCM(8, 9, 25) = 2³ × 3² × 5²</div>\n          <div>= 8 × 9 × 25</div>\n          <div>= 72 × 25</div>\n          <div>= 1800</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">HCF = 1, &nbsp;LCM = 1800</span></div>\n      </div>\n    </div>\n  </div>\n\n  <!-- QUESTION 4 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 4:</div>\n    <div class=\"q-text\">Given that HCF (306, 657) = 9, find LCM (306, 657).</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>HCF(306, 657) = 9</div>\n        <div><span class=\"method\">Using HCF × LCM = product of the numbers:</span></div>\n        <div>9 × LCM = 306 × 657</div>\n        <div>LCM = <span class=\"frac\"><span class=\"num\">306 × 657</span><span class=\"den\">9</span></span></div>\n        <div>= 34 × 657</div>\n        <div>= 22338</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">LCM (306, 657) = 22338</span></div>\n    </div>\n  </div>\n\n  <!-- QUESTION 5 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 5:</div>\n    <div class=\"q-text\">Check whether 6<sup>n</sup> can end with the digit 0 for any natural number <i>n</i>.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>6ⁿ = (2 × 3)ⁿ</div>\n        <div>= 2ⁿ × 3ⁿ</div>\n        <div>The only prime factors of 6ⁿ are 2 and 3.</div>\n        <div>A number ending with the digit 0 is divisible by 10.</div>\n        <div>10 = 2 × 5</div>\n        <div>So, 5 must be a prime factor of that number.</div>\n        <div>But 5 is not a prime factor of 6ⁿ. &nbsp;(Fundamental Theorem of Arithmetic)</div>\n        <div>∴ 6ⁿ cannot end with the digit 0.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">No, 6ⁿ cannot end with the digit 0 for any natural number <i>n</i>.</span></div>\n    </div>\n  </div>\n\n  <!-- QUESTION 6 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 6:</div>\n    <div class=\"q-text\">Explain why 7 &times; 11 &times; 13 + 13 and 7 &times; 6 &times; 5 &times; 4 &times; 3 &times; 2 &times; 1 + 5 are composite numbers.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>7 × 11 × 13 + 13</div>\n        <div><span class=\"method\">Taking 13 common:</span></div>\n        <div>= 13 × (7 × 11 + 1)</div>\n        <div>= 13 × (77 + 1)</div>\n        <div>= 13 × 78</div>\n        <div>It has factors 13 and 78 other than 1 and itself.</div>\n        <div>∴ 7 × 11 × 13 + 13 is a composite number.</div>\n        <div>7 × 6 × 5 × 4 × 3 × 2 × 1 + 5</div>\n        <div><span class=\"method\">Taking 5 common:</span></div>\n        <div>= 5 × (7 × 6 × 4 × 3 × 2 × 1 + 1)</div>\n        <div>= 5 × (1008 + 1)</div>\n        <div>= 5 × 1009</div>\n        <div>It has factors 5 and 1009 other than 1 and itself.</div>\n        <div>∴ 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 is a composite number.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Both numbers are composite numbers.</span></div>\n    </div>\n  </div>\n\n  <!-- QUESTION 7 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 7:</div>\n    <div class=\"q-text\">There is a circular path around a sports field. Sonia takes 18 minutes to drive one round of the field, while Ravi takes 12 minutes for the same. Suppose they both start at the same point and at the same time, and go in the same direction. After how many minutes will they meet again at the starting point?</div>\n    <div class=\"diagram-card\">\n      <div class=\"diagram-wrapper\">\n        <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 200\"><rect width=\"340\" height=\"200\" fill=\"#1E1E2E\" rx=\"8\"/><ellipse cx=\"185\" cy=\"92\" fill=\"none\" stroke=\"#4CAF50\" stroke-width=\"7\" rx=\"125\" ry=\"58\"/><ellipse cx=\"185\" cy=\"92\" fill=\"none\" stroke=\"#1E1E2E\" stroke-dasharray=\"6 5\" stroke-width=\"1.5\" rx=\"125\" ry=\"58\"/><text x=\"185\" y=\"97\" fill=\"#FFF\" font-size=\"14\" font-weight=\"800\" text-anchor=\"middle\">Sports Field</text><path fill=\"none\" stroke=\"#FFD54F\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2.5\" d=\"M168 22h34m-8-6 8 6-8 6\"/><text x=\"210\" y=\"26\" fill=\"#FFD54F\" font-size=\"11.5\" font-weight=\"700\">same direction</text><circle cx=\"60\" cy=\"92\" r=\"7\" fill=\"#FF3EA5\" stroke=\"#FFF\" stroke-width=\"2\"/><text x=\"48\" y=\"96\" fill=\"#FFF\" font-size=\"13\" font-weight=\"800\" text-anchor=\"end\">Start</text><rect width=\"125\" height=\"26\" x=\"40\" y=\"164\" fill=\"#5B2749\" stroke=\"#FF3EA5\" stroke-width=\"1.5\" rx=\"6\"/><text x=\"102.5\" y=\"181\" fill=\"#FFF\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Sonia: 18 min/round</text><rect width=\"125\" height=\"26\" x=\"185\" y=\"164\" fill=\"#16324F\" stroke=\"#42A5F5\" stroke-width=\"1.5\" rx=\"6\"/><text x=\"247.5\" y=\"181\" fill=\"#FFF\" font-size=\"12\" font-weight=\"700\" text-anchor=\"middle\">Ravi: 12 min/round</text></svg>\n      </div>\n      <div class=\"diagram-caption\">They meet at the start after LCM(18, 12) minutes.</div>\n    </div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>Sonia takes 18 minutes for one round.</div>\n        <div>Ravi takes 12 minutes for one round.</div>\n        <div>They meet again at the starting point after LCM(18, 12) minutes.</div>\n        <div><span class=\"method\">By prime factorisation:</span></div>\n        <div>18 = 2 × 3 × 3</div>\n        <div>= 2 × 3²</div>\n        <div>12 = 2 × 2 × 3</div>\n        <div>= 2² × 3</div>\n        <div>LCM(18, 12) = 2² × 3²</div>\n        <div>= 4 × 9</div>\n        <div>= 36</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">They will meet again at the starting point after 36 minutes.</span></div>\n    </div>\n  </div>\n\n</div>\n",
    exercise2: "\n\n\n\n<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 2.1; margin-bottom: 14px; font-weight: 500; }\n  .sub-item { margin-top: 18px; padding-top: 18px; border-top: 1px dashed rgba(255, 62, 165, 0.2); }\n  .sub-item:first-child { margin-top: 0; padding-top: 0; border-top: none; }\n  .sub-q { font-size: 15.5px; color: #FFFFFF; font-weight: 600; margin-bottom: 12px; line-height: 2.3; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FE9CCE; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step div { margin-top: 6px; margin-bottom: 6px; }\n  .reason { color: #94A3B8; font-size: 13.5px; font-style: italic; display: inline-block; margin-left: 8px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FE9CCE; padding: 3px 8px; border-radius: 6px; font-size: 13px; font-weight: 600; display: inline-block; margin: 6px 0; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 14px; margin: 16px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 10px 8px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; box-shadow: 0 3px 12px rgba(0,0,0,0.25); }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 10px; font-weight: 500; }\n  .q-card .q-text, .q-card .sub-q { color: #FF3EA5 !important; text-align: justify !important; }\n</style>\n\n<div style=\"padding: 4px 2px;\">\n\n\n  <!-- QUESTION 1 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 1:</div>\n    <div class=\"q-text\">Prove that &radic;5 is irrational.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>To prove: √5 is irrational</div>\n        <div><span class=\"method\">Proof:</span></div>\n        <div>Let √5 be rational.</div>\n        <div>∴ √5 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, b ≠ 0)</div>\n        <div>b√5 = a</div>\n        <div><span class=\"method\">Squaring both sides:</span></div>\n        <div>5b² = a² &nbsp;...(1)</div>\n        <div>∴ 5 divides a²</div>\n        <div>∴ 5 divides a &nbsp;(Theorem 1.2)</div>\n        <div>Let a = 5c &nbsp;(c is an integer)</div>\n        <div><span class=\"method\">Putting a = 5c in (1):</span></div>\n        <div>5b² = (5c)²</div>\n        <div>5b² = 25c²</div>\n        <div><span class=\"method\">Dividing both sides by 5:</span></div>\n        <div>b² = 5c²</div>\n        <div>∴ 5 divides b²</div>\n        <div>∴ 5 divides b &nbsp;(Theorem 1.2)</div>\n        <div>∴ 5 is a common factor of a and b.</div>\n        <div>But this contradicts that a and b are co-prime.</div>\n        <div>∴ √5 is irrational.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">√5 is irrational (Hence proved)</span></div>\n    </div>\n  </div>\n\n  <!-- QUESTION 2 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 2:</div>\n    <div class=\"q-text\">Prove that 3 + 2&radic;5 is irrational.</div>\n    <div class=\"sol-box\">\n      <div class=\"sol-title\">💡 Solution:</div>\n      <div class=\"sol-step\">\n        <div>To prove: 3 + 2√5 is irrational</div>\n        <div><span class=\"method\">Proof:</span></div>\n        <div>Let 3 + 2√5 be rational.</div>\n        <div>∴ 3 + 2√5 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, b ≠ 0)</div>\n        <div><span class=\"method\">Transposing 3 to RHS:</span></div>\n        <div>2√5 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> − 3</div>\n        <div><span class=\"method\">Taking LCM:</span></div>\n        <div>2√5 = <span class=\"frac\"><span class=\"num\">a − 3b</span><span class=\"den\">b</span></span></div>\n        <div><span class=\"method\">Dividing both sides by 2:</span></div>\n        <div>√5 = <span class=\"frac\"><span class=\"num\">a − 3b</span><span class=\"den\">2b</span></span></div>\n        <div>a and b are integers, so <span class=\"frac\"><span class=\"num\">a − 3b</span><span class=\"den\">2b</span></span> is rational.</div>\n        <div>∴ √5 is rational.</div>\n        <div>But this contradicts the fact that √5 is irrational.</div>\n        <div>∴ 3 + 2√5 is irrational.</div>\n      </div>\n      <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">3 + 2√5 is irrational (Hence proved)</span></div>\n    </div>\n  </div>\n\n  <!-- QUESTION 3 -->\n  <div class=\"q-card\">\n    <div class=\"q-title\">Question 3:</div>\n    <div class=\"q-text\">Prove that the following are irrationals:</div>\n\n    <!-- Part (i) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(i)</b> <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">&radic;2</span></span></div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>To prove: <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√2</span></span> is irrational</div>\n          <div><span class=\"method\">Proof:</span></div>\n          <div>Let <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√2</span></span> be rational.</div>\n          <div>∴ <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√2</span></span> = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, a ≠ 0, b ≠ 0)</div>\n          <div><span class=\"method\">Taking reciprocal of both sides:</span></div>\n          <div>√2 = <span class=\"frac\"><span class=\"num\">b</span><span class=\"den\">a</span></span></div>\n          <div>a and b are integers, so <span class=\"frac\"><span class=\"num\">b</span><span class=\"den\">a</span></span> is rational.</div>\n          <div>∴ √2 is rational.</div>\n          <div>But this contradicts the fact that √2 is irrational.</div>\n          <div>∴ <span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√2</span></span> is irrational.</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\"><span class=\"frac\"><span class=\"num\">1</span><span class=\"den\">√2</span></span> is irrational (Hence proved)</span></div>\n      </div>\n    </div>\n\n    <!-- Part (ii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(ii)</b> 7&radic;5</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>To prove: 7√5 is irrational</div>\n          <div><span class=\"method\">Proof:</span></div>\n          <div>Let 7√5 be rational.</div>\n          <div>∴ 7√5 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, b ≠ 0)</div>\n          <div><span class=\"method\">Dividing both sides by 7:</span></div>\n          <div>√5 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">7b</span></span></div>\n          <div>a and b are integers, so <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">7b</span></span> is rational.</div>\n          <div>∴ √5 is rational.</div>\n          <div>But this contradicts the fact that √5 is irrational.</div>\n          <div>∴ 7√5 is irrational.</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">7√5 is irrational (Hence proved)</span></div>\n      </div>\n    </div>\n\n    <!-- Part (iii) -->\n    <div class=\"sub-item\">\n      <div class=\"sub-q\"><b style=\"color: #FF3EA5;\">(iii)</b> 6 + &radic;2</div>\n      <div class=\"sol-box\">\n        <div class=\"sol-title\">💡 Solution:</div>\n        <div class=\"sol-step\">\n          <div>To prove: 6 + √2 is irrational</div>\n          <div><span class=\"method\">Proof:</span></div>\n          <div>Let 6 + √2 be rational.</div>\n          <div>∴ 6 + √2 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> &nbsp;(a and b are co-prime integers, b ≠ 0)</div>\n          <div><span class=\"method\">Transposing 6 to RHS:</span></div>\n          <div>√2 = <span class=\"frac\"><span class=\"num\">a</span><span class=\"den\">b</span></span> − 6</div>\n          <div><span class=\"method\">Taking LCM:</span></div>\n          <div>√2 = <span class=\"frac\"><span class=\"num\">a − 6b</span><span class=\"den\">b</span></span></div>\n          <div>a and b are integers, so <span class=\"frac\"><span class=\"num\">a − 6b</span><span class=\"den\">b</span></span> is rational.</div>\n          <div>∴ √2 is rational.</div>\n          <div>But this contradicts the fact that √2 is irrational.</div>\n          <div>∴ 6 + √2 is irrational.</div>\n        </div>\n        <div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">6 + √2 is irrational (Hence proved)</span></div>\n      </div>\n    </div>\n  </div>\n\n</div>\n",
  },
};
