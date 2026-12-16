import { ChapterContent } from "../types";

const themeColor = "#26C6DA"; // Matches getChapterGradient for c7-geo-2

export const c7Geo2: ChapterContent = {
  "id": "c7-geo-2",
  "number": 2,
  "title": "Inside Our Earth",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #448AFF; color: #B8D1FE; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #448AFF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #448AFF; padding-right: 9px; color: #B8D1FE; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #448AFF; font-weight: 700; color: #B8D1FE; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(68, 138, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #448AFF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #448AFF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(68, 138, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #448AFF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #B8D1FE; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #B8D1FE !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #448AFF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(68, 138, 255, 0.15); border: 1px solid #448AFF; color: #B8D1FE; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(68, 138, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(68, 138, 255, 0.2); color: #B8D1FE; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #B8D1FE; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #B8D1FE; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #448AFF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Layers of the Earth</div><div class=\"pr s\">Just like an onion, the Earth is made up of several concentric layers, one inside another.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 196\"><circle cx=\"112\" cy=\"98\" r=\"88\" fill=\"#6D4C41\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.6\"/><circle cx=\"112\" cy=\"98\" r=\"82\" fill=\"#EF6C00\" stroke=\"#FFCC80\" stroke-linecap=\"round\"/><circle cx=\"112\" cy=\"98\" r=\"48\" fill=\"#FDD835\" stroke=\"#FFF59D\" stroke-linecap=\"round\"/><line x1=\"174\" x2=\"226\" y1=\"38\" y2=\"38\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><circle cx=\"174\" cy=\"38\" r=\"2.4\" fill=\"#FFF\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\".5\"/><text x=\"232\" y=\"43.3\" fill=\"#B8D1FE\" font-size=\"15\" font-weight=\"700\">Crust</text><line x1=\"176\" x2=\"226\" y1=\"98\" y2=\"98\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><circle cx=\"176\" cy=\"98\" r=\"2.4\" fill=\"#FFF\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\".5\"/><text x=\"232\" y=\"103.3\" fill=\"#B8D1FE\" font-size=\"15\" font-weight=\"700\">Mantle</text><line x1=\"134\" x2=\"226\" y1=\"120\" y2=\"158\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\"1.3\"/><circle cx=\"134\" cy=\"120\" r=\"2.4\" fill=\"#FFF\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-width=\".5\"/><text x=\"232\" y=\"163.3\" fill=\"#B8D1FE\" font-size=\"15\" font-weight=\"700\">Core</text></svg><div class=\"diagram-caption\">Three layers of the Earth</div></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Crust:</span> The uppermost and thinnest layer. It is about 35 km thick on continental masses (made of silica and alumina – <span class=\"lb\">Sial</span>) and 5 km on ocean floors (made of silica and magnesium – <span class=\"lb\">Sima</span>).</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Mantle:</span> The middle layer. It extends up to a depth of 2900 km beneath the crust.</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Core:</span> The innermost layer with a radius of about 3500 km. It is mainly made of nickel and iron <span class=\"nb\">(<span class=\"lb\">Nife</span>)</span> and has extremely high temperature and pressure.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Types of Rocks</div><div class=\"li\"><span>•</span><span><span class=\"lb\">Igneous rocks:</span> Formed when molten magma cools and solidifies. They are called primary rocks. They can be intrusive or extrusive. Examples: granite, basalt</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Sedimentary rocks:</span> Formed when sediments carried by wind and water are compressed and hardened. They often contain fossils. Example: sandstone</span></div><div class=\"li\"><span>•</span><span><span class=\"lb\">Metamorphic rocks:</span> Formed when igneous and sedimentary rocks change under great heat and pressure. Examples: clay into slate, limestone into marble</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Rock Cycle</div><div class=\"pr s\">The <span class=\"lb\">rock cycle</span> is a continuous process in which one type of rock changes into another under certain conditions in a cyclic manner.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 252\"><polygon fill=\"#C62828\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"117,12 203,12 203,48 117,48\"/><text x=\"160\" y=\"34.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Magma</text><polygon fill=\"#6D4C41\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"184,106 308,106 308,142 184,142\"/><text x=\"246\" y=\"128.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Igneous rocks</text><polygon fill=\"#8D6E63\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"86,200 234,200 234,236 86,236\"/><text x=\"160\" y=\"222.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Sedimentary rocks</text><polygon fill=\"#455A64\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"6,106 142,106 142,142 6,142\"/><text x=\"74\" y=\"128.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Metamorphic rocks</text><line x1=\"206\" x2=\"240\" y1=\"40\" y2=\"102\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m232.4 97.1 7.6 4.9v-9\"/><line x1=\"240\" x2=\"206\" y1=\"146\" y2=\"196\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m206.9 187-.9 9 8-4.1\"/><line x1=\"112\" x2=\"82\" y1=\"196\" y2=\"146\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M89.8 150.6 82 146l.4 9\"/><line x1=\"82\" x2=\"114\" y1=\"102\" y2=\"40\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#B8D1FE\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m114.2 49-.2-9-7.5 5\"/><text x=\"262\" y=\"70.5\" fill=\"#B8D1FE\" font-size=\"13\" font-weight=\"600\" text-anchor=\"middle\">cooling</text><text x=\"272\" y=\"176.6\" fill=\"#B8D1FE\" font-size=\"13\" font-weight=\"600\" text-anchor=\"middle\">breaking</text><text x=\"272\" y=\"192.6\" fill=\"#B8D1FE\" font-size=\"13\" font-weight=\"600\" text-anchor=\"middle\">down</text><text x=\"46\" y=\"172.6\" fill=\"#B8D1FE\" font-size=\"13\" font-weight=\"600\" text-anchor=\"middle\">heat and</text><text x=\"46\" y=\"188.6\" fill=\"#B8D1FE\" font-size=\"13\" font-weight=\"600\" text-anchor=\"middle\">pressure</text><text x=\"62\" y=\"70.5\" fill=\"#B8D1FE\" font-size=\"13\" font-weight=\"600\" text-anchor=\"middle\">melting</text></svg><div class=\"diagram-caption\">Rock cycle</div></div><div class=\"li\"><span>1.</span><span>Molten magma cools to become igneous rocks.</span></div><div class=\"li\"><span>2.</span><span>Igneous rocks break down to form sedimentary rocks.</span></div><div class=\"li\"><span>3.</span><span>Sedimentary rocks change to metamorphic rocks under heat and pressure.</span></div><div class=\"li\"><span>4.</span><span>Under extreme heat, metamorphic rocks melt back into magma.</span></div></div>\n</div>",
  "htmlExercises": {
    "c7g2-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #448AFF; color: #B8D1FE; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #448AFF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #448AFF; padding-right: 9px; color: #B8D1FE; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #448AFF; font-weight: 700; color: #B8D1FE; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(68, 138, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #448AFF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #448AFF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(68, 138, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #448AFF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #B8D1FE; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #B8D1FE !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #448AFF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(68, 138, 255, 0.15); border: 1px solid #448AFF; color: #B8D1FE; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(68, 138, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(68, 138, 255, 0.2); color: #B8D1FE; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #B8D1FE; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #B8D1FE; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #448AFF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Answer the following questions:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) What are the three layers of the earth?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Crust</span></div><div class=\"li\"><span>2.</span><span>Mantle</span></div><div class=\"li\"><span>3.</span><span>Core</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Crust, mantle and core</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) What is a rock?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Any natural mass of mineral matter that makes up the Earth's crust is called a rock.</span></div><div class=\"li\"><span>2.</span><span>Rocks can be of different colours, sizes and textures.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Any natural mass of mineral matter that makes up the Earth's crust</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Name three types of rocks.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Igneous rocks</span></div><div class=\"li\"><span>2.</span><span>Sedimentary rocks</span></div><div class=\"li\"><span>3.</span><span>Metamorphic rocks</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Igneous, sedimentary and metamorphic rocks</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) How are extrusive and intrusive rocks formed?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Extrusive rocks:</span> They are formed when molten lava erupts onto the Earth's surface and cools down rapidly into solid rock. They have a fine-grained structure. Example: basalt</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Intrusive rocks:</span> They are formed when molten magma cools down slowly deep inside the Earth's crust. They have a large-grained structure. Example: granite</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Extrusive rocks form when lava cools rapidly on the surface. Intrusive rocks form when magma cools slowly inside the crust.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) What do you mean by a rock cycle?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The continuous process in which one type of rock changes into another under certain conditions in a cyclic manner is known as the rock cycle.</div><div>Magma → Igneous → Sedimentary → Metamorphic → Magma</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The continuous process in which one type of rock changes into another in a cyclic manner</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vi) What are the uses of rocks?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>For building roads, houses and bridges</span></div><div class=\"li\"><span>2.</span><span>As sources of fuel like coal, petroleum and natural gas</span></div><div class=\"li\"><span>3.</span><span>For manufacturing products like cement, chalk and talcum powder</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">For building, as sources of fuel and for manufacturing products</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(vii) What are metamorphic rocks?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Rocks that change from igneous or sedimentary forms under extreme heat and pressure are called metamorphic rocks.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Examples:</span> clay changing into slate, and limestone into marble</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Rocks that change from igneous or sedimentary forms under extreme heat and pressure</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Tick the correct answer:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) The rock which is made up of molten magma is:</div><div class=\"opt\">(a) Igneous</div><div class=\"opt\">(b) Sedimentary</div><div class=\"opt\">(c) Metamorphic</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Igneous rocks are formed when molten magma cools and solidifies.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Igneous</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) The innermost layer of the earth is:</div><div class=\"opt\">(a) Crust</div><div class=\"opt\">(b) Core</div><div class=\"opt\">(c) Mantle</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The core lies at the centre of the Earth.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Core</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Gold, petroleum and coal are examples of:</div><div class=\"opt\">(a) Rocks</div><div class=\"opt\">(b) Minerals</div><div class=\"opt\">(c) Fossils</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">They are naturally occurring substances called minerals.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(b) Minerals</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iv) Rocks which contain fossils are:</div><div class=\"opt\">(a) Sedimentary rocks</div><div class=\"opt\">(b) Metamorphic rocks</div><div class=\"opt\">(c) Igneous rocks</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Remains of plants and animals get trapped between layers of sediments.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Sedimentary rocks</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(v) The thinnest layer of the earth is:</div><div class=\"opt\">(a) Crust</div><div class=\"opt\">(b) Mantle</div><div class=\"opt\">(c) Core</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The crust is only about 35 km thick on continents and 5 km on ocean floors.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(a) Crust</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Match the following:</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Column B</th></tr><tr><td><span class=\"nb\">(i) Core</span></td><td>(a) Used for roads and buildings</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Minerals</span></td><td>(b) Made of silicon and alumina</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Rocks</span></td><td>(c) Has definite chemical composition</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Clay</span></td><td>(d) Innermost layer</td></tr><tr><td><span class=\"nb\">(v) Sial</span></td><td>(e) Changes into slate</td></tr></table></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Column A</th><th>Answer</th></tr><tr><td><span class=\"nb\">(i) Core</span></td><td>(d) Innermost layer</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(ii)</span> Minerals</span></td><td>(c) Has definite chemical composition</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iii)</span> Rocks</span></td><td>(a) Used for roads and buildings</td></tr><tr><td><span class=\"nb\"><span class=\"nb\">(iv)</span> Clay</span></td><td>(e) Changes into slate</td></tr><tr><td><span class=\"nb\">(v) Sial</span></td><td>(b) Made of silicon and alumina</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">(i) – (d), <span class=\"nb\">(ii)</span> – (c), <span class=\"nb\">(iii)</span> – (a), <span class=\"nb\">(iv)</span> – (e), (v) – (b)</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Give reasons:</div><div class=\"sub-item first\"><div class=\"sub-q\">(i) We cannot go to the centre of the earth:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>The temperature and pressure at the centre are extremely high.</span></div><div class=\"li\"><span>2.</span><span>It lies about 6,000 km deep below the ocean floor. So, drilling is impossible.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Because of extremely high temperature and pressure and the great depth of about 6,000 km</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(ii) Sedimentary rocks are formed from sediments:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Rocks break down into small fragments called sediments.</span></div><div class=\"li\"><span>2.</span><span>These fragments are carried by wind or water and deposited in layers.</span></div><div class=\"li\"><span>3.</span><span>Over time, these layers are compressed and hardened to form sedimentary rocks.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Layers of sediments are compressed and hardened over time to form sedimentary rocks.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(iii) Limestone is changed into marble:</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Limestone is a sedimentary rock.</span></div><div class=\"li\"><span>2.</span><span>Under extreme heat and pressure deep inside the Earth, it undergoes a complete physical and chemical change.</span></div><div class=\"li\"><span>3.</span><span>It changes into marble, which is a metamorphic rock.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Extreme heat and pressure change limestone into marble, a metamorphic rock.</span></div></div></div></div>\n</div>"
  },
  "introduction": "In this chapter, we learn about the Earth's layers, rock types, and the rock cycle.",
  "definitions": [],
  "keyPoints": [],
  "formulas": [],
  "crux": [],
  "exercises": [
    {
      "id": "c7g2-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cg2-mcq-1",
      "question": "<div style='text-align: justify;'>Which is the thinnest layer of the Earth?</div>",
      "options": [
        "A):   Mantle",
        "B):   Core",
        "C):   Crust",
        "D):   Sima"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The crust is the outermost and thinnest layer of the Earth, only about 5 km thick on ocean floors.</div>"
    },
    {
      "id": "cg2-mcq-2",
      "question": "<div style='text-align: justify;'>The innermost layer of the Earth is the:</div>",
      "options": [
        "A):   Crust",
        "B):   Mantle",
        "C):   Core",
        "D):   Sial"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The core lies at the centre of the Earth and has a radius of about 3500 km.</div>"
    },
    {
      "id": "cg2-mcq-3",
      "question": "<div style='text-align: justify;'>The Earth's core is mainly made up of:</div>",
      "options": [
        "A):   Silica and Alumina",
        "B):   Silica and Magnesium",
        "C):   Nickel and Iron",
        "D):   Alumina and Iron"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The innermost layer (core) is also called 'nife' because it is made of Nickel (Ni) and Iron (Fe).</div>"
    },
    {
      "id": "cg2-mcq-4",
      "question": "<div style='text-align: justify;'>Rocks formed by the cooling and solidifying of molten magma are called:</div>",
      "options": [
        "A):   Igneous rocks",
        "B):   Sedimentary rocks",
        "C):   Metamorphic rocks",
        "D):   Fossil rocks"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Igneous rocks are primary rocks formed directly when molten magma cools and solidifies.</div>"
    },
    {
      "id": "cg2-mcq-5",
      "question": "<div style='text-align: justify;'>Which type of rock cools down slowly deep inside the Earth's crust?</div>",
      "options": [
        "A):   Extrusive igneous rock",
        "B):   Intrusive igneous rock",
        "C):   Sedimentary rock",
        "D):   Metamorphic rock"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Intrusive rocks (like granite) cool down slowly deep inside, forming large grain crystals.</div>"
    },
    {
      "id": "cg2-mcq-6",
      "question": "<div style='text-align: justify;'>Rocks that contain fossils of dead plants and animals are:</div>",
      "options": [
        "A):   Igneous rocks",
        "B):   Metamorphic rocks",
        "C):   Sedimentary rocks",
        "D):   Hard rocks"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Sedimentary rocks are formed by layers of sediments that trap shells, plant remains, and fossils.</div>"
    },
    {
      "id": "cg2-mcq-7",
      "question": "<div style='text-align: justify;'>Under extreme heat and pressure, limestone changes into which metamorphic rock?</div>",
      "options": [
        "A):   Granite",
        "B):   Basalt",
        "C):   Marble",
        "D):   Slate"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Marble is a metamorphic rock formed by the transformation of limestone.</div>"
    },
    {
      "id": "cg2-mcq-8",
      "question": "<div style='text-align: justify;'>The continental mass of the Earth's crust is mainly made of:</div>",
      "options": [
        "A):   Sial",
        "B):   Sima",
        "C):   Nife",
        "D):   Slate"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Continental crust is called Sial because it consists of silica (si) and alumina (al).</div>"
    },
    {
      "id": "cg2-mcq-9",
      "question": "<div style='text-align: justify;'>The oceanic crust mainly consists of:</div>",
      "options": [
        "A):   Sial",
        "B):   Sima",
        "C):   Nife",
        "D):   Granite"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Oceanic crust is called Sima because it consists of silica (si) and magnesium (ma).</div>"
    },
    {
      "id": "cg2-mcq-10",
      "question": "<div style='text-align: justify;'>The continuous process in which one rock type transforms into another is the:</div>",
      "options": [
        "A):   Rock cycle",
        "B):   Water cycle",
        "C):   Life cycle",
        "D):   Soil cycle"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The rock cycle is the continuous transformation of rocks under geological conditions.</div>"
    },
    {
      "id": "cg2-mcq-11",
      "question": "<div style='text-align: justify;'>The middle layer of the Earth is the:</div>",
      "options": [
        "A):   Crust",
        "B):   Mantle",
        "C):   Core",
        "D):   Sial"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The mantle lies between the crust and the core.</div>"
    },
    {
      "id": "cg2-mcq-12",
      "question": "<div style='text-align: justify;'>The mantle extends up to a depth of:</div>",
      "options": [
        "A):   35 km",
        "B):   5 km",
        "C):   6,000 km",
        "D):   2,900 km"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The mantle extends up to 2,900 km below the crust.</div>"
    },
    {
      "id": "cg2-mcq-13",
      "question": "<div style='text-align: justify;'>On the continents, the crust is about how thick?</div>",
      "options": [
        "A):   35 km",
        "B):   5 km",
        "C):   2,900 km",
        "D):   3,500 km"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The continental crust is about 35 km thick.</div>"
    },
    {
      "id": "cg2-mcq-14",
      "question": "<div style='text-align: justify;'>Igneous rocks are also called:</div>",
      "options": [
        "A):   Secondary rocks",
        "B):   Fossil rocks",
        "C):   Changed rocks",
        "D):   Primary rocks"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Igneous rocks are called primary rocks.</div>"
    },
    {
      "id": "cg2-mcq-15",
      "question": "<div style='text-align: justify;'>Basalt is an example of:</div>",
      "options": [
        "A):   Intrusive igneous rock",
        "B):   Sedimentary rock",
        "C):   Metamorphic rock",
        "D):   Extrusive igneous rock"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Basalt forms when lava cools quickly on the Earth's surface.</div>"
    },
    {
      "id": "cg2-mcq-16",
      "question": "<div style='text-align: justify;'>Under great heat and pressure, clay changes into:</div>",
      "options": [
        "A):   Marble",
        "B):   Slate",
        "C):   Granite",
        "D):   Sandstone"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Clay changes into slate, a metamorphic rock.</div>"
    },
    {
      "id": "cg2-mcq-17",
      "question": "<div style='text-align: justify;'>Sandstone is an example of:</div>",
      "options": [
        "A):   Igneous rock",
        "B):   Sedimentary rock",
        "C):   Metamorphic rock",
        "D):   Molten rock"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Sandstone is made of grains of sand pressed and hardened.</div>"
    },
    {
      "id": "cg2-mcq-18",
      "question": "<div style='text-align: justify;'>Gold, petroleum and coal are examples of:</div>",
      "options": [
        "A):   Minerals",
        "B):   Fossils",
        "C):   Sediments",
        "D):   Lava"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Gold, petroleum and coal are naturally occurring minerals.</div>"
    },
    {
      "id": "cg2-mcq-19",
      "question": "<div style='text-align: justify;'>The centre of the Earth is about how deep below the ocean floor?</div>",
      "options": [
        "A):   600 km",
        "B):   60 km",
        "C):   35 km",
        "D):   6,000 km"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The centre of the Earth lies about 6,000 km below the ocean floor.</div>"
    },
    {
      "id": "cg2-mcq-20",
      "question": "<div style='text-align: justify;'>Which of these is made from rocks?</div>",
      "options": [
        "A):   Cotton",
        "B):   Wool",
        "C):   Paper",
        "D):   Cement"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Rocks are used to make cement, chalk and talcum powder.</div>"
    }
  ],
  "summary": []
};
