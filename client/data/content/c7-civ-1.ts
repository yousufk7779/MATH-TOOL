import { ChapterContent } from "../types";

const themeColor = "#AB47BC"; // Matches getChapterGradient for c7-civ-1 (Purple)

export const c7Civ1: ChapterContent = {
  "id": "c7-civ-1",
  "number": 1,
  "title": "On Equality",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF3EA5; color: #FFD4E2; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF3EA5; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF3EA5; padding-right: 9px; color: #FFD4E2; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF3EA5; font-weight: 700; color: #FFD4E2; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(46, 10, 23, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF3EA5 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 62, 165, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFD4E2; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFD4E2 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF3EA5 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FFD4E2; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 62, 165, 0.2); color: #FFD4E2; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFD4E2; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFD4E2; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF3EA5; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Equality in Democracy</div><div class=\"pr s\"><span class=\"lb\">Equality</span> is a key feature of democracy and influences all aspects of its functioning.</div><div class=\"pr s\">In a democratic country like India, every adult has the right to vote, and everyone is equal before the law.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Universal Adult Franchise</div><div class=\"pr s\">In India, all adults aged <span class=\"lb\">18 and above</span> have the right to vote, whatever their wealth, religion, caste or gender.</div><div class=\"pr s\">This is based on the idea of equality: every citizen's vote has the same value.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Provisions in the Constitution</div><div class=\"pr s\">The Indian Constitution recognises every person as equal. Four main provisions guarantee this equality:</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Equality before law:</span> Every person, from the President to a domestic worker, must obey the same laws.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">No discrimination:</span> No citizen can be discriminated against on grounds of religion, race, caste, place of birth or gender.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Equal access:</span> All citizens have access to public places like playgrounds, hotels, shops and wells.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Abolition of untouchability:</span> The practice of untouchability has been legally banned.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Government Initiatives</div><div class=\"pr s\">The government implements equality through laws and programmes. An outstanding example is the <span class=\"lb\">Midday Meal Scheme</span>. It was first started in <span class=\"lb\">Tamil Nadu</span>.</div><div class=\"pr s\">It provides hot cooked lunches to children in government elementary schools.</div><div class=\"li\"><span>•</span><span>It has increased student attendance.</span></div><div class=\"li\"><span>•</span><span>It has reduced caste prejudices.</span></div><div class=\"li\"><span>•</span><span>It has improved children's nutrition.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Equality in Other Democracies</div><div class=\"pr s\">Equality is a struggle in other nations too. In the United States, African-Americans faced severe inequality.</div><div class=\"li\"><span>1.</span><span>In 1955, <span class=\"lb\">Rosa Parks</span> refused to give up her seat on a bus to a white man.</span></div><div class=\"li\"><span>2.</span><span>This sparked the <span class=\"lb\">Civil Rights Movement</span>.</span></div><div class=\"li\"><span>3.</span><span>It led to the <span class=\"lb\">Civil Rights Act of 1964</span>. This Act banned discrimination based on race, religion or national origin.</span></div></div>\n</div>",
  "htmlExercises": {
    "c7c1-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF3EA5; color: #FFD4E2; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF3EA5; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF3EA5; padding-right: 9px; color: #FFD4E2; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF3EA5; font-weight: 700; color: #FFD4E2; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(46, 10, 23, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF3EA5 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 62, 165, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFD4E2; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFD4E2 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF3EA5 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FFD4E2; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 62, 165, 0.2); color: #FFD4E2; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFD4E2; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFD4E2; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF3EA5; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">In a democracy why is universal adult franchise important?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>It gives every adult (18 years and above) the <span class=\"lb\">right to vote</span>.</span></div><div class=\"li\"><span>2.</span><span>It treats all citizens <span class=\"lb\">equally</span>, whatever their wealth, caste, gender or religion.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It gives every adult the right to vote and treats all citizens equally.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Re-read the box on Article 15 and state two ways in which this Article addresses inequality?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Prohibiting discrimination:</span> The state cannot discriminate against any citizen on bases like religion, caste, gender or birthplace.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Ensuring access:</span> It guarantees equal access to public places like shops, restaurants, roads, wells and playgrounds.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It prohibits discrimination and ensures equal access to public places.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">What do you understand by the term \"all persons are equal before the law\"? Why do you think it is important in a democracy?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Meaning</div><div class=\"li\"><span>1.</span><span>Every person, from a regular citizen to high-ranking officials like the President, must follow the same laws.</span></div><div class=\"li\"><span>2.</span><span>No one is above the law.</span></div><div class=\"sec\">Importance</div><div class=\"li\"><span>1.</span><span>It prevents the abuse of power.</span></div><div class=\"li\"><span>2.</span><span>It ensures justice.</span></div><div class=\"li\"><span>3.</span><span>It protects the dignity and rights of all individuals.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Everyone must follow the same laws. It prevents abuse of power, ensures justice and protects the rights of all.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">According to the Rights of Persons with Disabilities Act, 2016... Do you think the law is being implemented in the boy's case? What needs to be done? How does this affect his dignity and safety?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Implementation</div><div class=\"pr s\">No, the law is not being implemented here. The boy is being carried down the stairs. This is unsafe and shows that the building lacks proper facilities.</div><div class=\"sec\">Action needed</div><div class=\"pr s\">A <span class=\"lb\">ramp</span> and a <span class=\"lb\">lift</span> should be installed in the building, so that he can move independently and safely in his wheelchair.</div><div class=\"sec\">Effect on safety and dignity</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Safety:</span> Carrying him down the stairs has a high risk of slips or falls. This threatens his physical safety.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Dignity:</span> Being carried makes him feel helpless and dependent. This hurts his self-respect and dignity.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">No. A ramp and a lift are needed. Being carried is unsafe and hurts his dignity.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter discusses the key concepts of equality, its constitutional guarantees, the midday meal scheme, and civil rights movements.",
  "definitions": [
    {
      "term": "Universal Adult Franchise",
      "description": "The right of all adult citizens (18 and above) to vote, regardless of wealth, social standing, or religion."
    },
    {
      "term": "Dignity",
      "description": "Refers to thinking of oneself and others as worthy of respect."
    },
    {
      "term": "Constitution",
      "description": "A legal document containing the basic rules and laws for the citizens and government of a nation."
    },
    {
      "term": "Civil Rights Movement",
      "description": "A movement in the United States in the 1950s/60s led by African-Americans to secure equal rights."
    }
  ],
  "keyPoints": [
    "Equality is the cornerstone of democracy, giving every citizen an equal voice through voting.",
    "Article 15 of the Indian Constitution prohibits discrimination based on religion, race, caste, sex, or birthplace.",
    "The Midday Meal Scheme was first introduced in Tamil Nadu and later expanded nationwide.",
    "The Civil Rights Act of 1964 banned racial and religious discrimination in the United States."
  ],
  "formulas": [],
  "crux": [
    "India is a democracy where every adult has the right to vote (Universal Adult Franchise).",
    "The Constitution guarantees equality through Article 15 and by abolishing untouchability.",
    "Government programmes like the Midday Meal Scheme help address social and nutritional inequalities.",
    "Struggles for equality occur worldwide, as seen in the US Civil Rights Movement."
  ],
  "exercises": [
    {
      "id": "c7c1-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc1-mcq-1",
      "question": "<div style='text-align: justify;'>What does 'Universal Adult Franchise' mean?</div>",
      "options": [
        "A):   Right to play",
        "B):   Right to vote",
        "C):   Right to property",
        "D):   Right to travel"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Universal Adult Franchise guarantees the right to vote to all adult citizens.</div>"
    },
    {
      "id": "cc1-mcq-2",
      "question": "<div style='text-align: justify;'>At what age do citizens get the right to vote in India?</div>",
      "options": [
        "A):   15 years",
        "B):   18 years",
        "C):   21 years",
        "D):   25 years"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Every Indian citizen aged 18 or above has the right to vote in elections.</div>"
    },
    {
      "id": "cc1-mcq-3",
      "question": "<div style='text-align: justify;'>Which document contains the basic rules and regulations of our nation?</div>",
      "options": [
        "A):   Constitution",
        "B):   Textbook",
        "C):   Newspaper",
        "D):   Novel"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Constitution is the supreme law book that outlines the rules for governing the country.</div>"
    },
    {
      "id": "cc1-mcq-4",
      "question": "<div style='text-align: justify;'>Who was a key leader of the Civil Rights Movement in the USA?</div>",
      "options": [
        "A):   Mahatma Gandhi",
        "B):   Abraham Lincoln",
        "C):   Nelson Mandela",
        "D):   Martin Luther King Jr."
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Dr. Martin Luther King Jr. led the struggle for African-American equal rights in the United States.</div>"
    },
    {
      "id": "cc1-mcq-5",
      "question": "<div style='text-align: justify;'>Which article of the Indian Constitution prohibits discrimination against citizens?</div>",
      "options": [
        "A):   Article 21",
        "B):   Article 370",
        "C):   Article 15",
        "D):   Article 45"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Article 15 forbids discrimination based on religion, race, caste, sex, or place of birth.</div>"
    },
    {
      "id": "cc1-mcq-6",
      "question": "<div style='text-align: justify;'>Rosa Parks, who sparked the Civil Rights Movement, was an:</div>",
      "options": [
        "A):   African-American woman",
        "B):   Indian activist",
        "C):   British queen",
        "D):   American doctor"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Rosa Parks refused to give up her bus seat, which started a big protest.</div>"
    },
    {
      "id": "cc1-mcq-7",
      "question": "<div style='text-align: justify;'>What refers to thinking of oneself and others as worthy of respect?</div>",
      "options": [
        "A):   Wealth",
        "B):   Power",
        "C):   Fame",
        "D):   Dignity"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Dignity means recognising the self-worth and respect due to every human being.</div>"
    },
    {
      "id": "cc1-mcq-8",
      "question": "<div style='text-align: justify;'>In which year was the Civil Rights Act passed in the United States?</div>",
      "options": [
        "A):   1947",
        "B):   1964",
        "C):   1950",
        "D):   2000"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Civil Rights Act was enacted in 1964, outlawing racial discrimination in public places.</div>"
    },
    {
      "id": "cc1-mcq-9",
      "question": "<div style='text-align: justify;'>Which of the following is the core key feature of a democracy?</div>",
      "options": [
        "A):   Kingship",
        "B):   Dictatorship",
        "C):   Equality",
        "D):   Military rule"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Equality is the fundamental principle and core feature of any democratic system.</div>"
    },
    {
      "id": "cc1-mcq-10",
      "question": "<div style='text-align: justify;'>The Midday Meal Scheme was first introduced in which Indian state?</div>",
      "options": [
        "A):   Tamil Nadu",
        "B):   Punjab",
        "C):   Kerala",
        "D):   Bihar"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Tamil Nadu was the first state in India to implement the Midday Meal Scheme in government schools.</div>"
    },
    {
      "id": "cc1-mcq-11",
      "question": "<div style='text-align: justify;'>Under Universal Adult Franchise, every citizen's vote has:</div>",
      "options": [
        "A):   More value for the rich",
        "B):   More value for men",
        "C):   The same value",
        "D):   No value at all"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Equality means every adult citizen's vote has the same value.</div>"
    },
    {
      "id": "cc1-mcq-12",
      "question": "<div style='text-align: justify;'>What does 'equality before law' mean?</div>",
      "options": [
        "A):   Only the poor must obey laws",
        "B):   Everyone, from the President to a domestic worker, obeys the same laws",
        "C):   Only officials must obey laws",
        "D):   Laws apply only to men"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>No one is above the law; everyone must obey the same laws.</div>"
    },
    {
      "id": "cc1-mcq-13",
      "question": "<div style='text-align: justify;'>Which practice has been legally banned by the Indian Constitution?</div>",
      "options": [
        "A):   Voting",
        "B):   Farming",
        "C):   Schooling",
        "D):   Untouchability"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The Constitution has abolished the practice of untouchability.</div>"
    },
    {
      "id": "cc1-mcq-14",
      "question": "<div style='text-align: justify;'>Article 15 gives all citizens equal access to:</div>",
      "options": [
        "A):   Public places like shops, wells and playgrounds",
        "B):   Private homes of others",
        "C):   Foreign countries",
        "D):   Army camps"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Article 15 gives every citizen equal access to public places.</div>"
    },
    {
      "id": "cc1-mcq-15",
      "question": "<div style='text-align: justify;'>What does the Midday Meal Scheme provide?</div>",
      "options": [
        "A):   Free bicycles",
        "B):   Free uniforms",
        "C):   Hot cooked lunch to children in government schools",
        "D):   Free mobile phones"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The scheme gives hot cooked lunch to children in government elementary schools.</div>"
    },
    {
      "id": "cc1-mcq-16",
      "question": "<div style='text-align: justify;'>Which is one benefit of the Midday Meal Scheme?</div>",
      "options": [
        "A):   Fewer schools",
        "B):   Higher school fees",
        "C):   Longer holidays",
        "D):   More students coming to school"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The Midday Meal Scheme has increased student attendance in schools.</div>"
    },
    {
      "id": "cc1-mcq-17",
      "question": "<div style='text-align: justify;'>In which year did Rosa Parks refuse to give up her bus seat?</div>",
      "options": [
        "A):   1947",
        "B):   1955",
        "C):   1964",
        "D):   1975"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>In 1955, Rosa Parks refused to give up her bus seat to a white man.</div>"
    },
    {
      "id": "cc1-mcq-18",
      "question": "<div style='text-align: justify;'>The Civil Rights Movement took place in which country?</div>",
      "options": [
        "A):   India",
        "B):   England",
        "C):   United States",
        "D):   Japan"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>African-Americans led the Civil Rights Movement in the United States.</div>"
    },
    {
      "id": "cc1-mcq-19",
      "question": "<div style='text-align: justify;'>The Civil Rights Act of 1964 banned discrimination based on:</div>",
      "options": [
        "A):   Race, religion or national origin",
        "B):   Height of a person",
        "C):   Favourite food",
        "D):   Colour of clothes"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The 1964 Act banned discrimination based on race, religion or national origin.</div>"
    },
    {
      "id": "cc1-mcq-20",
      "question": "<div style='text-align: justify;'>To give a wheelchair user equal access, a building should have:</div>",
      "options": [
        "A):   Only stairs",
        "B):   Narrow doors",
        "C):   Glass walls",
        "D):   A ramp and a lift"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>A ramp and a lift let a wheelchair user move safely and with dignity.</div>"
    }
  ],
  "summary": [
    "The chapter 'On Equality' discusses the fundamental democratic value of equality. It outlines the constitutional provisions in India (such as Article 15), the role of government schemes like the Midday Meal programme in promoting social equality, and references historical global struggles like the Civil Rights Movement in America."
  ]
};
