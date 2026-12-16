import { ChapterContent } from "../types";

export const c9Math8: ChapterContent = {
  id: "c9-math-8",
  number: 8,
  title: "Circles",
  isHtmlView: true,
  introduction:
    "In this chapter, we study the properties of circles, including chords, arcs, and the angles they subtend. We explore important theorems regarding perpendiculars from the centre to a chord, equal chords and their distances from the centre, and angles subtended by arcs of a circle.",
  exercises: [
    { id: "ex8-1", name: "Ex 8.1", questions: [] },
    { id: "ex8-2", name: "Ex 8.2", questions: [] },
    { id: "ex8-3", name: "Ex 8.3", questions: [] },
  ],
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF5252; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF5252; padding-left: 15px; margin-top: 15px; background: rgba(255, 82, 82, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF5252 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF5252 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 82, 82, 0.05) !important; border-left: 4px solid #FF5252 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF5252 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF5252 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF5252 !important; font-weight: 700; }
        strong { color: #FF5252 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF5252; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 82, 82, 0.05); color: #FF5252; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">

      <div class="step">A <span class="highlight">Circle</span> is a collection of all points in a plane which are at a constant distance (radius) from a fixed point (centre).</div>
      
      <h3>Key Terms:</h3>
      <div class="step"><span class="highlight">Chord:</span> A line segment joining any two points on the circle. The longest chord is the <span class="highlight">Diameter</span>.</div>
      <div class="step"><span class="highlight">Arc:</span> A piece of a circle between two points. A diameter divides a circle into two equal arcs called <span class="highlight">Semicircles</span>.</div>
      <div class="step"><span class="highlight">Segment:</span> Region between a chord and either of its arcs.</div>
      <div class="step"><span class="highlight">Sector:</span> Region between an arc and two radii joining the centre to the endpoints of the arc.</div>

      <h3>Important Theorems:</h3>
      <div class="step">1. Equal chords subtend equal angles at the centre.</div>
      <div class="step">2. Perpendicular from the centre to a chord bisects the chord.</div>
      <div class="step">3. Equal chords are equidistant from the centre.</div>
      <div class="step">4. The angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining part of the circle. So, the angle in a semicircle is 90&deg;.</div>
      <div class="step">5. Angles in the same segment of a circle are equal.</div>
      <div class="step">6. The sum of either pair of opposite angles of a cyclic quadrilateral is 180&deg;. Conversely, if the sum of a pair of opposite angles of a quadrilateral is 180&deg;, the quadrilateral is cyclic.</div>
    </div>
`,
  htmlExercises: {
    "ex8-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF5252; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF5252; padding-left: 15px; margin-top: 15px; background: rgba(255, 82, 82, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF5252 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF5252 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 82, 82, 0.05) !important; border-left: 4px solid #FF5252 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF5252 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF5252 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF5252 !important; font-weight: 700; }
        strong { color: #FF5252 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF5252; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 82, 82, 0.05); color: #FF5252; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. Recall that two circles are congruent if they have the same radii. Prove that equal chords of congruent circles subtend equal angles at their centres.</div>
        <svg class="ex-img" viewBox="0 0 290 155"><circle cx="70" cy="80" r="55" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="215" cy="80" r="55" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="70" cy="80" r="2.5" fill="#fff"/><circle cx="215" cy="80" r="2.5" fill="#fff"/><line x1="70" x2="22.37" y1="80" y2="107.5" stroke="#fff" stroke-width="1.5"/><line x1="70" x2="117.63" y1="80" y2="107.5" stroke="#fff" stroke-width="1.5"/><line x1="215" x2="163.32" y1="80" y2="98.81" stroke="#fff" stroke-width="1.5"/><line x1="215" x2="257.13" y1="80" y2="115.35" stroke="#fff" stroke-width="1.5"/><text x="65" y="73" fill="#fff" font-size="14">O</text><text x="209" y="73" fill="#fff" font-size="14">O′</text><text x="6.61" y="119" fill="#fff" font-size="14">A</text><text x="124.39" y="119" fill="#fff" font-size="14">B</text><text x="146.6" y="108.26" fill="#fff" font-size="14">C</text><text x="262.59" y="128.71" fill="#fff" font-size="14">D</text><line x1="22.37" x2="117.63" y1="107.5" y2="107.5" stroke="#FF5252" stroke-width="2.5"/><line x1="163.32" x2="257.13" y1="98.81" y2="115.35" stroke="#FF5252" stroke-width="2.5"/></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: Two congruent circles with centres O and O′, chord AB = chord CD<br/>
          To prove: ∠AOB = ∠CO′D<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAOB and ΔCO′D:</span><br/>
          OA = O′C  (Radii of congruent circles)<br/>
          OB = O′D  (Radii of congruent circles)<br/>
          AB = CD  (Given)<br/>
          ∴ ΔAOB ≅ ΔCO′D  (SSS rule)<br/>
          ∴ ∠AOB = ∠CO′D  (CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠AOB = ∠CO′D (Hence proved)</span></div><br/>
        </div>

        <div class="question">2. Prove that if chords of congruent circles subtend equal angles at their centres, then the chords are equal.</div>
        <svg class="ex-img" viewBox="0 0 290 155"><circle cx="70" cy="80" r="55" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="215" cy="80" r="55" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="70" cy="80" r="2.5" fill="#fff"/><circle cx="215" cy="80" r="2.5" fill="#fff"/><line x1="70" x2="22.37" y1="80" y2="107.5" stroke="#fff" stroke-width="1.5"/><line x1="70" x2="117.63" y1="80" y2="107.5" stroke="#fff" stroke-width="1.5"/><line x1="215" x2="163.32" y1="80" y2="98.81" stroke="#fff" stroke-width="1.5"/><line x1="215" x2="257.13" y1="80" y2="115.35" stroke="#fff" stroke-width="1.5"/><text x="65" y="73" fill="#fff" font-size="14">O</text><text x="209" y="73" fill="#fff" font-size="14">O′</text><text x="6.61" y="119" fill="#fff" font-size="14">A</text><text x="124.39" y="119" fill="#fff" font-size="14">B</text><text x="146.6" y="108.26" fill="#fff" font-size="14">C</text><text x="262.59" y="128.71" fill="#fff" font-size="14">D</text><line x1="22.37" x2="117.63" y1="107.5" y2="107.5" stroke="#fff" stroke-width="2.5"/><line x1="163.32" x2="257.13" y1="98.81" y2="115.35" stroke="#fff" stroke-width="2.5"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M57.88 87a14 14 0 0 0 24.24 0"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M201.84 84.79A14 14 0 0 0 225.72 89"/></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: Two congruent circles with centres O and O′, ∠AOB = ∠CO′D<br/>
          To prove: AB = CD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAOB and ΔCO′D:</span><br/>
          OA = O′C  (Radii of congruent circles)<br/>
          ∠AOB = ∠CO′D  (Given)<br/>
          OB = O′D  (Radii of congruent circles)<br/>
          ∴ ΔAOB ≅ ΔCO′D  (SAS rule)<br/>
          ∴ AB = CD  (CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AB = CD (Hence proved)</span></div><br/>
        </div>
      </div>
`,
    "ex8-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF5252; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF5252; padding-left: 15px; margin-top: 15px; background: rgba(255, 82, 82, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF5252 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF5252 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 82, 82, 0.05) !important; border-left: 4px solid #FF5252 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF5252 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF5252 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF5252 !important; font-weight: 700; }
        strong { color: #FF5252 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF5252; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 82, 82, 0.05); color: #FF5252; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. Two circles of radii 5 cm and 3 cm intersect at two points and the distance between their centres is 4 cm. Find the length of the common chord.</div>
        <svg class="ex-img" viewBox="0 0 270 250"><circle cx="110" cy="125" r="100" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="190" cy="125" r="60" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="110" x2="190" y1="125" y2="125" stroke="#fff" stroke-width="2.5"/><line x1="110" x2="190" y1="125" y2="65" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="190" x2="190" y1="65" y2="185" stroke="#FF5252" stroke-width="2.5"/><path fill="none" stroke="#fff" d="M183 125v-7h7"/><circle cx="110" cy="125" r="2.5" fill="#fff"/><circle cx="190" cy="125" r="2.5" fill="#fff"/><text x="104" y="142" fill="#fff" font-size="14">O</text><text x="172" y="142" fill="#fff" font-size="14">O′</text><text x="186" y="58" fill="#FF5252" font-size="14">P</text><text x="186" y="203" fill="#FF5252" font-size="14">Q</text><text x="110" y="89" fill="#FF5252" font-size="11">5 cm</text><text x="198" y="99" fill="#FF5252" font-size="11">3 cm</text><text x="138" y="140" fill="#FF5252" font-size="11">4 cm</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: OP = 5 cm, O′P = 3 cm, OO′ = 4 cm<br/>
          Let PQ be the common chord and let OO′ meet PQ at M.<br/>
          OO′ ⊥ PQ and PM = MQ  (O and O′ are both equidistant from P and Q)<br/>
          Let OM = x cm<br/>
          O′M = (4 − x) cm<br/>
          <span class="method">In right ΔOMP:</span><br/>
          PM² = OP² − OM²<br/>
          PM² = 5² − x²<br/>
          PM² = 25 − x²  ...(1)<br/>
          <span class="method">In right ΔO′MP:</span><br/>
          PM² = O′P² − O′M²<br/>
          PM² = 3² − (4 − x)²<br/>
          <span class="method">Using (a − b)² = a² − 2ab + b²:</span><br/>
          PM² = 9 − (16 − 8x + x²)<br/>
          PM² = 9 − 16 + 8x − x²<br/>
          PM² = −7 + 8x − x²  ...(2)<br/>
          <span class="method">From (1) and (2):</span><br/>
          25 − x² = −7 + 8x − x²<br/>
          <span class="method">Adding x² to both sides:</span><br/>
          25 = −7 + 8x<br/>
          <span class="method">Transposing −7 to LHS:</span><br/>
          25 + 7 = 8x<br/>
          32 = 8x<br/>
          x = <span class='frac'><span class='num'>32</span><span class='den'>8</span></span><br/>
          x = 4<br/>
          <span class="method">Putting x = 4 in (1):</span><br/>
          PM² = 25 − (4)²<br/>
          PM² = 25 − 16<br/>
          PM² = 9<br/>
          PM = √9<br/>
          PM = 3 cm<br/>
          PQ = 2 × PM<br/>
          PQ = 2 × 3<br/>
          PQ = 6 cm<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Length of the common chord = 6 cm</span></div><br/>
        </div>

        <div class="question">2. If two equal chords of a circle intersect within the circle, prove that the segments of one chord are equal to corresponding segments of the other chord.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="56.58" x2="201.81" y1="178.59" y2="145.06" stroke="#fff" stroke-width="2.5"/><line x1="151.48" x2="169.65" y1="43.04" y2="190.99" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="129.19" y1="122" y2="161.83" stroke="#FF5252" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="120" x2="160.57" y1="122" y2="117.02" stroke="#FF5252" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="120" x2="165.05" y1="122" y2="153.55" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#fff" d="m127.84 155.98 5.85-1.35 1.35 5.85"/><path fill="none" stroke="#fff" d="m154.61 117.75.74 5.96 5.95-.73"/><circle cx="120" cy="122" r="2.5" fill="#fff"/><text x="114" y="116" fill="#fff" font-size="14">O</text><text x="42.38" y="192.25" fill="#fff" font-size="14">A</text><text x="209.82" y="153.59" fill="#fff" font-size="14">B</text><text x="151.79" y="35.96" fill="#fff" font-size="14">C</text><text x="172.74" y="206.54" fill="#fff" font-size="14">D</text><text x="172.02" y="166.58" fill="#FF5252" font-size="14">E</text><text x="127.84" y="180.47" fill="#FF5252" font-size="14">M</text><text x="169.97" y="120.31" fill="#FF5252" font-size="14">N</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: Equal chords AB and CD of a circle with centre O intersect at E<br/>
          To prove: AE = CE and BE = DE<br/>
          Construction: Draw OM ⊥ AB, ON ⊥ CD and join OE.<br/>
          <span class="method">Proof:</span><br/>
          OM = ON  (Equal chords are equidistant from the centre)<br/>
          <span class="method">In ΔOME and ΔONE:</span><br/>
          ∠OME = ∠ONE  (Each 90°)<br/>
          OE = OE  (Common)<br/>
          OM = ON  (Proved above)<br/>
          ∴ ΔOME ≅ ΔONE  (RHS rule)<br/>
          ∴ ME = NE  (CPCT)  ...(1)<br/>
          AM = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>AB  (Perpendicular from the centre bisects the chord)<br/>
          CN = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>CD  (Perpendicular from the centre bisects the chord)<br/>
          AB = CD  (Given)<br/>
          ∴ AM = CN  ...(2)<br/>
          <span class="method">Adding (1) and (2):</span><br/>
          AM + ME = CN + NE<br/>
          AE = CE  ...(3)<br/>
          <span class="method">Subtracting (3) from AB = CD:</span><br/>
          AB − AE = CD − CE<br/>
          BE = DE<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AE = CE and BE = DE (Hence proved)</span></div><br/>
        </div>

        <div class="question">3. If two equal chords of a circle intersect within the circle, prove that the line joining the point of intersection to the centre makes equal angles with the chords.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="56.58" x2="201.81" y1="178.59" y2="145.06" stroke="#fff" stroke-width="2.5"/><line x1="151.48" x2="169.65" y1="43.04" y2="190.99" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="129.19" y1="122" y2="161.83" stroke="#FF5252" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="120" x2="160.57" y1="122" y2="117.02" stroke="#FF5252" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="120" x2="165.05" y1="122" y2="153.55" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#fff" d="m127.84 155.98 5.85-1.35 1.35 5.85"/><path fill="none" stroke="#fff" d="m154.61 117.75.74 5.96 5.95-.73"/><circle cx="120" cy="122" r="2.5" fill="#fff"/><text x="114" y="116" fill="#fff" font-size="14">O</text><text x="42.38" y="192.25" fill="#fff" font-size="14">A</text><text x="209.82" y="153.59" fill="#fff" font-size="14">B</text><text x="151.79" y="35.96" fill="#fff" font-size="14">C</text><text x="172.74" y="206.54" fill="#fff" font-size="14">D</text><text x="172.02" y="166.58" fill="#FF5252" font-size="14">E</text><text x="127.84" y="180.47" fill="#FF5252" font-size="14">M</text><text x="169.97" y="120.31" fill="#FF5252" font-size="14">N</text><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M152.76 144.95a15 15 0 0 0-2.33 11.97"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M149.49 142.65a19 19 0 0 1 13.25-7.96"/></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: Equal chords AB and CD of a circle with centre O intersect at E<br/>
          To prove: ∠OEM = ∠OEN<br/>
          Construction: Draw OM ⊥ AB, ON ⊥ CD and join OE.<br/>
          <span class="method">Proof:</span><br/>
          OM = ON  (Equal chords are equidistant from the centre)<br/>
          <span class="method">In ΔOME and ΔONE:</span><br/>
          ∠OME = ∠ONE  (Each 90°)<br/>
          OE = OE  (Common)<br/>
          OM = ON  (Proved above)<br/>
          ∴ ΔOME ≅ ΔONE  (RHS rule)<br/>
          ∴ ∠OEM = ∠OEN  (CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠OEM = ∠OEN, so OE makes equal angles with the chords (Hence proved)</span></div><br/>
        </div>

        <div class="question">4. If a line intersects two concentric circles (circles with the same centre) with centre O at A, B, C and D, prove that AB = CD (see Fig. 8.12).</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="120" r="90" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="120" cy="120" r="55" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="33.61" x2="226.91" y1="183.37" y2="113.01" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="130.26" y1="120" y2="148.19" stroke="#FF5252" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="m128.21 142.55 5.64-2.05 2.05 5.64"/><circle cx="120" cy="120" r="2.5" fill="#fff"/><circle cx="50.52" cy="177.21" r="2.5" fill="#FF5252"/><circle cx="86.94" cy="163.96" r="2.5" fill="#FF5252"/><circle cx="173.58" cy="132.42" r="2.5" fill="#FF5252"/><circle cx="210" cy="119.17" r="2.5" fill="#FF5252"/><text x="115" y="113" fill="#fff" font-size="14">O</text><text x="44.52" y="195.21" fill="#fff" font-size="14">A</text><text x="84.94" y="181.96" fill="#fff" font-size="14">B</text><text x="176.58" y="148.42" fill="#fff" font-size="14">C</text><text x="214" y="135.17" fill="#fff" font-size="14">D</text><text x="127.26" y="166.19" fill="#FF5252" font-size="14">M</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: Two concentric circles with centre O; a line meets them at A, B, C and D<br/>
          To prove: AB = CD<br/>
          Construction: Draw OM ⊥ AD.<br/>
          <span class="method">Proof:</span><br/>
          AM = DM  (Perpendicular from the centre bisects the chord AD)  ...(1)<br/>
          BM = CM  (Perpendicular from the centre bisects the chord BC)  ...(2)<br/>
          <span class="method">Subtracting (2) from (1):</span><br/>
          AM − BM = DM − CM<br/>
          AB = CD<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AB = CD (Hence proved)</span></div><br/>
        </div>

        <div class="question">5. Three girls Reshma, Salma and Mandip are playing a game by standing on a circle of radius 5m drawn in a park. Reshma throws a ball to Salma, Salma to Mandip, Mandip to Reshma. If the distance between Reshma and Salma and between Salma and Mandip is 6m each, what is the distance between Reshma and Mandip?</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="90" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="33.6" x2="120" y1="96.8" y2="32" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="206.4" y1="32" y2="96.8" stroke="#fff" stroke-width="2.5"/><line x1="33.6" x2="206.4" y1="96.8" y2="96.8" stroke="#FF5252" stroke-width="2.5"/><line x1="120" x2="120" y1="32" y2="96.8" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="120" x2="33.6" y1="122" y2="96.8" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M120 90.8h6v6"/><circle cx="120" cy="122" r="2.5" fill="#fff"/><text x="16.62" y="98.16" fill="#fff" font-size="14">R</text><text x="115.5" y="24" fill="#fff" font-size="14">S</text><text x="214.38" y="98.16" fill="#fff" font-size="14">M</text><text x="125" y="126" fill="#fff" font-size="14">O</text><text x="116" y="113.8" fill="#FF5252" font-size="14">P</text><text x="49.8" y="54.4" fill="#FF5252" font-size="11">6 m</text><text x="173.2" y="52.4" fill="#FF5252" font-size="11">6 m</text><text x="66.8" y="125.4" fill="#FF5252" font-size="11">5 m</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let R, S and M be the positions of Reshma, Salma and Mandip, and O the centre.<br/>
          OR = 5 m, OS = 5 m and OM = 5 m  (Radii)<br/>
          RS = 6 m and SM = 6 m  (Given)<br/>
          OS is the perpendicular bisector of RM  (O and S are both equidistant from R and M)<br/>
          Let OS meet RM at P.<br/>
          Let OP = x m<br/>
          PS = (5 − x) m<br/>
          <span class="method">In right ΔOPR:</span><br/>
          RP² = OR² − OP²<br/>
          RP² = 5² − x²<br/>
          RP² = 25 − x²  ...(1)<br/>
          <span class="method">In right ΔSPR:</span><br/>
          RP² = RS² − PS²<br/>
          RP² = 6² − (5 − x)²<br/>
          <span class="method">Using (a − b)² = a² − 2ab + b²:</span><br/>
          RP² = 36 − (25 − 10x + x²)<br/>
          RP² = 36 − 25 + 10x − x²<br/>
          RP² = 11 + 10x − x²  ...(2)<br/>
          <span class="method">From (1) and (2):</span><br/>
          25 − x² = 11 + 10x − x²<br/>
          <span class="method">Adding x² to both sides:</span><br/>
          25 = 11 + 10x<br/>
          <span class="method">Transposing 11 to LHS:</span><br/>
          25 − 11 = 10x<br/>
          14 = 10x<br/>
          x = <span class='frac'><span class='num'>14</span><span class='den'>10</span></span><br/>
          x = 1.4<br/>
          <span class="method">Putting x = 1.4 in (1):</span><br/>
          RP² = 25 − (1.4)²<br/>
          RP² = 25 − 1.96<br/>
          RP² = 23.04<br/>
          RP = √23.04<br/>
          RP = 4.8 m<br/>
          RM = 2 × RP<br/>
          RM = 2 × 4.8<br/>
          RM = 9.6 m<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Distance between Reshma and Mandip = 9.6 m</span></div><br/>
        </div>

        <div class="question">6. A circular park of radius 20m is situated in a colony. Three boys Ankur, Syed and David are sitting at equal distance on its boundary each having a toy telephone in his hands to talk each other. Find the length of the string of each phone.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="90" fill="none" stroke="#fff" stroke-width="2.5"/><path fill="none" stroke="#FF5252" stroke-width="2.5" d="M120 32 42.06 167h155.88Z"/><line x1="120" x2="120" y1="32" y2="167" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="120" x2="42.06" y1="122" y2="167" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M120 161h6v6"/><circle cx="120" cy="122" r="2.5" fill="#fff"/><text x="115.5" y="24" fill="#fff" font-size="14">A</text><text x="26.3" y="178.5" fill="#fff" font-size="14">S</text><text x="204.7" y="178.5" fill="#fff" font-size="14">D</text><text x="125" y="126" fill="#fff" font-size="14">O</text><text x="116" y="184" fill="#fff" font-size="14">P</text><text x="77.03" y="160.5" fill="#FF5252" font-size="11">20 m</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let A, S and D be the positions of Ankur, Syed and David, and O the centre.<br/>
          Given: OA = 20 m<br/>
          AS = SD and SD = DA  (They sit at equal distances)<br/>
          ∴ ΔASD is equilateral<br/>
          Let each side = a m<br/>
          Construction: Draw AP ⊥ SD.<br/>
          AP is a median and O lies on AP  (ΔASD is equilateral)<br/>
          SP = <span class='frac'><span class='num'>a</span><span class='den'>2</span></span> m  (P is the mid-point of SD)<br/>
          O is the centroid of ΔASD  (ΔASD is equilateral)<br/>
          OA : OP = 2 : 1  (Centroid divides the median in the ratio 2 : 1)<br/>
          OP = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> × OA<br/>
          OP = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> × 20<br/>
          OP = 10 m<br/>
          AP = OA + OP<br/>
          AP = 20 + 10<br/>
          AP = 30 m<br/>
          <span class="method">In right ΔAPS:</span><br/>
          AS² = AP² + SP²  (Pythagoras theorem)<br/>
          a² = 30² + (<span class='frac'><span class='num'>a</span><span class='den'>2</span></span>)²<br/>
          a² = 900 + <span class='frac'><span class='num'>a²</span><span class='den'>4</span></span><br/>
          <span class="method">Transposing <span class='frac'><span class='num'>a²</span><span class='den'>4</span></span> to LHS:</span><br/>
          a² − <span class='frac'><span class='num'>a²</span><span class='den'>4</span></span> = 900<br/>
          <span class='frac'><span class='num'>4a² − a²</span><span class='den'>4</span></span> = 900<br/>
          <span class='frac'><span class='num'>3a²</span><span class='den'>4</span></span> = 900<br/>
          a² = 900 × <span class='frac'><span class='num'>4</span><span class='den'>3</span></span><br/>
          a² = 1200<br/>
          a = √1200<br/>
          a = √(400 × 3)<br/>
          a = 20√3 m<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">Length of the string of each phone = 20√3 m</span></div><br/>
        </div>
      </div>
`,
    "ex8-3": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FF5252; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FF5252; padding-left: 15px; margin-top: 15px; background: rgba(255, 82, 82, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FF5252 !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FF5252 !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 82, 82, 0.05) !important; border-left: 4px solid #FF5252 !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FF5252 !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FF5252 !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FF5252 !important; font-weight: 700; }
        strong { color: #FF5252 !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FF5252; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 82, 82, 0.05); color: #FF5252; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. In Fig. 8.23, A, B and C are three points on a circle with centre O such that ∠BOC = 30° and ∠AOB = 60°. If D is a point on the circle other than the arc ABC, find ∠ADC.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="46.39" y1="122" y2="79.5" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="120" y1="122" y2="37" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="162.5" y1="122" y2="48.39" stroke="#fff" stroke-width="2.5"/><line x1="134.76" x2="46.39" y1="205.71" y2="79.5" stroke="#FF5252" stroke-width="2"/><line x1="134.76" x2="162.5" y1="205.71" y2="48.39" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M106.14 114a16 16 0 0 1 13.86-8"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M120 100a22 22 0 0 1 11 2.95"/><circle cx="120" cy="122" r="2.5" fill="#fff"/><text x="30.63" y="78" fill="#fff" font-size="14">A</text><text x="115.5" y="29" fill="#fff" font-size="14">B</text><text x="164.5" y="42.13" fill="#fff" font-size="14">C</text><text x="132.52" y="223.51" fill="#fff" font-size="14">D</text><text x="116" y="140" fill="#fff" font-size="14">O</text><text x="94" y="98.29" fill="#FF5252" font-size="11">60°</text><text x="121.91" y="81.57" fill="#FF5252" font-size="11">30°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          ∠AOC = ∠AOB + ∠BOC<br/>
          ∠AOC = 60° + 30°<br/>
          ∠AOC = 90°<br/>
          ∠ADC = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>∠AOC  (Angle at the centre is double the angle at the circle)<br/>
          ∠ADC = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> × 90°<br/>
          ∠ADC = 45°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠ADC = 45°</span></div><br/>
        </div>

        <div class="question">2. A chord of a circle is equal to the radius of the circle. Find the angle subtended by the chord at a point on the minor arc and also at a point on the major arc.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="120" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="77.5" y1="120" y2="193.61" stroke="#fff" stroke-width="1.5"/><line x1="120" x2="162.5" y1="120" y2="193.61" stroke="#fff" stroke-width="1.5"/><line x1="77.5" x2="162.5" y1="193.61" y2="193.61" stroke="#FF5252" stroke-width="2.5"/><line x1="120" x2="77.5" y1="35" y2="193.61" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="162.5" y1="35" y2="193.61" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="77.5" y1="205" y2="193.61" stroke="#fff" stroke-width="1.5"/><line x1="120" x2="162.5" y1="205" y2="193.61" stroke="#fff" stroke-width="1.5"/><circle cx="120" cy="120" r="2.5" fill="#fff"/><text x="66.5" y="209.87" fill="#fff" font-size="14">A</text><text x="164.5" y="209.87" fill="#fff" font-size="14">B</text><text x="115.5" y="27" fill="#fff" font-size="14">C</text><text x="115.5" y="223" fill="#fff" font-size="14">D</text><text x="115" y="113" fill="#fff" font-size="14">O</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Let chord AB = radius of the circle with centre O.<br/>
          Let C be a point on the major arc and D a point on the minor arc.<br/>
          OA = OB  (Radii)<br/>
          AB = OA  (Chord is equal to the radius)<br/>
          ∴ ΔOAB is equilateral<br/>
          ∠AOB = 60°  (Each angle of an equilateral triangle)<br/>
          <span class="method">At C on the major arc:</span><br/>
          ∠ACB = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>∠AOB  (Angle at the centre is double the angle at the circle)<br/>
          ∠ACB = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> × 60°<br/>
          ∠ACB = 30°<br/>
          <span class="method">At D on the minor arc:</span><br/>
          ACBD is a cyclic quadrilateral.<br/>
          ∠ADB + ∠ACB = 180°  (Opposite angles of a cyclic quadrilateral)<br/>
          ∠ADB + 30° = 180°<br/>
          ∠ADB = 180° − 30°<br/>
          ∠ADB = 150°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">150° at a point on the minor arc and 30° at a point on the major arc</span></div><br/>
        </div>

        <div class="question">3. In Fig. 8.24, ∠PQR = 100°, where P, Q and R are points on a circle with centre O. Find ∠OPR.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="124" r="90" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="31.37" x2="81.96" y1="108.37" y2="42.43" stroke="#fff" stroke-width="2.5"/><line x1="81.96" x2="208.63" y1="42.43" y2="108.37" stroke="#fff" stroke-width="2.5"/><line x1="31.37" x2="208.63" y1="108.37" y2="108.37" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="31.37" y1="124" y2="108.37" stroke="#FF5252" stroke-width="2"/><line x1="120" x2="208.63" y1="124" y2="108.37" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M72.22 55.12a16 16 0 0 0 23.93-5.3"/><circle cx="120" cy="124" r="2.5" fill="#fff"/><text x="14.07" y="111.11" fill="#fff" font-size="14">P</text><text x="71.97" y="35.65" fill="#fff" font-size="14">Q</text><text x="216.93" y="111.11" fill="#fff" font-size="14">R</text><text x="116" y="142" fill="#fff" font-size="14">O</text><text x="78.45" y="75.72" fill="#FF5252" font-size="11">100°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Reflex ∠POR = 2∠PQR  (Angle at the centre is double the angle at the circle)<br/>
          Reflex ∠POR = 2 × 100°<br/>
          Reflex ∠POR = 200°<br/>
          ∠POR = 360° − 200°<br/>
          ∠POR = 160°<br/>
          <span class="method">In ΔOPR:</span><br/>
          OP = OR  (Radii)<br/>
          ∴ ∠OPR = ∠ORP  (Angles opposite equal sides)<br/>
          ∠OPR + ∠ORP + ∠POR = 180°  (Angle sum property)<br/>
          ∠OPR + ∠OPR + 160° = 180°<br/>
          2∠OPR + 160° = 180°<br/>
          <span class="method">Transposing 160° to RHS:</span><br/>
          2∠OPR = 180° − 160°<br/>
          2∠OPR = 20°<br/>
          ∠OPR = <span class='frac'><span class='num'>20°</span><span class='den'>2</span></span><br/>
          ∠OPR = 10°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠OPR = 10°</span></div><br/>
        </div>

        <div class="question">4. In Fig. 8.25, ∠ABC = 69°, ∠ACB = 31°, find ∠BDC.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="36.29" x2="203.71" y1="136.76" y2="136.76" stroke="#fff" stroke-width="2.5"/><line x1="67.67" x2="36.29" y1="55.02" y2="136.76" stroke="#fff" stroke-width="2.5"/><line x1="67.67" x2="203.71" y1="55.02" y2="136.76" stroke="#fff" stroke-width="2.5"/><line x1="142" x2="36.29" y1="39.9" y2="136.76" stroke="#FF5252" stroke-width="2"/><line x1="142" x2="203.71" y1="39.9" y2="136.76" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M42.02 121.82a16 16 0 0 1 10.27 14.94"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M184.85 125.43a22 22 0 0 0-3.14 11.33"/><text x="55.17" y="49.78" fill="#fff" font-size="14">A</text><text x="18.99" y="144.02" fill="#fff" font-size="14">B</text><text x="212.01" y="144.02" fill="#fff" font-size="14">C</text><text x="140.86" y="32.34" fill="#fff" font-size="14">D</text><text x="67.3" y="124.81" fill="#FF5252" font-size="11">69°</text><text x="157.09" y="130.61" fill="#FF5252" font-size="11">31°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          <span class="method">In ΔABC:</span><br/>
          ∠BAC + ∠ABC + ∠ACB = 180°  (Angle sum property)<br/>
          ∠BAC + 69° + 31° = 180°<br/>
          ∠BAC + 100° = 180°<br/>
          ∠BAC = 180° − 100°<br/>
          ∠BAC = 80°<br/>
          ∠BDC = ∠BAC  (Angles in the same segment)<br/>
          ∠BDC = 80°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠BDC = 80°</span></div><br/>
        </div>

        <div class="question">5. In Fig. 8.26, A, B, C and D are four points on a circle. AC and BD intersect at a point E such that ∠BEC = 130° and ∠ECD = 20°. Find ∠BAC.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="124" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="90.93" x2="40.13" y1="44.13" y2="94.93" stroke="#fff" stroke-width="2.5"/><line x1="40.13" x2="199.87" y1="94.93" y2="94.93" stroke="#fff" stroke-width="2.5"/><line x1="199.87" x2="149.07" y1="94.93" y2="44.13" stroke="#fff" stroke-width="2.5"/><line x1="90.93" x2="199.87" y1="44.13" y2="94.93" stroke="#FF5252" stroke-width="2"/><line x1="40.13" x2="149.07" y1="94.93" y2="44.13" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M111.84 61.49a9 9 0 0 0 16.32 0"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M176.31 83.94a26 26 0 0 1 5.18-7.39"/><text x="81.98" y="36.91" fill="#fff" font-size="14">A</text><text x="23.41" y="95.48" fill="#fff" font-size="14">B</text><text x="207.59" y="95.48" fill="#fff" font-size="14">C</text><text x="149.02" y="36.91" fill="#fff" font-size="14">D</text><text x="116" y="51.69" fill="#FF5252" font-size="14">E</text><text x="110" y="85.69" fill="#FF5252" font-size="11">130°</text><text x="142.36" y="65.66" fill="#FF5252" font-size="11">20°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          ∠BEC + ∠CED = 180°  (Linear pair)<br/>
          130° + ∠CED = 180°<br/>
          ∠CED = 180° − 130°<br/>
          ∠CED = 50°<br/>
          <span class="method">In ΔCED:</span><br/>
          ∠CED + ∠ECD + ∠EDC = 180°  (Angle sum property)<br/>
          50° + 20° + ∠EDC = 180°<br/>
          70° + ∠EDC = 180°<br/>
          ∠EDC = 180° − 70°<br/>
          ∠EDC = 110°<br/>
          ∠BAC = ∠BDC  (Angles in the same segment)<br/>
          ∠BAC = ∠EDC<br/>
          ∠BAC = 110°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠BAC = 110°</span></div><br/>
        </div>

        <div class="question">6. ABCD is a cyclic quadrilateral whose diagonals intersect at a point E. If ∠DBC = 70°, ∠BAC is 30°, find ∠BCD. Further, if AB = BC, find ∠ECD.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><path fill="none" stroke="#fff" stroke-width="2.5" d="m37.9 100 22 82.1 82.1 22 13.92-159.14Z"/><line x1="37.9" x2="142" y1="100" y2="204.1" stroke="#FF5252" stroke-width="2"/><line x1="59.9" x2="155.92" y1="182.1" y2="44.96" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M72.52 164.08a22 22 0 0 1 8.63 23.71"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M44.11 123.18a24 24 0 0 0 10.76-6.21"/><text x="20.84" y="101.64" fill="#fff" font-size="14">A</text><text x="46.21" y="196.29" fill="#fff" font-size="14">B</text><text x="140.86" y="221.66" fill="#fff" font-size="14">C</text><text x="156.91" y="38.18" fill="#fff" font-size="14">D</text><text x="91.65" y="151.75" fill="#FF5252" font-size="14">E</text><text x="83.73" y="173.79" fill="#FF5252" font-size="11">70°</text><text x="47.9" y="138.64" fill="#FF5252" font-size="11">30°</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          ∠BDC = ∠BAC  (Angles in the same segment)<br/>
          ∠BDC = 30°<br/>
          <span class="method">In ΔBCD:</span><br/>
          ∠BCD + ∠DBC + ∠BDC = 180°  (Angle sum property)<br/>
          ∠BCD + 70° + 30° = 180°<br/>
          ∠BCD + 100° = 180°<br/>
          ∠BCD = 180° − 100°<br/>
          ∠BCD = 80°<br/>
          <span class="method">When AB = BC, in ΔABC:</span><br/>
          ∠BCA = ∠BAC  (Angles opposite equal sides)<br/>
          ∠BCA = 30°<br/>
          ∠ECD = ∠BCD − ∠BCA<br/>
          ∠ECD = 80° − 30°<br/>
          ∠ECD = 50°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠BCD = 80° and ∠ECD = 50°</span></div><br/>
        </div>

        <div class="question">7. If diagonals of a cyclic quadrilateral are diameters of the circle through the vertices of the quadrilateral, prove that it is a rectangle.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="122" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><path fill="none" stroke="#fff" stroke-width="2.5" d="M46.39 79.5v85h147.22v-85Z"/><line x1="46.39" x2="193.61" y1="79.5" y2="164.5" stroke="#FF5252" stroke-width="2"/><line x1="46.39" x2="193.61" y1="164.5" y2="79.5" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#fff" d="M54.39 79.5v8h-8"/><path fill="none" stroke="#fff" d="M46.39 156.5h8v8"/><path fill="none" stroke="#fff" d="M185.61 164.5v-8h8"/><path fill="none" stroke="#fff" d="M193.61 87.5h-8v-8"/><circle cx="120" cy="122" r="2.5" fill="#fff"/><text x="30.63" y="78" fill="#fff" font-size="14">A</text><text x="30.63" y="176" fill="#fff" font-size="14">B</text><text x="200.37" y="176" fill="#fff" font-size="14">C</text><text x="200.37" y="78" fill="#fff" font-size="14">D</text><text x="115" y="114" fill="#fff" font-size="14">O</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a cyclic quadrilateral whose diagonals AC and BD are diameters<br/>
          To prove: ABCD is a rectangle<br/>
          <span class="method">Proof:</span><br/>
          ∠ABC = 90°  (Angle in a semicircle, AC is a diameter)<br/>
          ∠ADC = 90°  (Angle in a semicircle, AC is a diameter)<br/>
          ∠BAD = 90°  (Angle in a semicircle, BD is a diameter)<br/>
          ∠BCD = 90°  (Angle in a semicircle, BD is a diameter)<br/>
          ∴ ABCD is a rectangle  (Each angle is 90°)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ABCD is a rectangle (Hence proved)</span></div><br/>
        </div>

        <div class="question">8. If the non-parallel sides of a trapezium are equal, prove that it is cyclic.</div>
        <svg class="ex-img" viewBox="0 0 240 245"><circle cx="120" cy="120" r="85" fill="none" stroke="#fff" stroke-width="2.5"/><path fill="none" stroke="#FF5252" stroke-width="2.5" d="M40.13 149.07h159.74l-25.23-94.18H65.36Z"/><line x1="65.36" x2="65.36" y1="54.89" y2="149.07" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><line x1="174.64" x2="174.64" y1="54.89" y2="149.07" stroke="#fff" stroke-dasharray="4,3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M59.36 149.07v-6h6"/><path fill="none" stroke="#fff" d="M180.64 149.07v-6h-6"/><text x="23.41" y="158.52" fill="#fff" font-size="14">A</text><text x="207.59" y="158.52" fill="#fff" font-size="14">B</text><text x="178.5" y="49.93" fill="#fff" font-size="14">C</text><text x="52.5" y="49.93" fill="#fff" font-size="14">D</text><text x="60.36" y="165.07" fill="#fff" font-size="14">M</text><text x="169.64" y="165.07" fill="#fff" font-size="14">N</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a trapezium with AB ∥ DC and AD = BC<br/>
          To prove: ABCD is cyclic<br/>
          Construction: Draw DM ⊥ AB and CN ⊥ AB.<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAMD and ΔBNC:</span><br/>
          ∠AMD = ∠BNC  (Each 90°)<br/>
          AD = BC  (Given)<br/>
          DM = CN  (Distance between the same parallel lines)<br/>
          ∴ ΔAMD ≅ ΔBNC  (RHS rule)<br/>
          ∴ ∠A = ∠B  (CPCT)  ...(1)<br/>
          ∠A + ∠D = 180°  (Co-interior angles, AB ∥ DC)<br/>
          ∠B + ∠D = 180°  (Using (1))<br/>
          ∴ ABCD is cyclic  (Sum of a pair of opposite angles is 180°)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ABCD is a cyclic quadrilateral (Hence proved)</span></div><br/>
        </div>

        <div class="question">9. Two circles intersect at two points B and C. Through B, two line segments ABD and PBQ are drawn to intersect the circles at A, D and P, Q respectively (see Fig. 8.27). Prove that ∠ACP = ∠QCD.</div>
        <svg class="ex-img" viewBox="0 0 275 190"><circle cx="98" cy="108" r="70" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="198" cy="108" r="55" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="28.46" x2="206.63" y1="116.04" y2="53.68" stroke="#fff" stroke-width="2.5"/><line x1="105.16" x2="249.17" y1="38.36" y2="128.16" stroke="#fff" stroke-width="2.5"/><line x1="157.38" x2="28.46" y1="145.08" y2="116.04" stroke="#FF5252" stroke-width="2"/><line x1="157.38" x2="105.16" y1="145.08" y2="38.36" stroke="#FF5252" stroke-width="2"/><line x1="157.38" x2="249.17" y1="145.08" y2="128.16" stroke="#FF5252" stroke-width="2"/><line x1="157.38" x2="206.63" y1="145.08" y2="53.68" stroke="#FF5252" stroke-width="2"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M137.87 140.69a20 20 0 0 1 10.72-13.57"/><path fill="none" stroke="#FF5252" stroke-width="1.5" d="M177.05 141.45a20 20 0 0 0-10.18-13.98"/><text x="11.05" y="122.53" fill="#fff" font-size="14">A</text><text x="101.99" y="30.43" fill="#fff" font-size="14">P</text><text x="204.17" y="45.84" fill="#fff" font-size="14">D</text><text x="256.77" y="137.93" fill="#fff" font-size="14">Q</text><text x="153.38" y="61.92" fill="#fff" font-size="14">B</text><text x="153.38" y="164.08" fill="#fff" font-size="14">C</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: Two circles intersect at B and C; ABD and PBQ are line segments through B<br/>
          To prove: ∠ACP = ∠QCD<br/>
          <span class="method">Proof:</span><br/>
          ∠ACP = ∠ABP  (Angles in the same segment)  ...(1)<br/>
          ∠QCD = ∠QBD  (Angles in the same segment)  ...(2)<br/>
          ∠ABP = ∠QBD  (Vertically opposite angles)  ...(3)<br/>
          <span class="method">From (1), (2) and (3):</span><br/>
          ∠ACP = ∠QCD<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠ACP = ∠QCD (Hence proved)</span></div><br/>
        </div>

        <div class="question">10. If circles are drawn taking two sides of a triangle as diameters, prove that the point of intersection of these circles lie on the third side.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: In ΔABC, circles are drawn with AB and AC as diameters; they intersect at A and D<br/>
          To prove: D lies on BC<br/>
          Construction: Join AD.<br/>
          <span class="method">Proof:</span><br/>
          ∠ADB = 90°  (Angle in a semicircle, AB is a diameter)<br/>
          ∠ADC = 90°  (Angle in a semicircle, AC is a diameter)<br/>
          ∠ADB + ∠ADC = 90° + 90°<br/>
          ∠ADB + ∠ADC = 180°<br/>
          ∴ BDC is a straight line  (Linear pair)<br/>
          ∴ D lies on BC<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">D lies on the third side BC (Hence proved)</span></div><br/>
        </div>

        <div class="question">11. ABC and ADC are two right triangles with common hypotenuse AC. Prove that ∠CAD = ∠CBD.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ∠ABC = 90°, ∠ADC = 90° and AC is the common hypotenuse<br/>
          To prove: ∠CAD = ∠CBD<br/>
          <span class="method">Proof:</span><br/>
          ∠ABC + ∠ADC = 90° + 90°<br/>
          ∠ABC + ∠ADC = 180°<br/>
          ∴ ABCD is a cyclic quadrilateral  (Sum of a pair of opposite angles is 180°)<br/>
          ∠CAD = ∠CBD  (Angles in the same segment, on chord CD)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠CAD = ∠CBD (Hence proved)</span></div><br/>
        </div>

        <div class="question">12. Prove that a cyclic parallelogram is a rectangle.</div>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ABCD is a cyclic parallelogram<br/>
          To prove: ABCD is a rectangle<br/>
          <span class="method">Proof:</span><br/>
          ∠A = ∠C  (Opposite angles of a parallelogram)  ...(1)<br/>
          ∠A + ∠C = 180°  (Opposite angles of a cyclic quadrilateral)  ...(2)<br/>
          <span class="method">Putting (1) in (2):</span><br/>
          ∠A + ∠A = 180°<br/>
          2∠A = 180°<br/>
          ∠A = <span class='frac'><span class='num'>180°</span><span class='den'>2</span></span><br/>
          ∠A = 90°<br/>
          ∴ ABCD is a rectangle  (Parallelogram with one angle 90°)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ABCD is a rectangle (Hence proved)</span></div><br/>
        </div>
      </div>
`,
  },
  mcqs: [
    {
      id: "m1",
      question: "The longest chord of a circle is its:",
      options: ["Radius", "Secant", "Diameter", "Tangent"],
      correctAnswer: "C",

      explanation: "The diameter passes through the centre, so it is the longest chord.",
    },
    {
      id: "m2",
      question: "Equal chords of a circle subtend _____ angles at the centre.",
      options: ["Equal", "Complementary", "Supplementary", "90°"],
      correctAnswer: "A",

      explanation: "Equal chords of a circle subtend equal angles at the centre.",
    },
    {
      id: "m3",
      question: "The perpendicular from the centre of a circle to a chord:",
      options: [
        "Trisects the chord",
        "Bisects the chord",
        "Is double the chord",
        "None",
      ],
      correctAnswer: "B",

      explanation: "The perpendicular from the centre to a chord bisects the chord.",
    },
    {
      id: "m4",
      question: "Angles in the same segment of a circle are:",
      options: ["Supplementary", "Complementary", "Equal", "Unequal"],
      correctAnswer: "C",

      explanation: "Angles in the same segment of a circle are equal.",
    },
    {
      id: "m5",
      question: "The angle subtended by a semicircle at the circumference is:",
      options: ["45°", "60°", "90°", "180°"],
      correctAnswer: "C",

      explanation: "The angle in a semicircle is a right angle, i.e. 90°.",
    },
    {
      id: "m6",
      question: "In a cyclic quadrilateral, the sum of opposite angles is:",
      options: ["90°", "180°", "270°", "360°"],
      correctAnswer: "B",

      explanation: "Opposite angles of a cyclic quadrilateral add up to 180°.",
    },
    {
      id: "m7",
      question:
        "If the radius of a circle is 5cm, the length of the diameter is:",
      options: ["2.5cm", "5cm", "10cm", "25cm"],
      correctAnswer: "C",

      explanation: "Diameter = 2 × radius = 2 × 5 = 10 cm.",
    },
    {
      id: "m8",
      question: "The region between an arc and two radii is called a:",
      options: ["Segment", "Sector", "Chord", "Semicircle"],
      correctAnswer: "B",

      explanation: "The region between an arc and the two radii to its ends is a sector.",
    },
    {
      id: "m9",
      question:
        "The number of circles passing through three non-collinear points is:",
      options: ["One", "Two", "Infinite", "None"],
      correctAnswer: "A",

      explanation: "Exactly one circle passes through three non-collinear points.",
    },
    {
      id: "m10",
      question:
        "If arc AB subtends ∠AOB = 100° at the centre O, then the angle it subtends at any point on the remaining part of the circle is:",
      options: ["50°", "100°", "200°", "80°"],
      correctAnswer: "A",

      explanation: "The angle on the circle is half the angle at the centre: 100° ÷ 2 = 50°.",
    },
    {
      id: "m11",
      question: "The line segment joining any two points on a circle is called a:",
      options: ["Radius", "Arc", "Sector", "Chord"],
      correctAnswer: "D",
      explanation: "A chord joins any two points on the circle.",
    },
    {
      id: "m12",
      question: "The fixed distance of every point of a circle from its centre is called the:",
      options: ["Radius", "Chord", "Arc", "Segment"],
      correctAnswer: "A",
      explanation: "The fixed distance from the centre to the circle is the radius.",
    },
    {
      id: "m13",
      question: "Chords that are equidistant from the centre of a circle are:",
      options: ["Parallel", "Perpendicular", "Unequal", "Equal in length"],
      correctAnswer: "D",
      explanation: "Chords equidistant from the centre of a circle are equal in length.",
    },
    {
      id: "m14",
      question: "Circles having the same centre but different radii are called:",
      options: ["Congruent circles", "Concentric circles", "Equal circles", "Cyclic circles"],
      correctAnswer: "B",
      explanation: "Circles with the same centre and different radii are concentric.",
    },
    {
      id: "m15",
      question: "The line from the centre of a circle to the mid-point of a chord makes an angle of ___ with the chord.",
      options: ["45°", "60°", "90°", "180°"],
      correctAnswer: "C",
      explanation: "The line from the centre that bisects a chord is perpendicular to it.",
    },
    {
      id: "m16",
      question: "A chord of length 8 cm is at a distance of 3 cm from the centre. The radius of the circle is:",
      options: ["4 cm", "5 cm", "7 cm", "11 cm"],
      correctAnswer: "B",
      explanation: "Half chord = 4 cm, so r = √(4² + 3²) = √25 = 5 cm.",
    },
    {
      id: "m17",
      question: "In a cyclic quadrilateral ABCD, ∠A = 70°. Then ∠C is:",
      options: ["70°", "20°", "90°", "110°"],
      correctAnswer: "D",
      explanation: "Opposite angles add to 180°, so ∠C = 180° − 70° = 110°.",
    },
    {
      id: "m18",
      question: "A quadrilateral whose four vertices all lie on a circle is called a:",
      options: ["Cyclic quadrilateral", "Concentric quadrilateral", "Trapezium", "Kite"],
      correctAnswer: "A",
      explanation: "A quadrilateral with all four vertices on a circle is cyclic.",
    },
    {
      id: "m19",
      question: "Two circles with equal radii are called:",
      options: ["Concentric circles", "Cyclic circles", "Similar arcs", "Congruent circles"],
      correctAnswer: "D",
      explanation: "Circles with equal radii are congruent circles.",
    },
    {
      id: "m20",
      question: "A diameter divides a circle into two equal arcs. Each arc is called a:",
      options: ["Sector", "Chord", "Segment", "Semicircle"],
      correctAnswer: "D",
      explanation: "Each of the two equal arcs made by a diameter is a semicircle.",
    },
  ],
};
