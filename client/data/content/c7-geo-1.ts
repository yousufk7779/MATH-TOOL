import { ChapterContent } from "../types";

const themeColor = "#FF3EA5"; // Matches getChapterGradient for c7-geo-1

export const c7Geo1: ChapterContent = {
  "id": "c7-geo-1",
  "number": 1,
  "title": "Environment",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF3EA5; color: #FEC6DB; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF3EA5; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF3EA5; padding-right: 9px; color: #FEC6DB; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF3EA5; font-weight: 700; color: #FEC6DB; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF3EA5 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 62, 165, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FEC6DB; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FEC6DB !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF3EA5 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FEC6DB; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 62, 165, 0.2); color: #FEC6DB; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FEC6DB; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FEC6DB; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF3EA5; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Environment</div><div class=\"pr s\">Our <span class=\"lb\">environment</span> is everything that surrounds us. It includes living and non-living things.</div><div class=\"pr s\">It has three major components: natural, human-made and human environment.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Biotic and Abiotic</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Biotic:</span> The world of living organisms, such as plants and animals.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Abiotic:</span> The world of non-living elements, such as land, water and air.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Domains of the Environment</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Lithosphere:</span> The solid crust or the hard top layer of the Earth. It is made of rocks and minerals and covered by a thin layer of soil.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Hydrosphere:</span> The domain of water. It includes rivers, lakes, seas and oceans.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Atmosphere:</span> The thin blanket of air that surrounds the Earth. It is held by the gravitational force of the Earth.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Biosphere:</span> A narrow zone of the Earth where land, water and air interact with each other to support life.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Ecosystem</div><div class=\"pr\">An <span class=\"lb\">ecosystem</span> is a system formed by the interaction of all living organisms with each other and with the physical and chemical factors of the environment in which they live. All of them are linked by the transfer of energy and material.</div></div>\n</div>",
  "htmlExercises": {
    "c7g1-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF3EA5; color: #FEC6DB; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF3EA5; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF3EA5; padding-right: 9px; color: #FEC6DB; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF3EA5; font-weight: 700; color: #FEC6DB; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 62, 165, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF3EA5; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF3EA5 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 62, 165, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF3EA5 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FEC6DB; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FEC6DB !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF3EA5 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 62, 165, 0.15); border: 1px solid #FF3EA5; color: #FEC6DB; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 62, 165, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 62, 165, 0.2); color: #FEC6DB; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FEC6DB; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FEC6DB; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF3EA5; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) What is an ecosystem?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>An ecosystem is a community of living organisms.</span></div><div class=\"li\"><span>2.</span><span>They interact with each other and with their physical environment.</span></div><div class=\"li\"><span>3.</span><span>They are linked by the transfer of energy and materials.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">A community of living organisms interacting with each other and with their physical environment</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) What do you mean by natural environment?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The natural environment consists of all living and non-living things that occur naturally on Earth.</span></div><div class=\"li\"><span>2.</span><span>It comprises land <span class=\"nb\">(lithosphere),</span> water <span class=\"nb\">(hydrosphere),</span> air <span class=\"nb\">(atmosphere),</span> plants and animals.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">All living and non-living things that occur naturally on Earth</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Which are the major components of the environment?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Natural environment:</span> land, water, air, plants and animals</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Human-made environment:</span> buildings, parks, bridges, roads and factories</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Human environment:</span> individuals, families, communities and societies</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Natural, human-made and human environment</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Give four examples of human made environment.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Buildings</span></div><div class=\"li\"><span>2.</span><span>Roads and bridges</span></div><div class=\"li\"><span>3.</span><span>Parks</span></div><div class=\"li\"><span>4.</span><span>Factories</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Buildings, roads and bridges, parks and factories</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) What is lithosphere?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The lithosphere is the solid crust or the hard top layer of the Earth.</span></div><div class=\"li\"><span>2.</span><span>It is made of rocks and minerals and is covered by a thin layer of soil.</span></div><div class=\"li\"><span>3.</span><span>It provides land for agriculture, forests and human settlements.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The solid crust or the hard top layer of the Earth</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) Which are the two major components of biotic environment?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Plants</span></div><div class=\"li\"><span>2.</span><span>Animals</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Plants and animals</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vii) What is biosphere?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The biosphere is the narrow zone of the Earth where land, water and air interact with each other to support life.</span></div><div class=\"li\"><span>2.</span><span>It includes both plant and animal kingdoms.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The narrow zone of the Earth where land, water and air interact to support life</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Tick the correct answer:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Which is not a natural ecosystem?</div><div class=\"opt\">(a) Desert</div><div class=\"opt\">(b) Aquarium</div><div class=\"opt\">(c) Forest</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">An aquarium is made by humans. Deserts and forests occur naturally.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Aquarium</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Which is not a component of human environment?</div><div class=\"opt\">(a) Land</div><div class=\"opt\">(b) Religion</div><div class=\"opt\">(c) Community</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Land is a component of the natural environment.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Land</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Which is a human made environment?</div><div class=\"opt\">(a) Mountain</div><div class=\"opt\">(b) Sea</div><div class=\"opt\">(c) Road</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Roads are built by humans. Mountains and seas are natural.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(c) Road</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Which is a threat to environment?</div><div class=\"opt\">(a) Growing plant</div><div class=\"opt\">(b) Growing population</div><div class=\"opt\">(c) Growing crops</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">A growing population increases the pressure on natural resources.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Growing population</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Match the following:</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Column B</th></tr><tr><td><span class=\"nb\">(i) Biosphere</span></td><td>(a) Blanket of air which surrounds the earth</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Atmosphere</span></td><td>(b) Domain of water</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Hydrosphere</span></td><td>(c) Our surroundings</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Environment</span></td><td>(d) Narrow zone where land, water and air interact</td></tr></table></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Answer</th></tr><tr><td><span class=\"nb\">(i) Biosphere</span></td><td>(d) Narrow zone where land, water and air interact</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Atmosphere</span></td><td>(a) Blanket of air which surrounds the earth</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Hydrosphere</span></td><td>(b) Domain of water</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Environment</span></td><td>(c) Our surroundings</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(i) – (d), <span class=\"nb\">(ii)</span> – (a), <span class=\"nb\">(iii)</span> – (b), <span class=\"nb\">(iv)</span> – (c)</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Give reasons:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Man modifies his environment:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Humans modify the natural environment to satisfy their growing needs and live comfortably.</span></div><div class=\"li\"><span>2.</span><span>For example, they build houses, roads and factories, and clear land for farming.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">To satisfy growing needs and live comfortably</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Plants and animals depend on each other:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Plants produce food and oxygen, which animals need to survive.</span></div><div class=\"li\"><span>2.</span><span>Animals breathe out carbon dioxide, which plants need.</span></div><div class=\"li\"><span>3.</span><span>The waste of animals adds nutrients to the soil.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Plants give food and oxygen to animals. Animals give carbon dioxide and nutrients to plants.</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we explore our environment, key domains, and ecosystems.",
  "definitions": [],
  "keyPoints": [],
  "formulas": [],
  "crux": [],
  "exercises": [
    {
      "id": "c7g1-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg1-mcq-1",
      "question": "<div style='text-align: justify;'>What is the world of living organisms called?</div>",
      "options": [
        "A):   Abiotic",
        "B):   Biotic",
        "C):   Artificial",
        "D):   Modern"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Biotic refers to the living components of the environment, like plants and animals.</div>"
    },
    {
      "id": "cg1-mcq-2",
      "question": "<div style='text-align: justify;'>Which of the following is NOT a natural ecosystem?</div>",
      "options": [
        "A):   Forest",
        "B):   Aquarium",
        "C):   Desert",
        "D):   Ocean"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>An aquarium is human-made, whereas forests, deserts, and oceans occur naturally.</div>"
    },
    {
      "id": "cg1-mcq-3",
      "question": "<div style='text-align: justify;'>The solid crust or the hard top layer of the Earth is called the:</div>",
      "options": [
        "A):   Atmosphere",
        "B):   Hydrosphere",
        "C):   Lithosphere",
        "D):   Biosphere"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Lithosphere is the solid top layer made of rocks and minerals.</div>"
    },
    {
      "id": "cg1-mcq-4",
      "question": "<div style='text-align: justify;'>Which gas protects us from the harmful rays of the sun?</div>",
      "options": [
        "A):   Oxygen",
        "B):   Ozone",
        "C):   Nitrogen",
        "D):   Helium"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The ozone layer in the atmosphere filters out harmful ultraviolet (UV) solar rays.</div>"
    },
    {
      "id": "cg1-mcq-5",
      "question": "<div style='text-align: justify;'>The domain of water is referred to as:</div>",
      "options": [
        "A):   Atmosphere",
        "B):   Hydrosphere",
        "C):   Biosphere",
        "D):   Lithosphere"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Hydrosphere is the water domain of the Earth, including oceans, rivers, and lakes.</div>"
    },
    {
      "id": "cg1-mcq-6",
      "question": "<div style='text-align: justify;'>The thin blanket of air that surrounds the Earth is the:</div>",
      "options": [
        "A):   Biosphere",
        "B):   Atmosphere",
        "C):   Lithosphere",
        "D):   Hydrosphere"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The atmosphere is the protective layer of air held by the Earth's gravity.</div>"
    },
    {
      "id": "cg1-mcq-7",
      "question": "<div style='text-align: justify;'>The narrow zone where land, water, and air interact to support life is:</div>",
      "options": [
        "A):   Troposphere",
        "B):   Stratosphere",
        "C):   Biosphere",
        "D):   Mesosphere"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Biosphere is the zone of life where biotic and abiotic components interact.</div>"
    },
    {
      "id": "cg1-mcq-8",
      "question": "<div style='text-align: justify;'>Which of these is a human-made environment?</div>",
      "options": [
        "A):   Mountain",
        "B):   Sea",
        "C):   Road",
        "D):   Forest"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Roads are built by humans, while mountains, seas, and forests are natural.</div>"
    },
    {
      "id": "cg1-mcq-9",
      "question": "<div style='text-align: justify;'>When is World Environment Day celebrated every year?</div>",
      "options": [
        "A):   5th June",
        "B):   15th August",
        "C):   26th January",
        "D):   2nd October"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>World Environment Day is celebrated every year on 5th June.</div>"
    },
    {
      "id": "cg1-mcq-10",
      "question": "<div style='text-align: justify;'>Which of the following is a threat to our environment?</div>",
      "options": [
        "A):   Growing plants",
        "B):   Growing population",
        "C):   Growing crops",
        "D):   Rainfall"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Rapidly growing human population increases pressure on natural resources.</div>"
    },
    {
      "id": "cg1-mcq-11",
      "question": "<div style='text-align: justify;'>Which of these is an abiotic component of the environment?</div>",
      "options": [
        "A):   Land",
        "B):   Plants",
        "C):   Animals",
        "D):   Birds"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Land is non-living, so it is an abiotic component.</div>"
    },
    {
      "id": "cg1-mcq-12",
      "question": "<div style='text-align: justify;'>The atmosphere is held around the Earth by its:</div>",
      "options": [
        "A):   Wind",
        "B):   Sunlight",
        "C):   Clouds",
        "D):   Gravitational force"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The Earth's gravitational force holds the atmosphere around it.</div>"
    },
    {
      "id": "cg1-mcq-13",
      "question": "<div style='text-align: justify;'>The lithosphere is covered by a thin layer of:</div>",
      "options": [
        "A):   Ice",
        "B):   Water",
        "C):   Soil",
        "D):   Sand"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The rocky lithosphere is covered by a thin layer of soil.</div>"
    },
    {
      "id": "cg1-mcq-14",
      "question": "<div style='text-align: justify;'>How many major components does our environment have?</div>",
      "options": [
        "A):   Three",
        "B):   Two",
        "C):   Four",
        "D):   Five"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>They are the natural, human-made and human environment.</div>"
    },
    {
      "id": "cg1-mcq-15",
      "question": "<div style='text-align: justify;'>Which of these is a part of the human environment?</div>",
      "options": [
        "A):   River",
        "B):   Mountain",
        "C):   Air",
        "D):   Community"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Individuals, families, communities and societies form the human environment.</div>"
    },
    {
      "id": "cg1-mcq-16",
      "question": "<div style='text-align: justify;'>The biosphere includes:</div>",
      "options": [
        "A):   Both plant and animal kingdoms",
        "B):   Only rocks and minerals",
        "C):   Only the air around the Earth",
        "D):   Only rivers and oceans"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The biosphere includes both the plant and animal kingdoms.</div>"
    },
    {
      "id": "cg1-mcq-17",
      "question": "<div style='text-align: justify;'>The two major components of the biotic environment are:</div>",
      "options": [
        "A):   Land and water",
        "B):   Air and soil",
        "C):   Rocks and minerals",
        "D):   Plants and animals"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Biotic means living, so plants and animals are its two components.</div>"
    },
    {
      "id": "cg1-mcq-18",
      "question": "<div style='text-align: justify;'>All members of an ecosystem are linked by the transfer of:</div>",
      "options": [
        "A):   Energy and material",
        "B):   Rocks and soil",
        "C):   Water and ice",
        "D):   Roads and bridges"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>In an ecosystem, living things are linked by the transfer of energy and material.</div>"
    },
    {
      "id": "cg1-mcq-19",
      "question": "<div style='text-align: justify;'>Animals breathe out which gas that plants need?</div>",
      "options": [
        "A):   Oxygen",
        "B):   Nitrogen",
        "C):   Carbon dioxide",
        "D):   Ozone"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Animals give out carbon dioxide, which plants use.</div>"
    },
    {
      "id": "cg1-mcq-20",
      "question": "<div style='text-align: justify;'>Humans modify the natural environment mainly to:</div>",
      "options": [
        "A):   Make it colder",
        "B):   Stop the rain",
        "C):   Reduce their food",
        "D):   Satisfy their growing needs"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Humans change the environment to meet their needs and live comfortably.</div>"
    }
  ],
  "summary": []
};
