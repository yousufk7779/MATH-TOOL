import { ChapterContent } from "../types";

const themeColor = "#8E2DE2"; // Matches getChapterGradient for c7-civ-4 (Violet)

export const c7Civ4: ChapterContent = {
  "id": "c7-civ-4",
  "number": 4,
  "title": "Growing up as Boys and Girls",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00C9A7; color: #B8EBDD; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00C9A7; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00C9A7; padding-right: 9px; color: #B8EBDD; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00C9A7; font-weight: 700; color: #B8EBDD; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 201, 167, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00C9A7; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00C9A7 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 201, 167, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00C9A7 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #B8EBDD; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #B8EBDD !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00C9A7 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 201, 167, 0.15); border: 1px solid #00C9A7; color: #B8EBDD; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 201, 167, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 201, 167, 0.2); color: #B8EBDD; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #B8EBDD; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #B8EBDD; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00C9A7; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Identity</div><div class=\"pr s\">Being a boy or a girl is an important part of one's identity.</div><div class=\"pr\">The society we grow up in teaches us what behaviour is acceptable for girls and boys, what toys they should play with, and what roles they should prepare for as adults. These distinctions lead to unequal value being given to men and women.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Growing up in Samoa (1920s)</div><div class=\"li\"><span>1.</span><span>In the Samoan islands, children did not go to school.</span></div><div class=\"li\"><span>2.</span><span>They learned household chores, looked after younger siblings, and learned outdoor skills like <span class=\"lb\">fishing</span> and planting coconuts.</span></div><div class=\"li\"><span>3.</span><span>Once boys were around nine years old, they joined older boys in learning outdoor jobs. This shows a different way of growing up.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Toys and Distinctions</div><div class=\"pr s\">Most societies make clear distinctions between boys and girls. This begins from a young age through the toys we give them.</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Point</th><th>Boys</th><th>Girls</th></tr><tr><td>Toys</td><td>Toy cars and guns</td><td>Dolls and kitchen sets</td></tr><tr><td>What they represent</td><td>Adventure and toughness</td><td>Caregiving and domestic roles</td></tr></table></div><div class=\"pr s\">This tells them they will have different futures as men and women.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Valuing Housework</div><div class=\"pr\">The work women do inside the home, such as cooking, cleaning, washing and caregiving, is often <span class=\"lb\">devalued</span> <span class=\"nb\">(given less value).</span> It is assumed to be natural work that does not deserve pay.</div><div class=\"pr s\">In reality, housework is <span class=\"lb\">invisible, unpaid, physically demanding and highly time-consuming</span>.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Domestic Workers</div><div class=\"pr s\">Many homes employ domestic workers to sweep, wash clothes, cook or look after children. Most domestic workers are women.</div><div class=\"pr s\">They do heavy physical labour. But they are often paid low wages, and their work is not given proper respect or dignity.</div></div>\n</div>",
  "htmlExercises": {
    "c7c4-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00C9A7; color: #B8EBDD; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00C9A7; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00C9A7; padding-right: 9px; color: #B8EBDD; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00C9A7; font-weight: 700; color: #B8EBDD; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 201, 167, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00C9A7; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00C9A7 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 201, 167, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00C9A7 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #B8EBDD; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #B8EBDD !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00C9A7 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 201, 167, 0.15); border: 1px solid #00C9A7; color: #B8EBDD; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 201, 167, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 201, 167, 0.2); color: #B8EBDD; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #B8EBDD; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #B8EBDD; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00C9A7; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Are the statements given alongside true or false? Support your answer with an example.</div><div class=\"sub-item first\"><div class=\"sub-q\">(a) All societies do not think similarly about the roles that boys and girls play.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>In Samoa in the 1920s, children did not go to school and did outdoor fishing work.</span></div><div class=\"li\"><span>2.</span><span>In Indian urban societies, children are expected to focus heavily on formal schooling.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">True</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(b) Our society does not make distinctions between boys and girls when they are growing up.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Distinctions start early.</span></div><div class=\"li\"><span>2.</span><span>Boys are given toy cars to play with, while girls are given dolls. This teaches them separate future roles.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(c) Women who stay at home do not work.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Household work like cooking, cleaning and washing needs a lot of effort. It runs from morning till night, even though it is unpaid.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(d) The work that women do is less valued than that of men.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Society gives high value and respect to office work that earns money. Unpaid household chores are often devalued.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">True</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Explain in your own words the terms: 'invisible', 'physically demanding', and 'time consuming' with examples.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Invisible:</span> Work that goes unnoticed because it is done quietly inside the house. Example: dusting, organising shelves and maintaining the house daily</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Physically demanding:</span> Work that needs hard physical labour, lifting and stamina. Example: carrying heavy water pots, sweeping large areas or hand-washing heavy clothes</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Time consuming:</span> Work that takes up a large portion of the day. Example: preparing meals, cooking and washing utensils many times a day</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Invisible work goes unnoticed, physically demanding work needs hard labour, and time consuming work takes up a large part of the day.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">List the toys typically played by boys and girls. Why is there a difference? Does it relate to adult roles?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l eq\" style=\"font-size:13.5px\"><tr><th>Boys' toys</th><th>Girls' toys</th></tr><tr><td>Cars</td><td>Dolls</td></tr><tr><td>Guns</td><td>Kitchen sets</td></tr><tr><td>Bat-balls</td><td>Teddy bears</td></tr><tr><td>Action figures</td><td>Makeup toys</td></tr></table></div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Reason for difference:</span> Society uses toys to tell children how boys and girls should behave differently.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Relation to adult roles:</span> Yes. It prepares boys to go out and earn money, and girls to become homemakers and mothers.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Society uses toys to teach boys and girls different behaviour. Yes, it prepares them for different adult roles.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Domestic Help Story</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Shanti</span> works as a domestic helper in a nearby apartment complex. She lives in a small slum dwelling.</span></div><div class=\"li\"><span>2.</span><span>Her day starts at 5:00 AM.</span></div><div class=\"li\"><span>3.</span><span>She works for 6 hours across different houses. She sweeps floors, washes clothes and cleans dishes.</span></div><div class=\"li\"><span>4.</span><span>For this heavy labour, she is paid only ₹3,000 a month.</span></div><div class=\"li\"><span>5.</span><span>Her employer often speaks to her rudely.</span></div><div class=\"li\"><span>6.</span><span>This shows how domestic work is devalued in our society.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Shanti does heavy labour for low pay and little respect. Domestic work is devalued in our society.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter examines gender roles, social conditioning through toys, Samoan child growth, and the valuation of housework.",
  "definitions": [
    {
      "term": "Devaluation",
      "description": "When society gives less value, respect, or status to someone's work or contribution."
    },
    {
      "term": "Double Burden",
      "description": "The dual workload of women who work both outside the home (for wages) and inside the home (unpaid housework)."
    },
    {
      "term": "Care-giving",
      "description": "Tasks like looking after children, elderly, or sick family members."
    }
  ],
  "keyPoints": [
    "Gender roles are not natural; they are shaped and taught by the society we grow up in.",
    "In Samoa in the 1920s, children enjoyed outdoor activities and didn't go to school.",
    "Household work involves a high degree of physical labour but is unpaid and devalued.",
    "Government is setting up crèches to enable women to work outside without neglecting childcare."
  ],
  "formulas": [],
  "crux": [
    "Boys and girls are raised with different toys to prepare them for different adult roles.",
    "Women's housework is invisible, unpaid, physically demanding, and time-consuming.",
    "Domestic workers undergo hard labour for low wages and low social dignity.",
    "Government intervention is needed to establish gender equality in domestic and public spheres."
  ],
  "exercises": [
    {
      "id": "c7c4-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc4-mcq-1",
      "question": "<div style='text-align: justify;'>In Samoan islands in the 1920s, children did NOT go to:</div>",
      "options": [
        "A):   Schools",
        "B):   Forests",
        "C):   Beaches",
        "D):   Markets"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Samoan children learnt life and outdoor skills at home, not in schools.</div>"
    },
    {
      "id": "cc4-mcq-2",
      "question": "<div style='text-align: justify;'>What was the most important activity for Samoan boys as they grew older?</div>",
      "options": [
        "A):   Studying science",
        "B):   Playing computer games",
        "C):   Fishing and coconut planting",
        "D):   Running shops"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Fishing was a vital skill in the island nation, which boys learned as they grew up.</div>"
    },
    {
      "id": "cc4-mcq-3",
      "question": "<div style='text-align: justify;'>Our society gives different toys to boys and girls to teach them:</div>",
      "options": [
        "A):   How to paint",
        "B):   Their future adult roles",
        "C):   How to compute",
        "D):   Only music"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Toys serve as a medium to condition children for separate gender roles in adult life.</div>"
    },
    {
      "id": "cc4-mcq-4",
      "question": "<div style='text-align: justify;'>Girls are traditionally given dolls to play with, while boys are given:</div>",
      "options": [
        "A):   Sewing kits",
        "B):   Kitchen toys",
        "C):   Bangles",
        "D):   Toy cars"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Dolls promote caregiving roles, while cars represent mechanical and outdoor tasks.</div>"
    },
    {
      "id": "cc4-mcq-5",
      "question": "<div style='text-align: justify;'>Household work done by women is mostly:</div>",
      "options": [
        "A):   Highly paid",
        "B):   Managed by machines",
        "C):   Invisible and unpaid",
        "D):   Very easy"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Housework goes unnoticed and receives no financial compensation in the family.</div>"
    },
    {
      "id": "cc4-mcq-6",
      "question": "<div style='text-align: justify;'>Carrying heavy loads of water or firewood in villages is an example of housework being:</div>",
      "options": [
        "A):   Extremely fast",
        "B):   Physically demanding",
        "C):   Unnecessary",
        "D):   Light work"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Housework involves heavy physical labour like carrying weight and standing for long hours.</div>"
    },
    {
      "id": "cc4-mcq-7",
      "question": "<div style='text-align: justify;'>Housework that takes up a major portion of a woman's day is called:</div>",
      "options": [
        "A):   Time-consuming",
        "B):   Cheap",
        "C):   Boring",
        "D):   Fast-paced"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Cooking, cleaning, and washing take up hours of daily labour, making it time-consuming.</div>"
    },
    {
      "id": "cc4-mcq-8",
      "question": "<div style='text-align: justify;'>In India, the majority of domestic workers employed in homes are:</div>",
      "options": [
        "A):   Men",
        "B):   Women",
        "C):   Foreigners",
        "D):   Engineers"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Most sweeping, washing, and cooking help in homes is done by female domestic workers.</div>"
    },
    {
      "id": "cc4-mcq-9",
      "question": "<div style='text-align: justify;'>What refers to giving due respect and equal value to someone's work?</div>",
      "options": [
        "A):   Devaluation",
        "B):   Ignoring",
        "C):   Taxing",
        "D):   Valuing"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Valuing work means acknowledging its worth and rewarding it with respect.</div>"
    },
    {
      "id": "cc4-mcq-10",
      "question": "<div style='text-align: justify;'>The government has set up Anganwadis or crèches to help:</div>",
      "options": [
        "A):   Old people sleep",
        "B):   Children buy candy",
        "C):   Working mothers look after children",
        "D):   Police officers train"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Crèches help mothers take up employment outside the home by providing child care.</div>"
    },
    {
      "id": "cc4-mcq-11",
      "question": "<div style='text-align: justify;'>Different roles for boys and girls are mostly:</div>",
      "options": [
        "A):   Taught by the society we grow up in",
        "B):   Fixed by nature at birth",
        "C):   The same in every country",
        "D):   Decided by toy makers"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Society teaches boys and girls different roles; they are not natural.</div>"
    },
    {
      "id": "cc4-mcq-12",
      "question": "<div style='text-align: justify;'>At about what age did Samoan boys join older boys to learn outdoor jobs?</div>",
      "options": [
        "A):   Three years",
        "B):   Five years",
        "C):   Nine years",
        "D):   Fifteen years"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Around nine years of age, Samoan boys joined older boys for outdoor work.</div>"
    },
    {
      "id": "cc4-mcq-13",
      "question": "<div style='text-align: justify;'>Samoan children in the 1920s also looked after their:</div>",
      "options": [
        "A):   Shops",
        "B):   Younger brothers and sisters",
        "C):   Banks",
        "D):   Factories"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Samoan children looked after their younger siblings at home.</div>"
    },
    {
      "id": "cc4-mcq-14",
      "question": "<div style='text-align: justify;'>Toy cars and guns given to boys stand for:</div>",
      "options": [
        "A):   Caregiving",
        "B):   Cooking",
        "C):   Cleaning",
        "D):   Adventure and toughness"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Cars and guns are meant to show adventure and toughness for boys.</div>"
    },
    {
      "id": "cc4-mcq-15",
      "question": "<div style='text-align: justify;'>Giving less value to someone's work is called:</div>",
      "options": [
        "A):   Devaluation",
        "B):   Promotion",
        "C):   Taxation",
        "D):   Election"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Devaluation means giving less value or respect to someone's work.</div>"
    },
    {
      "id": "cc4-mcq-16",
      "question": "<div style='text-align: justify;'>Housework done by women is wrongly assumed to be:</div>",
      "options": [
        "A):   Office work",
        "B):   Natural work that does not deserve pay",
        "C):   Work done by machines",
        "D):   Highly paid work"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Housework is wrongly assumed to be natural work that does not deserve pay.</div>"
    },
    {
      "id": "cc4-mcq-17",
      "question": "<div style='text-align: justify;'>Looking after children, the elderly or sick family members is called:</div>",
      "options": [
        "A):   Trading",
        "B):   Farming",
        "C):   Care-giving",
        "D):   Voting"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Care-giving means looking after children, the old or the sick.</div>"
    },
    {
      "id": "cc4-mcq-18",
      "question": "<div style='text-align: justify;'>Domestic workers are often:</div>",
      "options": [
        "A):   Paid very high wages",
        "B):   Given great respect",
        "C):   Asked to work only one hour",
        "D):   Paid low wages for heavy work"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Domestic workers do heavy work but get low wages and little respect.</div>"
    },
    {
      "id": "cc4-mcq-19",
      "question": "<div style='text-align: justify;'>Why is housework called 'invisible' work?</div>",
      "options": [
        "A):   It is done quietly at home and goes unnoticed",
        "B):   It is done only at night",
        "C):   It is done by machines",
        "D):   It is done in offices"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Housework is done inside the home, so people do not notice it.</div>"
    },
    {
      "id": "cc4-mcq-20",
      "question": "<div style='text-align: justify;'>Women who stay at home and do housework:</div>",
      "options": [
        "A):   Do no work at all",
        "B):   Only rest all day",
        "C):   Get a monthly salary",
        "D):   Work hard all day without pay"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Housework needs a lot of effort from morning till night, though unpaid.</div>"
    }
  ],
  "summary": [
    "The chapter 'Growing up as Boys and Girls' explores how gender socialisation shapes child growth in different parts of the world, describes the invisible physical labour involved in housework, and discusses the need for laws (like crèche mandates) to support working women."
  ]
};
