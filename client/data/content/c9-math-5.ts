import { ChapterContent } from "../types";

export const c9Math5: ChapterContent = {
  id: "c9-math-5",
  number: 5,
  title: "Lines and Angles",
  introduction:
    "In this chapter, we will study the properties of the angles formed when two lines intersect each other, and also the properties of the angles formed when a line intersects two or more parallel lines at distinct points.",
  definitions: [
    {
      term: "Line Segment",
      description: "A part of a line with two end points.",
    },
    { term: "Ray", description: "A part of a line with one end point." },
    {
      term: "Collinear points",
      description: "Three or more points lying on the same line.",
    },
    {
      term: "Angle",
      description: "Formed when two rays originate from the same end point.",
    },
  ],
  keyPoints: [
    "An acute angle measures between 0° and 90°.",
    "A right angle is exactly 90°.",
    "An obtuse angle is greater than 90° but less than 180°.",
    "A straight angle is exactly 180°.",
    "A reflex angle is greater than 180° but less than 360°.",
  ],
  formulas: [],
  crux: [
    "If a ray stands on a line, then the sum of two adjacent angles so formed is 180° (Linear Pair Axiom).",
    "If two lines intersect each other, then the vertically opposite angles are equal.",
  ],
  exercises: [
    { id: "ex5-1", name: "Ex 5.1", questions: [] },
    { id: "ex5-2", name: "Ex 5.2", questions: [] },
  ],
  examples: [],
  mcqs: [
    {
      id: "m1",
      question: "The measure of an angle which is four times its supplement is:",
      options: ["36°", "144°", "120°", "100°"],
      correctAnswer: "B",
      explanation: "x = 4(180° − x) gives 5x = 720°, so x = 144°.",
    },
    {
      id: "m2",
      question: "If two interior angles on the same side of a transversal intersecting two parallel lines are in the ratio 2:3, then the greater of the two angles is:",
      options: ["72°", "108°", "54°", "120°"],
      correctAnswer: "B",
      explanation: "The two angles add to 180°: 2/5 × 180° = 72° and 3/5 × 180° = 108°.",
    },
    {
      id: "m3",
      question: "An angle is 20° less than its complement. The angle is:",
      options: ["35°", "55°", "45°", "25°"],
      correctAnswer: "A",
      explanation: "x + (x + 20°) = 90° gives 2x = 70°, so x = 35°.",
    },
    {
      id: "m4",
      question: "If one angle of a linear pair is acute, then the other angle is:",
      options: ["Acute", "Obtuse", "Right", "Reflex"],
      correctAnswer: "B",
      explanation: "The pair adds to 180°, so if one is below 90°, the other is above 90°.",
    },
    {
      id: "m5",
      question: "The sum of all angles around a point is:",
      options: ["90°", "180°", "270°", "360°"],
      correctAnswer: "D",
      explanation: "One full turn around a point measures 360°.",
    },
    {
      id: "m6",
      question: "The complement of 52° is:",
      options: ["38°", "48°", "128°", "148°"],
      correctAnswer: "A",
      explanation: "Complement = 90° − 52° = 38°.",
    },
    {
      id: "m7",
      question: "If two parallel lines are intersected by a transversal, then the bisectors of any two corresponding angles are:",
      options: ["Perpendicular", "Parallel", "Intersecting", "None of these"],
      correctAnswer: "B",
      explanation: "Corresponding angles are equal, so their bisectors are parallel.",
    },
    {
      id: "m8",
      question: "Angles of a triangle are in the ratio 2:4:3. The smallest angle of the triangle is:",
      options: ["60°", "40°", "80°", "20°"],
      correctAnswer: "B",
      explanation: "2 + 4 + 3 = 9 parts = 180°, so one part is 20° and the smallest is 40°.",
    },
    {
      id: "m9",
      question: "An exterior angle of a triangle is 105° and its two interior opposite angles are equal. Each of these equal angles is:",
      options: ["37.5°", "52.5°", "72.5°", "75°"],
      correctAnswer: "B",
      explanation: "Exterior angle = sum of the two equal angles, so each = 105° ÷ 2 = 52.5°.",
    },
    {
      id: "m10",
      question: "If two lines intersect, the vertically opposite angles are always:",
      options: ["Supplementary", "Complementary", "Equal", "Unequal"],
      correctAnswer: "C",
      explanation: "When two lines intersect, vertically opposite angles are equal.",
    },
    {
      id: "m11",
      question: "The supplement of 70° is:",
      options: ["20°", "70°", "110°", "290°"],
      correctAnswer: "C",
      explanation: "Supplementary angles add to 180°, so 180° − 70° = 110°.",
    },
    {
      id: "m12",
      question: "An angle of 120° is called:",
      options: ["An obtuse angle", "An acute angle", "A right angle", "A reflex angle"],
      correctAnswer: "A",
      explanation: "120° is more than 90° but less than 180°, so it is obtuse.",
    },
    {
      id: "m13",
      question: "An angle of 250° is called:",
      options: ["A straight angle", "An obtuse angle", "An acute angle", "A reflex angle"],
      correctAnswer: "D",
      explanation: "250° is between 180° and 360°, so it is a reflex angle.",
    },
    {
      id: "m14",
      question: "Two angles whose sum is 90° are called:",
      options: ["Supplementary angles", "Adjacent angles", "Complementary angles", "Vertically opposite angles"],
      correctAnswer: "C",
      explanation: "Complementary angles add up to 90°.",
    },
    {
      id: "m15",
      question: "Three or more points lying on the same line are called:",
      options: ["Collinear points", "Non-collinear points", "End points", "Parallel points"],
      correctAnswer: "A",
      explanation: "Points that lie on one line are called collinear points.",
    },
    {
      id: "m16",
      question: "If a ray stands on a line, the two adjacent angles formed add up to:",
      options: ["90°", "360°", "270°", "180°"],
      correctAnswer: "D",
      explanation: "By the Linear Pair Axiom, the two adjacent angles add up to 180°.",
    },
    {
      id: "m17",
      question: "If ∠COE = 110°, then reflex ∠COE is:",
      options: ["70°", "290°", "250°", "180°"],
      correctAnswer: "C",
      explanation: "Reflex ∠COE = 360° − 110° = 250°.",
    },
    {
      id: "m18",
      question: "Two parallel lines are cut by a transversal. If one corresponding angle is 65°, the other is:",
      options: ["65°", "115°", "25°", "130°"],
      correctAnswer: "A",
      explanation: "Corresponding angles made with parallel lines are equal, so it is 65°.",
    },
    {
      id: "m19",
      question: "A line segment has how many end points?",
      options: ["0", "1", "2", "3"],
      correctAnswer: "C",
      explanation: "A line segment is a part of a line with two end points.",
    },
    {
      id: "m20",
      question: "Two lines that are both parallel to the same line are:",
      options: ["Perpendicular to each other", "Intersecting each other", "At 45° to each other", "Parallel to each other"],
      correctAnswer: "D",
      explanation: "Lines parallel to the same line are parallel to each other.",
    },
  ],
  summary: [
    "Adjacent angles with a common arm and non-common arms forming a line are called linear pairs.",
    "Parallel lines never intersect and the distance between them remains constant.",
    "The sum of angles of a triangle is 180°.",
  ],
  isHtmlView: true,
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #E6FF6E; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #E6FF6E; padding-left: 15px; margin-top: 15px; background: rgba(230, 255, 110, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #E6FF6E !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #E6FF6E !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(230, 255, 110, 0.05) !important; border-left: 4px solid #E6FF6E !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #E6FF6E !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #E6FF6E !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #E6FF6E !important; font-weight: 700; }
        strong { color: #E6FF6E !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #66BB6A; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(230, 255, 110, 0.05); color: #E6FF6E; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="main-wrapper">
      <div class="content-box">
        <div class="section-title">1. Basic Terms</div>
        <p class="step"><strong>Line Segment:</strong> A part of a line with two end points. It is denoted by AB.</p>
        <p class="step"><strong>Ray:</strong> A part of a line with one end point. It is denoted by AB with an arrow.</p>
        <p class="step"><strong>Collinear points:</strong> If three or more points lie on the same line, they are called collinear points; otherwise they are called non-collinear points.</p>
      </div>
      <div class="content-box">
        <div class="section-title">2. Types of Angles</div>
        <ul class="step">
          <li><strong>Acute angle:</strong> 0° < &theta; < 90°</li>
          <li><strong>Right angle:</strong> &theta; = 90°</li>
          <li><strong>Obtuse angle:</strong> 90° < &theta; < 180°</li>
          <li><strong>Straight angle:</strong> &theta; = 180°</li>
          <li><strong>Reflex angle:</strong> 180° < &theta; < 360°</li>
        </ul>
      </div>
      <div class="content-box">
        <div class="section-title">3. Intersecting and Non-intersecting Lines</div>
        <p class="step">Lines which cross each other at a point are <strong>intersecting lines</strong>. Lines which never meet, even if extended indefinitely, are <strong>parallel lines</strong>. When two lines intersect, vertically opposite angles are equal and the two angles of a linear pair add up to 180°. When a transversal cuts two parallel lines, corresponding angles are equal, alternate interior angles are equal, and interior angles on the same side add up to 180°.</p>
      </div>
    </div>
`,
  htmlExercises: {
    "ex5-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #E6FF6E; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #E6FF6E; padding-left: 15px; margin-top: 15px; background: rgba(230, 255, 110, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #E6FF6E !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #E6FF6E !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(230, 255, 110, 0.05) !important; border-left: 4px solid #E6FF6E !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #E6FF6E !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #E6FF6E !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #E6FF6E !important; font-weight: 700; }
        strong { color: #E6FF6E !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #66BB6A; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(230, 255, 110, 0.05); color: #E6FF6E; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">1. In Fig. 5.23, lines AB and CD intersect at O. If &ang;AOC + &ang;BOE = 70&deg; and &ang;BOD = 40&deg;, find &ang;BOE and reflex &ang;COE.</div>
        <svg class="ex-img" viewBox="0 0 200 120"><line x1="20" x2="180" y1="60" y2="60" stroke="#fff" stroke-width="2"/><line x1="50" x2="150" y1="20" y2="100" stroke="#fff" stroke-width="2"/><line x1="100" x2="160" y1="60" y2="20" stroke="#fff" stroke-width="2"/><text x="15" y="65" fill="#fff" font-size="12">A</text><text x="185" y="65" fill="#fff" font-size="12">B</text><text x="40" y="20" fill="#fff" font-size="12">C</text><text x="150" y="115" fill="#fff" font-size="12">D</text><text x="165" y="20" fill="#fff" font-size="12">E</text><text x="95" y="75" fill="#fff" font-size="12">O</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ∠AOC + ∠BOE = 70° and ∠BOD = 40°<br/>
          ∠AOC = ∠BOD &nbsp;(Vertically opposite angles)<br/>
          ∠AOC = 40°<br/>
          <span class="method">Putting ∠AOC = 40° in ∠AOC + ∠BOE = 70°:</span><br/>
          40° + ∠BOE = 70°<br/>
          ∠BOE = 70° − 40°<br/>
          ∠BOE = 30°<br/>
          <span class="method">On line AB:</span><br/>
          ∠AOC + ∠COE + ∠BOE = 180° &nbsp;(Angles on a straight line)<br/>
          40° + ∠COE + 30° = 180°<br/>
          70° + ∠COE = 180°<br/>
          ∠COE = 180° − 70°<br/>
          ∠COE = 110°<br/>
          Reflex ∠COE = 360° − ∠COE<br/>
          Reflex ∠COE = 360° − 110°<br/>
          Reflex ∠COE = 250°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠BOE = 30° and reflex ∠COE = 250°</span></div><br/>
        </div>

        <div class="question">2. In Fig. 5.24, lines XY and MN intersect at O. If &ang;POY = 90&deg; and a : b = 2 : 3, find c.</div>
        <svg class="ex-img" viewBox="0 0 200 150"><line x1="20" x2="180" y1="95" y2="95" stroke="#fff" stroke-width="2"/><line x1="55.92" x2="132.33" y1="34.32" y2="139.5" stroke="#fff" stroke-width="2"/><line x1="100" x2="100" y1="95" y2="20" stroke="#fff" stroke-width="2"/><rect width="10" height="10" x="100" y="85" fill="none" stroke="#fff"/><text x="8" y="99" fill="#fff" font-size="12">X</text><text x="184" y="99" fill="#fff" font-size="12">Y</text><text x="43.92" y="34.32" fill="#fff" font-size="12">M</text><text x="136.33" y="149.5" fill="#fff" font-size="12">N</text><text x="96" y="16" fill="#fff" font-size="12">P</text><text x="114" y="111" fill="#fff" font-size="12">O</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M100 73a22 22 0 0 0-12.93 4.2"/><text x="86.11" y="68.57" fill="#E040FB" font-size="12">a</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M90.6 82.06A16 16 0 0 0 84 95"/><text x="72.83" y="87.2" fill="#E040FB" font-size="12">b</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M88 95a12 12 0 0 0 19.05 9.71"/><text x="85.1" y="120.38" fill="#E040FB" font-size="12">c</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ∠POY = 90° and a : b = 2 : 3<br/>
          <span class="method">On line XY:</span><br/>
          ∠POX + ∠POY = 180° &nbsp;(Linear pair)<br/>
          ∠POX + 90° = 180°<br/>
          ∠POX = 180° − 90°<br/>
          ∠POX = 90°<br/>
          a + b = ∠POX<br/>
          a + b = 90°<br/>
          <span class="method">Let a = 2k and b = 3k:</span><br/>
          2k + 3k = 90°<br/>
          5k = 90°<br/>
          k = <span class='frac'><span class='num'>90°</span><span class='den'>5</span></span><br/>
          k = 18°<br/>
          b = 3k<br/>
          b = 3 × 18°<br/>
          b = 54°<br/>
          <span class="method">On line MN:</span><br/>
          b + c = 180° &nbsp;(Linear pair)<br/>
          54° + c = 180°<br/>
          c = 180° − 54°<br/>
          c = 126°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">c = 126°</span></div><br/>
        </div>

        <div class="question">3. In Fig. 5.25, &ang;PQR = &ang;PRQ, then prove that &ang;PQS = &ang;PRT.</div>
        <svg class="ex-img" viewBox="0 0 200 120"><line x1="20" x2="180" y1="100" y2="100" stroke="#fff" stroke-width="2"/><line x1="100" x2="60" y1="30" y2="100" stroke="#fff" stroke-width="2"/><line x1="100" x2="140" y1="30" y2="100" stroke="#fff" stroke-width="2"/><text x="95" y="25" fill="#fff" font-size="12">P</text><text x="55" y="115" fill="#fff" font-size="12">Q</text><text x="140" y="115" fill="#fff" font-size="12">R</text><text x="15" y="115" fill="#fff" font-size="12">S</text><text x="180" y="115" fill="#fff" font-size="12">T</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ∠PQR = ∠PRQ<br/>
          To prove: ∠PQS = ∠PRT<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">On line ST:</span><br/>
          ∠PQS + ∠PQR = 180° &nbsp;(Linear pair)<br/>
          ∠PQS = 180° − ∠PQR ...(1)<br/>
          ∠PRT + ∠PRQ = 180° &nbsp;(Linear pair)<br/>
          ∠PRT = 180° − ∠PRQ<br/>
          <span class="method">Putting ∠PRQ = ∠PQR (Given):</span><br/>
          ∠PRT = 180° − ∠PQR ...(2)<br/>
          <span class="method">From (1) and (2):</span><br/>
          ∴ ∠PQS = ∠PRT<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠PQS = ∠PRT (Hence proved)</span></div><br/>
        </div>

        <div class="question">4. In Fig. 5.26, if x + y = w + z, then prove that AOB is a line.</div>
        <svg class="ex-img" viewBox="0 0 200 150"><line x1="100" x2="20" y1="75" y2="75" stroke="#fff" stroke-width="2"/><line x1="100" x2="180" y1="75" y2="75" stroke="#fff" stroke-width="2"/><line x1="100" x2="79.48" y1="75" y2="18.62" stroke="#fff" stroke-width="2"/><line x1="100" x2="79.48" y1="75" y2="131.38" stroke="#fff" stroke-width="2"/><text x="8" y="79" fill="#fff" font-size="12">A</text><text x="184" y="79" fill="#fff" font-size="12">B</text><text x="75.48" y="14.62" fill="#fff" font-size="12">C</text><text x="75.48" y="145.38" fill="#fff" font-size="12">D</text><text x="104" y="89" fill="#fff" font-size="12">O</text><text x="76.34" y="65.23" fill="#E040FB" font-size="12">x</text><text x="109.77" y="59.34" fill="#E040FB" font-size="12">y</text><text x="109.77" y="98.66" fill="#E040FB" font-size="12">z</text><text x="76.34" y="92.77" fill="#E040FB" font-size="12">w</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: x + y = w + z<br/>
          To prove: AOB is a line<br/>
          <span class="method">Proof:</span><br/>
          x + y + z + w = 360° &nbsp;(Angles around a point)<br/>
          (x + y) + (w + z) = 360°<br/>
          <span class="method">Putting w + z = x + y:</span><br/>
          (x + y) + (x + y) = 360°<br/>
          2(x + y) = 360°<br/>
          x + y = <span class='frac'><span class='num'>360°</span><span class='den'>2</span></span><br/>
          x + y = 180°<br/>
          <span class="method">Putting x = ∠AOC and y = ∠BOC:</span><br/>
          ∠AOC + ∠BOC = 180°<br/>
          ∴ AOB is a line &nbsp;(Adjacent angles ∠AOC and ∠BOC add up to 180°)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AOB is a line (Hence proved)</span></div><br/>
        </div>

        <div class="question">5. In Fig. 5.27, POQ is a line. Ray OR is perpendicular to line PQ. OS is another ray lying between rays OP and OR. Prove that &ang;ROS = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(&ang;QOS − &ang;POS).</div>
        <svg class="ex-img" viewBox="0 0 200 120"><line x1="20" x2="180" y1="100" y2="100" stroke="#fff" stroke-width="2"/><line x1="100" x2="100" y1="100" y2="20" stroke="#fff" stroke-width="2"/><line x1="100" x2="50" y1="100" y2="30" stroke="#fff" stroke-width="2"/><text x="15" y="115" fill="#fff" font-size="12">P</text><text x="185" y="115" fill="#fff" font-size="12">Q</text><text x="95" y="15" fill="#fff" font-size="12">R</text><text x="45" y="25" fill="#fff" font-size="12">S</text><text x="95" y="115" fill="#fff" font-size="12">O</text><rect width="10" height="10" x="100" y="90" fill="none" stroke="#fff"/></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: POQ is a line, OR ⊥ PQ and OS lies between OP and OR<br/>
          To prove: ∠ROS = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(∠QOS − ∠POS)<br/>
          <span class="method">Proof:</span><br/>
          ∠POR = 90° &nbsp;(OR ⊥ PQ)<br/>
          ∠QOR = 90° &nbsp;(OR ⊥ PQ)<br/>
          ∠QOS = ∠QOR + ∠ROS<br/>
          ∠QOS = 90° + ∠ROS ...(1)<br/>
          ∠POS = ∠POR − ∠ROS<br/>
          ∠POS = 90° − ∠ROS ...(2)<br/>
          <span class="method">Subtracting (2) from (1):</span><br/>
          ∠QOS − ∠POS = (90° + ∠ROS) − (90° − ∠ROS)<br/>
          ∠QOS − ∠POS = 90° + ∠ROS − 90° + ∠ROS<br/>
          ∠QOS − ∠POS = 2∠ROS<br/>
          <span class="method">Dividing both sides by 2:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(∠QOS − ∠POS) = ∠ROS<br/>
          ∴ ∠ROS = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(∠QOS − ∠POS)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠ROS = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>(∠QOS − ∠POS) (Hence proved)</span></div><br/>
        </div>

        <div class="question">6. It is given that &ang;XYZ = 64&deg; and XY is produced to point P. Draw a figure from the given information. If ray YQ bisects &ang;ZYP, find &ang;XYQ and reflex &ang;QYP.</div>
        <svg class="ex-img" viewBox="0 0 200 120"><line x1="20" x2="180" y1="100" y2="100" stroke="#fff" stroke-width="2"/><line x1="100" x2="132.88" y1="100" y2="32.59" stroke="#fff" stroke-width="2"/><line x1="100" x2="60.26" y1="100" y2="36.4" stroke="#fff" stroke-width="2"/><text x="8" y="104" fill="#fff" font-size="12">P</text><text x="184" y="104" fill="#fff" font-size="12">X</text><text x="96" y="116" fill="#fff" font-size="12">Y</text><text x="134.88" y="30.59" fill="#fff" font-size="12">Z</text><text x="50.26" y="34.4" fill="#fff" font-size="12">Q</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M118 100a18 18 0 0 0-10.11-16.18"/><text x="121.44" y="88.1" fill="#E040FB" font-size="12">64°</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M105.26 89.21a12 12 0 0 0-11.62.61"/><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M93.64 89.82A12 12 0 0 0 88 100"/></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ∠XYZ = 64°, XY is produced to P and YQ bisects ∠ZYP<br/>
          The figure is drawn above.<br/>
          <span class="method">On line XP:</span><br/>
          ∠XYZ + ∠ZYP = 180° &nbsp;(Linear pair)<br/>
          64° + ∠ZYP = 180°<br/>
          ∠ZYP = 180° − 64°<br/>
          ∠ZYP = 116°<br/>
          ∠QYP = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>∠ZYP &nbsp;(YQ bisects ∠ZYP)<br/>
          ∠QYP = <span class='frac'><span class='num'>116°</span><span class='den'>2</span></span><br/>
          ∠QYP = 58°<br/>
          ∠ZYQ = 58° &nbsp;(YQ bisects ∠ZYP)<br/>
          ∠XYQ = ∠XYZ + ∠ZYQ<br/>
          ∠XYQ = 64° + 58°<br/>
          ∠XYQ = 122°<br/>
          Reflex ∠QYP = 360° − ∠QYP<br/>
          Reflex ∠QYP = 360° − 58°<br/>
          Reflex ∠QYP = 302°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠XYQ = 122° and reflex ∠QYP = 302°</span></div><br/>
        </div>
      </div>
`,
    "ex5-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #E6FF6E; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #E6FF6E; padding-left: 15px; margin-top: 15px; background: rgba(230, 255, 110, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #E6FF6E !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #E6FF6E !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(230, 255, 110, 0.05) !important; border-left: 4px solid #E6FF6E !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #E6FF6E !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #E6FF6E !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #E6FF6E !important; font-weight: 700; }
        strong { color: #E6FF6E !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #66BB6A; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(230, 255, 110, 0.05); color: #E6FF6E; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="container">
        <div class="question">1. In Fig. 5.31, if AB ∥ CD, CD ∥ EF and y : z = 3 : 7, find x.</div>
        <svg class="ex-img" viewBox="0 0 200 140"><line x1="20" x2="180" y1="30" y2="30" stroke="#fff" stroke-width="2"/><line x1="20" x2="180" y1="70" y2="70" stroke="#fff" stroke-width="2"/><line x1="20" x2="180" y1="110" y2="110" stroke="#fff" stroke-width="2"/><line x1="55.47" x2="142.65" y1="10" y2="130" stroke="#fff" stroke-width="2"/><text x="8" y="34" fill="#fff" font-size="12">A</text><text x="184" y="34" fill="#fff" font-size="12">B</text><text x="8" y="74" fill="#fff" font-size="12">C</text><text x="184" y="74" fill="#fff" font-size="12">D</text><text x="8" y="114" fill="#fff" font-size="12">E</text><text x="184" y="114" fill="#fff" font-size="12">F</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M58 30a12 12 0 0 0 19.05 9.71"/><text x="56.01" y="53.6" fill="#E040FB" font-size="12">x</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M107.29 81.33A14 14 0 0 0 113.06 70"/><text x="116.44" y="84.9" fill="#E040FB" font-size="12">y</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M140.12 110a12 12 0 0 0-19.05-9.71"/><text x="134.11" y="94.4" fill="#E040FB" font-size="12">z</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AB ∥ CD, CD ∥ EF and y : z = 3 : 7<br/>
          AB ∥ EF &nbsp;(Lines parallel to the same line)<br/>
          y + z = 180° &nbsp;(Co-interior angles, CD ∥ EF)<br/>
          <span class="method">Let y = 3k and z = 7k:</span><br/>
          3k + 7k = 180°<br/>
          10k = 180°<br/>
          k = <span class='frac'><span class='num'>180°</span><span class='den'>10</span></span><br/>
          k = 18°<br/>
          z = 7k<br/>
          z = 7 × 18°<br/>
          z = 126°<br/>
          x = z &nbsp;(Alternate interior angles, AB ∥ EF)<br/>
          x = 126°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x = 126°</span></div><br/>
        </div>

        <div class="question">2. In Fig. 5.32, if AB ∥ CD, EF ⊥ CD and ∠GED = 126°, find ∠AGE, ∠GEF and ∠FGE.</div>
        <svg class="ex-img" viewBox="0 0 200 140"><line x1="20" x2="180" y1="30" y2="30" stroke="#fff" stroke-width="2"/><line x1="20" x2="180" y1="110" y2="110" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="110" y2="30" stroke="#fff" stroke-width="2"/><line x1="61.88" x2="120" y1="30" y2="110" stroke="#fff" stroke-width="2"/><rect width="10" height="10" x="120" y="100" fill="none" stroke="#fff"/><text x="8" y="34" fill="#fff" font-size="12">A</text><text x="57.88" y="24" fill="#fff" font-size="12">G</text><text x="116" y="24" fill="#fff" font-size="12">F</text><text x="184" y="34" fill="#fff" font-size="12">B</text><text x="8" y="114" fill="#fff" font-size="12">C</text><text x="116" y="126" fill="#fff" font-size="12">E</text><text x="184" y="114" fill="#fff" font-size="12">D</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M142 110a22 22 0 0 0-34.93-17.8"/><text x="99.52" y="73.2" fill="#E040FB" font-size="12">126°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AB ∥ CD, EF ⊥ CD and ∠GED = 126°<br/>
          ∠AGE = ∠GED &nbsp;(Alternate interior angles, AB ∥ CD)<br/>
          ∠AGE = 126°<br/>
          ∠FED = 90° &nbsp;(EF ⊥ CD)<br/>
          ∠GEF = ∠GED − ∠FED<br/>
          ∠GEF = 126° − 90°<br/>
          ∠GEF = 36°<br/>
          <span class="method">On line AB:</span><br/>
          ∠AGE + ∠FGE = 180° &nbsp;(Linear pair)<br/>
          126° + ∠FGE = 180°<br/>
          ∠FGE = 180° − 126°<br/>
          ∠FGE = 54°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠AGE = 126°, ∠GEF = 36° and ∠FGE = 54°</span></div><br/>
        </div>

        <div class="question">3. In Fig. 5.33, if PQ ∥ ST, ∠PQR = 110° and ∠RST = 130°, find ∠QRS. [Hint : Draw a line parallel to ST through point R.]</div>
        <svg class="ex-img" viewBox="0 0 200 140"><line x1="30" x2="76.06" y1="44.22" y2="44.22" stroke="#fff" stroke-width="2"/><line x1="157.85" x2="190" y1="41.06" y2="41.06" stroke="#fff" stroke-width="2"/><line x1="76.06" x2="100" y1="44.22" y2="110" stroke="#fff" stroke-width="2"/><line x1="100" x2="157.85" y1="110" y2="41.06" stroke="#fff" stroke-width="2"/><line x1="30" x2="180" y1="110" y2="110" stroke="#fff" stroke-dasharray="4" stroke-width="2"/><text x="18" y="48.22" fill="#fff" font-size="12">P</text><text x="74.06" y="38.22" fill="#fff" font-size="12">Q</text><text x="153.85" y="35.06" fill="#fff" font-size="12">S</text><text x="184" y="35.06" fill="#fff" font-size="12">T</text><text x="96" y="126" fill="#fff" font-size="12">R</text><text x="18" y="114" fill="#fff" font-size="12">X</text><text x="184" y="114" fill="#fff" font-size="12">Y</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M64.06 44.22a12 12 0 0 0 16.1 11.28"/><text x="58.29" y="67.88" fill="#E040FB" font-size="12">110°</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M150.14 50.25a12 12 0 0 0 19.71-9.19"/><text x="166.85" y="67.58" fill="#E040FB" font-size="12">130°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: PQ ∥ ST, ∠PQR = 110° and ∠RST = 130°<br/>
          Construction: Draw a line XY through R parallel to ST (dotted line).<br/>
          XY ∥ PQ &nbsp;(Lines parallel to the same line ST)<br/>
          ∠PQR + ∠QRX = 180° &nbsp;(Co-interior angles, PQ ∥ XY)<br/>
          110° + ∠QRX = 180°<br/>
          ∠QRX = 180° − 110°<br/>
          ∠QRX = 70°<br/>
          ∠RST + ∠SRY = 180° &nbsp;(Co-interior angles, ST ∥ XY)<br/>
          130° + ∠SRY = 180°<br/>
          ∠SRY = 180° − 130°<br/>
          ∠SRY = 50°<br/>
          <span class="method">On line XY:</span><br/>
          ∠QRX + ∠QRS + ∠SRY = 180° &nbsp;(Angles on a straight line)<br/>
          70° + ∠QRS + 50° = 180°<br/>
          120° + ∠QRS = 180°<br/>
          ∠QRS = 180° − 120°<br/>
          ∠QRS = 60°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠QRS = 60°</span></div><br/>
        </div>

        <div class="question">4. In Fig. 5.34, if AB ∥ CD, ∠APQ = 50° and ∠PRD = 127°, find x and y.</div>
        <svg class="ex-img" viewBox="0 0 200 130"><line x1="10" x2="190" y1="25" y2="25" stroke="#fff" stroke-width="2"/><line x1="10" x2="190" y1="105" y2="105" stroke="#fff" stroke-width="2"/><line x1="100" x2="32.87" y1="25" y2="105" stroke="#fff" stroke-width="2"/><line x1="100" x2="160.28" y1="25" y2="105" stroke="#fff" stroke-width="2"/><text y="21" fill="#fff" font-size="12">A</text><text x="96" y="19" fill="#fff" font-size="12">P</text><text x="184" y="19" fill="#fff" font-size="12">B</text><text y="121" fill="#fff" font-size="12">C</text><text x="28.87" y="121" fill="#fff" font-size="12">Q</text><text x="156.28" y="121" fill="#fff" font-size="12">R</text><text x="184" y="121" fill="#fff" font-size="12">D</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M86 25a14 14 0 0 0 5 10.72"/><text x="59.47" y="39.47" fill="#E040FB" font-size="12">50°</text><text x="95.23" y="50.99" fill="#E040FB" font-size="12">y</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M44.87 105a12 12 0 0 0-4.29-9.19"/><text x="48.81" y="99.7" fill="#E040FB" font-size="12">x</text><path fill="none" stroke="#E040FB" stroke-width="1.5" d="M172.28 105a12 12 0 0 0-19.22-9.58"/><text x="169.28" y="86.48" fill="#E040FB" font-size="12">127°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AB ∥ CD, ∠APQ = 50° and ∠PRD = 127°<br/>
          x = ∠APQ &nbsp;(Alternate interior angles, AB ∥ CD)<br/>
          x = 50°<br/>
          ∠APR = ∠PRD &nbsp;(Alternate interior angles, AB ∥ CD)<br/>
          ∠APR = 127°<br/>
          ∠APQ + ∠QPR = ∠APR<br/>
          50° + y = 127°<br/>
          y = 127° − 50°<br/>
          y = 77°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">x = 50° and y = 77°</span></div><br/>
        </div>

        <div class="question">5. In Fig. 5.35, PQ and RS are two mirrors placed parallel to each other. An incident ray AB strikes the mirror PQ at B, the reflected ray moves along the path BC and strikes the mirror RS at C and again reflects back along CD. Prove that AB ∥ CD.</div>
        <svg class="ex-img" viewBox="0 0 200 140"><line x1="15" x2="195" y1="25" y2="25" stroke="#fff" stroke-width="2"/><line x1="15" x2="195" y1="115" y2="115" stroke="#fff" stroke-width="2"/><line x1="20" x2="26" y1="25" y2="19" stroke="#fff"/><line x1="36" x2="42" y1="25" y2="19" stroke="#fff"/><line x1="52" x2="58" y1="25" y2="19" stroke="#fff"/><line x1="68" x2="74" y1="25" y2="19" stroke="#fff"/><line x1="84" x2="90" y1="25" y2="19" stroke="#fff"/><line x1="100" x2="106" y1="25" y2="19" stroke="#fff"/><line x1="116" x2="122" y1="25" y2="19" stroke="#fff"/><line x1="132" x2="138" y1="25" y2="19" stroke="#fff"/><line x1="148" x2="154" y1="25" y2="19" stroke="#fff"/><line x1="164" x2="170" y1="25" y2="19" stroke="#fff"/><line x1="180" x2="186" y1="25" y2="19" stroke="#fff"/><line x1="20" x2="26" y1="115" y2="121" stroke="#fff"/><line x1="36" x2="42" y1="115" y2="121" stroke="#fff"/><line x1="52" x2="58" y1="115" y2="121" stroke="#fff"/><line x1="68" x2="74" y1="115" y2="121" stroke="#fff"/><line x1="84" x2="90" y1="115" y2="121" stroke="#fff"/><line x1="100" x2="106" y1="115" y2="121" stroke="#fff"/><line x1="116" x2="122" y1="115" y2="121" stroke="#fff"/><line x1="132" x2="138" y1="115" y2="121" stroke="#fff"/><line x1="148" x2="154" y1="115" y2="121" stroke="#fff"/><line x1="164" x2="170" y1="115" y2="121" stroke="#fff"/><line x1="180" x2="186" y1="115" y2="121" stroke="#fff"/><line x1="55.59" x2="90" y1="74.15" y2="25" stroke="#fff" stroke-width="2"/><line x1="90" x2="153.02" y1="25" y2="115" stroke="#fff" stroke-width="2"/><line x1="153.02" x2="187.43" y1="115" y2="65.85" stroke="#fff" stroke-width="2"/><line x1="90" x2="90" y1="25" y2="70" stroke="#fff" stroke-dasharray="4" stroke-width="2"/><line x1="153.02" x2="153.02" y1="115" y2="70" stroke="#fff" stroke-dasharray="4" stroke-width="2"/><text x="5" y="41" fill="#fff" font-size="12">P</text><text x="86" y="16" fill="#fff" font-size="12">B</text><text x="187" y="41" fill="#fff" font-size="12">Q</text><text x="5" y="109" fill="#fff" font-size="12">R</text><text x="149.02" y="131" fill="#fff" font-size="12">C</text><text x="187" y="109" fill="#fff" font-size="12">S</text><text x="43.59" y="78.15" fill="#fff" font-size="12">A</text><text x="191.43" y="65.85" fill="#fff" font-size="12">D</text><text x="78" y="74" fill="#fff" font-size="12">M</text><text x="157.02" y="74" fill="#fff" font-size="12">N</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: PQ ∥ RS; AB is the incident ray, BC and CD are the reflected rays<br/>
          To prove: AB ∥ CD<br/>
          Construction: Draw BM ⊥ PQ and CN ⊥ RS (normals, dotted lines).<br/>
          <span class="method">Proof:</span><br/>
          BM ∥ CN &nbsp;(Perpendiculars to parallel lines PQ and RS)<br/>
          ∠MBC = ∠BCN &nbsp;(Alternate interior angles, BM ∥ CN) ...(1)<br/>
          ∠ABM = ∠MBC &nbsp;(Laws of reflection) ...(2)<br/>
          ∠BCN = ∠NCD &nbsp;(Laws of reflection) ...(3)<br/>
          <span class="method">From (1), (2) and (3):</span><br/>
          ∠ABM = ∠NCD ...(4)<br/>
          <span class="method">Adding (1) and (4):</span><br/>
          ∠MBC + ∠ABM = ∠BCN + ∠NCD<br/>
          ∠ABC = ∠BCD<br/>
          ∴ AB ∥ CD &nbsp;(Alternate interior angles ∠ABC and ∠BCD are equal)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AB ∥ CD (Hence proved)</span></div><br/>
        </div>
      </div>
`,
  },
};
