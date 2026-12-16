import { ChapterContent } from "../types";

export const c9Math3: ChapterContent = {
  id: "c9-math-3",
  number: 3,
  title: "Linear Equations in Two Variables",
  introduction:
    "In this chapter, we extend our knowledge of linear equations to two variables. We will learn how to write them in standard form, find their solutions, and represent them on a graph.",
  definitions: [
    {
      term: "Linear Equation",
      description:
        "An equation which can be put in the form ax + by + c = 0, where a, b and c are real numbers, and a and b are not both zero.",
    },
    {
      term: "Solution",
      description: "A pair of values for x and y that satisfy the equation.",
    },
    {
      term: "Graph",
      description:
        "The visual representation of a linear equation on a Cartesian plane.",
    },
  ],
  keyPoints: [
    "A linear equation in two variables has infinitely many solutions.",
    "The graph of every linear equation in two variables is a straight line.",
    "x = 0 is the equation of the y-axis and y = 0 is the equation of the x-axis.",
  ],
  formulas: [{ name: "Standard Form", formula: "ax + by + c = 0" }],
  crux: [
    "To find a solution, pick a value for x and calculate the corresponding value for y.",
    "Every point on the line is a solution of the equation.",
  ],
  exercises: [
    { id: "ex3-1", name: "Ex 3.1", questions: [] },
    { id: "ex3-2", name: "Ex 3.2", questions: [] },
  ],
  examples: [],
  theorems: [],
  mcqs: [
    {
      id: "m1",
      question: "The standard form of a linear equation in two variables is:",
      options: ["ax + b = 0", "ax² + bx + c = 0", "ax + by + c = 0", "ax + b = y²"],
      correctAnswer: "C",
      explanation: "A linear equation in x and y is written as ax + by + c = 0.",
    },
    {
      id: "m2",
      question: "How many solutions does a linear equation in two variables have?",
      options: ["Unique solution", "Two solutions", "Infinitely many", "No solution"],
      correctAnswer: "C",
      explanation: "For every value of x we get a matching y, so there are infinitely many.",
    },
    {
      id: "m3",
      question: "The graph of the equation x = 5 is a line parallel to:",
      options: ["x-axis", "y-axis", "Origin", "None of these"],
      correctAnswer: "B",
      explanation: "x = 5 is a vertical line, so it is parallel to the y-axis.",
    },
    {
      id: "m4",
      question: "The point (0, 3) lies on which line?",
      options: ["x-axis", "y-axis", "Origin", "Quadrant II"],
      correctAnswer: "B",
      explanation: "Its x-coordinate is 0, so (0, 3) lies on the y-axis.",
    },
    {
      id: "m5",
      question: "If (2, 0) is a solution of 2x + 3y = k, then k is:",
      options: ["2", "4", "0", "5"],
      correctAnswer: "B",
      explanation: "2 × 2 + 3 × 0 = 4, so k = 4.",
    },
    {
      id: "m6",
      question: "The equation y = mx represents a line passing through:",
      options: ["x-axis", "y-axis", "Origin", "None of these"],
      correctAnswer: "C",
      explanation: "x = 0 gives y = 0, so y = mx passes through the origin (0, 0).",
    },
    {
      id: "m7",
      question: "Any point on the x-axis is of the form:",
      options: ["(x, y)", "(0, y)", "(x, 0)", "(x, x)"],
      correctAnswer: "C",
      explanation: "Every point on the x-axis has y = 0, so it is (x, 0).",
    },
    {
      id: "m8",
      question: "Any point on the line y = x is of the form:",
      options: ["(a, a)", "(0, a)", "(a, 0)", "(a, −a)"],
      correctAnswer: "A",
      explanation: "On y = x both coordinates are equal, so the point is (a, a).",
    },
    {
      id: "m9",
      question: "Equation of the x-axis is:",
      options: ["x = 0", "y = 0", "x + y = 0", "x = y"],
      correctAnswer: "B",
      explanation: "Every point on the x-axis has y-coordinate 0, so its equation is y = 0.",
    },
    {
      id: "m10",
      question: "The graph of a linear equation is always a:",
      options: ["Circle", "Curve", "Straight line", "Point"],
      correctAnswer: "C",
      explanation: "The graph of every linear equation in two variables is a straight line.",
    },
    {
      id: "m11",
      question: "Which of these is a linear equation in two variables?",
      options: ["2x + 3y = 6", "x² + y = 4", "xy = 5", "y² = x + 1"],
      correctAnswer: "A",
      explanation: "In 2x + 3y = 6, both x and y have power 1.",
    },
    {
      id: "m12",
      question: "Which pair is a solution of x + y = 5?",
      options: ["(1, 1)", "(5, 5)", "(2, 2)", "(2, 3)"],
      correctAnswer: "D",
      explanation: "2 + 3 = 5, so (2, 3) satisfies x + y = 5.",
    },
    {
      id: "m13",
      question: "When 2x + 3y = 9.35 is written as ax + by + c = 0, the value of c is:",
      options: ["9.35", "2", "3", "−9.35"],
      correctAnswer: "D",
      explanation: "2x + 3y − 9.35 = 0, so c = −9.35.",
    },
    {
      id: "m14",
      question: "If x = 1, y = 2 is a solution of 3x + ky = 7, then k is:",
      options: ["2", "1", "3", "4"],
      correctAnswer: "A",
      explanation: "3 × 1 + k × 2 = 7 gives 2k = 4, so k = 2.",
    },
    {
      id: "m15",
      question: "The equation x = 3 written in two variables is:",
      options: ["0 × x + 1 × y − 3 = 0", "1 × x + 0 × y − 3 = 0", "1 × x + 1 × y − 3 = 0", "1 × x + 0 × y + 3 = 0"],
      correctAnswer: "B",
      explanation: "x = 3 means x − 3 = 0, i.e. 1 × x + 0 × y − 3 = 0.",
    },
    {
      id: "m16",
      question: "In the equation 5x − 2y = 10, the coefficient of y is:",
      options: ["5", "2", "10", "−2"],
      correctAnswer: "D",
      explanation: "5x − 2y = 10 is 5x + (−2)y = 10, so the coefficient of y is −2.",
    },
    {
      id: "m17",
      question: "If y = 0 in the equation x + 2y = 6, then x is:",
      options: ["6", "3", "0", "−6"],
      correctAnswer: "A",
      explanation: "x + 2 × 0 = 6 gives x = 6.",
    },
    {
      id: "m18",
      question: "The coordinates of every point on the graph of a linear equation are:",
      options: ["Not related to the equation", "Always (0, 0)", "Always equal", "A solution of the equation"],
      correctAnswer: "D",
      explanation: "Every point on the line is a solution of the equation.",
    },
    {
      id: "m19",
      question: "In ax + by + c = 0, which condition must hold?",
      options: ["a and b are not both zero", "a and b are both zero", "c is not zero", "a = b"],
      correctAnswer: "A",
      explanation: "If a and b were both zero, there would be no x or y term at all.",
    },
    {
      id: "m20",
      question: "A notebook costs ₹x and a pen ₹y. If a notebook costs twice a pen, then:",
      options: ["y = 2x", "x + y = 2", "2x + 2y = 0", "x = 2y"],
      correctAnswer: "D",
      explanation: "Notebook cost = 2 × pen cost, so x = 2y.",
    },
  ],
  summary: [
    "A linear equation in two variables is written as ax + by + c = 0.",
    "It always has infinitely many solutions and its graph is a straight line.",
    "The coordinates of every point on the line satisfy the equation.",
  ],
  isHtmlView: true,
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #F39C12; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #F39C12; padding-left: 15px; margin-top: 15px; background: rgba(243, 156, 18, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #F39C12 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #F39C12 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(243, 156, 18, 0.05) !important; border-left: 4px solid #F39C12 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #F39C12 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #F39C12 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #F39C12 !important; font-weight: 700; }
        strong { color: #F39C12 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #F39C12; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(243, 156, 18, 0.05); color: #F39C12; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>

<div class="main-wrapper">

    <div class="content-box">
        <div class="section-title">1. Introduction</div>
        <div class="step">In earlier classes, you studied linear equations in one variable (like x + 2 = 5). In this chapter, we will learn about equations with <strong>two variables</strong> (like x + y = 10).</div>
    </div>

    <div class="content-box">
        <div class="section-title">2. Basic Concepts</div>
        <div class="step"><strong>Linear Equation:</strong> An equation that can be written as <strong>ax + by + c = 0</strong>, where a, b, and c are real numbers and at least one of a or b is not zero.</div>
        <div class="step"><strong>Solutions:</strong> A linear equation in two variables always has <strong>infinitely many solutions</strong>. Each solution is written as a pair of numbers (x, y).</div>
        <div class="step"><strong>Graph:</strong> When we plot all the solutions of a linear equation on a graph paper, we always get a <strong>Straight Line</strong>.</div>
    </div>

    <div class="content-box">
        <div class="section-title">3. Graphing Equations</div>
        <div class="step">To draw the graph of a linear equation:
            <ul>
                <li>Find at least two solutions (pairs of x and y).</li>
                <li>Plot these points on the graph paper.</li>
                <li>Join them with a straight line.</li>
            </ul>
        </div>
        <div class="formula-box">
            Equation of x-axis: <strong>y = 0</strong><br>
            Equation of y-axis: <strong>x = 0</strong>
        </div>
    </div>

</div>
`,
  htmlExercises: {
    "ex3-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #F39C12; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #F39C12; padding-left: 15px; margin-top: 15px; background: rgba(243, 156, 18, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #F39C12 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #F39C12 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(243, 156, 18, 0.05) !important; border-left: 4px solid #F39C12 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #F39C12 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #F39C12 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #F39C12 !important; font-weight: 700; }
        strong { color: #F39C12 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #F39C12; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(243, 156, 18, 0.05); color: #F39C12; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. The cost of a notebook is twice the cost of a pen. Write a linear equation in two variables to represent this statement. (Take the cost of a notebook to be ₹x and that of a pen to be ₹y.)</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let the cost of a notebook = ₹x<br/>
          Let the cost of a pen = ₹y<br/>
          <span class="method">According to the question:</span><br/>
          x = 2y<br/>
          <span class="method">Transposing 2y to LHS:</span><br/>
          x − 2y = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x − 2y = 0</span></div><br/>
        </div>

        <div class="question">Q2. Express the following linear equations in the form ax + by + c = 0 and indicate the values of a, b and c in each case:</div>
        <div class="solution">
          <span class="subpart">(i) 2x + 3y = 9.3<span style="text-decoration: overline;">5</span></span><br/>
          <strong>Solution:</strong><br/>
          2x + 3y = 9.3<span style="text-decoration: overline;">5</span><br/>
          <span class="method">Transposing 9.3<span style="text-decoration: overline;">5</span> to LHS:</span><br/>
          2x + 3y − 9.3<span style="text-decoration: overline;">5</span> = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = 2, b = 3, c = −9.3<span style="text-decoration: overline;">5</span><br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">2x + 3y − 9.3<span style="text-decoration: overline;">5</span> = 0; a = 2, b = 3, c = −9.3<span style="text-decoration: overline;">5</span></span></div><br/>
          <br/>
          <span class="subpart">(ii) x − <span class='frac'><span class='num'>y</span><span class='den'>5</span></span> − 10 = 0</span><br/>
          <strong>Solution:</strong><br/>
          x − <span class='frac'><span class='num'>y</span><span class='den'>5</span></span> − 10 = 0<br/>
          x − <span class='frac'><span class='num'>1</span><span class='den'>5</span></span>y − 10 = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = 1, b = −<span class='frac'><span class='num'>1</span><span class='den'>5</span></span>, c = −10<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x − <span class='frac'><span class='num'>1</span><span class='den'>5</span></span>y − 10 = 0; a = 1, b = −<span class='frac'><span class='num'>1</span><span class='den'>5</span></span>, c = −10</span></div><br/>
          <br/>
          <span class="subpart">(iii) −2x + 3y = 6</span><br/>
          <strong>Solution:</strong><br/>
          −2x + 3y = 6<br/>
          <span class="method">Transposing 6 to LHS:</span><br/>
          −2x + 3y − 6 = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = −2, b = 3, c = −6<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−2x + 3y − 6 = 0; a = −2, b = 3, c = −6</span></div><br/>
          <br/>
          <span class="subpart">(iv) x = 3y</span><br/>
          <strong>Solution:</strong><br/>
          x = 3y<br/>
          <span class="method">Transposing 3y to LHS:</span><br/>
          x − 3y = 0<br/>
          x − 3y + 0 = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = 1, b = −3, c = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x − 3y + 0 = 0; a = 1, b = −3, c = 0</span></div><br/>
          <br/>
          <span class="subpart">(v) 2x = −5y</span><br/>
          <strong>Solution:</strong><br/>
          2x = −5y<br/>
          <span class="method">Transposing −5y to LHS:</span><br/>
          2x + 5y = 0<br/>
          2x + 5y + 0 = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = 2, b = 5, c = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">2x + 5y + 0 = 0; a = 2, b = 5, c = 0</span></div><br/>
          <br/>
          <span class="subpart">(vi) 3x + 2 = 0</span><br/>
          <strong>Solution:</strong><br/>
          3x + 2 = 0<br/>
          3x + 0y + 2 = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = 3, b = 0, c = 2<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">3x + 0y + 2 = 0; a = 3, b = 0, c = 2</span></div><br/>
          <br/>
          <span class="subpart">(vii) y − 2 = 0</span><br/>
          <strong>Solution:</strong><br/>
          y − 2 = 0<br/>
          0x + 1y − 2 = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = 0, b = 1, c = −2<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">0x + 1y − 2 = 0; a = 0, b = 1, c = −2</span></div><br/>
          <br/>
          <span class="subpart">(viii) 5 = 2x</span><br/>
          <strong>Solution:</strong><br/>
          5 = 2x<br/>
          <span class="method">Transposing 2x to LHS:</span><br/>
          5 − 2x = 0<br/>
          −2x + 0y + 5 = 0<br/>
          <span class="method">Comparing with ax + by + c = 0:</span><br/>
          a = −2, b = 0, c = 5<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−2x + 0y + 5 = 0; a = −2, b = 0, c = 5</span></div><br/>
        </div>
      </div>
`,
    "ex3-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #F39C12; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #F39C12; padding-left: 15px; margin-top: 15px; background: rgba(243, 156, 18, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #F39C12 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #F39C12 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(243, 156, 18, 0.05) !important; border-left: 4px solid #F39C12 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #F39C12 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #F39C12 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #F39C12 !important; font-weight: 700; }
        strong { color: #F39C12 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #F39C12; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(243, 156, 18, 0.05); color: #F39C12; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">Q1. Which one of the following options is true, and why?<br/> y = 3x + 5 has (i) a unique solution, (ii) only two solutions, (iii) infinitely many solutions</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          y = 3x + 5<br/>
          <span class="method">Putting x = 0:</span><br/>
          y = 3(0) + 5<br/>
          = 0 + 5<br/>
          = 5<br/>
          <span class="method">Putting x = 1:</span><br/>
          y = 3(1) + 5<br/>
          = 3 + 5<br/>
          = 8<br/>
          <span class="method">Putting x = 2:</span><br/>
          y = 3(2) + 5<br/>
          = 6 + 5<br/>
          = 11<br/>
          For every value of x, we get a value of y.<br/>
          So, y = 3x + 5 has infinitely many solutions.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(iii) infinitely many solutions</span></div><br/>
        </div>

        <div class="question">Q2. Write four solutions for each of the following equations:</div>
        <div class="solution">
          <span class="subpart">(i) 2x + y = 7</span><br/>
          <strong>Solution:</strong><br/>
          2x + y = 7<br/>
          <span class="method">Transposing 2x to RHS:</span><br/>
          y = 7 − 2x<br/>
          <span class="method">Putting x = 0:</span><br/>
          y = 7 − 2(0)<br/>
          = 7 − 0<br/>
          = 7<br/>
          <span class="method">Putting x = 1:</span><br/>
          y = 7 − 2(1)<br/>
          = 7 − 2<br/>
          = 5<br/>
          <span class="method">Putting x = 2:</span><br/>
          y = 7 − 2(2)<br/>
          = 7 − 4<br/>
          = 3<br/>
          <span class="method">Putting x = 3:</span><br/>
          y = 7 − 2(3)<br/>
          = 7 − 6<br/>
          = 1<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(0, 7), (1, 5), (2, 3), (3, 1)</span></div><br/>
          <br/>
          <span class="subpart">(ii) πx + y = 9</span><br/>
          <strong>Solution:</strong><br/>
          πx + y = 9<br/>
          <span class="method">Transposing πx to RHS:</span><br/>
          y = 9 − πx<br/>
          <span class="method">Putting x = 0:</span><br/>
          y = 9 − π(0)<br/>
          = 9 − 0<br/>
          = 9<br/>
          <span class="method">Putting x = 1:</span><br/>
          y = 9 − π(1)<br/>
          = 9 − π<br/>
          <span class="method">Putting x = 2:</span><br/>
          y = 9 − π(2)<br/>
          = 9 − 2π<br/>
          <span class="method">Putting x = −1:</span><br/>
          y = 9 − π(−1)<br/>
          = 9 + π<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(0, 9), (1, 9 − π), (2, 9 − 2π), (−1, 9 + π)</span></div><br/>
          <br/>
          <span class="subpart">(iii) x = 4y</span><br/>
          <strong>Solution:</strong><br/>
          x = 4y<br/>
          <span class="method">Putting y = 0:</span><br/>
          x = 4(0)<br/>
          = 0<br/>
          <span class="method">Putting y = 1:</span><br/>
          x = 4(1)<br/>
          = 4<br/>
          <span class="method">Putting y = 2:</span><br/>
          x = 4(2)<br/>
          = 8<br/>
          <span class="method">Putting y = 3:</span><br/>
          x = 4(3)<br/>
          = 12<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(0, 0), (4, 1), (8, 2), (12, 3)</span></div><br/>
        </div>

        <div class="question">Q3. Check which of the following are solutions of the equation x − 2y = 4 and which are not:</div>
        <div class="solution">
          <span class="subpart">(i) (0, 2)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 0, y = 2 in x − 2y = 4:</span><br/>
          LHS = x − 2y<br/>
          = 0 − 2(2)<br/>
          = 0 − 4<br/>
          = −4<br/>
          RHS = 4<br/>
          ∴ LHS ≠ RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(0, 2) is not a solution</span></div><br/>
          <br/>
          <span class="subpart">(ii) (2, 0)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 2, y = 0 in x − 2y = 4:</span><br/>
          LHS = x − 2y<br/>
          = 2 − 2(0)<br/>
          = 2 − 0<br/>
          = 2<br/>
          RHS = 4<br/>
          ∴ LHS ≠ RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(2, 0) is not a solution</span></div><br/>
          <br/>
          <span class="subpart">(iii) (4, 0)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 4, y = 0 in x − 2y = 4:</span><br/>
          LHS = x − 2y<br/>
          = 4 − 2(0)<br/>
          = 4 − 0<br/>
          = 4<br/>
          RHS = 4<br/>
          ∴ LHS = RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(4, 0) is a solution</span></div><br/>
          <br/>
          <span class="subpart">(iv) (√2, 4√2)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = √2, y = 4√2 in x − 2y = 4:</span><br/>
          LHS = x − 2y<br/>
          = √2 − 2(4√2)<br/>
          = √2 − 8√2<br/>
          = −7√2<br/>
          RHS = 4<br/>
          ∴ LHS ≠ RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(√2, 4√2) is not a solution</span></div><br/>
          <br/>
          <span class="subpart">(v) (1, 1)</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Putting x = 1, y = 1 in x − 2y = 4:</span><br/>
          LHS = x − 2y<br/>
          = 1 − 2(1)<br/>
          = 1 − 2<br/>
          = −1<br/>
          RHS = 4<br/>
          ∴ LHS ≠ RHS<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">(1, 1) is not a solution</span></div><br/>
        </div>

        <div class="question">Q4. Find the value of k, if x = 2, y = 1 is a solution of the equation 2x + 3y = k.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          2x + 3y = k<br/>
          <span class="method">Putting x = 2, y = 1:</span><br/>
          2(2) + 3(1) = k<br/>
          4 + 3 = k<br/>
          7 = k<br/>
          k = 7<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">k = 7</span></div><br/>
        </div>
      </div>
`,
  },
};
