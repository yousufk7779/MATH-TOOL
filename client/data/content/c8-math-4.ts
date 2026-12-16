import { ChapterContent } from "../types";

export const c8Math4: ChapterContent = {
  id: "c8-math-4",
  number: 4,
  title: "Practical Geometry",
  introduction:
    "In this chapter, we explore practical geometry and the systematic construction of quadrilaterals using a ruler and a pair of compasses. We learn why five independent measurements are necessary to determine a unique quadrilateral, how to draw accurate rough sketches, and step-by-step techniques to construct quadrilaterals given four sides and one diagonal.",
  definitions: [
    {
      term: "Unique Quadrilateral",
      description:
        "A quadrilateral whose size, shape, and angles are rigidly fixed by a specific set of 5 independent measurements.",
    },
    {
      term: "Rough Sketch",
      description:
        "A preliminary freehand diagram labeled with given dimensions that serves as a visual guide before executing the actual compass construction.",
    },
    {
      term: "Diagonal",
      description:
        "A straight line segment joining two non-consecutive vertices of a polygon, which divides a quadrilateral into two constructible triangles.",
    },
    {
      term: "Triangulation",
      description:
        "The geometric principle of splitting a polygon into triangles to facilitate step-by-step compass and straightedge construction.",
    },
  ],
  keyPoints: [
    "A quadrilateral has 10 elements: 4 sides, 4 angles, and 2 diagonals.",
    "A minimum of 5 independent measurements are required to construct a unique quadrilateral.",
    "Four sides alone are not enough because hinges can flex into infinitely many shapes; a 5th measurement fixes the quadrilateral rigidly.",
    "Case I: When four sides and one diagonal are given, construct the base triangle first using SSS, then locate the fourth vertex using intersecting arcs.",
    "Opposite sides of a parallelogram are equal: ME = OR and MO = RE.",
    "All four sides of a rhombus are equal: BE = ES = ST = TB.",
  ],
  formulas: [],
  crux: [],
  exercises: [
    {
      id: "ex4-1",
      name: "Exercise 4.1",
      questions: [],
    },
  ],
  mcqs: [
  {
    "id": "c8-m4-q1",
    "question": "How many independent measurements are required to construct a unique quadrilateral?",
    "options": [
      "A):   3",
      "B):   4",
      "C):   5",
      "D):   6"
    ],
    "correctAnswer": "C",
    "explanation": "Five independent measurements are needed to construct a unique quadrilateral."
  },
  {
    "id": "c8-m4-q2",
    "question": "Can a quadrilateral ABCD be constructed if only the lengths of its four sides are given?",
    "options": [
      "A):   No, a fifth measurement (diagonal or angle) is required",
      "B):   Yes, always",
      "C):   Yes, if all sides are equal",
      "D):   Yes, if opposite sides are equal"
    ],
    "correctAnswer": "A",
    "explanation": "Four sides do not fix the angles, so a diagonal or an angle is also needed."
  },
  {
    "id": "c8-m4-q3",
    "question": "To construct a unique parallelogram, what is the minimum number of measurements needed?",
    "options": [
      "A):   2",
      "B):   4",
      "C):   3",
      "D):   5"
    ],
    "correctAnswer": "C",
    "explanation": "Two adjacent sides and one diagonal (or the included angle) are enough."
  },
  {
    "id": "c8-m4-q4",
    "question": "To construct a unique square, how many measurements are required?",
    "options": [
      "A):   1",
      "B):   2",
      "C):   3",
      "D):   4"
    ],
    "correctAnswer": "A",
    "explanation": "All sides of a square are equal and all angles are 90°, so one side is enough."
  },
  {
    "id": "c8-m4-q5",
    "question": "To construct a rhombus uniquely, what minimum measurements are sufficient?",
    "options": [
      "A):   1 side only",
      "B):   1 side and 1 diagonal (or both diagonals)",
      "C):   All 4 sides",
      "D):   3 angles"
    ],
    "correctAnswer": "B",
    "explanation": "All sides of a rhombus are equal, so one side and one diagonal are enough."
  },
  {
    "id": "c8-m4-q6",
    "question": "In quadrilateral ABCD, if AB = 4 cm, BC = 5 cm, and diagonal AC = 10 cm, can triangle ABC be constructed?",
    "options": [
      "A):   Yes, by SSS criterion",
      "B):   No, because AB + BC < AC (triangle inequality violated)",
      "C):   Yes, because all lengths are positive",
      "D):   Cannot be determined"
    ],
    "correctAnswer": "B",
    "explanation": "AB + BC = 9 cm is less than AC = 10 cm, so the triangle cannot be made."
  },
  {
    "id": "c8-m4-q7",
    "question": "When four sides and one diagonal are given, the quadrilateral is constructed by dividing it into:",
    "options": [
      "A):   Two triangles",
      "B):   Three triangles",
      "C):   Two rectangles",
      "D):   Four squares"
    ],
    "correctAnswer": "A",
    "explanation": "A diagonal splits the quadrilateral into two triangles, each made by SSS."
  },
  {
    "id": "c8-m4-q8",
    "question": "To construct a unique rectangle, what measurements are needed?",
    "options": [
      "A):   1 side",
      "B):   2 adjacent sides (length and breadth)",
      "C):   4 sides",
      "D):   3 angles"
    ],
    "correctAnswer": "B",
    "explanation": "Opposite sides are equal and all angles are 90°, so length and breadth suffice."
  },
  {
    "id": "c8-m4-q9",
    "question": "If two diagonals and three sides of a quadrilateral are given, which case of construction does it belong to?",
    "options": [
      "A):   Case I",
      "B):   Case II",
      "C):   Case III",
      "D):   Case IV"
    ],
    "correctAnswer": "B",
    "explanation": "Case II is the construction when two diagonals and three sides are given."
  },
  {
    "id": "c8-m4-q10",
    "question": "Before starting any geometric construction with ruler and compass, the first essential step is to:",
    "options": [
      "A):   Draw a rough sketch with labeled measurements",
      "B):   Sharpen both ends of the pencil",
      "C):   Draw a 90° angle",
      "D):   Draw a circle of radius 5 cm"
    ],
    "correctAnswer": "A",
    "explanation": "A rough sketch with the given measurements shows which triangle to construct first."
  },
  {
    "id": "c8-m4-q11",
    "question": "In constructing a rhombus whose two diagonals d₁ and d₂ are given, what property of its diagonals is used?",
    "options": [
      "A):   Diagonals are parallel",
      "B):   Diagonals are equal",
      "C):   Diagonals are perpendicular bisectors of each other",
      "D):   Diagonals are tangent to sides"
    ],
    "correctAnswer": "C",
    "explanation": "The diagonals of a rhombus bisect each other at right angles."
  },
  {
    "id": "c8-m4-q12",
    "question": "A quadrilateral has a total of how many parts (elements)?",
    "options": [
      "A):   6 parts",
      "B):   8 parts",
      "C):   10 parts",
      "D):   12 parts"
    ],
    "correctAnswer": "C",
    "explanation": "A quadrilateral has 4 sides, 4 angles and 2 diagonals, which is 10 elements."
  },
  {
    "id": "c8-m4-q13",
    "question": "Quadrilateral MORE has OR = 6 cm, RE = 4.5 cm, EO = 7.5 cm, ME = OR and MO = RE. What type of quadrilateral is it?",
    "options": [
      "A):   Rhombus",
      "B):   Kite",
      "C):   Parallelogram",
      "D):   Square"
    ],
    "correctAnswer": "C",
    "explanation": "Both pairs of opposite sides are equal, so MORE is a parallelogram."
  },
  {
    "id": "c8-m4-q14",
    "question": "In rhombus BEST with BE = 4.5 cm and ET = 6 cm, the length of side ST is:",
    "options": [
      "A):   6 cm",
      "B):   4.5 cm",
      "C):   3 cm",
      "D):   9 cm"
    ],
    "correctAnswer": "B",
    "explanation": "All sides of a rhombus are equal, so ST = BE = 4.5 cm."
  },
  {
    "id": "c8-m4-q15",
    "question": "When three sides and two included angles are given, what is the first step of construction?",
    "options": [
      "A):   Draw any diagonal",
      "B):   Draw the side that lies between the two given angles",
      "C):   Construct a circle",
      "D):   Draw the angle bisector"
    ],
    "correctAnswer": "B",
    "explanation": "The two given angles are made at the ends of this side, so it is drawn first."
  },
  {
    "id": "c8-m4-q16",
    "question": "Which instrument is used to draw arcs and circles in a construction?",
    "options": [
      "A):   Protractor",
      "B):   Ruler",
      "C):   Set square",
      "D):   Compasses"
    ],
    "correctAnswer": "D",
    "explanation": "Compasses are used to draw arcs and circles."
  },
  {
    "id": "c8-m4-q17",
    "question": "What is the angle between the two diagonals of a square?",
    "options": [
      "A):   45°",
      "B):   60°",
      "C):   180°",
      "D):   90°"
    ],
    "correctAnswer": "D",
    "explanation": "The diagonals of a square are perpendicular bisectors of each other."
  },
  {
    "id": "c8-m4-q18",
    "question": "Each angle of a rectangle measures:",
    "options": [
      "A):   90°",
      "B):   60°",
      "C):   45°",
      "D):   180°"
    ],
    "correctAnswer": "A",
    "explanation": "All four angles of a rectangle are right angles (90°)."
  },
  {
    "id": "c8-m4-q19",
    "question": "How many diagonals does a quadrilateral have?",
    "options": [
      "A):   4",
      "B):   1",
      "C):   3",
      "D):   2"
    ],
    "correctAnswer": "D",
    "explanation": "A quadrilateral has 2 diagonals, each joining a pair of opposite vertices."
  },
  {
    "id": "c8-m4-q20",
    "question": "In parallelogram ABCD, AB = 6 cm. What is the length of CD?",
    "options": [
      "A):   3 cm",
      "B):   12 cm",
      "C):   9 cm",
      "D):   6 cm"
    ],
    "correctAnswer": "D",
    "explanation": "Opposite sides of a parallelogram are equal, so CD = AB = 6 cm."
  }
],
  summary: [
    "Five independent measurements are required to determine a unique quadrilateral.",
    "Always draw a rough sketch and choose a suitable base triangle to construct first.",
    "Compass arcs drawn from two known vertices pinpoint the position of the unknown vertex.",
    "Special quadrilaterals like squares, rectangles, and rhombuses require fewer measurements due to inherent geometric symmetry.",
  ],
  isHtmlView: true,
  htmlOverview: "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(38, 46, 36, 0.75); border: 1.5px solid rgba(0, 201, 167, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00C9A7; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00C9A7 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 201, 167, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00C9A7 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #A0E3D4; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #A0E3D4 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00C9A7 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 201, 167, 0.15); border: 1px solid #00C9A7; color: #A0E3D4; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 201, 167, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 8px; text-align: center !important; line-height: 1.6; }\n  .dt th { background: rgba(0, 201, 167, 0.2); color: #A0E3D4; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Constructing a Unique Quadrilateral</div><div class=\"th\">A quadrilateral has <b>10 elements</b>: 4 sides, 4 angles and 2 diagonals.</div><div class=\"th\">To construct a unique quadrilateral, <b>5 independent measurements</b> are needed.</div><div class=\"sec\">Why four sides are not enough</div><div class=\"th\">Four sticks joined at their ends can be pushed into many different shapes. A fifth measurement, such as a diagonal or an angle, fixes the shape.</div><div class=\"sec\">Why five measurements are enough</div><div class=\"th\">A diagonal divides a quadrilateral into <b>two triangles</b>. The first triangle needs 3 measurements. The fourth vertex then needs 2 more, so 3 + 2 = 5.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Cases of Construction</div><div class=\"sec\">Case I: Four sides and one diagonal</div><div class=\"th\">Construct one triangle with the diagonal <span class=\"nb\">(SSS).</span> Then find the fourth vertex with two arcs.</div><div class=\"sec\">Case II: Two diagonals and three sides</div><div class=\"th\">Construct a triangle with one diagonal and two sides. Use the second diagonal and the third side to find the fourth vertex.</div><div class=\"sec\">Case III: Two adjacent sides and three angles</div><div class=\"th\">Draw one side and make the angles at its ends. Cut off the adjacent side and make the third angle there.</div><div class=\"sec\">Case IV: Three sides and two included angles</div><div class=\"th\">Draw the side between the two angles. Make both angles and cut off the other two sides on the rays.</div><div class=\"sec\">Case V: Special quadrilaterals</div><div class=\"th\">In a square, rhombus or rectangle, the special properties give the other measurements.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Rules for a Good Construction</div><div class=\"sec\">(a) Draw a rough sketch first</div><div class=\"th\">Name the vertices in order and write the given lengths on the sketch. It shows which triangle to construct first.</div><div class=\"sec\">(b) Choose the base</div><div class=\"th\">Choose a side or a diagonal that belongs to a triangle whose three sides are known.</div><div class=\"sec\">(c) Draw the arcs carefully</div><div class=\"th\">To find a vertex, draw two arcs from two fixed points with the given lengths as radii. The vertex is the point where the arcs meet.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Measurements Needed for Special Quadrilaterals</div><div class=\"sec\">Parallelogram</div><div class=\"th\">Two adjacent sides and one diagonal (or the included angle), because opposite sides are equal (AB = CD and BC = AD).</div><div class=\"sec\">Rhombus</div><div class=\"th\">One side and one diagonal (or both diagonals), because all four sides are equal.</div><div class=\"sec\">Rectangle</div><div class=\"th\">Length and breadth, because opposite sides are equal and each angle is 90°.</div><div class=\"sec\">Square</div><div class=\"th\">One side or one diagonal, because all sides are equal and each angle is 90°.</div></div>\n</div>",
  htmlExercises: {
    "ex4-1": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(38, 46, 36, 0.75); border: 1.5px solid rgba(0, 201, 167, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00C9A7; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00C9A7 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 201, 167, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00C9A7 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #A0E3D4; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #A0E3D4 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00C9A7 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 201, 167, 0.15); border: 1px solid #00C9A7; color: #A0E3D4; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 201, 167, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 8px; text-align: center !important; line-height: 1.6; }\n  .dt th { background: rgba(0, 201, 167, 0.2); color: #A0E3D4; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Construct the following quadrilaterals:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Quadrilateral ABCD<br><span class=\"nb\">AB = 4.5 cm,</span> <span class=\"nb\">BC = 5.5 cm,</span> <span class=\"nb\">CD = 4 cm,</span> <span class=\"nb\">AD = 6 cm,</span> <span class=\"nb\">AC = 7 cm</span></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"sec\">Rough sketch</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 249.3\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"58.3,54 54,195.3 226.8,195.3 246,71.1\"/><line x1=\"58.3\" x2=\"54\" y1=\"54\" y2=\"195.3\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"54\" x2=\"226.8\" y1=\"195.3\" y2=\"195.3\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"226.8\" x2=\"246\" y1=\"195.3\" y2=\"71.1\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"246\" x2=\"58.3\" y1=\"71.1\" y2=\"54\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"58.3\" x2=\"226.8\" y1=\"54\" y2=\"195.3\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><text x=\"28.8\" y=\"128.5\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"140.4\" y=\"213\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">5.5 cm</text><text x=\"258.7\" y=\"141.4\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4 cm</text><text x=\"153.3\" y=\"54.3\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"128.7\" y=\"145.9\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7 cm</text><text x=\"46.9\" y=\"50.2\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">A</text><text x=\"41.8\" y=\"208.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"238.4\" y=\"209.5\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">C</text><text x=\"259\" y=\"69.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">D</text></svg><div class=\"diagram-caption\">Rough sketch of ABCD</div></div><div class=\"sec\">Step 1: Construct ΔABC</div><div>Draw BC = 5.5 cm.</div><div>With B as centre and radius 4.5 cm, draw an arc above BC.</div><div>With C as centre and radius 7 cm, draw an arc cutting the first arc at A.</div><div>Join AB and AC.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 265\"><line x1=\"58.8\" x2=\"54\" y1=\"54\" y2=\"211\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"246\" y1=\"211\" y2=\"211\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"58.8\" x2=\"246\" y1=\"54\" y2=\"211\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M91.3 58.4a157 157 0 0 0-65.3-2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M85.6 26.6a244 244 0 0 0-49.1 58.6\"/><text x=\"29\" y=\"136.4\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"228.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">5.5 cm</text><text x=\"138.5\" y=\"153.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7 cm</text><circle cx=\"58.8\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"54\" cy=\"211\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"211\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"48.7\" y=\"42.8\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">A</text><text x=\"38.4\" y=\"228.1\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"264.5\" y=\"223.5\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">C</text></svg><div class=\"diagram-caption\">ΔABC</div></div><div class=\"sec\">Step 2: Draw an arc for D</div><div>With A as centre and radius 6 cm, draw an arc on the side of AC opposite to B.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 249.3\"><line x1=\"58.3\" x2=\"54\" y1=\"54\" y2=\"195.3\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"226.8\" y1=\"195.3\" y2=\"195.3\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"58.3\" x2=\"226.8\" y1=\"54\" y2=\"195.3\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M87.6 58a141 141 0 0 0-58.8-1.8\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M82.5 29.4a220 220 0 0 0-44.2 52.7\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M241 100.3a189 189 0 0 0 5.4-58.8\"/><text x=\"28.8\" y=\"128.5\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"140.4\" y=\"213\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">5.5 cm</text><text x=\"128.7\" y=\"145.9\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7 cm</text><circle cx=\"58.3\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"54\" cy=\"195.3\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"226.8\" cy=\"195.3\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"43.1\" y=\"46.9\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">A</text><text x=\"37.8\" y=\"211.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"242.2\" y=\"212.6\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">C</text></svg><div class=\"diagram-caption\">Arc of radius 6 cm from A</div></div><div class=\"sec\">Step 3: Find D</div><div>With C as centre and radius 4 cm, draw an arc cutting the previous arc at D.</div><div>Join AD and CD.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 249.3\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"58.3,54 54,195.3 226.8,195.3 246,71.1\"/><line x1=\"58.3\" x2=\"226.8\" y1=\"54\" y2=\"195.3\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"58.3\" x2=\"54\" y1=\"54\" y2=\"195.3\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"226.8\" y1=\"195.3\" y2=\"195.3\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"226.8\" x2=\"246\" y1=\"195.3\" y2=\"71.1\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"58.3\" y1=\"71.1\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M87.6 58a141 141 0 0 0-58.8-1.8\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M82.5 29.4a220 220 0 0 0-44.2 52.7\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M241 100.3a189 189 0 0 0 5.4-58.8\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M271.4 77.8a126 126 0 0 0-51.6-8\"/><text x=\"28.8\" y=\"128.5\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"140.4\" y=\"213\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">5.5 cm</text><text x=\"258.7\" y=\"141.4\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4 cm</text><text x=\"153.3\" y=\"54.3\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"128.7\" y=\"145.9\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7 cm</text><circle cx=\"58.3\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"54\" cy=\"195.3\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"226.8\" cy=\"195.3\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"71.1\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"43.1\" y=\"46.9\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">A</text><text x=\"37.8\" y=\"211.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"242.2\" y=\"212.6\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">C</text><text x=\"263.3\" y=\"66.8\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">D</text></svg><div class=\"diagram-caption\">Quadrilateral ABCD</div></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">ABCD is the required quadrilateral.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Quadrilateral JUMP<br><span class=\"nb\">JU = 3.5 cm,</span> <span class=\"nb\">UM = 4 cm,</span> <span class=\"nb\">MP = 5 cm,</span> <span class=\"nb\">PJ = 4.5 cm,</span> <span class=\"nb\">PU = 6.5 cm</span></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"sec\">Rough sketch</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 266.9\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"168.2,54 246,122.1 170.4,212.9 54,122.1\"/><line x1=\"168.2\" x2=\"246\" y1=\"54\" y2=\"122.1\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"246\" x2=\"170.4\" y1=\"122.1\" y2=\"212.9\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"170.4\" x2=\"54\" y1=\"212.9\" y2=\"122.1\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"54\" x2=\"168.2\" y1=\"122.1\" y2=\"54\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"54\" x2=\"246\" y1=\"122.1\" y2=\"122.1\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><text x=\"225.1\" y=\"72.1\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">3.5 cm</text><text x=\"225.6\" y=\"186.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4 cm</text><text x=\"98.3\" y=\"190\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">5 cm</text><text x=\"97.1\" y=\"69.2\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"138.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6.5 cm</text><text x=\"169.9\" y=\"45.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">J</text><text x=\"261\" y=\"126.4\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">U</text><text x=\"172.3\" y=\"232\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">M</text><text x=\"39\" y=\"126.6\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">P</text></svg><div class=\"diagram-caption\">Rough sketch of JUMP</div></div><div class=\"sec\">Step 1: Construct ΔPUJ</div><div>Draw PU = 6.5 cm.</div><div>With P as centre and radius 4.5 cm, draw an arc above PU.</div><div>With U as centre and radius 3.5 cm, draw an arc cutting the first arc at J.</div><div>Join PJ and UJ.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 176.1\"><line x1=\"168.2\" x2=\"246\" y1=\"54\" y2=\"122.1\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"168.2\" y1=\"122.1\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"246\" y1=\"122.1\" y2=\"122.1\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M179.8 79.2a133 133 0 0 0-28.3-47.5\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M188.4 36.2a103.4 103.4 0 0 0-35.2 40.3\"/><text x=\"225.1\" y=\"72.1\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">3.5 cm</text><text x=\"97.1\" y=\"69.2\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"114.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6.5 cm</text><circle cx=\"54\" cy=\"122.1\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"122.1\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"168.2\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"34.5\" y=\"131.4\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">P</text><text x=\"265.4\" y=\"132\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">U</text><text x=\"173.3\" y=\"40.9\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">J</text></svg><div class=\"diagram-caption\">ΔPUJ</div></div><div class=\"sec\">Step 2: Find M</div><div>With P as centre and radius 5 cm, draw an arc below PU.</div><div>With U as centre and radius 4 cm, draw an arc cutting it at M.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 266.9\"><line x1=\"168.2\" x2=\"246\" y1=\"54\" y2=\"122.1\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"168.2\" y1=\"122.1\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"246\" y1=\"122.1\" y2=\"122.1\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M179.8 79.2a133 133 0 0 0-28.3-47.5\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M188.4 36.2a103.4 103.4 0 0 0-35.2 40.3\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M149 235.1a148 148 0 0 0 37.8-48.4\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M150.7 191.9a118 118 0 0 0 44 36.6\"/><text x=\"225.1\" y=\"72.1\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">3.5 cm</text><text x=\"97.1\" y=\"69.2\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"138.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6.5 cm</text><circle cx=\"54\" cy=\"122.1\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"122.1\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"168.2\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"170.5\" y=\"40.4\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">J</text><text x=\"266\" y=\"126.1\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">U</text><text x=\"173\" y=\"237\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">M</text><text x=\"34\" y=\"126.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">P</text></svg><div class=\"diagram-caption\">The two arcs meet at M</div></div><div class=\"sec\">Step 3: Complete the figure</div><div>Join PM and UM.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 266.9\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"168.2,54 246,122.1 170.4,212.9 54,122.1\"/><line x1=\"54\" x2=\"246\" y1=\"122.1\" y2=\"122.1\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"168.2\" x2=\"246\" y1=\"54\" y2=\"122.1\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"170.4\" y1=\"122.1\" y2=\"212.9\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"170.4\" x2=\"54\" y1=\"212.9\" y2=\"122.1\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"168.2\" y1=\"122.1\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M179.8 79.2a133 133 0 0 0-28.3-47.5\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M188.4 36.2a103.4 103.4 0 0 0-35.2 40.3\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M149 235.1a148 148 0 0 0 37.8-48.4\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M150.7 191.9a118 118 0 0 0 44 36.6\"/><text x=\"225.1\" y=\"72.1\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">3.5 cm</text><text x=\"225.6\" y=\"186.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4 cm</text><text x=\"98.3\" y=\"190\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">5 cm</text><text x=\"97.1\" y=\"69.2\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"138.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6.5 cm</text><circle cx=\"168.2\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"122.1\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"170.4\" cy=\"212.9\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"54\" cy=\"122.1\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"170.5\" y=\"40.4\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">J</text><text x=\"266\" y=\"126.1\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">U</text><text x=\"173\" y=\"237\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">M</text><text x=\"34\" y=\"126.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">P</text></svg><div class=\"diagram-caption\">Quadrilateral JUMP</div></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">JUMP is the required quadrilateral.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Parallelogram MORE<br>OR = 6 cm, RE = 4.5 cm, EO = 7.5 cm</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div>ME = OR  (Opposite sides of a parallelogram are equal)</div><div>∴ ME = 6 cm</div><div>MO = RE  (Opposite sides of a parallelogram are equal)</div><div>∴ MO = 4.5 cm</div><div class=\"sec\">Rough sketch</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 252\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"54,54 54,198 246,198 246,54\"/><line x1=\"54\" x2=\"54\" y1=\"54\" y2=\"198\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"54\" x2=\"246\" y1=\"198\" y2=\"198\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"246\" x2=\"246\" y1=\"198\" y2=\"54\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"246\" x2=\"54\" y1=\"54\" y2=\"54\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"246\" x2=\"54\" y1=\"54\" y2=\"198\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><text x=\"150\" y=\"215.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"273.4\" y=\"130.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"45.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"26.6\" y=\"130.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"165.8\" y=\"151.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7.5 cm</text><text x=\"42\" y=\"50.8\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">M</text><text x=\"42\" y=\"211.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">O</text><text x=\"258\" y=\"211.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">R</text><text x=\"258\" y=\"50.9\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text></svg><div class=\"diagram-caption\">Rough sketch of MORE</div></div><div class=\"sec\">Step 1: Construct ΔORE</div><div>Draw OR = 6 cm.</div><div>With O as centre and radius 7.5 cm, draw an arc above OR.</div><div>With R as centre and radius 4.5 cm, draw an arc cutting the first arc at E.</div><div>Join OE and RE.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 252\"><line x1=\"54\" x2=\"246\" y1=\"198\" y2=\"198\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"246\" y1=\"198\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"54\" y1=\"54\" y2=\"198\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M266.2 85.8a240 240 0 0 0-45.1-60.1\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M280.8 58.3a144 144 0 0 0-69.6 0\"/><text x=\"150\" y=\"215.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"273.4\" y=\"130.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"165.8\" y=\"151.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7.5 cm</text><circle cx=\"54\" cy=\"198\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"198\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"35.3\" y=\"209.9\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">O</text><text x=\"262\" y=\"214.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">R</text><text x=\"257.1\" y=\"43.4\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text></svg><div class=\"diagram-caption\">ΔORE</div></div><div class=\"sec\">Step 2: Find M</div><div>With O as centre and radius 4.5 cm, draw an arc on the side of OE opposite to R.</div><div>With E as centre and radius 6 cm, draw an arc cutting it at M.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 252\"><line x1=\"54\" x2=\"246\" y1=\"198\" y2=\"198\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"246\" y1=\"198\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"54\" y1=\"54\" y2=\"198\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M266.2 85.8a240 240 0 0 0-45.1-60.1\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M280.8 58.3a144 144 0 0 0-69.6 0\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M81.5 56.6a144 144 0 0 0-55 0\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M58.2 14.1a192 192 0 0 0 0 79.8\"/><text x=\"150\" y=\"215.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"273.4\" y=\"130.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"165.8\" y=\"151.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7.5 cm</text><circle cx=\"54\" cy=\"198\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"198\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"38\" y=\"47.8\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">M</text><text x=\"38\" y=\"214.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">O</text><text x=\"262\" y=\"214.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">R</text><text x=\"262\" y=\"47.9\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text></svg><div class=\"diagram-caption\">The two arcs meet at M</div></div><div class=\"sec\">Step 3: Complete the figure</div><div>Join OM and EM.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 252\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"54,54 54,198 246,198 246,54\"/><line x1=\"246\" x2=\"54\" y1=\"54\" y2=\"198\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"54\" x2=\"54\" y1=\"54\" y2=\"198\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"246\" y1=\"198\" y2=\"198\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"246\" y1=\"198\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"54\" y1=\"54\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M266.2 85.8a240 240 0 0 0-45.1-60.1\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M280.8 58.3a144 144 0 0 0-69.6 0\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M81.5 56.6a144 144 0 0 0-55 0\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M58.2 14.1a192 192 0 0 0 0 79.8\"/><text x=\"150\" y=\"215.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"273.4\" y=\"130.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"45.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"26.6\" y=\"130.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"165.8\" y=\"151.8\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">7.5 cm</text><circle cx=\"54\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"54\" cy=\"198\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"198\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"38\" y=\"47.8\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">M</text><text x=\"38\" y=\"214.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">O</text><text x=\"262\" y=\"214.7\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">R</text><text x=\"262\" y=\"47.9\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text></svg><div class=\"diagram-caption\">Parallelogram MORE</div></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">MORE is the required parallelogram.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Rhombus BEST<br>BE = 4.5 cm, ET = 6 cm</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div><span class=\"method\">All sides of a rhombus are equal:</span></div><div>ES = 4.5 cm, ST = 4.5 cm and TB = 4.5 cm</div><div class=\"sec\">Rough sketch</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 278\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"150,54 74,139 150,224 226,139\"/><line x1=\"150\" x2=\"74\" y1=\"54\" y2=\"139\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"74\" x2=\"150\" y1=\"139\" y2=\"224\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"150\" x2=\"226\" y1=\"224\" y2=\"139\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"226\" x2=\"150\" y1=\"139\" y2=\"54\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"74\" x2=\"226\" y1=\"139\" y2=\"139\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><text x=\"91.6\" y=\"83\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"91.6\" y=\"204.5\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"208.4\" y=\"204.5\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"208.4\" y=\"83\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"131.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><text x=\"150\" y=\"45.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"59\" y=\"144.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text><text x=\"150\" y=\"243.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">S</text><text x=\"241\" y=\"144.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">T</text></svg><div class=\"diagram-caption\">Rough sketch of BEST</div></div><div class=\"sec\">Step 1: Construct ΔBET</div><div>Draw ET = 6 cm.</div><div>With E as centre and radius 4.5 cm, draw an arc above ET.</div><div>With T as centre and radius 4.5 cm, draw an arc cutting the first arc at B.</div><div>Join EB and TB.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 215.3\"><line x1=\"150\" x2=\"54\" y1=\"54\" y2=\"161.3\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"246\" x2=\"150\" y1=\"161.3\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"54\" x2=\"246\" y1=\"161.3\" y2=\"161.3\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M170.2 76.3a144 144 0 0 0-44.6-39.9\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M174.4 36.4a144 144 0 0 0-44.6 39.9\"/><text x=\"81.6\" y=\"94.1\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"218.4\" y=\"94.1\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"154.1\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><circle cx=\"150\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"54\" cy=\"161.3\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"246\" cy=\"161.3\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"150\" y=\"40.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"35.3\" y=\"173.2\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text><text x=\"264.7\" y=\"173.2\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">T</text></svg><div class=\"diagram-caption\">ΔBET</div></div><div class=\"sec\">Step 2: Find S</div><div>With E as centre and radius 4.5 cm, draw an arc below ET.</div><div>With T as centre and radius 4.5 cm, draw an arc cutting it at S.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 278\"><line x1=\"150\" x2=\"74\" y1=\"54\" y2=\"139\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"226\" x2=\"150\" y1=\"139\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"74\" x2=\"226\" y1=\"139\" y2=\"139\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M166 71.7a114 114 0 0 0-35.3-31.6\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M169.3 40.1A114 114 0 0 0 134 71.7\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M130.7 237.9a114 114 0 0 0 35.3-31.6\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M134 206.3a114 114 0 0 0 35.3 31.6\"/><text x=\"91.6\" y=\"83\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"208.4\" y=\"83\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"131.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><circle cx=\"150\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"74\" cy=\"139\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"226\" cy=\"139\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"150\" y=\"40.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"54\" y=\"144.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text><text x=\"150\" y=\"248.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">S</text><text x=\"246\" y=\"144.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">T</text></svg><div class=\"diagram-caption\">The two arcs meet at S</div></div><div class=\"sec\">Step 3: Complete the figure</div><div>Join ES and TS.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 278\"><polygon fill=\"rgba(0, 201, 167, 0.14)\" points=\"150,54 74,139 150,224 226,139\"/><line x1=\"74\" x2=\"226\" y1=\"139\" y2=\"139\" stroke=\"#A0E3D4\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><line x1=\"150\" x2=\"74\" y1=\"54\" y2=\"139\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"74\" x2=\"150\" y1=\"139\" y2=\"224\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"150\" x2=\"226\" y1=\"224\" y2=\"139\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><line x1=\"226\" x2=\"150\" y1=\"139\" y2=\"54\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"2\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M166 71.7a114 114 0 0 0-35.3-31.6\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M169.3 40.1A114 114 0 0 0 134 71.7\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M130.7 237.9a114 114 0 0 0 35.3-31.6\"/><path fill=\"none\" stroke=\"#A0E3D4\" stroke-width=\"1.8\" d=\"M134 206.3a114 114 0 0 0 35.3 31.6\"/><text x=\"91.6\" y=\"83\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"91.6\" y=\"204.5\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"208.4\" y=\"204.5\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"208.4\" y=\"83\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">4.5 cm</text><text x=\"150\" y=\"131.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">6 cm</text><circle cx=\"150\" cy=\"54\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"74\" cy=\"139\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"150\" cy=\"224\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><circle cx=\"226\" cy=\"139\" r=\"4\" fill=\"#00C9A7\" stroke=\"#FFF\" stroke-width=\"1.2\"/><text x=\"150\" y=\"40.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">B</text><text x=\"54\" y=\"144.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">E</text><text x=\"150\" y=\"248.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">S</text><text x=\"246\" y=\"144.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">T</text></svg><div class=\"diagram-caption\">Rhombus BEST</div></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">BEST is the required rhombus.</span></div></div></div></div>\n</div>",
  },
};
