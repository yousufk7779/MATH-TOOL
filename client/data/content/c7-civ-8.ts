import { ChapterContent } from "../types";

const themeColor = "#FF4DA6"; // Matches getChapterGradient for c7-civ-8 (Pink/Orange)

export const c7Civ8: ChapterContent = {
  "id": "c7-civ-8",
  "number": 8,
  "title": "A Shirt in the Market",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF5252; color: #FFCCC6; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF5252; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF5252; padding-right: 9px; color: #FFCCC6; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF5252; font-weight: 700; color: #FFCCC6; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 82, 82, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF5252; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF5252 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 82, 82, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF5252 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFCCC6; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFCCC6 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF5252 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 82, 82, 0.15); border: 1px solid #FF5252; color: #FFCCC6; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 82, 82, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 82, 82, 0.2); color: #FFCCC6; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFCCC6; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFCCC6; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF5252; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. The Journey of a Shirt</div><div class=\"pr s\">A shirt links the producer of cotton to the buyer of the shirt in a supermarket. Buying and selling take place at every step in this chain.</div><div class=\"pr s\">The chain goes from a cotton farm in Kurnool to a foreign supermarket. Not everyone gets an equal share of the profits.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Cotton Farmer in Kurnool</div><div class=\"pr s\">Growing cotton needs high inputs of fertilisers and pesticides. Small farmers like <span class=\"lb\">Swapna</span> have to borrow money from local traders to buy these.</div><div class=\"pr s\">Because of this debt, they are forced to sell their cotton to the trader at a <span class=\"lb\">low price</span>, instead of the open market.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. The Putting-out System</div><div class=\"pr s\">Cloth merchants at the Erode market distribute yarn to weavers based on the orders received. The weavers weave the cloth in their homes on <span class=\"lb\">looms</span>.</div><div class=\"pr s\">In the <span class=\"lb\">putting-out system</span>, the merchant provides raw materials and buys the finished product.</div><div class=\"li\"><span>•</span><span>It saves weavers from buying yarn.</span></div><div class=\"li\"><span>•</span><span>But it leaves them completely dependent on merchants, who pay them very low rates.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. The Garment Exporting Factory</div><div class=\"pr s\">Garment exporters buy cloth from merchants and stitch it into shirts. They sell these shirts to foreign businesspersons (e.g., from the USA).</div><div class=\"pr s\">To make profits, the factories:</div><div class=\"li\"><span>•</span><span>Employ workers on a <span class=\"lb\">temporary basis</span></span></div><div class=\"li\"><span>•</span><span>Pay them <span class=\"lb\">low wages</span></span></div><div class=\"li\"><span>•</span><span>Make them work long hours under intense pressure</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Inequality in the Market</div><div class=\"pr s\">The market chain is highly unequal.</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>Who</th><th>Earning</th></tr><tr><td>Big foreign retailers and businesspersons</td><td>Huge profits</td></tr><tr><td>Garment exporters</td><td>Moderate profits</td></tr><tr><td>The actual producers (small farmers and weavers) and factory workers</td><td>Barely enough for daily needs</td></tr></table></div></div>\n</div>",
  "htmlExercises": {
    "c7c8-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FF5252; color: #FFCCC6; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FF5252; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FF5252; padding-right: 9px; color: #FFCCC6; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FF5252; font-weight: 700; color: #FFCCC6; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 82, 82, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FF5252; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FF5252 !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 82, 82, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FF5252 !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFCCC6; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFCCC6 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FF5252 !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 82, 82, 0.15); border: 1px solid #FF5252; color: #FFCCC6; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 82, 82, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 82, 82, 0.2); color: #FFCCC6; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFCCC6; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFCCC6; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FF5252; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">What made Swapna sell the cotton to the trader instead of selling at the Kurnool cotton market?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>She had borrowed ₹2,500 from the trader at a high interest rate. It was to buy seeds and fertilisers for cultivation.</span></div><div class=\"li\"><span>2.</span><span>She had promised to sell all her cotton to him as a condition for the loan.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">She had taken a loan from the trader and had promised to sell all her cotton to him.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Describe the conditions of employment as well as the wages of workers in the garment exporting factory. Do you think the workers get a fair deal?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Employment conditions</div><div class=\"li\"><span>1.</span><span>Workers are hired on a temporary basis and can be dismissed anytime.</span></div><div class=\"li\"><span>2.</span><span>They work long hours.</span></div><div class=\"li\"><span>3.</span><span>They work under high pressure to meet targets.</span></div><div class=\"sec\">Wages</div><div class=\"pr s\">They get very low wages <span class=\"nb\">(the minimum wage).</span> For example, a tailor earns about ₹3,000 per month.</div><div class=\"sec\">Fair deal</div><div class=\"pr s\">No, they do not get a fair deal.</div><div class=\"li\"><span>1.</span><span>They are underpaid.</span></div><div class=\"li\"><span>2.</span><span>They have no job security.</span></div><div class=\"li\"><span>3.</span><span>Their hard work is exploited to make high profits for the owners.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Workers are temporary, work long hours and get very low wages. They do not get a fair deal.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Think of something common that we use. It could be sugar, tea, milk, pen, paper, pencil, etc. Discuss through what chain of markets this reaches you. Can you think of the people that help in the production or trade?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Market chain for milk</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Dairy farmers</span> collect milk from cows and buffaloes in rural areas.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Cooperatives</span> buy the milk at local village collection booths.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Processing plants</span> pasteurise, pack and seal the milk into packets.</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Wholesale distributors</span> transport the packets to various cities.</span></div><div class=\"li\"><span>5.</span><span><span class=\"lb\">Retailers</span> (booths or local shops) buy from wholesalers and sell to us <span class=\"nb\">(consumers).</span></span></div><div class=\"sec\">People who help</div><div class=\"pr s\">Dairy farmers, truck drivers, factory workers, wholesalers and local shopkeepers</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Dairy farmers → Cooperatives → Processing plants → Wholesale distributors → Retailers → Consumers</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Arrange the statements given alongside in the correct order and then fill in the numbers in the cotton bolls accordingly. The first two have already been done for you.</div><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>No.</th><th>Statement</th></tr><tr><td>1</td><td>Swapna sells the cotton to the trader.</td></tr><tr><td>________</td><td>Customers buy these shirts in a supermarket.</td></tr><tr><td>________</td><td>Yarn dealers or merchants give the yarn to the weavers.</td></tr><tr><td>________</td><td>Garment exporters buy the cloth from merchants for making shirts.</td></tr><tr><td>2</td><td>Trader sells cotton to the Ginning Mill.</td></tr><tr><td>________</td><td>Weavers return with the cloth.</td></tr><tr><td>________</td><td>Spinning mill buys the cotton and sells yarn to the yarn dealers.</td></tr><tr><td>________</td><td>The exporter sells shirts to the businessperson from the USA.</td></tr><tr><td>________</td><td>Ginning mill cleans the cotton and makes it into bales.</td></tr></table></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l\" style=\"font-size:13.5px\"><tr><th>No.</th><th>Statement</th></tr><tr><td>1</td><td>Swapna sells the cotton to the trader.</td></tr><tr><td>2</td><td>Trader sells cotton to the Ginning Mill.</td></tr><tr><td>3</td><td>Ginning mill cleans the cotton and makes it into bales.</td></tr><tr><td>4</td><td>Spinning mill buys the cotton and sells yarn to the yarn dealers.</td></tr><tr><td>5</td><td>Yarn dealers or merchants give the yarn to the weavers.</td></tr><tr><td>6</td><td>Weavers return with the cloth.</td></tr><tr><td>7</td><td>Garment exporters buy the cloth from merchants for making shirts.</td></tr><tr><td>8</td><td>The exporter sells shirts to the businessperson from the USA.</td></tr><tr><td>9</td><td>Customers buy these shirts in a supermarket.</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The numbers from top to bottom are 1, 9, 5, 7, 2, 6, 4, 8, 3.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter follows the commercial journey of a cotton shirt, tracing the chain of markets and analysing issues of social equality.",
  "definitions": [
    {
      "term": "Ginning Mill",
      "description": "A factory where seeds are removed from cotton pods and the cotton is pressed into dense bales."
    },
    {
      "term": "Putting-out System",
      "description": "An arrangement where merchants supply raw yarn to weavers and buy back the woven cloth."
    },
    {
      "term": "Garment Exporter",
      "description": "A manufacturer who stitches cloth into readymade garments and exports them to foreign buyers."
    }
  ],
  "keyPoints": [
    "Small farmers are dependent on local traders for credit, forcing them to sell crops at low rates.",
    "Weavers work on looms inside their homes, saving factory setup costs but losing bargaining power.",
    "Garment exporters cut labour wages and hire temporary workers to maximise their profits.",
    "Supermarkets in foreign countries sell shirts at high markups, earning the largest share of the profit."
  ],
  "formulas": [],
  "crux": [
    "The market chain links rural cotton farmers to wealthy global consumers.",
    "Power in the chain lies with buyers and merchants, leaving weavers and farmers vulnerable.",
    "Cooperatives (like weaver groups) are vital to help producers bypass exploitative middle-men.",
    "Market outcomes are unequal, reinforcing social and economic disparities."
  ],
  "exercises": [
    {
      "id": "c7c8-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc8-mcq-1",
      "question": "<div style='text-align: justify;'>Who grows cotton on small patches of land in Kurnool?</div>",
      "options": [
        "A):   Wholesaler",
        "B):   Small farmer like Swapna",
        "C):   Industrial exporter",
        "D):   Weaver"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Small-scale farmers are the primary producers who plant and harvest cotton pods.</div>"
    },
    {
      "id": "cc8-mcq-2",
      "question": "<div style='text-align: justify;'>Where is the major cotton market in Andhra Pradesh located?</div>",
      "options": [
        "A):   Hyderabad",
        "B):   Vijayawada",
        "C):   Kurnool",
        "D):   Guntur"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Kurnool is a major cotton trading hub in Andhra Pradesh.</div>"
    },
    {
      "id": "cc8-mcq-3",
      "question": "<div style='text-align: justify;'>Why do small farmers borrow money from local traders?</div>",
      "options": [
        "A):   To buy seeds, fertilisers, and pesticides",
        "B):   To buy luxury cars",
        "C):   To build schools",
        "D):   For overseas travel"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>High input costs force poor farmers to seek credit from informal lenders.</div>"
    },
    {
      "id": "cc8-mcq-4",
      "question": "<div style='text-align: justify;'>A factory where cotton seeds are separated and cotton is pressed into bales is a:</div>",
      "options": [
        "A):   Spinning mill",
        "B):   Weaving cooperative",
        "C):   Garment factory",
        "D):   Ginning mill"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Ginning mills process raw cotton by cleaning it and pressing it into bales.</div>"
    },
    {
      "id": "cc8-mcq-5",
      "question": "<div style='text-align: justify;'>The system where merchants supply yarn and receive finished cloth from weavers is the:</div>",
      "options": [
        "A):   Putting-out system",
        "B):   Retail system",
        "C):   Franchise system",
        "D):   Direct sale system"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The putting-out system allows merchants to control raw materials and buy back cloth cheaply.</div>"
    },
    {
      "id": "cc8-mcq-6",
      "question": "<div style='text-align: justify;'>Which mill spins processed cotton bales into yarn threads?</div>",
      "options": [
        "A):   Ginning mill",
        "B):   Spinning mill",
        "C):   Garment exporter",
        "D):   Weaving loom"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Spinning mills buy cotton bales and turn them into spools of yarn.</div>"
    },
    {
      "id": "cc8-mcq-7",
      "question": "<div style='text-align: justify;'>Weavers weave yarn threads into cloth in their homes using:</div>",
      "options": [
        "A):   Sewing machines",
        "B):   Printing presses",
        "C):   Handlooms and powerlooms",
        "D):   Dyeing vats"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Looms are hand-operated or power-run machines used to weave threads into fabric.</div>"
    },
    {
      "id": "cc8-mcq-8",
      "question": "<div style='text-align: justify;'>In a garment exporting factory, cotton cloth is stitched into:</div>",
      "options": [
        "A):   Iron rods",
        "B):   Paper boxes",
        "C):   Plastic sheets",
        "D):   Shirts and readymade clothes"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Garment factories assemble, stitch, and pack readymade apparel for export.</div>"
    },
    {
      "id": "cc8-mcq-9",
      "question": "<div style='text-align: justify;'>Who buys shirts from exporters to sell in large supermarkets in the USA?</div>",
      "options": [
        "A):   Foreign businesspersons",
        "B):   Small farmers",
        "C):   Local weavers",
        "D):   Street hawkers"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Foreign retail buyers purchase large shipments of clothes from exporters.</div>"
    },
    {
      "id": "cc8-mcq-10",
      "question": "<div style='text-align: justify;'>In the market chain of a shirt, who makes the maximum profit?</div>",
      "options": [
        "A):   Small cotton farmer",
        "B):   Factory worker",
        "C):   Foreign businessperson/Large retailer",
        "D):   Local handloom weaver"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Large foreign retail chains command high prices in malls, capturing the highest profit margin.</div>"
    },
    {
      "id": "cc8-mcq-11",
      "question": "<div style='text-align: justify;'>Because of her loan, Swapna had to sell her cotton to:</div>",
      "options": [
        "A):   The Kurnool market",
        "B):   The trader",
        "C):   A supermarket",
        "D):   The government"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Swapna had promised to sell all her cotton to the trader who lent her money.</div>"
    },
    {
      "id": "cc8-mcq-12",
      "question": "<div style='text-align: justify;'>How much money had Swapna borrowed from the trader?</div>",
      "options": [
        "A):   ₹500",
        "B):   ₹1,000",
        "C):   ₹2,500",
        "D):   ₹10,000"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Swapna borrowed ₹2,500 from the trader to buy seeds and fertilisers.</div>"
    },
    {
      "id": "cc8-mcq-13",
      "question": "<div style='text-align: justify;'>The cloth merchants who give yarn to weavers are from which market?</div>",
      "options": [
        "A):   Erode",
        "B):   Kurnool",
        "C):   Delhi",
        "D):   Mumbai"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Cloth merchants at the Erode market give yarn to weavers.</div>"
    },
    {
      "id": "cc8-mcq-14",
      "question": "<div style='text-align: justify;'>A big problem of the putting-out system for weavers is that they:</div>",
      "options": [
        "A):   Earn huge profits",
        "B):   Choose their own buyers",
        "C):   Own large factories",
        "D):   Depend on merchants who pay low rates"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Weavers depend fully on merchants, who pay them very low rates.</div>"
    },
    {
      "id": "cc8-mcq-15",
      "question": "<div style='text-align: justify;'>Workers in garment exporting factories are mostly employed on a:</div>",
      "options": [
        "A):   Permanent basis",
        "B):   Temporary basis",
        "C):   Government basis",
        "D):   Family basis"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Exporters hire workers on a temporary basis to save money.</div>"
    },
    {
      "id": "cc8-mcq-16",
      "question": "<div style='text-align: justify;'>About how much does a tailor in the export factory earn in a month?</div>",
      "options": [
        "A):   ₹3,000",
        "B):   ₹30,000",
        "C):   ₹50,000",
        "D):   ₹1,00,000"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>A tailor in the export factory earns only about ₹3,000 a month.</div>"
    },
    {
      "id": "cc8-mcq-17",
      "question": "<div style='text-align: justify;'>After cleaning at the ginning mill, cotton is pressed into:</div>",
      "options": [
        "A):   Yarn",
        "B):   Shirts",
        "C):   Cloth",
        "D):   Bales"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The ginning mill cleans cotton and presses it into bales.</div>"
    },
    {
      "id": "cc8-mcq-18",
      "question": "<div style='text-align: justify;'>The spinning mill sells yarn to:</div>",
      "options": [
        "A):   Supermarkets",
        "B):   Farmers",
        "C):   Yarn dealers or merchants",
        "D):   Customers"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The spinning mill sells yarn to yarn dealers or merchants.</div>"
    },
    {
      "id": "cc8-mcq-19",
      "question": "<div style='text-align: justify;'>In the market chain, small farmers and weavers earn:</div>",
      "options": [
        "A):   Huge profits",
        "B):   Barely enough for daily needs",
        "C):   More than exporters",
        "D):   More than foreign buyers"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The actual producers earn barely enough for their daily needs.</div>"
    },
    {
      "id": "cc8-mcq-20",
      "question": "<div style='text-align: justify;'>Garment exporters pay low wages to their workers in order to:</div>",
      "options": [
        "A):   Help the workers",
        "B):   Help the farmers",
        "C):   Help the weavers",
        "D):   Earn more profit"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Exporters cut wages and costs to make bigger profits.</div>"
    }
  ],
  "summary": [
    "The chapter 'A Shirt in the Market' traces the market chain from a cotton grower to an overseas consumer, examines the putting-out system of Erode weavers, details factory employment conditions, and highlights the unequal distribution of profits in commerce."
  ]
};
