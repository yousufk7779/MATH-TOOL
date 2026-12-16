import { ChapterContent } from "../types";

const themeColor = "#00FFFF"; // Matches getChapterGradient for c7-geo-6 (Cyan)

export const c7Geo6: ChapterContent = {
  "id": "c7-geo-6",
  "number": 6,
  "title": "Human Environment Interactions - The Tropical and the Subtropical Region",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FFD54F; color: #FEEED6; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FFD54F; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FFD54F; padding-right: 9px; color: #FEEED6; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FFD54F; font-weight: 700; color: #FEEED6; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 213, 79, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FFD54F; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FFD54F !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 213, 79, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FFD54F !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FEEED6; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FEEED6 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FFD54F !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 213, 79, 0.15); border: 1px solid #FFD54F; color: #FEEED6; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 213, 79, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 213, 79, 0.2); color: #FEEED6; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FEEED6; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FEEED6; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FFD54F; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Two Regions</div><div class=\"pr\">This chapter explores the relationship between humans and their environment in two regions. They are the tropical <span class=\"lb\">Amazon Basin</span> and the subtropical <span class=\"lb\">Ganga-Brahmaputra Basin</span>.</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Point</th><th>Amazon Basin</th><th>Ganga-Brahmaputra Basin</th></tr><tr><td>Zone</td><td>Tropical</td><td>Subtropical</td></tr><tr><td>Location</td><td>Equatorial region of South America</td><td>Indian subcontinent</td></tr><tr><td>Main food crop</td><td>Manioc</td><td>Paddy <span class=\"nb\">(rice)</span></td></tr><tr><td>Cash crops</td><td>Cocoa and coffee</td><td>Sugarcane and jute</td></tr></table></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Life in the Amazon Basin</div><div class=\"pr\">The Amazon Basin is located in the equatorial region of South America. It has a hot and wet climate throughout the year. It supports the largest rainforest in the world, the <span class=\"lb\">Amazon Rainforest</span>.</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Flora and fauna:</span> It has extremely rich biodiversity. There are birds like toucans and hummingbirds, and unique animals and fish like the flesh-eating piranha.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">People:</span> They grow crops like tapioca, pineapple and sweet potato. <span class=\"lb\">Manioc <span class=\"nb\">(cassava)</span></span> is their staple food. Cash crops like cocoa and coffee are also grown.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Houses:</span> Many houses <span class=\"nb\">(<span class=\"lb\">maloca</span>)</span> have steep slanting roofs to drain heavy rain.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Life in the Ganga-Brahmaputra Basin</div><div class=\"pr s\">This basin is formed by the tributaries of the Ganga and Brahmaputra rivers in the Indian subcontinent. It lies in the subtropical zone.</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Agriculture:</span> Paddy <span class=\"nb\">(rice)</span> is the main crop. It is grown in areas of high rainfall and fertile alluvial soil. Other crops include wheat, maize, sorghum, gram and millets. Cash crops like sugarcane and jute are also grown.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Wildlife:</span> The basin has varied wildlife. There are elephants, tigers, deer, and the famous one-horned rhinoceros in the Brahmaputra plain.</span></div></div>\n</div>",
  "htmlExercises": {
    "c7g6-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FFD54F; color: #FEEED6; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FFD54F; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FFD54F; padding-right: 9px; color: #FEEED6; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FFD54F; font-weight: 700; color: #FEEED6; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 213, 79, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FFD54F; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FFD54F !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 213, 79, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FFD54F !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FEEED6; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FEEED6 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FFD54F !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 213, 79, 0.15); border: 1px solid #FFD54F; color: #FEEED6; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 213, 79, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 213, 79, 0.2); color: #FEEED6; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FEEED6; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FEEED6; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FFD54F; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Name the continent in which the Amazon Basin is located.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The Amazon Basin is located in South America.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">South America</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) What are the crops grown by the people of the Amazon Basin.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The people of the Amazon Basin grow:</div><div class=\"li\"><span>1.</span><span>Tapioca</span></div><div class=\"li\"><span>2.</span><span>Pineapple</span></div><div class=\"li\"><span>3.</span><span>Sweet potato</span></div><div class=\"li\"><span>4.</span><span>Cassava <span class=\"nb\">(manioc)</span></span></div><div class=\"li\"><span>5.</span><span>Coffee</span></div><div class=\"li\"><span>6.</span><span>Cocoa</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Tapioca, pineapple, sweet potato, cassava <span class=\"nb\">(manioc),</span> coffee and cocoa</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Name the birds that you are likely to find in the rainforests of the Amazon.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Toucans</span></div><div class=\"li\"><span>2.</span><span>Hummingbirds</span></div><div class=\"li\"><span>3.</span><span>Birds of paradise</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Toucans, hummingbirds and birds of paradise</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) What are the major cities located on the River Ganga.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Haridwar</span></div><div class=\"li\"><span>2.</span><span>Kanpur</span></div><div class=\"li\"><span>3.</span><span>Allahabad</span></div><div class=\"li\"><span>4.</span><span>Varanasi</span></div><div class=\"li\"><span>5.</span><span>Patna</span></div><div class=\"li\"><span>6.</span><span>Kolkata</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Haridwar, Kanpur, Allahabad, Varanasi, Patna and Kolkata</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) Where is the one-horned rhinoceros found?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The one-horned rhinoceros is found in the Brahmaputra plain.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">In the Brahmaputra plain</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Tick the correct answer:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) Toucans are a type of:</div><div class=\"opt\">(a) birds</div><div class=\"opt\">(b) animals</div><div class=\"opt\">(c) crops</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Toucans are birds of the Amazon rainforest.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) birds</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Manioc is the staple food of:</div><div class=\"opt\">(a) Ganga Basin</div><div class=\"opt\">(b) Africa</div><div class=\"opt\">(c) Amazon</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Manioc <span class=\"nb\">(cassava)</span> is a root crop eaten as staple food in the Amazon Basin.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(c) Amazon</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Kolkata is located on the river:</div><div class=\"opt\">(a) Orange</div><div class=\"opt\">(b) Hooghly</div><div class=\"opt\">(c) Bhagirathi</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Kolkata port is on the banks of the Hooghly, a distributary of the Ganga.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Hooghly</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Deodars and firs are a type of:</div><div class=\"opt\">(a) Coniferous trees</div><div class=\"opt\">(b) Deciduous trees</div><div class=\"opt\">(c) shrubs</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Deodars and firs have needle-like leaves and bear cones.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Coniferous trees</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) Bengal tiger is found in:</div><div class=\"opt\">(a) mountains</div><div class=\"opt\">(b) delta area</div><div class=\"opt\">(c) Amazon</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Bengal tigers live in the delta area of the Ganga and the Brahmaputra.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) delta area</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Match the following:</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Column B</th></tr><tr><td><span class=\"nb\">(i) Cotton textile</span></td><td>(a) Slanting roof</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Maloca</span></td><td>(b) Sericulture</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Piranha</span></td><td>(c) Assam</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Silk worm</span></td><td>(d) Varanasi</td></tr><tr><td><span class=\"nb\">(v) Kaziranga</span></td><td>(e) Fish</td></tr></table></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Answer</th></tr><tr><td><span class=\"nb\">(i) Cotton textile</span></td><td>(d) Varanasi</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Maloca</span></td><td>(a) Slanting roof</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Piranha</span></td><td>(e) Fish</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Silk worm</span></td><td>(b) Sericulture</td></tr><tr><td><span class=\"nb\">(v) Kaziranga</span></td><td>(c) Assam</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(i) – (d), <span class=\"nb\">(ii)</span> – (a), <span class=\"nb\">(iii)</span> – (e), <span class=\"nb\">(iv)</span> – (b), <span class=\"nb\">(v) – (c)</span></span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Give reasons:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) The rainforests are depleting:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Trees are being cleared on a large scale for:</div><div class=\"li\"><span>1.</span><span>Agriculture</span></div><div class=\"li\"><span>2.</span><span>Roads</span></div><div class=\"li\"><span>3.</span><span>Industries</span></div><div class=\"li\"><span>4.</span><span>Developmental activities</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Because of large-scale clearing of trees for agriculture, roads, industries and developmental activities</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Paddy is grown in the Ganga-Brahmaputra plains:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Paddy needs flat fertile land, alluvial soil and abundant water or rainfall to grow.</span></div><div class=\"li\"><span>2.</span><span>The Ganga-Brahmaputra plains have all these conditions.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The plains have flat fertile land, alluvial soil and abundant water.</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we study human-environment interactions in the tropical Amazon Basin and the subtropical Ganga-Brahmaputra Basin.",
  "definitions": [],
  "keyPoints": [],
  "formulas": [],
  "crux": [],
  "exercises": [
    {
      "id": "c7g6-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg6-mcq-1",
      "question": "<div style='text-align: justify;'>The Amazon Basin is located in which continent?</div>",
      "options": [
        "A):   North America",
        "B):   South America",
        "C):   Africa",
        "D):   Asia"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Amazon Basin is located in the tropical equatorial region of South America.</div>"
    },
    {
      "id": "cg6-mcq-2",
      "question": "<div style='text-align: justify;'>The staple food of the people living in the Amazon Basin is:</div>",
      "options": [
        "A):   Rice",
        "B):   Wheat",
        "C):   Manioc (Cassava)",
        "D):   Maize"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Manioc, also called cassava, is a root crop grown under the ground and eaten as staple food.</div>"
    },
    {
      "id": "cg6-mcq-3",
      "question": "<div style='text-align: justify;'>The flesh-eating fish found in the Amazon River is the:</div>",
      "options": [
        "A):   Piranha",
        "B):   Shark",
        "C):   Dolphin",
        "D):   Whale"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Piranha is a famous freshwater fish in the Amazon River, known for its sharp teeth.</div>"
    },
    {
      "id": "cg6-mcq-4",
      "question": "<div style='text-align: justify;'>Large apartment-like houses in the Amazon with steep slanting roofs are:</div>",
      "options": [
        "A):   Igloos",
        "B):   Malocas",
        "C):   Tents",
        "D):   Caravans"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Malocas are large communal houses constructed with steep roofs to drain heavy rain.</div>"
    },
    {
      "id": "cg6-mcq-5",
      "question": "<div style='text-align: justify;'>The Ganga-Brahmaputra Basin lies in which latitudinal zone?</div>",
      "options": [
        "A):   Equatorial zone",
        "B):   Subtropical zone",
        "C):   Polar zone",
        "D):   Frigid zone"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Ganga-Brahmaputra basin is situated in the subtropical region of the northern hemisphere.</div>"
    },
    {
      "id": "cg6-mcq-6",
      "question": "<div style='text-align: justify;'>The main crop grown in the Ganga-Brahmaputra basin due to high rainfall and fertile soil is:</div>",
      "options": [
        "A):   Wheat",
        "B):   Paddy (Rice)",
        "C):   Maize",
        "D):   Sorghum"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Paddy is the primary crop in the basin, requiring flat fertile plains and heavy water/rain.</div>"
    },
    {
      "id": "cg6-mcq-7",
      "question": "<div style='text-align: justify;'>The famous one-horned rhinoceros is found in the:</div>",
      "options": [
        "A):   Amazon Basin",
        "B):   Brahmaputra plain",
        "C):   Ganga delta",
        "D):   Yamuna valley"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Brahmaputra plain (particularly Assam) is the natural habitat of the one-horned rhino.</div>"
    },
    {
      "id": "cg6-mcq-8",
      "question": "<div style='text-align: justify;'>Kolkata is an important port located on which river of the Ganga system?</div>",
      "options": [
        "A):   Ganga",
        "B):   Yamuna",
        "C):   Hooghly",
        "D):   Brahmaputra"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Kolkata port is situated on the banks of the Hooghly River, a major distributary of Ganga.</div>"
    },
    {
      "id": "cg6-mcq-9",
      "question": "<div style='text-align: justify;'>The rearing of silkworms for the commercial production of silk is called:</div>",
      "options": [
        "A):   Sericulture",
        "B):   Agriculture",
        "C):   Pisciculture",
        "D):   Horticulture"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Sericulture is the specialised rearing of silkworms to harvest silk threads.</div>"
    },
    {
      "id": "cg6-mcq-10",
      "question": "<div style='text-align: justify;'>Kaziranga Wildlife Sanctuary is located in which Indian state?</div>",
      "options": [
        "A):   Uttar Pradesh",
        "B):   West Bengal",
        "C):   Assam",
        "D):   Bihar"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Kaziranga is a world heritage site located in Assam, famous for rhinoceros protection.</div>"
    },
    {
      "id": "cg6-mcq-11",
      "question": "<div style='text-align: justify;'>Toucans and hummingbirds of the Amazon rainforest are:</div>",
      "options": [
        "A):   Birds",
        "B):   Fish",
        "C):   Insects",
        "D):   Trees"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Toucans and hummingbirds are birds of the Amazon rainforest.</div>"
    },
    {
      "id": "cg6-mcq-12",
      "question": "<div style='text-align: justify;'>Which cash crops are grown in the Amazon Basin?</div>",
      "options": [
        "A):   Sugarcane and jute",
        "B):   Wheat and gram",
        "C):   Maize and millets",
        "D):   Cocoa and coffee"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>People of the Amazon Basin grow cocoa and coffee as cash crops.</div>"
    },
    {
      "id": "cg6-mcq-13",
      "question": "<div style='text-align: justify;'>The climate of the Amazon Basin throughout the year is:</div>",
      "options": [
        "A):   Cold and dry",
        "B):   Cold and wet",
        "C):   Hot and dry",
        "D):   Hot and wet"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The Amazon Basin lies near the equator, so it is hot and wet all year.</div>"
    },
    {
      "id": "cg6-mcq-14",
      "question": "<div style='text-align: justify;'>Which cash crops are grown in the Ganga-Brahmaputra Basin?</div>",
      "options": [
        "A):   Cocoa and coffee",
        "B):   Tapioca and pineapple",
        "C):   Sugarcane and jute",
        "D):   Manioc and sweet potato"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Sugarcane and jute are cash crops of the Ganga-Brahmaputra Basin.</div>"
    },
    {
      "id": "cg6-mcq-15",
      "question": "<div style='text-align: justify;'>The largest rainforest in the world is the:</div>",
      "options": [
        "A):   Amazon Rainforest",
        "B):   Kaziranga Forest",
        "C):   Himalayan Forest",
        "D):   Sundarbans Forest"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Amazon Basin supports the world's largest rainforest.</div>"
    },
    {
      "id": "cg6-mcq-16",
      "question": "<div style='text-align: justify;'>Deodars and firs are a type of:</div>",
      "options": [
        "A):   Shrubs",
        "B):   Deciduous trees",
        "C):   Grasses",
        "D):   Coniferous trees"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Deodars and firs have needle-like leaves and cones, so they are coniferous.</div>"
    },
    {
      "id": "cg6-mcq-17",
      "question": "<div style='text-align: justify;'>The Bengal tiger is found in the:</div>",
      "options": [
        "A):   Amazon Basin",
        "B):   Mountains",
        "C):   Deserts",
        "D):   Delta area of the Ganga and Brahmaputra"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Bengal tigers live in the delta area of the Ganga and the Brahmaputra.</div>"
    },
    {
      "id": "cg6-mcq-18",
      "question": "<div style='text-align: justify;'>Which of these cities is located on the River Ganga?</div>",
      "options": [
        "A):   Mumbai",
        "B):   Chennai",
        "C):   Patna",
        "D):   Jaipur"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Patna, Varanasi, Kanpur and Haridwar lie on the River Ganga.</div>"
    },
    {
      "id": "cg6-mcq-19",
      "question": "<div style='text-align: justify;'>Paddy grows well in which type of soil?</div>",
      "options": [
        "A):   Alluvial soil",
        "B):   Sandy soil",
        "C):   Rocky soil",
        "D):   Desert soil"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Paddy needs fertile alluvial soil and plenty of water.</div>"
    },
    {
      "id": "cg6-mcq-20",
      "question": "<div style='text-align: justify;'>The rainforests are depleting mainly because of:</div>",
      "options": [
        "A):   Heavy rainfall",
        "B):   Wild animals",
        "C):   Migrating birds",
        "D):   Large-scale clearing of trees"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Trees are cut on a large scale for farms, roads and industries.</div>"
    }
  ],
  "summary": []
};
