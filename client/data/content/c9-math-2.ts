import { ChapterContent } from "../types";

export const c9Math2: ChapterContent = {
  id: "c9-math-2",
  number: 2,
  title: "Polynomials",
  introduction:
    "In this chapter, we study a particular type of algebraic expression called a polynomial and the terminology related to it. We also explore the Remainder Theorem, Factor Theorem, and their use in the factorisation of polynomials.",
  definitions: [
    {
      term: "Polynomial",
      description:
        "An expression where the powers of variables are only whole numbers (0, 1, 2...).",
    },
    {
      term: "Degree",
      description: "The highest power of the variable in a polynomial.",
    },
    {
      term: "Zero of a Polynomial",
      description:
        "A value that makes the polynomial equal to zero when substituted.",
    },
  ],
  keyPoints: [
    "A polynomial of degree one is called a linear polynomial.",
    "A polynomial of degree two is called a quadratic polynomial.",
    "A polynomial of degree three is called a cubic polynomial.",
    "A non-zero constant polynomial has no zero.",
    "Every real number is a zero of the zero polynomial.",
  ],
  formulas: [
    { name: "Identity I", formula: "(x + y)² = x² + 2xy + y²" },
    { name: "Identity II", formula: "(x − y)² = x² − 2xy + y²" },
    { name: "Identity III", formula: "x² − y² = (x + y)(x − y)" },
    { name: "Identity IV", formula: "(x + a)(x + b) = x² + (a + b)x + ab" },
  ],
  crux: [
    "Remainder Theorem: If p(x) is divided by (x − a), the remainder is p(a).",
    "Factor Theorem: (x − a) is a factor of p(x) if p(a) = 0.",
    "Splitting the middle term is a key method for factorising quadratic polynomials.",
  ],
  exercises: [
    { id: "ex2-1", name: "Ex 2.1", questions: [] },
    { id: "ex2-2", name: "Ex 2.2", questions: [] },
    { id: "ex2-4", name: "Ex 2.3", questions: [] },
    { id: "ex2-5", name: "Ex 2.4", questions: [] },
  ],
  examples: [],
  theorems: [],
  mcqs: [
    {
      id: "m1",
      question: "Which of the following is a polynomial?",
      options: ["x² + 2x + 1", "√x + 3", "x + ¹⁄ₓ", "x³/² + 1"],
      correctAnswer: "A",
      explanation: "All powers of x are whole numbers, so it is a polynomial.",
    },
    {
      id: "m2",
      question: "The degree of the polynomial 4x⁴ + 0x³ + 0x⁵ + 5x + 7 is:",
      options: ["4", "5", "3", "7"],
      correctAnswer: "A",
      explanation: "0x⁵ and 0x³ vanish, so the highest power left is x⁴: degree 4.",
    },
    {
      id: "m3",
      question: "The zero of the polynomial p(x) = 2x + 5 is:",
      options: ["²⁄₅", "⁵⁄₂", "−⁵⁄₂", "−²⁄₅"],
      correctAnswer: "C",
      explanation: "2x + 5 = 0 gives x = −5/2.",
    },
    {
      id: "m4",
      question: "The value of the polynomial 5x − 4x² + 3 at x = −1 is:",
      options: ["−6", "−3", "2", "−1"],
      correctAnswer: "A",
      explanation: "5(−1) − 4(−1)² + 3 = −5 − 4 + 3 = −6.",
    },
    {
      id: "m5",
      question: "If x + 1 is a factor of x² − k, then the value of k is:",
      options: ["1", "−1", "2", "0"],
      correctAnswer: "A",
      explanation: "p(−1) = 0 gives (−1)² − k = 0, so k = 1.",
    },
    {
      id: "m6",
      question: "The factorisation of x² − 9 is:",
      options: ["(x − 3)²", "(x + 3)(x − 3)", "(x + 9)(x − 9)", "(x + 3)²"],
      correctAnswer: "B",
      explanation: "x² − 9 = x² − 3² = (x + 3)(x − 3).",
    },
    {
      id: "m7",
      question: "The degree of a non-zero constant polynomial is:",
      options: ["0", "1", "Not defined", "Any natural number"],
      correctAnswer: "A",
      explanation: "A constant like 5 = 5x⁰, so its degree is 0.",
    },
    {
      id: "m8",
      question: "The coefficient of x² in 2 + x² + x is:",
      options: ["0", "1", "2", "−1"],
      correctAnswer: "B",
      explanation: "The term x² is 1 × x², so its coefficient is 1.",
    },
    {
      id: "m9",
      question: "A polynomial with one term is called a:",
      options: ["Binomial", "Trinomial", "Monomial", "None of these"],
      correctAnswer: "C",
      explanation: "Mono means one, so a one-term polynomial is a monomial.",
    },
    {
      id: "m10",
      question: "The value of 102² using identity is:",
      options: ["10404", "10204", "10402", "10004"],
      correctAnswer: "A",
      explanation: "(100 + 2)² = 10000 + 400 + 4 = 10404.",
    },
    {
      id: "m11",
      question: "The degree of the polynomial 3x² − 5x + 7 is:",
      options: ["1", "2", "3", "7"],
      correctAnswer: "B",
      explanation: "The highest power of x in 3x² − 5x + 7 is 2.",
    },
    {
      id: "m12",
      question: "A polynomial of degree three is called a:",
      options: ["Linear polynomial", "Quadratic polynomial", "Constant polynomial", "Cubic polynomial"],
      correctAnswer: "D",
      explanation: "A polynomial of degree 3 is called a cubic polynomial.",
    },
    {
      id: "m13",
      question: "Which of these is a binomial?",
      options: ["x³", "x² + x + 1", "x + 5", "7"],
      correctAnswer: "C",
      explanation: "x + 5 has exactly two terms, so it is a binomial.",
    },
    {
      id: "m14",
      question: "If a + b + c = 0, then a³ + b³ + c³ is equal to:",
      options: ["0", "abc", "a + b + c", "3abc"],
      correctAnswer: "D",
      explanation: "As a + b + c = 0, the cube identity gives a³ + b³ + c³ − 3abc = 0.",
    },
    {
      id: "m15",
      question: "The remainder when x² + 3 is divided by x − 1 is:",
      options: ["3", "4", "1", "2"],
      correctAnswer: "B",
      explanation: "By the Remainder Theorem, remainder = p(1) = 1² + 3 = 4.",
    },
    {
      id: "m16",
      question: "Which of these is a factor of x² − 5x + 6?",
      options: ["x − 1", "x + 2", "x − 2", "x + 3"],
      correctAnswer: "C",
      explanation: "p(2) = 4 − 10 + 6 = 0, so x − 2 is a factor.",
    },
    {
      id: "m17",
      question: "The expansion of (x + 3)² is:",
      options: ["x² + 9", "x² + 3x + 9", "x² + 6x + 3", "x² + 6x + 9"],
      correctAnswer: "D",
      explanation: "(x + 3)² = x² + 2 × 3 × x + 3² = x² + 6x + 9.",
    },
    {
      id: "m18",
      question: "Using x² − y² = (x + y)(x − y), the value of 99 × 101 is:",
      options: ["10001", "9990", "9999", "10000"],
      correctAnswer: "C",
      explanation: "(100 − 1)(100 + 1) = 100² − 1² = 10000 − 1 = 9999.",
    },
    {
      id: "m19",
      question: "Every real number is a zero of the:",
      options: ["Linear polynomial", "Zero polynomial", "Cubic polynomial", "Constant polynomial 5"],
      correctAnswer: "B",
      explanation: "The zero polynomial equals 0 for every value of x.",
    },
    {
      id: "m20",
      question: "x³ − y³ is equal to:",
      options: ["(x − y)(x² − xy + y²)", "(x + y)(x² + xy + y²)", "(x − y)³", "(x − y)(x² + xy + y²)"],
      correctAnswer: "D",
      explanation: "By the identity, x³ − y³ = (x − y)(x² + xy + y²).",
    },
  ],
  summary: [
    "A polynomial is an algebraic expression where the powers of variables are whole numbers.",
    "Polynomials are classified as Monomials, Binomials, or Trinomials based on the number of terms.",
    "The Remainder Theorem and Factor Theorem are used to find remainders and check for factors easily.",
  ],
  isHtmlView: true,
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #448AFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #448AFF; padding-left: 15px; margin-top: 15px; background: rgba(68, 138, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #448AFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #448AFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(68, 138, 255, 0.05) !important; border-left: 4px solid #448AFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #448AFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #448AFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #448AFF !important; font-weight: 700; }
        strong { color: #448AFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #448AFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(68, 138, 255, 0.05); color: #448AFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>

<div class="main-wrapper">

    <div class="content-box">
        <div class="section-title">1. Introduction</div>
        <div class="step">You have already studied algebraic expressions like addition, subtraction, multiplication, and division. In this chapter, we focus on a special type of algebraic expression called <strong>Polynomials</strong>.</div>
    </div>

    <div class="content-box">
        <div class="section-title">2. Basic Concepts</div>
        <div class="step"><strong>Polynomial:</strong> An algebraic expression in which the power of the variable is always a whole number (0, 1, 2, 3...).</div>
        <div class="step"><strong>Types of Polynomials (by terms):</strong>
            <ul>
                <li><strong>Monomial:</strong> Has only 1 term. (e.g., 5x)</li>
                <li><strong>Binomial:</strong> Has 2 terms. (e.g., x + 2)</li>
                <li><strong>Trinomial:</strong> Has 3 terms. (e.g., x² + 3x + 1)</li>
            </ul>
        </div>
        <div class="step"><strong>Degree:</strong> The highest power of the variable in a polynomial.
            <ul>
                <li><strong>Linear:</strong> Degree is 1. (e.g., x + 5)</li>
                <li><strong>Quadratic:</strong> Degree is 2. (e.g., x² + 2)</li>
                <li><strong>Cubic:</strong> Degree is 3. (e.g., x³ + x − 1)</li>
            </ul>
        </div>
    </div>

    <div class="content-box">
        <div class="section-title">3. Important Theorems</div>
        <div class="sub-header">Remainder Theorem:</div>
        <div class="step">When a polynomial p(x) is divided by (x − a), the remainder is simply the value of <strong>p(a)</strong>.</div>
        
        <div class="sub-header">Factor Theorem:</div>
        <div class="step">If the value of <strong>p(a) = 0</strong>, then (x − a) is a <strong>factor</strong> of the polynomial p(x).</div>
    </div>

    <div class="content-box">
        <div class="section-title">4. Algebraic Identities</div>
        <div class="formula-box">
            1. (x + y)² = x² + 2xy + y²<br>
            2. (x − y)² = x² − 2xy + y²<br>
            3. x² − y² = (x + y)(x − y)<br>
            4. (x + a)(x + b) = x² + (a + b)x + ab<br>
            5. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx<br>
            6. (x + y)³ = x³ + y³ + 3xy(x + y)<br>
            7. (x − y)³ = x³ − y³ − 3xy(x − y)<br>
            8. x³ + y³ = (x + y)(x² − xy + y²)<br>
            9. x³ − y³ = (x − y)(x² + xy + y²)<br>
            10. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)
        </div>
    </div>

</div>
`,
  htmlExercises: {
    "ex2-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #448AFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #448AFF; padding-left: 15px; margin-top: 15px; background: rgba(68, 138, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #448AFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #448AFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(68, 138, 255, 0.05) !important; border-left: 4px solid #448AFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #448AFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #448AFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #448AFF !important; font-weight: 700; }
        strong { color: #448AFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #448AFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(68, 138, 255, 0.05); color: #448AFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Which of the following expressions are polynomials in one variable and which are not? State reasons for your answer.</div>
        <div class="solution">
          <span class="subpart">(i) 4x² − 3x + 7</span><br/>
          <strong>Solution:</strong><br/>
          Powers of x are 2, 1 and 0.<br/>
          These are whole numbers.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Polynomial in one variable</span></div><br/>
          <br/>
          <span class="subpart">(ii) y² + √2</span><br/>
          <strong>Solution:</strong><br/>
          Powers of y are 2 and 0.<br/>
          These are whole numbers.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Polynomial in one variable</span></div><br/>
          <br/>
          <span class="subpart">(iii) 3√t + t√2</span><br/>
          <strong>Solution:</strong><br/>
          3√t = 3t<sup>½</sup><br/>
          Power of t in 3√t is ½.<br/>
          ½ is not a whole number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Not a polynomial</span></div><br/>
          <br/>
          <span class="subpart">(iv) y + <span class='frac'><span class='num'>2</span><span class='den'>y</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class='frac'><span class='num'>2</span><span class='den'>y</span></span> = 2y⁻¹<br/>
          Power of y is −1.<br/>
          −1 is not a whole number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Not a polynomial</span></div><br/>
          <br/>
          <span class="subpart">(v) x¹⁰ + y³ + t⁵⁰</span><br/>
          <strong>Solution:</strong><br/>
          Variables are x, y and t.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Polynomial in three variables, not in one variable</span></div><br/>
        </div>
        <div class="question">Q2. Write the coefficients of x² in each of the following:</div>
        <div class="solution">
          <span class="subpart">(i) 2 + x² + x</span><br/>
          <strong>Solution:</strong><br/>
          = 2 + 1 × x² + x<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">1</span></div><br/>
          <br/>
          <span class="subpart">(ii) 2 − x² + x³</span><br/>
          <strong>Solution:</strong><br/>
          = 2 + (−1) × x² + x³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−1</span></div><br/>
          <br/>
          <span class="subpart">(iii) <span class='frac'><span class='num'>π</span><span class='den'>2</span></span>x² + x</span><br/>
          <strong>Solution:</strong><br/>
          = <span class='frac'><span class='num'>π</span><span class='den'>2</span></span> × x² + x<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>π</span><span class='den'>2</span></span></span></div><br/>
          <br/>
          <span class="subpart">(iv) √2x − 1</span><br/>
          <strong>Solution:</strong><br/>
          = 0 × x² + √2x − 1<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0</span></div><br/>
        </div>
        <div class="question">Q3. Give one example each of a binomial of degree 35, and of a monomial of degree 100.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Binomial of degree 35: x³⁵ − 1<br/>
          Monomial of degree 100: 2y¹⁰⁰<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x³⁵ − 1 and 2y¹⁰⁰</span></div><br/>
        </div>
        <div class="question">Q4. Write the degree of each of the following polynomials:</div>
        <div class="solution">
          <span class="subpart">(i) 5x³ + 4x² + 7x</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of x is 3.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">3</span></div><br/>
          <br/>
          <span class="subpart">(ii) 4 − y²</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of y is 2.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">2</span></div><br/>
          <br/>
          <span class="subpart">(iii) 5t − √7</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of t is 1.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">1</span></div><br/>
          <br/>
          <span class="subpart">(iv) 3</span><br/>
          <strong>Solution:</strong><br/>
          3 = 3x⁰<br/>
          Highest power of x is 0.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0</span></div><br/>
        </div>
        <div class="question">Q5. Classify the following as linear, quadratic and cubic polynomials:</div>
        <div class="solution">
          <span class="subpart">(i) x² + x</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of x is 2.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Quadratic</span></div><br/>
          <br/>
          <span class="subpart">(ii) x − x³</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of x is 3.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Cubic</span></div><br/>
          <br/>
          <span class="subpart">(iii) y + y² + 4</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of y is 2.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Quadratic</span></div><br/>
          <br/>
          <span class="subpart">(iv) 1 + x</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of x is 1.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Linear</span></div><br/>
          <br/>
          <span class="subpart">(v) 3t</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of t is 1.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Linear</span></div><br/>
          <br/>
          <span class="subpart">(vi) r²</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of r is 2.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Quadratic</span></div><br/>
          <br/>
          <span class="subpart">(vii) 7x³</span><br/>
          <strong>Solution:</strong><br/>
          Highest power of x is 3.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Cubic</span></div><br/>
        </div>
      </div>
`,
    "ex2-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #448AFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #448AFF; padding-left: 15px; margin-top: 15px; background: rgba(68, 138, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #448AFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #448AFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(68, 138, 255, 0.05) !important; border-left: 4px solid #448AFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #448AFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #448AFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #448AFF !important; font-weight: 700; }
        strong { color: #448AFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #448AFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(68, 138, 255, 0.05); color: #448AFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Find the value of the polynomial 5x − 4x² + 3 at:</div>
        <div class="solution">
          <span class="subpart">(i) x = 0</span><br/>
          <strong>Solution:</strong><br/>
          p(x) = 5x − 4x² + 3<br/>
          <span class="method">Putting x = 0:</span><br/>
          p(0) = 5(0) − 4(0)² + 3<br/>
          = 0 − 0 + 3<br/>
          = 3<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">3</span></div><br/>
          <br/>
          <span class="subpart">(ii) x = −1</span><br/>
          <strong>Solution:</strong><br/>
          p(x) = 5x − 4x² + 3<br/>
          <span class="method">Putting x = −1:</span><br/>
          p(−1) = 5(−1) − 4(−1)² + 3<br/>
          = −5 − 4(1) + 3<br/>
          = −5 − 4 + 3<br/>
          = −6<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−6</span></div><br/>
          <br/>
          <span class="subpart">(iii) x = 2</span><br/>
          <strong>Solution:</strong><br/>
          p(x) = 5x − 4x² + 3<br/>
          <span class="method">Putting x = 2:</span><br/>
          p(2) = 5(2) − 4(2)² + 3<br/>
          = 10 − 4(4) + 3<br/>
          = 10 − 16 + 3<br/>
          = −3<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−3</span></div><br/>
        </div>
        <div class="question">Q2. Find p(0), p(1) and p(2) for each of the following polynomials:</div>
        <div class="solution">
          <span class="subpart">(i) p(y) = y² − y + 1</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting y = 0:</span><br/>
          p(0) = (0)² − 0 + 1<br/>
          = 0 − 0 + 1<br/>
          = 1<br/>
          <span class="method">Putting y = 1:</span><br/>
          p(1) = (1)² − 1 + 1<br/>
          = 1 − 1 + 1<br/>
          = 1<br/>
          <span class="method">Putting y = 2:</span><br/>
          p(2) = (2)² − 2 + 1<br/>
          = 4 − 2 + 1<br/>
          = 3<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">p(0) = 1, p(1) = 1, p(2) = 3</span></div><br/>
          <br/>
          <span class="subpart">(ii) p(t) = 2 + t + 2t² − t³</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting t = 0:</span><br/>
          p(0) = 2 + 0 + 2(0)² − (0)³<br/>
          = 2 + 0 + 0 − 0<br/>
          = 2<br/>
          <span class="method">Putting t = 1:</span><br/>
          p(1) = 2 + 1 + 2(1)² − (1)³<br/>
          = 2 + 1 + 2 − 1<br/>
          = 4<br/>
          <span class="method">Putting t = 2:</span><br/>
          p(2) = 2 + 2 + 2(2)² − (2)³<br/>
          = 2 + 2 + 2(4) − 8<br/>
          = 2 + 2 + 8 − 8<br/>
          = 4<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">p(0) = 2, p(1) = 4, p(2) = 4</span></div><br/>
          <br/>
          <span class="subpart">(iii) p(x) = x³</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 0:</span><br/>
          p(0) = (0)³<br/>
          = 0<br/>
          <span class="method">Putting x = 1:</span><br/>
          p(1) = (1)³<br/>
          = 1<br/>
          <span class="method">Putting x = 2:</span><br/>
          p(2) = (2)³<br/>
          = 8<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">p(0) = 0, p(1) = 1, p(2) = 8</span></div><br/>
          <br/>
          <span class="subpart">(iv) p(x) = (x − 1)(x + 1)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 0:</span><br/>
          p(0) = (0 − 1)(0 + 1)<br/>
          = (−1)(1)<br/>
          = −1<br/>
          <span class="method">Putting x = 1:</span><br/>
          p(1) = (1 − 1)(1 + 1)<br/>
          = (0)(2)<br/>
          = 0<br/>
          <span class="method">Putting x = 2:</span><br/>
          p(2) = (2 − 1)(2 + 1)<br/>
          = (1)(3)<br/>
          = 3<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">p(0) = −1, p(1) = 0, p(2) = 3</span></div><br/>
        </div>
        <div class="question">Q3. Verify whether the following are zeroes of the polynomial, indicated against them:</div>
        <div class="solution">
          <span class="subpart">(i) p(x) = 3x + 1, x = −<span class='frac'><span class='num'>1</span><span class='den'>3</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = −<span class='frac'><span class='num'>1</span><span class='den'>3</span></span>:</span><br/>
          p(−<span class='frac'><span class='num'>1</span><span class='den'>3</span></span>) = 3(−<span class='frac'><span class='num'>1</span><span class='den'>3</span></span>) + 1<br/>
          = −1 + 1<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, −<span class='frac'><span class='num'>1</span><span class='den'>3</span></span> is a zero of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(ii) p(x) = 5x − π, x = <span class='frac'><span class='num'>4</span><span class='den'>5</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = <span class='frac'><span class='num'>4</span><span class='den'>5</span></span>:</span><br/>
          p(<span class='frac'><span class='num'>4</span><span class='den'>5</span></span>) = 5(<span class='frac'><span class='num'>4</span><span class='den'>5</span></span>) − π<br/>
          = 4 − π<br/>
          4 − π ≠ 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No, <span class='frac'><span class='num'>4</span><span class='den'>5</span></span> is not a zero of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(iii) p(x) = x² − 1, x = 1, −1</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 1:</span><br/>
          p(1) = (1)² − 1<br/>
          = 1 − 1<br/>
          = 0<br/>
          <span class="method">Putting x = −1:</span><br/>
          p(−1) = (−1)² − 1<br/>
          = 1 − 1<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, 1 and −1 are both zeroes of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(iv) p(x) = (x + 1)(x − 2), x = −1, 2</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = −1:</span><br/>
          p(−1) = (−1 + 1)(−1 − 2)<br/>
          = (0)(−3)<br/>
          = 0<br/>
          <span class="method">Putting x = 2:</span><br/>
          p(2) = (2 + 1)(2 − 2)<br/>
          = (3)(0)<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, −1 and 2 are both zeroes of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(v) p(x) = x², x = 0</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 0:</span><br/>
          p(0) = (0)²<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, 0 is a zero of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(vi) p(x) = lx + m, x = −<span class='frac'><span class='num'>m</span><span class='den'>l</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = −<span class='frac'><span class='num'>m</span><span class='den'>l</span></span>:</span><br/>
          p(−<span class='frac'><span class='num'>m</span><span class='den'>l</span></span>) = l(−<span class='frac'><span class='num'>m</span><span class='den'>l</span></span>) + m<br/>
          = −m + m<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, −<span class='frac'><span class='num'>m</span><span class='den'>l</span></span> is a zero of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(vii) p(x) = 3x² − 1, x = −<span class='frac'><span class='num'>1</span><span class='den'>√3</span></span>, <span class='frac'><span class='num'>2</span><span class='den'>√3</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = −<span class='frac'><span class='num'>1</span><span class='den'>√3</span></span>:</span><br/>
          p(−<span class='frac'><span class='num'>1</span><span class='den'>√3</span></span>) = 3(−<span class='frac'><span class='num'>1</span><span class='den'>√3</span></span>)² − 1<br/>
          = 3 × <span class='frac'><span class='num'>(−1)²</span><span class='den'>(√3)²</span></span> − 1<br/>
          = 3 × <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> − 1<br/>
          = 1 − 1<br/>
          = 0<br/>
          <span class="method">Putting x = <span class='frac'><span class='num'>2</span><span class='den'>√3</span></span>:</span><br/>
          p(<span class='frac'><span class='num'>2</span><span class='den'>√3</span></span>) = 3(<span class='frac'><span class='num'>2</span><span class='den'>√3</span></span>)² − 1<br/>
          = 3 × <span class='frac'><span class='num'>2²</span><span class='den'>(√3)²</span></span> − 1<br/>
          = 3 × <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> − 1<br/>
          = 4 − 1<br/>
          = 3<br/>
          3 ≠ 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−<span class='frac'><span class='num'>1</span><span class='den'>√3</span></span> is a zero of p(x); <span class='frac'><span class='num'>2</span><span class='den'>√3</span></span> is not a zero of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(viii) p(x) = 2x + 1, x = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>:</span><br/>
          p(<span class='frac'><span class='num'>1</span><span class='den'>2</span></span>) = 2(<span class='frac'><span class='num'>1</span><span class='den'>2</span></span>) + 1<br/>
          = 1 + 1<br/>
          = 2<br/>
          2 ≠ 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No, <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> is not a zero of p(x)</span></div><br/>
        </div>
        <div class="question">Q4. Find the zero of the polynomial in each of the following cases:</div>
        <div class="solution">
          <span class="subpart">(i) p(x) = x + 5</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting p(x) = 0:</span><br/>
          x + 5 = 0<br/>
          x = −5<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−5</span></div><br/>
          <br/>
          <span class="subpart">(ii) p(x) = x − 5</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting p(x) = 0:</span><br/>
          x − 5 = 0<br/>
          x = 5<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">5</span></div><br/>
          <br/>
          <span class="subpart">(iii) p(x) = 2x + 5</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting p(x) = 0:</span><br/>
          2x + 5 = 0<br/>
          2x = −5<br/>
          x = −<span class='frac'><span class='num'>5</span><span class='den'>2</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−<span class='frac'><span class='num'>5</span><span class='den'>2</span></span></span></div><br/>
          <br/>
          <span class="subpart">(iv) p(x) = 3x − 2</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting p(x) = 0:</span><br/>
          3x − 2 = 0<br/>
          3x = 2<br/>
          x = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>2</span><span class='den'>3</span></span></span></div><br/>
          <br/>
          <span class="subpart">(v) p(x) = 3x</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting p(x) = 0:</span><br/>
          3x = 0<br/>
          x = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0</span></div><br/>
          <br/>
          <span class="subpart">(vi) p(x) = ax, a ≠ 0</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting p(x) = 0:</span><br/>
          ax = 0<br/>
          x = 0  (a ≠ 0)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0</span></div><br/>
          <br/>
          <span class="subpart">(vii) p(x) = cx + d, c ≠ 0, c and d are real numbers</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting p(x) = 0:</span><br/>
          cx + d = 0<br/>
          cx = −d<br/>
          x = −<span class='frac'><span class='num'>d</span><span class='den'>c</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−<span class='frac'><span class='num'>d</span><span class='den'>c</span></span></span></div><br/>
        </div>
      </div>
`,
    "ex2-4": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #448AFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #448AFF; padding-left: 15px; margin-top: 15px; background: rgba(68, 138, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #448AFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #448AFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(68, 138, 255, 0.05) !important; border-left: 4px solid #448AFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #448AFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #448AFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #448AFF !important; font-weight: 700; }
        strong { color: #448AFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #448AFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(68, 138, 255, 0.05); color: #448AFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Determine which of the following polynomials has (x + 1) a factor:</div>
        <div class="solution">
          <span class="subpart">(i) x³ + x² + x + 1</span><br/>
          <strong>Solution:</strong><br/>
          Let p(x) = x³ + x² + x + 1<br/>
          x + 1 = 0<br/>
          x = −1<br/>
          <span class="method">Putting x = −1 in p(x):</span><br/>
          p(−1) = (−1)³ + (−1)² + (−1) + 1<br/>
          = −1 + 1 − 1 + 1<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, (x + 1) is a factor</span></div><br/>
          <br/>
          <span class="subpart">(ii) x⁴ + x³ + x² + x + 1</span><br/>
          <strong>Solution:</strong><br/>
          Let p(x) = x⁴ + x³ + x² + x + 1<br/>
          x + 1 = 0<br/>
          x = −1<br/>
          <span class="method">Putting x = −1 in p(x):</span><br/>
          p(−1) = (−1)⁴ + (−1)³ + (−1)² + (−1) + 1<br/>
          = 1 − 1 + 1 − 1 + 1<br/>
          = 1<br/>
          p(−1) ≠ 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No, (x + 1) is not a factor</span></div><br/>
          <br/>
          <span class="subpart">(iii) x⁴ + 3x³ + 3x² + x + 1</span><br/>
          <strong>Solution:</strong><br/>
          Let p(x) = x⁴ + 3x³ + 3x² + x + 1<br/>
          x + 1 = 0<br/>
          x = −1<br/>
          <span class="method">Putting x = −1 in p(x):</span><br/>
          p(−1) = (−1)⁴ + 3(−1)³ + 3(−1)² + (−1) + 1<br/>
          = 1 − 3 + 3 − 1 + 1<br/>
          = 1<br/>
          p(−1) ≠ 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No, (x + 1) is not a factor</span></div><br/>
          <br/>
          <span class="subpart">(iv) x³ − x² − (2 + √2)x + √2</span><br/>
          <strong>Solution:</strong><br/>
          Let p(x) = x³ − x² − (2 + √2)x + √2<br/>
          x + 1 = 0<br/>
          x = −1<br/>
          <span class="method">Putting x = −1 in p(x):</span><br/>
          p(−1) = (−1)³ − (−1)² − (2 + √2)(−1) + √2<br/>
          = −1 − 1 + (2 + √2) + √2<br/>
          = −1 − 1 + 2 + √2 + √2<br/>
          = 2√2<br/>
          p(−1) ≠ 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No, (x + 1) is not a factor</span></div><br/>
        </div>
        <div class="question">Q2. Use the Factor Theorem to determine whether g(x) is a factor of p(x) in each of the following cases:</div>
        <div class="solution">
          <span class="subpart">(i) p(x) = 2x³ + x² − 2x − 1, g(x) = x + 1</span><br/>
          <strong>Solution:</strong><br/>
          x + 1 = 0<br/>
          x = −1<br/>
          <span class="method">Putting x = −1 in p(x):</span><br/>
          p(−1) = 2(−1)³ + (−1)² − 2(−1) − 1<br/>
          = −2 + 1 + 2 − 1<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, g(x) is a factor of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(ii) p(x) = x³ + 3x² + 3x + 1, g(x) = x + 2</span><br/>
          <strong>Solution:</strong><br/>
          x + 2 = 0<br/>
          x = −2<br/>
          <span class="method">Putting x = −2 in p(x):</span><br/>
          p(−2) = (−2)³ + 3(−2)² + 3(−2) + 1<br/>
          = −8 + 3(4) − 6 + 1<br/>
          = −8 + 12 − 6 + 1<br/>
          = −1<br/>
          p(−2) ≠ 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No, g(x) is not a factor of p(x)</span></div><br/>
          <br/>
          <span class="subpart">(iii) p(x) = x³ − 4x² + x + 6, g(x) = x − 3</span><br/>
          <strong>Solution:</strong><br/>
          x − 3 = 0<br/>
          x = 3<br/>
          <span class="method">Putting x = 3 in p(x):</span><br/>
          p(3) = (3)³ − 4(3)² + 3 + 6<br/>
          = 27 − 4(9) + 3 + 6<br/>
          = 27 − 36 + 3 + 6<br/>
          = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, g(x) is a factor of p(x)</span></div><br/>
        </div>
        <div class="question">Q3. Find the value of k, if x − 1 is a factor of p(x) in each of the following cases:</div>
        <div class="solution">
          <span class="subpart">(i) p(x) = x² + x + k</span><br/>
          <strong>Solution:</strong><br/>
          x − 1 = 0<br/>
          x = 1<br/>
          <span class="method">By Factor Theorem:</span><br/>
          p(1) = 0<br/>
          (1)² + 1 + k = 0<br/>
          1 + 1 + k = 0<br/>
          2 + k = 0<br/>
          k = −2<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">k = −2</span></div><br/>
          <br/>
          <span class="subpart">(ii) p(x) = 2x² + kx + √2</span><br/>
          <strong>Solution:</strong><br/>
          x − 1 = 0<br/>
          x = 1<br/>
          <span class="method">By Factor Theorem:</span><br/>
          p(1) = 0<br/>
          2(1)² + k(1) + √2 = 0<br/>
          2 + k + √2 = 0<br/>
          k = −2 − √2<br/>
          k = −(2 + √2)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">k = −(2 + √2)</span></div><br/>
          <br/>
          <span class="subpart">(iii) p(x) = kx² − √2x + 1</span><br/>
          <strong>Solution:</strong><br/>
          x − 1 = 0<br/>
          x = 1<br/>
          <span class="method">By Factor Theorem:</span><br/>
          p(1) = 0<br/>
          k(1)² − √2(1) + 1 = 0<br/>
          k − √2 + 1 = 0<br/>
          k = √2 − 1<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">k = √2 − 1</span></div><br/>
          <br/>
          <span class="subpart">(iv) p(x) = kx² − 3x + k</span><br/>
          <strong>Solution:</strong><br/>
          x − 1 = 0<br/>
          x = 1<br/>
          <span class="method">By Factor Theorem:</span><br/>
          p(1) = 0<br/>
          k(1)² − 3(1) + k = 0<br/>
          k − 3 + k = 0<br/>
          2k − 3 = 0<br/>
          2k = 3<br/>
          k = <span class='frac'><span class='num'>3</span><span class='den'>2</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">k = <span class='frac'><span class='num'>3</span><span class='den'>2</span></span></span></div><br/>
        </div>
        <div class="question">Q4. Factorise:</div>
        <div class="solution">
          <span class="subpart">(i) 12x² − 7x + 1</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">By splitting the middle term:</span><br/>
          = 12x² − 4x − 3x + 1<br/>
          = (12x² − 4x) − (3x − 1)<br/>
          = 4x(3x − 1) − 1(3x − 1)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (3x − 1)(4x − 1)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(3x − 1)(4x − 1)</span></div><br/>
          <br/>
          <span class="subpart">(ii) 2x² + 7x + 3</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">By splitting the middle term:</span><br/>
          = 2x² + 6x + x + 3<br/>
          = (2x² + 6x) + (x + 3)<br/>
          = 2x(x + 3) + 1(x + 3)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (x + 3)(2x + 1)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(x + 3)(2x + 1)</span></div><br/>
          <br/>
          <span class="subpart">(iii) 6x² + 5x − 6</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">By splitting the middle term:</span><br/>
          = 6x² + 9x − 4x − 6<br/>
          = (6x² + 9x) − (4x + 6)<br/>
          = 3x(2x + 3) − 2(2x + 3)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (2x + 3)(3x − 2)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(2x + 3)(3x − 2)</span></div><br/>
          <br/>
          <span class="subpart">(iv) 3x² − x − 4</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">By splitting the middle term:</span><br/>
          = 3x² − 4x + 3x − 4<br/>
          = (3x² − 4x) + (3x − 4)<br/>
          = x(3x − 4) + 1(3x − 4)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (3x − 4)(x + 1)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(3x − 4)(x + 1)</span></div><br/>
        </div>
        <div class="question">Q5. Factorise:</div>
        <div class="solution">
          <span class="subpart">(i) x³ − 2x² − x + 2</span><br/>
          <strong>Solution:</strong><br/>
          Let p(x) = x³ − 2x² − x + 2<br/>
          <span class="method">Putting x = 1:</span><br/>
          p(1) = (1)³ − 2(1)² − 1 + 2<br/>
          = 1 − 2 − 1 + 2<br/>
          = 0<br/>
          So, (x − 1) is a factor of p(x).<br/>
          <span class="method">Splitting the terms:</span><br/>
          p(x) = x³ − x² − x² + x − 2x + 2<br/>
          = (x³ − x²) − (x² − x) − (2x − 2)<br/>
          = x²(x − 1) − x(x − 1) − 2(x − 1)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (x − 1)(x² − x − 2)<br/>
          <span class="method">By splitting the middle term:</span><br/>
          = (x − 1)(x² − 2x + x − 2)<br/>
          = (x − 1)[(x² − 2x) + (x − 2)]<br/>
          = (x − 1)[x(x − 2) + 1(x − 2)]<br/>
          <span class="method">Taking common factor:</span><br/>
          = (x − 1)(x − 2)(x + 1)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(x − 1)(x − 2)(x + 1)</span></div><br/>
          <br/>
          <span class="subpart">(ii) x³ − 3x² − 9x − 5</span><br/>
          <strong>Solution:</strong><br/>
          Let p(x) = x³ − 3x² − 9x − 5<br/>
          <span class="method">Putting x = −1:</span><br/>
          p(−1) = (−1)³ − 3(−1)² − 9(−1) − 5<br/>
          = −1 − 3 + 9 − 5<br/>
          = 0<br/>
          So, (x + 1) is a factor of p(x).<br/>
          <span class="method">Splitting the terms:</span><br/>
          p(x) = x³ + x² − 4x² − 4x − 5x − 5<br/>
          = (x³ + x²) − (4x² + 4x) − (5x + 5)<br/>
          = x²(x + 1) − 4x(x + 1) − 5(x + 1)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (x + 1)(x² − 4x − 5)<br/>
          <span class="method">By splitting the middle term:</span><br/>
          = (x + 1)(x² − 5x + x − 5)<br/>
          = (x + 1)[(x² − 5x) + (x − 5)]<br/>
          = (x + 1)[x(x − 5) + 1(x − 5)]<br/>
          <span class="method">Taking common factor:</span><br/>
          = (x + 1)(x + 1)(x − 5)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(x + 1)(x + 1)(x − 5)</span></div><br/>
          <br/>
          <span class="subpart">(iii) x³ + 13x² + 32x + 20</span><br/>
          <strong>Solution:</strong><br/>
          Let p(x) = x³ + 13x² + 32x + 20<br/>
          <span class="method">Putting x = −1:</span><br/>
          p(−1) = (−1)³ + 13(−1)² + 32(−1) + 20<br/>
          = −1 + 13 − 32 + 20<br/>
          = 0<br/>
          So, (x + 1) is a factor of p(x).<br/>
          <span class="method">Splitting the terms:</span><br/>
          p(x) = x³ + x² + 12x² + 12x + 20x + 20<br/>
          = (x³ + x²) + (12x² + 12x) + (20x + 20)<br/>
          = x²(x + 1) + 12x(x + 1) + 20(x + 1)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (x + 1)(x² + 12x + 20)<br/>
          <span class="method">By splitting the middle term:</span><br/>
          = (x + 1)(x² + 10x + 2x + 20)<br/>
          = (x + 1)[(x² + 10x) + (2x + 20)]<br/>
          = (x + 1)[x(x + 10) + 2(x + 10)]<br/>
          <span class="method">Taking common factor:</span><br/>
          = (x + 1)(x + 10)(x + 2)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(x + 1)(x + 10)(x + 2)</span></div><br/>
          <br/>
          <span class="subpart">(iv) 2y³ + y² − 2y − 1</span><br/>
          <strong>Solution:</strong><br/>
          Let p(y) = 2y³ + y² − 2y − 1<br/>
          <span class="method">Putting y = 1:</span><br/>
          p(1) = 2(1)³ + (1)² − 2(1) − 1<br/>
          = 2 + 1 − 2 − 1<br/>
          = 0<br/>
          So, (y − 1) is a factor of p(y).<br/>
          <span class="method">Splitting the terms:</span><br/>
          p(y) = 2y³ − 2y² + 3y² − 3y + y − 1<br/>
          = (2y³ − 2y²) + (3y² − 3y) + (y − 1)<br/>
          = 2y²(y − 1) + 3y(y − 1) + 1(y − 1)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (y − 1)(2y² + 3y + 1)<br/>
          <span class="method">By splitting the middle term:</span><br/>
          = (y − 1)(2y² + 2y + y + 1)<br/>
          = (y − 1)[(2y² + 2y) + (y + 1)]<br/>
          = (y − 1)[2y(y + 1) + 1(y + 1)]<br/>
          <span class="method">Taking common factor:</span><br/>
          = (y − 1)(y + 1)(2y + 1)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(y − 1)(y + 1)(2y + 1)</span></div><br/>
        </div>
      </div>
`,
    "ex2-5": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #448AFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #448AFF; padding-left: 15px; margin-top: 15px; background: rgba(68, 138, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #448AFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #448AFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(68, 138, 255, 0.05) !important; border-left: 4px solid #448AFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #448AFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #448AFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #448AFF !important; font-weight: 700; }
        strong { color: #448AFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #448AFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(68, 138, 255, 0.05); color: #448AFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Use suitable identities to find the following products:</div>
        <div class="solution">
          <span class="subpart">(i) (x + 4)(x + 10)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (x + a)(x + b) = x² + (a + b)x + ab:</span><br/>
          = x² + (4 + 10)x + (4)(10)<br/>
          = x² + 14x + 40<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x² + 14x + 40</span></div><br/>
          <br/>
          <span class="subpart">(ii) (x + 8)(x − 10)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (x + a)(x + b) = x² + (a + b)x + ab:</span><br/>
          = x² + (8 − 10)x + (8)(−10)<br/>
          = x² + (−2)x − 80<br/>
          = x² − 2x − 80<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x² − 2x − 80</span></div><br/>
          <br/>
          <span class="subpart">(iii) (3x + 4)(3x − 5)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (x + a)(x + b) = x² + (a + b)x + ab:</span><br/>
          = (3x)² + (4 − 5)(3x) + (4)(−5)<br/>
          = 9x² + (−1)(3x) − 20<br/>
          = 9x² − 3x − 20<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">9x² − 3x − 20</span></div><br/>
          <br/>
          <span class="subpart">(iv) (y² + <span class='frac'><span class='num'>3</span><span class='den'>2</span></span>)(y² − <span class='frac'><span class='num'>3</span><span class='den'>2</span></span>)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b)(a − b) = a² − b²:</span><br/>
          = (y²)² − (<span class='frac'><span class='num'>3</span><span class='den'>2</span></span>)²<br/>
          = y⁴ − <span class='frac'><span class='num'>9</span><span class='den'>4</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">y⁴ − <span class='frac'><span class='num'>9</span><span class='den'>4</span></span></span></div><br/>
          <br/>
          <span class="subpart">(v) (3 − 2x)(3 + 2x)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a − b)(a + b) = a² − b²:</span><br/>
          = (3)² − (2x)²<br/>
          = 9 − 4x²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">9 − 4x²</span></div><br/>
        </div>
        <div class="question">Q2. Evaluate the following products without multiplying directly:</div>
        <div class="solution">
          <span class="subpart">(i) 103 × 107</span><br/>
          <strong>Solution:</strong><br/>
          = (100 + 3)(100 + 7)<br/>
          <span class="method">Using identity (x + a)(x + b) = x² + (a + b)x + ab:</span><br/>
          = (100)² + (3 + 7)(100) + (3)(7)<br/>
          = 10000 + (10)(100) + 21<br/>
          = 10000 + 1000 + 21<br/>
          = 11021<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">11021</span></div><br/>
          <br/>
          <span class="subpart">(ii) 95 × 96</span><br/>
          <strong>Solution:</strong><br/>
          = (100 − 5)(100 − 4)<br/>
          <span class="method">Using identity (x + a)(x + b) = x² + (a + b)x + ab:</span><br/>
          = (100)² + (−5 − 4)(100) + (−5)(−4)<br/>
          = 10000 + (−9)(100) + 20<br/>
          = 10000 − 900 + 20<br/>
          = 9120<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">9120</span></div><br/>
          <br/>
          <span class="subpart">(iii) 104 × 96</span><br/>
          <strong>Solution:</strong><br/>
          = (100 + 4)(100 − 4)<br/>
          <span class="method">Using identity (a + b)(a − b) = a² − b²:</span><br/>
          = (100)² − (4)²<br/>
          = 10000 − 16<br/>
          = 9984<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">9984</span></div><br/>
        </div>
        <div class="question">Q3. Factorise the following using appropriate identities:</div>
        <div class="solution">
          <span class="subpart">(i) 9x² + 6xy + y²</span><br/>
          <strong>Solution:</strong><br/>
          = (3x)² + 2(3x)(y) + (y)²<br/>
          <span class="method">Using identity a² + 2ab + b² = (a + b)²:</span><br/>
          = (3x + y)²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(3x + y)²</span></div><br/>
          <br/>
          <span class="subpart">(ii) 4y² − 4y + 1</span><br/>
          <strong>Solution:</strong><br/>
          = (2y)² − 2(2y)(1) + (1)²<br/>
          <span class="method">Using identity a² − 2ab + b² = (a − b)²:</span><br/>
          = (2y − 1)²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(2y − 1)²</span></div><br/>
          <br/>
          <span class="subpart">(iii) x² − <span class='frac'><span class='num'>y²</span><span class='den'>100</span></span></span><br/>
          <strong>Solution:</strong><br/>
          = (x)² − (<span class='frac'><span class='num'>y</span><span class='den'>10</span></span>)²<br/>
          <span class="method">Using identity a² − b² = (a + b)(a − b):</span><br/>
          = (x + <span class='frac'><span class='num'>y</span><span class='den'>10</span></span>)(x − <span class='frac'><span class='num'>y</span><span class='den'>10</span></span>)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(x + <span class='frac'><span class='num'>y</span><span class='den'>10</span></span>)(x − <span class='frac'><span class='num'>y</span><span class='den'>10</span></span>)</span></div><br/>
        </div>
        <div class="question">Q4. Expand each of the following, using suitable identities:</div>
        <div class="solution">
          <span class="subpart">(i) (x + 2y + 4z)²</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca:</span><br/>
          = (x)² + (2y)² + (4z)² + 2(x)(2y) + 2(2y)(4z) + 2(4z)(x)<br/>
          = x² + 4y² + 16z² + 4xy + 16yz + 8zx<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x² + 4y² + 16z² + 4xy + 16yz + 8zx</span></div><br/>
          <br/>
          <span class="subpart">(ii) (2x − y + z)²</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca:</span><br/>
          = (2x)² + (−y)² + (z)² + 2(2x)(−y) + 2(−y)(z) + 2(z)(2x)<br/>
          = 4x² + y² + z² − 4xy − 2yz + 4zx<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">4x² + y² + z² − 4xy − 2yz + 4zx</span></div><br/>
          <br/>
          <span class="subpart">(iii) (−2x + 3y + 2z)²</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca:</span><br/>
          = (−2x)² + (3y)² + (2z)² + 2(−2x)(3y) + 2(3y)(2z) + 2(2z)(−2x)<br/>
          = 4x² + 9y² + 4z² − 12xy + 12yz − 8zx<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">4x² + 9y² + 4z² − 12xy + 12yz − 8zx</span></div><br/>
          <br/>
          <span class="subpart">(iv) (3a − 7b − c)²</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx:</span><br/>
          = (3a)² + (−7b)² + (−c)² + 2(3a)(−7b) + 2(−7b)(−c) + 2(−c)(3a)<br/>
          = 9a² + 49b² + c² − 42ab + 14bc − 6ca<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">9a² + 49b² + c² − 42ab + 14bc − 6ca</span></div><br/>
          <br/>
          <span class="subpart">(v) (−2x + 5y − 3z)²</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca:</span><br/>
          = (−2x)² + (5y)² + (−3z)² + 2(−2x)(5y) + 2(5y)(−3z) + 2(−3z)(−2x)<br/>
          = 4x² + 25y² + 9z² − 20xy − 30yz + 12zx<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">4x² + 25y² + 9z² − 20xy − 30yz + 12zx</span></div><br/>
          <br/>
          <span class="subpart">(vi) [<span class='frac'><span class='num'>1</span><span class='den'>4</span></span>a − <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>b + 1]²</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx:</span><br/>
          = (<span class='frac'><span class='num'>1</span><span class='den'>4</span></span>a)² + (−<span class='frac'><span class='num'>1</span><span class='den'>2</span></span>b)² + (1)² + 2(<span class='frac'><span class='num'>1</span><span class='den'>4</span></span>a)(−<span class='frac'><span class='num'>1</span><span class='den'>2</span></span>b) + 2(−<span class='frac'><span class='num'>1</span><span class='den'>2</span></span>b)(1) + 2(1)(<span class='frac'><span class='num'>1</span><span class='den'>4</span></span>a)<br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>16</span></span>a² + <span class='frac'><span class='num'>1</span><span class='den'>4</span></span>b² + 1 + 2(−<span class='frac'><span class='num'>1</span><span class='den'>8</span></span>)ab + 2(−<span class='frac'><span class='num'>1</span><span class='den'>2</span></span>)b + 2(<span class='frac'><span class='num'>1</span><span class='den'>4</span></span>)a<br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>16</span></span>a² + <span class='frac'><span class='num'>1</span><span class='den'>4</span></span>b² + 1 − <span class='frac'><span class='num'>1</span><span class='den'>4</span></span>ab − b + <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>a<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>1</span><span class='den'>16</span></span>a² + <span class='frac'><span class='num'>1</span><span class='den'>4</span></span>b² + 1 − <span class='frac'><span class='num'>1</span><span class='den'>4</span></span>ab − b + <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>a</span></div><br/>
        </div>
        <div class="question">Q5. Factorise:</div>
        <div class="solution">
          <span class="subpart">(i) 4x² + 9y² + 16z² + 12xy − 24yz − 16xz</span><br/>
          <strong>Solution:</strong><br/>
          = (2x)² + (3y)² + (−4z)² + 2(2x)(3y) + 2(3y)(−4z) + 2(−4z)(2x)<br/>
          <span class="method">Using identity a² + b² + c² + 2ab + 2bc + 2ca = (a + b + c)²:</span><br/>
          = [2x + 3y + (−4z)]²<br/>
          = (2x + 3y − 4z)²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(2x + 3y − 4z)²</span></div><br/>
          <br/>
          <span class="subpart">(ii) 2x² + y² + 8z² − 2√2xy + 4√2yz − 8xz</span><br/>
          <strong>Solution:</strong><br/>
          = (−√2x)² + (y)² + (2√2z)² + 2(−√2x)(y) + 2(y)(2√2z) + 2(2√2z)(−√2x)<br/>
          <span class="method">Using identity a² + b² + c² + 2ab + 2bc + 2ca = (a + b + c)²:</span><br/>
          = (−√2x + y + 2√2z)²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(−√2x + y + 2√2z)²</span></div><br/>
        </div>
        <div class="question">Q6. Write the following cubes in expanded form:</div>
        <div class="solution">
          <span class="subpart">(i) (2x + 1)³</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b)³ = a³ + b³ + 3ab(a + b):</span><br/>
          = (2x)³ + (1)³ + 3(2x)(1)(2x + 1)<br/>
          = 8x³ + 1 + 6x(2x + 1)<br/>
          = 8x³ + 1 + 12x² + 6x<br/>
          = 8x³ + 12x² + 6x + 1<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">8x³ + 12x² + 6x + 1</span></div><br/>
          <br/>
          <span class="subpart">(ii) (2a − 3b)³</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (x − y)³ = x³ − y³ − 3xy(x − y):</span><br/>
          = (2a)³ − (3b)³ − 3(2a)(3b)(2a − 3b)<br/>
          = 8a³ − 27b³ − 18ab(2a − 3b)<br/>
          = 8a³ − 27b³ − 36a²b + 54ab²<br/>
          = 8a³ − 36a²b + 54ab² − 27b³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">8a³ − 36a²b + 54ab² − 27b³</span></div><br/>
          <br/>
          <span class="subpart">(iii) (<span class='frac'><span class='num'>3</span><span class='den'>2</span></span>x + 1)³</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b)³ = a³ + b³ + 3ab(a + b):</span><br/>
          = (<span class='frac'><span class='num'>3</span><span class='den'>2</span></span>x)³ + (1)³ + 3(<span class='frac'><span class='num'>3</span><span class='den'>2</span></span>x)(1)(<span class='frac'><span class='num'>3</span><span class='den'>2</span></span>x + 1)<br/>
          = <span class='frac'><span class='num'>27</span><span class='den'>8</span></span>x³ + 1 + <span class='frac'><span class='num'>9</span><span class='den'>2</span></span>x(<span class='frac'><span class='num'>3</span><span class='den'>2</span></span>x + 1)<br/>
          = <span class='frac'><span class='num'>27</span><span class='den'>8</span></span>x³ + 1 + <span class='frac'><span class='num'>27</span><span class='den'>4</span></span>x² + <span class='frac'><span class='num'>9</span><span class='den'>2</span></span>x<br/>
          = <span class='frac'><span class='num'>27</span><span class='den'>8</span></span>x³ + <span class='frac'><span class='num'>27</span><span class='den'>4</span></span>x² + <span class='frac'><span class='num'>9</span><span class='den'>2</span></span>x + 1<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>27</span><span class='den'>8</span></span>x³ + <span class='frac'><span class='num'>27</span><span class='den'>4</span></span>x² + <span class='frac'><span class='num'>9</span><span class='den'>2</span></span>x + 1</span></div><br/>
          <br/>
          <span class="subpart">(iv) (x − <span class='frac'><span class='num'>2</span><span class='den'>3</span></span>y)³</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a − b)³ = a³ − b³ − 3ab(a − b):</span><br/>
          = (x)³ − (<span class='frac'><span class='num'>2</span><span class='den'>3</span></span>y)³ − 3(x)(<span class='frac'><span class='num'>2</span><span class='den'>3</span></span>y)(x − <span class='frac'><span class='num'>2</span><span class='den'>3</span></span>y)<br/>
          = x³ − <span class='frac'><span class='num'>8</span><span class='den'>27</span></span>y³ − 2xy(x − <span class='frac'><span class='num'>2</span><span class='den'>3</span></span>y)<br/>
          = x³ − <span class='frac'><span class='num'>8</span><span class='den'>27</span></span>y³ − 2x²y + <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>xy²<br/>
          = x³ − 2x²y + <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>xy² − <span class='frac'><span class='num'>8</span><span class='den'>27</span></span>y³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x³ − 2x²y + <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>xy² − <span class='frac'><span class='num'>8</span><span class='den'>27</span></span>y³</span></div><br/>
        </div>
        <div class="question">Q7. Evaluate the following using suitable identities:</div>
        <div class="solution">
          <span class="subpart">(i) 99³</span><br/>
          <strong>Solution:</strong><br/>
          = (100 − 1)³<br/>
          <span class="method">Using identity (a − b)³ = a³ − b³ − 3ab(a − b):</span><br/>
          = (100)³ − (1)³ − 3(100)(1)(100 − 1)<br/>
          = 1000000 − 1 − 300(99)<br/>
          = 1000000 − 1 − 29700<br/>
          = 970299<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">970299</span></div><br/>
          <br/>
          <span class="subpart">(ii) 102³</span><br/>
          <strong>Solution:</strong><br/>
          = (100 + 2)³<br/>
          <span class="method">Using identity (a + b)³ = a³ + b³ + 3ab(a + b):</span><br/>
          = (100)³ + (2)³ + 3(100)(2)(100 + 2)<br/>
          = 1000000 + 8 + 600(102)<br/>
          = 1000000 + 8 + 61200<br/>
          = 1061208<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">1061208</span></div><br/>
          <br/>
          <span class="subpart">(iii) 998³</span><br/>
          <strong>Solution:</strong><br/>
          = (1000 − 2)³<br/>
          <span class="method">Using identity (a − b)³ = a³ − b³ − 3ab(a − b):</span><br/>
          = (1000)³ − (2)³ − 3(1000)(2)(1000 − 2)<br/>
          = 1000000000 − 8 − 6000(998)<br/>
          = 1000000000 − 8 − 5988000<br/>
          = 994011992<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">994011992</span></div><br/>
        </div>
        <div class="question">Q8. Factorise each of the following:</div>
        <div class="solution">
          <span class="subpart">(i) 8a³ + b³ + 12a²b + 6ab²</span><br/>
          <strong>Solution:</strong><br/>
          = (2a)³ + (b)³ + 3(2a)²(b) + 3(2a)(b)²<br/>
          <span class="method">Using identity x³ + y³ + 3x²y + 3xy² = (x + y)³:</span><br/>
          = (2a + b)³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(2a + b)³</span></div><br/>
          <br/>
          <span class="subpart">(ii) 8a³ − b³ − 12a²b + 6ab²</span><br/>
          <strong>Solution:</strong><br/>
          = (2a)³ − (b)³ − 3(2a)²(b) + 3(2a)(b)²<br/>
          <span class="method">Using identity x³ − y³ − 3x²y + 3xy² = (x − y)³:</span><br/>
          = (2a − b)³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(2a − b)³</span></div><br/>
          <br/>
          <span class="subpart">(iii) 27 − 125a³ − 135a + 225a²</span><br/>
          <strong>Solution:</strong><br/>
          = (3)³ − (5a)³ − 3(3)²(5a) + 3(3)(5a)²<br/>
          <span class="method">Using identity x³ − y³ − 3x²y + 3xy² = (x − y)³:</span><br/>
          = (3 − 5a)³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(3 − 5a)³</span></div><br/>
          <br/>
          <span class="subpart">(iv) 64a³ − 27b³ − 144a²b + 108ab²</span><br/>
          <strong>Solution:</strong><br/>
          = (4a)³ − (3b)³ − 3(4a)²(3b) + 3(4a)(3b)²<br/>
          <span class="method">Using identity x³ − y³ − 3x²y + 3xy² = (x − y)³:</span><br/>
          = (4a − 3b)³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(4a − 3b)³</span></div><br/>
          <br/>
          <span class="subpart">(v) 27p³ − <span class='frac'><span class='num'>1</span><span class='den'>216</span></span> − <span class='frac'><span class='num'>9</span><span class='den'>2</span></span>p² + <span class='frac'><span class='num'>1</span><span class='den'>4</span></span>p</span><br/>
          <strong>Solution:</strong><br/>
          = (3p)³ − (<span class='frac'><span class='num'>1</span><span class='den'>6</span></span>)³ − 3(3p)²(<span class='frac'><span class='num'>1</span><span class='den'>6</span></span>) + 3(3p)(<span class='frac'><span class='num'>1</span><span class='den'>6</span></span>)²<br/>
          <span class="method">Using identity x³ − y³ − 3x²y + 3xy² = (x − y)³:</span><br/>
          = (3p − <span class='frac'><span class='num'>1</span><span class='den'>6</span></span>)³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(3p − <span class='frac'><span class='num'>1</span><span class='den'>6</span></span>)³</span></div><br/>
        </div>
        <div class="question">Q9. Verify:</div>
        <div class="solution">
          <span class="subpart">(i) x³ + y³ = (x + y)(x² − xy + y²)</span><br/>
          <strong>Solution:</strong><br/>
          LHS = x³ + y³<br/>
          RHS = (x + y)(x² − xy + y²)<br/>
          = x(x² − xy + y²) + y(x² − xy + y²)<br/>
          = x³ − x²y + xy² + x²y − xy² + y³<br/>
          = x³ + y³<br/>
          ∴ LHS = RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">LHS = RHS, hence verified</span></div><br/>
          <br/>
          <span class="subpart">(ii) x³ − y³ = (x − y)(x² + xy + y²)</span><br/>
          <strong>Solution:</strong><br/>
          LHS = x³ − y³<br/>
          RHS = (x − y)(x² + xy + y²)<br/>
          = x(x² + xy + y²) − y(x² + xy + y²)<br/>
          = x³ + x²y + xy² − x²y − xy² − y³<br/>
          = x³ − y³<br/>
          ∴ LHS = RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">LHS = RHS, hence verified</span></div><br/>
        </div>
        <div class="question">Q10. Factorise each of the following:</div>
        <div class="solution">
          <span class="subpart">(i) 27y³ + 125z³</span><br/>
          <strong>Solution:</strong><br/>
          = (3y)³ + (5z)³<br/>
          <span class="method">Using identity a³ + b³ = (a + b)(a² − ab + b²):</span><br/>
          = (3y + 5z)[(3y)² − (3y)(5z) + (5z)²]<br/>
          = (3y + 5z)(9y² − 15yz + 25z²)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(3y + 5z)(9y² − 15yz + 25z²)</span></div><br/>
          <br/>
          <span class="subpart">(ii) 64m³ − 343n³</span><br/>
          <strong>Solution:</strong><br/>
          = (4m)³ − (7n)³<br/>
          <span class="method">Using identity a³ − b³ = (a − b)(a² + ab + b²):</span><br/>
          = (4m − 7n)[(4m)² + (4m)(7n) + (7n)²]<br/>
          = (4m − 7n)(16m² + 28mn + 49n²)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(4m − 7n)(16m² + 28mn + 49n²)</span></div><br/>
        </div>
        <div class="question">Q11. Factorise: 27x³ + y³ + z³ − 9xyz</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          = (3x)³ + (y)³ + (z)³ − 3(3x)(y)(z)<br/>
          <span class="method">Using identity a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca):</span><br/>
          = (3x + y + z)[(3x)² + (y)² + (z)² − (3x)(y) − (y)(z) − (z)(3x)]<br/>
          = (3x + y + z)(9x² + y² + z² − 3xy − yz − 3zx)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(3x + y + z)(9x² + y² + z² − 3xy − yz − 3zx)</span></div><br/>
        </div>
        <div class="question">Q12. Verify that x³ + y³ + z³ − 3xyz = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(x + y + z)[(x − y)² + (y − z)² + (z − x)²]</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          LHS = x³ + y³ + z³ − 3xyz<br/>
          RHS = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(x + y + z)[(x − y)² + (y − z)² + (z − x)²]<br/>
          <span class="method">Using identity (a − b)² = a² − 2ab + b²:</span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(x + y + z)[x² − 2xy + y² + y² − 2yz + z² + z² − 2zx + x²]<br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(x + y + z)[2x² + 2y² + 2z² − 2xy − 2yz − 2zx]<br/>
          <span class="method">Taking 2 common:</span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(x + y + z) × 2(x² + y² + z² − xy − yz − zx)<br/>
          = (x + y + z)(x² + y² + z² − xy − yz − zx)<br/>
          <span class="method">Using identity (a + b + c)(a² + b² + c² − ab − bc − ca) = a³ + b³ + c³ − 3abc:</span><br/>
          = x³ + y³ + z³ − 3xyz<br/>
          ∴ LHS = RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">LHS = RHS, hence verified</span></div><br/>
        </div>
        <div class="question">Q13. If x + y + z = 0, show that x³ + y³ + z³ = 3xyz.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Using identity a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca):</span><br/>
          x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)<br/>
          <span class="method">Putting x + y + z = 0:</span><br/>
          x³ + y³ + z³ − 3xyz = 0 × (x² + y² + z² − xy − yz − zx)<br/>
          x³ + y³ + z³ − 3xyz = 0<br/>
          <span class="method">Transposing 3xyz to RHS:</span><br/>
          x³ + y³ + z³ = 3xyz<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x³ + y³ + z³ = 3xyz, hence proved</span></div><br/>
        </div>
        <div class="question">Q14. Without actually calculating the cubes, find the value of each of the following:</div>
        <div class="solution">
          <span class="subpart">(i) (−12)³ + (7)³ + (5)³</span><br/>
          <strong>Solution:</strong><br/>
          Let a = −12, b = 7 and c = 5<br/>
          a + b + c = −12 + 7 + 5<br/>
          = 0<br/>
          <span class="method">If a + b + c = 0, then a³ + b³ + c³ = 3abc:</span><br/>
          (−12)³ + (7)³ + (5)³ = 3(−12)(7)(5)<br/>
          = −1260<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−1260</span></div><br/>
          <br/>
          <span class="subpart">(ii) (28)³ + (−15)³ + (−13)³</span><br/>
          <strong>Solution:</strong><br/>
          Let a = 28, b = −15 and c = −13<br/>
          a + b + c = 28 − 15 − 13<br/>
          = 0<br/>
          <span class="method">If a + b + c = 0, then a³ + b³ + c³ = 3abc:</span><br/>
          (28)³ + (−15)³ + (−13)³ = 3(28)(−15)(−13)<br/>
          = 16380<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">16380</span></div><br/>
        </div>
        <div class="question">Q15. Give possible expressions for the length and breadth of each of the following rectangles, in which their areas are given:</div>
        <div class="solution">
          <span class="subpart">(i) Area: 25a² − 35a + 12</span><br/>
          <strong>Solution:</strong><br/>
          Area = 25a² − 35a + 12<br/>
          <span class="method">By splitting the middle term:</span><br/>
          = 25a² − 20a − 15a + 12<br/>
          = (25a² − 20a) − (15a − 12)<br/>
          = 5a(5a − 4) − 3(5a − 4)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (5a − 4)(5a − 3)<br/>
          Area = Length × Breadth<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Length = 5a − 4, Breadth = 5a − 3 (or the other way round)</span></div><br/>
          <br/>
          <span class="subpart">(ii) Area: 35y² + 13y − 12</span><br/>
          <strong>Solution:</strong><br/>
          Area = 35y² + 13y − 12<br/>
          <span class="method">By splitting the middle term:</span><br/>
          = 35y² + 28y − 15y − 12<br/>
          = (35y² + 28y) − (15y + 12)<br/>
          = 7y(5y + 4) − 3(5y + 4)<br/>
          <span class="method">Taking common factor:</span><br/>
          = (5y + 4)(7y − 3)<br/>
          Area = Length × Breadth<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Length = 5y + 4, Breadth = 7y − 3 (or the other way round)</span></div><br/>
        </div>
        <div class="question">Q16. What are the possible expressions for the dimensions of the cuboids whose volumes are given below?</div>
        <div class="solution">
          <span class="subpart">(i) Volume: 3x² − 12x</span><br/>
          <strong>Solution:</strong><br/>
          Volume = 3x² − 12x<br/>
          <span class="method">Taking common factor:</span><br/>
          = 3x(x − 4)<br/>
          Volume = Length × Breadth × Height<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">3, x and (x − 4)</span></div><br/>
          <br/>
          <span class="subpart">(ii) Volume: 12ky² + 8ky − 20k</span><br/>
          <strong>Solution:</strong><br/>
          Volume = 12ky² + 8ky − 20k<br/>
          <span class="method">Taking common factor:</span><br/>
          = 4k(3y² + 2y − 5)<br/>
          <span class="method">By splitting the middle term:</span><br/>
          = 4k(3y² + 5y − 3y − 5)<br/>
          = 4k[(3y² + 5y) − (3y + 5)]<br/>
          = 4k[y(3y + 5) − 1(3y + 5)]<br/>
          <span class="method">Taking common factor:</span><br/>
          = 4k(3y + 5)(y − 1)<br/>
          Volume = Length × Breadth × Height<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">4k, (3y + 5) and (y − 1)</span></div><br/>
        </div>
      </div>
`,
  },
};
