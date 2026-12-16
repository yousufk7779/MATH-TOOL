import { ChapterContent } from "../types";

const themeColor = "#42A5F5"; // Matches getChapterGradient for c7-civ-3 (Blue)

export const c7Civ3: ChapterContent = {
  "id": "c7-civ-3",
  "number": 3,
  "title": "How the State Government Works",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #F39C12; color: #FEE3BF; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #F39C12; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #F39C12; padding-right: 9px; color: #FEE3BF; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #F39C12; font-weight: 700; color: #FEE3BF; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(243, 156, 18, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #F39C12; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #F39C12 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(243, 156, 18, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #F39C12 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FEE3BF; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FEE3BF !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #F39C12 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(243, 156, 18, 0.15); border: 1px solid #F39C12; color: #FEE3BF; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(243, 156, 18, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(243, 156, 18, 0.2); color: #FEE3BF; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FEE3BF; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FEE3BF; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #F39C12; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. State Government</div><div class=\"pr s\">The state government is responsible for running the administration of a state.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Who is an MLA?</div><div class=\"pr s\">An <span class=\"lb\">MLA (Member of the Legislative Assembly)</span> is a representative elected by the voters of a particular area called a <span class=\"lb\">constituency</span>.</div><div class=\"pr s\">MLAs do not represent the whole state individually. They represent their own constituency and gather in the Legislative Assembly to make laws.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Ruling Party and Opposition</div><div class=\"li\"><span>1.</span><span>After elections, the political party whose MLAs win <span class=\"lb\">more than half</span> of the constituencies forms the <span class=\"lb\">ruling party</span>.</span></div><div class=\"li\"><span>2.</span><span>All other parties are called the <span class=\"lb\">opposition</span>.</span></div><div class=\"li\"><span>3.</span><span>The MLAs of the ruling party elect their leader, who becomes the <span class=\"lb\">Chief Minister</span>.</span></div><div class=\"li\"><span>4.</span><span>The Chief Minister selects other MLAs as ministers to run different government departments.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. The Legislative Assembly</div><div class=\"pr s\">It is a place where all MLAs, from both ruling and opposition parties, meet to discuss and debate important issues.</div><div class=\"li\"><span>•</span><span>They can ask questions to ministers.</span></div><div class=\"li\"><span>•</span><span>They can propose new ideas.</span></div><div class=\"li\"><span>•</span><span>They can debate where money should be spent.</span></div><div class=\"pr s\">Any decision taken by the cabinet must be approved by the Legislative Assembly.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Working of the Government</div><div class=\"pr s\">The government does not work only inside the Assembly. Decisions are also discussed in newspapers, TV channels and press conferences.</div><div class=\"pr\">The actual work of implementing laws and decisions is done by <span class=\"lb\">government departments</span> like the Public Works Department <span class=\"nb\">(PWD),</span> the Health Department and the Education Department.</div></div>\n</div>",
  "htmlExercises": {
    "c7c3-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #F39C12; color: #FEE3BF; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #F39C12; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #F39C12; padding-right: 9px; color: #FEE3BF; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #F39C12; font-weight: 700; color: #FEE3BF; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(243, 156, 18, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #F39C12; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #F39C12 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(243, 156, 18, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #F39C12 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FEE3BF; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FEE3BF !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #F39C12 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(243, 156, 18, 0.15); border: 1px solid #F39C12; color: #FEE3BF; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(243, 156, 18, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(243, 156, 18, 0.2); color: #FEE3BF; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FEE3BF; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FEE3BF; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #F39C12; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Use the terms 'constituency' and 'represent' to explain who an MLA is and how is the person elected?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Who is an MLA?</div><div class=\"pr s\">An <span class=\"lb\">MLA</span> is elected by the people of a specific area called a <span class=\"lb\">constituency</span> to <span class=\"lb\">represent</span> them.</div><div class=\"sec\">Election of an MLA</div><div class=\"li\"><span>1.</span><span>The state is divided into small electoral areas <span class=\"nb\">(constituencies).</span></span></div><div class=\"li\"><span>2.</span><span>During elections, candidates from different parties contest.</span></div><div class=\"li\"><span>3.</span><span>The candidate who wins the maximum votes from a constituency becomes its MLA.</span></div><div class=\"li\"><span>4.</span><span>The MLA represents that area's people in the government.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">An MLA is elected by the people of a constituency to represent them. The candidate with the maximum votes becomes the MLA.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">How do some MLAs become Ministers? Explain.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The political party that wins more than half the seats becomes the ruling party.</span></div><div class=\"li\"><span>2.</span><span>The ruling party MLAs elect their leader, who becomes the <span class=\"lb\">Chief Minister</span>.</span></div><div class=\"li\"><span>3.</span><span>The Chief Minister selects other MLAs from the party to head different departments as <span class=\"lb\">ministers</span>.</span></div><div class=\"li\"><span>4.</span><span>Finally, the <span class=\"lb\">Governor</span> of the state formally appoints the Chief Minister and other ministers.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The Chief Minister selects MLAs of the ruling party as ministers, and the Governor appoints them.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Why should decisions taken by the Chief Minister and other ministers be debated in the Legislative Assembly?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Different opinions and local constituency problems are considered.</span></div><div class=\"li\"><span>2.</span><span>It helps to check if the decisions are correct and if government funds are spent properly.</span></div><div class=\"li\"><span>3.</span><span>Any new law or major executive decision needs the majority approval of the MLAs in the assembly.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">To consider different opinions, check decisions and spending, and get the majority approval of the MLAs</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">What was the problem in Patalpuram? What discussion/action was taken by the following?</div><div class=\"opt\">Public meeting</div><div class=\"opt\">Legislative Assembly</div><div class=\"opt\">Press conference</div><div class=\"opt\">Chief Minister</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Main problem</div><div class=\"pr s\">Patalpuram faced:</div><div class=\"li\"><span>1.</span><span>A severe shortage of clean drinking water</span></div><div class=\"li\"><span>2.</span><span>Dirty sanitation conditions</span></div><div class=\"li\"><span>3.</span><span>Poor medical aid</span></div><div class=\"li\"><span>4.</span><span>A spreading diarrhoea outbreak</span></div><div class=\"sec\">Discussion or action taken</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Group</th><th>Discussion or action</th></tr><tr><td>Public meeting</td><td>Gathered to protest, block roads, and demand immediate clean water and sanitation from officials</td></tr><tr><td>Legislative Assembly</td><td>MLAs debated the crisis, questioned the health minister and demanded clean water tankers</td></tr><tr><td>Press conference</td><td>The Health Minister invited journalists to outline the government's plans and measures</td></tr><tr><td>Chief Minister</td><td>Visited Patalpuram, met patients in hospitals, consoled affected families and released emergency funds</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The problem was a shortage of clean water, dirty sanitation, poor medical aid and a diarrhoea outbreak.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 5:</div><div class=\"q-text\">What is the difference between the work that MLAs do in the Assembly and the work done by government departments?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l eq\" style=\"font-size:13.5px\"><tr><th>MLAs in the Assembly</th><th>Government departments</th></tr><tr><td>Debate problems and ask questions to ministers</td><td>Implement <span class=\"nb\">(carry out)</span> the laws made by the Assembly</td></tr><tr><td>Approve or make laws for the state</td><td>Manage daily public services (like setting up schools, hospitals and water pipelines)</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">MLAs debate and make laws. Government departments implement these laws and manage public services.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter covers the functioning of the state government, role of MLAs, formation of ruling/opposition parties, and departmental execution.",
  "definitions": [
    {
      "term": "Constituency",
      "description": "A specific geographical area from which all voters elect one representative to the legislature."
    },
    {
      "term": "Majority",
      "description": "A situation where a political party wins more than half the total number of constituencies in a state."
    },
    {
      "term": "Opposition",
      "description": "Elected representatives (MLAs) who do not belong to the ruling party and question its policies."
    },
    {
      "term": "Press Conference",
      "description": "A meeting called by ministers or officials to brief media reporters and answer their questions."
    }
  ],
  "keyPoints": [
    "Every state in India has a Legislative Assembly where elected MLAs gather.",
    "The Governor is the ceremonial head of the state, while the Chief Minister heads the executive.",
    "MLAs raise local issues in the assembly and vote on new laws.",
    "Decisions made by the Chief Minister must be approved by the MLAs to be finalised."
  ],
  "formulas": [],
  "crux": [
    "State is divided into constituencies; voters elect one MLA from each area.",
    "The majority party forms the government led by the Chief Minister.",
    "The Legislative Assembly is the forum for debate, questioning, and law-making.",
    "Departments (like Health, PWD) execute plans approved by the Assembly."
  ],
  "exercises": [
    {
      "id": "c7c3-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc3-mcq-1",
      "question": "<div style='text-align: justify;'>What does the abbreviation 'MLA' stand for?</div>",
      "options": [
        "A):   Member of Local Association",
        "B):   Member of Legislative Assembly",
        "C):   Main Law Agency",
        "D):   Minister of Legal Affairs"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>MLA stands for Member of Legislative Assembly, elected directly by the public.</div>"
    },
    {
      "id": "cc3-mcq-2",
      "question": "<div style='text-align: justify;'>Every state in India has a legislative body called the:</div>",
      "options": [
        "A):   Parliament",
        "B):   Central Cabinet",
        "C):   Legislative Assembly",
        "D):   Supreme Court"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The state legislature where MLAs sit and debate is the Legislative Assembly.</div>"
    },
    {
      "id": "cc3-mcq-3",
      "question": "<div style='text-align: justify;'>The entire state is divided into different voting areas called:</div>",
      "options": [
        "A):   Constituencies",
        "B):   Blocks",
        "C):   Districts",
        "D):   Municipalities"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>A constituency is a marked area from which voters choose their single MLA.</div>"
    },
    {
      "id": "cc3-mcq-4",
      "question": "<div style='text-align: justify;'>Who is the head of the executive organ of the state government?</div>",
      "options": [
        "A):   President",
        "B):   Prime Minister",
        "C):   Chief Justice",
        "D):   Chief Minister"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The Chief Minister is the elected head of the ruling cabinet and state executive.</div>"
    },
    {
      "id": "cc3-mcq-5",
      "question": "<div style='text-align: justify;'>Who formally appoints the Chief Minister and other cabinet ministers?</div>",
      "options": [
        "A):   Prime Minister of India",
        "B):   Governor of the State",
        "C):   President of India",
        "D):   Mayor"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Governor is the head of the state who appoints the CM and council of ministers.</div>"
    },
    {
      "id": "cc3-mcq-6",
      "question": "<div style='text-align: justify;'>MLAs in the Legislative Assembly are broadly divided into:</div>",
      "options": [
        "A):   Ruling party and Opposition",
        "B):   Primary and Secondary groups",
        "C):   Voters and Ministers",
        "D):   Police and Officers"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The winning majority forms the ruling party, while others form the opposition.</div>"
    },
    {
      "id": "cc3-mcq-7",
      "question": "<div style='text-align: justify;'>A gathering of journalists invited to ask questions and report on government plans is a:</div>",
      "options": [
        "A):   Public meeting",
        "B):   Court trial",
        "C):   Press conference",
        "D):   Voting booth"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>A press conference allows ministers to present plans directly to the media.</div>"
    },
    {
      "id": "cc3-mcq-8",
      "question": "<div style='text-align: justify;'>Where do all MLAs meet to debate problems and pass new bills?</div>",
      "options": [
        "A):   District court",
        "B):   Legislative Assembly",
        "C):   Parliament House",
        "D):   Gram Sabha"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Debates and voting on state bills occur inside the Legislative Assembly.</div>"
    },
    {
      "id": "cc3-mcq-9",
      "question": "<div style='text-align: justify;'>Which of the following is an example of a state government department?</div>",
      "options": [
        "A):   Public Works Department (PWD)",
        "B):   Health Department",
        "C):   Education Department",
        "D):   All of these"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>All these departments are executing agencies of the state government.</div>"
    },
    {
      "id": "cc3-mcq-10",
      "question": "<div style='text-align: justify;'>A political party that wins more than half the constituencies in a state is the:</div>",
      "options": [
        "A):   Ruling party",
        "B):   Coalition party",
        "C):   Opposition party",
        "D):   Minority party"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Winning more than 50% of constituencies makes a party the majority ruling party.</div>"
    },
    {
      "id": "cc3-mcq-11",
      "question": "<div style='text-align: justify;'>The MLAs of the ruling party elect their leader, who becomes the:</div>",
      "options": [
        "A):   Governor",
        "B):   President",
        "C):   Chief Minister",
        "D):   Speaker"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The leader elected by ruling party MLAs becomes the Chief Minister.</div>"
    },
    {
      "id": "cc3-mcq-12",
      "question": "<div style='text-align: justify;'>All parties other than the ruling party are together called the:</div>",
      "options": [
        "A):   Cabinet",
        "B):   Opposition",
        "C):   Majority",
        "D):   Judiciary"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Parties that are not in the ruling party form the opposition.</div>"
    },
    {
      "id": "cc3-mcq-13",
      "question": "<div style='text-align: justify;'>Who selects other MLAs to become ministers?</div>",
      "options": [
        "A):   Chief Minister",
        "B):   Patwari",
        "C):   Voters",
        "D):   Journalists"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Chief Minister selects MLAs to head different departments as ministers.</div>"
    },
    {
      "id": "cc3-mcq-14",
      "question": "<div style='text-align: justify;'>A decision taken by the cabinet must be approved by the:</div>",
      "options": [
        "A):   District court",
        "B):   Press",
        "C):   Gram Sabha",
        "D):   Legislative Assembly"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Cabinet decisions need the approval of the Legislative Assembly.</div>"
    },
    {
      "id": "cc3-mcq-15",
      "question": "<div style='text-align: justify;'>In the Legislative Assembly, MLAs can:</div>",
      "options": [
        "A):   Ask questions to ministers",
        "B):   Arrest people",
        "C):   Run hospitals themselves",
        "D):   Print newspapers"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>MLAs ask questions to ministers and debate issues in the Assembly.</div>"
    },
    {
      "id": "cc3-mcq-16",
      "question": "<div style='text-align: justify;'>Who actually carries out the laws and decisions of the government?</div>",
      "options": [
        "A):   TV channels",
        "B):   Opposition MLAs",
        "C):   Government departments like PWD",
        "D):   Voters"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Departments like PWD, Health and Education carry out government decisions.</div>"
    },
    {
      "id": "cc3-mcq-17",
      "question": "<div style='text-align: justify;'>An MLA represents the people of:</div>",
      "options": [
        "A):   The whole country",
        "B):   The whole state alone",
        "C):   Only the ruling party",
        "D):   His or her own constituency"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Each MLA represents the people of his or her own constituency.</div>"
    },
    {
      "id": "cc3-mcq-18",
      "question": "<div style='text-align: justify;'>What was the main problem in Patalpuram?</div>",
      "options": [
        "A):   Floods",
        "B):   Shortage of clean water and a diarrhoea outbreak",
        "C):   An earthquake",
        "D):   Traffic jams"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Patalpuram had no clean water, dirty sanitation and a diarrhoea outbreak.</div>"
    },
    {
      "id": "cc3-mcq-19",
      "question": "<div style='text-align: justify;'>Who visited Patalpuram and released emergency funds?</div>",
      "options": [
        "A):   The Governor",
        "B):   The Chief Justice",
        "C):   The Chief Minister",
        "D):   The Mayor"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The Chief Minister visited Patalpuram and released emergency funds.</div>"
    },
    {
      "id": "cc3-mcq-20",
      "question": "<div style='text-align: justify;'>Outside the Assembly, government decisions are also discussed in:</div>",
      "options": [
        "A):   Temples",
        "B):   Sports grounds",
        "C):   Cinemas",
        "D):   Newspapers and TV channels"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Decisions are also discussed in newspapers, TV and press conferences.</div>"
    }
  ],
  "summary": [
    "The chapter 'How the State Government Works' describes the election of MLAs, how a ruling majority party forms the government under a Chief Minister, the function of the Legislative Assembly as a house of debate, and the implementation of state welfare by government departments."
  ]
};
