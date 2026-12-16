import { ChapterContent } from "../chapterContent";

export const c9Math11: ChapterContent = {
  id: "c9-math-11",
  number: 11,
  title: "Statistics",
  introduction:
    "In this chapter, we explore the collection, presentation, analysis, and interpretation of numerical data.",
  exercises: [
    { id: "ex11.1", name: "Ex 11.1", questions: [] },
  ],
  examples: [],
  theorems: [],
  mcqs: [
    {
      id: "m1",
      question:
        "The range of the data: 25, 18, 20, 22, 16, 6, 17, 15, 12, 30, 32, 10, 19, 8, 11, 20 is:",
      options: ["10", "15", "18", "26"],
      correctAnswer: "D",

      explanation: "Range = highest − lowest = 32 − 6 = 26.",
    },
    {
      id: "m2",
      question:
        "In a frequency distribution, the mid value of a class is 10 and the width of the class is 6. The lower limit of the class is:",
      options: ["6", "7", "8", "12"],
      correctAnswer: "B",

      explanation: "Lower limit = 10 − 6/2 = 7, so the class is 7 – 13.",
    },
    {
      id: "m3",
      question:
        "In a histogram with unequal class widths, the heights of the rectangles are taken as the:",
      options: ["Class marks", "Class widths", "Adjusted frequencies", "Upper class limits"],
      correctAnswer: "C",

      explanation: "For unequal class widths, rectangle heights use adjusted frequencies.",
    },
    {
      id: "m4",
      question:
        "Data collected by the investigator with a definite objective in mind is called:",
      options: ["Primary Data", "Secondary Data", "Raw Data", "None"],
      correctAnswer: "A",

      explanation: "Data collected by the investigator for a definite purpose is primary data.",
    },
    {
      id: "m5",
      question: "The class mark of the class 90 – 120 is:",
      options: ["90", "105", "115", "120"],
      correctAnswer: "B",

      explanation: "Class mark = (90 + 120)/2 = 210/2 = 105.",
    },
    {
      id: "m6",
      question: "The range of the data: 10, 20, 30, 40, 50 is:",
      options: ["10", "40", "50", "60"],
      correctAnswer: "B",

      explanation: "Range = 50 − 10 = 40.",
    },
    {
      id: "m7",
      question:
        "In a bar graph, the bars:",
      options: ["Must touch each other", "Have equal widths with equal gaps between them", "Have widths equal to the class size", "Are drawn only for continuous classes"],
      correctAnswer: "B",

      explanation: "Bars in a bar graph have equal widths and equal gaps between them.",
    },
    {
      id: "m8",
      question:
        "In a histogram, the minimum class width is 2. The class 6 – 10 has frequency 16. The adjusted frequency (height of its rectangle) is:",
      options: ["4", "8", "16", "32"],
      correctAnswer: "B",

      explanation: "Width of 6 – 10 is 4, so height = 16/4 × 2 = 8.",
    },
    {
      id: "m9",
      question:
        "In a frequency polygon, the frequencies are plotted against the:",
      options: ["Upper class limits", "Lower class limits", "Class marks", "Class widths"],
      correctAnswer: "C",

      explanation: "In a frequency polygon, frequencies are plotted against class marks.",
    },
    {
      id: "m10",
      question: "The mid-point of a class interval is called:",
      options: ["Class limit", "Class mark", "Class size", "Range"],
      correctAnswer: "B",

      explanation: "The mid-point of a class interval is its class mark.",
    },
    {
      id: "m11",
      question: "Data collected from a source which already had the information is called:",
      options: ["Secondary data", "Primary data", "Raw data", "Grouped data"],
      correctAnswer: "A",
      explanation: "Data taken from an existing source is called secondary data.",
    },
    {
      id: "m12",
      question: "The number of times an observation occurs is called its:",
      options: ["Range", "Class mark", "Frequency", "Class size"],
      correctAnswer: "C",
      explanation: "The number of times an observation occurs is its frequency.",
    },
    {
      id: "m13",
      question: "The class size of the class 10 – 20 is:",
      options: ["10", "15", "20", "30"],
      correctAnswer: "A",
      explanation: "Class size = 20 − 10 = 10.",
    },
    {
      id: "m14",
      question: "In the class 30 – 40, the lower class limit is:",
      options: ["40", "35", "10", "30"],
      correctAnswer: "D",
      explanation: "In 30 – 40, the lower class limit is 30 and the upper limit is 40.",
    },
    {
      id: "m15",
      question: "A histogram is used to show data with:",
      options: ["Continuous class intervals", "Only two observations", "No classes at all", "Names of places"],
      correctAnswer: "A",
      explanation: "A histogram shows continuous class intervals with touching rectangles.",
    },
    {
      id: "m16",
      question: "In a histogram, the rectangles are drawn:",
      options: ["With gaps between them", "One inside another", "Without gaps between them", "As circles"],
      correctAnswer: "C",
      explanation: "Histogram rectangles touch each other, as the classes are continuous.",
    },
    {
      id: "m17",
      question: "To close a frequency polygon, one class is added before the first class and one after the last, each with frequency:",
      options: ["1", "10", "100", "0"],
      correctAnswer: "D",
      explanation: "The two added classes have frequency 0, which closes the polygon.",
    },
    {
      id: "m18",
      question: "The difference between the upper and lower limits of a class is called its:",
      options: ["Class size", "Class mark", "Frequency", "Range"],
      correctAnswer: "A",
      explanation: "Class size (width) = upper class limit − lower class limit.",
    },
    {
      id: "m19",
      question: "A frequency polygon can be drawn by joining the mid-points of the tops of the rectangles of a:",
      options: ["Bar graph", "Pie chart", "Histogram", "Table"],
      correctAnswer: "C",
      explanation: "Joining mid-points of the tops of histogram rectangles gives a frequency polygon.",
    },
    {
      id: "m20",
      question: "The class marks of a distribution are 15, 25, 35 and 45. The class size is:",
      options: ["5", "15", "20", "10"],
      correctAnswer: "D",
      explanation: "Class size = difference of consecutive class marks = 25 − 15 = 10.",
    },
  ],
  summary: [
    "Statistics deals with the collection, organization, analysis, and interpretation of data.",
    "Data can be presented in the form of frequency distribution tables, bar graphs, histograms, and frequency polygons.",
    "Measures of central tendency include Mean, Median, and Mode.",
  ],

  isHtmlView: true,
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF8A65; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF8A65; padding-left: 15px; margin-top: 15px; background: rgba(255, 138, 101, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF8A65 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF8A65 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 138, 101, 0.05) !important; border-left: 4px solid #FF8A65 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF8A65 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF8A65 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF8A65 !important; font-weight: 700; }
        strong { color: #FF8A65 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF8A65; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 138, 101, 0.05); color: #FF8A65; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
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

        <div class="step">Statistics is the branch of mathematics that deals with the <b>collection</b>, <b>presentation</b>, <b>analysis</b>, and <b>interpretation</b> of numerical data.</div>
        
        <div class="step"><b>1. Collection of Data:</b></div>
        <div class="step">Data collected by the investigator himself/herself with a definite objective in mind is called <b>Primary Data</b>. Data collected from a source which already had the information is called <b>Secondary Data</b>.</div>

        <div class="step"><b>2. Graphical Representation:</b></div>
        <div class="step">Data can be visualized using <b>Bar Graphs</b>, <b>Histograms</b> (for continuous classes), and <b>Frequency Polygons</b>.</div>
    </div>
</body>
</html>
`,
  htmlExercises: {
    "ex11.1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF8A65; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF8A65; padding-left: 15px; margin-top: 15px; background: rgba(255, 138, 101, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF8A65 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF8A65 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 138, 101, 0.05) !important; border-left: 4px solid #FF8A65 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF8A65 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF8A65 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF8A65 !important; font-weight: 700; }
        strong { color: #FF8A65 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF8A65; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 138, 101, 0.05); color: #FF8A65; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. A survey conducted by an organisation for the cause of illness and death among the women between the ages 15 – 44 (in years) worldwide, found the following figures (in %):</div>
        <table style="font-size:14px"><tr><th>No.</th><th>Causes</th><th>Female fatality rate (%)</th></tr><tr><td>1.</td><td>Reproductive health conditions</td><td>31.8</td></tr><tr><td>2.</td><td>Neuropsychiatric conditions</td><td>25.4</td></tr><tr><td>3.</td><td>Injuries</td><td>12.4</td></tr><tr><td>4.</td><td>Cardiovascular conditions</td><td>4.3</td></tr><tr><td>5.</td><td>Respiratory Conditions</td><td>4.1</td></tr><tr><td>6.</td><td>Other causes</td><td>22.0</td></tr></table>
        <div class="question" style="margin-top:6px">(i) Represent the information given above graphically.<br/>(ii) Which condition is the major cause of women's ill health and death worldwide?<br/>(iii) Try to find out, with the help of your teacher, any two factors which play a major role in the cause in (ii) above being the major cause.</div>
        <div class="solution">
          <span class="subpart">(i) Represent the information given above graphically.</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Drawing the bar graph:</span><br/>
          Step 1: Take the causes on the x-axis.<br/>
          Step 2: Take the female fatality rate (%) on the y-axis.<br/>
          Step 3: Take the scale 1 unit = 5% on the y-axis.<br/>
          Step 4: Draw bars of equal width with equal gaps between them.<br/>
          Step 5: Make the height of each bar equal to its fatality rate.<br/>
          <svg class="ex-img" viewBox="0 0 320 272"><text x="176" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Female fatality rate by cause</text><line x1="44" x2="308" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="39" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="44" x2="308" y1="166.29" y2="166.29" stroke="rgba(255,255,255,0.14)"/><text x="39" y="169.79" fill="#fff" font-size="9" text-anchor="end">5</text><line x1="44" x2="308" y1="142.57" y2="142.57" stroke="rgba(255,255,255,0.14)"/><text x="39" y="146.07" fill="#fff" font-size="9" text-anchor="end">10</text><line x1="44" x2="308" y1="118.86" y2="118.86" stroke="rgba(255,255,255,0.14)"/><text x="39" y="122.36" fill="#fff" font-size="9" text-anchor="end">15</text><line x1="44" x2="308" y1="95.14" y2="95.14" stroke="rgba(255,255,255,0.14)"/><text x="39" y="98.64" fill="#fff" font-size="9" text-anchor="end">20</text><line x1="44" x2="308" y1="71.43" y2="71.43" stroke="rgba(255,255,255,0.14)"/><text x="39" y="74.93" fill="#fff" font-size="9" text-anchor="end">25</text><line x1="44" x2="308" y1="47.71" y2="47.71" stroke="rgba(255,255,255,0.14)"/><text x="39" y="51.21" fill="#fff" font-size="9" text-anchor="end">30</text><line x1="44" x2="308" y1="24" y2="24" stroke="rgba(255,255,255,0.14)"/><text x="39" y="27.5" fill="#fff" font-size="9" text-anchor="end">35</text><line x1="44" x2="44" y1="18" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="44" x2="308" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><rect width="26.4" height="150.82" x="52.8" y="39.18" fill="#00E5FF" fill-opacity=".92" stroke="#FFF"/><text x="69" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 69 201)">Reproductive</text><text x="66" y="35.18" fill="#00E5FF" font-size="9" text-anchor="middle">31.8</text><rect width="26.4" height="120.47" x="96.8" y="69.53" fill="#FA7D4C" fill-opacity=".92" stroke="#FFF"/><text x="113" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 113 201)">Neuropsychiatric</text><text x="110" y="65.53" fill="#FA7D4C" font-size="9" text-anchor="middle">25.4</text><rect width="26.4" height="58.81" x="140.8" y="131.19" fill="#00E676" fill-opacity=".92" stroke="#FFF"/><text x="157" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 157 201)">Injuries</text><text x="154" y="127.19" fill="#00E676" font-size="9" text-anchor="middle">12.4</text><rect width="26.4" height="20.39" x="184.8" y="169.61" fill="#FC9425" fill-opacity=".92" stroke="#FFF"/><text x="201" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 201 201)">Cardiovascular</text><text x="198" y="165.61" fill="#FC9425" font-size="9" text-anchor="middle">4.3</text><rect width="26.4" height="19.45" x="228.8" y="170.55" fill="#B388FF" fill-opacity=".92" stroke="#FFF"/><text x="245" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 245 201)">Respiratory</text><text x="242" y="166.55" fill="#B388FF" font-size="9" text-anchor="middle">4.1</text><rect width="26.4" height="104.34" x="272.8" y="85.66" fill="#EE025C" fill-opacity=".92" stroke="#FFF"/><text x="289" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 289 201)">Other causes</text><text x="286" y="81.66" fill="#EE025C" font-size="9" text-anchor="middle">22.0</text><text x="176" y="267" fill="#fff" font-size="9.5" text-anchor="middle">Causes</text><text x="11" y="107" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 107)">Female fatality rate (%)</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The bar graph is drawn above.</span></div><br/>
          <br/>
          <span class="subpart">(ii) Which condition is the major cause of women's ill health and death worldwide?</span><br/>
          <strong>Solution:</strong><br/>
          Tallest bar = 31.8%<br/>
          It is the bar of reproductive health conditions.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Reproductive health conditions (31.8%)</span></div><br/>
          <br/>
          <span class="subpart">(iii) Any two factors which play a major role in the cause in (ii).</span><br/>
          <strong>Solution:</strong><br/>
          (a) Lack of proper medical care and facilities.<br/>
          (b) Lack of awareness and education about women's health.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Lack of proper medical facilities; lack of awareness and education about women's health</span></div><br/>
        </div>

        <div class="question">2. The following data on the number of girls (to the nearest ten) per thousand boys in different sections of Indian society is given below.</div>
        <table style="font-size:14px"><tr><th>Section</th><th>Number of girls per thousand boys</th></tr><tr><td>Scheduled Caste (SC)</td><td>940</td></tr><tr><td>Scheduled Tribe (ST)</td><td>970</td></tr><tr><td>Non SC/ST</td><td>920</td></tr><tr><td>Backward districts</td><td>950</td></tr><tr><td>Non-backward districts</td><td>920</td></tr><tr><td>Rural</td><td>930</td></tr><tr><td>Urban</td><td>910</td></tr></table>
        <div class="question" style="margin-top:6px">(i) Represent the information above by a bar graph.<br/>(ii) In the classroom discuss what conclusions can be arrived at from the graph.</div>
        <div class="solution">
          <span class="subpart">(i) Represent the information above by a bar graph.</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Drawing the bar graph:</span><br/>
          Step 1: Take the sections on the x-axis.<br/>
          Step 2: Take the number of girls per thousand boys on the y-axis.<br/>
          Step 3: Take the scale 1 unit = 20 girls on the y-axis, starting from 880.<br/>
          Step 4: Draw a kink on the y-axis between 0 and 880.<br/>
          Step 5: Draw bars of equal width with equal gaps between them.<br/>
          Step 6: Make the height of each bar equal to its number of girls.<br/>
          <svg class="ex-img" viewBox="0 0 320 272"><text x="176" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Girls per thousand boys</text><line x1="44" x2="308" y1="174" y2="174" stroke="rgba(255,255,255,0.14)"/><text x="39" y="177.5" fill="#fff" font-size="9" text-anchor="end">880</text><line x1="44" x2="308" y1="144" y2="144" stroke="rgba(255,255,255,0.14)"/><text x="39" y="147.5" fill="#fff" font-size="9" text-anchor="end">900</text><line x1="44" x2="308" y1="114" y2="114" stroke="rgba(255,255,255,0.14)"/><text x="39" y="117.5" fill="#fff" font-size="9" text-anchor="end">920</text><line x1="44" x2="308" y1="84" y2="84" stroke="rgba(255,255,255,0.14)"/><text x="39" y="87.5" fill="#fff" font-size="9" text-anchor="end">940</text><line x1="44" x2="308" y1="54" y2="54" stroke="rgba(255,255,255,0.14)"/><text x="39" y="57.5" fill="#fff" font-size="9" text-anchor="end">960</text><line x1="44" x2="308" y1="24" y2="24" stroke="rgba(255,255,255,0.14)"/><text x="39" y="27.5" fill="#fff" font-size="9" text-anchor="end">980</text><text x="39" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="44" x2="44" y1="18" y2="174" stroke="#fff" stroke-width="1.2"/><path fill="none" stroke="#fff" stroke-width="1.2" d="M44 190v-3l-4-3 8-4-8-4 4-2"/><line x1="44" x2="308" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><rect width="22.63" height="106" x="51.54" y="84" fill="#00E5FF" fill-opacity=".92" stroke="#FFF"/><text x="65.86" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 65.86 201)">SC</text><text x="62.86" y="80" fill="#00E5FF" font-size="9" text-anchor="middle">940</text><rect width="22.63" height="151" x="89.26" y="39" fill="#FA7D4C" fill-opacity=".92" stroke="#FFF"/><text x="103.57" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 103.57 201)">ST</text><text x="100.57" y="35" fill="#FA7D4C" font-size="9" text-anchor="middle">970</text><rect width="22.63" height="76" x="126.97" y="114" fill="#00E676" fill-opacity=".92" stroke="#FFF"/><text x="141.29" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 141.29 201)">Non SC/ST</text><text x="138.29" y="110" fill="#00E676" font-size="9" text-anchor="middle">920</text><rect width="22.63" height="121" x="164.69" y="69" fill="#FC9425" fill-opacity=".92" stroke="#FFF"/><text x="179" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 179 201)">Backward</text><text x="176" y="65" fill="#FC9425" font-size="9" text-anchor="middle">950</text><rect width="22.63" height="76" x="202.4" y="114" fill="#B388FF" fill-opacity=".92" stroke="#FFF"/><text x="216.71" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 216.71 201)">Non-backward</text><text x="213.71" y="110" fill="#B388FF" font-size="9" text-anchor="middle">920</text><rect width="22.63" height="91" x="240.11" y="99" fill="#EE025C" fill-opacity=".92" stroke="#FFF"/><text x="254.43" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 254.43 201)">Rural</text><text x="251.43" y="95" fill="#EE025C" font-size="9" text-anchor="middle">930</text><rect width="22.63" height="61" x="277.83" y="129" fill="#40C4FF" fill-opacity=".92" stroke="#FFF"/><text x="292.14" y="201" fill="#fff" font-size="9.5" text-anchor="end" transform="rotate(-40 292.14 201)">Urban</text><text x="289.14" y="125" fill="#40C4FF" font-size="9" text-anchor="middle">910</text><text x="176" y="267" fill="#fff" font-size="9.5" text-anchor="middle">Section</text><text x="11" y="107" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 107)">Girls per thousand boys</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The bar graph is drawn above.</span></div><br/>
          <br/>
          <span class="subpart">(ii) What conclusions can be arrived at from the graph?</span><br/>
          <strong>Solution:</strong><br/>
          Tallest bar = 970 (ST)<br/>
          Shortest bar = 910 (Urban)<br/>
          Rural (930) &gt; Urban (910)<br/>
          Backward districts (950) &gt; Non-backward districts (920)<br/>
          Every bar is below 1000.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ST has the most girls (970) and Urban the fewest (910) per thousand boys; rural and backward districts have more girls than urban and non-backward districts; every section has fewer girls than boys</span></div><br/>
        </div>

        <div class="question">3. Given below are the seats won by different political parties in the polling outcome of a state assembly elections:</div>
        <table style="font-size:14px"><tr><th>Political Party</th><th>Seats Won</th></tr><tr><td>A</td><td>75</td></tr><tr><td>B</td><td>55</td></tr><tr><td>C</td><td>37</td></tr><tr><td>D</td><td>29</td></tr><tr><td>E</td><td>10</td></tr><tr><td>F</td><td>37</td></tr></table>
        <div class="question" style="margin-top:6px">(i) Draw a bar graph to represent the polling results.<br/>(ii) Which political party won the maximum number of seats?</div>
        <div class="solution">
          <span class="subpart">(i) Draw a bar graph to represent the polling results.</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Drawing the bar graph:</span><br/>
          Step 1: Take the political parties on the x-axis.<br/>
          Step 2: Take the seats won on the y-axis.<br/>
          Step 3: Take the scale 1 unit = 10 seats on the y-axis.<br/>
          Step 4: Draw bars of equal width with equal gaps between them.<br/>
          Step 5: Make the height of each bar equal to its seats won.<br/>
          <svg class="ex-img" viewBox="0 0 320 232"><text x="176" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Seats won by political parties</text><line x1="44" x2="308" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="39" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="44" x2="308" y1="169.25" y2="169.25" stroke="rgba(255,255,255,0.14)"/><text x="39" y="172.75" fill="#fff" font-size="9" text-anchor="end">10</text><line x1="44" x2="308" y1="148.5" y2="148.5" stroke="rgba(255,255,255,0.14)"/><text x="39" y="152" fill="#fff" font-size="9" text-anchor="end">20</text><line x1="44" x2="308" y1="127.75" y2="127.75" stroke="rgba(255,255,255,0.14)"/><text x="39" y="131.25" fill="#fff" font-size="9" text-anchor="end">30</text><line x1="44" x2="308" y1="107" y2="107" stroke="rgba(255,255,255,0.14)"/><text x="39" y="110.5" fill="#fff" font-size="9" text-anchor="end">40</text><line x1="44" x2="308" y1="86.25" y2="86.25" stroke="rgba(255,255,255,0.14)"/><text x="39" y="89.75" fill="#fff" font-size="9" text-anchor="end">50</text><line x1="44" x2="308" y1="65.5" y2="65.5" stroke="rgba(255,255,255,0.14)"/><text x="39" y="69" fill="#fff" font-size="9" text-anchor="end">60</text><line x1="44" x2="308" y1="44.75" y2="44.75" stroke="rgba(255,255,255,0.14)"/><text x="39" y="48.25" fill="#fff" font-size="9" text-anchor="end">70</text><line x1="44" x2="308" y1="24" y2="24" stroke="rgba(255,255,255,0.14)"/><text x="39" y="27.5" fill="#fff" font-size="9" text-anchor="end">80</text><line x1="44" x2="44" y1="18" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="44" x2="308" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><rect width="26.4" height="155.63" x="52.8" y="34.38" fill="#00E5FF" fill-opacity=".92" stroke="#FFF"/><text x="66" y="203" fill="#fff" font-size="10" text-anchor="middle">A</text><text x="66" y="30.38" fill="#00E5FF" font-size="9" text-anchor="middle">75</text><rect width="26.4" height="114.13" x="96.8" y="75.87" fill="#FA7D4C" fill-opacity=".92" stroke="#FFF"/><text x="110" y="203" fill="#fff" font-size="10" text-anchor="middle">B</text><text x="110" y="71.87" fill="#FA7D4C" font-size="9" text-anchor="middle">55</text><rect width="26.4" height="76.78" x="140.8" y="113.23" fill="#00E676" fill-opacity=".92" stroke="#FFF"/><text x="154" y="203" fill="#fff" font-size="10" text-anchor="middle">C</text><text x="154" y="109.23" fill="#00E676" font-size="9" text-anchor="middle">37</text><rect width="26.4" height="60.18" x="184.8" y="129.82" fill="#FC9425" fill-opacity=".92" stroke="#FFF"/><text x="198" y="203" fill="#fff" font-size="10" text-anchor="middle">D</text><text x="198" y="125.82" fill="#FC9425" font-size="9" text-anchor="middle">29</text><rect width="26.4" height="20.75" x="228.8" y="169.25" fill="#B388FF" fill-opacity=".92" stroke="#FFF"/><text x="242" y="203" fill="#fff" font-size="10" text-anchor="middle">E</text><text x="242" y="165.25" fill="#B388FF" font-size="9" text-anchor="middle">10</text><rect width="26.4" height="76.78" x="272.8" y="113.23" fill="#EE025C" fill-opacity=".92" stroke="#FFF"/><text x="286" y="203" fill="#fff" font-size="10" text-anchor="middle">F</text><text x="286" y="109.23" fill="#EE025C" font-size="9" text-anchor="middle">37</text><text x="176" y="227" fill="#fff" font-size="9.5" text-anchor="middle">Political party</text><text x="11" y="107" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 107)">Seats won</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The bar graph is drawn above.</span></div><br/>
          <br/>
          <span class="subpart">(ii) Which political party won the maximum number of seats?</span><br/>
          <strong>Solution:</strong><br/>
          Tallest bar = 75 seats<br/>
          It is the bar of party A.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Party A (75 seats)</span></div><br/>
        </div>

        <div class="question">4. The length of 40 leaves of a plant are measured correct to one millimetre, and the obtained data is represented in the following table:</div>
        <table style="font-size:14px"><tr><th>Length (in mm)</th><th>Number of leaves</th></tr><tr><td>118 – 126</td><td>3</td></tr><tr><td>127 – 135</td><td>5</td></tr><tr><td>136 – 144</td><td>9</td></tr><tr><td>145 – 153</td><td>12</td></tr><tr><td>154 – 162</td><td>5</td></tr><tr><td>163 – 171</td><td>4</td></tr><tr><td>172 – 180</td><td>2</td></tr></table>
        <div class="question" style="margin-top:6px">(i) Draw a histogram to represent the given data. [Hint: First make the class intervals continuous]<br/>(ii) Is there any other suitable graphical representation for the same data?<br/>(iii) Is it correct to conclude that the maximum number of leaves are 153 mm long? Why?</div>
        <div class="solution">
          <span class="subpart">(i) Draw a histogram to represent the given data.</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Making the classes continuous:</span><br/>
          Gap between classes = 127 − 126<br/>
          = 1<br/>
          Half of the gap = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span><br/>
          = 0.5<br/>
          Subtract 0.5 from each lower limit and add 0.5 to each upper limit.<br/>
          <table style="font-size:14px"><tr><th>Length (in mm)</th><th>Number of leaves</th></tr><tr><td>117.5 – 126.5</td><td>3</td></tr><tr><td>126.5 – 135.5</td><td>5</td></tr><tr><td>135.5 – 144.5</td><td>9</td></tr><tr><td>144.5 – 153.5</td><td>12</td></tr><tr><td>153.5 – 162.5</td><td>5</td></tr><tr><td>162.5 – 171.5</td><td>4</td></tr><tr><td>171.5 – 180.5</td><td>2</td></tr></table>
          <span class="method">Drawing the histogram:</span><br/>
          Step 1: Take the length (in mm) on the x-axis.<br/>
          Step 2: Take the number of leaves on the y-axis.<br/>
          Step 3: Take the scale 1 unit = 2 leaves on the y-axis.<br/>
          Step 4: Draw a kink on the x-axis, as it starts from 117.5 and not from 0.<br/>
          Step 5: On each class, draw a rectangle whose height is its number of leaves.<br/>
          <svg class="ex-img" viewBox="0 0 320 233"><text x="173.5" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Length of 40 leaves</text><line x1="42" x2="305" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="37" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="42" x2="305" y1="166" y2="166" stroke="rgba(255,255,255,0.14)"/><text x="37" y="169.5" fill="#fff" font-size="9" text-anchor="end">2</text><line x1="42" x2="305" y1="142" y2="142" stroke="rgba(255,255,255,0.14)"/><text x="37" y="145.5" fill="#fff" font-size="9" text-anchor="end">4</text><line x1="42" x2="305" y1="118" y2="118" stroke="rgba(255,255,255,0.14)"/><text x="37" y="121.5" fill="#fff" font-size="9" text-anchor="end">6</text><line x1="42" x2="305" y1="94" y2="94" stroke="rgba(255,255,255,0.14)"/><text x="37" y="97.5" fill="#fff" font-size="9" text-anchor="end">8</text><line x1="42" x2="305" y1="70" y2="70" stroke="rgba(255,255,255,0.14)"/><text x="37" y="73.5" fill="#fff" font-size="9" text-anchor="end">10</text><line x1="42" x2="305" y1="46" y2="46" stroke="rgba(255,255,255,0.14)"/><text x="37" y="49.5" fill="#fff" font-size="9" text-anchor="end">12</text><line x1="42" x2="305" y1="22" y2="22" stroke="rgba(255,255,255,0.14)"/><text x="37" y="25.5" fill="#fff" font-size="9" text-anchor="end">14</text><line x1="42" x2="42" y1="16" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="42" x2="305" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><path fill="none" stroke="#fff" stroke-width="1.2" d="m42 190 3-4 4 8 3-4"/><rect width="36.14" height="36" x="52" y="154" fill="#00E5FF" fill-opacity=".92" stroke="#FFF"/><text x="70.07" y="150" fill="#00E5FF" font-size="9" text-anchor="middle">3</text><rect width="36.14" height="60" x="88.14" y="130" fill="#FA7D4C" fill-opacity=".92" stroke="#FFF"/><text x="106.21" y="126" fill="#FA7D4C" font-size="9" text-anchor="middle">5</text><rect width="36.14" height="108" x="124.29" y="82" fill="#00E676" fill-opacity=".92" stroke="#FFF"/><text x="142.36" y="78" fill="#00E676" font-size="9" text-anchor="middle">9</text><rect width="36.14" height="144" x="160.43" y="46" fill="#FC9425" fill-opacity=".92" stroke="#FFF"/><text x="178.5" y="42" fill="#FC9425" font-size="9" text-anchor="middle">12</text><rect width="36.14" height="60" x="196.57" y="130" fill="#B388FF" fill-opacity=".92" stroke="#FFF"/><text x="214.64" y="126" fill="#B388FF" font-size="9" text-anchor="middle">5</text><rect width="36.14" height="48" x="232.71" y="142" fill="#EE025C" fill-opacity=".92" stroke="#FFF"/><text x="250.79" y="138" fill="#EE025C" font-size="9" text-anchor="middle">4</text><rect width="36.14" height="24" x="268.86" y="166" fill="#40C4FF" fill-opacity=".92" stroke="#FFF"/><text x="286.93" y="162" fill="#40C4FF" font-size="9" text-anchor="middle">2</text><text x="52" y="202" fill="#fff" font-size="8" text-anchor="middle">117.5</text><text x="88.14" y="202" fill="#fff" font-size="8" text-anchor="middle">126.5</text><text x="124.29" y="202" fill="#fff" font-size="8" text-anchor="middle">135.5</text><text x="160.43" y="202" fill="#fff" font-size="8" text-anchor="middle">144.5</text><text x="196.57" y="202" fill="#fff" font-size="8" text-anchor="middle">153.5</text><text x="232.71" y="202" fill="#fff" font-size="8" text-anchor="middle">162.5</text><text x="268.86" y="202" fill="#fff" font-size="8" text-anchor="middle">171.5</text><text x="305" y="202" fill="#fff" font-size="8" text-anchor="middle">180.5</text><text x="173.5" y="229" fill="#fff" font-size="9.5" text-anchor="middle">Length (in mm)</text><text x="11" y="106" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 106)">Number of leaves</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The histogram is drawn above.</span></div><br/>
          <br/>
          <span class="subpart">(ii) Is there any other suitable graphical representation for the same data?</span><br/>
          <strong>Solution:</strong><br/>
          Yes, a frequency polygon.<br/>
          Join the mid-points of the tops of the rectangles.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Yes, a frequency polygon</span></div><br/>
          <br/>
          <span class="subpart">(iii) Is it correct to conclude that the maximum number of leaves are 153 mm long? Why?</span><br/>
          <strong>Solution:</strong><br/>
          Maximum number of leaves = 12<br/>
          Their class = 144.5 – 153.5<br/>
          These leaves can have any length from 144.5 mm to 153.5 mm.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">No; the 12 leaves have lengths anywhere from 144.5 mm to 153.5 mm, not exactly 153 mm</span></div><br/>
        </div>

        <div class="question">5. The following table gives the life times of 400 neon lamps:</div>
        <table style="font-size:14px"><tr><th>Life time (in hours)</th><th>Number of lamps</th></tr><tr><td>300 – 400</td><td>14</td></tr><tr><td>400 – 500</td><td>56</td></tr><tr><td>500 – 600</td><td>60</td></tr><tr><td>600 – 700</td><td>86</td></tr><tr><td>700 – 800</td><td>74</td></tr><tr><td>800 – 900</td><td>62</td></tr><tr><td>900 – 1000</td><td>48</td></tr></table>
        <div class="question" style="margin-top:6px">(i) Represent the given information with the help of a histogram.<br/>(ii) How many lamps have a life time of more than 700 hours?</div>
        <div class="solution">
          <span class="subpart">(i) Represent the given information with the help of a histogram.</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Checking the classes:</span><br/>
          Class size = 400 − 300<br/>
          = 100<br/>
          The classes are continuous and of equal size.<br/>
          <span class="method">Drawing the histogram:</span><br/>
          Step 1: Take the life time (in hours) on the x-axis.<br/>
          Step 2: Take the number of lamps on the y-axis.<br/>
          Step 3: Take the scale 1 unit = 10 lamps on the y-axis.<br/>
          Step 4: Draw a kink on the x-axis, as it starts from 300 and not from 0.<br/>
          Step 5: On each class, draw a rectangle whose height is its number of lamps.<br/>
          <svg class="ex-img" viewBox="0 0 320 233"><text x="173.5" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Life times of 400 neon lamps</text><line x1="42" x2="305" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="37" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="42" x2="305" y1="171.33" y2="171.33" stroke="rgba(255,255,255,0.14)"/><text x="37" y="174.83" fill="#fff" font-size="9" text-anchor="end">10</text><line x1="42" x2="305" y1="152.67" y2="152.67" stroke="rgba(255,255,255,0.14)"/><text x="37" y="156.17" fill="#fff" font-size="9" text-anchor="end">20</text><line x1="42" x2="305" y1="134" y2="134" stroke="rgba(255,255,255,0.14)"/><text x="37" y="137.5" fill="#fff" font-size="9" text-anchor="end">30</text><line x1="42" x2="305" y1="115.33" y2="115.33" stroke="rgba(255,255,255,0.14)"/><text x="37" y="118.83" fill="#fff" font-size="9" text-anchor="end">40</text><line x1="42" x2="305" y1="96.67" y2="96.67" stroke="rgba(255,255,255,0.14)"/><text x="37" y="100.17" fill="#fff" font-size="9" text-anchor="end">50</text><line x1="42" x2="305" y1="78" y2="78" stroke="rgba(255,255,255,0.14)"/><text x="37" y="81.5" fill="#fff" font-size="9" text-anchor="end">60</text><line x1="42" x2="305" y1="59.33" y2="59.33" stroke="rgba(255,255,255,0.14)"/><text x="37" y="62.83" fill="#fff" font-size="9" text-anchor="end">70</text><line x1="42" x2="305" y1="40.67" y2="40.67" stroke="rgba(255,255,255,0.14)"/><text x="37" y="44.17" fill="#fff" font-size="9" text-anchor="end">80</text><line x1="42" x2="305" y1="22" y2="22" stroke="rgba(255,255,255,0.14)"/><text x="37" y="25.5" fill="#fff" font-size="9" text-anchor="end">90</text><line x1="42" x2="42" y1="16" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="42" x2="305" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><path fill="none" stroke="#fff" stroke-width="1.2" d="m42 190 3-4 4 8 3-4"/><rect width="36.14" height="26.13" x="52" y="163.87" fill="#00E5FF" fill-opacity=".92" stroke="#FFF"/><text x="70.07" y="159.87" fill="#00E5FF" font-size="9" text-anchor="middle">14</text><rect width="36.14" height="104.53" x="88.14" y="85.47" fill="#FA7D4C" fill-opacity=".92" stroke="#FFF"/><text x="106.21" y="81.47" fill="#FA7D4C" font-size="9" text-anchor="middle">56</text><rect width="36.14" height="112" x="124.29" y="78" fill="#00E676" fill-opacity=".92" stroke="#FFF"/><text x="142.36" y="74" fill="#00E676" font-size="9" text-anchor="middle">60</text><rect width="36.14" height="160.53" x="160.43" y="29.47" fill="#FC9425" fill-opacity=".92" stroke="#FFF"/><text x="178.5" y="25.47" fill="#FC9425" font-size="9" text-anchor="middle">86</text><rect width="36.14" height="138.13" x="196.57" y="51.87" fill="#B388FF" fill-opacity=".92" stroke="#FFF"/><text x="214.64" y="47.87" fill="#B388FF" font-size="9" text-anchor="middle">74</text><rect width="36.14" height="115.73" x="232.71" y="74.27" fill="#EE025C" fill-opacity=".92" stroke="#FFF"/><text x="250.79" y="70.27" fill="#EE025C" font-size="9" text-anchor="middle">62</text><rect width="36.14" height="89.6" x="268.86" y="100.4" fill="#40C4FF" fill-opacity=".92" stroke="#FFF"/><text x="286.93" y="96.4" fill="#40C4FF" font-size="9" text-anchor="middle">48</text><text x="52" y="202" fill="#fff" font-size="8.5" text-anchor="middle">300</text><text x="88.14" y="202" fill="#fff" font-size="8.5" text-anchor="middle">400</text><text x="124.29" y="202" fill="#fff" font-size="8.5" text-anchor="middle">500</text><text x="160.43" y="202" fill="#fff" font-size="8.5" text-anchor="middle">600</text><text x="196.57" y="202" fill="#fff" font-size="8.5" text-anchor="middle">700</text><text x="232.71" y="202" fill="#fff" font-size="8.5" text-anchor="middle">800</text><text x="268.86" y="202" fill="#fff" font-size="8.5" text-anchor="middle">900</text><text x="305" y="202" fill="#fff" font-size="8.5" text-anchor="middle">1000</text><text x="173.5" y="229" fill="#fff" font-size="9.5" text-anchor="middle">Life time (in hours)</text><text x="11" y="106" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 106)">Number of lamps</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The histogram is drawn above.</span></div><br/>
          <br/>
          <span class="subpart">(ii) How many lamps have a life time of more than 700 hours?</span><br/>
          <strong>Solution:</strong><br/>
          Classes above 700 hours: 700 – 800, 800 – 900, 900 – 1000<br/>
          Number of lamps = 74 + 62 + 48<br/>
          = 184<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">184 lamps</span></div><br/>
        </div>

        <div class="question">6. The following table gives the distribution of students of two sections according to the marks obtained by them:</div>
        <table style="font-size:14px"><tr><th>Marks</th><th>Section A (Frequency)</th><th>Section B (Frequency)</th></tr><tr><td>0 – 10</td><td>3</td><td>5</td></tr><tr><td>10 – 20</td><td>9</td><td>19</td></tr><tr><td>20 – 30</td><td>17</td><td>15</td></tr><tr><td>30 – 40</td><td>12</td><td>10</td></tr><tr><td>40 – 50</td><td>9</td><td>1</td></tr></table>
        <div class="question" style="margin-top:6px">Represent the marks of the students of both the sections on the same graph by two frequency polygons. From the two polygons compare the performance of the two sections.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Class mark = <span class='frac'><span class='num'>Lower limit + Upper limit</span><span class='den'>2</span></span>:</span><br/>
          0 – 10: <span class='frac'><span class='num'>0 + 10</span><span class='den'>2</span></span> = 5<br/>
          10 – 20: <span class='frac'><span class='num'>10 + 20</span><span class='den'>2</span></span> = 15<br/>
          20 – 30: <span class='frac'><span class='num'>20 + 30</span><span class='den'>2</span></span> = 25<br/>
          30 – 40: <span class='frac'><span class='num'>30 + 40</span><span class='den'>2</span></span> = 35<br/>
          40 – 50: <span class='frac'><span class='num'>40 + 50</span><span class='den'>2</span></span> = 45<br/>
          <span class="method">Adding one class before and one after, with frequency 0:</span><br/>
          −10 – 0: <span class='frac'><span class='num'>−10 + 0</span><span class='den'>2</span></span> = −5<br/>
          50 – 60: <span class='frac'><span class='num'>50 + 60</span><span class='den'>2</span></span> = 55<br/>
          <span class="method">Drawing the frequency polygons:</span><br/>
          Step 1: Take the marks on the x-axis (1 unit = 10 marks).<br/>
          Step 2: Take the number of students on the y-axis (1 unit = 2 students).<br/>
          Step 3: For Section A, plot (−5, 0), (5, 3), (15, 9), (25, 17), (35, 12), (45, 9), (55, 0) and join them with line segments.<br/>
          Step 4: For Section B, plot (−5, 0), (5, 5), (15, 19), (25, 15), (35, 10), (45, 1), (55, 0) and join them with line segments.<br/>
          <svg class="ex-img" viewBox="0 0 320 230"><text x="173.5" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Marks of Sections A and B</text><line x1="42" x2="305" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="37" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="42" x2="305" y1="174.4" y2="174.4" stroke="rgba(255,255,255,0.14)"/><text x="37" y="177.9" fill="#fff" font-size="9" text-anchor="end">2</text><line x1="42" x2="305" y1="158.8" y2="158.8" stroke="rgba(255,255,255,0.14)"/><text x="37" y="162.3" fill="#fff" font-size="9" text-anchor="end">4</text><line x1="42" x2="305" y1="143.2" y2="143.2" stroke="rgba(255,255,255,0.14)"/><text x="37" y="146.7" fill="#fff" font-size="9" text-anchor="end">6</text><line x1="42" x2="305" y1="127.6" y2="127.6" stroke="rgba(255,255,255,0.14)"/><text x="37" y="131.1" fill="#fff" font-size="9" text-anchor="end">8</text><line x1="42" x2="305" y1="112" y2="112" stroke="rgba(255,255,255,0.14)"/><text x="37" y="115.5" fill="#fff" font-size="9" text-anchor="end">10</text><line x1="42" x2="305" y1="96.4" y2="96.4" stroke="rgba(255,255,255,0.14)"/><text x="37" y="99.9" fill="#fff" font-size="9" text-anchor="end">12</text><line x1="42" x2="305" y1="80.8" y2="80.8" stroke="rgba(255,255,255,0.14)"/><text x="37" y="84.3" fill="#fff" font-size="9" text-anchor="end">14</text><line x1="42" x2="305" y1="65.2" y2="65.2" stroke="rgba(255,255,255,0.14)"/><text x="37" y="68.7" fill="#fff" font-size="9" text-anchor="end">16</text><line x1="42" x2="305" y1="49.6" y2="49.6" stroke="rgba(255,255,255,0.14)"/><text x="37" y="53.1" fill="#fff" font-size="9" text-anchor="end">18</text><line x1="42" x2="305" y1="34" y2="34" stroke="rgba(255,255,255,0.14)"/><text x="37" y="37.5" fill="#fff" font-size="9" text-anchor="end">20</text><line x1="42" x2="42" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="42" y="203" fill="#fff" font-size="8.5" text-anchor="middle">−10</text><line x1="79.57" x2="79.57" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="79.57" y="203" fill="#fff" font-size="8.5" text-anchor="middle">0</text><line x1="117.14" x2="117.14" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="117.14" y="203" fill="#fff" font-size="8.5" text-anchor="middle">10</text><line x1="154.71" x2="154.71" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="154.71" y="203" fill="#fff" font-size="8.5" text-anchor="middle">20</text><line x1="192.29" x2="192.29" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="192.29" y="203" fill="#fff" font-size="8.5" text-anchor="middle">30</text><line x1="229.86" x2="229.86" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="229.86" y="203" fill="#fff" font-size="8.5" text-anchor="middle">40</text><line x1="267.43" x2="267.43" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="267.43" y="203" fill="#fff" font-size="8.5" text-anchor="middle">50</text><line x1="305" x2="305" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="305" y="203" fill="#fff" font-size="8.5" text-anchor="middle">60</text><line x1="42" x2="42" y1="28" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="42" x2="305" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><polyline fill="none" stroke="#FF8A65" stroke-width="2" points="60.79,190 98.36,166.6 135.93,119.8 173.5,57.4 211.07,96.4 248.64,119.8 286.21,190"/><circle cx="60.79" cy="190" r="2.6" fill="#FF8A65"/><circle cx="98.36" cy="166.6" r="2.6" fill="#FF8A65"/><circle cx="135.93" cy="119.8" r="2.6" fill="#FF8A65"/><circle cx="173.5" cy="57.4" r="2.6" fill="#FF8A65"/><circle cx="211.07" cy="96.4" r="2.6" fill="#FF8A65"/><circle cx="248.64" cy="119.8" r="2.6" fill="#FF8A65"/><circle cx="286.21" cy="190" r="2.6" fill="#FF8A65"/><line x1="50" x2="66" y1="24" y2="24" stroke="#FF8A65" stroke-width="2.5"/><text x="70" y="27.5" fill="#FF8A65" font-size="9.5">Section A</text><polyline fill="none" stroke="#4FC3F7" stroke-width="2" points="60.79,190 98.36,151 135.93,41.8 173.5,73 211.07,112 248.64,182.2 286.21,190"/><circle cx="60.79" cy="190" r="2.6" fill="#4FC3F7"/><circle cx="98.36" cy="151" r="2.6" fill="#4FC3F7"/><circle cx="135.93" cy="41.8" r="2.6" fill="#4FC3F7"/><circle cx="173.5" cy="73" r="2.6" fill="#4FC3F7"/><circle cx="211.07" cy="112" r="2.6" fill="#4FC3F7"/><circle cx="248.64" cy="182.2" r="2.6" fill="#4FC3F7"/><circle cx="286.21" cy="190" r="2.6" fill="#4FC3F7"/><line x1="170" x2="186" y1="24" y2="24" stroke="#4FC3F7" stroke-width="2.5"/><text x="190" y="27.5" fill="#4FC3F7" font-size="9.5">Section B</text><text x="173.5" y="218" fill="#fff" font-size="9.5" text-anchor="middle">Marks</text><text x="11" y="112" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 112)">Number of students</text></svg>
          <span class="method">Comparing the two sections:</span><br/>
          Students scoring 30 – 50 in Section A = 12 + 9<br/>
          = 21<br/>
          Students scoring 30 – 50 in Section B = 10 + 1<br/>
          = 11<br/>
          21 &gt; 11<br/>
          Section A's polygon is higher at the higher marks.<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Section A has performed better than Section B</span></div><br/>
        </div>

        <div class="question">7. The runs scored by two teams A and B on the first 60 balls in a cricket match are given below:</div>
        <table style="font-size:14px"><tr><th>Number of balls</th><th>Team A</th><th>Team B</th></tr><tr><td>1 – 6</td><td>2</td><td>5</td></tr><tr><td>7 – 12</td><td>1</td><td>6</td></tr><tr><td>13 – 18</td><td>8</td><td>2</td></tr><tr><td>19 – 24</td><td>9</td><td>10</td></tr><tr><td>25 – 30</td><td>4</td><td>5</td></tr><tr><td>31 – 36</td><td>5</td><td>6</td></tr><tr><td>37 – 42</td><td>6</td><td>3</td></tr><tr><td>43 – 48</td><td>10</td><td>4</td></tr><tr><td>49 – 54</td><td>6</td><td>8</td></tr><tr><td>55 – 60</td><td>2</td><td>10</td></tr></table>
        <div class="question" style="margin-top:6px">Represent the data of both the teams on the same graph by frequency polygons. [Hint : First make the class intervals continuous.]</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Making the classes continuous:</span><br/>
          Gap between classes = 7 − 6<br/>
          = 1<br/>
          Half of the gap = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span><br/>
          = 0.5<br/>
          Subtract 0.5 from each lower limit and add 0.5 to each upper limit.<br/>
          Continuous classes: 0.5 – 6.5, 6.5 – 12.5, 12.5 – 18.5, …, 54.5 – 60.5<br/>
          <span class="method">Class mark = <span class='frac'><span class='num'>Lower limit + Upper limit</span><span class='den'>2</span></span>:</span><br/>
          0.5 – 6.5: <span class='frac'><span class='num'>0.5 + 6.5</span><span class='den'>2</span></span> = 3.5<br/>
          6.5 – 12.5: <span class='frac'><span class='num'>6.5 + 12.5</span><span class='den'>2</span></span> = 9.5<br/>
          12.5 – 18.5: <span class='frac'><span class='num'>12.5 + 18.5</span><span class='den'>2</span></span> = 15.5<br/>
          18.5 – 24.5: <span class='frac'><span class='num'>18.5 + 24.5</span><span class='den'>2</span></span> = 21.5<br/>
          24.5 – 30.5: <span class='frac'><span class='num'>24.5 + 30.5</span><span class='den'>2</span></span> = 27.5<br/>
          30.5 – 36.5: <span class='frac'><span class='num'>30.5 + 36.5</span><span class='den'>2</span></span> = 33.5<br/>
          36.5 – 42.5: <span class='frac'><span class='num'>36.5 + 42.5</span><span class='den'>2</span></span> = 39.5<br/>
          42.5 – 48.5: <span class='frac'><span class='num'>42.5 + 48.5</span><span class='den'>2</span></span> = 45.5<br/>
          48.5 – 54.5: <span class='frac'><span class='num'>48.5 + 54.5</span><span class='den'>2</span></span> = 51.5<br/>
          54.5 – 60.5: <span class='frac'><span class='num'>54.5 + 60.5</span><span class='den'>2</span></span> = 57.5<br/>
          <span class="method">Adding one class before and one after, with 0 runs:</span><br/>
          −5.5 – 0.5: <span class='frac'><span class='num'>−5.5 + 0.5</span><span class='den'>2</span></span> = −2.5<br/>
          60.5 – 66.5: <span class='frac'><span class='num'>60.5 + 66.5</span><span class='den'>2</span></span> = 63.5<br/>
          <span class="method">Drawing the frequency polygons:</span><br/>
          Step 1: Take the number of balls on the x-axis (1 unit = 6 balls).<br/>
          Step 2: Take the runs scored on the y-axis (1 unit = 2 runs).<br/>
          Step 3: For Team A, plot (−2.5, 0), (3.5, 2), (9.5, 1), (15.5, 8), (21.5, 9), (27.5, 4), (33.5, 5), (39.5, 6), (45.5, 10), (51.5, 6), (57.5, 2), (63.5, 0) and join them with line segments.<br/>
          Step 4: For Team B, plot (−2.5, 0), (3.5, 5), (9.5, 6), (15.5, 2), (21.5, 10), (27.5, 5), (33.5, 6), (39.5, 3), (45.5, 4), (51.5, 8), (57.5, 10), (63.5, 0) and join them with line segments.<br/>
          <svg class="ex-img" viewBox="0 0 320 230"><text x="173.5" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Runs on the first 60 balls</text><line x1="42" x2="305" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="37" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="42" x2="305" y1="164" y2="164" stroke="rgba(255,255,255,0.14)"/><text x="37" y="167.5" fill="#fff" font-size="9" text-anchor="end">2</text><line x1="42" x2="305" y1="138" y2="138" stroke="rgba(255,255,255,0.14)"/><text x="37" y="141.5" fill="#fff" font-size="9" text-anchor="end">4</text><line x1="42" x2="305" y1="112" y2="112" stroke="rgba(255,255,255,0.14)"/><text x="37" y="115.5" fill="#fff" font-size="9" text-anchor="end">6</text><line x1="42" x2="305" y1="86" y2="86" stroke="rgba(255,255,255,0.14)"/><text x="37" y="89.5" fill="#fff" font-size="9" text-anchor="end">8</text><line x1="42" x2="305" y1="60" y2="60" stroke="rgba(255,255,255,0.14)"/><text x="37" y="63.5" fill="#fff" font-size="9" text-anchor="end">10</text><line x1="42" x2="305" y1="34" y2="34" stroke="rgba(255,255,255,0.14)"/><text x="37" y="37.5" fill="#fff" font-size="9" text-anchor="end">12</text><line x1="63.92" x2="63.92" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="63.92" y="203" fill="#fff" font-size="8.5" text-anchor="middle">0.5</text><line x1="107.75" x2="107.75" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="107.75" y="203" fill="#fff" font-size="8.5" text-anchor="middle">12.5</text><line x1="151.58" x2="151.58" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="151.58" y="203" fill="#fff" font-size="8.5" text-anchor="middle">24.5</text><line x1="195.42" x2="195.42" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="195.42" y="203" fill="#fff" font-size="8.5" text-anchor="middle">36.5</text><line x1="239.25" x2="239.25" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="239.25" y="203" fill="#fff" font-size="8.5" text-anchor="middle">48.5</text><line x1="283.08" x2="283.08" y1="190" y2="193" stroke="#fff" stroke-width="1.2"/><text x="283.08" y="203" fill="#fff" font-size="8.5" text-anchor="middle">60.5</text><line x1="42" x2="42" y1="28" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="42" x2="305" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><polyline fill="none" stroke="#FF8A65" stroke-width="2" points="52.96,190 74.88,164 96.79,177 118.71,86 140.63,73 162.54,138 184.46,125 206.38,112 228.29,60 250.21,112 272.13,164 294.04,190"/><circle cx="52.96" cy="190" r="2.6" fill="#FF8A65"/><circle cx="74.88" cy="164" r="2.6" fill="#FF8A65"/><circle cx="96.79" cy="177" r="2.6" fill="#FF8A65"/><circle cx="118.71" cy="86" r="2.6" fill="#FF8A65"/><circle cx="140.63" cy="73" r="2.6" fill="#FF8A65"/><circle cx="162.54" cy="138" r="2.6" fill="#FF8A65"/><circle cx="184.46" cy="125" r="2.6" fill="#FF8A65"/><circle cx="206.38" cy="112" r="2.6" fill="#FF8A65"/><circle cx="228.29" cy="60" r="2.6" fill="#FF8A65"/><circle cx="250.21" cy="112" r="2.6" fill="#FF8A65"/><circle cx="272.13" cy="164" r="2.6" fill="#FF8A65"/><circle cx="294.04" cy="190" r="2.6" fill="#FF8A65"/><line x1="50" x2="66" y1="24" y2="24" stroke="#FF8A65" stroke-width="2.5"/><text x="70" y="27.5" fill="#FF8A65" font-size="9.5">Team A</text><polyline fill="none" stroke="#4FC3F7" stroke-width="2" points="52.96,190 74.88,125 96.79,112 118.71,164 140.63,60 162.54,125 184.46,112 206.38,151 228.29,138 250.21,86 272.13,60 294.04,190"/><circle cx="52.96" cy="190" r="2.6" fill="#4FC3F7"/><circle cx="74.88" cy="125" r="2.6" fill="#4FC3F7"/><circle cx="96.79" cy="112" r="2.6" fill="#4FC3F7"/><circle cx="118.71" cy="164" r="2.6" fill="#4FC3F7"/><circle cx="140.63" cy="60" r="2.6" fill="#4FC3F7"/><circle cx="162.54" cy="125" r="2.6" fill="#4FC3F7"/><circle cx="184.46" cy="112" r="2.6" fill="#4FC3F7"/><circle cx="206.38" cy="151" r="2.6" fill="#4FC3F7"/><circle cx="228.29" cy="138" r="2.6" fill="#4FC3F7"/><circle cx="250.21" cy="86" r="2.6" fill="#4FC3F7"/><circle cx="272.13" cy="60" r="2.6" fill="#4FC3F7"/><circle cx="294.04" cy="190" r="2.6" fill="#4FC3F7"/><line x1="170" x2="186" y1="24" y2="24" stroke="#4FC3F7" stroke-width="2.5"/><text x="190" y="27.5" fill="#4FC3F7" font-size="9.5">Team B</text><text x="173.5" y="218" fill="#fff" font-size="9.5" text-anchor="middle">Number of balls (class boundaries)</text><text x="11" y="112" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 112)">Runs scored</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The frequency polygons of Team A and Team B are drawn above.</span></div><br/>
        </div>

        <div class="question">8. A random survey of the number of children of various age groups playing in a park was found as follows:</div>
        <table style="font-size:14px"><tr><th>Age (in years)</th><th>Number of children</th></tr><tr><td>1 – 2</td><td>5</td></tr><tr><td>2 – 3</td><td>3</td></tr><tr><td>3 – 5</td><td>6</td></tr><tr><td>5 – 7</td><td>12</td></tr><tr><td>7 – 10</td><td>9</td></tr><tr><td>10 – 15</td><td>10</td></tr><tr><td>15 – 17</td><td>4</td></tr></table>
        <div class="question" style="margin-top:6px">Draw a histogram to represent the data above.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">Class size = Upper limit − Lower limit:</span><br/>
          1 – 2: 2 − 1 = 1<br/>
          2 – 3: 3 − 2 = 1<br/>
          3 – 5: 5 − 3 = 2<br/>
          5 – 7: 7 − 5 = 2<br/>
          7 – 10: 10 − 7 = 3<br/>
          10 – 15: 15 − 10 = 5<br/>
          15 – 17: 17 − 15 = 2<br/>
          Minimum class size = 1<br/>
          <span class="method">Adjusted frequency = <span class='frac'><span class='num'>Frequency × Minimum class size</span><span class='den'>Class size</span></span>:</span><br/>
          1 – 2: <span class='frac'><span class='num'>5 × 1</span><span class='den'>1</span></span> = 5<br/>
          2 – 3: <span class='frac'><span class='num'>3 × 1</span><span class='den'>1</span></span> = 3<br/>
          3 – 5: <span class='frac'><span class='num'>6 × 1</span><span class='den'>2</span></span> = 3<br/>
          5 – 7: <span class='frac'><span class='num'>12 × 1</span><span class='den'>2</span></span> = 6<br/>
          7 – 10: <span class='frac'><span class='num'>9 × 1</span><span class='den'>3</span></span> = 3<br/>
          10 – 15: <span class='frac'><span class='num'>10 × 1</span><span class='den'>5</span></span> = 2<br/>
          15 – 17: <span class='frac'><span class='num'>4 × 1</span><span class='den'>2</span></span> = 2<br/>
          <table style="font-size:14px"><tr><th>Age</th><th>Width</th><th>Children</th><th>Adjusted</th></tr><tr><td>1 – 2</td><td>1</td><td>5</td><td>5</td></tr><tr><td>2 – 3</td><td>1</td><td>3</td><td>3</td></tr><tr><td>3 – 5</td><td>2</td><td>6</td><td>3</td></tr><tr><td>5 – 7</td><td>2</td><td>12</td><td>6</td></tr><tr><td>7 – 10</td><td>3</td><td>9</td><td>3</td></tr><tr><td>10 – 15</td><td>5</td><td>10</td><td>2</td></tr><tr><td>15 – 17</td><td>2</td><td>4</td><td>2</td></tr></table>
          <span class="method">Drawing the histogram:</span><br/>
          Step 1: Take the age (in years) on the x-axis.<br/>
          Step 2: Take the adjusted frequency on the y-axis (1 unit = 1 child).<br/>
          Step 3: Draw a kink on the x-axis, as it starts from 1 and not from 0.<br/>
          Step 4: On each class, draw a rectangle whose height is its adjusted frequency.<br/>
          <svg class="ex-img" viewBox="0 0 320 233"><text x="173.5" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Children playing in a park</text><line x1="42" x2="305" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="37" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="42" x2="305" y1="166" y2="166" stroke="rgba(255,255,255,0.14)"/><text x="37" y="169.5" fill="#fff" font-size="9" text-anchor="end">1</text><line x1="42" x2="305" y1="142" y2="142" stroke="rgba(255,255,255,0.14)"/><text x="37" y="145.5" fill="#fff" font-size="9" text-anchor="end">2</text><line x1="42" x2="305" y1="118" y2="118" stroke="rgba(255,255,255,0.14)"/><text x="37" y="121.5" fill="#fff" font-size="9" text-anchor="end">3</text><line x1="42" x2="305" y1="94" y2="94" stroke="rgba(255,255,255,0.14)"/><text x="37" y="97.5" fill="#fff" font-size="9" text-anchor="end">4</text><line x1="42" x2="305" y1="70" y2="70" stroke="rgba(255,255,255,0.14)"/><text x="37" y="73.5" fill="#fff" font-size="9" text-anchor="end">5</text><line x1="42" x2="305" y1="46" y2="46" stroke="rgba(255,255,255,0.14)"/><text x="37" y="49.5" fill="#fff" font-size="9" text-anchor="end">6</text><line x1="42" x2="305" y1="22" y2="22" stroke="rgba(255,255,255,0.14)"/><text x="37" y="25.5" fill="#fff" font-size="9" text-anchor="end">7</text><line x1="42" x2="42" y1="16" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="42" x2="305" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><path fill="none" stroke="#fff" stroke-width="1.2" d="m42 190 3-4 4 8 3-4"/><rect width="15.81" height="120" x="52" y="70" fill="#00E5FF" fill-opacity=".92" stroke="#FFF"/><text x="59.91" y="66" fill="#00E5FF" font-size="9" text-anchor="middle">5</text><rect width="15.81" height="72" x="67.81" y="118" fill="#FA7D4C" fill-opacity=".92" stroke="#FFF"/><text x="75.72" y="114" fill="#FA7D4C" font-size="9" text-anchor="middle">3</text><rect width="31.63" height="72" x="83.63" y="118" fill="#00E676" fill-opacity=".92" stroke="#FFF"/><text x="99.44" y="114" fill="#00E676" font-size="9" text-anchor="middle">3</text><rect width="31.63" height="144" x="115.25" y="46" fill="#FC9425" fill-opacity=".92" stroke="#FFF"/><text x="131.06" y="42" fill="#FC9425" font-size="9" text-anchor="middle">6</text><rect width="47.44" height="72" x="146.88" y="118" fill="#B388FF" fill-opacity=".92" stroke="#FFF"/><text x="170.59" y="114" fill="#B388FF" font-size="9" text-anchor="middle">3</text><rect width="79.06" height="48" x="194.31" y="142" fill="#EE025C" fill-opacity=".92" stroke="#FFF"/><text x="233.84" y="138" fill="#EE025C" font-size="9" text-anchor="middle">2</text><rect width="31.63" height="48" x="273.38" y="142" fill="#40C4FF" fill-opacity=".92" stroke="#FFF"/><text x="289.19" y="138" fill="#40C4FF" font-size="9" text-anchor="middle">2</text><text x="52" y="202" fill="#fff" font-size="8.5" text-anchor="middle">1</text><text x="67.81" y="202" fill="#fff" font-size="8.5" text-anchor="middle">2</text><text x="83.63" y="202" fill="#fff" font-size="8.5" text-anchor="middle">3</text><text x="115.25" y="202" fill="#fff" font-size="8.5" text-anchor="middle">5</text><text x="146.88" y="202" fill="#fff" font-size="8.5" text-anchor="middle">7</text><text x="194.31" y="202" fill="#fff" font-size="8.5" text-anchor="middle">10</text><text x="273.38" y="202" fill="#fff" font-size="8.5" text-anchor="middle">15</text><text x="305" y="202" fill="#fff" font-size="8.5" text-anchor="middle">17</text><text x="173.5" y="229" fill="#fff" font-size="9.5" text-anchor="middle">Age (in years)</text><text x="11" y="106" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 106)">Adjusted frequency</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The histogram is drawn above (heights 5, 3, 3, 6, 3, 2, 2).</span></div><br/>
        </div>

        <div class="question">9. 100 surnames were randomly picked up from a local telephone directory and a frequency distribution of the number of letters in the English alphabet in the surnames was found as follows:</div>
        <table style="font-size:14px"><tr><th>Number of letters</th><th>Number of surnames</th></tr><tr><td>1 – 4</td><td>6</td></tr><tr><td>4 – 6</td><td>30</td></tr><tr><td>6 – 8</td><td>44</td></tr><tr><td>8 – 12</td><td>16</td></tr><tr><td>12 – 20</td><td>4</td></tr></table>
        <div class="question" style="margin-top:6px">(i) Draw a histogram to represent the given information.<br/>(ii) Write the class interval in which the maximum number of surnames lie.</div>
        <div class="solution">
          <span class="subpart">(i) Draw a histogram to represent the given information.</span><br/>
          <strong>Solution:</strong><br/>
          <span class="method">Class size = Upper limit − Lower limit:</span><br/>
          1 – 4: 4 − 1 = 3<br/>
          4 – 6: 6 − 4 = 2<br/>
          6 – 8: 8 − 6 = 2<br/>
          8 – 12: 12 − 8 = 4<br/>
          12 – 20: 20 − 12 = 8<br/>
          Minimum class size = 2<br/>
          <span class="method">Adjusted frequency = <span class='frac'><span class='num'>Frequency × Minimum class size</span><span class='den'>Class size</span></span>:</span><br/>
          1 – 4: <span class='frac'><span class='num'>6 × 2</span><span class='den'>3</span></span> = 4<br/>
          4 – 6: <span class='frac'><span class='num'>30 × 2</span><span class='den'>2</span></span> = 30<br/>
          6 – 8: <span class='frac'><span class='num'>44 × 2</span><span class='den'>2</span></span> = 44<br/>
          8 – 12: <span class='frac'><span class='num'>16 × 2</span><span class='den'>4</span></span> = 8<br/>
          12 – 20: <span class='frac'><span class='num'>4 × 2</span><span class='den'>8</span></span> = 1<br/>
          <table style="font-size:14px"><tr><th>Letters</th><th>Width</th><th>Surnames</th><th>Adjusted</th></tr><tr><td>1 – 4</td><td>3</td><td>6</td><td>4</td></tr><tr><td>4 – 6</td><td>2</td><td>30</td><td>30</td></tr><tr><td>6 – 8</td><td>2</td><td>44</td><td>44</td></tr><tr><td>8 – 12</td><td>4</td><td>16</td><td>8</td></tr><tr><td>12 – 20</td><td>8</td><td>4</td><td>1</td></tr></table>
          <span class="method">Drawing the histogram:</span><br/>
          Step 1: Take the number of letters on the x-axis.<br/>
          Step 2: Take the adjusted frequency on the y-axis (1 unit = 5 surnames).<br/>
          Step 3: Draw a kink on the x-axis, as it starts from 1 and not from 0.<br/>
          Step 4: On each class, draw a rectangle whose height is its adjusted frequency.<br/>
          <svg class="ex-img" viewBox="0 0 320 233"><text x="173.5" y="12" fill="#FF8A65" font-size="10" text-anchor="middle">Letters in 100 surnames</text><line x1="42" x2="305" y1="190" y2="190" stroke="rgba(255,255,255,0.14)"/><text x="37" y="193.5" fill="#fff" font-size="9" text-anchor="end">0</text><line x1="42" x2="305" y1="173.2" y2="173.2" stroke="rgba(255,255,255,0.14)"/><text x="37" y="176.7" fill="#fff" font-size="9" text-anchor="end">5</text><line x1="42" x2="305" y1="156.4" y2="156.4" stroke="rgba(255,255,255,0.14)"/><text x="37" y="159.9" fill="#fff" font-size="9" text-anchor="end">10</text><line x1="42" x2="305" y1="139.6" y2="139.6" stroke="rgba(255,255,255,0.14)"/><text x="37" y="143.1" fill="#fff" font-size="9" text-anchor="end">15</text><line x1="42" x2="305" y1="122.8" y2="122.8" stroke="rgba(255,255,255,0.14)"/><text x="37" y="126.3" fill="#fff" font-size="9" text-anchor="end">20</text><line x1="42" x2="305" y1="106" y2="106" stroke="rgba(255,255,255,0.14)"/><text x="37" y="109.5" fill="#fff" font-size="9" text-anchor="end">25</text><line x1="42" x2="305" y1="89.2" y2="89.2" stroke="rgba(255,255,255,0.14)"/><text x="37" y="92.7" fill="#fff" font-size="9" text-anchor="end">30</text><line x1="42" x2="305" y1="72.4" y2="72.4" stroke="rgba(255,255,255,0.14)"/><text x="37" y="75.9" fill="#fff" font-size="9" text-anchor="end">35</text><line x1="42" x2="305" y1="55.6" y2="55.6" stroke="rgba(255,255,255,0.14)"/><text x="37" y="59.1" fill="#fff" font-size="9" text-anchor="end">40</text><line x1="42" x2="305" y1="38.8" y2="38.8" stroke="rgba(255,255,255,0.14)"/><text x="37" y="42.3" fill="#fff" font-size="9" text-anchor="end">45</text><line x1="42" x2="305" y1="22" y2="22" stroke="rgba(255,255,255,0.14)"/><text x="37" y="25.5" fill="#fff" font-size="9" text-anchor="end">50</text><line x1="42" x2="42" y1="16" y2="190" stroke="#fff" stroke-width="1.2"/><line x1="42" x2="305" y1="190" y2="190" stroke="#fff" stroke-width="1.2"/><path fill="none" stroke="#fff" stroke-width="1.2" d="m42 190 3-4 4 8 3-4"/><rect width="39.95" height="13.44" x="52" y="176.56" fill="#00E5FF" fill-opacity=".92" stroke="#FFF"/><text x="71.97" y="172.56" fill="#00E5FF" font-size="9" text-anchor="middle">4</text><rect width="26.63" height="100.8" x="91.95" y="89.2" fill="#FA7D4C" fill-opacity=".92" stroke="#FFF"/><text x="105.26" y="85.2" fill="#FA7D4C" font-size="9" text-anchor="middle">30</text><rect width="26.63" height="147.84" x="118.58" y="42.16" fill="#00E676" fill-opacity=".92" stroke="#FFF"/><text x="131.89" y="38.16" fill="#00E676" font-size="9" text-anchor="middle">44</text><rect width="53.26" height="26.88" x="145.21" y="163.12" fill="#FC9425" fill-opacity=".92" stroke="#FFF"/><text x="171.84" y="159.12" fill="#FC9425" font-size="9" text-anchor="middle">8</text><rect width="106.53" height="3.36" x="198.47" y="186.64" fill="#B388FF" fill-opacity=".92" stroke="#FFF"/><text x="251.74" y="182.64" fill="#B388FF" font-size="9" text-anchor="middle">1</text><text x="52" y="202" fill="#fff" font-size="8.5" text-anchor="middle">1</text><text x="91.95" y="202" fill="#fff" font-size="8.5" text-anchor="middle">4</text><text x="118.58" y="202" fill="#fff" font-size="8.5" text-anchor="middle">6</text><text x="145.21" y="202" fill="#fff" font-size="8.5" text-anchor="middle">8</text><text x="198.47" y="202" fill="#fff" font-size="8.5" text-anchor="middle">12</text><text x="305" y="202" fill="#fff" font-size="8.5" text-anchor="middle">20</text><text x="173.5" y="229" fill="#fff" font-size="9.5" text-anchor="middle">Number of letters</text><text x="11" y="106" fill="#fff" font-size="9.5" text-anchor="middle" transform="rotate(-90 11 106)">Adjusted frequency</text></svg>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">The histogram is drawn above (heights 4, 30, 44, 8, 1).</span></div><br/>
          <br/>
          <span class="subpart">(ii) Write the class interval in which the maximum number of surnames lie.</span><br/>
          <strong>Solution:</strong><br/>
          Tallest rectangle = 44 surnames<br/>
          Its class interval = 6 – 8<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">6 – 8</span></div><br/>
        </div>
      </div>
`,
  },
};
