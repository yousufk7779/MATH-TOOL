import { ChapterContent } from "../types";

export const c8Geo1: ChapterContent = {
  "id": "c8-geo-1",
  "number": 1,
  "title": "Resources",
  "introduction": "Introduces the concept of resources – anything that can be used to satisfy a human need. Classifies resources into Natural, Human-made, and Human resources. Differentiates renewable and non-renewable resources, and stresses the vital importance of resource conservation and sustainable development.",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #43A047; color: #C8E6C9; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #43A047; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #43A047; padding-right: 9px; color: #C8E6C9; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #43A047; font-weight: 700; color: #C8E6C9; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(67, 160, 71, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #43A047; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #43A047 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(67, 160, 71, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #43A047 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #C8E6C9; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #C8E6C9 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #43A047 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(67, 160, 71, 0.15); border: 1px solid #43A047; color: #C8E6C9; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(67, 160, 71, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(67, 160, 71, 0.2); color: #C8E6C9; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #C8E6C9; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #C8E6C9; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #43A047; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Resource</div><div class=\"pr s\">Anything that can be used to satisfy a human need is a <span class=\"lb\">resource</span>.</div><div class=\"pr s\">Its utility <span class=\"nb\">(usability)</span> gives it value. Time and technology are two important factors that can change substances into resources.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Types of Resources</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Natural resources</span> are drawn directly from nature.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Human-made resources</span> are made by people, such as buildings, roads, bridges and machinery.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Human resources</span> are people with their skills and technology.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Renewable and Non-renewable Resources</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Renewable resources</span> get renewed quickly, such as solar energy and wind energy.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Non-renewable resources</span> have a limited stock. They take thousands of years to be renewed, such as coal, petroleum and natural gas.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Human Resource Development</div><div class=\"pr s\">Improving the quality of people's skills through education and health, so that they can create more resources, is called <span class=\"lb\">human resource development</span>.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Resource Conservation</div><div class=\"pr s\">Using resources carefully and giving them time to get renewed is called <span class=\"lb\">resource conservation</span>.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 6. Sustainable Development</div><div class=\"pr s\">Balancing the need to use resources and also conserving them for the future is called <span class=\"lb\">sustainable development</span>.</div><div class=\"pr s\">We should respect all forms of life, use resources without exhausting them and conserve the vitality and diversity of the Earth.</div></div>\n</div>",
  "htmlExercises": {
    "exercises": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #43A047; color: #C8E6C9; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #43A047; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #43A047; padding-right: 9px; color: #C8E6C9; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #43A047; font-weight: 700; color: #C8E6C9; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(67, 160, 71, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #43A047; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #43A047 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(67, 160, 71, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #43A047 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #C8E6C9; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #C8E6C9 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #43A047 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(67, 160, 71, 0.15); border: 1px solid #43A047; color: #C8E6C9; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(67, 160, 71, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(67, 160, 71, 0.2); color: #C8E6C9; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #C8E6C9; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #C8E6C9; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #43A047; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions.</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Why are resources distributed unequally over the earth?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">The distribution of natural resources depends on these factors:</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Physical factors:</span> Terrain, climate and altitude are not the same everywhere. They differ greatly over the earth, so the distribution of resources is unequal.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Technology and economy:</span> The level of technology and economic development of a region also decides whether a substance can be used as a resource.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Because terrain, climate and altitude differ over the earth</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) What is resource conservation?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">Using resources carefully, without waste, and giving them time to get renewed is called <span class=\"lb\">resource conservation</span>.</div><div class=\"pr s\">We must conserve water, minerals, soils, forests and wildlife to protect the life support system of the Earth.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Using resources carefully and giving them time to get renewed</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Why are human resources important?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Use of nature:</span> People use their knowledge, skills and technology to change natural substances into usable resources.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">New ideas:</span> People can discover new materials, invent machines and find solutions to problems.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Education and health:</span> Good education and health make people a valuable resource. They can then create more resources.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Because people use their knowledge and skills to create more resources</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) What is sustainable development?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">Balancing the need to use resources and also conserving them for future generations is called <span class=\"lb\">sustainable development</span>. It needs that:</div><div class=\"li\"><span>1.</span><span>all renewable resources are used sustainably</span></div><div class=\"li\"><span>2.</span><span>the diversity of life on the Earth is conserved</span></div><div class=\"li\"><span>3.</span><span>the damage to natural systems is minimised</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Balancing the use of resources with conserving them for the future</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Tick the correct Answer</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Which one of the following does NOT make the substance a resource?</div><div class=\"opt\">(a) Utility</div><div class=\"opt\">(b) Value</div><div class=\"opt\">(c) Quantity</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">An object becomes a resource because of its utility and value, not because of its quantity.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(c) Quantity</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Which one of the following is a human-made resource?</div><div class=\"opt\">(a) Medicines to treat cancer</div><div class=\"opt\">(b) Spring water</div><div class=\"opt\">(c) Tropical forest</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">Medicines are made by people. Spring water and tropical forests are natural resources.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Medicines to treat cancer</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Complete the following statement: Biotic resources are ________</div><div class=\"opt\">(a) Derived from living things</div><div class=\"opt\">(b) Made by human beings</div><div class=\"opt\">(c) Derived from non-living things</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Solution:</div><div class=\"sol-step\"><div class=\"pr s\">Biotic resources have life, such as plants, animals and microorganisms.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Derived from living things</span></div></div></div></div>\n</div>"
  },
  "exercises": [
    {
      "id": "exercises",
      "name": "Textbook Solutions",
      "questions": []
    }
  ],
  "mcqs": [
    {
      "id": "c8-geo-1-mcq-1",
      "question": "<div style='text-align: justify;'>Which of the following is a non-renewable resource that has limited stock on Earth?</div>",
      "options": [
        "A):   Petroleum",
        "B):   Solar energy",
        "C):   Wind energy",
        "D):   Tidal energy"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Petroleum is a fossil fuel formed over millions of years and cannot be replenished quickly once exhausted.</div>"
    },
    {
      "id": "c8-geo-1-mcq-2",
      "question": "<div style='text-align: justify;'>What term describes natural resources that are found everywhere, such as the air we breathe?</div>",
      "options": [
        "A):   Localised resources",
        "B):   Ubiquitous resources",
        "C):   Abiotic resources",
        "D):   Potential resources"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Resources found everywhere (like sunlight and air) are called ubiquitous resources.</div>"
    },
    {
      "id": "c8-geo-1-mcq-3",
      "question": "<div style='text-align: justify;'>Which two key factors are responsible for transforming natural substances into usable resources?</div>",
      "options": [
        "A):   Rainfall and wind",
        "B):   Latitude and altitude",
        "C):   Time and Technology",
        "D):   Temperature and gravity"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Time and technology are the two main factors that can turn everyday substances into valuable resources.</div>"
    },
    {
      "id": "c8-geo-1-mcq-4",
      "question": "<div style='text-align: justify;'>Using resources carefully and giving them time to get renewed is known as:</div>",
      "options": [
        "A):   Resource depletion",
        "B):   Resource exploitation",
        "C):   Urban development",
        "D):   Resource conservation"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Resource conservation means using resources judiciously and allowing time for nature to replenish them.</div>"
    },
    {
      "id": "c8-geo-1-mcq-5",
      "question": "<div style='text-align: justify;'>Improving the quality of people's skills so that they are able to create more resources is called:</div>",
      "options": [
        "A):   Human Resource Development",
        "B):   Industrial Modernisation",
        "C):   Urban Expansion",
        "D):   Resource Depletion"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Human resource development refers to enhancing human knowledge, education, and vocational skills.</div>"
    },
    {
      "id": "c8-geo-1-mcq-6",
      "question": "<div style='text-align: justify;'>Balancing the need to use resources today and also conserving them for future generations is called:</div>",
      "options": [
        "A):   Maximum exploitation",
        "B):   Sustainable Development",
        "C):   Industrial production",
        "D):   Capital formation"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Sustainable development meets the requirements of the present without compromising the needs of the future.</div>"
    },
    {
      "id": "c8-geo-1-mcq-7",
      "question": "<div style='text-align: justify;'>Resources whose entire quantity may not be known and are not being fully used at present are called:</div>",
      "options": [
        "A):   Actual resources",
        "B):   Ubiquitous resources",
        "C):   Potential resources",
        "D):   Renewable resources"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Potential resources (like uranium in Ladakh) are those that exist but could be developed with better technology in the future.</div>"
    },
    {
      "id": "c8-geo-1-mcq-8",
      "question": "<div style='text-align: justify;'>Which of the following is classified as an 'abiotic' resource?</div>",
      "options": [
        "A):   Plants",
        "B):   Animals",
        "C):   Insects",
        "D):   Soils and Minerals"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Abiotic resources are non-living materials like soils, rocks, and minerals, whereas plants and animals are biotic.</div>"
    },
    {
      "id": "c8-geo-1-mcq-9",
      "question": "<div style='text-align: justify;'>What term means the exclusive legal right over any new idea, discovery, or invention?</div>",
      "options": [
        "A):   Patent",
        "B):   Treaty",
        "C):   Subsidy",
        "D):   Farman"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>A patent gives the creator the exclusive legal right to use, manufacture, and sell an invention or idea.</div>"
    },
    {
      "id": "c8-geo-1-mcq-10",
      "question": "<div style='text-align: justify;'>Resources drawn directly from nature and utilised without much modification are called:</div>",
      "options": [
        "A):   Human-made resources",
        "B):   Natural resources",
        "C):   Capital resources",
        "D):   Synthetic resources"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Natural resources like fresh air, rivers, and sunlight are gifts of nature used directly without modification.</div>"
    }
  ],
  "summary": []
};
