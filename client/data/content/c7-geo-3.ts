import { ChapterContent } from "../types";

const themeColor = "#DF6759"; // Matches getChapterGradient for c7-geo-3 (Deep Orange)

export const c7Geo3: ChapterContent = {
  "id": "c7-geo-3",
  "number": 3,
  "title": "Our Changing Earth",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #F39C12; color: #FED9AA; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #F39C12; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #F39C12; padding-right: 9px; color: #FED9AA; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #F39C12; font-weight: 700; color: #FED9AA; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(243, 156, 18, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #F39C12; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #F39C12 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(243, 156, 18, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #F39C12 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FED9AA; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FED9AA !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #F39C12 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(243, 156, 18, 0.15); border: 1px solid #F39C12; color: #FED9AA; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(243, 156, 18, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(243, 156, 18, 0.2); color: #FED9AA; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FED9AA; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FED9AA; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #F39C12; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Changing Earth</div><div class=\"pr s\">The Earth's crust is not static. It is constantly changing due to various forces acting upon it.</div><div class=\"pr s\">Tectonic plates move slowly because of the movement of molten magma inside the Earth.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Forces that Shape the Earth</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Endogenic forces:</span> Forces that act in the interior of the Earth. They can cause sudden movements like earthquakes and volcanic eruptions, or slow building movements.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Exogenic forces:</span> Forces that work on the surface of the Earth. They lead to weathering and erosion and create new landforms through deposition.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Volcano and Earthquake</div><div class=\"pr s\">A <span class=\"lb\">volcano</span> is an opening in the Earth's crust through which molten material erupts.</div><div class=\"pr s\"><span class=\"lb\">Focus</span> is the place in the crust where the vibrations of an earthquake begin. <span class=\"lb\">Epicentre</span> is the point on the surface directly above the focus.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 190\"><polygon fill=\"#593833\" stroke=\"#BCAAA4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"14,62 296,62 296,180 14,180\"/><line x1=\"14\" x2=\"296\" y1=\"62\" y2=\"62\" stroke=\"#81C784\" stroke-linecap=\"round\" stroke-width=\"4\"/><ellipse cx=\"130\" cy=\"132\" fill=\"none\" stroke=\"#F9AE40\" stroke-linecap=\"round\" stroke-width=\"1.4\" rx=\"22\" ry=\"16.5\"/><ellipse cx=\"130\" cy=\"132\" fill=\"none\" stroke=\"#F9AE40\" stroke-linecap=\"round\" stroke-width=\"1.4\" rx=\"40\" ry=\"30\"/><ellipse cx=\"130\" cy=\"132\" fill=\"none\" stroke=\"#F9AE40\" stroke-linecap=\"round\" stroke-width=\"1.4\" rx=\"58\" ry=\"43.5\"/><line x1=\"130\" x2=\"130\" y1=\"132\" y2=\"62\" stroke=\"#FFF\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\" stroke-width=\"1.4\"/><circle cx=\"130\" cy=\"132\" r=\"6\" fill=\"#FF5252\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.2\"/><circle cx=\"130\" cy=\"62\" r=\"6\" fill=\"#F39C12\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.2\"/><line x1=\"134\" x2=\"170\" y1=\"57\" y2=\"30\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><text x=\"175\" y=\"35.3\" fill=\"#FED9AA\" font-size=\"15\" font-weight=\"700\">Epicentre</text><line x1=\"137\" x2=\"214\" y1=\"133\" y2=\"133\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><text x=\"219\" y=\"138.3\" fill=\"#FED9AA\" font-size=\"15\" font-weight=\"700\">Focus</text><text x=\"64\" y=\"34.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"600\" text-anchor=\"middle\">Surface</text></svg><div class=\"diagram-caption\">Focus and epicentre of an earthquake</div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Agents of Change</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Agent</th><th>Landforms</th></tr><tr><td>Rivers</td><td>Waterfalls, meanders, ox-bow lakes, flood plains</td></tr><tr><td>Sea waves</td><td>Sea caves, arches, stacks, sea cliffs, beaches</td></tr><tr><td>Glaciers</td><td>Deep valleys, moraines</td></tr><tr><td>Wind</td><td>Mushroom rocks, sand dunes, loess deposits</td></tr></table></div></div>\n</div>",
  "htmlExercises": {
    "c7g3-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #F39C12; color: #FED9AA; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #F39C12; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #F39C12; padding-right: 9px; color: #FED9AA; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #F39C12; font-weight: 700; color: #FED9AA; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(243, 156, 18, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #F39C12; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #F39C12 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(243, 156, 18, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #F39C12 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FED9AA; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FED9AA !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #F39C12 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(243, 156, 18, 0.15); border: 1px solid #F39C12; color: #FED9AA; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(243, 156, 18, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(243, 156, 18, 0.2); color: #FED9AA; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FED9AA; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FED9AA; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #F39C12; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Why do the plates move?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Tectonic plates move slowly because of the continuous circular movement of the molten magma inside the Earth.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Because of the circular movement of molten magma inside the Earth</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) What are exogenic and endogenic forces?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Endogenic forces:</span> forces acting in the interior of the Earth. Examples: earthquakes, volcanoes</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Exogenic forces:</span> forces acting on the surface of the Earth. Examples: wind, rivers, glaciers</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Endogenic forces act in the interior of the Earth. Exogenic forces act on its surface.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) What is erosion?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Erosion is the wearing away of landscapes by natural agents like water, wind and ice.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The wearing away of landscapes by water, wind and ice</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) How are flood plains formed?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>When a river overflows, it deposits layers of fine soil and sediments along its banks.</span></div><div class=\"li\"><span>2.</span><span>These layers form flat and highly fertile flood plains.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">A river overflows and deposits layers of fine soil and sediments along its banks.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) What are sand dunes?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">In deserts, wind lifts and deposits sand in low, hill-like structures. These are called sand dunes.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Low, hill-like structures of sand deposited by wind in deserts</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) How are beaches formed?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Sea waves deposit sand, gravel and sediments along the shores to form beaches.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Sea waves deposit sand, gravel and sediments along the shores.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vii) What are ox-bow lakes?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>A river forms large twists called meanders.</span></div><div class=\"li\"><span>2.</span><span>Over time, erosion and deposition cut off the meander loop from the main river.</span></div><div class=\"li\"><span>3.</span><span>This forms a crescent-shaped ox-bow lake.</span></div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 170\"><path fill=\"none\" stroke=\"#BBDEFB\" stroke-linecap=\"round\" stroke-width=\"17\" d=\"M14 128c46 0 56-16 96-12s60 10 90 0c40-12 60 4 96 0\"/><path fill=\"none\" stroke=\"#1E88E5\" stroke-linecap=\"round\" stroke-width=\"14\" d=\"M14 128c46 0 56-16 96-12s60 10 90 0c40-12 60 4 96 0\"/><path fill=\"none\" stroke=\"#BBDEFB\" stroke-linecap=\"round\" stroke-width=\"15\" d=\"M110 88c-26-14-18-54 30-56s58 40 32 56\"/><path fill=\"none\" stroke=\"#1E88E5\" stroke-linecap=\"round\" stroke-width=\"12\" d=\"M110 88c-26-14-18-54 30-56s58 40 32 56\"/><line x1=\"190\" x2=\"218\" y1=\"52\" y2=\"40\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><text x=\"223\" y=\"45.3\" fill=\"#FED9AA\" font-size=\"15\" font-weight=\"700\">Ox-bow</text><text x=\"242\" y=\"63.3\" fill=\"#FED9AA\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">lake</text><line x1=\"70\" x2=\"84\" y1=\"122\" y2=\"150\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><text x=\"89\" y=\"155.3\" fill=\"#FED9AA\" font-size=\"15\" font-weight=\"700\">River</text></svg><div class=\"diagram-caption\">Ox-bow lake cut off from the river</div></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">A crescent-shaped lake formed when a meander loop is cut off from the main river</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Tick the correct answer:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Which is not an erosional feature of sea waves?</div><div class=\"opt\">(a) Cliff</div><div class=\"opt\">(b) Beach</div><div class=\"opt\">(c) Sea cave</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">A beach is formed by deposition.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Beach</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) The depositional feature of a glacier is:</div><div class=\"opt\">(a) Flood plain</div><div class=\"opt\">(b) Beach</div><div class=\"opt\">(c) Moraine</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Glaciers deposit rocks, sand and silt to form moraines.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(c) Moraine</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Which is caused by the sudden movements of the earth?</div><div class=\"opt\">(a) Volcano</div><div class=\"opt\">(b) Folding</div><div class=\"opt\">(c) Flood plain</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Volcanoes and earthquakes are caused by sudden movements.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Volcano</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Mushroom rocks are found in:</div><div class=\"opt\">(a) Deserts</div><div class=\"opt\">(b) River valleys</div><div class=\"opt\">(c) Glaciers</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">They are formed by the work of wind in deserts.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Deserts</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) Ox bow lakes are found in:</div><div class=\"opt\">(a) Glaciers</div><div class=\"opt\">(b) River valleys</div><div class=\"opt\">(c) Deserts</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">They are formed when a river loop is cut off.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) River valleys</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Match the following:</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Column B</th></tr><tr><td><span class=\"nb\">(i) Glacier</span></td><td>(a) Sea shore</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Meanders</span></td><td>(b) Hard bed rock</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Beach</span></td><td>(c) River of ice</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Sand dunes</span></td><td>(d) Rivers</td></tr><tr><td><span class=\"nb\">(v) Waterfall</span></td><td>(e) Vibrations of earth</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(vi)</span> Earthquake</span></td><td>(f) Deserts</td></tr></table></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Answer</th></tr><tr><td><span class=\"nb\">(i) Glacier</span></td><td>(c) River of ice</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Meanders</span></td><td>(d) Rivers</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Beach</span></td><td>(a) Sea shore</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Sand dunes</span></td><td>(f) Deserts</td></tr><tr><td><span class=\"nb\">(v) Waterfall</span></td><td>(b) Hard bed rock</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(vi)</span> Earthquake</span></td><td>(e) Vibrations of earth</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(i) – (c), <span class=\"nb\">(ii)</span> – (d), <span class=\"nb\">(iii)</span> – (a), <span class=\"nb\">(iv)</span> – (f), (v) – (b), <span class=\"nb\"><span class=\"nb\">(vi)</span> – (e)</span></span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Give reasons:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Some rocks have a shape of a mushroom:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>In deserts, winds erode the lower part of a rock more than the upper part.</span></div><div class=\"li\"><span>2.</span><span>This creates a rock with a narrow base and a wide top, which looks like a mushroom.</span></div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 168\"><path fill=\"#CF9459\" stroke=\"#F4C9A8\" stroke-linecap=\"round\" stroke-width=\"1.2\" d=\"M10 150q70-12 145-2t145-2v14H10Z\"/><path fill=\"#A1887F\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.6\" d=\"M136 150c6-30 8-44 2-62-26 2-46-10-42-30 8-26 54-36 86-28 32 6 42 36 24 50-12 8-24 8-32 8-6 18-4 34 4 62Z\"/><line x1=\"206\" x2=\"232\" y1=\"56\" y2=\"44\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><text x=\"237\" y=\"49.3\" fill=\"#FED9AA\" font-size=\"15\" font-weight=\"700\">Wide top</text><line x1=\"172\" x2=\"206\" y1=\"116\" y2=\"112\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><text x=\"212\" y=\"117.3\" fill=\"#FED9AA\" font-size=\"15\" font-weight=\"700\">Narrow base</text></svg><div class=\"diagram-caption\">Mushroom rock</div></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Winds erode the lower part of a rock more than the upper part.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Flood plains are very fertile:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>When a river floods, it deposits a layer of fine soil and mineral-rich sediments along its banks.</span></div><div class=\"li\"><span>2.</span><span>This makes the flood plains highly fertile for farming.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Rivers deposit fine soil and mineral-rich sediments on them.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Sea caves are turned into stacks:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Sea waves erode hollow caves in rocks.</span></div><div class=\"li\"><span>2.</span><span>Over time, only the roof of the cave remains. This forms sea arches.</span></div><div class=\"li\"><span>3.</span><span>Finally, the roof collapses under wave action. Only vertical side walls called stacks are left.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Waves turn caves into arches. When the roof collapses, only the side walls <span class=\"nb\">(stacks)</span> are left.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Buildings collapse due to earthquakes:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Earthquakes cause violent ground vibrations that shake the foundations of buildings.</span></div><div class=\"li\"><span>2.</span><span>Weak structures cannot withstand these sudden shakes and collapse.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Violent ground vibrations shake the foundations, and weak structures collapse.</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we explore tectonic movements, exogenic and endogenic forces, and natural landscape features.",
  "definitions": [],
  "keyPoints": [],
  "formulas": [],
  "crux": [],
  "exercises": [
    {
      "id": "c7g3-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg3-mcq-1",
      "question": "<div style='text-align: justify;'>Tectonic plates move because of the movement of:</div>",
      "options": [
        "A):   Air currents",
        "B):   Molten magma",
        "C):   River water",
        "D):   Ocean waves"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The plates move because molten magma inside the Earth flows in a circular way.</div>"
    },
    {
      "id": "cg3-mcq-2",
      "question": "<div style='text-align: justify;'>Forces acting in the interior of the Earth are called:</div>",
      "options": [
        "A):   Exogenic forces",
        "B):   Endogenic forces",
        "C):   Surface forces",
        "D):   Atmospheric forces"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Endogenic forces originate deep inside the Earth and cause events like volcanoes and earthquakes.</div>"
    },
    {
      "id": "cg3-mcq-3",
      "question": "<div style='text-align: justify;'>Sudden movements of the Earth like earthquakes and volcanoes are caused by:</div>",
      "options": [
        "A):   Exogenic forces",
        "B):   Endogenic forces",
        "C):   Gravitational forces",
        "D):   Solar forces"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Internal endogenic forces can release sudden energy, leading to earthquakes.</div>"
    },
    {
      "id": "cg3-mcq-4",
      "question": "<div style='text-align: justify;'>An opening in the Earth's crust through which molten material erupts is a:</div>",
      "options": [
        "A):   Meander",
        "B):   Volcano",
        "C):   Glacier",
        "D):   Sand dune"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>A volcano is a vent or opening in the crust from which lava, ash, and gases erupt.</div>"
    },
    {
      "id": "cg3-mcq-5",
      "question": "<div style='text-align: justify;'>The place in the Earth's crust where earthquake vibrations begin is called the:</div>",
      "options": [
        "A):   Epicentre",
        "B):   Focus",
        "C):   Crater",
        "D):   Cliff"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The focus is the exact point underground where the earthquake originates.</div>"
    },
    {
      "id": "cg3-mcq-6",
      "question": "<div style='text-align: justify;'>The point on the Earth's surface directly above the focus is called the:</div>",
      "options": [
        "A):   Epicentre",
        "B):   Vent",
        "C):   Core",
        "D):   Delta"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The epicentre is on the surface directly above the focus, experiencing the strongest shaking.</div>"
    },
    {
      "id": "cg3-mcq-7",
      "question": "<div style='text-align: justify;'>Mushroom rocks are typically found in:</div>",
      "options": [
        "A):   River valleys",
        "B):   Glaciers",
        "C):   Deserts",
        "D):   Ocean beds"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>In deserts, wind erodes the lower parts of rocks faster than the tops, forming a mushroom shape.</div>"
    },
    {
      "id": "cg3-mcq-8",
      "question": "<div style='text-align: justify;'>A crescent-shaped lake cut off from a looping river is called an:</div>",
      "options": [
        "A):   Ox-bow lake",
        "B):   Glacier lake",
        "C):   Salt lake",
        "D):   Lagoon"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Ox-bow lakes are formed when meander loops are cut off from the main river flow.</div>"
    },
    {
      "id": "cg3-mcq-9",
      "question": "<div style='text-align: justify;'>The depositional feature of a glacier is a:</div>",
      "options": [
        "A):   Flood plain",
        "B):   Beach",
        "C):   Moraine",
        "D):   Sand dune"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Glaciers deposit rocks, sand, and silt to form ridges called moraines.</div>"
    },
    {
      "id": "cg3-mcq-10",
      "question": "<div style='text-align: justify;'>Low, hill-like structures of sand deposited by wind in deserts are:</div>",
      "options": [
        "A):   Moraines",
        "B):   Sand dunes",
        "C):   Beaches",
        "D):   Cliffs"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Sand dunes are depositional features created by wind in desert environments.</div>"
    },
    {
      "id": "cg3-mcq-11",
      "question": "<div style='text-align: justify;'>Forces that act on the surface of the Earth are called:</div>",
      "options": [
        "A):   Exogenic forces",
        "B):   Endogenic forces",
        "C):   Magnetic forces",
        "D):   Internal forces"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Exogenic forces work on the surface of the Earth.</div>"
    },
    {
      "id": "cg3-mcq-12",
      "question": "<div style='text-align: justify;'>The wearing away of the landscape by water, wind and ice is called:</div>",
      "options": [
        "A):   Deposition",
        "B):   Folding",
        "C):   Erosion",
        "D):   Eruption"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Erosion is the wearing away of land by water, wind and ice.</div>"
    },
    {
      "id": "cg3-mcq-13",
      "question": "<div style='text-align: justify;'>A glacier is a “river” of:</div>",
      "options": [
        "A):   Sand",
        "B):   Water",
        "C):   Mud",
        "D):   Ice"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Glaciers are rivers of ice.</div>"
    },
    {
      "id": "cg3-mcq-14",
      "question": "<div style='text-align: justify;'>A waterfall is formed when a river falls over a:</div>",
      "options": [
        "A):   Soft sand bed",
        "B):   Beach",
        "C):   Moraine",
        "D):   Hard bed rock"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>A river falling over hard bed rock forms a waterfall.</div>"
    },
    {
      "id": "cg3-mcq-15",
      "question": "<div style='text-align: justify;'>Large bends or twists in a river are called:</div>",
      "options": [
        "A):   Meanders",
        "B):   Stacks",
        "C):   Arches",
        "D):   Dunes"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>A river in the plains makes large bends called meanders.</div>"
    },
    {
      "id": "cg3-mcq-16",
      "question": "<div style='text-align: justify;'>Flat, fertile land formed by river deposits along its banks is a:</div>",
      "options": [
        "A):   Beach",
        "B):   Sea cliff",
        "C):   Flood plain",
        "D):   Moraine"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>A flooding river deposits fine soil on its banks, forming a flood plain.</div>"
    },
    {
      "id": "cg3-mcq-17",
      "question": "<div style='text-align: justify;'>Beaches are formed by the deposition of:</div>",
      "options": [
        "A):   Glaciers",
        "B):   Wind",
        "C):   Rivers",
        "D):   Sea waves"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Sea waves deposit sand and gravel along the shore to form beaches.</div>"
    },
    {
      "id": "cg3-mcq-18",
      "question": "<div style='text-align: justify;'>When the roof of a sea arch collapses, the side walls left standing are:</div>",
      "options": [
        "A):   Stacks",
        "B):   Caves",
        "C):   Dunes",
        "D):   Meanders"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Only the wall-like stacks remain after the arch roof falls.</div>"
    },
    {
      "id": "cg3-mcq-19",
      "question": "<div style='text-align: justify;'>Loess deposits are formed by the work of:</div>",
      "options": [
        "A):   Sea waves",
        "B):   Glaciers",
        "C):   Wind",
        "D):   Rivers"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Wind carries fine sand far away and deposits it as loess.</div>"
    },
    {
      "id": "cg3-mcq-20",
      "question": "<div style='text-align: justify;'>Glaciers erode the land to form:</div>",
      "options": [
        "A):   Sand dunes",
        "B):   Beaches",
        "C):   Mushroom rocks",
        "D):   Deep valleys"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Moving glaciers carve deep valleys in the mountains.</div>"
    }
  ],
  "summary": []
};
