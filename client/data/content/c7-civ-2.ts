import { ChapterContent } from "../types";

const themeColor = "#7986CB"; // Matches getChapterGradient for c7-civ-2 (Indigo)

export const c7Civ2: ChapterContent = {
  "id": "c7-civ-2",
  "number": 2,
  "title": "Role of the Government in Health",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #448AFF; color: #BBD4FC; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #448AFF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #448AFF; padding-right: 9px; color: #BBD4FC; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #448AFF; font-weight: 700; color: #BBD4FC; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(68, 138, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #448AFF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #448AFF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(68, 138, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #448AFF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #BBD4FC; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #BBD4FC !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #448AFF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(68, 138, 255, 0.15); border: 1px solid #448AFF; color: #BBD4FC; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(68, 138, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(68, 138, 255, 0.2); color: #BBD4FC; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #BBD4FC; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #BBD4FC; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #448AFF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Government and Health</div><div class=\"pr s\">In a democracy, people expect the government to work for their welfare, especially through education, health, employment and housing.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. What is Health?</div><div class=\"pr s\"><span class=\"lb\">Health</span> means our ability to remain free of illness and injuries.</div><div class=\"pr s\">It is not just about diseases. It also depends on:</div><div class=\"li\"><span>•</span><span>Clean drinking water</span></div><div class=\"li\"><span>•</span><span>A pollution-free environment</span></div><div class=\"li\"><span>•</span><span>Adequate food</span></div><div class=\"li\"><span>•</span><span>A stress-free life</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Public Health Services</div><div class=\"pr s\">This is a chain of health centres and hospitals run by the <span class=\"lb\">government</span>. They are linked together so that they cover both rural and urban areas.</div><div class=\"li\"><span>•</span><span>They treat all kinds of problems, from common illnesses to special services.</span></div><div class=\"li\"><span>•</span><span>They are free or very low-cost, so that even the poor can seek treatment.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Private Health Facilities</div><div class=\"pr s\">These are owned and run by <span class=\"lb\">individuals or private companies</span>. They are not controlled by the government.</div><div class=\"li\"><span>•</span><span>Patients have to pay a lot of money for every service, test or medicine.</span></div><div class=\"li\"><span>•</span><span>They offer quick service and modern equipment.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. The Costa Rican Approach</div><div class=\"pr s\">Costa Rica is one of the healthiest countries in Central America.</div><div class=\"li\"><span>1.</span><span>Many years ago, it decided <span class=\"lb\">not to have an army</span>.</span></div><div class=\"li\"><span>2.</span><span>The government could spend that money on health, education and other basic needs of the people.</span></div><div class=\"li\"><span>3.</span><span>It ensured safe drinking water, sanitation and housing for all.</span></div></div>\n</div>",
  "htmlExercises": {
    "c7c2-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #448AFF; color: #BBD4FC; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #448AFF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #448AFF; padding-right: 9px; color: #BBD4FC; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #448AFF; font-weight: 700; color: #BBD4FC; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(68, 138, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #448AFF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #448AFF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(68, 138, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #448AFF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #BBD4FC; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #BBD4FC !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #448AFF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(68, 138, 255, 0.15); border: 1px solid #448AFF; color: #BBD4FC; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(68, 138, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(68, 138, 255, 0.2); color: #BBD4FC; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #BBD4FC; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #BBD4FC; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #448AFF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Explain the terms 'living standard' and 'public health' in your own words.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Living standard:</span> It is the level of comfort, wealth and clean basic facilities (like housing, clean water and food) available to a person.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Public health:</span> It is the health of the general public. The government provides free or low-cost medical facilities and keeps surroundings clean to improve public health.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Living standard is the level of comfort and basic facilities a person has. Public health is the health of the general public.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">What are the different ways through which the government can take steps to provide healthcare for all?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The government can provide healthcare for all by:</div><div class=\"li\"><span>1.</span><span>Opening more <span class=\"lb\">government hospitals</span> and clinics in villages</span></div><div class=\"li\"><span>2.</span><span>Providing <span class=\"lb\">clean drinking water</span> and proper garbage cleanup</span></div><div class=\"li\"><span>3.</span><span>Making medicines <span class=\"lb\">affordable</span> for the poor</span></div><div class=\"li\"><span>4.</span><span>Organising free vaccination camps</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">By opening more government hospitals, providing clean water and garbage cleanup, making medicines affordable and organising free vaccination camps</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">What differences do you find between private and public health services in your area?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Facility</th><th>Cost of services</th><th>Availability of service</th></tr><tr><td>Private</td><td>Very high</td><td>Quick service, clean rooms, modern machines</td></tr><tr><td>Public <span class=\"nb\">(Govt)</span></td><td>Low or free</td><td>Crowded, long queues, basic equipment</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Private services are quick but costly. Public services are low-cost or free but crowded.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">'Improvement in water and sanitation can control many diseases.' Explain with examples.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Safe water:</span> It prevents water-borne diseases like cholera, diarrhoea and jaundice.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Clean surroundings:</span> They stop mosquitoes and flies from breeding. This controls malaria, dengue and food poisoning.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Safe water prevents cholera, diarrhoea and jaundice. Clean surroundings control malaria, dengue and food poisoning.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter covers the government's responsibility in health, public vs private healthcare, and international health models.",
  "definitions": [
    {
      "term": "Public Health",
      "description": "Healthcare services and cleanliness measures managed by the government for all citizens."
    },
    {
      "term": "Private Health",
      "description": "Healthcare facilities run by private individuals or companies for profit."
    },
    {
      "term": "Communicable Diseases",
      "description": "Diseases that spread from one person to another through water, food, air, or insects."
    },
    {
      "term": "OPD",
      "description": "Out Patient Department, where patients are treated without being admitted to a hospital bed."
    }
  ],
  "keyPoints": [
    "Health refers to physical, mental, and social well-being, not just freedom from disease.",
    "Public health services are funded by taxes paid by the public to the government.",
    "In India, private health services are growing rapidly, while public services remain congested.",
    "Costa Rica spends army funds on public welfare, making it one of the healthiest nations."
  ],
  "formulas": [],
  "crux": [
    "Government has a duty to ensure healthcare, nutrition, and clean water for all.",
    "Public health centres are low-cost/free; private clinics are expensive but quick.",
    "Dirty water and poor sanitation are the roots of major communicable illnesses.",
    "Costa Rican model shows that avoiding military spending helps improve national health."
  ],
  "exercises": [
    {
      "id": "c7c2-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc2-mcq-1",
      "question": "<div style='text-align: justify;'>What is health?</div>",
      "options": [
        "A):   Only being free of illness",
        "B):   Eating only junk food",
        "C):   Our ability to remain free of illness and injuries",
        "D):   Sleeping all day long"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Health refers to our complete physical, mental, and disease-free well-being.</div>"
    },
    {
      "id": "cc2-mcq-2",
      "question": "<div style='text-align: justify;'>In which health facility do patients have to pay a lot of money?</div>",
      "options": [
        "A):   Public health service",
        "B):   Private health facility",
        "C):   Free health camp",
        "D):   Charity dispensary"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Private health facilities are run for profit, making them quite expensive.</div>"
    },
    {
      "id": "cc2-mcq-3",
      "question": "<div style='text-align: justify;'>Which health system is run directly by the government?</div>",
      "options": [
        "A):   Public health services",
        "B):   Private hospitals",
        "C):   Personal clinics",
        "D):   Corporate diagnostic labs"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Public health services are managed by the government for all citizens.</div>"
    },
    {
      "id": "cc2-mcq-4",
      "question": "<div style='text-align: justify;'>What is the main cause of water-borne diseases like cholera and jaundice?</div>",
      "options": [
        "A):   Clean tap water",
        "B):   Fresh air",
        "C):   Green leafy vegetables",
        "D):   Contaminated (dirty) water"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Dirty water contains pathogens that cause communicable, water-borne illnesses.</div>"
    },
    {
      "id": "cc2-mcq-5",
      "question": "<div style='text-align: justify;'>Costa Rica is considered to be one of the healthiest countries in:</div>",
      "options": [
        "A):   Asia",
        "B):   Central America",
        "C):   Europe",
        "D):   Africa"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Costa Rica is located in Central America and has excellent health policies.</div>"
    },
    {
      "id": "cc2-mcq-6",
      "question": "<div style='text-align: justify;'>What did Costa Rica decide not to have in order to spend money on public health?</div>",
      "options": [
        "A):   Schools",
        "B):   Roads",
        "C):   An army",
        "D):   Police force"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Costa Rica abolished its army to redirect defence funds into health and education.</div>"
    },
    {
      "id": "cc2-mcq-7",
      "question": "<div style='text-align: justify;'>What does 'PHC' stand for in public health services?</div>",
      "options": [
        "A):   Primary Health Centre",
        "B):   Public Health Centre",
        "C):   Private Health Clinic",
        "D):   Personal Health Care"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>PHCs are local Primary Health Centres that serve rural villages.</div>"
    },
    {
      "id": "cc2-mcq-8",
      "question": "<div style='text-align: justify;'>Communicable diseases are spread through:</div>",
      "options": [
        "A):   Playing outdoors",
        "B):   Reading storybooks",
        "C):   Sleeping early",
        "D):   Water, food, and air"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Communicable diseases spread through contaminated vectors like air, food, or water.</div>"
    },
    {
      "id": "cc2-mcq-9",
      "question": "<div style='text-align: justify;'>Which of the following is a private health facility?</div>",
      "options": [
        "A):   Government district hospital",
        "B):   Rural health sub-centre",
        "C):   Private clinic or nursing home",
        "D):   Government medical college"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>A private clinic is privately owned and operated outside of government funding.</div>"
    },
    {
      "id": "cc2-mcq-10",
      "question": "<div style='text-align: justify;'>What is essential to prevent the spread of malaria and dengue?</div>",
      "options": [
        "A):   Drinking cold soda",
        "B):   Proper sanitation and clean surroundings",
        "C):   Watching television",
        "D):   Eating sweets"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Sanitation and avoiding stagnant water prevent mosquitoes from breeding and spreading diseases.</div>"
    },
    {
      "id": "cc2-mcq-11",
      "question": "<div style='text-align: justify;'>Besides being free of disease, good health also depends on:</div>",
      "options": [
        "A):   Clean drinking water and enough food",
        "B):   Owning a car",
        "C):   Watching television",
        "D):   Wearing costly clothes"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Health also needs clean water, enough food and a clean environment.</div>"
    },
    {
      "id": "cc2-mcq-12",
      "question": "<div style='text-align: justify;'>Public health services are spread over:</div>",
      "options": [
        "A):   Only big cities",
        "B):   Only rich colonies",
        "C):   Both rural and urban areas",
        "D):   Only foreign countries"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Government health centres are linked to cover both villages and cities.</div>"
    },
    {
      "id": "cc2-mcq-13",
      "question": "<div style='text-align: justify;'>Treatment in public health services is:</div>",
      "options": [
        "A):   Very costly",
        "B):   Free or very low-cost",
        "C):   Only for officials",
        "D):   Only for foreigners"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Public health services are free or low-cost so that the poor can be treated.</div>"
    },
    {
      "id": "cc2-mcq-14",
      "question": "<div style='text-align: justify;'>Private health facilities are owned and run by:</div>",
      "options": [
        "A):   The government",
        "B):   The village panchayat",
        "C):   The army",
        "D):   Individuals or private companies"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Private facilities are run by individuals or companies, not the government.</div>"
    },
    {
      "id": "cc2-mcq-15",
      "question": "<div style='text-align: justify;'>Which is an advantage of private health facilities?</div>",
      "options": [
        "A):   Quick service and modern equipment",
        "B):   Free medicines for all",
        "C):   Run by the government",
        "D):   Very low fees"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Private facilities offer quick service and modern machines, but at high cost.</div>"
    },
    {
      "id": "cc2-mcq-16",
      "question": "<div style='text-align: justify;'>Costa Rica's government made sure that all its people had:</div>",
      "options": [
        "A):   Safe drinking water, sanitation and housing",
        "B):   Free cars",
        "C):   A large army",
        "D):   Free holidays abroad"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Costa Rica ensured safe drinking water, sanitation and housing for all.</div>"
    },
    {
      "id": "cc2-mcq-17",
      "question": "<div style='text-align: justify;'>Which is a common problem in public health services?</div>",
      "options": [
        "A):   Very high fees",
        "B):   Open only to the rich",
        "C):   Run by private companies",
        "D):   Crowds and long queues"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Public services are free or low-cost, but they are often crowded with long queues.</div>"
    },
    {
      "id": "cc2-mcq-18",
      "question": "<div style='text-align: justify;'>Costa Rica spent the money saved from not having an army on:</div>",
      "options": [
        "A):   Weapons and tanks",
        "B):   Health, education and basic needs",
        "C):   Space travel",
        "D):   War ships"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Costa Rica used that money for health, education and basic needs.</div>"
    },
    {
      "id": "cc2-mcq-19",
      "question": "<div style='text-align: justify;'>'Living standard' means:</div>",
      "options": [
        "A):   A person's height",
        "B):   The number of friends a person has",
        "C):   The comfort and basic facilities a person has",
        "D):   How fast a person can run"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Living standard is the level of comfort and basic facilities a person has.</div>"
    },
    {
      "id": "cc2-mcq-20",
      "question": "<div style='text-align: justify;'>Which step helps the government provide healthcare for all?</div>",
      "options": [
        "A):   Closing village clinics",
        "B):   Raising medicine prices",
        "C):   Stopping garbage cleanup",
        "D):   Organising free vaccination camps"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Free vaccination camps help protect the health of all people.</div>"
    }
  ],
  "summary": [
    "The chapter 'Role of the Government in Health' outlines the public healthcare system in India, compares it with private clinics, and details issues like water quality and sanitation that directly impact public health. It highlights the Costa Rican approach as an example of prioritising citizen health."
  ]
};
