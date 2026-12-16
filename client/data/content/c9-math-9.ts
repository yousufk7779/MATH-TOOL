import { ChapterContent } from "../types";

export const c9Math9: ChapterContent = {
  id: "c9-math-9",
  number: 9,
  title: "Heron's Formula",
  isHtmlView: true,
  introduction:
    "Heron's formula is used to calculate the area of a triangle when the lengths of all three sides are known. Unlike the standard formula (1/2 × base × height), Heron's formula does not require the height of the triangle, making it extremely useful for any triangle with given side lengths.",
  exercises: [
    { id: "ex9-1", name: "Ex 9.1", questions: [] },
  ],
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #9CCC65; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #9CCC65; padding-left: 15px; margin-top: 15px; background: rgba(156, 204, 101, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #9CCC65 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #9CCC65 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(156, 204, 101, 0.05) !important; border-left: 4px solid #9CCC65 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #9CCC65 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #9CCC65 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #9CCC65 !important; font-weight: 700; }
        strong { color: #9CCC65 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #9CCC65; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(156, 204, 101, 0.05); color: #9CCC65; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">

      <div class="step">For a triangle with sides <span class="highlight">a, b, and c</span>:</div>
      
      <h3>1. Semi-perimeter (s):</h3>
      <div class="formula-box">s = (a + b + c) / 2</div>

      <h3>2. Heron's Formula for Area:</h3>
      <div class="formula-box">Area = &radic;[s(s − a)(s − b)(s − c)]</div>

      <h3>Applications:</h3>
      <div class="step">1. Finding the area of any triangle when height is not given.</div>
      <div class="step">2. Finding the area of quadrilaterals by dividing them into two triangles.</div>
    </div>
`,
  htmlExercises: {
    "ex9-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #9CCC65; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #9CCC65; padding-left: 15px; margin-top: 15px; background: rgba(156, 204, 101, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #9CCC65 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #9CCC65 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(156, 204, 101, 0.05) !important; border-left: 4px solid #9CCC65 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #9CCC65 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #9CCC65 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #9CCC65 !important; font-weight: 700; }
        strong { color: #9CCC65 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #9CCC65; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(156, 204, 101, 0.05); color: #9CCC65; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. A traffic signal board, indicating 'SCHOOL AHEAD', is an equilateral triangle with side 'a'. Find the area of the signal board, using Heron's formula. If its perimeter is 180 cm, what will be the area?</div>
        <svg class="ex-img" viewBox="0 0 240 190"><path fill="rgba(156,204,101,0.12)" stroke="#9CCC65" stroke-width="2.5" d="M40 165h160L120 26.44Z"/><text x="116.5" y="187" fill="#fff" font-size="13">a</text><text x="59.15" y="92.22" fill="#fff" font-size="13">a</text><text x="173.85" y="92.22" fill="#fff" font-size="13">a</text><text x="92" y="118" fill="#fff" font-size="13">SCHOOL</text><text x="97" y="137" fill="#fff" font-size="13">AHEAD</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Each side of the equilateral triangle = a<br/>
          <span class="method">Using Heron's formula, Area = √[s(s − a)(s − b)(s − c)]:</span><br/>
          s = <span class='frac'><span class='num'>a + b + c</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>a + a + a</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>3a</span><span class='den'>2</span></span><br/>
          s − a = <span class='frac'><span class='num'>3a</span><span class='den'>2</span></span> − a<br/>
          s − a = <span class='frac'><span class='num'>3a − 2a</span><span class='den'>2</span></span><br/>
          s − a = <span class='frac'><span class='num'>a</span><span class='den'>2</span></span><br/>
          s − b = <span class='frac'><span class='num'>3a</span><span class='den'>2</span></span> − a<br/>
          s − b = <span class='frac'><span class='num'>3a − 2a</span><span class='den'>2</span></span><br/>
          s − b = <span class='frac'><span class='num'>a</span><span class='den'>2</span></span><br/>
          s − c = <span class='frac'><span class='num'>3a</span><span class='den'>2</span></span> − a<br/>
          s − c = <span class='frac'><span class='num'>3a − 2a</span><span class='den'>2</span></span><br/>
          s − c = <span class='frac'><span class='num'>a</span><span class='den'>2</span></span><br/>
          Area = √[s(s − a)(s − b)(s − c)]<br/>
          Area = √[<span class='frac'><span class='num'>3a</span><span class='den'>2</span></span> × <span class='frac'><span class='num'>a</span><span class='den'>2</span></span> × <span class='frac'><span class='num'>a</span><span class='den'>2</span></span> × <span class='frac'><span class='num'>a</span><span class='den'>2</span></span>]<br/>
          Area = √[<span class='frac'><span class='num'>3a⁴</span><span class='den'>16</span></span>]<br/>
          Area = <span class='frac'><span class='num'>√3 × √a⁴</span><span class='den'>√16</span></span><br/>
          Area = <span class='frac'><span class='num'>√3 × a²</span><span class='den'>4</span></span><br/>
          Area = <span class='frac'><span class='num'>√3</span><span class='den'>4</span></span>a²<br/>
          <span class="method">When perimeter = 180 cm:</span><br/>
          a + a + a = 180<br/>
          3a = 180<br/>
          a = <span class='frac'><span class='num'>180</span><span class='den'>3</span></span><br/>
          a = 60 cm<br/>
          <span class="method">Putting a = 60 cm:</span><br/>
          Area = <span class='frac'><span class='num'>√3</span><span class='den'>4</span></span> × (60)²<br/>
          Area = <span class='frac'><span class='num'>√3</span><span class='den'>4</span></span> × 3600<br/>
          Area = √3 × 900<br/>
          Area = 900√3 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Area = <span class='frac'><span class='num'>√3</span><span class='den'>4</span></span>a²; for perimeter 180 cm, Area = 900√3 cm²</span></div><br/>
        </div>

        <div class="question">2. The triangular side walls of a flyover have been used for advertisements. The sides of the walls are 122 m, 22 m and 120 m. The advertisements yield an earning of ₹5000 per m² per year. A company hired one of its walls for 3 months. How much rent did it pay?</div>
        <svg class="ex-img" viewBox="0 0 240 100"><path fill="rgba(156,204,101,0.12)" stroke="#9CCC65" stroke-width="2.5" d="M15 70h174V38.1Z"/><path fill="none" stroke="#fff" d="M182 70v-7h7"/><text x="84.5" y="92" fill="#fff" font-size="13">120 m</text><text x="80.87" y="42.33" fill="#fff" font-size="13">122 m</text><text x="195" y="59.05" fill="#fff" font-size="13">22 m</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          a = 122 m, b = 22 m and c = 120 m<br/>
          <span class="method">Using Heron's formula, Area = √[s(s − a)(s − b)(s − c)]:</span><br/>
          s = <span class='frac'><span class='num'>a + b + c</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>122 + 22 + 120</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>264</span><span class='den'>2</span></span><br/>
          s = 132 m<br/>
          s − a = 132 − 122<br/>
          s − a = 10 m<br/>
          s − b = 132 − 22<br/>
          s − b = 110 m<br/>
          s − c = 132 − 120<br/>
          s − c = 12 m<br/>
          Area = √[132 × 10 × 110 × 12]<br/>
          Area = √[(11 × 12) × 10 × (11 × 10) × 12]<br/>
          Area = √[11 × 11 × 12 × 12 × 10 × 10]<br/>
          Area = 11 × 12 × 10<br/>
          Area = 1320 m²<br/>
          <span class="method">Rent for 1 year:</span><br/>
          Rent = ₹(1320 × 5000)<br/>
          Rent = ₹66,00,000<br/>
          <span class="method">Rent for 3 months:</span><br/>
          Rent = ₹(<span class='frac'><span class='num'>3</span><span class='den'>12</span></span> × 66,00,000)<br/>
          Rent = ₹(<span class='frac'><span class='num'>1</span><span class='den'>4</span></span> × 66,00,000)<br/>
          Rent = ₹16,50,000<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Total rent = ₹16,50,000</span></div><br/>
        </div>

        <div class="question">3. There is a slide in a park. One of its side walls has been painted in some colour with a message "KEEP THE PARK GREEN AND CLEAN". If the sides of the wall are 15 m, 11 m and 6 m, find the area painted in colour.</div>
        <svg class="ex-img" viewBox="0 0 240 115"><path fill="rgba(156,204,101,0.12)" stroke="#9CCC65" stroke-width="2.5" d="M22 75h195l-60.67-49.03Z"/><text x="105.5" y="97" fill="#fff" font-size="13">15 m</text><text x="67.7" y="39.52" fill="#fff" font-size="13">11 m</text><text x="188.49" y="45.38" fill="#fff" font-size="13">6 m</text><text x="22" y="110" fill="#9CCC65" font-size="10">KEEP THE PARK GREEN AND CLEAN</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          a = 15 m, b = 11 m and c = 6 m<br/>
          <span class="method">Using Heron's formula, Area = √[s(s − a)(s − b)(s − c)]:</span><br/>
          s = <span class='frac'><span class='num'>a + b + c</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>15 + 11 + 6</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>32</span><span class='den'>2</span></span><br/>
          s = 16 m<br/>
          s − a = 16 − 15<br/>
          s − a = 1 m<br/>
          s − b = 16 − 11<br/>
          s − b = 5 m<br/>
          s − c = 16 − 6<br/>
          s − c = 10 m<br/>
          Area = √[16 × 1 × 5 × 10]<br/>
          Area = √800<br/>
          Area = √(400 × 2)<br/>
          Area = √400 × √2<br/>
          Area = 20√2 m²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Area painted in colour = 20√2 m²</span></div><br/>
        </div>

        <div class="question">4. Find the area of a triangle two sides of which are 18cm and 10cm and the perimeter is 42cm.</div>
        <svg class="ex-img" viewBox="0 0 240 130"><path fill="rgba(156,204,101,0.12)" stroke="#9CCC65" stroke-width="2.5" d="M38 105h162l-57-69.65Z"/><text x="101.5" y="127" fill="#fff" font-size="13">18 cm</text><text x="58.26" y="61.01" fill="#fff" font-size="13">14 cm</text><text x="174.54" y="66.95" fill="#fff" font-size="13">10 cm</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          a = 18 cm and b = 10 cm<br/>
          Let the third side = c cm<br/>
          a + b + c = 42<br/>
          18 + 10 + c = 42<br/>
          28 + c = 42<br/>
          c = 42 − 28<br/>
          c = 14 cm<br/>
          <span class="method">Using Heron's formula, Area = √[s(s − a)(s − b)(s − c)]:</span><br/>
          s = <span class='frac'><span class='num'>a + b + c</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>18 + 10 + 14</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>42</span><span class='den'>2</span></span><br/>
          s = 21 cm<br/>
          s − a = 21 − 18<br/>
          s − a = 3 cm<br/>
          s − b = 21 − 10<br/>
          s − b = 11 cm<br/>
          s − c = 21 − 14<br/>
          s − c = 7 cm<br/>
          Area = √[21 × 3 × 11 × 7]<br/>
          Area = √[(3 × 7) × 3 × 11 × 7]<br/>
          Area = √[3 × 3 × 7 × 7 × 11]<br/>
          Area = 3 × 7√11<br/>
          Area = 21√11 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Area = 21√11 cm²</span></div><br/>
        </div>

        <div class="question">5. Sides of a triangle are in the ratio of 12 : 17 : 25 and its perimeter is 540cm. Find its area.</div>
        <svg class="ex-img" viewBox="0 0 240 110"><path fill="rgba(156,204,101,0.12)" stroke="#9CCC65" stroke-width="2.5" d="M30 85h180L99.12 33.16Z"/><text x="99" y="107" fill="#fff" font-size="13">250 cm</text><text x="25.8" y="50.48" fill="#fff" font-size="13">120 cm</text><text x="142.83" y="52.3" fill="#fff" font-size="13">170 cm</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let the sides be 12x cm, 17x cm and 25x cm<br/>
          12x + 17x + 25x = 540<br/>
          54x = 540<br/>
          x = <span class='frac'><span class='num'>540</span><span class='den'>54</span></span><br/>
          x = 10<br/>
          a = 12 × 10<br/>
          a = 120 cm<br/>
          b = 17 × 10<br/>
          b = 170 cm<br/>
          c = 25 × 10<br/>
          c = 250 cm<br/>
          <span class="method">Using Heron's formula, Area = √[s(s − a)(s − b)(s − c)]:</span><br/>
          s = <span class='frac'><span class='num'>a + b + c</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>120 + 170 + 250</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>540</span><span class='den'>2</span></span><br/>
          s = 270 cm<br/>
          s − a = 270 − 120<br/>
          s − a = 150 cm<br/>
          s − b = 270 − 170<br/>
          s − b = 100 cm<br/>
          s − c = 270 − 250<br/>
          s − c = 20 cm<br/>
          Area = √[270 × 150 × 100 × 20]<br/>
          Area = √[(270 × 20) × (150 × 100)]<br/>
          Area = √[5400 × 15000]<br/>
          Area = √81000000<br/>
          Area = √(9000 × 9000)<br/>
          Area = 9000 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Area = 9000 cm²</span></div><br/>
        </div>

        <div class="question">6. An isosceles triangle has perimeter 30 cm and each of the equal sides is 12 cm. Find the area of the triangle.</div>
        <svg class="ex-img" viewBox="0 0 240 175"><path fill="rgba(156,204,101,0.12)" stroke="#9CCC65" stroke-width="2.5" d="M87 150h66L120 22.19Z"/><text x="106" y="172" fill="#fff" font-size="13">6 cm</text><text x="53.13" y="86.85" fill="#fff" font-size="13">12 cm</text><text x="147.99" y="87.85" fill="#fff" font-size="13">12 cm</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          a = 12 cm and b = 12 cm<br/>
          Let the third side = c cm<br/>
          a + b + c = 30<br/>
          12 + 12 + c = 30<br/>
          24 + c = 30<br/>
          c = 30 − 24<br/>
          c = 6 cm<br/>
          <span class="method">Using Heron's formula, Area = √[s(s − a)(s − b)(s − c)]:</span><br/>
          s = <span class='frac'><span class='num'>a + b + c</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>12 + 12 + 6</span><span class='den'>2</span></span><br/>
          s = <span class='frac'><span class='num'>30</span><span class='den'>2</span></span><br/>
          s = 15 cm<br/>
          s − a = 15 − 12<br/>
          s − a = 3 cm<br/>
          s − b = 15 − 12<br/>
          s − b = 3 cm<br/>
          s − c = 15 − 6<br/>
          s − c = 9 cm<br/>
          Area = √[15 × 3 × 3 × 9]<br/>
          Area = √[15 × 81]<br/>
          Area = √81 × √15<br/>
          Area = 9√15 cm²<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Area = 9√15 cm²</span></div><br/>
        </div>
      </div>
`,
  },
  mcqs: [
    {
      id: "m1",
      question: "Heron's Formula for area of a triangle is:",
      options: [
        "1/2 × b × h",
        "√[s(s − a)(s − b)(s − c)]",
        "a + b + c",
        "None of these",
      ],
      correctAnswer: "B",

      explanation: "Heron's formula: Area = √[s(s − a)(s − b)(s − c)].",
    },
    {
      id: "m2",
      question:
        "If the perimeter of an equilateral triangle is 60cm, then its side is:",
      options: ["10cm", "20cm", "30cm", "60cm"],
      correctAnswer: "B",

      explanation: "All three sides are equal, so side = 60 ÷ 3 = 20 cm.",
    },
    {
      id: "m3",
      question: "Semi-perimeter 's' is equal to:",
      options: ["a + b + c", "(a+b+c)/2", "(a+b+c)/3", "2(a+b+c)"],
      correctAnswer: "B",

      explanation: "Semi-perimeter is half the perimeter: s = (a + b + c)/2.",
    },
    {
      id: "m4",
      question: "Area of an equilateral triangle with side 'a' is:",
      options: ["(√3/4)a²", "(√3/2)a²", "a²/4", "√3a²"],
      correctAnswer: "A",

      explanation: "For an equilateral triangle of side a, area = (√3/4)a².",
    },
    {
      id: "m5",
      question: "If sides of a triangle are 3cm, 4cm, 5cm, its area is:",
      options: ["6 cm²", "12 cm²", "15 cm²", "20 cm²"],
      correctAnswer: "A",

      explanation: "s = 6, so area = √(6 × 3 × 2 × 1) = √36 = 6 cm².",
    },
    {
      id: "m6",
      question: "Heron's formula is particularly useful when:",
      options: [
        "Height is given",
        "All three sides are given",
        "Base is given",
        "Angle is given",
      ],
      correctAnswer: "B",

      explanation: "Heron's formula needs only the three sides, not the height.",
    },
    {
      id: "m7",
      question:
        "If semi-perimeter is 15 and sides are 10, 10, 10, then area is:",
      options: ["√[15×5×5×5]", "15√5", "25√15", "None"],
      correctAnswer: "A",

      explanation: "s − a = 15 − 10 = 5 for each side, so area = √[15×5×5×5].",
    },
    {
      id: "m8",
      question: "The unit of area in Heron's formula will be:",
      options: ["cm", "cm²", "cm³", "Any of these"],
      correctAnswer: "B",

      explanation: "Area is always in square units, so the unit is cm².",
    },
    {
      id: "m9",
      question: "If a = b = c, then s − a is:",
      options: ["a/2", "s/2", "0", "a"],
      correctAnswer: "A",

      explanation: "s = 3a/2, so s − a = 3a/2 − a = a/2.",
    },
    {
      id: "m10",
      question:
        "A quadrilateral can be divided into _____ triangles to find its area using Heron's formula.",
      options: ["Two", "Three", "Four", "One"],
      correctAnswer: "A",

      explanation: "A diagonal divides a quadrilateral into two triangles.",
    },
    {
      id: "m11",
      question: "The perimeter of a triangle with sides 5 cm, 6 cm and 7 cm is:",
      options: ["11 cm", "9 cm", "18 cm", "30 cm"],
      correctAnswer: "C",
      explanation: "Perimeter = 5 + 6 + 7 = 18 cm.",
    },
    {
      id: "m12",
      question: "The semi-perimeter of a triangle with sides 7 cm, 8 cm and 9 cm is:",
      options: ["24 cm", "8 cm", "16 cm", "12 cm"],
      correctAnswer: "D",
      explanation: "s = (7 + 8 + 9)/2 = 24/2 = 12 cm.",
    },
    {
      id: "m13",
      question: "A diagonal divides a quadrilateral into two triangles of areas 20 cm² and 15 cm². The area of the quadrilateral is:",
      options: ["5 cm²", "300 cm²", "35 cm²", "70 cm²"],
      correctAnswer: "C",
      explanation: "Area of the quadrilateral = 20 + 15 = 35 cm².",
    },
    {
      id: "m14",
      question: "The area of a triangle with sides 5 cm, 12 cm and 13 cm is:",
      options: ["60 cm²", "65 cm²", "15 cm²", "30 cm²"],
      correctAnswer: "D",
      explanation: "s = 15, so area = √(15 × 10 × 3 × 2) = √900 = 30 cm².",
    },
    {
      id: "m15",
      question: "The area of an equilateral triangle of side 4 cm is:",
      options: ["16√3 cm²", "2√3 cm²", "4√3 cm²", "8√3 cm²"],
      correctAnswer: "C",
      explanation: "Area = (√3/4) × 4² = (√3/4) × 16 = 4√3 cm².",
    },
    {
      id: "m16",
      question: "In Heron's formula, the letters a, b and c stand for the:",
      options: ["Angles", "Heights", "Medians", "Sides"],
      correctAnswer: "D",
      explanation: "a, b and c are the lengths of the three sides of the triangle.",
    },
    {
      id: "m17",
      question: "If s = 9 cm and a = 5 cm, then s − a is:",
      options: ["14 cm", "45 cm", "4 cm", "9/5 cm"],
      correctAnswer: "C",
      explanation: "s − a = 9 − 5 = 4 cm.",
    },
    {
      id: "m18",
      question: "An isosceles triangle has perimeter 30 cm and each equal side 12 cm. Its base is:",
      options: ["18 cm", "12 cm", "8 cm", "6 cm"],
      correctAnswer: "D",
      explanation: "Base = 30 − (12 + 12) = 30 − 24 = 6 cm.",
    },
    {
      id: "m19",
      question: "The area of a triangle with sides 5 cm, 5 cm and 6 cm is:",
      options: ["15 cm²", "30 cm²", "12 cm²", "24 cm²"],
      correctAnswer: "C",
      explanation: "s = 8, so area = √(8 × 3 × 3 × 2) = √144 = 12 cm².",
    },
    {
      id: "m20",
      question: "The sides of a triangle are in the ratio 3 : 4 : 5 and its perimeter is 24 cm. Its longest side is:",
      options: ["5 cm", "8 cm", "6 cm", "10 cm"],
      correctAnswer: "D",
      explanation: "Each part = 24 ÷ 12 = 2 cm, so the longest side = 5 × 2 = 10 cm.",
    },
  ],
};
