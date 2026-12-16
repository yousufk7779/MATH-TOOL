import { ChapterContent } from "../types";

export const c9Math10: ChapterContent = {
  id: "c9-math-10",
  number: 10,
  title: "Surface Areas and Volumes",
  introduction:
    "In this chapter, we explore the measurement of surface areas and volumes of various three-dimensional shapes like cuboids, cubes, cylinders, cones, and spheres. These calculations are vital for understanding space and materials in the world around us.",
  definitions: [
    {
      term: "Surface Area",
      definition:
        "The total area that the surface of a three-dimensional object occupies.",
    },
    {
      term: "Volume",
      definition:
        "The amount of space occupied by a three-dimensional object, often measured in cubic units.",
    },
    {
      term: "Lateral Surface Area",
      definition:
        "The area of all the sides of an object, excluding its top and base.",
    },
  ],
  keyPoints: [
    "Capacity is the volume of a substance that a container can hold.",
    "1 m³ = 1000 litres; 1 litre = 1000 cm³.",
    "The curved surface area of a cylinder excludes its two circular ends.",
    "The total surface area includes all faces of the object.",
  ],
  formulas: [
    { name: "Cuboid TSA", formula: "2(lb + bh + hl)" },
    { name: "Cube TSA", formula: "6a²" },
    { name: "Cylinder CSA", formula: "2πrh" },
    { name: "Cone CSA", formula: "πrl" },
    { name: "Sphere Surface Area", formula: "4πr²" },
    { name: "Volume of Cylinder", formula: "πr²h" },
    { name: "Volume of Sphere", formula: "(4/3)πr³" },
  ],
  crux: [
    "Check that all dimensions are in the same units before calculating.",
    "For 'open top' boxes, subtract the top area (l × b) from the total surface area.",
    "Remember that the volume of a cone is 1/3 that of a cylinder with the same base and height.",
  ],
  exercises: [
    { id: "ex10.1", name: "Ex 10.1", questions: [] },
    { id: "ex10.2", name: "Ex 10.2", questions: [] },
    { id: "ex10.3", name: "Ex 10.3", questions: [] },
    { id: "ex10.4", name: "Ex 10.4", questions: [] },
  ],
  examples: [],
  theorems: [],
  mcqs: [
    {
      id: "m1",
      question:
        "The slant height of a cone with base radius 5 cm and height 12 cm is:",
      options: ["7 cm", "13 cm", "17 cm", "60 cm"],
      correctAnswer: "B",

      explanation: "l = √(r² + h²) = √(5² + 12²) = √169 = 13 cm.",
    },
    {
      id: "m2",
      question:
        "The curved surface area of a cone with radius 7 cm and slant height 10 cm is (π = 22/7):",
      options: ["154 cm²", "440 cm²", "220 cm²", "70 cm²"],
      correctAnswer: "C",

      explanation: "CSA = πrl = 22/7 × 7 × 10 = 220 cm².",
    },
    {
      id: "m3",
      question:
        "The total surface area of a cone whose radius is r/2 and slant height 2l is:",
      options: ["2πr(l + r)", "πr(l + r/4)", "πr(l + r)", "πr(l + r/2)"],
      correctAnswer: "B",

      explanation: "TSA = π(r/2)(2l) + π(r/2)² = πrl + πr²/4 = πr(l + r/4).",
    },
    {
      id: "m4",
      question:
        "A hemispherical bowl is made of steel 0.25 cm thick. The inner radius is 5 cm. The outer curved surface area is:",
      options: ["173.25 cm²", "183.25 cm²", "273.25 cm²", "None of these"],
      correctAnswer: "A",

      explanation: "Outer radius = 5.25 cm, so outer CSA = 2πr² = 2 × 22/7 × 5.25² = 173.25 cm².",
    },
    {
      id: "m5",
      question: "The volume of a sphere of radius 2r is:",
      options: ["(4/3)πr³", "32/3 πr³", "8/3 πr³", "16/3 πr³"],
      correctAnswer: "B",

      explanation: "V = (4/3)π(2r)³ = (4/3)π × 8r³ = (32/3)πr³.",
    },
    {
      id: "m6",
      question:
        "The volume of a cone with radius 3 cm and height 7 cm is (π = 22/7):",
      options: ["22 cm³", "132 cm³", "198 cm³", "66 cm³"],
      correctAnswer: "D",

      explanation: "V = 1/3 × 22/7 × 3² × 7 = 66 cm³.",
    },
    {
      id: "m7",
      question:
        "The ratio of surface areas of two spheres is 4:9. The ratio of their volumes is:",
      options: ["2:3", "4:9", "8:27", "16:81"],
      correctAnswer: "C",

      explanation: "Areas 4 : 9 give radii 2 : 3, so volumes are 2³ : 3³ = 8 : 27.",
    },
    {
      id: "m8",
      question:
        "The total surface area of a solid hemisphere of radius r is:",
      options: ["2πr²", "3πr²", "4πr²", "πr²"],
      correctAnswer: "B",

      explanation: "TSA = curved surface 2πr² + flat face πr² = 3πr².",
    },
    {
      id: "m9",
      question: "The radius of a sphere whose surface area is 154 cm² is:",
      options: ["7 cm", "3.5 cm", "14 cm", "10.5 cm"],
      correctAnswer: "B",

      explanation: "4πr² = 154 gives r² = 12.25, so r = 3.5 cm.",
    },
    {
      id: "m10",
      question:
        "The volume of a hemisphere of radius 21 cm is (π = 22/7):",
      options: ["19404 cm³", "38808 cm³", "9702 cm³", "1386 cm³"],
      correctAnswer: "A",

      explanation: "V = (2/3)πr³ = 2/3 × 22/7 × 21 × 21 × 21 = 19404 cm³.",
    },
    {
      id: "m11",
      question: "The surface area of a sphere of radius r is:",
      options: ["4πr²", "2πr²", "3πr²", "πr²"],
      correctAnswer: "A",
      explanation: "The surface area of a sphere is 4πr².",
    },
    {
      id: "m12",
      question: "The curved surface area of a hemisphere of radius r is:",
      options: ["πr²", "4πr²", "3πr²", "2πr²"],
      correctAnswer: "D",
      explanation: "A hemisphere has half the sphere's surface: 4πr² ÷ 2 = 2πr².",
    },
    {
      id: "m13",
      question: "The volume of a cone of radius r and height h is:",
      options: ["πr²h", "(4/3)πr³", "(1/3)πr²h", "πrl"],
      correctAnswer: "C",
      explanation: "The volume of a cone is (1/3)πr²h.",
    },
    {
      id: "m14",
      question: "1 litre is equal to:",
      options: ["100 cm³", "10 cm³", "1000 cm³", "10000 cm³"],
      correctAnswer: "C",
      explanation: "1 litre = 1000 cm³.",
    },
    {
      id: "m15",
      question: "The slant height l of a cone with radius r and height h is:",
      options: ["r + h", "√(r² − h²)", "r² + h²", "√(r² + h²)"],
      correctAnswer: "D",
      explanation: "By Pythagoras theorem, l² = r² + h², so l = √(r² + h²).",
    },
    {
      id: "m16",
      question: "The volume of a sphere of radius 3 cm is (in terms of π):",
      options: ["36π cm³", "12π cm³", "27π cm³", "108π cm³"],
      correctAnswer: "A",
      explanation: "V = (4/3)π × 3³ = (4/3)π × 27 = 36π cm³.",
    },
    {
      id: "m17",
      question: "The surface area of a sphere of radius 7 cm is (π = 22/7):",
      options: ["154 cm²", "308 cm²", "1232 cm²", "616 cm²"],
      correctAnswer: "D",
      explanation: "Surface area = 4 × 22/7 × 7 × 7 = 616 cm².",
    },
    {
      id: "m18",
      question: "The volume of a hemisphere of radius r is:",
      options: ["(2/3)πr³", "(4/3)πr³", "(1/3)πr³", "2πr³"],
      correctAnswer: "A",
      explanation: "A hemisphere is half a sphere: (1/2) × (4/3)πr³ = (2/3)πr³.",
    },
    {
      id: "m19",
      question: "1 m³ is equal to:",
      options: ["10 litres", "100 litres", "1000 litres", "10000 litres"],
      correctAnswer: "C",
      explanation: "1 m³ = 1000 litres.",
    },
    {
      id: "m20",
      question: "If the radius of a sphere is doubled, its surface area becomes:",
      options: ["2 times", "8 times", "3 times", "4 times"],
      correctAnswer: "D",
      explanation: "4π(2r)² = 16πr², which is 4 times 4πr².",
    },
  ],
  summary: [
    "Mastered the surface area and volume of cuboids, cubes, cylinders, cones, and spheres.",
    "Understood the conversion between cubic meters, cubic centimeters, and litres.",
    "Solved complex problems involving thickness, cost estimation, and ratios.",
  ],

  isHtmlView: true,
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #8C9EFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #8C9EFF; padding-left: 15px; margin-top: 15px; background: rgba(140, 158, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #8C9EFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #8C9EFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(140, 158, 255, 0.05) !important; border-left: 4px solid #8C9EFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #8C9EFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #8C9EFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #8C9EFF !important; font-weight: 700; }
        strong { color: #8C9EFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #8C9EFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(140, 158, 255, 0.05); color: #8C9EFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<!DOCTYPE html>
<html lang="en">
<head>
    
</head>
<body>
    <div class="content-box">

        <div class="step">In this chapter, we study the <b>Surface Areas</b> and <b>Volumes</b> of various 3D shapes. These concepts are used in constructing buildings, designing containers, and manufacturing goods.</div>
        
        <div class="step"><b>1. Right Circular Cone:</b></div>
        <div class="formula-box">
            Curved Surface Area = πrl (where l = √(r² + h²))<br/>
            Total Surface Area = πr(l + r)<br/>
            Volume = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h
        </div>

        <div class="step"><b>2. Sphere and Hemisphere:</b></div>
        <div class="formula-box">
            <b>Sphere:</b> Surface Area = 4πr², Volume = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³<br/>
            <b>Hemisphere:</b> CSA = 2πr², TSA = 3πr², Volume = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span>πr³
        </div>
    </div>
</body>
</html>
`,
  htmlExercises: {
    "ex10.1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #8C9EFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #8C9EFF; padding-left: 15px; margin-top: 15px; background: rgba(140, 158, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #8C9EFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #8C9EFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(140, 158, 255, 0.05) !important; border-left: 4px solid #8C9EFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #8C9EFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #8C9EFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #8C9EFF !important; font-weight: 700; }
        strong { color: #8C9EFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #8C9EFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(140, 158, 255, 0.05); color: #8C9EFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="step"><i>Assume π = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span>, unless stated otherwise.</i></div>

        <div class="question">1. Diameter of the base of a cone is 10.5 cm and its slant height is 10 cm. Find its curved surface area.</div>
        <svg class="ex-img" viewBox="0 0 240 183.59"><path fill="rgba(140,158,255,0.10)" d="M45 139.59 120 18l75 121.59Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M45 139.59a75 18 0 0 1 150 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M45 139.59a75 18 0 0 0 150 0"/><line x1="45" x2="120" y1="139.59" y2="18" stroke="#fff" stroke-width="2"/><line x1="195" x2="120" y1="139.59" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="195" y1="139.59" y2="139.59" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="139.59" r="2.2" fill="#fff"/><text x="157.5" y="172.59" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 5.25 cm</text><text x="164.5" y="82.79" fill="#8C9EFF" font-size="12">l = 10 cm</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Diameter of base = 10.5 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>10.5</span><span class='den'>2</span></span><br/>
          = 5.25 cm<br/>
          Slant height (l) = 10 cm<br/>
          <span class="method">Curved surface area of cone = πrl:</span><br/>
          CSA = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5.25 × 10<br/>
          = 22 × 0.75 × 10<br/>
          = 165 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Curved surface area = 165 cm²</span></div><br/>
        </div>

        <div class="question">2. Find the total surface area of a cone, if its slant height is 21 m and diameter of its base is 24 m.</div>
        <svg class="ex-img" viewBox="0 0 240 169.71"><path fill="rgba(140,158,255,0.10)" d="M45 125.71 120 18l75 107.71Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M45 125.71a75 18 0 0 1 150 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M45 125.71a75 18 0 0 0 150 0"/><line x1="45" x2="120" y1="125.71" y2="18" stroke="#fff" stroke-width="2"/><line x1="195" x2="120" y1="125.71" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="195" y1="125.71" y2="125.71" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="125.71" r="2.2" fill="#fff"/><text x="157.5" y="158.71" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 12 m</text><text x="164.5" y="75.86" fill="#8C9EFF" font-size="12">l = 21 m</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Slant height (l) = 21 m<br/>
          Diameter of base = 24 m<br/>
          Radius (r) = <span class='frac'><span class='num'>24</span><span class='den'>2</span></span><br/>
          = 12 m<br/>
          <span class="method">Total surface area of cone = πr(l + r):</span><br/>
          TSA = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 12 × (21 + 12)<br/>
          = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 12 × 33<br/>
          = <span class='frac'><span class='num'>8712</span><span class='den'>7</span></span><br/>
          = 1244.57 m² (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Total surface area = 1244.57 m² (approx.)</span></div><br/>
        </div>

        <div class="question">3. Curved surface area of a cone is 308 cm² and its slant height is 14 cm. Find<br/>(i) radius of the base and<br/>(ii) total surface area of the cone.</div>
        <svg class="ex-img" viewBox="0 0 240 209.9"><path fill="rgba(140,158,255,0.10)" d="M45 147.9 120 18l75 129.9Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M45 147.9a75 18 0 0 1 150 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M45 147.9a75 18 0 0 0 150 0"/><line x1="45" x2="120" y1="147.9" y2="18" stroke="#fff" stroke-width="2"/><line x1="195" x2="120" y1="147.9" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="195" y1="147.9" y2="147.9" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="147.9" r="2.2" fill="#fff"/><text x="157.5" y="180.9" fill="#8C9EFF" font-size="12" text-anchor="middle">r = ?</text><text x="164.5" y="86.95" fill="#8C9EFF" font-size="12">l = 14 cm</text><text x="120" y="201.9" fill="#fff" font-size="11" text-anchor="middle">CSA = 308 cm²</text></svg>
        <div class="solution">
          <span class="subpart">(i) Radius of the base</span><br/>
          <strong>Solution:</strong><br/>
          Curved surface area = 308 cm²<br/>
          Slant height (l) = 14 cm<br/>
          <span class="method">Curved surface area of cone = πrl:</span><br/>
          πrl = 308<br/>
          <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × r × 14 = 308<br/>
          22 × r × 2 = 308<br/>
          44r = 308<br/>
          r = <span class='frac'><span class='num'>308</span><span class='den'>44</span></span><br/>
          r = 7 cm<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Radius of the base = 7 cm</span></div><br/>
          <br/>
          <span class="subpart">(ii) Total surface area of the cone</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 7 cm<br/>
          Slant height (l) = 14 cm<br/>
          <span class="method">Total surface area of cone = πr(l + r):</span><br/>
          TSA = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 7 × (14 + 7)<br/>
          = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 7 × 21<br/>
          = 22 × 21<br/>
          = 462 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Total surface area = 462 cm²</span></div><br/>
        </div>

        <div class="question">4. A conical tent is 10 m high and the radius of its base is 24 m. Find<br/>(i) slant height of the tent.<br/>(ii) cost of the canvas required to make the tent, if the cost of 1 m² canvas is Rs 70.</div>
        <svg class="ex-img" viewBox="0 0 330 148.23"><path fill="rgba(140,158,255,0.10)" d="M35 77.83 145 32l110 45.83Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M35 77.83a110 26.4 0 0 1 220 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M35 77.83a110 26.4 0 0 0 220 0"/><line x1="35" x2="145" y1="77.83" y2="32" stroke="#fff" stroke-width="2"/><line x1="255" x2="145" y1="77.83" y2="32" stroke="#fff" stroke-width="2"/><line x1="145" x2="145" y1="32" y2="77.83" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M152 77.83v-7h-7"/><line x1="267" x2="267" y1="32" y2="77.83" stroke="#8C9EFF" stroke-width="1.2"/><line x1="263" x2="271" y1="32" y2="32" stroke="#8C9EFF" stroke-width="1.2"/><line x1="263" x2="271" y1="77.83" y2="77.83" stroke="#8C9EFF" stroke-width="1.2"/><text x="273" y="58.92" fill="#8C9EFF" font-size="12">h = 10 m</text><line x1="145" x2="255" y1="77.83" y2="77.83" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="145" cy="77.83" r="2.2" fill="#fff"/><text x="200" y="119.23" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 24 m</text><text x="82" y="48.92" fill="#8C9EFF" font-size="12" text-anchor="end">l = ?</text><text x="145" y="140.23" fill="#fff" font-size="11" text-anchor="middle">Conical tent</text></svg>
        <div class="solution">
          <span class="subpart">(i) Slant height of the tent</span><br/>
          <strong>Solution:</strong><br/>
          Height (h) = 10 m<br/>
          Radius (r) = 24 m<br/>
          <span class="method">Using l = √(r² + h²):</span><br/>
          l = √(24² + 10²)<br/>
          = √(576 + 100)<br/>
          = √676<br/>
          = 26 m<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Slant height = 26 m</span></div><br/>
          <br/>
          <span class="subpart">(ii) Cost of the canvas</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 24 m<br/>
          Slant height (l) = 26 m<br/>
          Rate = Rs 70 per m²<br/>
          <span class="method">Area of canvas = curved surface area = πrl:</span><br/>
          Area = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 24 × 26<br/>
          = <span class='frac'><span class='num'>13728</span><span class='den'>7</span></span> m²<br/>
          <span class="method">Cost = Area × Rate:</span><br/>
          Cost = <span class='frac'><span class='num'>13728</span><span class='den'>7</span></span> × 70<br/>
          = 13728 × 10<br/>
          = Rs 1,37,280<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Cost of canvas = Rs 1,37,280</span></div><br/>
        </div>

        <div class="question">5. What length of tarpaulin 3 m wide will be required to make conical tent of height 8 m and base radius 6 m? Assume that the extra length of material that will be required for stitching margins and wastage in cutting is approximately 20 cm (Use π = 3.14).</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="rgba(140,158,255,0.10)" d="m45 118 75-100 75 100Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M45 118a75 18 0 0 1 150 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M45 118a75 18 0 0 0 150 0"/><line x1="45" x2="120" y1="118" y2="18" stroke="#fff" stroke-width="2"/><line x1="195" x2="120" y1="118" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="18" y2="118" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 118v-7h-7"/><text x="76.5" y="72" fill="#8C9EFF" font-size="12" text-anchor="end">h = 8 m</text><line x1="120" x2="195" y1="118" y2="118" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="118" r="2.2" fill="#fff"/><text x="157.5" y="151" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 6 m</text><text x="164.5" y="72" fill="#8C9EFF" font-size="12">l = ?</text><text x="120" y="172" fill="#fff" font-size="11" text-anchor="middle">Tent made from tarpaulin 3 m wide</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Height (h) = 8 m<br/>
          Radius (r) = 6 m<br/>
          Width of tarpaulin = 3 m<br/>
          Extra length = 20 cm<br/>
          = 0.2 m<br/>
          <span class="method">Using l = √(r² + h²):</span><br/>
          l = √(6² + 8²)<br/>
          = √(36 + 64)<br/>
          = √100<br/>
          = 10 m<br/>
          <span class="method">Area of tarpaulin = curved surface area = πrl:</span><br/>
          Area = 3.14 × 6 × 10<br/>
          = 188.4 m²<br/>
          <span class="method">Length = Area ÷ Width:</span><br/>
          Length = <span class='frac'><span class='num'>188.4</span><span class='den'>3</span></span><br/>
          = 62.8 m<br/>
          <span class="method">Adding the extra length:</span><br/>
          Total length = 62.8 + 0.2<br/>
          = 63 m<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Length of tarpaulin = 63 m</span></div><br/>
        </div>

        <div class="question">6. The slant height and base diameter of a conical tomb are 25 m and 14 m respectively. Find the cost of white-washing its curved surface at the rate of Rs 210 per 100 m².</div>
        <svg class="ex-img" viewBox="0 0 240 201.1"><path fill="rgba(140,158,255,0.10)" d="M82.08 148 120 18l37.92 130Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M82.08 148a37.92 9.1 0 0 1 75.84 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M82.08 148a37.92 9.1 0 0 0 75.84 0"/><line x1="82.08" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="157.92" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="157.92" y1="148" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="148" r="2.2" fill="#fff"/><text x="138.96" y="172.1" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 7 m</text><text x="145.96" y="87" fill="#8C9EFF" font-size="12">l = 25 m</text><text x="120" y="193.1" fill="#fff" font-size="11" text-anchor="middle">Conical tomb (curved surface)</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Slant height (l) = 25 m<br/>
          Diameter of base = 14 m<br/>
          Radius (r) = <span class='frac'><span class='num'>14</span><span class='den'>2</span></span><br/>
          = 7 m<br/>
          Rate = Rs 210 per 100 m²<br/>
          <span class="method">Curved surface area of cone = πrl:</span><br/>
          CSA = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 7 × 25<br/>
          = 22 × 25<br/>
          = 550 m²<br/>
          <span class="method">Cost = Area × Rate:</span><br/>
          Cost = 550 × <span class='frac'><span class='num'>210</span><span class='den'>100</span></span><br/>
          = 5.5 × 210<br/>
          = Rs 1155<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Cost of white-washing = Rs 1155</span></div><br/>
        </div>

        <div class="question">7. A joker's cap is in the form of a right circular cone of base radius 7 cm and height 24 cm. Find the area of the sheet required to make 10 such caps.</div>
        <svg class="ex-img" viewBox="0 0 240 201.1"><path fill="rgba(140,158,255,0.10)" d="M82.08 148 120 18l37.92 130Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M82.08 148a37.92 9.1 0 0 1 75.84 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M82.08 148a37.92 9.1 0 0 0 75.84 0"/><line x1="82.08" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="157.92" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="18" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 148v-7h-7"/><text x="95.04" y="87" fill="#8C9EFF" font-size="12" text-anchor="end">h = 24 cm</text><line x1="120" x2="157.92" y1="148" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="148" r="2.2" fill="#fff"/><text x="138.96" y="172.1" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 7 cm</text><text x="145.96" y="87" fill="#8C9EFF" font-size="12">l = ?</text><text x="120" y="193.1" fill="#fff" font-size="11" text-anchor="middle">Joker&apos;s cap</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Radius (r) = 7 cm<br/>
          Height (h) = 24 cm<br/>
          Number of caps = 10<br/>
          <span class="method">Using l = √(r² + h²):</span><br/>
          l = √(7² + 24²)<br/>
          = √(49 + 576)<br/>
          = √625<br/>
          = 25 cm<br/>
          <span class="method">Curved surface area of one cap = πrl:</span><br/>
          CSA = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 7 × 25<br/>
          = 22 × 25<br/>
          = 550 cm²<br/>
          <span class="method">Sheet for 10 caps:</span><br/>
          Area = 10 × 550<br/>
          = 5500 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Area of sheet = 5500 cm²</span></div><br/>
        </div>

        <div class="question">8. A bus stop is barricaded from the remaining part of the road, by using 50 hollow cones made of recycled cardboard. Each cone has a base diameter of 40 cm and height 1 m. If the outer side of each of the cones is to be painted and the cost of painting is Rs 12 per m², what will be the cost of painting all these cones? (Use π = 3.14 and take √1.04 = 1.02)</div>
        <svg class="ex-img" viewBox="0 0 240 208.72"><path fill="rgba(140,158,255,0.10)" d="m92 158 28-140 28 140Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M92 158a28 6.72 0 0 1 56 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M92 158a28 6.72 0 0 0 56 0"/><line x1="92" x2="120" y1="158" y2="18" stroke="#fff" stroke-width="2"/><line x1="148" x2="120" y1="158" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="18" y2="158" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 158v-7h-7"/><text x="100" y="92" fill="#8C9EFF" font-size="12" text-anchor="end">h = 1 m</text><line x1="120" x2="148" y1="158" y2="158" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="158" r="2.2" fill="#fff"/><text x="134" y="179.72" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 0.2 m</text><text x="141" y="92" fill="#8C9EFF" font-size="12">l = ?</text><text x="120" y="200.72" fill="#fff" font-size="11" text-anchor="middle">One of 50 hollow cones</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Number of cones = 50<br/>
          Diameter of base = 40 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>40</span><span class='den'>2</span></span><br/>
          = 20 cm<br/>
          = 0.2 m<br/>
          Height (h) = 1 m<br/>
          Rate = Rs 12 per m²<br/>
          <span class="method">Using l = √(r² + h²):</span><br/>
          l = √(0.2² + 1²)<br/>
          = √(0.04 + 1)<br/>
          = √1.04<br/>
          = 1.02 m<br/>
          <span class="method">Curved surface area of one cone = πrl:</span><br/>
          CSA = 3.14 × 0.2 × 1.02<br/>
          = 0.64056 m²<br/>
          <span class="method">Area of 50 cones:</span><br/>
          Area = 50 × 0.64056<br/>
          = 32.028 m²<br/>
          <span class="method">Cost = Area × Rate:</span><br/>
          Cost = 32.028 × 12<br/>
          = Rs 384.336<br/>
          = Rs 384.34 (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Cost of painting = Rs 384.34 (approx.)</span></div><br/>
        </div>
      </div>
`,
    "ex10.2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #8C9EFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #8C9EFF; padding-left: 15px; margin-top: 15px; background: rgba(140, 158, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #8C9EFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #8C9EFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(140, 158, 255, 0.05) !important; border-left: 4px solid #8C9EFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #8C9EFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #8C9EFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #8C9EFF !important; font-weight: 700; }
        strong { color: #8C9EFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #8C9EFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(140, 158, 255, 0.05); color: #8C9EFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="step"><i>Assume π = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span>, unless stated otherwise.</i></div>

        <div class="question">1. Find the surface area of a sphere of radius:<br/>(i) 10.5 cm<br/>(ii) 5.6 cm<br/>(iii) 14 cm</div>
        <svg class="ex-img" viewBox="0 0 240 122"><circle cx="42" cy="46" r="32" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M10 46a32 8.96 0 0 1 64 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M10 46a32 8.96 0 0 0 64 0"/><circle cx="42" cy="46" r="2.2" fill="#fff"/><line x1="42" x2="74" y1="46" y2="46" stroke="#8C9EFF" stroke-width="1.6"/><text x="42" y="96" fill="#fff" font-size="11.5" text-anchor="middle">(i)</text><text x="42" y="113" fill="#8C9EFF" font-size="11.5" text-anchor="middle">r = 10.5 cm</text><circle cx="120" cy="46" r="32" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M88 46a32 8.96 0 0 1 64 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M88 46a32 8.96 0 0 0 64 0"/><circle cx="120" cy="46" r="2.2" fill="#fff"/><line x1="120" x2="152" y1="46" y2="46" stroke="#8C9EFF" stroke-width="1.6"/><text x="120" y="96" fill="#fff" font-size="11.5" text-anchor="middle">(ii)</text><text x="120" y="113" fill="#8C9EFF" font-size="11.5" text-anchor="middle">r = 5.6 cm</text><circle cx="198" cy="46" r="32" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M166 46a32 8.96 0 0 1 64 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M166 46a32 8.96 0 0 0 64 0"/><circle cx="198" cy="46" r="2.2" fill="#fff"/><line x1="198" x2="230" y1="46" y2="46" stroke="#8C9EFF" stroke-width="1.6"/><text x="198" y="96" fill="#fff" font-size="11.5" text-anchor="middle">(iii)</text><text x="198" y="113" fill="#8C9EFF" font-size="11.5" text-anchor="middle">r = 14 cm</text></svg>
        <div class="solution">
          <span class="subpart">(i) Radius = 10.5 cm</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 10.5 cm<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 10.5 × 10.5<br/>
          = 4 × 22 × 1.5 × 10.5<br/>
          = 1386 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Surface area = 1386 cm²</span></div><br/>
          <br/>
          <span class="subpart">(ii) Radius = 5.6 cm</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 5.6 cm<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5.6 × 5.6<br/>
          = 4 × 22 × 0.8 × 5.6<br/>
          = 394.24 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Surface area = 394.24 cm²</span></div><br/>
          <br/>
          <span class="subpart">(iii) Radius = 14 cm</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 14 cm<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 14 × 14<br/>
          = 4 × 22 × 2 × 14<br/>
          = 2464 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Surface area = 2464 cm²</span></div><br/>
        </div>

        <div class="question">2. Find the surface area of a sphere of diameter:<br/>(i) 14 cm<br/>(ii) 21 cm<br/>(iii) 3.5 m</div>
        <svg class="ex-img" viewBox="0 0 240 122"><circle cx="42" cy="46" r="32" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M10 46a32 8.96 0 0 1 64 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M10 46a32 8.96 0 0 0 64 0"/><circle cx="42" cy="46" r="2.2" fill="#fff"/><line x1="10" x2="74" y1="46" y2="46" stroke="#8C9EFF" stroke-width="1.6"/><text x="42" y="96" fill="#fff" font-size="11.5" text-anchor="middle">(i)</text><text x="42" y="113" fill="#8C9EFF" font-size="11.5" text-anchor="middle">d = 14 cm</text><circle cx="120" cy="46" r="32" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M88 46a32 8.96 0 0 1 64 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M88 46a32 8.96 0 0 0 64 0"/><circle cx="120" cy="46" r="2.2" fill="#fff"/><line x1="88" x2="152" y1="46" y2="46" stroke="#8C9EFF" stroke-width="1.6"/><text x="120" y="96" fill="#fff" font-size="11.5" text-anchor="middle">(ii)</text><text x="120" y="113" fill="#8C9EFF" font-size="11.5" text-anchor="middle">d = 21 cm</text><circle cx="198" cy="46" r="32" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M166 46a32 8.96 0 0 1 64 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M166 46a32 8.96 0 0 0 64 0"/><circle cx="198" cy="46" r="2.2" fill="#fff"/><line x1="166" x2="230" y1="46" y2="46" stroke="#8C9EFF" stroke-width="1.6"/><text x="198" y="96" fill="#fff" font-size="11.5" text-anchor="middle">(iii)</text><text x="198" y="113" fill="#8C9EFF" font-size="11.5" text-anchor="middle">d = 3.5 m</text></svg>
        <div class="solution">
          <span class="subpart">(i) Diameter = 14 cm</span><br/>
          <strong>Solution:</strong><br/>
          Diameter = 14 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>14</span><span class='den'>2</span></span><br/>
          = 7 cm<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 7 × 7<br/>
          = 4 × 22 × 7<br/>
          = 616 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Surface area = 616 cm²</span></div><br/>
          <br/>
          <span class="subpart">(ii) Diameter = 21 cm</span><br/>
          <strong>Solution:</strong><br/>
          Diameter = 21 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>21</span><span class='den'>2</span></span><br/>
          = 10.5 cm<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 10.5 × 10.5<br/>
          = 4 × 22 × 1.5 × 10.5<br/>
          = 1386 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Surface area = 1386 cm²</span></div><br/>
          <br/>
          <span class="subpart">(iii) Diameter = 3.5 m</span><br/>
          <strong>Solution:</strong><br/>
          Diameter = 3.5 m<br/>
          Radius (r) = <span class='frac'><span class='num'>3.5</span><span class='den'>2</span></span><br/>
          = 1.75 m<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 1.75 × 1.75<br/>
          = 4 × 22 × 0.25 × 1.75<br/>
          = 38.5 m²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Surface area = 38.5 m²</span></div><br/>
        </div>

        <div class="question">3. Find the total surface area of a hemisphere of radius 10 cm. (Use π = 3.14)</div>
        <svg class="ex-img" viewBox="0 0 240 130"><path fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2" d="M48 84a72 72 0 0 1 144 0"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M48 84a72 20.16 0 0 1 144 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M48 84a72 20.16 0 0 0 144 0"/><circle cx="120" cy="84" r="2.2" fill="#fff"/><line x1="120" x2="192" y1="84" y2="84" stroke="#8C9EFF" stroke-width="1.6"/><text x="156" y="119.16" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 10 cm</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Radius (r) = 10 cm<br/>
          π = 3.14<br/>
          <span class="method">Total surface area of hemisphere = 3πr²:</span><br/>
          TSA = 3 × 3.14 × 10 × 10<br/>
          = 3 × 3.14 × 100<br/>
          = 942 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Total surface area = 942 cm²</span></div><br/>
        </div>

        <div class="question">4. The radius of a spherical balloon increases from 7 cm to 14 cm as air is being pumped into it. Find the ratio of surface areas of the balloon in the two cases.</div>
        <svg class="ex-img" viewBox="0 0 240 158"><circle cx="62" cy="72" r="30.8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M31.2 72a30.8 8.62 0 0 1 61.6 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M31.2 72a30.8 8.62 0 0 0 61.6 0"/><circle cx="62" cy="72" r="2.2" fill="#fff"/><line x1="62" x2="92.8" y1="72" y2="72" stroke="#8C9EFF" stroke-width="1.6"/><text x="77.4" y="58.38" fill="#8C9EFF" font-size="11" text-anchor="middle">7 cm</text><circle cx="170" cy="72" r="61.6" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M108.4 72a61.6 17.25 0 0 1 123.2 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M108.4 72a61.6 17.25 0 0 0 123.2 0"/><circle cx="170" cy="72" r="2.2" fill="#fff"/><line x1="170" x2="231.6" y1="72" y2="72" stroke="#8C9EFF" stroke-width="1.6"/><text x="200.8" y="49.75" fill="#8C9EFF" font-size="11" text-anchor="middle">14 cm</text><text x="62" y="151" fill="#fff" font-size="11.5" text-anchor="middle">Before</text><text x="170" y="151" fill="#fff" font-size="11.5" text-anchor="middle">After</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          First radius (r₁) = 7 cm<br/>
          Second radius (r₂) = 14 cm<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S₁ = 4π(7)²<br/>
          S₂ = 4π(14)²<br/>
          <span class="method">Ratio of surface areas:</span><br/>
          S₁ : S₂ = 4π(7)² : 4π(14)²<br/>
          = 7² : 14²<br/>
          = 49 : 196<br/>
          = 1 : 4<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Ratio of surface areas = 1 : 4</span></div><br/>
        </div>

        <div class="question">5. A hemispherical bowl made of brass has inner diameter 10.5 cm. Find the cost of tin-plating it on the inside at the rate of Rs 16 per 100 cm².</div>
        <svg class="ex-img" viewBox="0 0 240 156"><path fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2" d="M40 50a80 80 0 0 0 160 0"/><ellipse cx="120" cy="50" fill="rgba(140,158,255,0.18)" stroke="#fff" stroke-width="2" rx="80" ry="22.4"/><circle cx="120" cy="50" r="2.2" fill="#fff"/><line x1="120" x2="200" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="160" y="21.6" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 5.25 cm</text><text x="120" y="149" fill="#fff" font-size="11.5" text-anchor="middle">Tin-plated inside</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Inner diameter = 10.5 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>10.5</span><span class='den'>2</span></span><br/>
          = 5.25 cm<br/>
          Rate = Rs 16 per 100 cm²<br/>
          <span class="method">Inner curved surface area of hemisphere = 2πr²:</span><br/>
          CSA = 2 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5.25 × 5.25<br/>
          = 2 × 22 × 0.75 × 5.25<br/>
          = 173.25 cm²<br/>
          <span class="method">Cost = Area × Rate:</span><br/>
          Cost = 173.25 × <span class='frac'><span class='num'>16</span><span class='den'>100</span></span><br/>
          = 1.7325 × 16<br/>
          = Rs 27.72<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Cost of tin-plating = Rs 27.72</span></div><br/>
        </div>

        <div class="question">6. Find the radius of a sphere whose surface area is 154 cm².</div>
        <svg class="ex-img" viewBox="0 0 240 150"><circle cx="120" cy="68" r="58" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M62 68a58 16.24 0 0 1 116 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M62 68a58 16.24 0 0 0 116 0"/><circle cx="120" cy="68" r="2.2" fill="#fff"/><line x1="120" x2="178" y1="68" y2="68" stroke="#8C9EFF" stroke-width="1.6"/><text x="149" y="46.76" fill="#8C9EFF" font-size="12" text-anchor="middle">r = ?</text><text x="120" y="144" fill="#fff" font-size="11.5" text-anchor="middle">Surface area = 154 cm²</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Surface area = 154 cm²<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          4πr² = 154<br/>
          4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × r² = 154<br/>
          <span class='frac'><span class='num'>88</span><span class='den'>7</span></span>r² = 154<br/>
          r² = <span class='frac'><span class='num'>154 × 7</span><span class='den'>88</span></span><br/>
          r² = 12.25<br/>
          r = √12.25<br/>
          r = 3.5 cm<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Radius = 3.5 cm</span></div><br/>
        </div>

        <div class="question">7. The diameter of the moon is approximately one fourth of the diameter of the earth. Find the ratio of their surface areas.</div>
        <svg class="ex-img" viewBox="0 0 240 148"><circle cx="70" cy="70" r="52" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M18 70a52 14.56 0 0 1 104 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M18 70a52 14.56 0 0 0 104 0"/><circle cx="70" cy="70" r="2.2" fill="#fff"/><circle cx="186" cy="70" r="13" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M173 70a13 3.64 0 0 1 26 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M173 70a13 3.64 0 0 0 26 0"/><circle cx="186" cy="70" r="2.2" fill="#fff"/><text x="70" y="140" fill="#fff" font-size="11.5" text-anchor="middle">Earth: d</text><text x="186" y="102" fill="#fff" font-size="11.5" text-anchor="middle">Moon: </text><text x="186" y="118" fill="#8C9EFF" font-size="11.5" text-anchor="middle">d ÷ 4</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let radius of the earth = r<br/>
          Radius of the moon = <span class='frac'><span class='num'>r</span><span class='den'>4</span></span><br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          Surface area of moon = 4π(<span class='frac'><span class='num'>r</span><span class='den'>4</span></span>)²<br/>
          = 4π × <span class='frac'><span class='num'>r²</span><span class='den'>16</span></span><br/>
          Surface area of earth = 4πr²<br/>
          <span class="method">Ratio of surface areas:</span><br/>
          Moon : Earth = 4π × <span class='frac'><span class='num'>r²</span><span class='den'>16</span></span> : 4πr²<br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>16</span></span> : 1<br/>
          = 1 : 16<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Ratio of surface areas (moon : earth) = 1 : 16</span></div><br/>
        </div>

        <div class="question">8. A hemispherical bowl is made of steel, 0.25 cm thick. The inner radius of the bowl is 5 cm. Find the outer curved surface area of the bowl.</div>
        <svg class="ex-img" viewBox="0 0 240 162"><path fill="rgba(140,158,255,0.35)" stroke="#fff" stroke-width="1.6" d="M36 50a84 84 0 0 0 168 0h-4a80 80 0 0 1-160 0Z"/><ellipse cx="120" cy="50" fill="none" stroke="#fff" stroke-width="1.6" rx="84" ry="23.52"/><ellipse cx="120" cy="50" fill="rgba(140,158,255,0.12)" stroke="#fff" stroke-width="1.4" rx="80" ry="22.4"/><circle cx="120" cy="50" r="2.2" fill="#fff"/><line x1="120" x2="40" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="80" y="20.48" fill="#8C9EFF" font-size="11.5" text-anchor="middle">inner r = 5 cm</text><line x1="120" x2="204" y1="50" y2="50" stroke="#4FC3F7" stroke-width="1.6"/><text x="120" y="152" fill="#4FC3F7" font-size="11.5" text-anchor="middle">outer R = 5.25 cm</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Inner radius (r) = 5 cm<br/>
          Thickness = 0.25 cm<br/>
          Outer radius (R) = 5 + 0.25<br/>
          = 5.25 cm<br/>
          <span class="method">Outer curved surface area of hemisphere = 2πR²:</span><br/>
          CSA = 2 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5.25 × 5.25<br/>
          = 2 × 22 × 0.75 × 5.25<br/>
          = 173.25 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Outer curved surface area = 173.25 cm²</span></div><br/>
        </div>

        <div class="question">9. A right circular cylinder just encloses a sphere of radius r (see Fig. 10.22). Find<br/>(i) surface area of the sphere,<br/>(ii) curved surface area of the cylinder,<br/>(iii) ratio of the areas obtained in (i) and (ii).</div>
        <svg class="ex-img" viewBox="0 0 240 153.52"><rect width="104" height="104" x="68" y="24" fill="rgba(79,195,247,0.08)"/><line x1="68" x2="68" y1="24" y2="128" stroke="#fff" stroke-width="2"/><line x1="172" x2="172" y1="24" y2="128" stroke="#fff" stroke-width="2"/><ellipse cx="120" cy="24" fill="none" stroke="#fff" stroke-width="2" rx="52" ry="13.52"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M68 128a52 13.52 0 0 1 104 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M68 128a52 13.52 0 0 0 104 0"/><circle cx="120" cy="76" r="52" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M68 76a52 14.56 0 0 1 104 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M68 76a52 14.56 0 0 0 104 0"/><circle cx="120" cy="76" r="2.2" fill="#fff"/><line x1="120" x2="172" y1="76" y2="76" stroke="#8C9EFF" stroke-width="1.6"/><text x="146" y="56.44" fill="#8C9EFF" font-size="12" text-anchor="middle">r</text><line x1="184" x2="184" y1="24" y2="128" stroke="#4FC3F7" stroke-width="1.4"/><text x="188" y="80" fill="#4FC3F7" font-size="12">h = 2r</text></svg>
        <div class="solution">
          <span class="subpart">(i) Surface area of the sphere</span><br/>
          <strong>Solution:</strong><br/>
          Radius of sphere = r<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4πr²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Surface area of the sphere = 4πr²</span></div><br/>
          <br/>
          <span class="subpart">(ii) Curved surface area of the cylinder</span><br/>
          <strong>Solution:</strong><br/>
          Radius of cylinder = r<br/>
          Height of cylinder (h) = diameter of sphere<br/>
          h = 2r<br/>
          <span class="method">Curved surface area of cylinder = 2πrh:</span><br/>
          CSA = 2πr × 2r<br/>
          = 4πr²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Curved surface area of the cylinder = 4πr²</span></div><br/>
          <br/>
          <span class="subpart">(iii) Ratio of the areas</span><br/>
          <strong>Solution:</strong><br/>
          Ratio = 4πr² : 4πr²<br/>
          = 1 : 1<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Ratio = 1 : 1</span></div><br/>
        </div>
      </div>
`,
    "ex10.3": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #8C9EFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #8C9EFF; padding-left: 15px; margin-top: 15px; background: rgba(140, 158, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #8C9EFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #8C9EFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(140, 158, 255, 0.05) !important; border-left: 4px solid #8C9EFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #8C9EFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #8C9EFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #8C9EFF !important; font-weight: 700; }
        strong { color: #8C9EFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #8C9EFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(140, 158, 255, 0.05); color: #8C9EFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="step"><i>Assume π = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span>, unless stated otherwise.</i></div>

        <div class="question">1. Find the volume of the right circular cone with<br/>(i) radius 6 cm, height 7 cm<br/>(ii) radius 3.5 cm, height 12 cm</div>
        <svg class="ex-img" viewBox="0 0 240 181.52"><path fill="rgba(140,158,255,0.10)" d="m14 130 48-56 48 56Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M14 130a48 11.52 0 0 1 96 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M14 130a48 11.52 0 0 0 96 0"/><line x1="14" x2="62" y1="130" y2="74" stroke="#fff" stroke-width="2"/><line x1="110" x2="62" y1="130" y2="74" stroke="#fff" stroke-width="2"/><line x1="62" x2="62" y1="74" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M69 130v-7h-7"/><text x="32" y="106" fill="#8C9EFF" font-size="12" text-anchor="end">7</text><line x1="62" x2="110" y1="130" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="62" cy="130" r="2.2" fill="#fff"/><text x="86" y="156.52" fill="#8C9EFF" font-size="12" text-anchor="middle">6</text><text x="62" y="173.52" fill="#fff" font-size="11.5" text-anchor="middle">(i) r 6 cm, h 7 cm</text><path fill="rgba(140,158,255,0.10)" d="M145.92 130 178 20l32.08 110Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M145.92 130a32.08 7.7 0 0 1 64.16 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M145.92 130a32.08 7.7 0 0 0 64.16 0"/><line x1="145.92" x2="178" y1="130" y2="20" stroke="#fff" stroke-width="2"/><line x1="210.08" x2="178" y1="130" y2="20" stroke="#fff" stroke-width="2"/><line x1="178" x2="178" y1="20" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M185 130v-7h-7"/><text x="155.96" y="79" fill="#8C9EFF" font-size="12" text-anchor="end">12</text><line x1="178" x2="210.08" y1="130" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="178" cy="130" r="2.2" fill="#fff"/><text x="194.04" y="152.7" fill="#8C9EFF" font-size="12" text-anchor="middle">3.5</text><text x="178" y="169.7" fill="#fff" font-size="11.5" text-anchor="middle">(ii) r 3.5 cm, h 12 cm</text></svg>
        <div class="solution">
          <span class="subpart">(i) Radius 6 cm, height 7 cm</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 6 cm<br/>
          Height (h) = 7 cm<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 6 × 6 × 7<br/>
          = 22 × 2 × 6<br/>
          = 264 cm³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 264 cm³</span></div><br/>
          <br/>
          <span class="subpart">(ii) Radius 3.5 cm, height 12 cm</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 3.5 cm<br/>
          Height (h) = 12 cm<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 3.5 × 3.5 × 12<br/>
          = 22 × 0.5 × 3.5 × 4<br/>
          = 154 cm³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 154 cm³</span></div><br/>
        </div>

        <div class="question">2. Find the capacity in litres of a conical vessel with<br/>(i) radius 7 cm, slant height 25 cm<br/>(ii) height 12 cm, slant height 13 cm</div>
        <svg class="ex-img" viewBox="0 0 240 181"><path fill="rgba(140,158,255,0.10)" d="M29.92 130 62 20l32.08 110Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M29.92 130a32.08 7.7 0 0 1 64.16 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M29.92 130a32.08 7.7 0 0 0 64.16 0"/><line x1="29.92" x2="62" y1="130" y2="20" stroke="#fff" stroke-width="2"/><line x1="94.08" x2="62" y1="130" y2="20" stroke="#fff" stroke-width="2"/><line x1="62" x2="62" y1="20" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M69 130v-7h-7"/><text x="39.96" y="79" fill="#8C9EFF" font-size="12" text-anchor="end">?</text><line x1="62" x2="94.08" y1="130" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="62" cy="130" r="2.2" fill="#fff"/><text x="78.04" y="152.7" fill="#8C9EFF" font-size="12" text-anchor="middle">7</text><text x="85.04" y="79" fill="#8C9EFF" font-size="12">25</text><text x="62" y="169.7" fill="#fff" font-size="11.5" text-anchor="middle">(i) r 7 cm, l 25 cm</text><path fill="rgba(140,158,255,0.10)" d="M132.17 130 178 20l45.83 110Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M132.17 130a45.83 11 0 0 1 91.66 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M132.17 130a45.83 11 0 0 0 91.66 0"/><line x1="132.17" x2="178" y1="130" y2="20" stroke="#fff" stroke-width="2"/><line x1="223.83" x2="178" y1="130" y2="20" stroke="#fff" stroke-width="2"/><line x1="178" x2="178" y1="20" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M185 130v-7h-7"/><text x="149.08" y="79" fill="#8C9EFF" font-size="12" text-anchor="end">12</text><line x1="178" x2="223.83" y1="130" y2="130" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="178" cy="130" r="2.2" fill="#fff"/><text x="200.92" y="156" fill="#8C9EFF" font-size="12" text-anchor="middle">?</text><text x="207.92" y="79" fill="#8C9EFF" font-size="12">13</text><text x="178" y="173" fill="#fff" font-size="11.5" text-anchor="middle">(ii) h 12 cm, l 13 cm</text></svg>
        <div class="solution">
          <span class="subpart">(i) Radius 7 cm, slant height 25 cm</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 7 cm<br/>
          Slant height (l) = 25 cm<br/>
          <span class="method">Using h = √(l² − r²):</span><br/>
          h = √(25² − 7²)<br/>
          = √(625 − 49)<br/>
          = √576<br/>
          = 24 cm<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 7 × 7 × 24<br/>
          = 22 × 7 × 8<br/>
          = 1232 cm³<br/>
          <span class="method">Converting to litres (1000 cm³ = 1 litre):</span><br/>
          Capacity = <span class='frac'><span class='num'>1232</span><span class='den'>1000</span></span> litres<br/>
          = 1.232 litres<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Capacity = 1.232 litres</span></div><br/>
          <br/>
          <span class="subpart">(ii) Height 12 cm, slant height 13 cm</span><br/>
          <strong>Solution:</strong><br/>
          Height (h) = 12 cm<br/>
          Slant height (l) = 13 cm<br/>
          <span class="method">Using r = √(l² − h²):</span><br/>
          r = √(13² − 12²)<br/>
          = √(169 − 144)<br/>
          = √25<br/>
          = 5 cm<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5 × 5 × 12<br/>
          = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 25 × 4<br/>
          = <span class='frac'><span class='num'>2200</span><span class='den'>7</span></span> cm³<br/>
          <span class="method">Converting to litres (1000 cm³ = 1 litre):</span><br/>
          Capacity = <span class='frac'><span class='num'>2200</span><span class='den'>7 × 1000</span></span> litre<br/>
          = <span class='frac'><span class='num'>2200</span><span class='den'>7000</span></span> litre<br/>
          = <span class='frac'><span class='num'>22</span><span class='den'>70</span></span> litre<br/>
          = <span class='frac'><span class='num'>11</span><span class='den'>35</span></span> litre<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Capacity = <span class='frac'><span class='num'>11</span><span class='den'>35</span></span> litre</span></div><br/>
        </div>

        <div class="question">3. The height of a cone is 15 cm. If its volume is 1570 cm³, find the radius of the base. (Use π = 3.14)</div>
        <svg class="ex-img" viewBox="0 0 240 192.5"><path fill="rgba(140,158,255,0.10)" d="M45 130.5 120 18l75 112.5Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M45 130.5a75 18 0 0 1 150 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M45 130.5a75 18 0 0 0 150 0"/><line x1="45" x2="120" y1="130.5" y2="18" stroke="#fff" stroke-width="2"/><line x1="195" x2="120" y1="130.5" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="18" y2="130.5" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 130.5v-7h-7"/><text x="76.5" y="78.25" fill="#8C9EFF" font-size="12" text-anchor="end">h = 15 cm</text><line x1="120" x2="195" y1="130.5" y2="130.5" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="130.5" r="2.2" fill="#fff"/><text x="157.5" y="163.5" fill="#8C9EFF" font-size="12" text-anchor="middle">r = ?</text><text x="120" y="184.5" fill="#fff" font-size="11" text-anchor="middle">Volume = 1570 cm³</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Height (h) = 15 cm<br/>
          Volume = 1570 cm³<br/>
          π = 3.14<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × 3.14 × r² × 15 = 1570<br/>
          3.14 × r² × 5 = 1570<br/>
          15.7r² = 1570<br/>
          r² = <span class='frac'><span class='num'>1570</span><span class='den'>15.7</span></span><br/>
          r² = 100<br/>
          r = √100<br/>
          r = 10 cm<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Radius of the base = 10 cm</span></div><br/>
        </div>

        <div class="question">4. If the volume of a right circular cone of height 9 cm is 48π cm³, find the diameter of its base.</div>
        <svg class="ex-img" viewBox="0 0 240 205.87"><path fill="rgba(140,158,255,0.10)" d="M62.22 148 120 18l57.78 130Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M62.22 148a57.78 13.87 0 0 1 115.56 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M62.22 148a57.78 13.87 0 0 0 115.56 0"/><line x1="62.22" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="177.78" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="18" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 148v-7h-7"/><text x="85.11" y="87" fill="#8C9EFF" font-size="12" text-anchor="end">h = 9 cm</text><line x1="120" x2="177.78" y1="148" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="148" r="2.2" fill="#fff"/><text x="148.89" y="176.87" fill="#8C9EFF" font-size="12" text-anchor="middle">r = ?</text><text x="120" y="197.87" fill="#fff" font-size="11" text-anchor="middle">Volume = 48π cm³</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Height (h) = 9 cm<br/>
          Volume = 48π cm³<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × π × r² × 9 = 48π<br/>
          π × r² × 3 = 48π<br/>
          3r² = 48<br/>
          r² = <span class='frac'><span class='num'>48</span><span class='den'>3</span></span><br/>
          r² = 16<br/>
          r = √16<br/>
          r = 4 cm<br/>
          <span class="method">Diameter = 2r:</span><br/>
          Diameter = 2 × 4<br/>
          = 8 cm<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Diameter of the base = 8 cm</span></div><br/>
        </div>

        <div class="question">5. A conical pit of top diameter 3.5 m is 12 m deep. What is its capacity in kilolitres?</div>
        <svg class="ex-img" viewBox="0 0 240 195.38"><path fill="rgba(140,158,255,0.10)" d="m101.77 42.38 18.23 125 18.23-125Z"/><ellipse cx="120" cy="42.38" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2" rx="18.23" ry="4.37"/><line x1="101.77" x2="120" y1="42.38" y2="167.38" stroke="#fff" stroke-width="2"/><line x1="138.23" x2="120" y1="42.38" y2="167.38" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="167.38" y2="42.38" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 42.38v7h-7"/><text x="104.89" y="108.88" fill="#8C9EFF" font-size="12" text-anchor="end">h = 12 m</text><line x1="120" x2="138.23" y1="42.38" y2="42.38" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="42.38" r="2.2" fill="#fff"/><text x="129.11" y="32" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 1.75 m</text><text x="120" y="187.38" fill="#fff" font-size="11" text-anchor="middle">Conical pit (top diameter 3.5 m)</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Diameter = 3.5 m<br/>
          Radius (r) = <span class='frac'><span class='num'>3.5</span><span class='den'>2</span></span><br/>
          = 1.75 m<br/>
          Depth (h) = 12 m<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 1.75 × 1.75 × 12<br/>
          = 22 × 0.25 × 1.75 × 4<br/>
          = 38.5 m³<br/>
          <span class="method">Converting (1 m³ = 1 kilolitre):</span><br/>
          Capacity = 38.5 kilolitres<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Capacity = 38.5 kilolitres</span></div><br/>
        </div>

        <div class="question">6. The volume of a right circular cone is 9856 cm³. If the diameter of the base is 28 cm, find<br/>(i) height of the cone<br/>(ii) slant height of the cone<br/>(iii) curved surface area of the cone</div>
        <svg class="ex-img" viewBox="0 0 240 201.1"><path fill="rgba(140,158,255,0.10)" d="M82.08 148 120 18l37.92 130Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M82.08 148a37.92 9.1 0 0 1 75.84 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M82.08 148a37.92 9.1 0 0 0 75.84 0"/><line x1="82.08" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="157.92" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="18" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 148v-7h-7"/><text x="95.04" y="87" fill="#8C9EFF" font-size="12" text-anchor="end">h = ?</text><line x1="120" x2="157.92" y1="148" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="148" r="2.2" fill="#fff"/><text x="138.96" y="172.1" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 14 cm</text><text x="145.96" y="87" fill="#8C9EFF" font-size="12">l = ?</text><text x="120" y="193.1" fill="#fff" font-size="11" text-anchor="middle">Volume = 9856 cm³</text></svg>
        <div class="solution">
          <span class="subpart">(i) Height of the cone</span><br/>
          <strong>Solution:</strong><br/>
          Volume = 9856 cm³<br/>
          Diameter = 28 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>28</span><span class='den'>2</span></span><br/>
          = 14 cm<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 14 × 14 × h = 9856<br/>
          <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × 22 × 2 × 14 × h = 9856<br/>
          <span class='frac'><span class='num'>616</span><span class='den'>3</span></span>h = 9856<br/>
          h = <span class='frac'><span class='num'>9856 × 3</span><span class='den'>616</span></span><br/>
          h = 16 × 3<br/>
          h = 48 cm<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Height = 48 cm</span></div><br/>
          <br/>
          <span class="subpart">(ii) Slant height of the cone</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 14 cm<br/>
          Height (h) = 48 cm<br/>
          <span class="method">Using l = √(r² + h²):</span><br/>
          l = √(14² + 48²)<br/>
          = √(196 + 2304)<br/>
          = √2500<br/>
          = 50 cm<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Slant height = 50 cm</span></div><br/>
          <br/>
          <span class="subpart">(iii) Curved surface area of the cone</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 14 cm<br/>
          Slant height (l) = 50 cm<br/>
          <span class="method">Curved surface area of cone = πrl:</span><br/>
          CSA = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 14 × 50<br/>
          = 22 × 2 × 50<br/>
          = 2200 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Curved surface area = 2200 cm²</span></div><br/>
        </div>

        <div class="question">7. A right triangle ABC with sides 5 cm, 12 cm and 13 cm is revolved about the side 12 cm. Find the volume of the solid so obtained.</div>
        <svg class="ex-img" viewBox="0 0 240 205"><path fill="rgba(140,158,255,0.10)" d="M65.83 148 120 18l54.17 130Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M65.83 148a54.17 13 0 0 1 108.34 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M65.83 148a54.17 13 0 0 0 108.34 0"/><line x1="65.83" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="174.17" x2="120" y1="148" y2="18" stroke="#fff" stroke-width="2"/><line x1="120" x2="120" y1="18" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M127 148v-7h-7"/><text x="86.92" y="87" fill="#8C9EFF" font-size="12" text-anchor="end">12 cm</text><line x1="120" x2="174.17" y1="148" y2="148" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="120" cy="148" r="2.2" fill="#fff"/><text x="147.08" y="176" fill="#8C9EFF" font-size="12" text-anchor="middle">5 cm</text><text x="154.08" y="87" fill="#8C9EFF" font-size="12">13 cm</text><path fill="rgba(79,195,247,0.30)" stroke="#4FC3F7" stroke-width="2" d="M120 18v130h54.17Z"/><text x="120" y="197" fill="#fff" font-size="11" text-anchor="middle">Turned about the 12 cm side</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Revolving about the side 12 cm gives a cone:</span><br/>
          Height (h) = 12 cm<br/>
          Radius (r) = 5 cm<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × π × 5 × 5 × 12<br/>
          = π × 25 × 4<br/>
          = 100π cm³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 100π cm³</span></div><br/>
        </div>

        <div class="question">8. If the triangle ABC in the Question 7 above is revolved about the side 5 cm, then find the volume of the solid so obtained. Find also the ratio of the volumes of the two solids obtained in Questions 7 and 8.</div>
        <svg class="ex-img" viewBox="0 0 330 148.23"><path fill="rgba(140,158,255,0.10)" d="M35 77.83 145 32l110 45.83Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M35 77.83a110 26.4 0 0 1 220 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M35 77.83a110 26.4 0 0 0 220 0"/><line x1="35" x2="145" y1="77.83" y2="32" stroke="#fff" stroke-width="2"/><line x1="255" x2="145" y1="77.83" y2="32" stroke="#fff" stroke-width="2"/><line x1="145" x2="145" y1="32" y2="77.83" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M152 77.83v-7h-7"/><line x1="267" x2="267" y1="32" y2="77.83" stroke="#8C9EFF" stroke-width="1.2"/><line x1="263" x2="271" y1="32" y2="32" stroke="#8C9EFF" stroke-width="1.2"/><line x1="263" x2="271" y1="77.83" y2="77.83" stroke="#8C9EFF" stroke-width="1.2"/><text x="273" y="58.92" fill="#8C9EFF" font-size="12">5 cm</text><line x1="145" x2="255" y1="77.83" y2="77.83" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="145" cy="77.83" r="2.2" fill="#fff"/><text x="200" y="119.23" fill="#8C9EFF" font-size="12" text-anchor="middle">12 cm</text><text x="82" y="48.92" fill="#8C9EFF" font-size="12" text-anchor="end">13 cm</text><path fill="rgba(79,195,247,0.30)" stroke="#4FC3F7" stroke-width="2" d="M145 32v45.83h110Z"/><text x="145" y="140.23" fill="#fff" font-size="11" text-anchor="middle">Turned about the 5 cm side</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Revolving about the side 5 cm gives a cone:</span><br/>
          Height (h) = 5 cm<br/>
          Radius (r) = 12 cm<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × π × 12 × 12 × 5<br/>
          = π × 4 × 12 × 5<br/>
          = 240π cm³<br/>
          <span class="method">Ratio of volumes (Q7 : Q8):</span><br/>
          Ratio = 100π : 240π<br/>
          = 100 : 240<br/>
          = 5 : 12<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 240π cm³; Ratio = 5 : 12</span></div><br/>
        </div>

        <div class="question">9. A heap of wheat is in the form of a cone whose diameter is 10.5 m and height is 3 m. Find its volume. The heap is to be covered by canvas to protect it from rain. Find the area of the canvas required.</div>
        <svg class="ex-img" viewBox="0 0 330 165.26"><path fill="rgba(140,158,255,0.10)" d="M35 94.86 145 32l110 62.86Z"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.4" d="M35 94.86a110 26.4 0 0 1 220 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M35 94.86a110 26.4 0 0 0 220 0"/><line x1="35" x2="145" y1="94.86" y2="32" stroke="#fff" stroke-width="2"/><line x1="255" x2="145" y1="94.86" y2="32" stroke="#fff" stroke-width="2"/><line x1="145" x2="145" y1="32" y2="94.86" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M152 94.86v-7h-7"/><line x1="267" x2="267" y1="32" y2="94.86" stroke="#8C9EFF" stroke-width="1.2"/><line x1="263" x2="271" y1="32" y2="32" stroke="#8C9EFF" stroke-width="1.2"/><line x1="263" x2="271" y1="94.86" y2="94.86" stroke="#8C9EFF" stroke-width="1.2"/><text x="273" y="67.43" fill="#8C9EFF" font-size="12">h = 3 m</text><line x1="145" x2="255" y1="94.86" y2="94.86" stroke="#8C9EFF" stroke-dasharray="4,3" stroke-width="1.5"/><circle cx="145" cy="94.86" r="2.2" fill="#fff"/><text x="200" y="136.26" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 5.25 m</text><text x="82" y="57.43" fill="#8C9EFF" font-size="12" text-anchor="end">l = ?</text><text x="145" y="157.26" fill="#fff" font-size="11" text-anchor="middle">Heap of wheat</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Diameter = 10.5 m<br/>
          Radius (r) = <span class='frac'><span class='num'>10.5</span><span class='den'>2</span></span><br/>
          = 5.25 m<br/>
          Height (h) = 3 m<br/>
          <span class="method">Volume of cone = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span>πr²h:</span><br/>
          V = <span class='frac'><span class='num'>1</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5.25 × 5.25 × 3<br/>
          = 22 × 0.75 × 5.25<br/>
          = 86.625 m³<br/>
          <span class="method">Using l = √(r² + h²):</span><br/>
          l = √(5.25² + 3²)<br/>
          = √(27.5625 + 9)<br/>
          = √36.5625<br/>
          ≈ 6.05 m<br/>
          <span class="method">Area of canvas = curved surface area = πrl:</span><br/>
          Area = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5.25 × 6.05<br/>
          = 22 × 0.75 × 6.05<br/>
          = 99.825 m² (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 86.625 m³; Area of canvas = 99.825 m² (approx.)</span></div><br/>
        </div>
      </div>
`,
    "ex10.4": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #8C9EFF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #8C9EFF; padding-left: 15px; margin-top: 15px; background: rgba(140, 158, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #8C9EFF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #8C9EFF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(140, 158, 255, 0.05) !important; border-left: 4px solid #8C9EFF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #8C9EFF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #8C9EFF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #8C9EFF !important; font-weight: 700; }
        strong { color: #8C9EFF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #8C9EFF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(140, 158, 255, 0.05); color: #8C9EFF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="step"><i>Assume π = <span class='frac'><span class='num'>22</span><span class='den'>7</span></span>, unless stated otherwise.</i></div>

        <div class="question">1. Find the volume of a sphere whose radius is<br/>(i) 7 cm<br/>(ii) 0.63 m</div>
        <svg class="ex-img" viewBox="0 0 240 112"><circle cx="62" cy="50" r="40" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M22 50a40 11.2 0 0 1 80 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M22 50a40 11.2 0 0 0 80 0"/><circle cx="62" cy="50" r="2.2" fill="#fff"/><line x1="62" x2="102" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="62" y="104" fill="#8C9EFF" font-size="11.5" text-anchor="middle">(i) r = 7 cm</text><circle cx="178" cy="50" r="40" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M138 50a40 11.2 0 0 1 80 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M138 50a40 11.2 0 0 0 80 0"/><circle cx="178" cy="50" r="2.2" fill="#fff"/><line x1="178" x2="218" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="178" y="104" fill="#8C9EFF" font-size="11.5" text-anchor="middle">(ii) r = 0.63 m</text></svg>
        <div class="solution">
          <span class="subpart">(i) Radius = 7 cm</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 7 cm<br/>
          <span class="method">Volume of sphere = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 7 × 7 × 7<br/>
          = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × 22 × 49<br/>
          = <span class='frac'><span class='num'>4312</span><span class='den'>3</span></span><br/>
          = 1437.33 cm³ (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 1437.33 cm³ (approx.)</span></div><br/>
          <br/>
          <span class="subpart">(ii) Radius = 0.63 m</span><br/>
          <strong>Solution:</strong><br/>
          Radius (r) = 0.63 m<br/>
          <span class="method">Volume of sphere = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 0.63 × 0.63 × 0.63<br/>
          = 4 × 22 × 0.03 × 0.63 × 0.63<br/>
          = 2.64 × 0.3969<br/>
          = 1.047816 m³<br/>
          = 1.05 m³ (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 1.05 m³ (approx.)</span></div><br/>
        </div>

        <div class="question">2. Find the amount of water displaced by a solid spherical ball of diameter<br/>(i) 28 cm<br/>(ii) 0.21 m</div>
        <svg class="ex-img" viewBox="0 0 240 112"><circle cx="62" cy="50" r="40" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M22 50a40 11.2 0 0 1 80 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M22 50a40 11.2 0 0 0 80 0"/><circle cx="62" cy="50" r="2.2" fill="#fff"/><line x1="22" x2="102" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="62" y="104" fill="#8C9EFF" font-size="11.5" text-anchor="middle">(i) d = 28 cm</text><circle cx="178" cy="50" r="40" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M138 50a40 11.2 0 0 1 80 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M138 50a40 11.2 0 0 0 80 0"/><circle cx="178" cy="50" r="2.2" fill="#fff"/><line x1="138" x2="218" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="178" y="104" fill="#8C9EFF" font-size="11.5" text-anchor="middle">(ii) d = 0.21 m</text></svg>
        <div class="solution">
          <span class="subpart">(i) Diameter = 28 cm</span><br/>
          <strong>Solution:</strong><br/>
          Diameter = 28 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>28</span><span class='den'>2</span></span><br/>
          = 14 cm<br/>
          <span class="method">Water displaced = volume of ball = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 14 × 14 × 14<br/>
          = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × 22 × 2 × 14 × 14<br/>
          = <span class='frac'><span class='num'>34496</span><span class='den'>3</span></span><br/>
          = 11498.67 cm³ (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Water displaced = 11498.67 cm³ (approx.)</span></div><br/>
          <br/>
          <span class="subpart">(ii) Diameter = 0.21 m</span><br/>
          <strong>Solution:</strong><br/>
          Diameter = 0.21 m<br/>
          Radius (r) = <span class='frac'><span class='num'>0.21</span><span class='den'>2</span></span><br/>
          = 0.105 m<br/>
          <span class="method">Water displaced = volume of ball = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 0.105 × 0.105 × 0.105<br/>
          = 4 × 22 × 0.005 × 0.105 × 0.105<br/>
          = 0.44 × 0.011025<br/>
          = 0.004851 m³<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Water displaced = 0.004851 m³</span></div><br/>
        </div>

        <div class="question">3. The diameter of a metallic ball is 4.2 cm. What is the mass of the ball, if the density of the metal is 8.9 g per cm³?</div>
        <svg class="ex-img" viewBox="0 0 240 150"><circle cx="120" cy="68" r="58" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M62 68a58 16.24 0 0 1 116 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M62 68a58 16.24 0 0 0 116 0"/><circle cx="120" cy="68" r="2.2" fill="#fff"/><line x1="62" x2="178" y1="68" y2="68" stroke="#8C9EFF" stroke-width="1.6"/><text x="120" y="46.76" fill="#8C9EFF" font-size="12" text-anchor="middle">d = 4.2 cm</text><text x="120" y="144" fill="#fff" font-size="11.5" text-anchor="middle">Density 8.9 g per cm³</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Diameter = 4.2 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>4.2</span><span class='den'>2</span></span><br/>
          = 2.1 cm<br/>
          Density = 8.9 g per cm³<br/>
          <span class="method">Volume of sphere = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 2.1 × 2.1 × 2.1<br/>
          = 4 × 22 × 0.1 × 2.1 × 2.1<br/>
          = 8.8 × 4.41<br/>
          = 38.808 cm³<br/>
          <span class="method">Mass = Volume × Density:</span><br/>
          Mass = 38.808 × 8.9<br/>
          = 345.3912 g<br/>
          = 345.39 g (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Mass of the ball = 345.39 g (approx.)</span></div><br/>
        </div>

        <div class="question">4. The diameter of the moon is approximately one-fourth of the diameter of the earth. What fraction of the volume of the earth is the volume of the moon?</div>
        <svg class="ex-img" viewBox="0 0 240 148"><circle cx="70" cy="70" r="52" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M18 70a52 14.56 0 0 1 104 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M18 70a52 14.56 0 0 0 104 0"/><circle cx="70" cy="70" r="2.2" fill="#fff"/><circle cx="186" cy="70" r="13" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M173 70a13 3.64 0 0 1 26 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M173 70a13 3.64 0 0 0 26 0"/><circle cx="186" cy="70" r="2.2" fill="#fff"/><text x="70" y="140" fill="#fff" font-size="11.5" text-anchor="middle">Earth: d</text><text x="186" y="102" fill="#fff" font-size="11.5" text-anchor="middle">Moon: </text><text x="186" y="118" fill="#8C9EFF" font-size="11.5" text-anchor="middle">d ÷ 4</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let radius of the earth = r<br/>
          Radius of the moon = <span class='frac'><span class='num'>r</span><span class='den'>4</span></span><br/>
          <span class="method">Volume of sphere = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          Volume of earth = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³<br/>
          Volume of moon = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>π(<span class='frac'><span class='num'>r</span><span class='den'>4</span></span>)³<br/>
          = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>π × <span class='frac'><span class='num'>r³</span><span class='den'>64</span></span><br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>64</span></span> × <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³<br/>
          = <span class='frac'><span class='num'>1</span><span class='den'>64</span></span> × Volume of earth<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume of moon = <span class='frac'><span class='num'>1</span><span class='den'>64</span></span> of the volume of the earth</span></div><br/>
        </div>

        <div class="question">5. How many litres of milk can a hemispherical bowl of diameter 10.5 cm hold?</div>
        <svg class="ex-img" viewBox="0 0 240 156"><path fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2" d="M40 50a80 80 0 0 0 160 0"/><ellipse cx="120" cy="50" fill="rgba(140,158,255,0.18)" stroke="#fff" stroke-width="2" rx="80" ry="22.4"/><circle cx="120" cy="50" r="2.2" fill="#fff"/><line x1="120" x2="200" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="160" y="21.6" fill="#8C9EFF" font-size="12" text-anchor="middle">r = 5.25 cm</text><text x="120" y="149" fill="#fff" font-size="11.5" text-anchor="middle">Bowl of milk</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Diameter = 10.5 cm<br/>
          Radius (r) = <span class='frac'><span class='num'>10.5</span><span class='den'>2</span></span><br/>
          = 5.25 cm<br/>
          <span class="method">Volume of hemisphere = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 5.25 × 5.25 × 5.25<br/>
          = 2 × 22 × 0.25 × 5.25 × 5.25<br/>
          = 11 × 27.5625<br/>
          = 303.1875 cm³<br/>
          <span class="method">Converting to litres (1000 cm³ = 1 litre):</span><br/>
          Capacity = <span class='frac'><span class='num'>303.1875</span><span class='den'>1000</span></span> litre<br/>
          = 0.303 litre (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The bowl can hold 0.303 litre (approx.)</span></div><br/>
        </div>

        <div class="question">6. A hemispherical tank is made up of an iron sheet 1 cm thick. If the inner radius is 1 m, then find the volume of the iron used to make the tank.</div>
        <svg class="ex-img" viewBox="0 0 240 176"><path fill="rgba(140,158,255,0.35)" stroke="#fff" stroke-width="1.6" d="M36.2 50a83.8 83.8 0 0 0 167.6 0H200a80 80 0 0 1-160 0Z"/><ellipse cx="120" cy="50" fill="none" stroke="#fff" stroke-width="1.6" rx="83.8" ry="23.46"/><ellipse cx="120" cy="50" fill="rgba(140,158,255,0.12)" stroke="#fff" stroke-width="1.4" rx="80" ry="22.4"/><circle cx="120" cy="50" r="2.2" fill="#fff"/><line x1="120" x2="40" y1="50" y2="50" stroke="#8C9EFF" stroke-width="1.6"/><text x="80" y="20.54" fill="#8C9EFF" font-size="11.5" text-anchor="middle">inner r = 1 m</text><line x1="120" x2="203.8" y1="50" y2="50" stroke="#4FC3F7" stroke-width="1.6"/><text x="120" y="151.8" fill="#4FC3F7" font-size="11.5" text-anchor="middle">outer R = 1.01 m</text><text x="120" y="170" fill="#fff" font-size="10.5" text-anchor="middle">Sheet 1 cm thick (gap enlarged to be visible)</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Inner radius (r) = 1 m<br/>
          Thickness = 1 cm<br/>
          = 0.01 m<br/>
          Outer radius (R) = 1 + 0.01<br/>
          = 1.01 m<br/>
          <span class="method">Volume of iron = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span>π(R³ − r³):</span><br/>
          V = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × (1.01³ − 1³)<br/>
          = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × (1.030301 − 1)<br/>
          = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 0.030301<br/>
          = <span class='frac'><span class='num'>44 × 0.030301</span><span class='den'>21</span></span><br/>
          = <span class='frac'><span class='num'>1.333244</span><span class='den'>21</span></span><br/>
          = 0.06348 m³ (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume of iron = 0.06348 m³ (approx.)</span></div><br/>
        </div>

        <div class="question">7. Find the volume of a sphere whose surface area is 154 cm².</div>
        <svg class="ex-img" viewBox="0 0 240 150"><circle cx="120" cy="68" r="58" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M62 68a58 16.24 0 0 1 116 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M62 68a58 16.24 0 0 0 116 0"/><circle cx="120" cy="68" r="2.2" fill="#fff"/><line x1="120" x2="178" y1="68" y2="68" stroke="#8C9EFF" stroke-width="1.6"/><text x="149" y="46.76" fill="#8C9EFF" font-size="12" text-anchor="middle">r = ?</text><text x="120" y="144" fill="#fff" font-size="11.5" text-anchor="middle">Surface area = 154 cm²</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Surface area = 154 cm²<br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          4πr² = 154<br/>
          4 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × r² = 154<br/>
          <span class='frac'><span class='num'>88</span><span class='den'>7</span></span>r² = 154<br/>
          r² = <span class='frac'><span class='num'>154 × 7</span><span class='den'>88</span></span><br/>
          r² = 12.25<br/>
          r = √12.25<br/>
          r = 3.5 cm<br/>
          <span class="method">Volume of sphere = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 3.5 × 3.5 × 3.5<br/>
          = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × 22 × 0.5 × 3.5 × 3.5<br/>
          = <span class='frac'><span class='num'>539</span><span class='den'>3</span></span><br/>
          = 179.67 cm³ (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume = 179.67 cm³ (approx.)</span></div><br/>
        </div>

        <div class="question">8. A dome of a building is in the form of a hemisphere. From inside, it was white-washed at the cost of Rs 4989.60. If the cost of white-washing is Rs 20 per square metre, find the<br/>(i) inside surface area of the dome,<br/>(ii) volume of the air inside the dome.</div>
        <svg class="ex-img" viewBox="0 0 240 148"><path fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2" d="M48 84a72 72 0 0 1 144 0"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M48 84a72 20.16 0 0 1 144 0"/><path fill="none" stroke="#fff" stroke-width="2" d="M48 84a72 20.16 0 0 0 144 0"/><circle cx="120" cy="84" r="2.2" fill="#fff"/><line x1="120" x2="192" y1="84" y2="84" stroke="#8C9EFF" stroke-width="1.6"/><text x="156" y="119.16" fill="#8C9EFF" font-size="12" text-anchor="middle">r = ?</text><text x="120" y="140" fill="#fff" font-size="11.5" text-anchor="middle">Dome (inside white-washed)</text></svg>
        <div class="solution">
          <span class="subpart">(i) Inside surface area of the dome</span><br/>
          <strong>Solution:</strong><br/>
          Total cost = Rs 4989.60<br/>
          Rate = Rs 20 per m²<br/>
          <span class="method">Area = Total cost ÷ Rate:</span><br/>
          Area = <span class='frac'><span class='num'>4989.60</span><span class='den'>20</span></span><br/>
          = 249.48 m²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Inside surface area = 249.48 m²</span></div><br/>
          <br/>
          <span class="subpart">(ii) Volume of the air inside the dome</span><br/>
          <strong>Solution:</strong><br/>
          Inside surface area = 249.48 m²<br/>
          <span class="method">Curved surface area of hemisphere = 2πr²:</span><br/>
          2πr² = 249.48<br/>
          2 × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × r² = 249.48<br/>
          <span class='frac'><span class='num'>44</span><span class='den'>7</span></span>r² = 249.48<br/>
          r² = <span class='frac'><span class='num'>249.48 × 7</span><span class='den'>44</span></span><br/>
          r² = 39.69<br/>
          r = √39.69<br/>
          r = 6.3 m<br/>
          <span class="method">Volume of hemisphere = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>2</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 6.3 × 6.3 × 6.3<br/>
          = 2 × 22 × 0.3 × 6.3 × 6.3<br/>
          = 13.2 × 39.69<br/>
          = 523.908 m³<br/>
          = 523.9 m³ (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Volume of air = 523.9 m³ (approx.)</span></div><br/>
        </div>

        <div class="question">9. Twenty seven solid iron spheres, each of radius r and surface area S are melted to form a sphere with surface area S′. Find the<br/>(i) radius r′ of the new sphere,<br/>(ii) ratio of S and S′.</div>
        <svg class="ex-img" viewBox="0 0 240 122"><circle cx="18" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="31.5" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="45" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="58.5" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="72" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="85.5" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="99" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="112.5" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="126" cy="42" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="18" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="31.5" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="45" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="58.5" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="72" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="85.5" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="99" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="112.5" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="126" cy="64" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="18" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="31.5" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="45" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="58.5" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="72" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="85.5" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="99" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="112.5" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><circle cx="126" cy="86" r="8" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="1.2"/><text x="72" y="112" fill="#fff" font-size="11" text-anchor="middle">27 spheres, radius r</text><path stroke="#8C9EFF" stroke-width="2" d="M140 64h18"/><path fill="none" stroke="#8C9EFF" stroke-width="2" d="m154 59 6 5-6 5"/><circle cx="196" cy="64" r="31.2" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M164.8 64a31.2 8.74 0 0 1 62.4 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M164.8 64a31.2 8.74 0 0 0 62.4 0"/><circle cx="196" cy="64" r="2.2" fill="#fff"/><text x="196" y="112" fill="#8C9EFF" font-size="11" text-anchor="middle">r′ = ?</text></svg>
        <div class="solution">
          <span class="subpart">(i) Radius r′ of the new sphere</span><br/>
          <strong>Solution:</strong><br/>
          Number of spheres = 27<br/>
          Radius of each sphere = r<br/>
          <span class="method">Volume of new sphere = volume of 27 spheres:</span><br/>
          <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr′³ = 27 × <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³<br/>
          r′³ = 27r³<br/>
          r′³ = (3r)³<br/>
          r′ = 3r<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">r′ = 3r</span></div><br/>
          <br/>
          <span class="subpart">(ii) Ratio of S and S′</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Surface area of sphere = 4πr²:</span><br/>
          S = 4πr²<br/>
          S′ = 4π(3r)²<br/>
          = 4π × 9r²<br/>
          = 36πr²<br/>
          <span class="method">Ratio:</span><br/>
          S : S′ = 4πr² : 36πr²<br/>
          = 4 : 36<br/>
          = 1 : 9<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">S : S′ = 1 : 9</span></div><br/>
        </div>

        <div class="question">10. A capsule of medicine is in the shape of a sphere of diameter 3.5 mm. How much medicine (in mm³) is needed to fill this capsule?</div>
        <svg class="ex-img" viewBox="0 0 240 150"><circle cx="120" cy="68" r="58" fill="rgba(140,158,255,0.10)" stroke="#fff" stroke-width="2"/><path fill="none" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.2" d="M62 68a58 16.24 0 0 1 116 0"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M62 68a58 16.24 0 0 0 116 0"/><circle cx="120" cy="68" r="2.2" fill="#fff"/><line x1="62" x2="178" y1="68" y2="68" stroke="#8C9EFF" stroke-width="1.6"/><text x="120" y="46.76" fill="#8C9EFF" font-size="12" text-anchor="middle">d = 3.5 mm</text><text x="120" y="144" fill="#fff" font-size="11.5" text-anchor="middle">Spherical capsule</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Diameter = 3.5 mm<br/>
          Radius (r) = <span class='frac'><span class='num'>3.5</span><span class='den'>2</span></span><br/>
          = 1.75 mm<br/>
          <span class="method">Volume of sphere = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span>πr³:</span><br/>
          V = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × <span class='frac'><span class='num'>22</span><span class='den'>7</span></span> × 1.75 × 1.75 × 1.75<br/>
          = <span class='frac'><span class='num'>4</span><span class='den'>3</span></span> × 22 × 0.25 × 1.75 × 1.75<br/>
          = <span class='frac'><span class='num'>67.375</span><span class='den'>3</span></span><br/>
          = 22.46 mm³ (approx.)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Medicine needed = 22.46 mm³ (approx.)</span></div><br/>
        </div>
      </div>
`,
  },
};
