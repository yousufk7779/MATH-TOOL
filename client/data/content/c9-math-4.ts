import { ChapterContent } from "../types";

export const c9Math4: ChapterContent = {
  id: "c9-math-4",
  number: 4,
  title: "Coordinate Geometry",
  introduction:
    "In this chapter, we will learn how to locate the position of a point in a plane using two perpendicular lines. This system is known as the Cartesian system, named after Rene Descartes.",
  definitions: [
    {
      term: "Abscissa",
      description:
        "The x-coordinate of a point, representing its distance from the y-axis.",
    },
    {
      term: "Ordinate",
      description:
        "The y-coordinate of a point, representing its distance from the x-axis.",
    },
    {
      term: "Origin",
      description: "The intersection of the x and y axes, coordinates (0, 0).",
    },
  ],
  keyPoints: [
    "The horizontal line is the x-axis and the vertical line is the y-axis.",
    "The coordinate axes divide the plane into four quadrants.",
    "The coordinates of a point on the x-axis are of the form (x, 0).",
    "The coordinates of a point on the y-axis are of the form (0, y).",
  ],
  formulas: [],
  crux: [
    "Quadrant I: (+, +), Quadrant II: (−, +), Quadrant III: (−, −), Quadrant IV: (+, −).",
  ],
  exercises: [
    { id: "ex4-1", name: "Ex 4.1", questions: [] },
    { id: "ex4-2", name: "Ex 4.2", questions: [] },
  ],
  examples: [],
  mcqs: [
    {
      id: "m1",
      question: "The point (−3, 5) lies in which quadrant?",
      options: ["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV"],
      correctAnswer: "B",
      explanation: "x is negative and y is positive (−, +), so it is in Quadrant II.",
    },
    {
      id: "m2",
      question: "The distance of the point (4, 3) from the x-axis is:",
      options: ["4 units", "3 units", "7 units", "5 units"],
      correctAnswer: "B",
      explanation: "Distance from the x-axis is the y-coordinate, which is 3.",
    },
    {
      id: "m3",
      question: "The coordinates of the origin are:",
      options: ["(1, 1)", "(1, 0)", "(0, 1)", "(0, 0)"],
      correctAnswer: "D",
      explanation: "The origin is where the axes meet, so both coordinates are 0.",
    },
    {
      id: "m4",
      question: "Abscissa of a point is positive in:",
      options: ["Quadrants I and II", "Quadrants I and IV", "Quadrant I only", "Quadrant II only"],
      correctAnswer: "B",
      explanation: "x is positive right of the y-axis, i.e. in Quadrants I and IV.",
    },
    {
      id: "m5",
      question: "The point (0, −7) lies on:",
      options: ["x-axis", "y-axis", "Quadrant III", "Quadrant IV"],
      correctAnswer: "B",
      explanation: "Its x-coordinate is 0, so (0, −7) lies on the y-axis.",
    },
    {
      id: "m6",
      question: "Ordinate of all points on the x-axis is:",
      options: ["0", "1", "Any number", "−1"],
      correctAnswer: "A",
      explanation: "Every point on the x-axis has y-coordinate (ordinate) 0.",
    },
    {
      id: "m7",
      question: "The points (−5, 2) and (2, −5) lie in:",
      options: ["Same quadrant", "II and III quadrants respectively", "II and IV quadrants respectively", "IV and II quadrants respectively"],
      correctAnswer: "C",
      explanation: "(−5, 2) has signs (−, +): Quadrant II; (2, −5) has (+, −): Quadrant IV.",
    },
    {
      id: "m8",
      question: "The distance of the point (0, 8) from the origin is:",
      options: ["0 units", "8 units", "4 units", "64 units"],
      correctAnswer: "B",
      explanation: "(0, 8) is on the y-axis, 8 units above the origin.",
    },
    {
      id: "m9",
      question: "Which point lies to the left of the y-axis?",
      options: ["(2, 0)", "(−2, 0)", "(0, 2)", "(0, −2)"],
      correctAnswer: "B",
      explanation: "A negative x-coordinate means the point is left of the y-axis.",
    },
    {
      id: "m10",
      question: "The perpendicular distance of the point P(3, 4) from the y-axis is:",
      options: ["3", "4", "5", "7"],
      correctAnswer: "A",
      explanation: "Distance from the y-axis is the x-coordinate, which is 3.",
    },
    {
      id: "m11",
      question: "The x-axis and the y-axis are:",
      options: ["Parallel to each other", "Inclined at 45°", "Perpendicular to each other", "The same line"],
      correctAnswer: "C",
      explanation: "The Cartesian system uses two perpendicular number lines as axes.",
    },
    {
      id: "m12",
      question: "The abscissa of the point (6, −1) is:",
      options: ["6", "−1", "5", "7"],
      correctAnswer: "A",
      explanation: "The abscissa is the x-coordinate, which is 6.",
    },
    {
      id: "m13",
      question: "The ordinate of the point (−3, 8) is:",
      options: ["−3", "3", "5", "8"],
      correctAnswer: "D",
      explanation: "The ordinate is the y-coordinate, which is 8.",
    },
    {
      id: "m14",
      question: "The horizontal line in the Cartesian plane is called the:",
      options: ["y-axis", "Origin", "x-axis", "Quadrant"],
      correctAnswer: "C",
      explanation: "The horizontal number line is the x-axis; the vertical one is the y-axis.",
    },
    {
      id: "m15",
      question: "The two coordinate axes divide the plane into how many parts?",
      options: ["4", "2", "3", "6"],
      correctAnswer: "A",
      explanation: "The two axes divide the plane into four quadrants.",
    },
    {
      id: "m16",
      question: "In Quadrant IV, the signs of (x, y) are:",
      options: ["(+, +)", "(−, +)", "(−, −)", "(+, −)"],
      correctAnswer: "D",
      explanation: "In Quadrant IV, x is positive and y is negative: (+, −).",
    },
    {
      id: "m17",
      question: "The point (5, 0) lies on the:",
      options: ["y-axis", "Quadrant I", "x-axis", "Quadrant IV"],
      correctAnswer: "C",
      explanation: "Its y-coordinate is 0, so (5, 0) lies on the x-axis.",
    },
    {
      id: "m18",
      question: "The Cartesian system is named after:",
      options: ["René Descartes", "Euclid", "Pythagoras", "Aryabhata"],
      correctAnswer: "A",
      explanation: "The system is named after the French mathematician René Descartes.",
    },
    {
      id: "m19",
      question: "The point with abscissa 2 and ordinate −5 is:",
      options: ["(−5, 2)", "(−2, 5)", "(2, −5)", "(5, −2)"],
      correctAnswer: "C",
      explanation: "Abscissa is x and ordinate is y, so the point is (2, −5).",
    },
    {
      id: "m20",
      question: "Which point lies in Quadrant I?",
      options: ["(−1, 2)", "(1, −2)", "(−1, −2)", "(1, 2)"],
      correctAnswer: "D",
      explanation: "In Quadrant I both coordinates are positive, as in (1, 2).",
    },
  ],
  summary: [
    "The Cartesian plane is formed by two perpendicular lines.",
    "Every point is represented by (x, y).",
    "Signs in quadrants: I(+,+), II(−,+), III(−,−), IV(+,−).",
  ],
  isHtmlView: true,
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #00C9A7; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #00C9A7; padding-left: 15px; margin-top: 15px; background: rgba(0, 201, 167, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #00C9A7 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #00C9A7 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(0, 201, 167, 0.05) !important; border-left: 4px solid #00C9A7 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #00C9A7 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #00C9A7 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #00C9A7 !important; font-weight: 700; }
        strong { color: #00C9A7 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #00C9A7; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(0, 201, 167, 0.05); color: #00C9A7; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="main-wrapper">
      <div class="content-box">
        <div class="section-title">1. Introduction</div>
        <p class="step">You have already studied how to locate a point on a number line. In this chapter, you will learn how to describe the position of a point in a plane using the <strong>Cartesian System</strong>. This concept was developed by the French mathematician <strong>Ren&eacute; Descartes</strong>.</p>
      </div>
      <div class="content-box">
        <div class="section-title">2. The Cartesian System</div>
        <p class="step">We use two perpendicular number lines to identify points. The horizontal line is the <strong>x-axis</strong> (X'OX) and the vertical line is the <strong>y-axis</strong> (Y'OY). The point of intersection is called the <strong>Origin (O)</strong>. Its coordinates are (0, 0).</p>
        <p class="step">The distance of a point from the y-axis is called its <strong>x-coordinate</strong> or <strong>abscissa</strong>. The distance from the x-axis is called its <strong>y-coordinate</strong> or <strong>ordinate</strong>. For example, for the point P(3, 4), the abscissa is 3 and the ordinate is 4. Points to the left of the y-axis have a negative x-coordinate, and points below the x-axis have a negative y-coordinate.</p>
      </div>
      <div class="content-box">
        <div class="section-title">3. Quadrants</div>
        <p class="step">The axes divide the plane into four parts called <strong>Quadrants</strong>:</p>
        <ul class="step" style="padding-left: 20px;">
          <li><strong>Quadrant I:</strong> Both x and y are positive (+, +). Example: (2, 3)</li>
          <li><strong>Quadrant II:</strong> x is negative, y is positive (−, +). Example: (−2, 3)</li>
          <li><strong>Quadrant III:</strong> Both x and y are negative (−, −). Example: (−2, −3)</li>
          <li><strong>Quadrant IV:</strong> x is positive, y is negative (+, −). Example: (2, −3)</li>
        </ul>
      </div>
    </div>
`,
  htmlExercises: {
    "ex4-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #00C9A7; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #00C9A7; padding-left: 15px; margin-top: 15px; background: rgba(0, 201, 167, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #00C9A7 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #00C9A7 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(0, 201, 167, 0.05) !important; border-left: 4px solid #00C9A7 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #00C9A7 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #00C9A7 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #00C9A7 !important; font-weight: 700; }
        strong { color: #00C9A7 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #00C9A7; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(0, 201, 167, 0.05); color: #00C9A7; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">1. How will you describe the position of a table lamp on your study table to another person?</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Take two perpendicular edges of the table as the two axes.<br/>
          Distance of the lamp from the first edge = x cm<br/>
          Distance of the lamp from the second edge = y cm<br/>
          Position of the lamp = (x, y)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Position of the lamp = (x, y)</span></div><br/>
        </div>
        
        <div class="question">2. (Street Plan) : A city has two main roads which cross each other at the centre of the city. These two roads are along the North-South direction and East-West direction. All the other streets of the city run parallel to these roads and are 200 m apart. There are about 5 streets in each direction. Using 1 cm = 200 m, draw a model of the city on your notebook. Represent the roads/streets by single lines. There are many cross-streets in your model. A particular cross-street is made by two streets, one running in the North-South direction and another in the East-West direction. Each cross street is referred to in the following manner : If the 2nd street running in the North-South direction and 5th in the East-West direction meet at some crossing, then we will call this cross-street (2, 5). Using this convention, find:</div>
        <div class="solution">
          <span class="subpart">(i) how many cross-streets can be referred to as (4, 3).</span><br/>
          <strong>Solution:</strong><br/>
          (4, 3) = 4th North–South street and 3rd East–West street<br/>
          These two streets meet at only one point.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Only one cross-street can be referred to as (4, 3)</span></div><br/>
          <br/>
          <span class="subpart">(ii) how many cross-streets can be referred to as (3, 4).</span><br/>
          <strong>Solution:</strong><br/>
          (3, 4) = 3rd North–South street and 4th East–West street<br/>
          These two streets meet at only one point.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Only one cross-street can be referred to as (3, 4)</span></div><br/>
        </div>
      </div>
`,
    "ex4-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #00C9A7; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #00C9A7; padding-left: 15px; margin-top: 15px; background: rgba(0, 201, 167, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #00C9A7 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #00C9A7 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(0, 201, 167, 0.05) !important; border-left: 4px solid #00C9A7 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #00C9A7 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #00C9A7 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #00C9A7 !important; font-weight: 700; }
        strong { color: #00C9A7 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #00C9A7; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(0, 201, 167, 0.05); color: #00C9A7; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">1. Write the answer of each of the following questions:</div>
        <div class="solution">
          <span class="subpart">(i) What is the name of horizontal and the vertical lines drawn to determine the position of any point in the Cartesian plane?</span><br/>
          <strong>Solution:</strong><br/>
          Horizontal line: x-axis<br/>
          Vertical line: y-axis<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x-axis and y-axis respectively</span></div><br/>
          <br/>
          <span class="subpart">(ii) What is the name of each part of the plane formed by these two lines?</span><br/>
          <strong>Solution:</strong><br/>
          The x-axis and the y-axis divide the plane into four parts.<br/>
          Each part is called a quadrant.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Quadrant</span></div><br/>
          <br/>
          <span class="subpart">(iii) Write the name of the point where these two lines intersect.</span><br/>
          <strong>Solution:</strong><br/>
          The x-axis and the y-axis meet at the point (0, 0).<br/>
          This point is called the origin.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Origin</span></div><br/>
        </div>

        <div class="question">2. See Fig. 4.14, and write the following:</div>
        <img src="data:image/webp;base64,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
" class="ex-img" alt="NCERT Figure 4.14">
        <div class="solution">
          <span class="subpart">(i) The coordinates of B.</span><br/>
          <strong>Solution:</strong><br/>
          B is 5 units to the left of the y-axis.<br/>
          x = −5<br/>
          B is 2 units above the x-axis.<br/>
          y = 2<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">B(−5, 2)</span></div><br/>
          <br/>
          <span class="subpart">(ii) The coordinates of C.</span><br/>
          <strong>Solution:</strong><br/>
          C is 5 units to the right of the y-axis.<br/>
          x = 5<br/>
          C is 5 units below the x-axis.<br/>
          y = −5<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">C(5, −5)</span></div><br/>
          <br/>
          <span class="subpart">(iii) The point identified by the coordinates (−3, −5).</span><br/>
          <strong>Solution:</strong><br/>
          x = −3 means 3 units to the left of the y-axis.<br/>
          y = −5 means 5 units below the x-axis.<br/>
          The point at this position is E.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">E</span></div><br/>
          <br/>
          <span class="subpart">(iv) The point identified by the coordinates (2, −4).</span><br/>
          <strong>Solution:</strong><br/>
          x = 2 means 2 units to the right of the y-axis.<br/>
          y = −4 means 4 units below the x-axis.<br/>
          The point at this position is G.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">G</span></div><br/>
          <br/>
          <span class="subpart">(v) The abscissa of the point D.</span><br/>
          <strong>Solution:</strong><br/>
          Abscissa = x-coordinate<br/>
          D is 6 units to the right of the y-axis.<br/>
          x = 6<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">6</span></div><br/>
          <br/>
          <span class="subpart">(vi) The ordinate of the point H.</span><br/>
          <strong>Solution:</strong><br/>
          Ordinate = y-coordinate<br/>
          H is 3 units below the x-axis.<br/>
          y = −3<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">−3</span></div><br/>
          <br/>
          <span class="subpart">(vii) The coordinates of the point L.</span><br/>
          <strong>Solution:</strong><br/>
          L lies on the y-axis.<br/>
          x = 0<br/>
          L is 5 units above the x-axis.<br/>
          y = 5<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">L(0, 5)</span></div><br/>
          <br/>
          <span class="subpart">(viii) The coordinates of the point M.</span><br/>
          <strong>Solution:</strong><br/>
          M is 3 units to the left of the y-axis.<br/>
          x = −3<br/>
          M lies on the x-axis.<br/>
          y = 0<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">M(−3, 0)</span></div><br/>
        </div>
      </div>
`,
  },
};
