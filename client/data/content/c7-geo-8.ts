import { ChapterContent } from "../types";

const themeColor = "#FF007F"; // Matches getChapterGradient for c7-geo-8 (Rose)

export const c7Geo8: ChapterContent = {
  "id": "c7-geo-8",
  "number": 8,
  "title": "Jammu & Kashmir - Life and People",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF5252; color: #FFCEC6; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF5252; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF5252; padding-right: 9px; color: #FFCEC6; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF5252; font-weight: 700; color: #FFCEC6; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 82, 82, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF5252; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF5252 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 82, 82, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF5252 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFCEC6; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFCEC6 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF5252 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 82, 82, 0.15); border: 1px solid #FF5252; color: #FFCEC6; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 82, 82, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 82, 82, 0.2); color: #FFCEC6; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFCEC6; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFCEC6; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF5252; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Jammu and Kashmir</div><div class=\"pr s\">The Union Territory of Jammu and Kashmir has extreme geographical and climatic diversity.</div><div class=\"pr\">It changes from the sub-tropical plains of Jammu to the temperate, bowl-shaped Valley of Kashmir and the alpine heights. This geography deeply influences the agriculture, food habits and lifestyles of its people.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Important Words</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Andarwah and Bajwat:</span> Local names of the outer plains of Jammu.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Khads:</span> Seasonal, sandy-bedded ravines in these plains.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Karewas:</span> Lacustrine clay soil beds on which saffron is grown.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Zafran:</span> The local name of saffron.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Wazwan:</span> A multi-course meat banquet of Kashmir.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Kahwa:</span> The traditional green tea of Kashmir.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Pheran:</span> A loose woollen gown worn to stay warm.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. The Jammu Plains and Hills</div><div class=\"pr s\">The outer plains of Jammu are an extension of the Indo-Gangetic plains. They are drained by rivers like the Tawi, Chenab and Ravi.</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Climate and soil:</span> The climate is sub-tropical, with hot summers and mild winters. The soil is fertile alluvial, but the plains are cut by <span class=\"lb\">Khads</span>.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Agriculture:</span> The staple food of the Jammu region is <span class=\"lb\">wheat</span>. Double-cropping is common.</span></div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Season</th><th>Crops</th></tr><tr><td>Winter <span class=\"nb\">(Rabi)</span></td><td>Wheat, mustard and pulses</td></tr><tr><td>Summer <span class=\"nb\">(Kharif)</span></td><td>Rice and maize</td></tr></table></div><div class=\"pr s\">R.S. Pura is highly famous for its premium quality Basmati rice.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. The Kashmir Valley</div><div class=\"pr\">Kashmir is an oval basin. The Pir Panjal range lies to its south and the Great Himalayas to its north. It is drained by the Jhelum River and its tributaries, such as the <span class=\"lb\">Lidder</span>.</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Climate and agriculture:</span> Summers are mild and wet. Winters are cold and snowy. The staple food of the Kashmiri people is <span class=\"lb\">rice</span>. High-quality rice is grown in the valley and maize on the mountain slopes.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Temperate fruits:</span> Kashmir is the fruit bowl of India. It is famous for apples, pears, cherries, apricots, plums, peaches, walnuts and almonds.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Saffron:</span> It is a legendary cash crop grown on the <span class=\"lb\">Karewas</span>, particularly in the Pampore region.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Cuisine and culture:</span> Kashmiri cuisine is famous for <span class=\"lb\">Wazwan</span>. People drink <span class=\"lb\">Kahwa</span> and wear the <span class=\"lb\">Pheran</span>.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Hydroelectric Power</div><div class=\"pr\">Perennial, snow-fed rivers flow through steep mountainous gorges. So, Jammu and Kashmir has massive hydropower potential. Several run-of-the-river power projects supply electricity to the region and neighbouring states.</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Basin</th><th>Projects</th></tr><tr><td>Chenab</td><td>Salal <span class=\"nb\">(Reasi),</span> Baglihar <span class=\"nb\">(Ramban),</span> Dulhasti <span class=\"nb\">(Kishtwar)</span></td></tr><tr><td>Jhelum</td><td>Uri, Lower Jhelum</td></tr><tr><td>Kishanganga</td><td>Kishanganga <span class=\"nb\">(Bandipora)</span></td></tr></table></div></div>\n</div>",
  "htmlExercises": {
    "c7g8-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF5252; color: #FFCEC6; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF5252; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF5252; padding-right: 9px; color: #FFCEC6; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF5252; font-weight: 700; color: #FFCEC6; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 82, 82, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF5252; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF5252 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 82, 82, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF5252 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFCEC6; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFCEC6 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF5252 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 82, 82, 0.15); border: 1px solid #FF5252; color: #FFCEC6; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 82, 82, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 82, 82, 0.2); color: #FFCEC6; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFCEC6; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFCEC6; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF5252; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Mention the main crops grown in Jammu and Kashmir?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Rice:</span> staple food crop of Kashmir</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Wheat:</span> staple food crop of Jammu</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Other main crops:</span> maize, barley, pulses, oilseeds and vegetables</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Saffron:</span> cash crop grown on the Karewas of Pampore</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Rice, wheat, maize, barley, pulses, oilseeds, vegetables and saffron</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Give a list of temperate fruits of Kashmir?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Apples</span></div><div class=\"li\"><span>2.</span><span>Pears</span></div><div class=\"li\"><span>3.</span><span>Cherries</span></div><div class=\"li\"><span>4.</span><span>Plums</span></div><div class=\"li\"><span>5.</span><span>Peaches</span></div><div class=\"li\"><span>6.</span><span>Apricots</span></div><div class=\"li\"><span>7.</span><span>Walnuts</span></div><div class=\"li\"><span>8.</span><span>Almonds</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Apples, pears, cherries, plums, peaches, apricots, walnuts and almonds</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Mention the local names of Jammu Plains.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The plains are locally called <span class=\"lb\">Andarwah</span> and <span class=\"lb\">Bajwat</span>.</span></div><div class=\"li\"><span>2.</span><span>The dry, sandy-bedded ravines in these plains are called <span class=\"lb\">Khads</span>.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Andarwah and Bajwat</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Name the major power projects in Jammu and Kashmir?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Project</th><th>River</th></tr><tr><td>Salal Project</td><td>Chenab</td></tr><tr><td>Baglihar Project</td><td>Chenab</td></tr><tr><td>Dulhasti Project</td><td>Chenab</td></tr><tr><td>Uri Project</td><td>Jhelum</td></tr><tr><td>Kishanganga Project</td><td>Kishanganga</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Salal, Baglihar, Dulhasti, Uri and Kishanganga Projects</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Fill in the blanks:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) The staple food of Jammu is ________.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Wheat is the staple crop of the outer plains of Jammu.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">wheat</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) The staple food of Kashmir is ________.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Rice is the staple food of the Kashmiri people.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">rice</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Lidder is the main tributary of river ________.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The Kashmir Valley is drained by the Jhelum and its tributaries, such as the Lidder.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Jhelum</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Saffron is mainly found in ________.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Saffron grows on the clay soil beds of the Karewas, particularly in Pampore.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Karewas <span class=\"nb\">(or Pampore)</span></span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) ________ is cuisine of Kashmiri people.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Wazwan is a multi-course meat banquet.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Wazwan</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we study the unique physical geography, rich agriculture, diverse culture, and massive hydropower resources of Jammu and Kashmir.",
  "definitions": [
    {
      "term": "Karewas",
      "description": "Lacustrine clay deposits and alluvial tablelands of Kashmir Valley, highly famous for saffron cultivation."
    },
    {
      "term": "Khads",
      "description": "Seasonal, sandy-bedded streams and ravines found in the outer plains of Jammu."
    },
    {
      "term": "Wazwan",
      "description": "A traditional multi-course meal in Kashmiri cuisine, regarded as an essential element of Kashmiri cultural identity."
    },
    {
      "term": "Andarwah & Bajwat",
      "description": "Local terms for the fertile alluvial plains of Jammu UT bordering the rivers."
    }
  ],
  "keyPoints": [
    "Jammu and Kashmir UT is divided geographically into distinct zones ranging from sub-tropical plains to sub-alpine and alpine regions.",
    "Wheat is the staple food in Jammu, whereas Rice is the staple food in Kashmir.",
    "Kashmir is famous as a major producer of temperate fruits like apples, cherries, apricots, walnuts, and almonds.",
    "Saffron (Zafran) is grown primarily in the Karewas of the Pampore area.",
    "The Lidder River, which flows through the tourist resort Pahalgam, is a major tributary of the Jhelum River.",
    "Run-of-the-river hydroelectric power projects such as Salal, Baglihar, and Uri harness J&K's water resource potential."
  ],
  "formulas": [],
  "crux": [
    "Plains of Jammu: Known as Andarwah and Bajwat, dissected by Khads, wheat is the staple crop.",
    "Kashmir Basin: Drained by Jhelum & its tributary Lidder, rice is the staple crop.",
    "Kashmir Fruits & Saffron: Apples, walnuts, cherries, and saffron in Karewas.",
    "Hydroelectricity: Major projects include Baglihar, Salal, Uri, and Kishanganga."
  ],
  "exercises": [
    {
      "id": "c7g8-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg8-mcq-1",
      "question": "<div style='text-align: justify;'>The staple food crop of the Jammu region is:</div>",
      "options": [
        "A):   Rice",
        "B):   Wheat",
        "C):   Maize",
        "D):   Barley"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Wheat is the major staple crop grown and eaten in the outer plains of Jammu.</div>"
    },
    {
      "id": "cg8-mcq-2",
      "question": "<div style='text-align: justify;'>The staple food crop of the Kashmiri people in the valley is:</div>",
      "options": [
        "A):   Wheat",
        "B):   Rice",
        "C):   Maize",
        "D):   Millets"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Rice is the primary crop and staple food of the temperate Kashmir Valley.</div>"
    },
    {
      "id": "cg8-mcq-3",
      "question": "<div style='text-align: justify;'>Saffron is mainly cultivated in Kashmir on special clay soil formations called:</div>",
      "options": [
        "A):   Karewas",
        "B):   Khads",
        "C):   Deltas",
        "D):   Moraines"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Karewas are unique lacustrine clay terraces highly suitable for saffron farming.</div>"
    },
    {
      "id": "cg8-mcq-4",
      "question": "<div style='text-align: justify;'>The seasonal, dry, sandy-bedded ravines in the outer plains of Jammu are locally called:</div>",
      "options": [
        "A):   Karewas",
        "B):   Khads",
        "C):   Moraines",
        "D):   Gompas"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Khads are sandy-bedded seasonal streams that segment the outer plains of Jammu.</div>"
    },
    {
      "id": "cg8-mcq-5",
      "question": "<div style='text-align: justify;'>Lidder, a key stream flowing through Pahalgam, is a tributary of which river?</div>",
      "options": [
        "A):   Chenab",
        "B):   Jhelum",
        "C):   Ravi",
        "D):   Indus"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Lidder River is a principal right-bank tributary of the Jhelum River in Kashmir.</div>"
    },
    {
      "id": "cg8-mcq-6",
      "question": "<div style='text-align: justify;'>The traditional loose, long woollen gown worn by Kashmiri people is the:</div>",
      "options": [
        "A):   Wazwan",
        "B):   Pheran",
        "C):   Kahwa",
        "D):   Kimono"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Pheran is the traditional gown worn in winter to protect against severe cold.</div>"
    },
    {
      "id": "cg8-mcq-7",
      "question": "<div style='text-align: justify;'>Kashmiri green tea flavoured with almonds, cardamom, and cinnamon is:</div>",
      "options": [
        "A):   Wazwan",
        "B):   Kahwa",
        "C):   Pheran",
        "D):   Lassi"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Kahwa is the traditional green tea served to guests in Kashmir.</div>"
    },
    {
      "id": "cg8-mcq-8",
      "question": "<div style='text-align: justify;'>The traditional multi-course meat feast in Kashmiri cuisine is called:</div>",
      "options": [
        "A):   Wazwan",
        "B):   Kahwa",
        "C):   Karewa",
        "D):   Pheran"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Wazwan is a grand, traditional multi-course meal reflecting Kashmiri culture.</div>"
    },
    {
      "id": "cg8-mcq-9",
      "question": "<div style='text-align: justify;'>The Salal Hydroelectric power project in J&K is built on which river?</div>",
      "options": [
        "A):   Jhelum",
        "B):   Chenab",
        "C):   Ravi",
        "D):   Tawi"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Salal is a run-of-the-river power project constructed on the Chenab River in Reasi.</div>"
    },
    {
      "id": "cg8-mcq-10",
      "question": "<div style='text-align: justify;'>The fertile alluvial outer plains of Jammu are locally called:</div>",
      "options": [
        "A):   Bajwat and Andarwah",
        "B):   Karewas",
        "C):   Gompas",
        "D):   Khads"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Bajwat and Andarwah are local names for the outer plains of the Jammu region.</div>"
    },
    {
      "id": "cg8-mcq-11",
      "question": "<div style='text-align: justify;'>Saffron is locally called:</div>",
      "options": [
        "A):   Kahwa",
        "B):   Wazwan",
        "C):   Zafran",
        "D):   Pheran"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Zafran is the local name of saffron.</div>"
    },
    {
      "id": "cg8-mcq-12",
      "question": "<div style='text-align: justify;'>Saffron is grown mainly in which area of Kashmir?</div>",
      "options": [
        "A):   R.S. Pura",
        "B):   Kishtwar",
        "C):   Reasi",
        "D):   Pampore"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Saffron grows on the Karewas, mainly in the Pampore area.</div>"
    },
    {
      "id": "cg8-mcq-13",
      "question": "<div style='text-align: justify;'>R.S. Pura is famous for its:</div>",
      "options": [
        "A):   Saffron",
        "B):   Apples",
        "C):   Basmati rice",
        "D):   Walnuts"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>R.S. Pura is famous for its high-quality Basmati rice.</div>"
    },
    {
      "id": "cg8-mcq-14",
      "question": "<div style='text-align: justify;'>The climate of the Jammu plains is:</div>",
      "options": [
        "A):   Sub-tropical",
        "B):   Alpine",
        "C):   Polar",
        "D):   Desert"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Jammu plains have a sub-tropical climate.</div>"
    },
    {
      "id": "cg8-mcq-15",
      "question": "<div style='text-align: justify;'>Which range lies to the south of the Kashmir Valley?</div>",
      "options": [
        "A):   Karakoram",
        "B):   Zanskar",
        "C):   Aravalli",
        "D):   Pir Panjal"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The Pir Panjal range lies to the south of the Kashmir Valley.</div>"
    },
    {
      "id": "cg8-mcq-16",
      "question": "<div style='text-align: justify;'>Kashmir is called the ________ of India.</div>",
      "options": [
        "A):   Rice bowl",
        "B):   Tea garden",
        "C):   Fruit bowl",
        "D):   Sugar bowl"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Kashmir grows many temperate fruits, so it is the fruit bowl of India.</div>"
    },
    {
      "id": "cg8-mcq-17",
      "question": "<div style='text-align: justify;'>Which crop is grown in winter (Rabi) in the Jammu plains?</div>",
      "options": [
        "A):   Rice",
        "B):   Maize",
        "C):   Mustard",
        "D):   Jute"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Wheat, mustard and pulses are the winter (Rabi) crops of Jammu.</div>"
    },
    {
      "id": "cg8-mcq-18",
      "question": "<div style='text-align: justify;'>Which crop is grown in summer (Kharif) in the Jammu plains?</div>",
      "options": [
        "A):   Wheat",
        "B):   Mustard",
        "C):   Pulses",
        "D):   Maize"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Rice and maize are the summer (Kharif) crops of Jammu.</div>"
    },
    {
      "id": "cg8-mcq-19",
      "question": "<div style='text-align: justify;'>The Baglihar power project is located in:</div>",
      "options": [
        "A):   Reasi",
        "B):   Bandipora",
        "C):   Kishtwar",
        "D):   Ramban"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Baglihar is a power project on the Chenab in Ramban.</div>"
    },
    {
      "id": "cg8-mcq-20",
      "question": "<div style='text-align: justify;'>Jammu and Kashmir has huge hydropower potential because its rivers are:</div>",
      "options": [
        "A):   Snow-fed and flow through steep gorges",
        "B):   Dry for most of the year",
        "C):   Slow and flat",
        "D):   Salty"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Snow-fed rivers rushing through steep gorges can make a lot of electricity.</div>"
    }
  ],
  "summary": [
    "The chapter 'Jammu & Kashmir - Life and People' provides a regional study of J&K's physical geography, diverse climates, crops, temperate fruits, traditional cultures (such as Wazwan cuisine), and key economic drivers like water resource exploitation through hydroelectric power plants."
  ]
};
