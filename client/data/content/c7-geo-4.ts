import { ChapterContent } from "../types";

const themeColor = "#C5E1A5"; // Matches getChapterGradient for c7-geo-4 (Very Light Green)

export const c7Geo4: ChapterContent = {
  "id": "c7-geo-4",
  "number": 4,
  "title": "Air",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00C9A7; color: #C1EEDC; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00C9A7; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00C9A7; padding-right: 9px; color: #C1EEDC; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00C9A7; font-weight: 700; color: #C1EEDC; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(4, 36, 28, 0.75); border: 1.5px solid rgba(0, 201, 167, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00C9A7; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00C9A7 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 201, 167, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00C9A7 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #C1EEDC; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #C1EEDC !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00C9A7 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 201, 167, 0.15); border: 1px solid #00C9A7; color: #C1EEDC; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 201, 167, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 201, 167, 0.2); color: #C1EEDC; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #C1EEDC; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #C1EEDC; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00C9A7; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Atmosphere</div><div class=\"pr s\">Our Earth is surrounded by a huge blanket of air called the <span class=\"lb\">atmosphere</span>. It provides us with the air we breathe and protects us from the harmful rays of the sun.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Composition of the Atmosphere</div><div class=\"pr s\">The atmosphere is a mixture of many gases.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 186\"><path fill=\"#42A5F5\" stroke=\"#1E1E2E\" stroke-linecap=\"round\" stroke-width=\"1.4\" d=\"M94 92V14a78 78 0 1 1-76.6 63.4Z\"/><path fill=\"#66BB6A\" stroke=\"#1E1E2E\" stroke-linecap=\"round\" stroke-width=\"1.4\" d=\"M94 92 17.4 77.4a78 78 0 0 1 71.7-63.2Z\"/><path fill=\"#FFCA28\" stroke=\"#1E1E2E\" stroke-linecap=\"round\" stroke-width=\"1.4\" d=\"m94 92-4.9-77.8A78 78 0 0 1 94 14Z\"/><polygon fill=\"#42A5F5\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"190,53 204,53 204,67 190,67\"/><text x=\"210\" y=\"64.7\" fill=\"#C1EEDC\" font-size=\"13.5\" font-weight=\"700\">Nitrogen 78%</text><polygon fill=\"#66BB6A\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"190,87 204,87 204,101 190,101\"/><text x=\"210\" y=\"98.7\" fill=\"#C1EEDC\" font-size=\"13.5\" font-weight=\"700\">Oxygen 21%</text><polygon fill=\"#FFCA28\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"190,121 204,121 204,135 190,135\"/><text x=\"210\" y=\"132.7\" fill=\"#C1EEDC\" font-size=\"13.5\" font-weight=\"700\">Others 1%</text></svg><div class=\"diagram-caption\">Composition of the atmosphere</div></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Nitrogen <span class=\"nb\">(78%):</span></span> The most plentiful gas. It is essential for plants. They use it with the help of soil bacteria.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Oxygen <span class=\"nb\">(21%):</span></span> The second most plentiful gas. Humans and animals breathe it.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Carbon dioxide <span class=\"nb\">(0.03%):</span></span> An important greenhouse gas. It traps the heat radiated from the Earth and creates a greenhouse effect.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Argon <span class=\"nb\">(0.93%)</span> and others <span class=\"nb\">(0.04%):</span></span> Helium, ozone, hydrogen, etc.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Layers of the Atmosphere</div><div class=\"pr s\">The atmosphere is divided into five layers, starting from the Earth's surface.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 264\"><polygon fill=\"#1A237E\" stroke=\"#BBDEFB\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"10,10 300,10 300,55 10,55\"/><text x=\"22\" y=\"38.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\">Exosphere</text><text x=\"288\" y=\"37.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"600\" text-anchor=\"end\">above 400 km</text><polygon fill=\"#283593\" stroke=\"#BBDEFB\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"10,55 300,55 300,100 10,100\"/><text x=\"22\" y=\"83.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\">Thermosphere</text><text x=\"288\" y=\"82.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"600\" text-anchor=\"end\">80–400 km</text><polygon fill=\"#1657A6\" stroke=\"#BBDEFB\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"10,100 300,100 300,145 10,145\"/><text x=\"22\" y=\"128.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\">Mesosphere</text><text x=\"288\" y=\"127.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"600\" text-anchor=\"end\">50–80 km</text><polygon fill=\"#1B72C4\" stroke=\"#BBDEFB\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"10,145 300,145 300,190 10,190\"/><text x=\"22\" y=\"173.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\">Stratosphere</text><text x=\"288\" y=\"172.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"600\" text-anchor=\"end\">13–50 km</text><polygon fill=\"#2F82CC\" stroke=\"#BBDEFB\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"10,190 300,190 300,235 10,235\"/><text x=\"22\" y=\"218.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\">Troposphere</text><text x=\"288\" y=\"217.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"600\" text-anchor=\"end\">0–13 km</text><polygon fill=\"#33691E\" stroke=\"#AED581\" stroke-linecap=\"round\" stroke-linejoin=\"round\" points=\"10,235 300,235 300,255 10,255\"/><text x=\"155\" y=\"249.7\" fill=\"#FFF\" font-size=\"13.5\" font-weight=\"700\" text-anchor=\"middle\">Earth&apos;s surface</text></svg><div class=\"diagram-caption\">Layers of the atmosphere (not to scale)</div></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Troposphere:</span> The lowest and most important layer (average height 13 km). Almost all weather phenomena like rain, fog and hailstorms occur here.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Stratosphere:</span> Extends up to 50 km. It is free from clouds and weather, so it is ideal for flying aeroplanes. It contains the protective <span class=\"lb\">ozone layer</span>.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Mesosphere:</span> Extends up to 80 km. Meteorites burn up in this layer on entering from space.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Thermosphere:</span> Extends between 80 and 400 km. The <span class=\"lb\">ionosphere</span> is a part of it and helps in radio transmission.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Exosphere:</span> The uppermost layer with very thin air. Light gases like helium and hydrogen float into space from here.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Weather, Wind and Rainfall</div><div class=\"pr s\"><span class=\"lb\">Weather</span> is the hour-to-hour or day-to-day condition of the atmosphere.</div><div class=\"pr s\"><span class=\"lb\">Wind</span> is the horizontal movement of air from high-pressure areas to low-pressure areas.</div><div class=\"pr s\"><span class=\"lb\">Humidity</span> is the moisture present in the air.</div><div class=\"pr s\">Rainfall is of three types: convective, orographic and cyclonic.</div></div>\n</div>",
  "htmlExercises": {
    "c7g4-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00C9A7; color: #C1EEDC; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00C9A7; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00C9A7; padding-right: 9px; color: #C1EEDC; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00C9A7; font-weight: 700; color: #C1EEDC; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(4, 36, 28, 0.75); border: 1.5px solid rgba(0, 201, 167, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00C9A7; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00C9A7 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 201, 167, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00C9A7 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #C1EEDC; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #C1EEDC !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00C9A7 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 201, 167, 0.15); border: 1px solid #00C9A7; color: #C1EEDC; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 201, 167, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 201, 167, 0.2); color: #C1EEDC; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #C1EEDC; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #C1EEDC; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00C9A7; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) What is atmosphere?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The huge blanket of air surrounding the Earth is called the atmosphere.</span></div><div class=\"li\"><span>2.</span><span>It protects us from harmful sun rays and provides the air we breathe.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The huge blanket of air surrounding the Earth</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Which two gases make the bulk of the atmosphere?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Nitrogen <span class=\"nb\">(78%)</span></span></div><div class=\"li\"><span>2.</span><span>Oxygen <span class=\"nb\">(21%)</span></span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Nitrogen and oxygen</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Which gas creates green house effect in the atmosphere?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Carbon dioxide <span class=\"nb\">(CO₂)</span> creates the greenhouse effect by trapping the heat radiated from the Earth's surface.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Carbon dioxide</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) What is weather?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Weather is the hour-to-hour or day-to-day condition of the atmosphere. It can change rapidly.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The hour-to-hour or day-to-day condition of the atmosphere</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) Name three types of rainfall.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Convective rainfall</span></div><div class=\"li\"><span>2.</span><span>Orographic <span class=\"nb\">(relief)</span> rainfall</span></div><div class=\"li\"><span>3.</span><span>Cyclonic rainfall</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Convective, orographic and cyclonic rainfall</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) What is air pressure?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Air pressure is the pressure exerted by the weight of air on the surface of the Earth.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The pressure exerted by the weight of air on the Earth's surface</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Tick the correct answer:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Which of the following gases protects us from harmful sun rays?</div><div class=\"opt\">(a) Carbon dioxide</div><div class=\"opt\">(b) Nitrogen</div><div class=\"opt\">(c) Ozone</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The ozone layer in the stratosphere protects us from harmful rays.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(c) Ozone</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) The most important layer of the atmosphere is:</div><div class=\"opt\">(a) Troposphere</div><div class=\"opt\">(b) Thermosphere</div><div class=\"opt\">(c) Mesosphere</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The air we breathe is here, and almost all weather phenomena occur here.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Troposphere</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Which of the following layers of the atmosphere is free from clouds?</div><div class=\"opt\">(a) Troposphere</div><div class=\"opt\">(b) Stratosphere</div><div class=\"opt\">(c) Mesosphere</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The stratosphere is free from clouds and weather, so it is ideal for flying aeroplanes.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Stratosphere</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) As we go up the layers of the atmosphere, the pressure:</div><div class=\"opt\">(a) Increases</div><div class=\"opt\">(b) Decreases</div><div class=\"opt\">(c) Remains the same</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The air becomes thinner as we go up. So, its weight and pressure become less.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Decreases</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) When precipitation comes down to the earth in the liquid form, it is called:</div><div class=\"opt\">(a) Cloud</div><div class=\"opt\">(b) Rain</div><div class=\"opt\">(c) Snow</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Snow is a solid form. Rain is the liquid form of precipitation.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Rain</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Match the following:</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Column B</th></tr><tr><td><span class=\"nb\">(i) Trade Winds</span></td><td>(a) Horizontal movement of Air</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Loo</span></td><td>(b) Seasonal wind</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Monsoon</span></td><td>(c) Permanent wind</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Wind</span></td><td>(d) Local wind</td></tr></table></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Answer</th></tr><tr><td><span class=\"nb\">(i) Trade Winds</span></td><td>(c) Permanent wind</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Loo</span></td><td>(d) Local wind</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Monsoon</span></td><td>(b) Seasonal wind</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Wind</span></td><td>(a) Horizontal movement of Air</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(i) – (c), <span class=\"nb\">(ii)</span> – (d), <span class=\"nb\">(iii)</span> – (b), <span class=\"nb\"><span class=\"nb\">(iv)</span> – (a)</span></span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Give reasons:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Wet clothes take longer time to dry on a humid day:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>On a humid day, the air is already full of moisture.</span></div><div class=\"li\"><span>2.</span><span>So, the rate of evaporation decreases and wet clothes take longer to dry.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The air is full of moisture, so evaporation is slow.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Amount of insolation decreases from equator towards poles:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Sun rays fall vertically on the equator and heat a small area intensely.</span></div><div class=\"li\"><span>2.</span><span>Towards the poles, the rays become slanted and spread over a larger area.</span></div><div class=\"li\"><span>3.</span><span>So, the temperature and insolation decrease.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Sun rays are vertical at the equator but slanted and spread over a larger area towards the poles.</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we explore the composition of air, layers of the atmosphere, weather, climate, and rainfall.",
  "definitions": [],
  "keyPoints": [],
  "formulas": [],
  "crux": [],
  "exercises": [
    {
      "id": "c7g4-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg4-mcq-1",
      "question": "<div style='text-align: justify;'>Which is the most plentiful gas in our atmosphere?</div>",
      "options": [
        "A):   Oxygen",
        "B):   Carbon dioxide",
        "C):   Nitrogen",
        "D):   Argon"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Nitrogen makes up 78% of the atmosphere, making it the most abundant gas.</div>"
    },
    {
      "id": "cg4-mcq-2",
      "question": "<div style='text-align: justify;'>Which gas is breathed in by humans and animals for survival?</div>",
      "options": [
        "A):   Nitrogen",
        "B):   Oxygen",
        "C):   Carbon dioxide",
        "D):   Helium"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Oxygen (21% of atmosphere) is essential for respiration in humans and animals.</div>"
    },
    {
      "id": "cg4-mcq-3",
      "question": "<div style='text-align: justify;'>Green plants use which gas from the atmosphere to make their food?</div>",
      "options": [
        "A):   Oxygen",
        "B):   Nitrogen",
        "C):   Carbon dioxide",
        "D):   Argon"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Plants absorb carbon dioxide to perform photosynthesis and release oxygen.</div>"
    },
    {
      "id": "cg4-mcq-4",
      "question": "<div style='text-align: justify;'>The lowest and most important layer where we live and where weather occurs is the:</div>",
      "options": [
        "A):   Stratosphere",
        "B):   Troposphere",
        "C):   Mesosphere",
        "D):   Thermosphere"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Troposphere extends up to 13 km on average. All weather changes occur here.</div>"
    },
    {
      "id": "cg4-mcq-5",
      "question": "<div style='text-align: justify;'>Which layer is ideal for flying aeroplanes because it is free of clouds and weather?</div>",
      "options": [
        "A):   Troposphere",
        "B):   Stratosphere",
        "C):   Mesosphere",
        "D):   Exosphere"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Stratosphere lies above the troposphere, containing no clouds or turbulent weather.</div>"
    },
    {
      "id": "cg4-mcq-6",
      "question": "<div style='text-align: justify;'>In which layer of the atmosphere do meteorites burn up?</div>",
      "options": [
        "A):   Troposphere",
        "B):   Stratosphere",
        "C):   Mesosphere",
        "D):   Thermosphere"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The mesosphere (extending to 80 km) creates high friction, burning up incoming meteorites.</div>"
    },
    {
      "id": "cg4-mcq-7",
      "question": "<div style='text-align: justify;'>The hour-to-hour or day-to-day condition of the atmosphere is called:</div>",
      "options": [
        "A):   Climate",
        "B):   Weather",
        "C):   Season",
        "D):   Humidity"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Weather describes the short-term state of the atmosphere, which can change quickly.</div>"
    },
    {
      "id": "cg4-mcq-8",
      "question": "<div style='text-align: justify;'>The horizontal movement of air from high-pressure areas to low-pressure areas is:</div>",
      "options": [
        "A):   Wind",
        "B):   Tide",
        "C):   Wave",
        "D):   Current"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Wind is the horizontal flow of air driven by atmospheric pressure differences.</div>"
    },
    {
      "id": "cg4-mcq-9",
      "question": "<div style='text-align: justify;'>An example of a local hot and dry wind in northern India is the:</div>",
      "options": [
        "A):   Monsoon",
        "B):   Trade wind",
        "C):   Loo",
        "D):   Westerly"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The Loo is a strong, dusty, hot summer wind that blows across northern India.</div>"
    },
    {
      "id": "cg4-mcq-10",
      "question": "<div style='text-align: justify;'>The measure of water vapour or moisture present in the air is:</div>",
      "options": [
        "A):   Temperature",
        "B):   Pressure",
        "C):   Humidity",
        "D):   Insolation"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Humidity represents the amount of water vapour present in the atmosphere.</div>"
    },
    {
      "id": "cg4-mcq-11",
      "question": "<div style='text-align: justify;'>What percentage of the atmosphere is oxygen?</div>",
      "options": [
        "A):   21%",
        "B):   78%",
        "C):   0.03%",
        "D):   0.93%"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Oxygen makes up 21% of the atmosphere.</div>"
    },
    {
      "id": "cg4-mcq-12",
      "question": "<div style='text-align: justify;'>The protective ozone layer is found in the:</div>",
      "options": [
        "A):   Troposphere",
        "B):   Mesosphere",
        "C):   Exosphere",
        "D):   Stratosphere"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The ozone layer lies in the stratosphere.</div>"
    },
    {
      "id": "cg4-mcq-13",
      "question": "<div style='text-align: justify;'>Which gas traps the heat radiated from the Earth and causes the greenhouse effect?</div>",
      "options": [
        "A):   Nitrogen",
        "B):   Oxygen",
        "C):   Helium",
        "D):   Carbon dioxide"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Carbon dioxide traps the Earth's heat, causing the greenhouse effect.</div>"
    },
    {
      "id": "cg4-mcq-14",
      "question": "<div style='text-align: justify;'>The ionosphere, which helps in radio transmission, is a part of the:</div>",
      "options": [
        "A):   Thermosphere",
        "B):   Troposphere",
        "C):   Stratosphere",
        "D):   Mesosphere"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The ionosphere is a part of the thermosphere.</div>"
    },
    {
      "id": "cg4-mcq-15",
      "question": "<div style='text-align: justify;'>The uppermost layer of the atmosphere is the:</div>",
      "options": [
        "A):   Mesosphere",
        "B):   Exosphere",
        "C):   Stratosphere",
        "D):   Troposphere"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The exosphere is the top layer, with very thin air.</div>"
    },
    {
      "id": "cg4-mcq-16",
      "question": "<div style='text-align: justify;'>The pressure exerted by the weight of air on the Earth's surface is:</div>",
      "options": [
        "A):   Humidity",
        "B):   Wind",
        "C):   Weather",
        "D):   Air pressure"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The weight of air pressing on the Earth's surface is air pressure.</div>"
    },
    {
      "id": "cg4-mcq-17",
      "question": "<div style='text-align: justify;'>As we go up in the atmosphere, the air pressure:</div>",
      "options": [
        "A):   Decreases",
        "B):   Increases",
        "C):   Remains the same",
        "D):   Doubles"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Air gets thinner higher up, so air pressure decreases.</div>"
    },
    {
      "id": "cg4-mcq-18",
      "question": "<div style='text-align: justify;'>The monsoon is an example of a:</div>",
      "options": [
        "A):   Seasonal wind",
        "B):   Permanent wind",
        "C):   Local wind",
        "D):   Cyclone"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The monsoon changes direction with the season, so it is a seasonal wind.</div>"
    },
    {
      "id": "cg4-mcq-19",
      "question": "<div style='text-align: justify;'>Which of these is NOT a type of rainfall?</div>",
      "options": [
        "A):   Convective",
        "B):   Orographic",
        "C):   Cyclonic",
        "D):   Tidal"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The three types of rainfall are convective, orographic and cyclonic.</div>"
    },
    {
      "id": "cg4-mcq-20",
      "question": "<div style='text-align: justify;'>Insolation is the highest at the:</div>",
      "options": [
        "A):   North Pole",
        "B):   South Pole",
        "C):   Arctic Circle",
        "D):   Equator"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Sun rays fall vertically at the equator, so insolation is highest there.</div>"
    }
  ],
  "summary": []
};
