import { ChapterContent } from "../types";

const themeColor = "#66BB6A"; // Matches getChapterGradient for c7-civ-9 (Green)

export const c7Civ9: ChapterContent = {
  "id": "c7-civ-9",
  "number": 9,
  "title": "Structures of the Governance in J&K and Ladakh",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FFA94D; color: #FFE0BD; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FFA94D; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FFA94D; padding-right: 9px; color: #FFE0BD; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FFA94D; font-weight: 700; color: #FFE0BD; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 169, 77, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FFA94D; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FFA94D !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 169, 77, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FFA94D !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFE0BD; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFE0BD !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FFA94D !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 169, 77, 0.15); border: 1px solid #FFA94D; color: #FFE0BD; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 169, 77, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 169, 77, 0.2); color: #FFE0BD; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFE0BD; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFE0BD; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FFA94D; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. J&K and Ladakh</div><div class=\"pr s\">Following the Jammu and Kashmir Reorganisation Act of 2019, J&K and Ladakh were created as separate Union Territories of India.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Union Territories and States</div><div class=\"pr s\">India is a vast country divided into <span class=\"lb\">28 States</span> and <span class=\"lb\">8 Union Territories <span class=\"nb\">(UTs)</span></span>.</div><div class=\"pr s\">Unlike states, which have their own elected governments, Union Territories are ruled directly by the Central Government of India.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. The Lieutenant Governor (LG)</div><div class=\"pr s\">The executive head of a Union Territory is the <span class=\"lb\">Lieutenant Governor <span class=\"nb\">(LG)</span></span>. The LG is appointed by the <span class=\"lb\">President of India</span> for a five-year term.</div><div class=\"pr s\">The LG:</div><div class=\"li\"><span>•</span><span>Supervises the administration</span></div><div class=\"li\"><span>•</span><span>Manages police and land laws</span></div><div class=\"li\"><span>•</span><span>Ensures the implementation of central government schemes</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Administrative Divisions</div><div class=\"pr s\">For smooth administration, a Union Territory is organised into smaller units.</div><div class=\"diagram-card\"><svg viewBox=\"0 0 310 318\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"55,10 255,10 255,62 55,62\" fill=\"#1565C0\" stroke=\"#FFFFFF\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"32.3\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#FFFFFF\">District</text><text x=\"155\" y=\"51.9\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" fill=\"#FFF3E0\">District Collector</text><line x1=\"155\" y1=\"65\" x2=\"155\" y2=\"86\" stroke=\"#FFE0BD\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M148 78 L155 86 L162 78\" fill=\"none\" stroke=\"#FFE0BD\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"55,90 255,90 255,142 55,142\" fill=\"#6A1B9A\" stroke=\"#FFFFFF\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"112.3\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#FFFFFF\">Sub-Division</text><text x=\"155\" y=\"131.9\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" fill=\"#FFF3E0\">SDM</text><line x1=\"155\" y1=\"145\" x2=\"155\" y2=\"166\" stroke=\"#FFE0BD\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M148 158 L155 166 L162 158\" fill=\"none\" stroke=\"#FFE0BD\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"55,170 255,170 255,222 55,222\" fill=\"#AD1457\" stroke=\"#FFFFFF\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"192.3\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#FFFFFF\">Tehsil</text><text x=\"155\" y=\"211.9\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" fill=\"#FFF3E0\">Tehsildar</text><line x1=\"155\" y1=\"225\" x2=\"155\" y2=\"246\" stroke=\"#FFE0BD\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M148 238 L155 246 L162 238\" fill=\"none\" stroke=\"#FFE0BD\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><polygon points=\"55,250 255,250 255,302 55,302\" fill=\"#2E7D32\" stroke=\"#FFFFFF\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"155\" y=\"272.3\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"#FFFFFF\">Village</text><text x=\"155\" y=\"291.9\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"600\" fill=\"#FFF3E0\">Patwari</text></svg><div class=\"diagram-caption\">Administrative units and their officers</div></div><div class=\"li\"><span>•</span><span><span class=\"lb\">District:</span> It is under the charge of the <span class=\"lb\">District Collector</span> (or Deputy Commissioner).</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Sub-Division:</span> A district is split into sub-divisions headed by the <span class=\"lb\">Sub-Divisional Magistrate <span class=\"nb\">(SDM)</span></span>.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Tehsil:</span> Sub-divisions are further divided into tehsils under the charge of the <span class=\"lb\">Tehsildar</span>.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Village:</span> It is the smallest administrative unit. A <span class=\"lb\">Patwari</span> maintains its land records.</span></div></div>\n</div>",
  "htmlExercises": {
    "c7c9-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FFA94D; color: #FFE0BD; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FFA94D; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FFA94D; padding-right: 9px; color: #FFE0BD; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FFA94D; font-weight: 700; color: #FFE0BD; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 169, 77, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FFA94D; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FFA94D !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 169, 77, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FFA94D !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFE0BD; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFE0BD !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FFA94D !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 169, 77, 0.15); border: 1px solid #FFA94D; color: #FFE0BD; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 169, 77, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 169, 77, 0.2); color: #FFE0BD; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFE0BD; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFE0BD; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FFA94D; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions in brief:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) In how many Union Territories and States, India is divided into?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">States:</span> 28</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Union Territories:</span> 8</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">28 States and 8 Union Territories</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) How Lieutenant Governor is appointed?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">The Lieutenant Governor of a Union Territory is appointed by the <span class=\"lb\">President of India</span>.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">By the President of India</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) What are the functions of Lieutenant Governor?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Supervising the general administration of the Union Territory</span></div><div class=\"li\"><span>2.</span><span>Maintaining law and order, police administration and public safety</span></div><div class=\"li\"><span>3.</span><span>Overseeing land revenue and approving administrative files</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Supervising the administration, maintaining law and order, and overseeing land revenue and approving administrative files</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Write briefly the functions of a District Collector.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">The main functions of a District Collector (Deputy Commissioner) are:</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Maintaining peace:</span> Overseeing law and order in the district with the help of the police.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Revenue collection:</span> Collecting land revenue and updating local land records.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Development work:</span> Implementing government welfare plans, education and healthcare programmes in the district.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Maintaining peace, collecting revenue and doing development work</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Fill in the blanks:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) The principal unit of administration in a Union Territory is the district and its head is known as ________.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">A district is under the charge of the District Collector.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">District Collector (or Deputy Commissioner)</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) The Head of administration in the Sub-division is known as ________.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">A district is split into sub-divisions headed by the SDM.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Sub-Divisional Magistrate <span class=\"nb\">(SDM)</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) The Head of administration at Tehsil level is known as ________.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">Tehsils are under the charge of the Tehsildar.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Tehsildar</span></div></div></div></div>\n</div>"
  },
  "introduction": "This chapter introduces the governance structure of Jammu & Kashmir and Ladakh UTs, detailing LG powers and divisional administration.",
  "definitions": [
    {
      "term": "Union Territory",
      "description": "A federal administrative division in India ruled directly by the Union Central Government."
    },
    {
      "term": "Lieutenant Governor",
      "description": "The official constitutional head of a Union Territory, appointed by the President."
    },
    {
      "term": "Tehsildar",
      "description": "An administrative officer in charge of a sub-district division (tehsil) responsible for revenue collection."
    }
  ],
  "keyPoints": [
    "India currently comprises 28 states and 8 union territories.",
    "The 2019 Reorganisation Act formed J&K and Ladakh as Union Territories.",
    "The District Collector holds the highest administrative rank in a district.",
    "A Patwari maintains agricultural and land ownership records in a village cluster."
  ],
  "formulas": [],
  "crux": [
    "UTs are directly administered by the Central Government through appointed LGs.",
    "Administrative hierarchy runs: UT Head (LG) -> District (Collector) -> Sub-division (SDM) -> Tehsil (Tehsildar) -> Village (Patwari).",
    "District Collectors focus heavily on law enforcement, land revenue, and community development."
  ],
  "exercises": [
    {
      "id": "c7c9-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc9-mcq-1",
      "question": "<div style='text-align: justify;'>India is divided into how many States?</div>",
      "options": [
        "A):   25 States",
        "B):   28 States",
        "C):   29 States",
        "D):   30 States"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>India currently comprises 28 States and 8 Union Territories.</div>"
    },
    {
      "id": "cc9-mcq-2",
      "question": "<div style='text-align: justify;'>How many Union Territories are there in India?</div>",
      "options": [
        "A):   6 Union Territories",
        "B):   8 Union Territories",
        "C):   9 Union Territories",
        "D):   10 Union Territories"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>India has 8 Union Territories administered directly by the Union Government.</div>"
    },
    {
      "id": "cc9-mcq-3",
      "question": "<div style='text-align: justify;'>Who is the executive head of a Union Territory in India?</div>",
      "options": [
        "A):   Governor",
        "B):   Chief Minister",
        "C):   Lieutenant Governor (LG)",
        "D):   Mayor"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The Lieutenant Governor acts as the administrative head of a Union Territory.</div>"
    },
    {
      "id": "cc9-mcq-4",
      "question": "<div style='text-align: justify;'>The Lieutenant Governor of a Union Territory is appointed directly by the:</div>",
      "options": [
        "A):   President of India",
        "B):   Prime Minister of India",
        "C):   Chief Justice of India",
        "D):   State Assembly"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The President of India appoints the LG to govern Union Territories.</div>"
    },
    {
      "id": "cc9-mcq-5",
      "question": "<div style='text-align: justify;'>The head of administration in a district is the:</div>",
      "options": [
        "A):   Tehsildar",
        "B):   Sub-Divisional Magistrate",
        "C):   Patwari",
        "D):   District Collector (Deputy Commissioner)"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The District Collector (or DC) holds overall administrative charge of a district.</div>"
    },
    {
      "id": "cc9-mcq-6",
      "question": "<div style='text-align: justify;'>Who is the administrative head at the Sub-division level of a district?</div>",
      "options": [
        "A):   Tehsildar",
        "B):   District Collector",
        "C):   Sub-Divisional Magistrate (SDM)",
        "D):   Block Development Officer"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The Sub-Divisional Magistrate (SDM) manages the sub-division of a district.</div>"
    },
    {
      "id": "cc9-mcq-7",
      "question": "<div style='text-align: justify;'>The head of administration at the Tehsil level is the:</div>",
      "options": [
        "A):   Tehsildar",
        "B):   SDM",
        "C):   Patwari",
        "D):   Naib Tehsildar"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Tehsildar is the officer in charge of revenue collection at the Tehsil level.</div>"
    },
    {
      "id": "cc9-mcq-8",
      "question": "<div style='text-align: justify;'>Who maintains land records and measures crop lands at the village level?</div>",
      "options": [
        "A):   Tehsildar",
        "B):   SDM",
        "C):   Police officer",
        "D):   Patwari"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>A Patwari (or Lekhpal) maintains records of land boundaries and ownership in villages.</div>"
    },
    {
      "id": "cc9-mcq-9",
      "question": "<div style='text-align: justify;'>In which year was the Jammu and Kashmir Reorganisation Act passed?</div>",
      "options": [
        "A):   2014",
        "B):   2019",
        "C):   2021",
        "D):   2024"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The J&K Reorganisation Act was enacted in August 2019, splitting it into J&K and Ladakh UTs.</div>"
    },
    {
      "id": "cc9-mcq-10",
      "question": "<div style='text-align: justify;'>Which is the highest judicial court of appeal in a State or Union Territory?</div>",
      "options": [
        "A):   District Sessions Court",
        "B):   Supreme Court",
        "C):   High Court",
        "D):   Lok Adalat"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The High Court is the highest judicial authority at the state or UT level in India.</div>"
    }
  ],
  "summary": [
    "The chapter 'Structures of the Governance in J&K and Ladakh' describes the division of India into states and UTs, details the powers of the Lieutenant Governor, outline district divisions under a Collector, and details rural revenue officers (Patwaris)."
  ]
};
