import { ChapterContent } from "../types";

const themeColor = "#E6FF6E"; // Matches getChapterGradient for c7-civ-5

export const c7Civ5: ChapterContent = {
  "id": "c7-civ-5",
  "number": 5,
  "title": "Women Change the World",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #E6FF6E; color: #F8FFD9; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #E6FF6E; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #E6FF6E; padding-right: 9px; color: #F8FFD9; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #E6FF6E; font-weight: 700; color: #F8FFD9; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(230, 255, 110, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #E6FF6E; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #E6FF6E !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(230, 255, 110, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #E6FF6E !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #F8FFD9; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #F8FFD9 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #E6FF6E !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(230, 255, 110, 0.15); border: 1px solid #E6FF6E; color: #F8FFD9; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(230, 255, 110, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(230, 255, 110, 0.2); color: #F8FFD9; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #F8FFD9; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #F8FFD9; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #E6FF6E; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Women and Change</div><div class=\"pr s\">Through education and collective struggles, women have broken stereotypes and fought for their rights.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Breaking Stereotypes</div><div class=\"pr s\"><span class=\"lb\">Stereotypes</span> are fixed ideas that certain jobs are only for men or women. For example, people believed women cannot be engine drivers.</div><div class=\"pr s\">27-year-old <span class=\"lb\">Laxmi Lakra</span>, from a poor tribal family in Jharkhand, broke this stereotype. She became the first female engine driver for Northern Railways.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Pioneers of Education</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Pandita Ramabai:</span> A champion of women's education. She could read and write Sanskrit, a language forbidden to women then. She set up a Mission in Pune where widows and poor women were taught to read, write and gain vocational skills.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Rashsundari Devi:</span> A housewife from Bengal who secretly learned to read and write in the flickering light of candles. She wrote her autobiography <span class=\"lb\">'Amar Jiban'</span>, the first full-length autobiography written by an Indian woman.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Rokeya Sakhawat Hossain:</span> She learned English and Bengali with support from her brother and husband. She wrote a famous feminist story <span class=\"lb\">'Sultana's Dream'</span> in 1905. It describes a utopian land called 'Ladyland', where women ran the country and flew air cars.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Schooling and Education Today</div><div class=\"pr s\">More children attend school today, but massive inequalities remain. Girls from Dalit, Adivasi and Muslim communities drop out of school in large numbers due to:</div><div class=\"li\"><span>•</span><span>Lack of proper schools</span></div><div class=\"li\"><span>•</span><span>Long distances</span></div><div class=\"li\"><span>•</span><span>Cost of books and uniforms</span></div><div class=\"li\"><span>•</span><span>Discrimination</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. The Women's Movement</div><div class=\"pr s\">Women and men have struggled collectively to fight discrimination. Their methods include:</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Campaigning:</span> Fighting violence and securing legal acts (like the Domestic Violence Act of 2006).</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Raising awareness:</span> Performing street plays, songs and meetings.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Protesting:</span> Holding public rallies and demonstrations against violations.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Showing solidarity:</span> Celebrating Women's Day on 8 March and supporting each other.</span></div></div>\n</div>",
  "htmlExercises": {
    "c7c5-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #E6FF6E; color: #F8FFD9; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #E6FF6E; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #E6FF6E; padding-right: 9px; color: #F8FFD9; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #E6FF6E; font-weight: 700; color: #F8FFD9; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(230, 255, 110, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #E6FF6E; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #E6FF6E !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(230, 255, 110, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #E6FF6E !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #F8FFD9; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #F8FFD9 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #E6FF6E !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(230, 255, 110, 0.15); border: 1px solid #E6FF6E; color: #F8FFD9; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(230, 255, 110, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(230, 255, 110, 0.2); color: #F8FFD9; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #F8FFD9; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #F8FFD9; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #E6FF6E; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">How do you think stereotypes, about what women can or cannot do, affect women's right to equality?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Stereotypes harm equality because:</div><div class=\"li\"><span>1.</span><span>People wrongly believe that women cannot do technical tasks like driving trains, piloting planes or doing scientific research.</span></div><div class=\"li\"><span>2.</span><span>Families often push girls into early marriage instead of supporting their higher education.</span></div><div class=\"li\"><span>3.</span><span>Women are paid less or ignored for leadership roles because of gender bias.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Stereotypes keep women away from technical work, higher education, equal pay and leadership roles.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">List one reason why learning the alphabet was so important to women like Rashsundari Devi, Ramabai and Rokeya.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>It gave them the power to read and write independently at a time when education was forbidden for women.</span></div><div class=\"li\"><span>2.</span><span>It enabled them to write books, document their struggles and open schools to educate other girls.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It gave them the power to read and write independently when education was forbidden for women.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">\"Poor girls drop out of school because they are not interested in getting an education.\" Explain why this statement is not true.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">This statement is <span class=\"lb\">not true</span>. The actual reasons are:</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">No local schools:</span> Many poor and rural areas do not have proper schools or teachers.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Lack of transport:</span> Distance makes it unsafe for girls to travel without school buses or vans.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">High cost:</span> Poor parents cannot afford books, uniforms and fees. So, they prefer educating boys over girls.</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Discrimination:</span> Dalit, Adivasi and Muslim children often face bias from teachers or classmates.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Girls drop out because of lack of schools and transport, high cost and discrimination, not lack of interest.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Describe two methods of struggle used by the women's movement. Which method would you organise against stereotypes and why?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Two methods of struggle</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Campaigning:</span> Working in an organised manner to pass protective laws (like the Domestic Violence Act).</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Raising awareness:</span> Educating the public through songs, street plays and pamphlets.</span></div><div class=\"sec\">My chosen method</div><div class=\"pr s\">I would choose <span class=\"lb\">raising awareness</span> through street plays and school campaigns.</div><div class=\"sec\">Reason</div><div class=\"pr s\">Street plays are peaceful and highly engaging for kids and families. They help correct people's mindsets from the grassroots level.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Campaigning and raising awareness. I would choose raising awareness, because street plays are peaceful and change people's mindsets.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter covers women's rights, historical educational struggles, modern educational drop-out statistics, and women's movement strategies.",
  "definitions": [
    {
      "term": "Stereotype",
      "description": "A fixed, oversimplified image or belief about a particular type of person or group."
    },
    {
      "term": "Autobiography",
      "description": "A written account of a person's life written by that person themselves."
    },
    {
      "term": "Women's Movement",
      "description": "The collective efforts and struggles of women globally to gain equal rights, education, and security."
    }
  ],
  "keyPoints": [
    "Laxmi Lakra became the first female engine driver for Northern Railways.",
    "Rashsundari Devi secretly learned to read and wrote her autobiography 'Amar Jiban'.",
    "Rokeya Sakhawat Hossain wrote 'Sultana's Dream', a story of female empowerment and technological freedom.",
    "Dalit, Adivasi, and Muslim girls have the highest school dropout rates in India."
  ],
  "formulas": [],
  "crux": [
    "Stereotypes restrict women from entering technical, leadership, or academic fields.",
    "Pioneering women overcame major social bans to gain literacy and speak for others.",
    "Dropouts are caused by systemic poverty, lack of school infrastructure, and gender bias.",
    "The Women's movement campaigns, raises awareness, protests, and builds global solidarity."
  ],
  "exercises": [
    {
      "id": "c7c5-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc5-mcq-1",
      "question": "<div style='text-align: justify;'>What is a stereotype?</div>",
      "options": [
        "A):   A fixed, narrow belief about a group of people",
        "B):   A type of digital camera",
        "C):   A style of classical music",
        "D):   A sport played by children"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>A stereotype is a rigid, oversimplified categorisation of people based on gender, race, etc.</div>"
    },
    {
      "id": "cc5-mcq-2",
      "question": "<div style='text-align: justify;'>Who became the first woman engine driver for Northern Railways?</div>",
      "options": [
        "A):   Rosa Parks",
        "B):   Pandita Ramabai",
        "C):   Laxmi Lakra",
        "D):   Rashsundari Devi"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Laxmi Lakra became the first woman engine driver of Northern Railways.</div>"
    },
    {
      "id": "cc5-mcq-3",
      "question": "<div style='text-align: justify;'>Ramabai was given the title 'Pandita' because she could read and write:</div>",
      "options": [
        "A):   English",
        "B):   Sanskrit",
        "C):   Hindi",
        "D):   Urdu"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>She was awarded the title Pandita for her rare mastery over Sanskrit literature.</div>"
    },
    {
      "id": "cc5-mcq-4",
      "question": "<div style='text-align: justify;'>Who wrote the famous Bengali autobiography 'Amar Jiban'?</div>",
      "options": [
        "A):   Rokeya Sakhawat Hossain",
        "B):   Pandita Ramabai",
        "C):   Laxmi Lakra",
        "D):   Rashsundari Devi"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Rashsundari Devi taught herself to read and wrote ‘Amar Jiban’, her life story.</div>"
    },
    {
      "id": "cc5-mcq-5",
      "question": "<div style='text-align: justify;'>Rokeya Sakhawat Hossain wrote a remarkable feminist story in English called:</div>",
      "options": [
        "A):   Amar Jiban",
        "B):   My Childhood Stories",
        "C):   Sultana's Dream",
        "D):   Wings of Fire"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>She wrote 'Sultana's Dream' in 1905, visualising a world run by women.</div>"
    },
    {
      "id": "cc5-mcq-6",
      "question": "<div style='text-align: justify;'>In the story 'Sultana's Dream', women had the freedom to invent and fly:</div>",
      "options": [
        "A):   Air cars",
        "B):   Toy planes",
        "C):   Gliders",
        "D):   Helium balloons"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The story features technological innovations managed by women, including flying air cars.</div>"
    },
    {
      "id": "cc5-mcq-7",
      "question": "<div style='text-align: justify;'>The primary reason why poor rural girls drop out of school is:</div>",
      "options": [
        "A):   They are not interested in books",
        "B):   They want to watch television",
        "C):   Lack of playgrounds",
        "D):   Lack of nearby schools and safe transport"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Poverty, distance, and lack of secure transportation force poor girls out of school.</div>"
    },
    {
      "id": "cc5-mcq-8",
      "question": "<div style='text-align: justify;'>The collective effort of women to demand justice, equality, and safety is the:</div>",
      "options": [
        "A):   Trade union",
        "B):   Women's Movement",
        "C):   Political coalition",
        "D):   Art guild"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Women's Movement represents global collective struggles for female rights.</div>"
    },
    {
      "id": "cc5-mcq-9",
      "question": "<div style='text-align: justify;'>Which method is used by the women's movement to draw public attention to injustices?</div>",
      "options": [
        "A):   Protests and rallies",
        "B):   Staying at home",
        "C):   Online shopping",
        "D):   Cooking together"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Public rallies, protests, and street demonstrations help highlight social violations.</div>"
    },
    {
      "id": "cc5-mcq-10",
      "question": "<div style='text-align: justify;'>On which date is International Women's Day celebrated worldwide?</div>",
      "options": [
        "A):   5th September",
        "B):   14th November",
        "C):   8th March",
        "D):   26th January"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>International Women’s Day is celebrated every year on 8th March.</div>"
    },
    {
      "id": "cc5-mcq-11",
      "question": "<div style='text-align: justify;'>Laxmi Lakra comes from a poor tribal family in:</div>",
      "options": [
        "A):   Kerala",
        "B):   Jharkhand",
        "C):   Punjab",
        "D):   Goa"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Laxmi Lakra is from a poor tribal family in Jharkhand.</div>"
    },
    {
      "id": "cc5-mcq-12",
      "question": "<div style='text-align: justify;'>Pandita Ramabai set up a Mission for widows and poor women in:</div>",
      "options": [
        "A):   Delhi",
        "B):   Kolkata",
        "C):   Chennai",
        "D):   Pune"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Ramabai set up a Mission in Pune to educate widows and poor women.</div>"
    },
    {
      "id": "cc5-mcq-13",
      "question": "<div style='text-align: justify;'>How did Rashsundari Devi learn to read and write?</div>",
      "options": [
        "A):   Secretly, in the light of candles",
        "B):   At a city college",
        "C):   From a TV programme",
        "D):   At a school in England"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>She learned secretly, in the flickering light of candles.</div>"
    },
    {
      "id": "cc5-mcq-14",
      "question": "<div style='text-align: justify;'>Rashsundari Devi was a housewife from:</div>",
      "options": [
        "A):   Assam",
        "B):   Kerala",
        "C):   Bengal",
        "D):   Gujarat"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Rashsundari Devi was a housewife from Bengal.</div>"
    },
    {
      "id": "cc5-mcq-15",
      "question": "<div style='text-align: justify;'>In which year did Rokeya Sakhawat Hossain write 'Sultana's Dream'?</div>",
      "options": [
        "A):   1855",
        "B):   1905",
        "C):   1947",
        "D):   2006"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Rokeya wrote 'Sultana's Dream' in 1905.</div>"
    },
    {
      "id": "cc5-mcq-16",
      "question": "<div style='text-align: justify;'>In 'Sultana's Dream', the land run by women is called:</div>",
      "options": [
        "A):   Dreamland",
        "B):   Wonderland",
        "C):   Ladyland",
        "D):   Queenland"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The story describes Ladyland, where women ran the country.</div>"
    },
    {
      "id": "cc5-mcq-17",
      "question": "<div style='text-align: justify;'>Girls from which communities drop out of school in large numbers?</div>",
      "options": [
        "A):   Rich city families",
        "B):   Families living abroad",
        "C):   Families of big traders",
        "D):   Dalit, Adivasi and Muslim communities"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Many Dalit, Adivasi and Muslim girls leave school early.</div>"
    },
    {
      "id": "cc5-mcq-18",
      "question": "<div style='text-align: justify;'>The Domestic Violence Act was passed in the year:</div>",
      "options": [
        "A):   1905",
        "B):   2006",
        "C):   1947",
        "D):   1990"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The women's movement campaigned for the Domestic Violence Act of 2006.</div>"
    },
    {
      "id": "cc5-mcq-19",
      "question": "<div style='text-align: justify;'>Using street plays, songs and meetings to spread a message is called:</div>",
      "options": [
        "A):   Raising awareness",
        "B):   Showing anger",
        "C):   Keeping silent",
        "D):   Casting votes"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Street plays, songs and meetings are used to raise awareness.</div>"
    },
    {
      "id": "cc5-mcq-20",
      "question": "<div style='text-align: justify;'>Supporting other women and celebrating Women's Day together shows:</div>",
      "options": [
        "A):   Protest",
        "B):   Competition",
        "C):   Silence",
        "D):   Solidarity"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Standing together and supporting each other is called solidarity.</div>"
    }
  ],
  "summary": [
    "The chapter 'Women Change the World' highlights women's struggle for education and equality. It features stories of Laxmi Lakra, Pandita Ramabai, and Rashsundari Devi, explains dropout realities, and details the campaigning, protesting, and awareness methods used by the Women's Movement."
  ]
};
