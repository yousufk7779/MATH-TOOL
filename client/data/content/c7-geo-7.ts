import { ChapterContent } from "../types";

const themeColor = "#FDC830"; // Matches getChapterGradient for c7-geo-7 (Gold)

export const c7Geo7: ChapterContent = {
  "id": "c7-geo-7",
  "number": 7,
  "title": "Life in the Deserts",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #CBF6FB; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #CBF6FB; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #CBF6FB; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #CBF6FB; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #CBF6FB !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #CBF6FB; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #CBF6FB; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #CBF6FB; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #CBF6FB; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00E5FF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Desert</div><div class=\"pr s\">A <span class=\"lb\">desert</span> is an arid region with extremely high or low temperatures and scarce vegetation.</div><div class=\"pr s\">Depending on the temperatures, there can be hot deserts or cold deserts. People live in these lands wherever a little water is available for agriculture.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. The Hot Desert – Sahara</div><div class=\"pr s\">The Sahara Desert covers a large part of North Africa. It is the world's largest hot desert. Its area is about 8.54 million square kilometres.</div><div class=\"pr s\">It touches eleven countries: Algeria, Chad, Egypt, Libya, Mali, Mauritania, Morocco, Niger, Sudan, Tunisia and Western Sahara.</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Climate:</span> It is scorching hot and parch dry, with a very short rainy season. The sky is cloudless and clear. Day temperatures can soar as high as <span class=\"nb\">50°C</span>. The sand and bare rocks heat up and radiate heat. Nights can be freezing cold, with temperatures near <span class=\"nb\">0°C</span>.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Flora and fauna:</span> Vegetation includes cactus, date palms and acacias. Green <span class=\"lb\">oases</span> (islands with water and date palms) are found in some areas. Camels, hyenas, jackals, foxes, scorpions, and many species of snakes and lizards are common.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">People:</span> Nomadic tribes like the <span class=\"lb\">Bedouins</span> and <span class=\"lb\">Tuaregs</span> live here. They rear livestock for milk, leather and hair. The hair is used to make carpets, blankets and clothes. They wear heavy robes to protect themselves against dust storms and hot winds.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Settled people:</span> They live near oases and in the Nile Valley. They grow date palms, rice, wheat, barley and beans. Egypt is world-famous for growing cotton.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Minerals:</span> The discovery of oil in Algeria, Libya and Egypt has transformed the region. Other key minerals are iron, phosphorus, manganese and uranium.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. The Cold Desert – Ladakh</div><div class=\"pr\">Ladakh is a cold desert in the Great Himalayas on the eastern side of Jammu and Kashmir. The Karakoram Range lies to its north and the Zanskar Mountains to its south. Its altitude ranges from 3,000 m in Kargil to over 8,000 m in the Karakoram.</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Climate:</span> Due to the high altitude, the air is thin and the climate is extremely cold and dry. Summer day temperatures are just above <span class=\"nb\">0°C</span> and night temperatures fall below <span class=\"nb\">–30°C</span>. Winters are severe, with temperatures below <span class=\"nb\">–40°C</span>.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Rainfall:</span> It lies in the rain shadow of the Himalayas and gets less than 10 cm of rainfall in a year. Burning solar heat and freezing winds occur at the same time.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Flora and fauna:</span> Vegetation is extremely sparse. Patches of grass and shrubs support grazing animals. Willows and poplars grow in the valleys. Apples, apricots and walnuts bloom in summer.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Wildlife:</span> There are migratory birds (robins, redstarts, ravens, hoopoes), wild goats, wild sheep, yaks and special dogs. Yak's milk is used to make cheese and butter. Animal hair is used for woollens.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">People and culture:</span> Most people are Muslims or Buddhists. The region is famous for its Buddhist monasteries <span class=\"nb\">(<span class=\"lb\">Gompas</span>)</span> such as Hemis, Thiksey, Shey and Lamayuru.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Economy:</span> Summer is the main farming season. People grow barley, potatoes, peas, beans and turnips. In winter, they engage in festivities.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Tourism:</span> Leh, the capital, is well connected by road and air. Tourism is a key industry. Tourists come to see the monasteries, glaciers (such as the Gangri Glacier), treks and local festivals.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Sahara and Ladakh</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Feature</th><th>Sahara</th><th>Ladakh</th></tr><tr><td>Type</td><td>Hot desert</td><td>Cold desert</td></tr><tr><td>Location</td><td>Northern Africa <span class=\"nb\">(11 countries)</span></td><td>Great Himalayas, India</td></tr><tr><td>Climate</td><td>Very hot and dry; up to <span class=\"nb\">50°C</span></td><td>Very cold and dry; below <span class=\"nb\">–40°C</span></td></tr><tr><td>Plants</td><td>Cactus, date palms, acacia</td><td>Willows, poplars, apple, apricot, walnut</td></tr><tr><td>People</td><td>Nomadic Bedouins and Tuaregs</td><td>Buddhists and Muslims</td></tr></table></div></div>\n</div>",
  "htmlExercises": {
    "c7g7-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #CBF6FB; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #CBF6FB; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #CBF6FB; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #CBF6FB; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #CBF6FB !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #CBF6FB; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #CBF6FB; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #CBF6FB; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #CBF6FB; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00E5FF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(a) What are the two types of deserts found in the world?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Hot deserts:</span> very high temperatures and dry climate. Example: Sahara Desert</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Cold deserts:</span> freezing temperatures and dry climate. Example: Ladakh Desert</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Hot deserts and cold deserts</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(b) In which continent is the Sahara desert located?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The Sahara desert is located in Africa. It covers Northern Africa.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Africa</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(c) What are the climatic conditions of the Ladakh desert?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Extreme cold and dryness:</span> Winter temperatures stay below <span class=\"nb\">–40°C</span> due to the high altitude.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Thin air:</span> The air is thin, so the sun's heat is felt intensely.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Low rainfall:</span> It gets less than 10 cm of rainfall in a year, as it lies in the rain shadow of the Himalayas.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Extremely cold and dry, with thin air and very low rainfall</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(d) What mainly attracts tourists to Ladakh?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Visiting Buddhist monasteries <span class=\"nb\">(<span class=\"lb\">Gompas</span>)</span> like Hemis and Thiksey</span></div><div class=\"li\"><span>2.</span><span>Trekking to see glaciers, meadows and high passes</span></div><div class=\"li\"><span>3.</span><span>Witnessing local cultural festivals and ceremonies</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Buddhist monasteries, trekking and local cultural festivals</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(e) What type of clothes the people of the Sahara desert wear?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>They wear heavy, loose robes.</span></div><div class=\"li\"><span>2.</span><span>These protect them from the hot sun, dust storms and sandy winds.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Heavy, loose robes</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(f) Name the trees that grow in Ladakh.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Willows</span></div><div class=\"li\"><span>2.</span><span>Poplars</span></div><div class=\"li\"><span>3.</span><span>Fruit trees like apples, apricots and walnuts</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Willows, poplars, and fruit trees like apples, apricots and walnuts</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Tick the correct answer:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Sahara is located in which part of Africa?</div><div class=\"opt\">(a) eastern</div><div class=\"opt\">(b) northern</div><div class=\"opt\">(c) western</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The Sahara covers a large part of North Africa.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) northern</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Sahara is what type of desert?</div><div class=\"opt\">(a) cold</div><div class=\"opt\">(b) hot</div><div class=\"opt\">(c) mild</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">It is the world's largest hot desert.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) hot</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) The Ladakh desert is mainly inhabited by:</div><div class=\"opt\">(a) Christians and Muslims</div><div class=\"opt\">(b) Buddhists and Muslims</div><div class=\"opt\">(c) Christians and Buddhists</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Most people of Ladakh are Buddhists or Muslims.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Buddhists and Muslims</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Deserts are characterised by:</div><div class=\"opt\">(a) scanty vegetation</div><div class=\"opt\">(b) heavy precipitation</div><div class=\"opt\">(c) low evaporation</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Very little rain falls in deserts, so few plants can grow.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) scanty vegetation</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) Hemis in the Ladakh is a famous:</div><div class=\"opt\">(a) temple</div><div class=\"opt\">(b) church</div><div class=\"opt\">(c) monastery</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Hemis is a Buddhist monastery <span class=\"nb\">(Gompa).</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(c) monastery</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) Egypt is famous for growing:</div><div class=\"opt\">(a) wheat</div><div class=\"opt\">(b) maize</div><div class=\"opt\">(c) cotton</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Egypt is world-famous for its cotton.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(c) cotton</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Match the following:</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Column B</th></tr><tr><td><span class=\"nb\">(i) Oasis</span></td><td>(a) Libya</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Bedouins</span></td><td>(b) monastery</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Oil</span></td><td>(c) glacier</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Gangri</span></td><td>(d) depressions with water</td></tr><tr><td><span class=\"nb\">(v) Lamayuru</span></td><td>(e) Sahara</td></tr></table></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Answer</th></tr><tr><td><span class=\"nb\">(i) Oasis</span></td><td>(d) depressions with water</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Bedouins</span></td><td>(e) Sahara</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Oil</span></td><td>(a) Libya</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Gangri</span></td><td>(c) glacier</td></tr><tr><td><span class=\"nb\">(v) Lamayuru</span></td><td>(b) monastery</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(i) – (d), <span class=\"nb\">(ii)</span> – (e), <span class=\"nb\">(iii)</span> – (a), <span class=\"nb\">(iv)</span> – (c), <span class=\"nb\">(v) – (b)</span></span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Give reasons:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) There is scanty vegetation in the deserts:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Rainfall is extremely low.</span></div><div class=\"li\"><span>2.</span><span>Temperatures are extreme (very hot or freezing cold).</span></div><div class=\"li\"><span>3.</span><span>The soil is dry and poor in nutrients.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Because of very low rainfall, extreme temperatures and poor, dry soil</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) People of the Sahara desert wear heavy robes:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Heavy robes protect their bodies from:</div><div class=\"li\"><span>1.</span><span>Intense solar heat</span></div><div class=\"li\"><span>2.</span><span>Dust storms</span></div><div class=\"li\"><span>3.</span><span>Hot winds carrying sand</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">To protect their bodies from intense heat, dust storms and hot, sandy winds</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we explore how people, plants, and animals adapt to the extreme environments of the Hot Desert (Sahara) and the Cold Desert (Ladakh).",
  "definitions": [
    {
      "term": "Desert",
      "description": "An arid region characterised by extremely high or low temperatures and scarce vegetation."
    },
    {
      "term": "Oasis",
      "description": "A fertile area in a desert where water is found at the surface, often supporting vegetation and settlements."
    },
    {
      "term": "Gompa",
      "description": "A traditional Buddhist monastery or temple found in Tibet and Ladakh."
    },
    {
      "term": "Depressions",
      "description": "Low-lying areas in deserts formed when winds blow away the sand, exposing underground water channels to form oases."
    }
  ],
  "keyPoints": [
    "Deserts can be classified as hot deserts (like Sahara) or cold deserts (like Ladakh) depending on the temperature.",
    "The Sahara is the world's largest hot desert, touching eleven countries in Northern Africa.",
    "Bedouins and Tuaregs are nomadic tribes of the Sahara desert who wear heavy protective robes.",
    "Ladakh is a high-altitude cold desert located in the Great Himalayas, experiencing extremely cold and dry climate.",
    "The Ladakhi culture is characterised by several famous Buddhist monasteries called Gompas, such as Hemis and Lamayuru.",
    "Tourism is a major economic activity in Ladakh, driven by visitors checking out monasteries, glaciers, and local festivals."
  ],
  "formulas": [],
  "crux": [
    "Deserts have extreme temperatures, low rainfall, and scanty vegetation.",
    "Sahara: Hot desert, nomadic tribes (Bedouins), heavy robes for protection, oil & mineral discovery.",
    "Ladakh: Cold desert, high altitude, thin atmosphere, Buddhist monasteries (Gompas), summer agriculture."
  ],
  "exercises": [
    {
      "id": "c7g7-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg7-mcq-1",
      "question": "<div style='text-align: justify;'>Sahara is the world's largest:</div>",
      "options": [
        "A):   Cold desert",
        "B):   Hot desert",
        "C):   Coastal desert",
        "D):   Forest area"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Sahara is the largest hot desert on Earth, covering 8.54 million square kilometres.</div>"
    },
    {
      "id": "cg7-mcq-2",
      "question": "<div style='text-align: justify;'>In which continent is the Sahara desert located?</div>",
      "options": [
        "A):   Asia",
        "B):   Africa",
        "C):   South America",
        "D):   Europe"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Sahara Desert occupies a major portion of Northern Africa.</div>"
    },
    {
      "id": "cg7-mcq-3",
      "question": "<div style='text-align: justify;'>Which of the following are nomadic tribes of the Sahara desert?</div>",
      "options": [
        "A):   Bedouins and Tuaregs",
        "B):   Sherpas",
        "C):   Bhils",
        "D):   Gonds"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Bedouins and Tuaregs are historical nomadic groups who rear livestock in the Sahara.</div>"
    },
    {
      "id": "cg7-mcq-4",
      "question": "<div style='text-align: justify;'>An oasis in a desert is a fertile place where:</div>",
      "options": [
        "A):   Underground water reaches the surface",
        "B):   There is no sand at all",
        "C):   It snows heavily",
        "D):   Volcanoes erupt"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Oases are formed when depressions are dug out by wind, allowing groundwater to form pools.</div>"
    },
    {
      "id": "cg7-mcq-5",
      "question": "<div style='text-align: justify;'>Ladakh is a high-altitude cold desert located in which mountain range?</div>",
      "options": [
        "A):   Andes",
        "B):   Rockies",
        "C):   Himalayas",
        "D):   Alps"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Ladakh is situated on the eastern side of the Jammu & Kashmir region, in the Great Himalayas.</div>"
    },
    {
      "id": "cg7-mcq-6",
      "question": "<div style='text-align: justify;'>Which of these is a famous Buddhist monastery (Gompa) in Ladakh?</div>",
      "options": [
        "A):   Golden Temple",
        "B):   Hemis",
        "C):   Sun Temple",
        "D):   Lotus Temple"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Hemis is one of the largest and most prestigious Buddhist monasteries in Ladakh.</div>"
    },
    {
      "id": "cg7-mcq-7",
      "question": "<div style='text-align: justify;'>The milk of which animal is used to make cheese and butter in Ladakh?</div>",
      "options": [
        "A):   Camel",
        "B):   Yak",
        "C):   Sheep",
        "D):   Donkey"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Yaks are adapted to the cold, and their milk is vital for Ladakhi dairy products.</div>"
    },
    {
      "id": "cg7-mcq-8",
      "question": "<div style='text-align: justify;'>Ladakh is also known locally as 'Khapa-chan', which means:</div>",
      "options": [
        "A):   Snow land",
        "B):   Dry land",
        "C):   Gold land",
        "D):   High pass"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>'Khapa-chan' translates to 'snow land' in the local language, referring to its cold nature.</div>"
    },
    {
      "id": "cg7-mcq-9",
      "question": "<div style='text-align: justify;'>Which tree is commonly grown in Ladakh and is famous for making high-quality cricket bats?</div>",
      "options": [
        "A):   Willow",
        "B):   Teak",
        "C):   Pine",
        "D):   Rosewood"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Willow trees grow well in Ladakh valleys, and their wood is prized for manufacturing cricket bats.</div>"
    },
    {
      "id": "cg7-mcq-10",
      "question": "<div style='text-align: justify;'>The warm, light wool obtained from the Chiru (Tibetan Antelope) is called:</div>",
      "options": [
        "A):   Pashmina",
        "B):   Shahtoosh",
        "C):   Angora",
        "D):   Merino"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Shahtoosh is a highly prized, ultra-fine wool woven from the underfur of the Chiru.</div>"
    },
    {
      "id": "cg7-mcq-11",
      "question": "<div style='text-align: justify;'>Day temperatures in the Sahara can rise as high as:</div>",
      "options": [
        "A):   20°C",
        "B):   30°C",
        "C):   50°C",
        "D):   80°C"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Day temperatures in the Sahara can soar up to 50°C.</div>"
    },
    {
      "id": "cg7-mcq-12",
      "question": "<div style='text-align: justify;'>How many countries does the Sahara desert touch?</div>",
      "options": [
        "A):   Five",
        "B):   Seven",
        "C):   Nine",
        "D):   Eleven"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The Sahara touches eleven countries, including Egypt, Libya and Algeria.</div>"
    },
    {
      "id": "cg7-mcq-13",
      "question": "<div style='text-align: justify;'>Which plants grow in the Sahara desert?</div>",
      "options": [
        "A):   Willows and poplars",
        "B):   Apples and walnuts",
        "C):   Pines and firs",
        "D):   Cactus, date palms and acacias"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Cactus, date palms and acacias can grow in the hot, dry Sahara.</div>"
    },
    {
      "id": "cg7-mcq-14",
      "question": "<div style='text-align: justify;'>Ladakh gets less than how much rainfall in a year?</div>",
      "options": [
        "A):   50 cm",
        "B):   100 cm",
        "C):   10 cm",
        "D):   25 cm"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Ladakh lies in a rain shadow and gets less than 10 cm of rain a year.</div>"
    },
    {
      "id": "cg7-mcq-15",
      "question": "<div style='text-align: justify;'>Egypt is world-famous for growing:</div>",
      "options": [
        "A):   Tea",
        "B):   Rubber",
        "C):   Cotton",
        "D):   Coffee"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Egypt is famous all over the world for its cotton.</div>"
    },
    {
      "id": "cg7-mcq-16",
      "question": "<div style='text-align: justify;'>The discovery of oil has changed which countries of the Sahara?</div>",
      "options": [
        "A):   India, Nepal and Bhutan",
        "B):   Brazil, Peru and Chile",
        "C):   Japan, China and Korea",
        "D):   Algeria, Libya and Egypt"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Oil was found in Algeria, Libya and Egypt.</div>"
    },
    {
      "id": "cg7-mcq-17",
      "question": "<div style='text-align: justify;'>Leh is the capital of:</div>",
      "options": [
        "A):   Sahara",
        "B):   Egypt",
        "C):   Ladakh",
        "D):   Libya"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Leh, the capital of Ladakh, is well connected by road and air.</div>"
    },
    {
      "id": "cg7-mcq-18",
      "question": "<div style='text-align: justify;'>Gangri in Ladakh is a famous:</div>",
      "options": [
        "A):   Monastery",
        "B):   River",
        "C):   Lake",
        "D):   Glacier"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Tourists visit glaciers in Ladakh such as the Gangri Glacier.</div>"
    },
    {
      "id": "cg7-mcq-19",
      "question": "<div style='text-align: justify;'>People of the Sahara wear heavy robes to protect themselves from:</div>",
      "options": [
        "A):   Dust storms and hot winds",
        "B):   Heavy rain",
        "C):   Snowfall",
        "D):   Floods"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Heavy robes protect them from dust storms and hot, sandy winds.</div>"
    },
    {
      "id": "cg7-mcq-20",
      "question": "<div style='text-align: justify;'>In Ladakh, the main season for farming is:</div>",
      "options": [
        "A):   Winter",
        "B):   Autumn",
        "C):   Summer",
        "D):   Rainy season"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Ladakh is too cold in winter, so farming is done in summer.</div>"
    }
  ],
  "summary": [
    "The chapter 'Life in the Deserts' presents a comparative study of the hot Sahara Desert and the cold Ladakh Desert. It details the adaptations of plants, animals, and humans to extreme aridity and temperatures, demonstrating how they utilise limited water and resources in harmony with nature."
  ]
};
