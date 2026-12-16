import { ChapterContent } from "../types";

export const c9Math7: ChapterContent = {
  id: "c9-math-7",
  number: 7,
  title: "Quadrilaterals",
  isHtmlView: true,
  introduction:
    "In this chapter, we study the properties of quadrilaterals, specifically parallelograms, and the Mid-point Theorem. We explore the conditions that make a quadrilateral a parallelogram, rectangle, rhombus, or square.",
  exercises: [
    { id: "ex7-1", name: "Ex 7.1", questions: [] },
    { id: "ex7-2", name: "Ex 7.2", questions: [] },
  ],
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #00E5FF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #00E5FF; padding-left: 15px; margin-top: 15px; background: rgba(0, 229, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #00E5FF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #00E5FF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(0, 229, 255, 0.05) !important; border-left: 4px solid #00E5FF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #00E5FF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #00E5FF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #00E5FF !important; font-weight: 700; }
        strong { color: #00E5FF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #00E5FF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(0, 229, 255, 0.05); color: #00E5FF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">

      <div class="step">A <span class="highlight">Quadrilateral</span> is a polygon with four sides, four angles, and four vertices.</div>
      <div class="step">The sum of the angles of a quadrilateral is <span class="highlight">360°</span>.</div>
      
      <h3>Types of Quadrilaterals:</h3>
      <div class="step">1. <strong>Parallelogram:</strong> Opposite sides are parallel and equal. Diagonals bisect each other.</div>
      <div class="step">2. <strong>Rectangle:</strong> A parallelogram with one angle of 90°. Diagonals are equal.</div>
      <div class="step">3. <strong>Rhombus:</strong> A parallelogram with all sides equal. Diagonals bisect at 90°.</div>
      <div class="step">4. <strong>Square:</strong> A parallelogram with all sides equal and each angle 90°.</div>
      <div class="step">5. <strong>Trapezium:</strong> Only one pair of opposite sides is parallel.</div>
      
      <h3>Important Theorems:</h3>
      <div class="step">1. <strong>Mid-point Theorem:</strong> The line segment joining the mid-points of two sides of a triangle is parallel to the third side and half of it. Conversely, a line drawn through the mid-point of one side, parallel to another side, bisects the third side.</div>
      <div class="step">2. A diagonal of a parallelogram divides it into two congruent triangles.</div>
    </div>
`,
  htmlExercises: {
    "ex7-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #00E5FF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #00E5FF; padding-left: 15px; margin-top: 15px; background: rgba(0, 229, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #00E5FF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #00E5FF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(0, 229, 255, 0.05) !important; border-left: 4px solid #00E5FF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #00E5FF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #00E5FF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #00E5FF !important; font-weight: 700; }
        strong { color: #00E5FF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #00E5FF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(0, 229, 255, 0.05); color: #00E5FF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. If the diagonals of a parallelogram are equal, then show that it is a rectangle.</div>
        <svg class="ex-img" viewBox="0 0 240 170"><path fill="none" stroke="#fff" stroke-width="2.5" d="M40 140h160V40H40Z"/><line x1="40" x2="200" y1="140" y2="40" stroke="#39A2D8" stroke-width="2"/><line x1="200" x2="40" y1="140" y2="40" stroke="#39A2D8" stroke-width="2"/><path fill="none" stroke="#fff" d="M192 140v-8h8"/><text x="24" y="154" fill="#fff" font-size="14">A</text><text x="204" y="154" fill="#fff" font-size="14">B</text><text x="204" y="36" fill="#fff" font-size="14">C</text><text x="24" y="36" fill="#fff" font-size="14">D</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a parallelogram and AC = BD<br/>
          To prove: ABCD is a rectangle<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC and ΔDCB:</span><br/>
          AB = DC &nbsp;(Opposite sides of a parallelogram)<br/>
          BC = CB &nbsp;(Common)<br/>
          AC = DB &nbsp;(Given)<br/>
          ∴ ΔABC ≅ ΔDCB &nbsp;(SSS rule)<br/>
          ∴ ∠ABC = ∠DCB &nbsp;(CPCT) ...(1)<br/>
          ∠ABC + ∠DCB = 180° &nbsp;(Co-interior angles, AB ∥ DC)<br/>
          <span class="method">Putting ∠DCB = ∠ABC from (1):</span><br/>
          ∠ABC + ∠ABC = 180°<br/>
          2∠ABC = 180°<br/>
          ∠ABC = <span class='frac'><span class='num'>180°</span><span class='den'>2</span></span><br/>
          ∠ABC = 90°<br/>
          ∴ ABCD is a rectangle &nbsp;(Parallelogram with one angle 90°)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ABCD is a rectangle (Hence proved)</span></div><br/>
        </div>

        <div class="question">2. Show that the diagonals of a square are equal and bisect each other at right angles.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M60 150h120V30H60Z"/><line x1="60" x2="180" y1="150" y2="30" stroke="#39A2D8" stroke-width="2"/><line x1="180" x2="60" y1="150" y2="30" stroke="#39A2D8" stroke-width="2"/><path fill="none" stroke="#fff" d="M124.95 94.95 129.9 90l-4.95-4.95"/><text x="101" y="95" fill="#39A2D8" font-size="14">O</text><text x="44" y="164" fill="#fff" font-size="14">A</text><text x="184" y="164" fill="#fff" font-size="14">B</text><text x="184" y="26" fill="#fff" font-size="14">C</text><text x="44" y="26" fill="#fff" font-size="14">D</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a square and its diagonals AC and BD meet at O<br/>
          To prove: AC = BD, OA = OC, OB = OD and ∠AOB = 90°<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC and ΔDCB:</span><br/>
          AB = DC &nbsp;(Sides of a square)<br/>
          ∠ABC = ∠DCB &nbsp;(Each 90°)<br/>
          BC = CB &nbsp;(Common)<br/>
          ∴ ΔABC ≅ ΔDCB &nbsp;(SAS rule)<br/>
          ∴ AC = DB &nbsp;(CPCT)<br/>
          <span class="method">A square is a parallelogram, so:</span><br/>
          OA = OC &nbsp;(Diagonals of a parallelogram bisect each other)<br/>
          OB = OD &nbsp;(Diagonals of a parallelogram bisect each other)<br/>
          <span class="method">In ΔAOB and ΔAOD:</span><br/>
          AB = AD &nbsp;(Sides of a square)<br/>
          OB = OD &nbsp;(Proved above)<br/>
          AO = AO &nbsp;(Common)<br/>
          ∴ ΔAOB ≅ ΔAOD &nbsp;(SSS rule)<br/>
          ∴ ∠AOB = ∠AOD &nbsp;(CPCT)<br/>
          ∠AOB + ∠AOD = 180° &nbsp;(Linear pair)<br/>
          <span class="method">Putting ∠AOD = ∠AOB:</span><br/>
          ∠AOB + ∠AOB = 180°<br/>
          2∠AOB = 180°<br/>
          ∠AOB = <span class='frac'><span class='num'>180°</span><span class='den'>2</span></span><br/>
          ∠AOB = 90°<br/>
          ∴ AC ⊥ BD<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AC = BD, and the diagonals bisect each other at right angles (Hence proved)</span></div><br/>
        </div>

        <div class="question">3. Diagonal AC of a parallelogram ABCD bisects ∠A (see Fig. 7.11). Show that<br/>(i) it bisects ∠C also,<br/>(ii) ABCD is a rhombus.</div>
        <svg class="ex-img" viewBox="0 0 240 170"><path fill="none" stroke="#fff" stroke-width="2.5" d="M40 150h110l55-95.26H95Z"/><line x1="40" x2="205" y1="150" y2="54.74" stroke="#39A2D8" stroke-width="2"/><path fill="none" stroke="#39A2D8" stroke-width="1.5" d="M58 150a18 18 0 0 0-2.41-9"/><path fill="none" stroke="#39A2D8" stroke-width="1.5" d="M59.05 139a22 22 0 0 0-8.05-8.05"/><text x="24" y="164" fill="#fff" font-size="14">A</text><text x="154" y="164" fill="#fff" font-size="14">B</text><text x="209" y="50.74" fill="#fff" font-size="14">C</text><text x="79" y="50.74" fill="#fff" font-size="14">D</text></svg>
        <div class="solution">
          <span class="subpart">(i) it bisects ∠C also</span><br/>
          <strong>Solution:</strong><br/>
          Given: ABCD is a parallelogram and AC bisects ∠A<br/>
          To prove: AC bisects ∠C<br/>
          <span class="method">Proof:</span><br/>
          ∠DAC = ∠CAB &nbsp;(AC bisects ∠A) ...(1)<br/>
          ∠CAB = ∠ACD &nbsp;(Alternate angles, AB ∥ DC) ...(2)<br/>
          ∠DAC = ∠ACB &nbsp;(Alternate angles, AD ∥ BC) ...(3)<br/>
          <span class="method">From (1), (2) and (3):</span><br/>
          ∠ACD = ∠ACB<br/>
          ∴ AC bisects ∠C<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AC bisects ∠C (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) ABCD is a rhombus</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ABCD is a rhombus<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">From (1) and (2):</span><br/>
          ∠DAC = ∠ACD<br/>
          <span class="method">In ΔADC:</span><br/>
          DC = AD &nbsp;(Sides opposite to equal angles)<br/>
          ∴ ABCD is a rhombus &nbsp;(Parallelogram with adjacent sides equal)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ABCD is a rhombus (Hence proved)</span></div><br/>
        </div>

        <div class="question">4. ABCD is a rectangle in which diagonal AC bisects ∠A as well as ∠C. Show that:<br/>(i) ABCD is a square<br/>(ii) diagonal BD bisects ∠B as well as ∠D.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M60 150h120V30H60Z"/><line x1="60" x2="180" y1="150" y2="30" stroke="#39A2D8" stroke-width="2"/><line x1="180" x2="60" y1="150" y2="30" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M68 150v-8h-8"/><text x="44" y="164" fill="#fff" font-size="14">A</text><text x="184" y="164" fill="#fff" font-size="14">B</text><text x="184" y="26" fill="#fff" font-size="14">C</text><text x="44" y="26" fill="#fff" font-size="14">D</text></svg>
        <div class="solution">
          <span class="subpart">(i) ABCD is a square</span><br/>
          <strong>Solution:</strong><br/>
          Given: ABCD is a rectangle and AC bisects ∠A and ∠C<br/>
          To prove: ABCD is a square<br/>
          <span class="method">Proof:</span><br/>
          ∠A = 90° &nbsp;(Angle of a rectangle)<br/>
          ∠DAC = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>∠A &nbsp;(AC bisects ∠A)<br/>
          ∠DAC = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> × 90°<br/>
          ∠DAC = 45°<br/>
          ∠C = 90° &nbsp;(Angle of a rectangle)<br/>
          ∠DCA = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>∠C &nbsp;(AC bisects ∠C)<br/>
          ∠DCA = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> × 90°<br/>
          ∠DCA = 45°<br/>
          <span class="method">In ΔADC:</span><br/>
          ∠DAC = ∠DCA &nbsp;(Each 45°)<br/>
          ∴ DC = AD &nbsp;(Sides opposite to equal angles)<br/>
          ∴ ABCD is a square &nbsp;(Rectangle with adjacent sides equal)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ABCD is a square (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) diagonal BD bisects ∠B as well as ∠D</span><br/>
          <strong>Solution:</strong><br/>
          To prove: BD bisects ∠B and ∠D<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABD:</span><br/>
          AB = AD &nbsp;(Sides of a square)<br/>
          ∠ABD = ∠ADB &nbsp;(Angles opposite to equal sides)<br/>
          ∠ABD + ∠ADB + ∠BAD = 180° &nbsp;(Angle sum property)<br/>
          ∠ABD + ∠ABD + 90° = 180°<br/>
          2∠ABD + 90° = 180°<br/>
          <span class="method">Transposing 90° to RHS:</span><br/>
          2∠ABD = 180° − 90°<br/>
          2∠ABD = 90°<br/>
          ∠ABD = <span class='frac'><span class='num'>90°</span><span class='den'>2</span></span><br/>
          ∠ABD = 45°<br/>
          ∠ADB = 45° &nbsp;(Equal to ∠ABD)<br/>
          ∠DBC = ∠ABC − ∠ABD<br/>
          ∠DBC = 90° − 45°<br/>
          ∠DBC = 45°<br/>
          ∠ABD = ∠DBC &nbsp;(Each 45°)<br/>
          ∴ BD bisects ∠B<br/>
          ∠BDC = ∠ADC − ∠ADB<br/>
          ∠BDC = 90° − 45°<br/>
          ∠BDC = 45°<br/>
          ∠ADB = ∠BDC &nbsp;(Each 45°)<br/>
          ∴ BD bisects ∠D<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">BD bisects ∠B as well as ∠D (Hence proved)</span></div><br/>
        </div>

        <div class="question">5. In parallelogram ABCD, two points P and Q are taken on diagonal BD such that DP = BQ (see Fig. 7.12). Show that:<br/>(i) ΔAPD ≅ ΔCQB<br/>(ii) AP = CQ<br/>(iii) ΔAQB ≅ ΔCPD<br/>(iv) AQ = CP<br/>(v) APCQ is a parallelogram</div>
        <svg class="ex-img" viewBox="0 0 240 170"><path fill="none" stroke="#fff" stroke-width="2.5" d="M125 25 25 125l90 15L215 40Z"/><line x1="25" x2="215" y1="125" y2="40" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="125" x2="158" y1="25" y2="65.5" stroke="#39A2D8" stroke-width="2"/><line x1="158" x2="115" y1="65.5" y2="140" stroke="#39A2D8" stroke-width="2"/><line x1="115" x2="82" y1="140" y2="99.5" stroke="#39A2D8" stroke-width="2"/><line x1="82" x2="125" y1="99.5" y2="25" stroke="#39A2D8" stroke-width="2"/><text x="121" y="19" fill="#fff" font-size="14">A</text><text x="11" y="129" fill="#fff" font-size="14">B</text><text x="111" y="156" fill="#fff" font-size="14">C</text><text x="219" y="44" fill="#fff" font-size="14">D</text><text x="160" y="59.5" fill="#39A2D8" font-size="14">P</text><text x="76" y="115.5" fill="#39A2D8" font-size="14">Q</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔAPD ≅ ΔCQB</span><br/>
          <strong>Solution:</strong><br/>
          Given: ABCD is a parallelogram, P and Q are on BD and DP = BQ<br/>
          To prove: ΔAPD ≅ ΔCQB<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAPD and ΔCQB:</span><br/>
          AD = CB &nbsp;(Opposite sides of a parallelogram)<br/>
          ∠ADP = ∠CBQ &nbsp;(Alternate angles, AD ∥ BC)<br/>
          DP = BQ &nbsp;(Given)<br/>
          ∴ ΔAPD ≅ ΔCQB &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔAPD ≅ ΔCQB (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) AP = CQ</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AP = CQ<br/>
          <span class="method">Proof:</span><br/>
          ΔAPD ≅ ΔCQB &nbsp;(From (i))<br/>
          ∴ AP = CQ &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AP = CQ (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iii) ΔAQB ≅ ΔCPD</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ΔAQB ≅ ΔCPD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAQB and ΔCPD:</span><br/>
          AB = CD &nbsp;(Opposite sides of a parallelogram)<br/>
          ∠ABQ = ∠CDP &nbsp;(Alternate angles, AB ∥ DC)<br/>
          BQ = DP &nbsp;(Given)<br/>
          ∴ ΔAQB ≅ ΔCPD &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔAQB ≅ ΔCPD (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iv) AQ = CP</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AQ = CP<br/>
          <span class="method">Proof:</span><br/>
          ΔAQB ≅ ΔCPD &nbsp;(From (iii))<br/>
          ∴ AQ = CP &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AQ = CP (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(v) APCQ is a parallelogram</span><br/>
          <strong>Solution:</strong><br/>
          To prove: APCQ is a parallelogram<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In quadrilateral APCQ:</span><br/>
          AP = CQ &nbsp;(From (ii))<br/>
          AQ = CP &nbsp;(From (iv))<br/>
          ∴ APCQ is a parallelogram &nbsp;(Both pairs of opposite sides are equal)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">APCQ is a parallelogram (Hence proved)</span></div><br/>
        </div>

        <div class="question">6. ABCD is a parallelogram and AP and CQ are perpendiculars from vertices A and C on diagonal BD (see Fig. 7.13). Show that<br/>(i) ΔAPB ≅ ΔCQD<br/>(ii) AP = CQ</div>
        <svg class="ex-img" viewBox="0 0 240 170"><path fill="none" stroke="#fff" stroke-width="2.5" d="M30 140h160l25-100H55Z"/><line x1="190" x2="55" y1="140" y2="40" stroke="#fff" stroke-width="2.5"/><line x1="30" x2="86.69" y1="140" y2="63.47" stroke="#39A2D8" stroke-dasharray="4,3" stroke-width="2"/><line x1="215" x2="158.31" y1="40" y2="116.53" stroke="#39A2D8" stroke-dasharray="4,3" stroke-width="2"/><path fill="none" stroke="#fff" d="m81.93 69.9-6.43-4.76 4.76-6.43"/><path fill="none" stroke="#fff" d="m163.07 110.1 6.43 4.76-4.76 6.43"/><text x="14" y="154" fill="#fff" font-size="14">A</text><text x="192" y="156" fill="#fff" font-size="14">B</text><text x="219" y="38" fill="#fff" font-size="14">C</text><text x="41" y="36" fill="#fff" font-size="14">D</text><text x="82.69" y="55.47" fill="#39A2D8" font-size="14">P</text><text x="144.31" y="130.53" fill="#39A2D8" font-size="14">Q</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔAPB ≅ ΔCQD</span><br/>
          <strong>Solution:</strong><br/>
          Given: ABCD is a parallelogram, AP ⊥ BD and CQ ⊥ BD<br/>
          To prove: ΔAPB ≅ ΔCQD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAPB and ΔCQD:</span><br/>
          ∠APB = ∠CQD &nbsp;(Each 90°)<br/>
          ∠ABP = ∠CDQ &nbsp;(Alternate angles, AB ∥ DC)<br/>
          AB = CD &nbsp;(Opposite sides of a parallelogram)<br/>
          ∴ ΔAPB ≅ ΔCQD &nbsp;(AAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔAPB ≅ ΔCQD (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) AP = CQ</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AP = CQ<br/>
          <span class="method">Proof:</span><br/>
          ΔAPB ≅ ΔCQD &nbsp;(From (i))<br/>
          ∴ AP = CQ &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AP = CQ (Hence proved)</span></div><br/>
        </div>

        <div class="question">7. ABCD is a trapezium in which AB ∥ CD and AD = BC (see Fig. 7.14). Show that<br/>(i) ∠A = ∠B<br/>(ii) ∠C = ∠D<br/>(iii) ΔABC ≅ ΔBAD<br/>(iv) diagonal AC = diagonal BD<br/>[Hint : Extend AB and draw a line through C parallel to DA intersecting AB produced at E.]</div>
        <svg class="ex-img" viewBox="0 0 240 170"><line x1="70" x2="150" y1="40" y2="40" stroke="#fff" stroke-width="2.5"/><line x1="150" x2="225" y1="40" y2="40" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="70" x2="30" y1="40" y2="140" stroke="#fff" stroke-width="2.5"/><line x1="30" x2="190" y1="140" y2="140" stroke="#fff" stroke-width="2.5"/><line x1="150" x2="190" y1="40" y2="140" stroke="#fff" stroke-width="2.5"/><line x1="190" x2="230" y1="140" y2="40" stroke="#39A2D8" stroke-dasharray="4,3" stroke-width="2"/><text x="58" y="34" fill="#fff" font-size="14">A</text><text x="146" y="32" fill="#fff" font-size="14">B</text><text x="194" y="154" fill="#fff" font-size="14">C</text><text x="16" y="154" fill="#fff" font-size="14">D</text><text x="232" y="32" fill="#39A2D8" font-size="14">E</text></svg>
        <div class="solution">
          <span class="subpart">(i) ∠A = ∠B</span><br/>
          <strong>Solution:</strong><br/>
          Given: ABCD is a trapezium, AB ∥ CD and AD = BC<br/>
          To prove: ∠A = ∠B<br/>
          Construction: Extend AB and draw CE ∥ DA meeting AB produced at E.<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In quadrilateral AECD:</span><br/>
          AE ∥ DC &nbsp;(AB ∥ DC)<br/>
          AD ∥ EC &nbsp;(Construction)<br/>
          ∴ AECD is a parallelogram &nbsp;(Both pairs of opposite sides parallel)<br/>
          AD = CE &nbsp;(Opposite sides of a parallelogram)<br/>
          AD = BC &nbsp;(Given)<br/>
          ∴ BC = CE<br/>
          <span class="method">In ΔBCE:</span><br/>
          ∠CBE = ∠CEB &nbsp;(Angles opposite to equal sides) ...(1)<br/>
          ∠A + ∠CEB = 180° &nbsp;(Co-interior angles, AD ∥ CE) ...(2)<br/>
          ∠ABC + ∠CBE = 180° &nbsp;(Linear pair) ...(3)<br/>
          <span class="method">From (2) and (3):</span><br/>
          ∠A + ∠CEB = ∠ABC + ∠CBE<br/>
          <span class="method">Putting ∠CEB = ∠CBE from (1):</span><br/>
          ∠A + ∠CBE = ∠ABC + ∠CBE<br/>
          <span class="method">Subtracting ∠CBE from both sides:</span><br/>
          ∠A = ∠ABC<br/>
          ∴ ∠A = ∠B<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠A = ∠B (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) ∠C = ∠D</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ∠C = ∠D<br/>
          <span class="method">Proof:</span><br/>
          ∠A + ∠D = 180° &nbsp;(Co-interior angles, AB ∥ DC) ...(4)<br/>
          ∠B + ∠C = 180° &nbsp;(Co-interior angles, AB ∥ DC) ...(5)<br/>
          <span class="method">From (4) and (5):</span><br/>
          ∠A + ∠D = ∠B + ∠C<br/>
          <span class="method">Putting ∠A = ∠B from (i):</span><br/>
          ∠B + ∠D = ∠B + ∠C<br/>
          <span class="method">Subtracting ∠B from both sides:</span><br/>
          ∠D = ∠C<br/>
          ∴ ∠C = ∠D<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠C = ∠D (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iii) ΔABC ≅ ΔBAD</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ΔABC ≅ ΔBAD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC and ΔBAD:</span><br/>
          AB = BA &nbsp;(Common)<br/>
          ∠ABC = ∠BAD &nbsp;(From (i))<br/>
          BC = AD &nbsp;(Given)<br/>
          ∴ ΔABC ≅ ΔBAD &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABC ≅ ΔBAD (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iv) diagonal AC = diagonal BD</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AC = BD<br/>
          <span class="method">Proof:</span><br/>
          ΔABC ≅ ΔBAD &nbsp;(From (iii))<br/>
          ∴ AC = BD &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AC = BD (Hence proved)</span></div><br/>
        </div>
      </div>
`,
    "ex7-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #00E5FF; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #00E5FF; padding-left: 15px; margin-top: 15px; background: rgba(0, 229, 255, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #00E5FF !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #00E5FF !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(0, 229, 255, 0.05) !important; border-left: 4px solid #00E5FF !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #00E5FF !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #00E5FF !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #00E5FF !important; font-weight: 700; }
        strong { color: #00E5FF !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #00E5FF; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(0, 229, 255, 0.05); color: #00E5FF; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. ABCD is a quadrilateral in which P, Q, R and S are mid-points of the sides AB, BC, CD and DA. AC is a diagonal. Show that : </br> (i) SR ∥ AC and SR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC </br> (ii) PQ = SR  </br>(iii) PQRS is a parallelogram.</div>
        <svg class="ex-img" viewBox="0 0 240 170"><path fill="none" stroke="#fff" stroke-width="2.5" d="m30 140 160 10 25-110L80 25Z"/><path fill="none" stroke="#39A2D8" stroke-width="2" d="m110 145 92.5-50-55-62.5-92.5 50Z"/><line x1="30" x2="215" y1="140" y2="40" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><text x="16" y="152" fill="#fff" font-size="14">A</text><text x="192" y="166" fill="#fff" font-size="14">B</text><text x="219" y="40" fill="#fff" font-size="14">C</text><text x="74" y="19" fill="#fff" font-size="14">D</text><text x="106" y="161" fill="#39A2D8" font-size="14">P</text><text x="208.5" y="99" fill="#39A2D8" font-size="14">Q</text><text x="145.5" y="26.5" fill="#39A2D8" font-size="14">R</text><text x="39" y="82.5" fill="#39A2D8" font-size="14">S</text></svg>
        <div class="solution">
          <span class="subpart">(i) SR ∥ AC and SR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC</span><br/>
          <strong>Solution:</strong><br/>
          Given: P, Q, R and S are the mid-points of AB, BC, CD and DA<br/>
          To prove: SR ∥ AC and SR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔACD:</span><br/>
          S is the mid-point of AD &nbsp;(Given)<br/>
          R is the mid-point of CD &nbsp;(Given)<br/>
          ∴ SR ∥ AC &nbsp;(Mid-point Theorem)<br/>
          ∴ SR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC &nbsp;(Mid-point Theorem) ...(1)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">SR ∥ AC and SR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) PQ = SR</span><br/>
          <strong>Solution:</strong><br/>
          To prove: PQ = SR<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC:</span><br/>
          P is the mid-point of AB &nbsp;(Given)<br/>
          Q is the mid-point of BC &nbsp;(Given)<br/>
          ∴ PQ ∥ AC &nbsp;(Mid-point Theorem) ...(2)<br/>
          ∴ PQ = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC &nbsp;(Mid-point Theorem) ...(3)<br/>
          <span class="method">From (1) and (3):</span><br/>
          PQ = SR<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">PQ = SR (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iii) PQRS is a parallelogram</span><br/>
          <strong>Solution:</strong><br/>
          To prove: PQRS is a parallelogram<br/>
          <span class="method">Proof:</span><br/>
          SR ∥ AC &nbsp;(From (i))<br/>
          PQ ∥ AC &nbsp;(From (2))<br/>
          ∴ PQ ∥ SR &nbsp;(Lines parallel to the same line)<br/>
          PQ = SR &nbsp;(From (ii))<br/>
          ∴ PQRS is a parallelogram &nbsp;(One pair of opposite sides equal and parallel)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">PQRS is a parallelogram (Hence proved)</span></div><br/>
        </div>

        <div class="question">2. ABCD is a rhombus and P, Q, R and S are the mid-points of the sides AB, BC, CD and DA respectively. Show that the quadrilateral PQRS is a rectangle.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="m20 90 100 70 100-70-100-70Z"/><path fill="none" stroke="#39A2D8" stroke-width="2" d="M70 125h100V55H70Z"/><line x1="20" x2="220" y1="90" y2="90" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="120" x2="120" y1="160" y2="20" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><text x="6" y="94" fill="#fff" font-size="14">A</text><text x="116" y="176" fill="#fff" font-size="14">B</text><text x="224" y="94" fill="#fff" font-size="14">C</text><text x="116" y="14" fill="#fff" font-size="14">D</text><text x="56" y="137" fill="#39A2D8" font-size="14">P</text><text x="174" y="137" fill="#39A2D8" font-size="14">Q</text><text x="174" y="51" fill="#39A2D8" font-size="14">R</text><text x="56" y="51" fill="#39A2D8" font-size="14">S</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a rhombus and P, Q, R, S are the mid-points of AB, BC, CD, DA<br/>
          To prove: PQRS is a rectangle<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC:</span><br/>
          PQ ∥ AC &nbsp;(Mid-point Theorem)<br/>
          PQ = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC &nbsp;(Mid-point Theorem)<br/>
          <span class="method">In ΔADC:</span><br/>
          SR ∥ AC &nbsp;(Mid-point Theorem)<br/>
          SR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC &nbsp;(Mid-point Theorem)<br/>
          ∴ PQ ∥ SR &nbsp;(Both parallel to AC)<br/>
          PQ = SR &nbsp;(Both equal to <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC)<br/>
          ∴ PQRS is a parallelogram &nbsp;(One pair of opposite sides equal and parallel)<br/>
          <span class="method">In ΔBCD:</span><br/>
          QR ∥ BD &nbsp;(Mid-point Theorem)<br/>
          Let AC and BD meet at O, PQ meet BD at M and QR meet AC at N.<br/>
          <span class="method">In quadrilateral OMQN:</span><br/>
          MQ ∥ ON &nbsp;(PQ ∥ AC)<br/>
          QN ∥ MO &nbsp;(QR ∥ BD)<br/>
          ∴ OMQN is a parallelogram &nbsp;(Both pairs of opposite sides parallel)<br/>
          ∠MQN = ∠MON &nbsp;(Opposite angles of a parallelogram)<br/>
          ∠MON = 90° &nbsp;(Diagonals of a rhombus are perpendicular)<br/>
          ∠MQN = 90°<br/>
          ∠PQR = 90° &nbsp;(∠PQR is the same angle as ∠MQN)<br/>
          ∴ PQRS is a rectangle &nbsp;(Parallelogram with one angle 90°)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">PQRS is a rectangle (Hence proved)</span></div><br/>
        </div>

        <div class="question">3. ABCD is a rectangle and P, Q, R and S are mid-points of the sides AB, BC, CD and DA respectively. Show that the quadrilateral PQRS is a rhombus.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M30 150h180V40H30Z"/><path fill="none" stroke="#39A2D8" stroke-width="2" d="m120 150 90-55-90-55-90 55Z"/><line x1="30" x2="210" y1="150" y2="40" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="210" x2="30" y1="150" y2="40" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><text x="14" y="164" fill="#fff" font-size="14">A</text><text x="214" y="164" fill="#fff" font-size="14">B</text><text x="214" y="36" fill="#fff" font-size="14">C</text><text x="14" y="36" fill="#fff" font-size="14">D</text><text x="116" y="166" fill="#39A2D8" font-size="14">P</text><text x="216" y="99" fill="#39A2D8" font-size="14">Q</text><text x="116" y="34" fill="#39A2D8" font-size="14">R</text><text x="14" y="99" fill="#39A2D8" font-size="14">S</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a rectangle and P, Q, R, S are the mid-points of AB, BC, CD, DA<br/>
          To prove: PQRS is a rhombus<br/>
          Construction: Join AC and BD.<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC:</span><br/>
          PQ = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC &nbsp;(Mid-point Theorem)<br/>
          <span class="method">In ΔADC:</span><br/>
          SR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC &nbsp;(Mid-point Theorem)<br/>
          <span class="method">In ΔBCD:</span><br/>
          QR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>BD &nbsp;(Mid-point Theorem)<br/>
          <span class="method">In ΔABD:</span><br/>
          PS = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>BD &nbsp;(Mid-point Theorem)<br/>
          AC = BD &nbsp;(Diagonals of a rectangle are equal)<br/>
          <span class="method">Putting BD = AC:</span><br/>
          QR = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC<br/>
          PS = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC<br/>
          PQ, QR, RS and SP are each equal to <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AC.<br/>
          ∴ PQRS is a rhombus &nbsp;(All four sides are equal)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">PQRS is a rhombus (Hence proved)</span></div><br/>
        </div>

        <div class="question">4. ABCD is a trapezium in which AB ∥ DC, BD is a diagonal and E is the mid-point of AD. A line is drawn through E parallel to AB intersecting BC at F. Show that F is the mid-point of BC.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M20 150h200L170 40H60Z"/><line x1="220" x2="60" y1="150" y2="40" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="40" x2="195" y1="95" y2="95" stroke="#39A2D8" stroke-width="2"/><text x="4" y="164" fill="#fff" font-size="14">A</text><text x="224" y="164" fill="#fff" font-size="14">B</text><text x="174" y="36" fill="#fff" font-size="14">C</text><text x="44" y="36" fill="#fff" font-size="14">D</text><text x="24" y="99" fill="#39A2D8" font-size="14">E</text><text x="201" y="99" fill="#39A2D8" font-size="14">F</text><text x="136" y="111" fill="#39A2D8" font-size="14">G</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a trapezium, AB ∥ DC, E is the mid-point of AD and EF ∥ AB<br/>
          To prove: F is the mid-point of BC<br/>
          <span class="method">Proof:</span><br/>
          Let EF meet BD at G.<br/>
          <span class="method">In ΔABD:</span><br/>
          E is the mid-point of AD &nbsp;(Given)<br/>
          EG ∥ AB &nbsp;(EF ∥ AB)<br/>
          ∴ G is the mid-point of BD &nbsp;(Converse of Mid-point Theorem)<br/>
          <span class="method">In ΔBDC:</span><br/>
          G is the mid-point of BD &nbsp;(Proved above)<br/>
          GF ∥ DC &nbsp;(EF ∥ AB and AB ∥ DC)<br/>
          ∴ F is the mid-point of BC &nbsp;(Converse of Mid-point Theorem)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">F is the mid-point of BC (Hence proved)</span></div><br/>
        </div>

        <div class="question">5. In a parallelogram ABCD, E and F are the mid-points of sides AB and CD respectively. Show that the line segments AF and EC trisect the diagonal BD.</div>
        <svg class="ex-img" viewBox="0 0 240 170"><path fill="none" stroke="#fff" stroke-width="2.5" d="M20 140h150l50-100H70Z"/><line x1="170" x2="70" y1="140" y2="40" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="20" x2="145" y1="140" y2="40" stroke="#39A2D8" stroke-width="2"/><line x1="95" x2="220" y1="140" y2="40" stroke="#39A2D8" stroke-width="2"/><text x="4" y="154" fill="#fff" font-size="14">A</text><text x="174" y="154" fill="#fff" font-size="14">B</text><text x="224" y="36" fill="#fff" font-size="14">C</text><text x="54" y="36" fill="#fff" font-size="14">D</text><text x="91" y="156" fill="#39A2D8" font-size="14">E</text><text x="141" y="34" fill="#39A2D8" font-size="14">F</text><text x="85.33" y="78.33" fill="#39A2D8" font-size="14">P</text><text x="147.67" y="108.67" fill="#39A2D8" font-size="14">Q</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a parallelogram, E and F are the mid-points of AB and CD<br/>
          To prove: AF and EC trisect the diagonal BD<br/>
          <span class="method">Proof:</span><br/>
          Let AF meet BD at P and EC meet BD at Q.<br/>
          AB = DC &nbsp;(Opposite sides of a parallelogram)<br/>
          <span class="method">Dividing both sides by 2:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AB = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>DC<br/>
          AE = FC &nbsp;(E and F are mid-points)<br/>
          AE ∥ FC &nbsp;(AB ∥ DC)<br/>
          ∴ AECF is a parallelogram &nbsp;(One pair of opposite sides equal and parallel)<br/>
          ∴ AF ∥ EC &nbsp;(Opposite sides of a parallelogram)<br/>
          <span class="method">In ΔDQC:</span><br/>
          F is the mid-point of DC &nbsp;(Given)<br/>
          FP ∥ CQ &nbsp;(AF ∥ EC)<br/>
          ∴ P is the mid-point of DQ &nbsp;(Converse of Mid-point Theorem)<br/>
          DP = PQ ...(1)<br/>
          <span class="method">In ΔBPA:</span><br/>
          E is the mid-point of AB &nbsp;(Given)<br/>
          EQ ∥ AP &nbsp;(EC ∥ AF)<br/>
          ∴ Q is the mid-point of BP &nbsp;(Converse of Mid-point Theorem)<br/>
          PQ = QB ...(2)<br/>
          <span class="method">From (1) and (2):</span><br/>
          DP, PQ and QB are equal.<br/>
          ∴ AF and EC trisect BD<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AF and EC trisect the diagonal BD (Hence proved)</span></div><br/>
        </div>

        <div class="question">6. ABC is a triangle right angled at C. A line through the mid-point M of hypotenuse AB and parallel to BC intersects AC at D. Show that </br> (i) D is the mid-point of AC </br> (ii) MD &perp; AC </br> (iii) CM = MA = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AB.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M210 150 40 30v120Z"/><line x1="125" x2="125" y1="90" y2="150" stroke="#39A2D8" stroke-width="2"/><line x1="40" x2="125" y1="150" y2="90" stroke="#39A2D8" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M48 150v-8h-8"/><path fill="none" stroke="#fff" d="M132 150v-7h-7"/><text x="214" y="164" fill="#fff" font-size="14">A</text><text x="36" y="24" fill="#fff" font-size="14">B</text><text x="24" y="164" fill="#fff" font-size="14">C</text><text x="131" y="86" fill="#39A2D8" font-size="14">M</text><text x="121" y="166" fill="#39A2D8" font-size="14">D</text></svg>
        <div class="solution">
          <span class="subpart">(i) D is the mid-point of AC</span><br/>
          <strong>Solution:</strong><br/>
          Given: ∠C = 90°, M is the mid-point of AB and MD ∥ BC<br/>
          To prove: D is the mid-point of AC<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC:</span><br/>
          M is the mid-point of AB &nbsp;(Given)<br/>
          MD ∥ BC &nbsp;(Given)<br/>
          ∴ D is the mid-point of AC &nbsp;(Converse of Mid-point Theorem)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">D is the mid-point of AC (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) MD ⊥ AC</span><br/>
          <strong>Solution:</strong><br/>
          To prove: MD ⊥ AC<br/>
          <span class="method">Proof:</span><br/>
          ∠ADM = ∠ACB &nbsp;(Corresponding angles, MD ∥ BC)<br/>
          ∠ADM = 90° &nbsp;(∠C is a right angle)<br/>
          ∴ MD ⊥ AC<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">MD ⊥ AC (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iii) CM = MA = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AB</span><br/>
          <strong>Solution:</strong><br/>
          To prove: CM = MA and MA = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AB<br/>
          <span class="method">Proof:</span><br/>
          ∠ADM + ∠CDM = 180° &nbsp;(Linear pair)<br/>
          90° + ∠CDM = 180°<br/>
          ∠CDM = 180° − 90°<br/>
          ∠CDM = 90°<br/>
          <span class="method">In ΔAMD and ΔCMD:</span><br/>
          AD = CD &nbsp;(D is the mid-point of AC)<br/>
          ∠ADM = ∠CDM &nbsp;(Each 90°)<br/>
          DM = DM &nbsp;(Common)<br/>
          ∴ ΔAMD ≅ ΔCMD &nbsp;(SAS rule)<br/>
          ∴ CM = MA &nbsp;(CPCT)<br/>
          MA = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AB &nbsp;(M is the mid-point of AB)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">CM = MA = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AB (Hence proved)</span></div><br/>
        </div>
      </div>
`,
  },
  mcqs: [
    {
      id: "m1",
      question: "The sum of all angles of a quadrilateral is:",
      options: ["180°", "270°", "360°", "400°"],
      correctAnswer: "C",

      explanation: "A diagonal splits a quadrilateral into two triangles: 2 × 180° = 360°.",
    },
    {
      id: "m2",
      question:
        "If the diagonals of a quadrilateral bisect each other, then it is a:",
      options: ["Trapezium", "Parallelogram", "Kite", "None"],
      correctAnswer: "B",

      explanation: "A quadrilateral whose diagonals bisect each other is a parallelogram.",
    },
    {
      id: "m3",
      question: "A quadrilateral with all sides equal and one angle 90° is a:",
      options: ["Rhombus", "Rectangle", "Square", "Trapezium"],
      correctAnswer: "C",

      explanation: "All sides equal with a right angle makes the quadrilateral a square.",
    },
    {
      id: "m4",
      question: "The diagonals of a rhombus bisect each other at:",
      options: ["30°", "45°", "60°", "90°"],
      correctAnswer: "D",

      explanation: "The diagonals of a rhombus bisect each other at right angles, i.e. 90°.",
    },
    {
      id: "m5",
      question:
        "If three angles of a quadrilateral are 75°, 90°, and 75°, the fourth angle is:",
      options: ["90°", "95°", "105°", "120°"],
      correctAnswer: "D",

      explanation: "Fourth angle = 360° − (75° + 90° + 75°) = 360° − 240° = 120°.",
    },
    {
      id: "m6",
      question:
        "The line joining the mid-points of two sides of a triangle is:",
      options: [
        "Parallel to third side",
        "Half of third side",
        "Both A and B",
        "None",
      ],
      correctAnswer: "C",

      explanation: "Mid-point Theorem: the line is parallel to the third side and half of it.",
    },
    {
      id: "m7",
      question: "Diagonals of which quadrilateral are always equal?",
      options: ["Parallelogram", "Rhombus", "Rectangle", "Trapezium"],
      correctAnswer: "C",

      explanation: "The diagonals of a rectangle are always equal in length.",
    },
    {
      id: "m8",
      question: "A diagonal of a parallelogram divides it into two:",
      options: [
        "Isosceles triangles",
        "Congruent triangles",
        "Equilateral triangles",
        "Right triangles",
      ],
      correctAnswer: "B",

      explanation: "A diagonal divides a parallelogram into two congruent triangles.",
    },
    {
      id: "m9",
      question: "In a parallelogram ABCD, if ∠A = 100°, then ∠B is:",
      options: ["80°", "100°", "90°", "180°"],
      correctAnswer: "A",

      explanation: "Adjacent angles of a parallelogram add to 180°, so ∠B = 180° − 100° = 80°.",
    },
    {
      id: "m10",
      question: "Every square is a:",
      options: ["Rhombus", "Rectangle", "Parallelogram", "All of these"],
      correctAnswer: "D",

      explanation: "A square is a rhombus, a rectangle and a parallelogram, all at once.",
    },
    {
      id: "m11",
      question: "In a parallelogram, the opposite sides are:",
      options: ["Equal", "Perpendicular to each other", "Of different lengths", "Half of each other"],
      correctAnswer: "A",
      explanation: "In a parallelogram, each pair of opposite sides is equal.",
    },
    {
      id: "m12",
      question: "In a parallelogram ABCD, if ∠A = 70°, then ∠C is:",
      options: ["110°", "70°", "140°", "20°"],
      correctAnswer: "B",
      explanation: "Opposite angles of a parallelogram are equal, so ∠C = ∠A = 70°.",
    },
    {
      id: "m13",
      question: "A quadrilateral with exactly one pair of parallel sides is a:",
      options: ["Rhombus", "Square", "Rectangle", "Trapezium"],
      correctAnswer: "D",
      explanation: "A trapezium has only one pair of parallel sides.",
    },
    {
      id: "m14",
      question: "Each angle of a rectangle is:",
      options: ["90°", "60°", "120°", "180°"],
      correctAnswer: "A",
      explanation: "A rectangle is a parallelogram with every angle equal to 90°.",
    },
    {
      id: "m15",
      question: "The angles of a quadrilateral are in the ratio 1 : 2 : 3 : 4. The largest angle is:",
      options: ["36°", "108°", "144°", "160°"],
      correctAnswer: "C",
      explanation: "360° ÷ 10 = 36°, so the angles are 36°, 72°, 108° and 144°.",
    },
    {
      id: "m16",
      question: "In △ABC, D and E are the mid-points of AB and AC. If BC = 10 cm, then DE is:",
      options: ["20 cm", "5 cm", "10 cm", "2.5 cm"],
      correctAnswer: "B",
      explanation: "By the Mid-point Theorem, DE = 1/2 × BC = 1/2 × 10 = 5 cm.",
    },
    {
      id: "m17",
      question: "If each pair of opposite sides of a quadrilateral is equal, then it is a:",
      options: ["Parallelogram", "Trapezium", "Kite", "General quadrilateral"],
      correctAnswer: "A",
      explanation: "A quadrilateral with both pairs of opposite sides equal is a parallelogram.",
    },
    {
      id: "m18",
      question: "A line through the mid-point of one side of a triangle, parallel to another side, bisects the:",
      options: ["Third side", "Opposite angle", "Opposite vertex", "Perimeter"],
      correctAnswer: "A",
      explanation: "By the converse of the Mid-point Theorem, it bisects the third side.",
    },
    {
      id: "m19",
      question: "Two adjacent angles of a parallelogram are equal. Each of them is:",
      options: ["45°", "90°", "60°", "120°"],
      correctAnswer: "B",
      explanation: "Adjacent angles add to 180°; if equal, each is 180° ÷ 2 = 90°.",
    },
    {
      id: "m20",
      question: "The diagonals of a square are:",
      options: ["Unequal and perpendicular", "Equal but not perpendicular", "Unequal and not perpendicular", "Equal and perpendicular"],
      correctAnswer: "D",
      explanation: "The diagonals of a square are equal and bisect each other at right angles.",
    },
  ],
};
