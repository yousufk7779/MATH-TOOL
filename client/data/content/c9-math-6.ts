import { ChapterContent } from "../types";

export const c9Math6: ChapterContent = {
  id: "c9-math-6",
  number: 6,
  title: "Triangles",
  isHtmlView: true,
  introduction:
    "In this chapter, we explore the properties of triangles, specifically the congruence of triangles (SAS, ASA, SSS, RHS) and the inequalities in a triangle. Understanding these rules helps in proving geometric relationships accurately.",
  exercises: [
    { id: "ex6-1", name: "Ex 6.1", questions: [] },
    { id: "ex6-2", name: "Ex 6.2", questions: [] },
    { id: "ex6-3", name: "Ex 6.3", questions: [] },
  ],
  htmlOverview: `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FFD54F; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FFD54F; padding-left: 15px; margin-top: 15px; background: rgba(255, 213, 79, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FFD54F !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FFD54F !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 213, 79, 0.05) !important; border-left: 4px solid #FFD54F !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FFD54F !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FFD54F !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FFD54F !important; font-weight: 700; }
        strong { color: #FFD54F !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FFD54F; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 213, 79, 0.05); color: #FFD54F; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
      <div class="step">A triangle is a closed shape with three sides and three angles. In a triangle, angles opposite equal sides are equal, and sides opposite equal angles are equal.</div>
      <div class="step">This chapter focuses on the <span class="highlight">Congruence of Triangles</span>.</div>
      <div class="step">Two triangles are congruent if they are identical in shape and size. Then all their corresponding parts are equal; we write this as CPCT (corresponding parts of congruent triangles).</div>
      
      <h3>Criteria for Congruence:</h3>
      <div class="step">1. <strong>SAS (Side-Angle-Side):</strong> Two sides and the included angle are equal.</div>
      <div class="step">2. <strong>ASA (Angle-Side-Angle):</strong> Two angles and the included side are equal. Also, AAS (Angle-Angle-Side): two angles and any one side are equal.</div>
      <div class="step">3. <strong>SSS (Side-Side-Side):</strong> All three sides are equal.</div>
      <div class="step">4. <strong>RHS (Right Angle-Hypotenuse-Side):</strong> In right triangles, the hypotenuse and one side are equal.</div>
    </div>
`,
  htmlExercises: {
    "ex6-1": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FFD54F; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FFD54F; padding-left: 15px; margin-top: 15px; background: rgba(255, 213, 79, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FFD54F !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FFD54F !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 213, 79, 0.05) !important; border-left: 4px solid #FFD54F !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FFD54F !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FFD54F !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FFD54F !important; font-weight: 700; }
        strong { color: #FFD54F !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FFD54F; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 213, 79, 0.05); color: #FFD54F; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. In quadrilateral ACBD, AC = AD and AB bisects &ang;A. Show that &Delta;ABC &cong; &Delta;ABD. What can you say about BC and BD?</div>
        <svg class="ex-img" viewBox="0 0 240 140"><path fill="none" stroke="#fff" stroke-width="2.5" d="m40 70 80-50 80 50-80 50Z"/><line x1="40" x2="200" y1="70" y2="70" stroke="#FEDB9C" stroke-width="2.5"/><text x="15" y="75" fill="#fff" font-size="14">A</text><text x="115" y="15" fill="#fff" font-size="14">C</text><text x="210" y="75" fill="#fff" font-size="14">B</text><text x="115" y="138" fill="#fff" font-size="14">D</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AC = AD and AB bisects ∠A<br/>
          To prove: ΔABC ≅ ΔABD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC and ΔABD:</span><br/>
          AC = AD &nbsp;(Given)<br/>
          ∠CAB = ∠DAB &nbsp;(AB bisects ∠A)<br/>
          AB = AB &nbsp;(Common)<br/>
          ∴ ΔABC ≅ ΔABD &nbsp;(SAS rule)<br/>
          ∴ BC = BD &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABC ≅ ΔABD and BC = BD (Hence proved)</span></div><br/>
        </div>

        <div class="question">2. ABCD is a quadrilateral in which AD = BC and &ang;DAB = &ang;CBA. Prove that: (i) &Delta;ABD &cong; &Delta;BAC (ii) BD = AC (iii) &ang;ABD = &ang;BAC.</div>
        <svg class="ex-img" viewBox="0 0 240 160"><path fill="none" stroke="#fff" stroke-width="2.5" d="m50 130 20-90h100l20 90Z"/><line x1="50" x2="170" y1="130" y2="40" stroke="#FEDB9C" stroke-dasharray="5,3" stroke-width="1.5"/><line x1="70" x2="190" y1="40" y2="130" stroke="#FEDB9C" stroke-dasharray="5,3" stroke-width="1.5"/><text x="30" y="145" fill="#fff" font-size="14">A</text><text x="195" y="145" fill="#fff" font-size="14">B</text><text x="175" y="30" fill="#fff" font-size="14">C</text><text x="55" y="30" fill="#fff" font-size="14">D</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔABD ≅ ΔBAC</span><br/>
          <strong>Solution:</strong><br/>
          Given: AD = BC and ∠DAB = ∠CBA<br/>
          To prove: ΔABD ≅ ΔBAC<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABD and ΔBAC:</span><br/>
          AD = BC &nbsp;(Given)<br/>
          ∠DAB = ∠CBA &nbsp;(Given)<br/>
          AB = BA &nbsp;(Common)<br/>
          ∴ ΔABD ≅ ΔBAC &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABD ≅ ΔBAC (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) BD = AC</span><br/>
          <strong>Solution:</strong><br/>
          To prove: BD = AC<br/>
          <span class="method">Proof:</span><br/>
          ΔABD ≅ ΔBAC &nbsp;(Proved in (i))<br/>
          ∴ BD = AC &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">BD = AC (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iii) ∠ABD = ∠BAC</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ∠ABD = ∠BAC<br/>
          <span class="method">Proof:</span><br/>
          ΔABD ≅ ΔBAC &nbsp;(Proved in (i))<br/>
          ∴ ∠ABD = ∠BAC &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠ABD = ∠BAC (Hence proved)</span></div><br/>
        </div>

        <div class="question">3. AD and BC are equal perpendiculars to a line segment AB. Show that CD bisects AB.</div>
        <svg class="ex-img" viewBox="0 0 240 160"><line x1="120" x2="120" y1="30" y2="130" stroke="#fff" stroke-width="2.5"/><line x1="40" x2="120" y1="30" y2="30" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="200" y1="130" y2="130" stroke="#fff" stroke-width="2.5"/><line x1="40" x2="200" y1="30" y2="130" stroke="#FEDB9C" stroke-width="2.5"/><text x="125" y="25" fill="#fff" font-size="14">B</text><text x="125" y="145" fill="#fff" font-size="14">A</text><text x="25" y="30" fill="#fff" font-size="14">C</text><text x="205" y="145" fill="#fff" font-size="14">D</text><text x="102" y="100" fill="#FEDB9C" font-size="14">O</text><rect width="10" height="10" x="110" y="30" fill="none" stroke="#fff"/><rect width="10" height="10" x="120" y="120" fill="none" stroke="#fff"/></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AD ⊥ AB, BC ⊥ AB and AD = BC<br/>
          To prove: CD bisects AB<br/>
          <span class="method">Proof:</span><br/>
          Let CD meet AB at O.<br/>
          <span class="method">In ΔBOC and ΔAOD:</span><br/>
          ∠OBC = ∠OAD &nbsp;(Each 90°)<br/>
          ∠BOC = ∠AOD &nbsp;(Vertically opposite angles)<br/>
          BC = AD &nbsp;(Given)<br/>
          ∴ ΔBOC ≅ ΔAOD &nbsp;(AAS rule)<br/>
          ∴ OB = OA &nbsp;(CPCT)<br/>
          ∴ CD bisects AB at O<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">CD bisects AB at O (Hence proved)</span></div><br/>
        </div>

        <div class="question">4. l and m are two parallel lines intersected by another pair of parallel lines p and q. Show that &Delta;ABC &cong; &Delta;CDA.</div>
        <svg class="ex-img" viewBox="0 0 240 160"><line x1="30" x2="210" y1="50" y2="50" stroke="#fff" stroke-width="1.5"/><line x1="30" x2="210" y1="110" y2="110" stroke="#fff" stroke-width="1.5"/><line x1="80" x2="40" y1="20" y2="140" stroke="#fff" stroke-width="1.5"/><line x1="180" x2="140" y1="20" y2="140" stroke="#fff" stroke-width="1.5"/><line x1="170" x2="50" y1="50" y2="110" stroke="#FEDB9C" stroke-width="2.5"/><text x="215" y="55" fill="#fff" font-size="14">l</text><text x="215" y="115" fill="#fff" font-size="14">m</text><text x="85" y="15" fill="#fff" font-size="14">p</text><text x="185" y="15" fill="#fff" font-size="14">q</text><text x="55" y="44" fill="#fff" font-size="14">D</text><text x="156" y="44" fill="#fff" font-size="14">A</text><text x="28" y="128" fill="#fff" font-size="14">C</text><text x="152" y="128" fill="#fff" font-size="14">B</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: l ∥ m and p ∥ q<br/>
          To prove: ΔABC ≅ ΔCDA<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC and ΔCDA:</span><br/>
          ∠BAC = ∠DCA &nbsp;(Alternate angles, p ∥ q)<br/>
          AC = CA &nbsp;(Common)<br/>
          ∠BCA = ∠DAC &nbsp;(Alternate angles, l ∥ m)<br/>
          ∴ ΔABC ≅ ΔCDA &nbsp;(ASA rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABC ≅ ΔCDA (Hence proved)</span></div><br/>
        </div>

        <div class="question">5. Line l is the bisector of an angle &ang;A and B is any point on l. BP and BQ are perpendiculars from B to the arms of &ang;A. Show that: (i) &Delta;APB &cong; &Delta;AQB (ii) BP = BQ.</div>
        <svg class="ex-img" viewBox="0 0 240 160"><line x1="30" x2="220" y1="130" y2="130" stroke="#fff" stroke-width="2.5"/><line x1="30" x2="175.55" y1="130" y2="7.87" stroke="#fff" stroke-width="2.5"/><line x1="30" x2="217.94" y1="130" y2="61.6" stroke="#FEDB9C" stroke-width="2.5"/><line x1="156.86" x2="156.86" y1="83.83" y2="130" stroke="#fff" stroke-dasharray="3" stroke-width="1.5"/><line x1="156.86" x2="127.18" y1="83.83" y2="48.46" stroke="#fff" stroke-dasharray="3" stroke-width="1.5"/><path fill="none" stroke="#fff" d="M148.86 130v-8h8"/><path fill="none" stroke="#fff" d="m121.05 53.6 5.14 6.13 6.13-5.14"/><text x="12" y="136" fill="#fff" font-size="14">A</text><text x="152.86" y="75.83" fill="#fff" font-size="14">B</text><text x="152.86" y="146" fill="#fff" font-size="14">P</text><text x="113.18" y="44.46" fill="#fff" font-size="14">Q</text><text x="221.94" y="65.6" fill="#FEDB9C" font-size="14">l</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔAPB ≅ ΔAQB</span><br/>
          <strong>Solution:</strong><br/>
          Given: ∠PAB = ∠QAB, BP ⊥ AP and BQ ⊥ AQ<br/>
          To prove: ΔAPB ≅ ΔAQB<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAPB and ΔAQB:</span><br/>
          ∠APB = ∠AQB &nbsp;(Each 90°)<br/>
          ∠PAB = ∠QAB &nbsp;(l bisects ∠A)<br/>
          AB = AB &nbsp;(Common)<br/>
          ∴ ΔAPB ≅ ΔAQB &nbsp;(AAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔAPB ≅ ΔAQB (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) BP = BQ</span><br/>
          <strong>Solution:</strong><br/>
          To prove: BP = BQ<br/>
          <span class="method">Proof:</span><br/>
          ΔAPB ≅ ΔAQB &nbsp;(Proved in (i))<br/>
          ∴ BP = BQ &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">BP = BQ (Hence proved)</span></div><br/>
        </div>

        <div class="question">6. In Fig. 6.21, AC = AE, AB = AD and &ang;BAD = &ang;EAC. Show that BC = DE.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><line x1="120" x2="46.39" y1="160" y2="117.5" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="77.5" y1="160" y2="86.39" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="182.5" y1="160" y2="51.75" stroke="#fff" stroke-width="2.5"/><line x1="120" x2="228.25" y1="160" y2="97.5" stroke="#fff" stroke-width="2.5"/><line x1="46.39" x2="182.5" y1="117.5" y2="51.75" stroke="#FEDB9C" stroke-width="2"/><line x1="77.5" x2="228.25" y1="86.39" y2="97.5" stroke="#FEDB9C" stroke-width="2"/><text x="116" y="176" fill="#fff" font-size="14">A</text><text x="32.39" y="117.5" fill="#fff" font-size="14">B</text><text x="65.5" y="82.39" fill="#fff" font-size="14">D</text><text x="178.5" y="45.75" fill="#fff" font-size="14">C</text><text x="232.25" y="97.5" fill="#fff" font-size="14">E</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AC = AE, AB = AD and ∠BAD = ∠EAC<br/>
          To prove: BC = DE<br/>
          <span class="method">Proof:</span><br/>
          ∠BAD = ∠EAC &nbsp;(Given)<br/>
          <span class="method">Adding ∠DAC to both sides:</span><br/>
          ∠BAD + ∠DAC = ∠EAC + ∠DAC<br/>
          ∴ ∠BAC = ∠DAE<br/>
          <span class="method">In ΔABC and ΔADE:</span><br/>
          AB = AD &nbsp;(Given)<br/>
          ∠BAC = ∠DAE &nbsp;(Proved above)<br/>
          AC = AE &nbsp;(Given)<br/>
          ∴ ΔABC ≅ ΔADE &nbsp;(SAS rule)<br/>
          ∴ BC = DE &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">BC = DE (Hence proved)</span></div><br/>
        </div>

        <div class="question">7. AB is a line segment and P is its mid-point. D and E are points on the same side of AB such that &ang;BAD = &ang;ABE and &ang;EPA = &ang;DPB. Show that: (i) &Delta;DAP &cong; &Delta;EBP (ii) AD = BE</div>
        <svg class="ex-img" viewBox="0 0 240 140"><line x1="40" x2="200" y1="110" y2="110" stroke="#fff" stroke-width="2.5"/><path fill="none" stroke="#fff" stroke-width="2.5" d="m40 110 40-80 40 80 40-80 40 80"/><text x="25" y="125" fill="#fff" font-size="14">A</text><text x="205" y="125" fill="#fff" font-size="14">B</text><text x="115" y="125" fill="#FEDB9C" font-size="14">P</text><text x="70" y="25" fill="#fff" font-size="14">D</text><text x="165" y="25" fill="#fff" font-size="14">E</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔDAP ≅ ΔEBP</span><br/>
          <strong>Solution:</strong><br/>
          Given: AP = BP, ∠BAD = ∠ABE and ∠EPA = ∠DPB<br/>
          To prove: ΔDAP ≅ ΔEBP<br/>
          <span class="method">Proof:</span><br/>
          ∠EPA = ∠DPB &nbsp;(Given)<br/>
          <span class="method">Subtracting ∠DPE from both sides:</span><br/>
          ∠EPA − ∠DPE = ∠DPB − ∠DPE<br/>
          ∴ ∠DPA = ∠EPB<br/>
          <span class="method">In ΔDAP and ΔEBP:</span><br/>
          ∠DAP = ∠EBP &nbsp;(Given)<br/>
          AP = BP &nbsp;(P is the mid-point of AB)<br/>
          ∠DPA = ∠EPB &nbsp;(Proved above)<br/>
          ∴ ΔDAP ≅ ΔEBP &nbsp;(ASA rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔDAP ≅ ΔEBP (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) AD = BE</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AD = BE<br/>
          <span class="method">Proof:</span><br/>
          ΔDAP ≅ ΔEBP &nbsp;(Proved in (i))<br/>
          ∴ AD = BE &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AD = BE (Hence proved)</span></div><br/>
        </div>

        <div class="question">8. In right triangle ABC, right angled at C, M is the mid-point of hypotenuse AB. C is joined to M and produced to a point D such that DM = CM. Point D is joined to point B. Show that: (i) &Delta;AMC &cong; &Delta;BMD (ii) &ang;DBC = 90&deg; (iii) &Delta;DBC &cong; &Delta;ACB (iv) CM = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> AB</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M60 40v100h120Z"/><line x1="180" x2="180" y1="140" y2="40" stroke="#fff" stroke-width="2.5"/><line x1="60" x2="180" y1="140" y2="40" stroke="#FEDB9C" stroke-width="2"/><line x1="60" x2="180" y1="40" y2="40" stroke="#fff" stroke-dasharray="4,2" stroke-width="1.5"/><text x="185" y="155" fill="#fff" font-size="14">B</text><text x="45" y="155" fill="#fff" font-size="14">C</text><text x="185" y="35" fill="#fff" font-size="14">D</text><text x="45" y="35" fill="#fff" font-size="14">A</text><text x="134" y="95" fill="#fff" font-size="14">M</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔAMC ≅ ΔBMD</span><br/>
          <strong>Solution:</strong><br/>
          Given: ∠ACB = 90°, AM = BM and DM = CM<br/>
          To prove: ΔAMC ≅ ΔBMD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAMC and ΔBMD:</span><br/>
          AM = BM &nbsp;(M is the mid-point of AB)<br/>
          ∠AMC = ∠BMD &nbsp;(Vertically opposite angles)<br/>
          CM = DM &nbsp;(Given)<br/>
          ∴ ΔAMC ≅ ΔBMD &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔAMC ≅ ΔBMD (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) ∠DBC = 90°</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ∠DBC = 90°<br/>
          <span class="method">Proof:</span><br/>
          ∠ACM = ∠BDM &nbsp;(CPCT from (i))<br/>
          ∴ AC ∥ BD &nbsp;(Alternate angles are equal)<br/>
          <span class="method">AC ∥ BD and BC is a transversal:</span><br/>
          ∠DBC + ∠ACB = 180° &nbsp;(Co-interior angles)<br/>
          ∠DBC + 90° = 180°<br/>
          ∠DBC = 180° − 90°<br/>
          ∠DBC = 90°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠DBC = 90° (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iii) ΔDBC ≅ ΔACB</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ΔDBC ≅ ΔACB<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔDBC and ΔACB:</span><br/>
          DB = AC &nbsp;(CPCT from (i))<br/>
          ∠DBC = ∠ACB &nbsp;(Each 90°)<br/>
          BC = CB &nbsp;(Common)<br/>
          ∴ ΔDBC ≅ ΔACB &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔDBC ≅ ΔACB (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iv) CM = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> AB</span><br/>
          <strong>Solution:</strong><br/>
          To prove: CM = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> AB<br/>
          <span class="method">Proof:</span><br/>
          DC = AB &nbsp;(CPCT from (iii))<br/>
          CM = DM &nbsp;(Given)<br/>
          ∴ CM = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> DC &nbsp;(M is the mid-point of DC)<br/>
          <span class="method">Putting DC = AB:</span><br/>
          ∴ CM = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> AB<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">CM = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span> AB (Hence proved)</span></div><br/>
        </div>
      </div>
`,
    "ex6-2": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FFD54F; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FFD54F; padding-left: 15px; margin-top: 15px; background: rgba(255, 213, 79, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FFD54F !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FFD54F !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 213, 79, 0.05) !important; border-left: 4px solid #FFD54F !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FFD54F !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FFD54F !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FFD54F !important; font-weight: 700; }
        strong { color: #FFD54F !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FFD54F; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 213, 79, 0.05); color: #FFD54F; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. In an isosceles triangle ABC, with AB = AC, the bisectors of &ang;B and &ang;C intersect each other at O. Join A to O. Show that: (i) OB = OC (ii) AO bisects &ang;A</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 30 60 150h120Z"/><line x1="60" x2="120" y1="150" y2="112.92" stroke="#FEDB9C" stroke-width="1.5"/><line x1="180" x2="120" y1="150" y2="112.92" stroke="#FEDB9C" stroke-width="1.5"/><line x1="120" x2="120" y1="30" y2="112.92" stroke="#fff" stroke-dasharray="3" stroke-width="1.5"/><text x="116" y="24" fill="#fff" font-size="14">A</text><text x="44" y="164" fill="#fff" font-size="14">B</text><text x="184" y="164" fill="#fff" font-size="14">C</text><text x="126" y="108.92" fill="#FEDB9C" font-size="14">O</text></svg>
        <div class="solution">
          <span class="subpart">(i) OB = OC</span><br/>
          <strong>Solution:</strong><br/>
          Given: AB = AC, OB bisects ∠B and OC bisects ∠C<br/>
          To prove: OB = OC<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC:</span><br/>
          AB = AC &nbsp;(Given)<br/>
          ∴ ∠ACB = ∠ABC &nbsp;(Angles opposite equal sides)<br/>
          <span class="method">Dividing both sides by 2:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>∠ACB = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>∠ABC<br/>
          ∴ ∠OCB = ∠OBC &nbsp;(OB and OC are bisectors)<br/>
          <span class="method">In ΔOBC:</span><br/>
          ∠OCB = ∠OBC &nbsp;(Proved above)<br/>
          ∴ OB = OC &nbsp;(Sides opposite equal angles)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">OB = OC (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) AO bisects ∠A</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AO bisects ∠A<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔOAB and ΔOAC:</span><br/>
          AB = AC &nbsp;(Given)<br/>
          OB = OC &nbsp;(Proved in (i))<br/>
          OA = OA &nbsp;(Common)<br/>
          ∴ ΔOAB ≅ ΔOAC &nbsp;(SSS rule)<br/>
          ∴ ∠OAB = ∠OAC &nbsp;(CPCT)<br/>
          ∴ AO bisects ∠A<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AO bisects ∠A (Hence proved)</span></div><br/>
        </div>

        <div class="question">2. In &Delta;ABC, AD is the perpendicular bisector of BC. Show that &Delta;ABC is an isosceles triangle in which AB = AC.</div>
        <svg class="ex-img" viewBox="0 0 240 160"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 20 60 130h120Z"/><line x1="120" x2="120" y1="20" y2="130" stroke="#FEDB9C" stroke-width="2.5"/><text x="115" y="15" fill="#fff" font-size="14">A</text><text x="45" y="145" fill="#fff" font-size="14">B</text><text x="185" y="145" fill="#fff" font-size="14">C</text><text x="125" y="145" fill="#FEDB9C" font-size="14">D</text><rect width="10" height="10" x="120" y="120" fill="none" stroke="#FEDB9C"/></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AD ⊥ BC and BD = CD<br/>
          To prove: AB = AC<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABD and ΔACD:</span><br/>
          BD = CD &nbsp;(AD bisects BC)<br/>
          ∠ADB = ∠ADC &nbsp;(Each 90°)<br/>
          AD = AD &nbsp;(Common)<br/>
          ∴ ΔABD ≅ ΔACD &nbsp;(SAS rule)<br/>
          ∴ AB = AC &nbsp;(CPCT)<br/>
          ∴ ΔABC is an isosceles triangle<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AB = AC, so ΔABC is an isosceles triangle (Hence proved)</span></div><br/>
        </div>

        <div class="question">3. ABC is an isosceles triangle in which altitudes BE and CF are drawn to equal sides AC and AB respectively. Show that these altitudes are equal.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 30 60 150h120Z"/><line x1="60" x2="156" y1="150" y2="102" stroke="#FEDB9C" stroke-width="2"/><line x1="180" x2="84" y1="150" y2="102" stroke="#FEDB9C" stroke-width="2"/><path fill="none" stroke="#fff" d="m152.42 94.84-7.15 3.58 3.57 7.16"/><path fill="none" stroke="#fff" d="m87.58 94.84 7.15 3.58-3.57 7.16"/><text x="116" y="24" fill="#fff" font-size="14">A</text><text x="44" y="164" fill="#fff" font-size="14">B</text><text x="184" y="164" fill="#fff" font-size="14">C</text><text x="162" y="104" fill="#FEDB9C" font-size="14">E</text><text x="68" y="104" fill="#FEDB9C" font-size="14">F</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AB = AC, BE ⊥ AC and CF ⊥ AB<br/>
          To prove: BE = CF<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABE and ΔACF:</span><br/>
          ∠AEB = ∠AFC &nbsp;(Each 90°)<br/>
          ∠BAE = ∠CAF &nbsp;(Common angle ∠A)<br/>
          AB = AC &nbsp;(Given)<br/>
          ∴ ΔABE ≅ ΔACF &nbsp;(AAS rule)<br/>
          ∴ BE = CF &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">BE = CF, so the altitudes are equal (Hence proved)</span></div><br/>
        </div>

        <div class="question">4. ABC is a triangle in which altitudes BE and CF to sides AC and AB are equal. Show that: (i) &Delta;ABE &cong; &Delta;ACF (ii) AB = AC.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 30 60 150h120Z"/><line x1="60" x2="156" y1="150" y2="102" stroke="#FEDB9C" stroke-width="2"/><line x1="180" x2="84" y1="150" y2="102" stroke="#FEDB9C" stroke-width="2"/><path fill="none" stroke="#fff" d="m152.42 94.84-7.15 3.58 3.57 7.16"/><path fill="none" stroke="#fff" d="m87.58 94.84 7.15 3.58-3.57 7.16"/><text x="116" y="24" fill="#fff" font-size="14">A</text><text x="44" y="164" fill="#fff" font-size="14">B</text><text x="184" y="164" fill="#fff" font-size="14">C</text><text x="162" y="104" fill="#FEDB9C" font-size="14">E</text><text x="68" y="104" fill="#FEDB9C" font-size="14">F</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔABE ≅ ΔACF</span><br/>
          <strong>Solution:</strong><br/>
          Given: BE ⊥ AC, CF ⊥ AB and BE = CF<br/>
          To prove: ΔABE ≅ ΔACF<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABE and ΔACF:</span><br/>
          ∠AEB = ∠AFC &nbsp;(Each 90°)<br/>
          ∠BAE = ∠CAF &nbsp;(Common angle ∠A)<br/>
          BE = CF &nbsp;(Given)<br/>
          ∴ ΔABE ≅ ΔACF &nbsp;(AAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABE ≅ ΔACF (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) AB = AC</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AB = AC<br/>
          <span class="method">Proof:</span><br/>
          ΔABE ≅ ΔACF &nbsp;(Proved in (i))<br/>
          ∴ AB = AC &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AB = AC (Hence proved)</span></div><br/>
        </div>

        <div class="question">5. ABC and DBC are two isosceles triangles on the same base BC. Show that &ang;ABD = &ang;ACD.</div>
        <svg class="ex-img" viewBox="0 0 240 200"><path fill="none" stroke="#fff" stroke-width="2.5" d="m60 100 60-70 60 70-60 70Z"/><line x1="60" x2="180" y1="100" y2="100" stroke="#fff" stroke-dasharray="4,2" stroke-width="1.5"/><text x="115" y="25" fill="#fff" font-size="14">A</text><text x="40" y="105" fill="#fff" font-size="14">B</text><text x="185" y="105" fill="#fff" font-size="14">C</text><text x="115" y="188" fill="#FEDB9C" font-size="14">D</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AB = AC and DB = DC<br/>
          To prove: ∠ABD = ∠ACD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC:</span><br/>
          AB = AC &nbsp;(Given)<br/>
          ∴ ∠ABC = ∠ACB &nbsp;(Angles opposite equal sides) ...(1)<br/>
          <span class="method">In ΔDBC:</span><br/>
          DB = DC &nbsp;(Given)<br/>
          ∴ ∠DBC = ∠DCB &nbsp;(Angles opposite equal sides) ...(2)<br/>
          <span class="method">Adding (1) and (2):</span><br/>
          ∠ABC + ∠DBC = ∠ACB + ∠DCB<br/>
          ∴ ∠ABD = ∠ACD<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠ABD = ∠ACD (Hence proved)</span></div><br/>
        </div>

        <div class="question">6. &Delta;ABC is an isosceles triangle in which AB = AC. Side BA is produced to D such that AD = AB. Show that &ang;BCD is a right angle.</div>
        <svg class="ex-img" viewBox="0 0 200 240"><path fill="none" stroke="#fff" stroke-width="2.5" d="M50 210h90V50Z"/><line x1="140" x2="95" y1="210" y2="130" stroke="#FEDB9C" stroke-width="2.5"/><text x="40" y="228" fill="#fff" font-size="14">B</text><text x="145" y="228" fill="#fff" font-size="14">C</text><text x="145" y="45" fill="#fff" font-size="14">D</text><text x="78" y="126" fill="#FEDB9C" font-size="14">A</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AB = AC and AD = AB<br/>
          To prove: ∠BCD = 90°<br/>
          <span class="method">Proof:</span><br/>
          AD = AB &nbsp;(Given)<br/>
          AB = AC &nbsp;(Given)<br/>
          ∴ AD = AC<br/>
          <span class="method">In ΔABC:</span><br/>
          AB = AC &nbsp;(Given)<br/>
          ∴ ∠ACB = ∠ABC &nbsp;(Angles opposite equal sides) ...(1)<br/>
          <span class="method">In ΔACD:</span><br/>
          AC = AD &nbsp;(Proved above)<br/>
          ∴ ∠ACD = ∠ADC &nbsp;(Angles opposite equal sides) ...(2)<br/>
          ∠BCD = ∠ACB + ∠ACD ...(3)<br/>
          <span class="method">In ΔBCD, by angle sum property:</span><br/>
          ∠DBC + ∠BCD + ∠BDC = 180°<br/>
          ∠ABC + ∠BCD + ∠ADC = 180° &nbsp;(A lies on BD)<br/>
          ∠ACB + ∠BCD + ∠ACD = 180° &nbsp;(Using (1) and (2))<br/>
          (∠ACB + ∠ACD) + ∠BCD = 180°<br/>
          ∠BCD + ∠BCD = 180° &nbsp;(Using (3))<br/>
          2∠BCD = 180°<br/>
          ∠BCD = <span class='frac'><span class='num'>180°</span><span class='den'>2</span></span><br/>
          ∠BCD = 90°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠BCD = 90°, so ∠BCD is a right angle (Hence proved)</span></div><br/>
        </div>

        <div class="question">7. ABC is a right angled triangle in which &ang;A = 90&deg; and AB = AC. Find &ang;B and &ang;C.</div>
        <svg class="ex-img" viewBox="0 0 200 160"><path fill="none" stroke="#fff" stroke-width="2.5" d="M60 40v90h90Z"/><rect width="10" height="10" x="60" y="120" fill="none" stroke="#fff"/><text x="45" y="145" fill="#fff" font-size="14">A</text><text x="45" y="35" fill="#fff" font-size="14">B</text><text x="155" y="145" fill="#fff" font-size="14">C</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ∠A = 90° and AB = AC<br/>
          To find: ∠B and ∠C<br/>
          <span class="method">In ΔABC:</span><br/>
          AB = AC &nbsp;(Given)<br/>
          ∴ ∠C = ∠B &nbsp;(Angles opposite equal sides)<br/>
          <span class="method">By angle sum property:</span><br/>
          ∠A + ∠B + ∠C = 180°<br/>
          90° + ∠B + ∠B = 180°<br/>
          90° + 2∠B = 180°<br/>
          <span class="method">Transposing 90° to RHS:</span><br/>
          2∠B = 180° − 90°<br/>
          2∠B = 90°<br/>
          ∠B = <span class='frac'><span class='num'>90°</span><span class='den'>2</span></span><br/>
          ∠B = 45°<br/>
          ∴ ∠C = 45°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠B = 45° and ∠C = 45°</span></div><br/>
        </div>

        <div class="question">8. Show that the angles of an equilateral triangle are 60&deg; each.</div>
        <svg class="ex-img" viewBox="0 0 200 150"><path fill="none" stroke="#fff" stroke-width="2.5" d="M100 26.08 40 130h120Z"/><text x="96" y="20.08" fill="#fff" font-size="14">A</text><text x="26" y="144" fill="#fff" font-size="14">B</text><text x="164" y="144" fill="#fff" font-size="14">C</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: ΔABC is an equilateral triangle<br/>
          To prove: ∠A = 60°, ∠B = 60° and ∠C = 60°<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC:</span><br/>
          AB = AC &nbsp;(Sides of an equilateral triangle)<br/>
          ∴ ∠C = ∠B &nbsp;(Angles opposite equal sides) ...(1)<br/>
          AB = BC &nbsp;(Sides of an equilateral triangle)<br/>
          ∴ ∠C = ∠A &nbsp;(Angles opposite equal sides) ...(2)<br/>
          <span class="method">By angle sum property:</span><br/>
          ∠A + ∠B + ∠C = 180°<br/>
          ∠A + ∠A + ∠A = 180° &nbsp;(Using (1) and (2))<br/>
          3∠A = 180°<br/>
          ∠A = <span class='frac'><span class='num'>180°</span><span class='den'>3</span></span><br/>
          ∠A = 60°<br/>
          ∴ ∠B = 60° and ∠C = 60°<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠A = 60°, ∠B = 60° and ∠C = 60° (Hence proved)</span></div><br/>
        </div>
      </div>
`,
    "ex6-3": `
      <style>
        .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.85em; margin: 6px 2px; line-height: 1.2; }
        .frac .num { border-bottom: 1px solid currentColor; padding: 0 2px; }
        .frac .den { padding: 0 2px; }
        .container { padding: 15px; color: #e0e0e0; font-family: 'Inter', sans-serif; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .question { color: #FFD54F; font-weight: 600; margin-top: 25px; margin-bottom: 12px; text-align: justify; font-size: 16px; line-height: 1.8; }
        .solution { border-left: 3px solid #FFD54F; padding-left: 15px; margin-top: 15px; background: rgba(255, 213, 79, 0.05); padding: 10px 15px; border-radius: 0 8px 8px 0; text-align: justify; font-size: 16px; line-height: 1.8; margin-bottom: 25px; }
        .subpart { color: #e0e0e0; margin-top: 10px; margin-bottom: 5px; font-size: 16px; line-height: 1.8; margin-left: 10px; }
        
        /* Overview styles */
        .section-title { color: #FFD54F !important; font-weight: 600; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; }
        .sub-header { color: #FFD54F !important; font-weight: 600; margin-top: 15px; margin-bottom: 8px; font-size: 16px; }
        .formula-box { background: rgba(255, 213, 79, 0.05) !important; border-left: 4px solid #FFD54F !important; padding: 15px; margin: 15px 0; border-radius: 0 8px 8px 0; font-size: 16px; line-height: 1.8; }
        h2 { color: #FFD54F !important; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px; font-weight: 600; }
        h3 { color: #FFD54F !important; font-size: 16px; margin-top: 15px; margin-bottom: 8px; font-weight: 600; }
        .highlight { color: #FFD54F !important; font-weight: 700; }
        strong { color: #FFD54F !important; font-weight: 600; }
        
        /* Utility classes for step-by-step */
        .step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .sol-step { margin-bottom: 8px; font-size: 16px; line-height: 1.8; }
        .ans-highlight { color: #FFD54F; font-weight: 700; }
        .svg-container { display: flex; justify-content: center; margin: 15px 0; width: 100%; }
        
        /* Table styles */
        table { width: 100%; border-collapse: collapse; margin: 15px auto; font-size: 15px; color: #e0e0e0; text-align: center; }
        th { background: rgba(255, 213, 79, 0.05); color: #FFD54F; font-weight: 600; padding: 10px 8px; border: 1px solid rgba(255, 255, 255, 0.15); text-align: center; }
        td { padding: 8px; border: 1px solid rgba(255, 255, 255, 0.1); text-align: center; }
        
        /* Bar graph styles */
        svg rect { stroke: rgba(255, 255, 255, 0.8); stroke-width: 0.5px; }
      </style>
<div class="ch-content">
        <div class="question">1. &Delta;ABC and &Delta;DBC are two isosceles triangles on the same base BC and vertices A and D are on the same side of BC. If AD is extended to intersect BC at P, show that: (i) &Delta;ABD &cong; &Delta;ACD (ii) &Delta;ABP &cong; &Delta;ACP (iii) AP bisects &ang;A as well as &ang;D (iv) AP is the perpendicular bisector of BC.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 20 60 150h120Z"/><path fill="none" stroke="#FEDB9C" stroke-width="2.5" d="m120 100-60 50h120Z"/><line x1="120" x2="120" y1="20" y2="150" stroke="#fff" stroke-dasharray="5,3" stroke-width="1.5"/><text x="115" y="15" fill="#fff" font-size="14">A</text><text x="45" y="165" fill="#fff" font-size="14">B</text><text x="185" y="165" fill="#fff" font-size="14">C</text><text x="127" y="96" fill="#FEDB9C" font-size="14">D</text><text x="125" y="168" fill="#fff" font-size="14">P</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔABD ≅ ΔACD</span><br/>
          <strong>Solution:</strong><br/>
          Given: AB = AC and DB = DC<br/>
          To prove: ΔABD ≅ ΔACD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABD and ΔACD:</span><br/>
          AB = AC &nbsp;(Given)<br/>
          BD = CD &nbsp;(Given)<br/>
          AD = AD &nbsp;(Common)<br/>
          ∴ ΔABD ≅ ΔACD &nbsp;(SSS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABD ≅ ΔACD (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) ΔABP ≅ ΔACP</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ΔABP ≅ ΔACP<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABP and ΔACP:</span><br/>
          AB = AC &nbsp;(Given)<br/>
          ∠BAP = ∠CAP &nbsp;(CPCT from (i))<br/>
          AP = AP &nbsp;(Common)<br/>
          ∴ ΔABP ≅ ΔACP &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABP ≅ ΔACP (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iii) AP bisects ∠A as well as ∠D</span><br/>
          <strong>Solution:</strong><br/>
          To prove: AP bisects ∠A and ∠D<br/>
          <span class="method">Proof:</span><br/>
          ∠BAP = ∠CAP &nbsp;(CPCT from (i))<br/>
          ∴ AP bisects ∠A<br/>
          ∠BDA = ∠CDA &nbsp;(CPCT from (i))<br/>
          <span class="method">Subtracting both from 180°:</span><br/>
          180° − ∠BDA = 180° − ∠CDA<br/>
          ∠BDP = ∠CDP &nbsp;(Linear pairs)<br/>
          ∴ AP bisects ∠D<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AP bisects ∠A and ∠D (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(iv) AP is the perpendicular bisector of BC</span><br/>
          <strong>Solution:</strong><br/>
          To prove: BP = CP and AP ⊥ BC<br/>
          <span class="method">Proof:</span><br/>
          BP = CP &nbsp;(CPCT from (ii))<br/>
          ∠BPA = ∠CPA &nbsp;(CPCT from (ii))<br/>
          ∠BPA + ∠CPA = 180° &nbsp;(Linear pair)<br/>
          <span class="method">Putting ∠CPA = ∠BPA:</span><br/>
          ∠BPA + ∠BPA = 180°<br/>
          2∠BPA = 180°<br/>
          ∠BPA = <span class='frac'><span class='num'>180°</span><span class='den'>2</span></span><br/>
          ∠BPA = 90°<br/>
          ∴ AP ⊥ BC<br/>
          ∴ AP is the perpendicular bisector of BC<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AP is the perpendicular bisector of BC (Hence proved)</span></div><br/>
        </div>

        <div class="question">2. AD is an altitude of an isosceles triangle ABC in which AB = AC. Show that: (i) AD bisects BC (ii) AD bisects &ang;A.</div>
        <svg class="ex-img" viewBox="0 0 240 160"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 20 60 130h120Z"/><line x1="120" x2="120" y1="20" y2="130" stroke="#FEDB9C" stroke-width="2.5"/><rect width="10" height="10" x="120" y="120" fill="none" stroke="#FEDB9C" stroke-width="1.5"/><text x="115" y="15" fill="#fff" font-size="14">A</text><text x="45" y="145" fill="#fff" font-size="14">B</text><text x="185" y="145" fill="#fff" font-size="14">C</text><text x="125" y="145" fill="#FEDB9C" font-size="14">D</text></svg>
        <div class="solution">
          <span class="subpart">(i) AD bisects BC</span><br/>
          <strong>Solution:</strong><br/>
          Given: AB = AC and AD ⊥ BC<br/>
          To prove: BD = CD<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABD and ΔACD:</span><br/>
          ∠ADB = ∠ADC &nbsp;(Each 90°)<br/>
          AB = AC &nbsp;(Hypotenuse, given)<br/>
          AD = AD &nbsp;(Common)<br/>
          ∴ ΔABD ≅ ΔACD &nbsp;(RHS rule)<br/>
          ∴ BD = CD &nbsp;(CPCT)<br/>
          ∴ AD bisects BC<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AD bisects BC (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) AD bisects ∠A</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ∠BAD = ∠CAD<br/>
          <span class="method">Proof:</span><br/>
          ΔABD ≅ ΔACD &nbsp;(Proved in (i))<br/>
          ∴ ∠BAD = ∠CAD &nbsp;(CPCT)<br/>
          ∴ AD bisects ∠A<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AD bisects ∠A (Hence proved)</span></div><br/>
        </div>

        <div class="question">3. Two sides AB and BC and median AM of one triangle ABC are respectively equal to sides PQ and QR and median PN of &Delta;PQR. Show that: (i) &Delta;ABM &cong; &Delta;PQN (ii) &Delta;ABC &cong; &Delta;PQR.</div>
        <svg class="ex-img" viewBox="0 0 320 140"><path fill="none" stroke="#fff" stroke-width="2.5" d="m55 25-35 90h120Z"/><line x1="55" x2="80" y1="25" y2="115" stroke="#FEDB9C" stroke-width="2"/><path fill="none" stroke="#fff" stroke-width="2.5" d="m220 25-35 90h120Z"/><line x1="220" x2="245" y1="25" y2="115" stroke="#FEDB9C" stroke-width="2"/><text x="51" y="19" fill="#fff" font-size="14">A</text><text x="8" y="131" fill="#fff" font-size="14">B</text><text x="142" y="131" fill="#fff" font-size="14">C</text><text x="76" y="131" fill="#FEDB9C" font-size="14">M</text><text x="216" y="19" fill="#fff" font-size="14">P</text><text x="173" y="131" fill="#fff" font-size="14">Q</text><text x="307" y="131" fill="#fff" font-size="14">R</text><text x="241" y="131" fill="#FEDB9C" font-size="14">N</text></svg>
        <div class="solution">
          <span class="subpart">(i) ΔABM ≅ ΔPQN</span><br/>
          <strong>Solution:</strong><br/>
          Given: AB = PQ, BC = QR and AM = PN (AM and PN are medians)<br/>
          To prove: ΔABM ≅ ΔPQN<br/>
          <span class="method">Proof:</span><br/>
          BC = QR &nbsp;(Given)<br/>
          <span class="method">Dividing both sides by 2:</span><br/>
          <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>BC = <span class='frac'><span class='num'>1</span><span class='den'>2</span></span>QR<br/>
          ∴ BM = QN &nbsp;(M and N are mid-points of BC and QR)<br/>
          <span class="method">In ΔABM and ΔPQN:</span><br/>
          AB = PQ &nbsp;(Given)<br/>
          BM = QN &nbsp;(Proved above)<br/>
          AM = PN &nbsp;(Given)<br/>
          ∴ ΔABM ≅ ΔPQN &nbsp;(SSS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABM ≅ ΔPQN (Hence proved)</span></div><br/>
          <br/>
          <span class="subpart">(ii) ΔABC ≅ ΔPQR</span><br/>
          <strong>Solution:</strong><br/>
          To prove: ΔABC ≅ ΔPQR<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔABC and ΔPQR:</span><br/>
          AB = PQ &nbsp;(Given)<br/>
          ∠B = ∠Q &nbsp;(CPCT from (i))<br/>
          BC = QR &nbsp;(Given)<br/>
          ∴ ΔABC ≅ ΔPQR &nbsp;(SAS rule)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">ΔABC ≅ ΔPQR (Hence proved)</span></div><br/>
        </div>

        <div class="question">4. BE and CF are two equal altitudes of a triangle ABC. Using RHS congruence rule, prove that the triangle ABC is isosceles.</div>
        <svg class="ex-img" viewBox="0 0 240 180"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 30 60 150h120Z"/><line x1="60" x2="156" y1="150" y2="102" stroke="#FEDB9C" stroke-width="2"/><line x1="180" x2="84" y1="150" y2="102" stroke="#FEDB9C" stroke-width="2"/><path fill="none" stroke="#fff" d="m152.42 94.84-7.15 3.58 3.57 7.16"/><path fill="none" stroke="#fff" d="m87.58 94.84 7.15 3.58-3.57 7.16"/><text x="116" y="24" fill="#fff" font-size="14">A</text><text x="44" y="164" fill="#fff" font-size="14">B</text><text x="184" y="164" fill="#fff" font-size="14">C</text><text x="162" y="104" fill="#FEDB9C" font-size="14">E</text><text x="68" y="104" fill="#FEDB9C" font-size="14">F</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: BE ⊥ AC, CF ⊥ AB and BE = CF<br/>
          To prove: ΔABC is isosceles<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔBEC and ΔCFB:</span><br/>
          ∠BEC = ∠CFB &nbsp;(Each 90°)<br/>
          BC = CB &nbsp;(Common hypotenuse)<br/>
          BE = CF &nbsp;(Given)<br/>
          ∴ ΔBEC ≅ ΔCFB &nbsp;(RHS rule)<br/>
          ∴ ∠C = ∠B &nbsp;(CPCT)<br/>
          <span class="method">In ΔABC:</span><br/>
          ∠B = ∠C &nbsp;(Proved above)<br/>
          ∴ AB = AC &nbsp;(Sides opposite equal angles)<br/>
          ∴ ΔABC is isosceles<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">AB = AC, so ΔABC is isosceles (Hence proved)</span></div><br/>
        </div>

        <div class="question">5. ABC is an isosceles triangle with AB = AC. Draw AP &perp; BC to show that &ang;B = &ang;C.</div>
        <svg class="ex-img" viewBox="0 0 240 160"><path fill="none" stroke="#fff" stroke-width="2.5" d="M120 20 50 140h140Z"/><line x1="120" x2="120" y1="20" y2="140" stroke="#FEDB9C" stroke-width="2.5"/><text x="115" y="15" fill="#fff" font-size="14">A</text><text x="35" y="155" fill="#fff" font-size="14">B</text><text x="195" y="155" fill="#fff" font-size="14">C</text><text x="115" y="155" fill="#FEDB9C" font-size="14">P</text></svg>
        <div class="solution">
          <strong>Solution:</strong><br/>
          Given: AB = AC and AP ⊥ BC<br/>
          To prove: ∠B = ∠C<br/>
          <span class="method">Proof:</span><br/>
          <span class="method">In ΔAPB and ΔAPC:</span><br/>
          ∠APB = ∠APC &nbsp;(Each 90°)<br/>
          AB = AC &nbsp;(Hypotenuse, given)<br/>
          AP = AP &nbsp;(Common)<br/>
          ∴ ΔAPB ≅ ΔAPC &nbsp;(RHS rule)<br/>
          ∴ ∠B = ∠C &nbsp;(CPCT)<br/>
          <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">∠B = ∠C (Hence proved)</span></div><br/>
        </div>
      </div>
`,
  },
  mcqs: [
    {
      id: "m1",
      question: "If two sides and the included angle of one triangle are equal to those of another, the rule is:",
      options: ["SSS", "SAS", "ASA", "RHS"],
      correctAnswer: "B",
      explanation: "Two sides and the angle between them equal means SAS congruence.",
    },
    {
      id: "m2",
      question: "In an isosceles triangle, angles opposite to equal sides are:",
      options: ["Equal", "Unequal", "Complementary", "Supplementary"],
      correctAnswer: "A",
      explanation: "In an isosceles triangle, angles opposite equal sides are equal.",
    },
    {
      id: "m3",
      question: "In a right triangle, the side opposite to the 90° angle is:",
      options: ["Base", "Altitude", "Hypotenuse", "Median"],
      correctAnswer: "C",
      explanation: "The side opposite the right angle is called the hypotenuse.",
    },
    {
      id: "m4",
      question: "Which side is the longest in a right angled triangle?",
      options: ["Perpendicular", "Base", "Hypotenuse", "None"],
      correctAnswer: "C",
      explanation: "The hypotenuse faces the largest angle (90°), so it is the longest side.",
    },
    {
      id: "m5",
      question: "In ΔABC, if AB = AC and ∠A = 70°, then ∠B is:",
      options: ["70°", "55°", "40°", "110°"],
      correctAnswer: "B",
      explanation: "∠B = ∠C, so ∠B = (180° − 70°) ÷ 2 = 55°.",
    },
    {
      id: "m6",
      question: "The sum of any two sides of a triangle is:",
      options: ["Less than the third side", "Greater than the third side", "Equal to the third side", "None"],
      correctAnswer: "B",
      explanation: "In any triangle, the sum of two sides is greater than the third side.",
    },
    {
      id: "m7",
      question: "Which is NOT a congruence criterion?",
      options: ["SAS", "ASA", "SSA", "SSS"],
      correctAnswer: "C",
      explanation: "SSA does not always give congruent triangles, so it is not a rule.",
    },
    {
      id: "m8",
      question: "In ΔPQR, if ∠R > ∠Q, then:",
      options: ["PQ > PR", "PQ < PR", "PQ = PR", "None"],
      correctAnswer: "A",
      explanation: "The side facing the larger angle is longer: PQ faces ∠R, PR faces ∠Q.",
    },
    {
      id: "m9",
      question: "Two triangles are congruent if all three sides are equal. This is:",
      options: ["SAS", "SSS", "ASA", "RHS"],
      correctAnswer: "B",
      explanation: "Three sides of one equal to three sides of the other is the SSS rule.",
    },
    {
      id: "m10",
      question: "In an equilateral triangle, each angle is:",
      options: ["30°", "45°", "60°", "90°"],
      correctAnswer: "C",
      explanation: "All three angles are equal and add to 180°, so each is 60°.",
    },
    {
      id: "m11",
      question: "Two right triangles with equal hypotenuses and one pair of equal sides are congruent by:",
      options: ["SAS", "ASA", "SSS", "RHS"],
      correctAnswer: "D",
      explanation: "Right angle, equal hypotenuse and one equal side is the RHS rule.",
    },
    {
      id: "m12",
      question: "Two angles and the included side of one triangle equal to those of another is the rule:",
      options: ["ASA", "SAS", "SSS", "RHS"],
      correctAnswer: "A",
      explanation: "Two angles and the side between them equal means ASA congruence.",
    },
    {
      id: "m13",
      question: "Congruent triangles have:",
      options: ["Only equal angles", "Only equal areas", "Different shapes", "Same shape and same size"],
      correctAnswer: "D",
      explanation: "Congruent figures are equal in all respects: same shape and size.",
    },
    {
      id: "m14",
      question: "In ΔABC, if ∠B = ∠C, then:",
      options: ["AB = BC", "AB = AC", "BC = AC", "AB = 2AC"],
      correctAnswer: "B",
      explanation: "Sides opposite equal angles are equal: AB faces ∠C, AC faces ∠B.",
    },
    {
      id: "m15",
      question: "If ΔABC ≅ ΔPQR, then side AB is equal to:",
      options: ["QR", "PR", "AC", "PQ"],
      correctAnswer: "D",
      explanation: "In ΔABC ≅ ΔPQR, A ↔ P and B ↔ Q, so AB = PQ.",
    },
    {
      id: "m16",
      question: "If the altitudes BE and CF of ΔABC are equal, then ΔABC is:",
      options: ["Isosceles", "Scalene", "Obtuse-angled", "Always right-angled"],
      correctAnswer: "A",
      explanation: "ΔBEC ≅ ΔCFB (RHS) gives ∠B = ∠C, so AB = AC.",
    },
    {
      id: "m17",
      question: "In an isosceles right triangle, each of the two equal angles is:",
      options: ["30°", "60°", "45°", "90°"],
      correctAnswer: "C",
      explanation: "The two equal angles share 180° − 90° = 90°, so each is 45°.",
    },
    {
      id: "m18",
      question: "Two angles and any one side of one triangle equal to those of another is the rule:",
      options: ["SAS", "SSS", "RHS", "AAS"],
      correctAnswer: "D",
      explanation: "Two angles and any one side equal gives AAS congruence.",
    },
    {
      id: "m19",
      question: "In right ΔABC, right angled at C, M is the mid-point of hypotenuse AB. Then CM is:",
      options: ["½ AB", "AB", "2 AB", "¼ AB"],
      correctAnswer: "A",
      explanation: "Extend CM to D with DM = CM; congruence gives DC = AB, so CM = ½ AB.",
    },
    {
      id: "m20",
      question: "CPCT stands for:",
      options: ["Common Parts of Congruent Triangles", "Corresponding Points of Common Triangles", "Corresponding Parts of Common Triangles", "Corresponding Parts of Congruent Triangles"],
      correctAnswer: "D",
      explanation: "CPCT: Corresponding Parts of Congruent Triangles are equal.",
    },
  ],
};
