import { ChapterContent } from "../types";

const themeColor = "#42A5F5"; // Matches getChapterGradient for c7-geo-5 (Blue)

export const c7Geo5: ChapterContent = {
  "id": "c7-geo-5",
  "number": 5,
  "title": "Water",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #E6FF6E; color: #F6FFD5; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #E6FF6E; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #E6FF6E; padding-right: 9px; color: #F6FFD5; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #E6FF6E; font-weight: 700; color: #F6FFD5; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(230, 255, 110, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #E6FF6E; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #E6FF6E !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(230, 255, 110, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #E6FF6E !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #F6FFD5; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #F6FFD5 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #E6FF6E !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(230, 255, 110, 0.15); border: 1px solid #E6FF6E; color: #F6FFD5; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(230, 255, 110, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(230, 255, 110, 0.2); color: #F6FFD5; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #F6FFD5; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #F6FFD5; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #E6FF6E; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Water Cycle</div><div class=\"pr s\">Water is a vital resource. It constantly circulates between the Earth's surface and the atmosphere.</div><div class=\"pr\">The process by which water continually changes its form and circulates between oceans, atmosphere and land is known as the <span class=\"lb\">water cycle</span>. It involves evaporation, condensation, precipitation and runoff.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 240\"><path fill=\"#4E6B3A\" stroke=\"#AED581\" stroke-linecap=\"round\" stroke-width=\"1.4\" d=\"m120 226 30-26 56-14 46-56 26 22 34-12v92H120Z\"/><path fill=\"#1565C0\" stroke=\"#90CAF9\" stroke-linecap=\"round\" stroke-width=\"1.4\" d=\"M8 196q14-6 28 0t28 0 28 0 28 0l34 1-34 35H8Z\"/><circle cx=\"36\" cy=\"36\" r=\"18\" fill=\"#FFCA28\" stroke=\"#FFF59D\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><path fill=\"#CFD8DC\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.4\" d=\"M196 66c-20 0-20-24 2-24 4-20 34-20 40-6 24-4 30 30 8 30Z\"/><line x1=\"44\" x2=\"44\" y1=\"184\" y2=\"136\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M48.3 143.9 44 136l-4.3 7.9\"/><line x1=\"66\" x2=\"66\" y1=\"184\" y2=\"136\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M70.3 143.9 66 136l-4.3 7.9\"/><line x1=\"88\" x2=\"88\" y1=\"184\" y2=\"136\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M92.3 143.9 88 136l-4.3 7.9\"/><line x1=\"100\" x2=\"170\" y1=\"112\" y2=\"70\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#FFCC80\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M165.4 77.8 170 70l-9 .4\"/><line x1=\"206\" x2=\"202\" y1=\"74\" y2=\"100\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m198.9 91.5 3.1 8.5 5.5-7.2\"/><line x1=\"228\" x2=\"224\" y1=\"74\" y2=\"100\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m220.9 91.5 3.1 8.5 5.5-7.2\"/><line x1=\"250\" x2=\"246\" y1=\"74\" y2=\"100\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m242.9 91.5 3.1 8.5 5.5-7.2\"/><line x1=\"248\" x2=\"212\" y1=\"150\" y2=\"194\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><line x1=\"212\" x2=\"152\" y1=\"194\" y2=\"209\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#64B5F6\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M158.6 202.9 152 209l8.7 2.3\"/><text x=\"66\" y=\"124.9\" fill=\"#F8C6FE\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Evaporation</text><text x=\"216\" y=\"18.9\" fill=\"#F8C6FE\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Condensation</text><text x=\"220\" y=\"120.9\" fill=\"#F8C6FE\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Precipitation</text><text x=\"58\" y=\"220.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Ocean</text><text x=\"250\" y=\"218.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Runoff</text></svg><div class=\"diagram-caption\">Water cycle</div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Distribution of Water Bodies</div><div class=\"pr s\">About 71% of the Earth's surface is covered with water. However, most of it is saline.</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Water body</th><th>Share</th></tr><tr><td>Oceans <span class=\"nb\">(saline)</span></td><td>97.3%</td></tr><tr><td>Ice caps and glaciers <span class=\"nb\">(freshwater)</span></td><td>2.0%</td></tr><tr><td>Ground water <span class=\"nb\">(freshwater)</span></td><td>0.68%</td></tr><tr><td>Rivers and lakes <span class=\"nb\">(freshwater)</span></td><td>Less than 0.02%</td></tr></table></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Ocean Water Movements</div><div class=\"pr s\">Ocean water is never still. It has three types of movements.</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Waves:</span> Formed when winds scrape across the ocean surface. Stronger winds create larger waves. Undersea earthquakes can cause giant waves called <span class=\"lb\">tsunamis</span>.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Tides:</span> The rhythmic rise and fall of ocean water twice a day. They are caused by the gravitational pull of the sun and the moon.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Ocean currents:</span> Streams of water flowing constantly on the ocean surface in definite directions. They can be warm (originating near the equator) or cold (originating from polar regions).</span></div></div>\n</div>",
  "htmlExercises": {
    "c7g5-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #E6FF6E; color: #F6FFD5; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #E6FF6E; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #E6FF6E; padding-right: 9px; color: #F6FFD5; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #E6FF6E; font-weight: 700; color: #F6FFD5; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(230, 255, 110, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #E6FF6E; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #E6FF6E !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(230, 255, 110, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #E6FF6E !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #F6FFD5; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #F6FFD5 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #E6FF6E !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(230, 255, 110, 0.15); border: 1px solid #E6FF6E; color: #F6FFD5; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(230, 255, 110, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(230, 255, 110, 0.2); color: #F6FFD5; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #F6FFD5; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #F6FFD5; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #E6FF6E; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) What is precipitation?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Precipitation is any form of water (like rain, snow, sleet or hail) falling from the clouds to the Earth's surface.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Any form of water falling from the clouds to the Earth's surface</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) What is water cycle?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The continuous circulation of water between oceans, atmosphere and land is called the water cycle.</span></div><div class=\"li\"><span>2.</span><span>It takes place through evaporation, condensation and precipitation.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The continuous circulation of water between oceans, atmosphere and land</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) What are the factors affecting the height of the waves?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The height of waves is affected by:</div><div class=\"li\"><span>1.</span><span>Wind speed</span></div><div class=\"li\"><span>2.</span><span>Wind duration</span></div><div class=\"li\"><span>3.</span><span>Undersea disturbances like earthquakes</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Wind speed, wind duration and undersea disturbances</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Which factors affect the movement of ocean water?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The movements of ocean water are affected by:</div><div class=\"li\"><span>1.</span><span>Temperature variations</span></div><div class=\"li\"><span>2.</span><span>Winds</span></div><div class=\"li\"><span>3.</span><span>The gravitational pull of the sun and the moon</span></div><div class=\"li\"><span>4.</span><span>Salinity</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Temperature, winds, gravitational pull of the sun and the moon, and salinity</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) What are tides and how are they caused?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Tides are the rhythmic rise and fall of ocean water twice a day.</span></div><div class=\"li\"><span>2.</span><span>They are caused by the strong gravitational pull of the sun and the moon on the Earth.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The rise and fall of ocean water twice a day, caused by the gravitational pull of the sun and the moon</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) What are ocean currents?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Ocean currents are streams of water flowing constantly on the ocean surface in definite directions.</span></div><div class=\"li\"><span>2.</span><span>They can be warm or cold.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Streams of water flowing constantly on the ocean surface in definite directions</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Give reasons:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Ocean water is salty:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Rivers bring dissolved minerals and salts from the land into the oceans.</span></div><div class=\"li\"><span>2.</span><span>As water evaporates, the salt is left behind.</span></div><div class=\"li\"><span>3.</span><span>So, the concentration of salt increases.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Rivers bring salts into the oceans, and the salts are left behind when water evaporates.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) The quality of water is deteriorating:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Water quality is deteriorating due to:</div><div class=\"li\"><span>1.</span><span>Dumping of untreated domestic sewage and industrial chemical wastes</span></div><div class=\"li\"><span>2.</span><span>Runoff containing agricultural pesticides and fertilisers</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Because of sewage, industrial wastes, pesticides and fertilisers entering the water</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we explore the distribution of water, the water cycle, and ocean movements.",
  "definitions": [],
  "keyPoints": [],
  "formulas": [],
  "crux": [],
  "exercises": [
    {
      "id": "c7g5-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg5-mcq-1",
      "question": "<div style='text-align: justify;'>The process by which water continually changes its form and circulates is the:</div>",
      "options": [
        "A):   Tides cycle",
        "B):   Water cycle",
        "C):   Wind current",
        "D):   Tsunami"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The water cycle moves water continuously between oceans, atmosphere, and land.</div>"
    },
    {
      "id": "cg5-mcq-2",
      "question": "<div style='text-align: justify;'>What percentage of the Earth's total water is fresh water?</div>",
      "options": [
        "A):   97.3%",
        "B):   2.7%",
        "C):   50.0%",
        "D):   10.0%"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Only about 2.7% of Earth's water is fresh; most of it is frozen in ice caps and glaciers.</div>"
    },
    {
      "id": "cg5-mcq-3",
      "question": "<div style='text-align: justify;'>Where is the vast majority of the Earth's water found?</div>",
      "options": [
        "A):   In rivers",
        "B):   In fresh lakes",
        "C):   In oceans and seas",
        "D):   Under the ground"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Oceans and seas hold 97.3% of the Earth's water, which is salty.</div>"
    },
    {
      "id": "cg5-mcq-4",
      "question": "<div style='text-align: justify;'>Why is ocean water salty?</div>",
      "options": [
        "A):   It contains dissolved table salt",
        "B):   It has fish waste",
        "C):   It is caused by seaweed",
        "D):   It has hot water"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Ocean water contains dissolved salts, mainly sodium chloride (common table salt), brought by rivers.</div>"
    },
    {
      "id": "cg5-mcq-5",
      "question": "<div style='text-align: justify;'>The rhythmic rise and fall of ocean water twice a day is called a:</div>",
      "options": [
        "A):   Wave",
        "B):   Tide",
        "C):   Ocean current",
        "D):   Tsunami"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Tides are the regular, twice-daily rise and fall of sea levels.</div>"
    },
    {
      "id": "cg5-mcq-6",
      "question": "<div style='text-align: justify;'>High tides are helpful because they:</div>",
      "options": [
        "A):   Help in navigation and fishing",
        "B):   Cause coastal erosion",
        "C):   Produce high winds",
        "D):   Trigger earthquakes"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>High tides raise water levels near shores, helping ships enter ports and bringing fish closer.</div>"
    },
    {
      "id": "cg5-mcq-7",
      "question": "<div style='text-align: justify;'>Ocean tides are caused by the strong gravitational attraction of the:</div>",
      "options": [
        "A):   Sun and Moon",
        "B):   Earth's magnetic core",
        "C):   Wind systems",
        "D):   Undersea volcanoes"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The gravitational pull of both the sun and the moon causes tides on Earth.</div>"
    },
    {
      "id": "cg5-mcq-8",
      "question": "<div style='text-align: justify;'>Streams of water flowing constantly on the ocean surface in definite directions are:</div>",
      "options": [
        "A):   Tides",
        "B):   Waves",
        "C):   Ocean currents",
        "D):   Tsunamis"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Ocean currents are like rivers flowing within oceans, influencing regional climates.</div>"
    },
    {
      "id": "cg5-mcq-9",
      "question": "<div style='text-align: justify;'>The Labrador Current is an example of a:</div>",
      "options": [
        "A):   Warm current",
        "B):   Cold current",
        "C):   Mild current",
        "D):   Subsurface current"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Labrador Current is a cold current that flows from polar regions southwards.</div>"
    },
    {
      "id": "cg5-mcq-10",
      "question": "<div style='text-align: justify;'>Giant ocean waves caused by undersea earthquakes or landslides are:</div>",
      "options": [
        "A):   Spring tides",
        "B):   Tsunamis",
        "C):   Neap tides",
        "D):   Drift currents"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Tsunamis are massive, destructive waves generated by sudden seabed movements.</div>"
    },
    {
      "id": "cg5-mcq-11",
      "question": "<div style='text-align: justify;'>About how much of the Earth's surface is covered with water?</div>",
      "options": [
        "A):   29%",
        "B):   50%",
        "C):   90%",
        "D):   71%"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>About 71% of the Earth's surface is covered with water.</div>"
    },
    {
      "id": "cg5-mcq-12",
      "question": "<div style='text-align: justify;'>Rain, snow, sleet and hail falling from the clouds are forms of:</div>",
      "options": [
        "A):   Evaporation",
        "B):   Condensation",
        "C):   Precipitation",
        "D):   Runoff"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Water falling from clouds in any form is called precipitation.</div>"
    },
    {
      "id": "cg5-mcq-13",
      "question": "<div style='text-align: justify;'>Water changing into water vapour due to the sun's heat is called:</div>",
      "options": [
        "A):   Evaporation",
        "B):   Precipitation",
        "C):   Condensation",
        "D):   Runoff"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>In evaporation, the sun's heat changes water into water vapour.</div>"
    },
    {
      "id": "cg5-mcq-14",
      "question": "<div style='text-align: justify;'>Most of the Earth's freshwater is found in:</div>",
      "options": [
        "A):   Rivers",
        "B):   Lakes",
        "C):   Ground water",
        "D):   Ice caps and glaciers"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Ice caps and glaciers hold 2.0% of the Earth's water, the largest freshwater share.</div>"
    },
    {
      "id": "cg5-mcq-15",
      "question": "<div style='text-align: justify;'>Waves are formed when winds scrape across the:</div>",
      "options": [
        "A):   Ocean surface",
        "B):   Ocean floor",
        "C):   Land",
        "D):   Mountains"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Winds blowing over the ocean surface create waves.</div>"
    },
    {
      "id": "cg5-mcq-16",
      "question": "<div style='text-align: justify;'>Warm ocean currents start near the:</div>",
      "options": [
        "A):   North Pole",
        "B):   South Pole",
        "C):   Antarctica",
        "D):   Equator"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Warm currents originate near the equator.</div>"
    },
    {
      "id": "cg5-mcq-17",
      "question": "<div style='text-align: justify;'>Which of these affects the movement of ocean water?</div>",
      "options": [
        "A):   Number of boats",
        "B):   Colour of the sky",
        "C):   Salinity",
        "D):   Size of the fish"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Temperature, winds, the pull of the sun and moon, and salinity move ocean water.</div>"
    },
    {
      "id": "cg5-mcq-18",
      "question": "<div style='text-align: justify;'>Which of these makes the quality of water worse?</div>",
      "options": [
        "A):   Rainfall",
        "B):   Planting trees",
        "C):   Industrial wastes",
        "D):   Snowfall"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Sewage and industrial wastes dumped into water make it dirty.</div>"
    },
    {
      "id": "cg5-mcq-19",
      "question": "<div style='text-align: justify;'>Ground water makes up what share of the Earth's water?</div>",
      "options": [
        "A):   97.3%",
        "B):   2.0%",
        "C):   0.02%",
        "D):   0.68%"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Ground water is only 0.68% of the Earth's water.</div>"
    },
    {
      "id": "cg5-mcq-20",
      "question": "<div style='text-align: justify;'>Which of these affects the height of waves?</div>",
      "options": [
        "A):   Colour of the water",
        "B):   Number of fish",
        "C):   Shape of shells",
        "D):   Wind speed"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Wind speed, wind duration and undersea earthquakes affect wave height.</div>"
    }
  ],
  "summary": []
};
