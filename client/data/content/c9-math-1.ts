import { ChapterContent } from "../types";

export const c9Math1: ChapterContent = {
  id: "c9-math-1",
  number: 1,
  title: "Number Systems",
  introduction:
    "In your earlier classes, you have learnt about the number line and how to represent various types of numbers on it. In this chapter, we will explore rational numbers, irrational numbers, and their decimal expansions.",
  definitions: [
    {
      term: "Rational Number",
      description:
        "A number which can be written in the form p/q, where p and q are integers and q ≠ 0.",
    },
    {
      term: "Irrational Number",
      description:
        "A number which cannot be written in the form p/q, where p and q are integers and q ≠ 0.",
    },
  ],
  keyPoints: [
    "Every rational number is a real number.",
    "Every irrational number is a real number.",
    "The sum or difference of a rational number and an irrational number is irrational.",
    "The product or quotient of a non-zero rational number with an irrational number is irrational.",
  ],
  formulas: [],
  crux: [],
  exercises: [
    { id: "ex1-1", name: "Ex 1.1", questions: [] },
    { id: "ex1-2", name: "Ex 1.2", questions: [] },
    { id: "ex1-3", name: "Ex 1.3", questions: [] },
    { id: "ex1-5", name: "Ex 1.4", questions: [] },
    { id: "ex1-6", name: "Ex 1.5", questions: [] },
  ],
  examples: [],
  mcqs: [
    {
      id: "c9-m1-q1",
      question: "Which of the following is an irrational number?",
      options: ["√4", "√9", "√7", "0.25"],
      correctAnswer: "C",
      explanation: "√7 cannot be written as p/q, as 7 is not a perfect square.",
    },
    {
      id: "c9-m1-q2",
      question: "The decimal expansion of a rational number is either ________ or ________.",
      options: ["terminating, non-repeating", "terminating, repeating", "non-terminating, non-repeating", "None of these"],
      correctAnswer: "B",
      explanation: "A rational number's decimal either ends or repeats a block of digits.",
    },
    {
      id: "c9-m1-q3",
      question: "Every whole number is a natural number.",
      options: ["True", "False", "True only for 0", "True only for even numbers"],
      correctAnswer: "B",
      explanation: "0 is a whole number but it is not a natural number.",
    },
    {
      id: "c9-m1-q4",
      question: "The product of any two irrational numbers is:",
      options: ["Always irrational", "Always rational", "Always an integer", "Sometimes rational, sometimes irrational"],
      correctAnswer: "D",
      explanation: "√2 × √2 = 2 is rational, but √2 × √3 = √6 is irrational.",
    },
    {
      id: "c9-m1-q5",
      question: "The value of 125¹/³ is:",
      options: ["5", "25", "1", "15"],
      correctAnswer: "A",
      explanation: "125 = 5³, so 125¹/³ = 5.",
    },
    {
      id: "c9-m1-q6",
      question: "Is zero a rational number?",
      options: ["Yes", "No", "Only sometimes", "It is irrational"],
      correctAnswer: "A",
      explanation: "0 = 0/1, which is of the form p/q with q ≠ 0.",
    },
    {
      id: "c9-m1-q7",
      question: "The decimal expansion of √2 is:",
      options: ["Terminating", "Non-terminating repeating", "Non-terminating non-repeating", "None of these"],
      correctAnswer: "C",
      explanation: "√2 is irrational, so its decimal never ends and never repeats.",
    },
    {
      id: "c9-m1-q8",
      question: "Between two rational numbers, there are ________ rational numbers.",
      options: ["One", "Finite", "Infinitely many", "Zero"],
      correctAnswer: "C",
      explanation: "Between any two rational numbers there are infinitely many more.",
    },
    {
      id: "c9-m1-q9",
      question: "π (Pi) is an ________ number.",
      options: ["Rational", "Irrational", "Integer", "Whole"],
      correctAnswer: "B",
      explanation: "π cannot be written as p/q, so it is irrational.",
    },
    {
      id: "c9-m1-q10",
      question: "The rationalised form of 1/√2 is:",
      options: ["√2", "√2/2", "2", "1/2"],
      correctAnswer: "B",
      explanation: "1/√2 × √2/√2 = √2/2.",
    },
    {
      id: "c9-m1-q11",
      question: "The decimal form of 1/3 is:",
      options: ["0.3", "0.33", "0.03", "0.333…"],
      correctAnswer: "D",
      explanation: "1 ÷ 3 = 0.333…, the digit 3 repeats forever.",
    },
    {
      id: "c9-m1-q12",
      question: "Every natural number is also a:",
      options: ["Whole number", "Irrational number", "Negative number", "Fraction with denominator 0"],
      correctAnswer: "A",
      explanation: "Natural numbers 1, 2, 3, … all belong to the whole numbers 0, 1, 2, 3, …",
    },
    {
      id: "c9-m1-q13",
      question: "The decimal expansion of 7/8 is:",
      options: ["0.78", "0.857", "0.8", "0.875"],
      correctAnswer: "D",
      explanation: "7 ÷ 8 = 0.875, a terminating decimal.",
    },
    {
      id: "c9-m1-q14",
      question: "0.666… written in the form p/q is:",
      options: ["6/10", "3/5", "2/3", "66/100"],
      correctAnswer: "C",
      explanation: "x = 0.666…; 10x − x = 6, so 9x = 6 and x = 2/3.",
    },
    {
      id: "c9-m1-q15",
      question: "Rational and irrational numbers together make the:",
      options: ["Real numbers", "Natural numbers", "Integers", "Whole numbers"],
      correctAnswer: "A",
      explanation: "All rational and irrational numbers together form the real numbers.",
    },
    {
      id: "c9-m1-q16",
      question: "Every point on the number line represents a:",
      options: ["Natural number only", "Unique real number", "Rational number only", "Integer only"],
      correctAnswer: "B",
      explanation: "Each point on the number line stands for exactly one real number.",
    },
    {
      id: "c9-m1-q17",
      question: "The value of √3 × √12 is:",
      options: ["√15", "36", "12", "6"],
      correctAnswer: "D",
      explanation: "√3 × √12 = √36 = 6.",
    },
    {
      id: "c9-m1-q18",
      question: "The value of 2³ × 2² is:",
      options: ["2⁵", "2⁶", "4⁵", "2¹"],
      correctAnswer: "A",
      explanation: "aᵐ × aⁿ = aᵐ⁺ⁿ, so 2³ × 2² = 2³⁺² = 2⁵.",
    },
    {
      id: "c9-m1-q19",
      question: "The value of 64¹/² is:",
      options: ["32", "16", "8", "4"],
      correctAnswer: "C",
      explanation: "64¹/² = √64 = 8.",
    },
    {
      id: "c9-m1-q20",
      question: "The number 2 + √3 is:",
      options: ["A natural number", "A rational number", "An integer", "An irrational number"],
      correctAnswer: "D",
      explanation: "Rational + irrational is always irrational.",
    },
  ],
  summary: [
    "A number is rational if its decimal expansion is terminating or non-terminating recurring.",
    "A number is irrational if its decimal expansion is non-terminating non-recurring.",
    "All rational and irrational numbers together make up the collection of real numbers.",
  ],
  isHtmlView: true,
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF3EA5; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF3EA5; padding-left: 15px; margin-top: 15px; background: rgba(255, 62, 165, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF3EA5 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF3EA5 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 62, 165, 0.05) !important; border-left: 4px solid #FF3EA5 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF3EA5 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF3EA5 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF3EA5 !important; font-weight: 700; }
        strong { color: #FF3EA5 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF3EA5; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 62, 165, 0.05); color: #FF3EA5; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>

<div class="main-wrapper">

    <div class="content-box">
        <div class="section-title">1. Introduction</div>
        <div class="step">A <strong>Number System</strong> is an organised way of grouping numbers. In this chapter, we study <strong>Real Numbers</strong>: natural numbers, whole numbers, integers, rational numbers and irrational numbers (such as √2 and π).</div>
    </div>

    <div class="content-box">
        <div class="section-title">2. Classification of Numbers</div>
        <div class="step"><strong>Natural Numbers (N):</strong> The counting numbers starting from 1, 2, 3 and so on. They are represented by the set N = {1, 2, 3, …}. Zero is <strong>not</strong> a natural number.</div>
        
        <div class="step"><strong>Whole Numbers (W):</strong> The collection of natural numbers along with zero. They are represented by W = {0, 1, 2, 3, …}. So every natural number is a whole number.</div>
        
        <div class="step"><strong>Integers (Z):</strong> The collection of all whole numbers and the negatives of natural numbers. It is denoted by Z = {…, −3, −2, −1, 0, 1, 2, 3, …}. So every whole number is an integer, but −1, −2, −3, … are not whole numbers.</div>
        
        <div class="step"><strong>Rational Numbers (Q):</strong> A number is called rational if it can be written in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>, where p and q are integers and q ≠ 0. For example, 3 = 3 ÷ 1, 0 = 0 ÷ 1 and 0.5 = 1 ÷ 2 are rational. Every integer is a rational number.</div>
        
        <div class="step"><strong>Irrational Numbers:</strong> A number is called irrational if it <strong>cannot</strong> be written in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>. Examples include √2, √3, √5, and π. Their decimals never end and never repeat (√2 = 1.41421…). The square root of a positive integer that is not a perfect square is irrational.</div>
        
        <div class="step"><strong>Real Numbers (R):</strong> The collection of all rational and irrational numbers together forms the set of real numbers. Every real number is represented by a unique point on the number line.</div>
    </div>

    <div class="content-box">
        <div class="section-title">3. Decimal Expansions</div>
        <div class="sub-header">For Rational Numbers:</div>
        <div class="step">The decimal expansion is either <strong>Terminating</strong> (e.g., 0.5, 0.125) or <strong>Non-terminating Recurring</strong> (e.g., 0.333…, 0.142857…). A fraction in lowest terms terminates only if its denominator has no prime factor other than 2 and 5 (e.g. 3 ÷ 8, 7 ÷ 20); otherwise it repeats (e.g. 1 ÷ 3, 1 ÷ 7).</div>
        
        <div class="sub-header">For Irrational Numbers:</div>
        <div class="step">The decimal expansion is <strong>Non-terminating Non-recurring</strong> (e.g., π ≈ 3.14159…). Example: 0.101001000100001… (the number of 0s keeps increasing).</div>
    </div>

    <div class="content-box">
        <div class="section-title">4. Key Operations & Formulas</div>
        <div class="sub-header">Rationalisation</div>
        <div class="step">To rationalize the denominator of <span class='frac'><span class='num'>1</span><span class='den'>√a + b</span></span>, we multiply and divide it by its conjugate √a − b. This removes the root because (x + y)(x − y) = x² − y². Also, √a × √b = √(ab) and (√a)² = a.</div>
        
        <div class="sub-header">Laws of Exponents</div>
        <div class="formula-box">
            (a > 0, b > 0 are real numbers; p, q are rational numbers; n is a positive integer)<br>
            1. a<sup>p</sup> × a<sup>q</sup> = a<sup>p + q</sup><br>
            2. (a<sup>p</sup>)<sup>q</sup> = a<sup>pq</sup><br>
            3. <span class='frac'><span class='num'>a<sup>p</sup></span><span class='den'>a<sup>q</sup></span></span> = a<sup>p − q</sup><br>
            4. a<sup>p</sup> × b<sup>p</sup> = (ab)<sup>p</sup><br>
            5. a<sup>−n</sup> = <span class='frac'><span class='num'>1</span><span class='den'>a<sup>n</sup></span></span><br>
            6. a<sup>1⁄n</sup> = <sup>n</sup>√a<br>
            7. (<span class='frac'><span class='num'>a</span><span class='den'>b</span></span>)<sup>n</sup> = <span class='frac'><span class='num'>a<sup>n</sup></span><span class='den'>b<sup>n</sup></span></span><br>
            8. √a × √b = √(ab)<br>
            9. (√a + √b)(√a − √b) = a − b<br>
            10. (a + √b)(a − √b) = a<sup>2</sup> − b<br>
            11. (√a + √b)<sup>2</sup> = a + 2√(ab) + b
        </div>
    </div>

</div>
`,
  htmlExercises: {
    "ex1-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF3EA5; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF3EA5; padding-left: 15px; margin-top: 15px; background: rgba(255, 62, 165, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF3EA5 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF3EA5 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 62, 165, 0.05) !important; border-left: 4px solid #FF3EA5 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF3EA5 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF3EA5 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF3EA5 !important; font-weight: 700; }
        strong { color: #FF3EA5 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF3EA5; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 62, 165, 0.05); color: #FF3EA5; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Is zero a rational number? Can you write it in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>, where p and q are integers and q ≠ 0?</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          0 = <span class='frac'><span class='num'>0</span><span class='den'>1</span></span><br/>
          Here p = 0 and q = 1 are integers and q ≠ 0.<br/>
          So, 0 is in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, 0 = <span class='frac'><span class='num'>0</span><span class='den'>1</span></span>, so zero is a rational number.</span></div><br/>
        </div>
        <div class="question">Q2. Find six rational numbers between 3 and 4.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying numerator and denominator by 7:</span><br/>
          3 = <span class='frac'><span class='num'>3 × 7</span><span class='den'>1 × 7</span></span><br/>
          = <span class='frac'><span class='num'>21</span><span class='den'>7</span></span><br/>
          4 = <span class='frac'><span class='num'>4 × 7</span><span class='den'>1 × 7</span></span><br/>
          = <span class='frac'><span class='num'>28</span><span class='den'>7</span></span><br/>
          So, <span class='frac'><span class='num'>21</span><span class='den'>7</span></span> &lt; <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> &lt; <span class='frac'><span class='num'>23</span><span class='den'>7</span></span> &lt; <span class='frac'><span class='num'>24</span><span class='den'>7</span></span> &lt; <span class='frac'><span class='num'>25</span><span class='den'>7</span></span> &lt; <span class='frac'><span class='num'>26</span><span class='den'>7</span></span> &lt; <span class='frac'><span class='num'>27</span><span class='den'>7</span></span> &lt; <span class='frac'><span class='num'>28</span><span class='den'>7</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>22</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>23</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>24</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>25</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>26</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>27</span><span class='den'>7</span></span></span></div><br/>
        </div>
        <div class="question">Q3. Find five rational numbers between <span class='frac'><span class='num'>3</span><span class='den'>5</span></span> and <span class='frac'><span class='num'>4</span><span class='den'>5</span></span>.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying numerator and denominator by 6:</span><br/>
          <span class='frac'><span class='num'>3</span><span class='den'>5</span></span> = <span class='frac'><span class='num'>3 × 6</span><span class='den'>5 × 6</span></span><br/>
          = <span class='frac'><span class='num'>18</span><span class='den'>30</span></span><br/>
          <span class='frac'><span class='num'>4</span><span class='den'>5</span></span> = <span class='frac'><span class='num'>4 × 6</span><span class='den'>5 × 6</span></span><br/>
          = <span class='frac'><span class='num'>24</span><span class='den'>30</span></span><br/>
          So, <span class='frac'><span class='num'>18</span><span class='den'>30</span></span> &lt; <span class='frac'><span class='num'>19</span><span class='den'>30</span></span> &lt; <span class='frac'><span class='num'>20</span><span class='den'>30</span></span> &lt; <span class='frac'><span class='num'>21</span><span class='den'>30</span></span> &lt; <span class='frac'><span class='num'>22</span><span class='den'>30</span></span> &lt; <span class='frac'><span class='num'>23</span><span class='den'>30</span></span> &lt; <span class='frac'><span class='num'>24</span><span class='den'>30</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>19</span><span class='den'>30</span></span>, <span class='frac'><span class='num'>20</span><span class='den'>30</span></span>, <span class='frac'><span class='num'>21</span><span class='den'>30</span></span>, <span class='frac'><span class='num'>22</span><span class='den'>30</span></span>, <span class='frac'><span class='num'>23</span><span class='den'>30</span></span></span></div><br/>
        </div>
        <div class="question">Q4. State whether the following statements are true or false. Give reasons for your answers.</div>
        <div class="solution">
          <span class="subpart">(i) Every natural number is a whole number.</span><br/>
          <strong>Solution:</strong><br/>
          Natural numbers are 1, 2, 3, ...<br/>
          Whole numbers are 0, 1, 2, 3, ...<br/>
          So, every natural number is a whole number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">True</span></div><br/>
          <br/>
          <span class="subpart">(ii) Every integer is a whole number.</span><br/>
          <strong>Solution:</strong><br/>
          Integers are ..., −3, −2, −1, 0, 1, 2, 3, ...<br/>
          Whole numbers are 0, 1, 2, 3, ...<br/>
          −1, −2, −3, ... are integers but not whole numbers.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">False</span></div><br/>
          <br/>
          <span class="subpart">(iii) Every rational number is a whole number.</span><br/>
          <strong>Solution:</strong><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> is a rational number.<br/>
          <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> is not a whole number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">False</span></div><br/>
        </div>
      </div>
`,
    "ex1-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF3EA5; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF3EA5; padding-left: 15px; margin-top: 15px; background: rgba(255, 62, 165, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF3EA5 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF3EA5 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 62, 165, 0.05) !important; border-left: 4px solid #FF3EA5 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF3EA5 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF3EA5 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF3EA5 !important; font-weight: 700; }
        strong { color: #FF3EA5 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF3EA5; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 62, 165, 0.05); color: #FF3EA5; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. State whether the following statements are true or false. Justify your answers.</div>
        <div class="solution">
          <span class="subpart">(i) Every irrational number is a real number.</span><br/>
          <strong>Solution:</strong><br/>
          Real numbers are made up of all rational and all irrational numbers.<br/>
          So, every irrational number is a real number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">True</span></div><br/>
          <br/>
          <span class="subpart">(ii) Every point on the number line is of the form √m, where m is a natural number.</span><br/>
          <strong>Solution:</strong><br/>
          −2 is a point on the number line.<br/>
          √m is never negative for a natural number m.<br/>
          So, −2 is not of the form √m.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">False</span></div><br/>
          <br/>
          <span class="subpart">(iii) Every real number is an irrational number.</span><br/>
          <strong>Solution:</strong><br/>
          2 is a real number.<br/>
          2 = <span class='frac'><span class='num'>2</span><span class='den'>1</span></span><br/>
          So, 2 is a rational number, not an irrational number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">False</span></div><br/>
        </div>
        <div class="question">Q2. Are the square roots of all positive integers irrational? If not, give an example of the square root of a number that is a rational number.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          √4 = 2<br/>
          2 = <span class='frac'><span class='num'>2</span><span class='den'>1</span></span><br/>
          So, √4 is a rational number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No. Example: √4 = 2, which is rational.</span></div><br/>
        </div>
        <div class="question">Q3. Show how √5 can be represented on the number line.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Mark O at 0 and A at 2 on the number line.<br/>
          OA = 2 units<br/>
          Draw AB ⊥ OA at A, with AB = 1 unit.<br/>
          Join OB.<br/>
          <span class="method">In right ΔOAB, by Pythagoras theorem:</span><br/>
          OB² = OA² + AB²<br/>
          = 2² + 1²<br/>
          = 4 + 1<br/>
          = 5<br/>
          OB = √5<br/>
          With centre O and radius OB, draw an arc cutting the number line at P.<br/>
          OP = OB<br/>
          = √5<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">P represents √5 on the number line.</span></div><br/>
          <div class="svg-container">
            <svg width="280" height="150" style="background:#1E1E2E;border-radius:12px;padding:10px"><line x1="20" x2="260" y1="90" y2="90" stroke="#fff" stroke-width="2"/><text x="40" y="125" fill="#fff" font-size="13">0 (O)</text><text x="130" y="125" fill="#fff" font-size="13">2 (A)</text><line x1="50" x2="50" y1="80" y2="100" stroke="#fff"/><line x1="150" x2="150" y1="80" y2="100" stroke="#fff"/><line x1="150" x2="150" y1="90" y2="40" stroke="#FF3EA5" stroke-width="3"/><text x="155" y="55" fill="#FF3EA5" font-size="13">1 (B)</text><line x1="50" x2="150" y1="90" y2="40" stroke="#FF3EA5" stroke-dasharray="5" stroke-width="2"/><text x="85" y="55" fill="#FF3EA5" font-size="14" font-weight="bold">√5</text><path fill="none" stroke="#FF3EA5" stroke-dasharray="5" d="M150 40a112 112 0 0 1 11.8 50"/><text x="164" y="109" fill="#FF3EA5" font-size="15" font-weight="bold">P</text></svg>
          </div>
        </div>
      </div>
`,
    "ex1-3": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .overline { text-decoration: overline; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF3EA5; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF3EA5; padding-left: 15px; margin-top: 15px; background: rgba(255, 62, 165, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF3EA5 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF3EA5 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 62, 165, 0.05) !important; border-left: 4px solid #FF3EA5 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF3EA5 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF3EA5 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF3EA5 !important; font-weight: 700; }
        strong { color: #FF3EA5 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF3EA5; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 62, 165, 0.05); color: #FF3EA5; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Write the following in decimal form and say what kind of decimal expansion each has:</div>
        <div class="solution">
          <span class="subpart">(i) <span class='frac'><span class='num'>36</span><span class='den'>100</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class='frac'><span class='num'>36</span><span class='den'>100</span></span> = 0.36<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.36, terminating</span></div><br/>
          <br/>
          <span class="subpart">(ii) <span class='frac'><span class='num'>1</span><span class='den'>11</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">By long division:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>11</span></span> = 0.090909...<br/>
          = 0.<span class="overline">09</span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.<span class="overline">09</span>, non-terminating recurring</span></div><br/>
          <br/>
          <span class="subpart">(iii) 4<span class='frac'><span class='num'>1</span><span class='den'>8</span></span></span><br/>
          <strong>Solution:</strong><br/>
          4<span class='frac'><span class='num'>1</span><span class='den'>8</span></span> = 4 + <span class='frac'><span class='num'>1</span><span class='den'>8</span></span><br/>
          = 4 + <span class='frac'><span class='num'>1 × 125</span><span class='den'>8 × 125</span></span><br/>
          = 4 + <span class='frac'><span class='num'>125</span><span class='den'>1000</span></span><br/>
          = 4 + 0.125<br/>
          = 4.125<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">4.125, terminating</span></div><br/>
          <br/>
          <span class="subpart">(iv) <span class='frac'><span class='num'>3</span><span class='den'>13</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">By long division:</span><br/>
          <span class='frac'><span class='num'>3</span><span class='den'>13</span></span> = 0.230769230769...<br/>
          = 0.<span class="overline">230769</span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.<span class="overline">230769</span>, non-terminating recurring</span></div><br/>
          <br/>
          <span class="subpart">(v) <span class='frac'><span class='num'>2</span><span class='den'>11</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">By long division:</span><br/>
          <span class='frac'><span class='num'>2</span><span class='den'>11</span></span> = 0.181818...<br/>
          = 0.<span class="overline">18</span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.<span class="overline">18</span>, non-terminating recurring</span></div><br/>
          <br/>
          <span class="subpart">(vi) <span class='frac'><span class='num'>329</span><span class='den'>400</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class='frac'><span class='num'>329</span><span class='den'>400</span></span> = <span class='frac'><span class='num'>329 × 25</span><span class='den'>400 × 25</span></span><br/>
          = <span class='frac'><span class='num'>8225</span><span class='den'>10000</span></span><br/>
          = 0.8225<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.8225, terminating</span></div><br/>
        </div>
        <div class="question">Q2. You know that <span class='frac'><span class='num'>1</span><span class='den'>7</span></span> = 0.<span class="overline">142857</span>. Can you predict what the decimal expansions of <span class='frac'><span class='num'>2</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>3</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>4</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>5</span><span class='den'>7</span></span>, <span class='frac'><span class='num'>6</span><span class='den'>7</span></span> are, without actually doing the long division? If so, how?</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>7</span></span> = 0.<span class="overline">142857</span><br/>
          <span class="method">Multiplying by 2, 3, 4, 5 and 6:</span><br/>
          <span class='frac'><span class='num'>2</span><span class='den'>7</span></span> = 2 × 0.<span class="overline">142857</span><br/>
          = 0.<span class="overline">285714</span><br/>
          <span class='frac'><span class='num'>3</span><span class='den'>7</span></span> = 3 × 0.<span class="overline">142857</span><br/>
          = 0.<span class="overline">428571</span><br/>
          <span class='frac'><span class='num'>4</span><span class='den'>7</span></span> = 4 × 0.<span class="overline">142857</span><br/>
          = 0.<span class="overline">571428</span><br/>
          <span class='frac'><span class='num'>5</span><span class='den'>7</span></span> = 5 × 0.<span class="overline">142857</span><br/>
          = 0.<span class="overline">714285</span><br/>
          <span class='frac'><span class='num'>6</span><span class='den'>7</span></span> = 6 × 0.<span class="overline">142857</span><br/>
          = 0.<span class="overline">857142</span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes. <span class='frac'><span class='num'>2</span><span class='den'>7</span></span> = 0.<span class="overline">285714</span>, <span class='frac'><span class='num'>3</span><span class='den'>7</span></span> = 0.<span class="overline">428571</span>, <span class='frac'><span class='num'>4</span><span class='den'>7</span></span> = 0.<span class="overline">571428</span>, <span class='frac'><span class='num'>5</span><span class='den'>7</span></span> = 0.<span class="overline">714285</span>, <span class='frac'><span class='num'>6</span><span class='den'>7</span></span> = 0.<span class="overline">857142</span></span></div><br/>
        </div>
        <div class="question">Q3. Express the following in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>, where p and q are integers and q ≠ 0:</div>
        <div class="solution">
          <span class="subpart">(i) 0.<span class="overline">6</span></span><br/>
          <strong>Solution:</strong><br/>
          Let x = 0.666...   ...(1)<br/>
          <span class="method">Multiplying both sides by 10:</span><br/>
          10x = 6.666...   ...(2)<br/>
          <span class="method">Subtracting (1) from (2):</span><br/>
          10x − x = 6.666... − 0.666...<br/>
          9x = 6<br/>
          x = <span class='frac'><span class='num'>6</span><span class='den'>9</span></span><br/>
          x = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>2</span><span class='den'>3</span></span></span></div><br/>
          <br/>
          <span class="subpart">(ii) 0.4<span class="overline">7</span></span><br/>
          <strong>Solution:</strong><br/>
          Let x = 0.4777...   ...(1)<br/>
          <span class="method">Multiplying both sides by 10:</span><br/>
          10x = 4.777...   ...(2)<br/>
          <span class="method">Multiplying both sides of (1) by 100:</span><br/>
          100x = 47.777...   ...(3)<br/>
          <span class="method">Subtracting (2) from (3):</span><br/>
          100x − 10x = 47.777... − 4.777...<br/>
          90x = 43<br/>
          x = <span class='frac'><span class='num'>43</span><span class='den'>90</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>43</span><span class='den'>90</span></span></span></div><br/>
          <br/>
          <span class="subpart">(iii) 0.<span class="overline">001</span></span><br/>
          <strong>Solution:</strong><br/>
          Let x = 0.001001...   ...(1)<br/>
          <span class="method">Multiplying both sides by 1000:</span><br/>
          1000x = 1.001001...   ...(2)<br/>
          <span class="method">Subtracting (1) from (2):</span><br/>
          1000x − x = 1.001001... − 0.001001...<br/>
          999x = 1<br/>
          x = <span class='frac'><span class='num'>1</span><span class='den'>999</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>1</span><span class='den'>999</span></span></span></div><br/>
        </div>
        <div class="question">Q4. Express 0.99999... in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>. Are you surprised by your answer? With your teacher and classmates discuss why the answer makes sense.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let x = 0.9999...   ...(1)<br/>
          <span class="method">Multiplying both sides by 10:</span><br/>
          10x = 9.9999...   ...(2)<br/>
          <span class="method">Subtracting (1) from (2):</span><br/>
          10x − x = 9.9999... − 0.9999...<br/>
          9x = 9<br/>
          x = <span class='frac'><span class='num'>9</span><span class='den'>9</span></span><br/>
          x = 1<br/>
          So, 0.99999... = 1<br/>
          It makes sense because 0.99999... goes on forever, so there is no gap left between 0.99999... and 1.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.99999... = <span class='frac'><span class='num'>1</span><span class='den'>1</span></span> = 1</span></div><br/>
        </div>
        <div class="question">Q5. What can the maximum number of digits be in the repeating block of digits in the decimal expansion of <span class='frac'><span class='num'>1</span><span class='den'>17</span></span>? Perform the division to check your answer.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Divisor = 17<br/>
          Non-zero remainders can only be 1, 2, 3, ..., 16.<br/>
          Maximum number of digits in the repeating block = 17 − 1<br/>
          = 16<br/>
          <span class="method">By long division:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>17</span></span> = 0.0588235294117647...<br/>
          = 0.<span class="overline">0588235294117647</span><br/>
          The repeating block 0588235294117647 has 16 digits.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">16</span></div><br/>
        </div>
        <div class="question">Q6. Look at several examples of rational numbers in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span> (q ≠ 0), where p and q are integers with no common factors other than 1 and having terminating decimal representations (expansions). Can you guess what property q must satisfy?</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> = 0.5 and q = 2<br/>
          <span class='frac'><span class='num'>3</span><span class='den'>4</span></span> = 0.75 and q = 2²<br/>
          <span class='frac'><span class='num'>2</span><span class='den'>5</span></span> = 0.4 and q = 5<br/>
          <span class='frac'><span class='num'>3</span><span class='den'>8</span></span> = 0.375 and q = 2³<br/>
          <span class='frac'><span class='num'>7</span><span class='den'>20</span></span> = 0.35 and q = 2² × 5<br/>
          In each case, the prime factors of q are only 2, or only 5, or both 2 and 5.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Prime factors of q are only 2s or 5s or both, i.e. q = 2<sup>m</sup> × 5<sup>n</sup> (m, n whole numbers).</span></div><br/>
        </div>
        <div class="question">Q7. Write three numbers whose decimal expansions are non-terminating non-recurring.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          A non-terminating non-recurring decimal never ends and never repeats.<br/>
          0.01001000100001...<br/>
          0.202002000200002...<br/>
          0.003000300003...<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.01001000100001..., 0.202002000200002..., 0.003000300003...</span></div><br/>
        </div>
        <div class="question">Q8. Find three different irrational numbers between the rational numbers <span class='frac'><span class='num'>5</span><span class='den'>7</span></span> and <span class='frac'><span class='num'>9</span><span class='den'>11</span></span>.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">By long division:</span><br/>
          <span class='frac'><span class='num'>5</span><span class='den'>7</span></span> = 0.<span class="overline">714285</span><br/>
          = 0.714285714285...<br/>
          <span class='frac'><span class='num'>9</span><span class='den'>11</span></span> = 0.<span class="overline">81</span><br/>
          = 0.818181...<br/>
          Irrational numbers are non-terminating non-recurring decimals.<br/>
          So, take three such decimals between 0.714285... and 0.818181...<br/>
          0.75075007500075000075...<br/>
          0.767076700767000767...<br/>
          0.808008000800008...<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0.75075007500075000075..., 0.767076700767000767..., 0.808008000800008...</span></div><br/>
        </div>
        <div class="question">Q9. Classify the following numbers as rational or irrational:</div>
        <div class="solution">
          <span class="subpart">(i) √23</span><br/>
          <strong>Solution:</strong><br/>
          23 is not a perfect square.<br/>
          So, √23 is non-terminating non-recurring.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Irrational</span></div><br/>
          <br/>
          <span class="subpart">(ii) √225</span><br/>
          <strong>Solution:</strong><br/>
          √225 = 15<br/>
          15 = <span class='frac'><span class='num'>15</span><span class='den'>1</span></span><br/>
          So, √225 is in the form <span class='frac'><span class='num'>p</span><span class='den'>q</span></span>.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Rational</span></div><br/>
          <br/>
          <span class="subpart">(iii) 0.3796</span><br/>
          <strong>Solution:</strong><br/>
          0.3796 = <span class='frac'><span class='num'>3796</span><span class='den'>10000</span></span><br/>
          It is a terminating decimal.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Rational</span></div><br/>
          <br/>
          <span class="subpart">(iv) 7.478478...</span><br/>
          <strong>Solution:</strong><br/>
          7.478478... = 7.<span class="overline">478</span><br/>
          It is a non-terminating recurring decimal.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Rational</span></div><br/>
          <br/>
          <span class="subpart">(v) 1.101001000100001...</span><br/>
          <strong>Solution:</strong><br/>
          It is a non-terminating non-recurring decimal.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Irrational</span></div><br/>
        </div>
      </div>
`,
    "ex1-5": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF3EA5; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF3EA5; padding-left: 15px; margin-top: 15px; background: rgba(255, 62, 165, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF3EA5 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF3EA5 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 62, 165, 0.05) !important; border-left: 4px solid #FF3EA5 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF3EA5 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF3EA5 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF3EA5 !important; font-weight: 700; }
        strong { color: #FF3EA5 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF3EA5; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 62, 165, 0.05); color: #FF3EA5; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Classify the following numbers as rational or irrational:</div>
        <div class="solution">
          <span class="subpart">(i) 2 − √5</span><br/>
          <strong>Solution:</strong><br/>
          2 is rational and √5 is irrational.<br/>
          Rational − irrational = irrational<br/>
          So, 2 − √5 is irrational.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Irrational</span></div><br/>
          <br/>
          <span class="subpart">(ii) (3 + √23) − √23</span><br/>
          <strong>Solution:</strong><br/>
          (3 + √23) − √23<br/>
          = 3 + √23 − √23<br/>
          = 3<br/>
          3 = <span class='frac'><span class='num'>3</span><span class='den'>1</span></span> is a rational number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Rational</span></div><br/>
          <br/>
          <span class="subpart">(iii) <span class='frac'><span class='num'>2√7</span><span class='den'>7√7</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Cancelling √7:</span><br/>
          <span class='frac'><span class='num'>2√7</span><span class='den'>7√7</span></span> = <span class='frac'><span class='num'>2</span><span class='den'>7</span></span><br/>
          <span class='frac'><span class='num'>2</span><span class='den'>7</span></span> is a rational number.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Rational</span></div><br/>
          <br/>
          <span class="subpart">(iv) <span class='frac'><span class='num'>1</span><span class='den'>√2</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying numerator and denominator by √2:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>√2</span></span> = <span class='frac'><span class='num'>1 × √2</span><span class='den'>√2 × √2</span></span><br/>
          = <span class='frac'><span class='num'>√2</span><span class='den'>2</span></span><br/>
          √2 is irrational, so <span class='frac'><span class='num'>√2</span><span class='den'>2</span></span> is irrational.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Irrational</span></div><br/>
          <br/>
          <span class="subpart">(v) 2π</span><br/>
          <strong>Solution:</strong><br/>
          2 is rational and π is irrational.<br/>
          Non-zero rational × irrational = irrational<br/>
          So, 2π is irrational.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Irrational</span></div><br/>
        </div>
        <div class="question">Q2. Simplify each of the following expressions:</div>
        <div class="solution">
          <span class="subpart">(i) (3 + √3)(2 + √2)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying each term:</span><br/>
          = 3(2 + √2) + √3(2 + √2)<br/>
          = 6 + 3√2 + 2√3 + √3 × √2<br/>
          = 6 + 3√2 + 2√3 + √6<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">6 + 3√2 + 2√3 + √6</span></div><br/>
          <br/>
          <span class="subpart">(ii) (3 + √3)(3 − √3)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b)(a − b) = a² − b²:</span><br/>
          = (3)² − (√3)²<br/>
          = 9 − 3<br/>
          = 6<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">6</span></div><br/>
          <br/>
          <span class="subpart">(iii) (√5 + √2)²</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a + b)² = a² + 2ab + b²:</span><br/>
          = (√5)² + 2(√5)(√2) + (√2)²<br/>
          = 5 + 2√10 + 2<br/>
          = 7 + 2√10<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">7 + 2√10</span></div><br/>
          <br/>
          <span class="subpart">(iv) (√5 − √2)(√5 + √2)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using identity (a − b)(a + b) = a² − b²:</span><br/>
          = (√5)² − (√2)²<br/>
          = 5 − 2<br/>
          = 3<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">3</span></div><br/>
        </div>
        <div class="question">Q3. Recall, π is defined as the ratio of the circumference (say c) of a circle to its diameter (say d). That is, π = <span class='frac'><span class='num'>c</span><span class='den'>d</span></span>. This seems to contradict the fact that π is irrational. How will you resolve this contradiction?</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          π = <span class='frac'><span class='num'>c</span><span class='den'>d</span></span><br/>
          When we measure c and d with a scale or thread, we get only approximate values.<br/>
          So, a measured <span class='frac'><span class='num'>c</span><span class='den'>d</span></span> gives only an approximate value of π, such as <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> or 3.14.<br/>
          The exact values of c and d can never both be rational.<br/>
          So, <span class='frac'><span class='num'>c</span><span class='den'>d</span></span> is not a ratio of two integers.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">There is no contradiction; π is irrational.</span></div><br/>
        </div>
        <div class="question">Q4. Represent √9.3 on the number line.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Draw AB = 9.3 units on a line.<br/>
          Extend AB to C such that BC = 1 unit.<br/>
          AC = 9.3 + 1<br/>
          = 10.3 units<br/>
          Mark O, the mid-point of AC.<br/>
          OA = <span class='frac'><span class='num'>10.3</span><span class='den'>2</span></span><br/>
          = 5.15 units<br/>
          Draw a semicircle with centre O and radius OA.<br/>
          Draw BD ⊥ AC at B, meeting the semicircle at D.<br/>
          OD = 5.15 units   (Radius)<br/>
          OB = AB − OA<br/>
          = 9.3 − 5.15<br/>
          = 4.15 units<br/>
          <span class="method">In right ΔOBD, by Pythagoras theorem:</span><br/>
          OD² = OB² + BD²<br/>
          BD² = OD² − OB²<br/>
          = (5.15)² − (4.15)²<br/>
          <span class="method">Using identity a² − b² = (a − b)(a + b):</span><br/>
          = (5.15 − 4.15)(5.15 + 4.15)<br/>
          = 1 × 9.3<br/>
          = 9.3<br/>
          BD = √9.3<br/>
          Take B as 0 on the number line.<br/>
          With centre B and radius BD, draw an arc cutting the line at P.<br/>
          BP = BD<br/>
          = √9.3<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">P represents √9.3 on the number line.</span></div><br/>
          <div class="svg-container">
            <svg style="max-width:320px;background:#1E1E2E;border-radius:12px" viewBox="0 0 320 222"><path fill="none" stroke="#90CAF9" stroke-dasharray="4 3" stroke-width="1.5" d="M25 150a113.3 113.3 0 0 1 226.6 0"/><line x1="10" x2="312" y1="150" y2="150" stroke="#fff" stroke-width="2"/><line x1="138.3" x2="229.6" y1="150" y2="82.9" stroke="#90CAF9" stroke-width="1.5"/><line x1="229.6" x2="229.6" y1="150" y2="82.9" stroke="#FF3EA5" stroke-width="3"/><path fill="none" stroke="#fff" d="M221.6 150v-8h8"/><path fill="none" stroke="#FF3EA5" stroke-dasharray="5 3" stroke-width="1.5" d="M229.6 82.9a67.1 67.1 0 0 1 67.1 67.1"/><circle cx="25" cy="150" r="3" fill="#fff"/><circle cx="138.3" cy="150" r="3" fill="#fff"/><circle cx="229.6" cy="150" r="3" fill="#fff"/><circle cx="251.6" cy="150" r="3" fill="#fff"/><circle cx="296.7" cy="150" r="3.5" fill="#FF3EA5"/><circle cx="229.6" cy="82.9" r="3" fill="#FF3EA5"/><text x="25" y="168" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">A</text><text x="138.3" y="168" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">O</text><text x="229.6" y="168" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">B</text><text x="229.6" y="183" fill="#fff" font-size="12" text-anchor="middle">0</text><text x="251.6" y="168" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">C</text><text x="296.7" y="168" fill="#FF3EA5" font-size="13" font-weight="bold" text-anchor="middle">P</text><text x="296.7" y="184" fill="#FF3EA5" font-size="12" font-weight="bold" text-anchor="middle">√9.3</text><text x="229.6" y="76" fill="#FF3EA5" font-size="13" font-weight="bold" text-anchor="middle">D</text><text x="221" y="133" fill="#FF3EA5" font-size="12" font-weight="bold" text-anchor="end">√9.3</text><text x="178" y="110" fill="#90CAF9" font-size="11" text-anchor="end">5.15</text><line x1="25" x2="229.6" y1="198" y2="198" stroke="#fff"/><line x1="25" x2="25" y1="194" y2="202" stroke="#fff"/><line x1="229.6" x2="229.6" y1="194" y2="202" stroke="#fff"/><text x="127.3" y="214" fill="#fff" font-size="12" text-anchor="middle">9.3</text><line x1="251.6" x2="251.6" y1="194" y2="202" stroke="#fff"/><line x1="229.6" x2="251.6" y1="198" y2="198" stroke="#fff"/><text x="240.6" y="214" fill="#fff" font-size="12" text-anchor="middle">1</text></svg>
          </div>
        </div>
        <div class="question">Q5. Rationalise the denominators of the following:</div>
        <div class="solution">
          <span class="subpart">(i) <span class='frac'><span class='num'>1</span><span class='den'>√7</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying numerator and denominator by √7:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>√7</span></span> = <span class='frac'><span class='num'>1 × √7</span><span class='den'>√7 × √7</span></span><br/>
          = <span class='frac'><span class='num'>√7</span><span class='den'>7</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>√7</span><span class='den'>7</span></span></span></div><br/>
          <br/>
          <span class="subpart">(ii) <span class='frac'><span class='num'>1</span><span class='den'>√7 − √6</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying numerator and denominator by (√7 + √6):</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>√7 − √6</span></span> = <span class='frac'><span class='num'>1 × (√7 + √6)</span><span class='den'>(√7 − √6)(√7 + √6)</span></span><br/>
          <span class="method">Using identity (a − b)(a + b) = a² − b²:</span><br/>
          = <span class='frac'><span class='num'>√7 + √6</span><span class='den'>(√7)² − (√6)²</span></span><br/>
          = <span class='frac'><span class='num'>√7 + √6</span><span class='den'>7 − 6</span></span><br/>
          = <span class='frac'><span class='num'>√7 + √6</span><span class='den'>1</span></span><br/>
          = √7 + √6<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">√7 + √6</span></div><br/>
          <br/>
          <span class="subpart">(iii) <span class='frac'><span class='num'>1</span><span class='den'>√5 + √2</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying numerator and denominator by (√5 − √2):</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>√5 + √2</span></span> = <span class='frac'><span class='num'>1 × (√5 − √2)</span><span class='den'>(√5 + √2)(√5 − √2)</span></span><br/>
          <span class="method">Using identity (a + b)(a − b) = a² − b²:</span><br/>
          = <span class='frac'><span class='num'>√5 − √2</span><span class='den'>(√5)² − (√2)²</span></span><br/>
          = <span class='frac'><span class='num'>√5 − √2</span><span class='den'>5 − 2</span></span><br/>
          = <span class='frac'><span class='num'>√5 − √2</span><span class='den'>3</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>√5 − √2</span><span class='den'>3</span></span></span></div><br/>
          <br/>
          <span class="subpart">(iv) <span class='frac'><span class='num'>1</span><span class='den'>√7 − 2</span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Multiplying numerator and denominator by (√7 + 2):</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>√7 − 2</span></span> = <span class='frac'><span class='num'>1 × (√7 + 2)</span><span class='den'>(√7 − 2)(√7 + 2)</span></span><br/>
          <span class="method">Using identity (a − b)(a + b) = a² − b²:</span><br/>
          = <span class='frac'><span class='num'>√7 + 2</span><span class='den'>(√7)² − (2)²</span></span><br/>
          = <span class='frac'><span class='num'>√7 + 2</span><span class='den'>7 − 4</span></span><br/>
          = <span class='frac'><span class='num'>√7 + 2</span><span class='den'>3</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>√7 + 2</span><span class='den'>3</span></span></span></div><br/>
        </div>
      </div>
`,
    "ex1-6": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF3EA5; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF3EA5; padding-left: 15px; margin-top: 15px; background: rgba(255, 62, 165, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF3EA5 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF3EA5 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 62, 165, 0.05) !important; border-left: 4px solid #FF3EA5 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF3EA5 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF3EA5 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF3EA5 !important; font-weight: 700; }
        strong { color: #FF3EA5 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF3EA5; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 62, 165, 0.05); color: #FF3EA5; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Find:</div>
        <div class="solution">
          <span class="subpart">(i) 64<sup>½</sup></span><br/>
          <strong>Solution:</strong><br/>
          64<sup>½</sup> = (8²)<sup>½</sup><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = 8<sup>2 × ½</sup><br/>
          = 8¹<br/>
          = 8<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">8</span></div><br/>
          <br/>
          <span class="subpart">(ii) 32<sup>⅕</sup></span><br/>
          <strong>Solution:</strong><br/>
          32<sup>⅕</sup> = (2⁵)<sup>⅕</sup><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = 2<sup>5 × ⅕</sup><br/>
          = 2¹<br/>
          = 2<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">2</span></div><br/>
          <br/>
          <span class="subpart">(iii) 125<sup>⅓</sup></span><br/>
          <strong>Solution:</strong><br/>
          125<sup>⅓</sup> = (5³)<sup>⅓</sup><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = 5<sup>3 × ⅓</sup><br/>
          = 5¹<br/>
          = 5<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">5</span></div><br/>
        </div>
        <div class="question">Q2. Find:</div>
        <div class="solution">
          <span class="subpart">(i) 9<sup>3⁄2</sup></span><br/>
          <strong>Solution:</strong><br/>
          9<sup>3⁄2</sup> = (3²)<sup>3⁄2</sup><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = 3<sup>2 × 3⁄2</sup><br/>
          = 3³<br/>
          = 3 × 3 × 3<br/>
          = 27<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">27</span></div><br/>
          <br/>
          <span class="subpart">(ii) 32<sup>⅖</sup></span><br/>
          <strong>Solution:</strong><br/>
          32<sup>⅖</sup> = (2⁵)<sup>⅖</sup><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = 2<sup>5 × ⅖</sup><br/>
          = 2²<br/>
          = 2 × 2<br/>
          = 4<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">4</span></div><br/>
          <br/>
          <span class="subpart">(iii) 16<sup>¾</sup></span><br/>
          <strong>Solution:</strong><br/>
          16<sup>¾</sup> = (2⁴)<sup>¾</sup><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = 2<sup>4 × ¾</sup><br/>
          = 2³<br/>
          = 2 × 2 × 2<br/>
          = 8<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">8</span></div><br/>
          <br/>
          <span class="subpart">(iv) 125<sup>−⅓</sup></span><br/>
          <strong>Solution:</strong><br/>
          125<sup>−⅓</sup> = (5³)<sup>−⅓</sup><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = 5<sup>3 × (−⅓)</sup><br/>
          = 5<sup>−1</sup><br/>
          <span class="method">Using a<sup>−n</sup> = <span class='frac'><span class='num'>1</span><span class='den'>a<sup>n</sup></span></span>:</span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>5¹</span></span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>5</span></span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val"><span class='frac'><span class='num'>1</span><span class='den'>5</span></span></span></div><br/>
        </div>
        <div class="question">Q3. Simplify:</div>
        <div class="solution">
          <span class="subpart">(i) 2<sup>⅔</sup> × 2<sup>⅕</sup></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using a<sup>m</sup> × a<sup>n</sup> = a<sup>m + n</sup>:</span><br/>
          2<sup>⅔</sup> × 2<sup>⅕</sup> = 2<sup>⅔ + ⅕</sup><br/>
          <span class="method">Taking LCM of 3 and 5 = 15:</span><br/>
          = 2<sup>10⁄15 + 3⁄15</sup><br/>
          = 2<sup>13⁄15</sup><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">2<sup>13⁄15</sup></span></div><br/>
          <br/>
          <span class="subpart">(ii) (<span class='frac'><span class='num'>1</span><span class='den'>3³</span></span>)⁷</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using (<span class='frac'><span class='num'>a</span><span class='den'>b</span></span>)<sup>n</sup> = <span class='frac'><span class='num'>a<sup>n</sup></span><span class='den'>b<sup>n</sup></span></span>:</span><br/>
          (<span class='frac'><span class='num'>1</span><span class='den'>3³</span></span>)⁷ = <span class='frac'><span class='num'>1⁷</span><span class='den'>(3³)⁷</span></span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>(3³)⁷</span></span><br/>
          <span class="method">Using (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>:</span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>3<sup>3 × 7</sup></span></span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>3²¹</span></span><br/>
          <span class="method">Using a<sup>−n</sup> = <span class='frac'><span class='num'>1</span><span class='den'>a<sup>n</sup></span></span>:</span><br/>
          = 3<sup>−21</sup><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">3<sup>−21</sup></span></div><br/>
          <br/>
          <span class="subpart">(iii) <span class='frac'><span class='num'>11<sup>½</sup></span><span class='den'>11<sup>¼</sup></span></span></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using <span class='frac'><span class='num'>a<sup>m</sup></span><span class='den'>a<sup>n</sup></span></span> = a<sup>m − n</sup>:</span><br/>
          <span class='frac'><span class='num'>11<sup>½</sup></span><span class='den'>11<sup>¼</sup></span></span> = 11<sup>½ − ¼</sup><br/>
          <span class="method">Taking LCM of 2 and 4 = 4:</span><br/>
          = 11<sup>2⁄4 − 1⁄4</sup><br/>
          = 11<sup>¼</sup><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">11<sup>¼</sup></span></div><br/>
          <br/>
          <span class="subpart">(iv) 7<sup>½</sup> × 8<sup>½</sup></span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Using a<sup>m</sup> × b<sup>m</sup> = (ab)<sup>m</sup>:</span><br/>
          7<sup>½</sup> × 8<sup>½</sup> = (7 × 8)<sup>½</sup><br/>
          = (56)<sup>½</sup><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(56)<sup>½</sup></span></div><br/>
        </div>
      </div>
`,
  },
};
