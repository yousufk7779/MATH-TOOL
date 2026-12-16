import { ChapterContent } from "../types";

const themeColor = "#FF1744"; // Matches getChapterGradient for c7-civ-7 (Premium Red)

export const c7Civ7: ChapterContent = {
  "id": "c7-civ-7",
  "number": 7,
  "title": "Markets Around Us",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #C6F8FF; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #C6F8FF; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #C6F8FF; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #C6F8FF; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #C6F8FF !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #C6F8FF; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #C6F8FF; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #C6F8FF; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #C6F8FF; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00E5FF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Markets</div><div class=\"pr s\">We visit markets to buy many things like vegetables, soap, toothpaste, masala, bread, rice and clothes.</div><div class=\"pr s\">There are different types of marketplaces: weekly markets, neighbourhood shops, shopping complexes and malls.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Weekly Markets</div><div class=\"pr s\">A <span class=\"lb\">weekly market</span> is not a permanent shop. It is held on a <span class=\"lb\">specific day of the week</span>. Traders set up temporary stalls for the day.</div><div class=\"pr s\">Things are <span class=\"lb\">much cheaper</span> here because:</div><div class=\"li\"><span>•</span><span>Traders do not have to pay rent, electricity or worker wages.</span></div><div class=\"li\"><span>•</span><span>Competition keeps prices low.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Shops in the Neighbourhood</div><div class=\"pr s\">Unlike weekly markets, neighbourhood shops are <span class=\"lb\">permanent structures</span>.</div><div class=\"li\"><span>•</span><span>They are very convenient because they are near our homes and open all week.</span></div><div class=\"li\"><span>•</span><span>Buyers and sellers know each other.</span></div><div class=\"li\"><span>•</span><span>Goods can also be purchased on credit <span class=\"nb\">(to be paid later).</span></span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Shopping Complexes and Malls</div><div class=\"pr s\">These are large, multi-storey, air-conditioned urban buildings with shops on different floors. They sell both branded and non-branded goods.</div><div class=\"pr s\">Branded products are promoted through advertisements, claim high quality and are highly expensive.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. The Chain of Markets</div><div class=\"pr s\">Goods are produced in factories or farms but are not sold directly to consumers. A <span class=\"lb\">chain of markets</span> links them.</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 256\"><polygon fill=\"#4E342E\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"60,10 240,10 240,48 60,48\"/><text x=\"150\" y=\"34.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Factory or farm</text><line x1=\"150\" x2=\"150\" y1=\"50\" y2=\"72\" stroke=\"#C6F8FF\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#C6F8FF\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m143 64 7 8 7-8\"/><polygon fill=\"#1565C0\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"60,76 240,76 240,114 60,114\"/><text x=\"150\" y=\"100.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Wholesale trader</text><line x1=\"150\" x2=\"150\" y1=\"116\" y2=\"138\" stroke=\"#C6F8FF\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#C6F8FF\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m143 130 7 8 7-8\"/><polygon fill=\"#6A1B9A\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"60,142 240,142 240,180 60,180\"/><text x=\"150\" y=\"166.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Retailer</text><line x1=\"150\" x2=\"150\" y1=\"182\" y2=\"204\" stroke=\"#C6F8FF\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#C6F8FF\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m143 196 7 8 7-8\"/><polygon fill=\"#2E7D32\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"60,208 240,208 240,246 60,246\"/><text x=\"150\" y=\"232.3\" fill=\"#FFF\" font-size=\"15\" font-weight=\"700\" text-anchor=\"middle\">Consumer</text></svg><div class=\"diagram-caption\">Chain of markets</div></div><div class=\"li\"><span>1.</span><span>A <span class=\"lb\">wholesale trader</span> buys goods in large quantities and sells them to smaller traders.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Retailers</span> (hawkers or neighbourhood shopkeepers) buy them and sell them to consumers.</span></div></div>\n</div>",
  "htmlExercises": {
    "c7c7-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #C6F8FF; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #C6F8FF; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #C6F8FF; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #C6F8FF; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #C6F8FF !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #C6F8FF; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #C6F8FF; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #C6F8FF; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #C6F8FF; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00E5FF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">In what ways is a hawker different from a shop owner?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l eq\" style=\"font-size:13.5px\"><tr><th>Hawker</th><th>Shop owner</th></tr><tr><td><span class=\"lb\">Structure:</span> No permanent shop. Sells on streets or carts.</td><td><span class=\"lb\">Structure:</span> Has a permanent, licensed shop in a fixed place.</td></tr><tr><td><span class=\"lb\">Expenses:</span> Very low. No rent or electricity bills.</td><td><span class=\"lb\">Expenses:</span> Higher. Pays rent, electricity and taxes.</td></tr><tr><td><span class=\"lb\">Products and price:</span> Sells cheap, unbranded daily goods.</td><td><span class=\"lb\">Products and price:</span> Sells both branded and costlier goods.</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">A hawker has no permanent shop, low expenses and cheap goods. A shop owner has a permanent shop, higher expenses and costlier goods.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Compare and contrast a weekly market and a shopping complex on the following: Kind of goods sold, Prices of goods, Sellers, Buyers.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"tw\"><table class=\"dt l eq\" style=\"font-size:13.5px\"><tr><th>Weekly market</th><th>Shopping complex</th></tr><tr><td><span class=\"lb\">Kind of goods sold:</span> Unbranded daily utilities like vegetables and utensils</td><td><span class=\"lb\">Kind of goods sold:</span> Branded clothes, electronics and luxury items</td></tr><tr><td><span class=\"lb\">Prices of goods:</span> Very low <span class=\"nb\">(cheap)</span></td><td><span class=\"lb\">Prices of goods:</span> High <span class=\"nb\">(costlier)</span></td></tr><tr><td><span class=\"lb\">Sellers:</span> Small local traders</td><td><span class=\"lb\">Sellers:</span> Big business owners, MNCs</td></tr><tr><td><span class=\"lb\">Buyers:</span> Low-income and local residents</td><td><span class=\"lb\">Buyers:</span> High-income, wealthy urban people</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">A weekly market sells cheap daily goods to local people. A shopping complex sells costly branded goods to wealthy people.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Explain how a chain of markets is formed. What purpose does it serve?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Formation</div><div class=\"li\"><span>1.</span><span>Goods are produced on farms or in factories.</span></div><div class=\"li\"><span>2.</span><span>A <span class=\"lb\">wholesale trader</span> buys them in large quantities.</span></div><div class=\"li\"><span>3.</span><span>Smaller <span class=\"lb\">retailers</span> (shopkeepers or hawkers) buy them from wholesalers.</span></div><div class=\"li\"><span>4.</span><span>Finally, consumers buy them.</span></div><div class=\"li\"><span>5.</span><span>This sequence links producers to consumers in a <span class=\"lb\">chain of markets</span>.</span></div><div class=\"sec\">Purpose</div><div class=\"li\"><span>1.</span><span>It makes goods produced in far-off places easily accessible in local neighbourhoods.</span></div><div class=\"li\"><span>2.</span><span>It creates employment for many traders.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It is formed when goods pass from producers to wholesalers, retailers and consumers. It brings far-off goods to us and creates employment.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">'All persons have equal rights to visit any shop in a marketplace.' Do you think this is true of shops with expensive products? Explain with examples.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Legally:</span> Yes, every citizen has equal rights to enter any public shop under the Constitution.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Practically:</span> No, it is not always true for expensive branded stores. Poor people feel out of place and hesitate to enter.</span></div><div class=\"li\"><span>3.</span><span>Sometimes, security guards or shopkeepers discriminate against poorly dressed people. They judge them as unable to buy.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It is true legally, but not always true practically.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 5:</div><div class=\"q-text\">'Buying and selling can take place without going to a marketplace.' Explain this statement with the help of examples.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Buying and selling can happen without visiting physical shops due to modern technology:</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Online shopping:</span> We can browse and order clothes, books or food using apps <span class=\"nb\">(like Amazon)</span> and get them delivered home.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Phone orders:</span> We can call local grocery or medical stores to order goods.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Digital payments:</span> Credit cards and UPI make payments possible from anywhere.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">We can buy through online shopping, phone orders and digital payments.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter introduces weekly markets, neighbourhood shops, urban complexes, chain of markets, and modern e-commerce buying.",
  "definitions": [
    {
      "term": "Weekly Market",
      "description": "A temporary market held once a week at a specific place."
    },
    {
      "term": "Wholesaler",
      "description": "A trader who buys goods in large bulk quantities directly from producers and sells to other traders."
    },
    {
      "term": "Retailer",
      "description": "A small trader who sells goods directly to final consumers (e.g., neighbourhood shopkeeper)."
    }
  ],
  "keyPoints": [
    "Weekly markets offer low-price goods due to high competition and low overhead costs.",
    "Neighbourhood shops provide convenience and allow purchases on credit.",
    "Urban complexes sell expensive branded items targeted at wealthy buyers.",
    "Online shopping platforms represent a virtual market functioning without physical stores."
  ],
  "formulas": [],
  "crux": [
    "Different market formats serve different socioeconomic consumer groups.",
    "A chain of markets transfers products from producers through wholesalers and retailers to consumers.",
    "Social inequality is reflected in the consumer base of weekly markets vs luxury malls.",
    "E-commerce allows transaction execution without physical market visits."
  ],
  "exercises": [
    {
      "id": "c7c7-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc7-mcq-1",
      "question": "<div style='text-align: justify;'>A market that is held on a specific day of the week is a:</div>",
      "options": [
        "A):   Weekly market",
        "B):   Shopping complex",
        "C):   Wholesale market",
        "D):   Departmental store"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Weekly markets are held on one particular day of the week, with traders shifting locations daily.</div>"
    },
    {
      "id": "cc7-mcq-2",
      "question": "<div style='text-align: justify;'>In weekly markets, the price of goods is usually:</div>",
      "options": [
        "A):   Extremely high",
        "B):   Very cheap",
        "C):   Doubled",
        "D):   Fixed and non-negotiable"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Traders do not pay shop rent or worker wages, passing on savings as low prices.</div>"
    },
    {
      "id": "cc7-mcq-3",
      "question": "<div style='text-align: justify;'>A person who sells daily items on streets or using a pushcart is a:</div>",
      "options": [
        "A):   Wholesale trader",
        "B):   Factory owner",
        "C):   Hawker",
        "D):   Industrial exporter"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Hawkers are mobile retailers who carry goods to residential lanes on carts.</div>"
    },
    {
      "id": "cc7-mcq-4",
      "question": "<div style='text-align: justify;'>Which of the following describes a permanent neighbourhood shop?</div>",
      "options": [
        "A):   A temporary weekly stall",
        "B):   A cart that moves around the city",
        "C):   A blanket spread on a pavement",
        "D):   A fixed structure with a permanent trade licence"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Permanent shops operate from fixed roadside structures all through the week.</div>"
    },
    {
      "id": "cc7-mcq-5",
      "question": "<div style='text-align: justify;'>Large, multi-storey, air-conditioned urban buildings with shops on different floors are:</div>",
      "options": [
        "A):   Weekly bazaars",
        "B):   Shopping complexes and malls",
        "C):   Neighbourhood kiosks",
        "D):   Wholesale mandis"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Malls are modern urban shopping complexes that house multiple brands.</div>"
    },
    {
      "id": "cc7-mcq-6",
      "question": "<div style='text-align: justify;'>A trader who buys goods in very large quantities from producers is a:</div>",
      "options": [
        "A):   Wholesale trader",
        "B):   Retailer",
        "C):   Street hawker",
        "D):   Final consumer"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Wholesalers purchase bulk loads from farms/factories and distribute them to smaller traders.</div>"
    },
    {
      "id": "cc7-mcq-7",
      "question": "<div style='text-align: justify;'>The final link in the chain who sells goods directly to the consumer is the:</div>",
      "options": [
        "A):   Wholesaler",
        "B):   Farmer",
        "C):   Retailer",
        "D):   Manufacturer"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Retailers buy from wholesalers and sell to the public in small quantities.</div>"
    },
    {
      "id": "cc7-mcq-8",
      "question": "<div style='text-align: justify;'>What links producers and final consumers through a series of traders?</div>",
      "options": [
        "A):   Food chain",
        "B):   Chain of markets",
        "C):   Water cycle",
        "D):   Tectonic system"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The chain of markets refers to the interconnected network of wholesale and retail traders.</div>"
    },
    {
      "id": "cc7-mcq-9",
      "question": "<div style='text-align: justify;'>Buying and selling without visiting a physical market is enabled by:</div>",
      "options": [
        "A):   Air mail",
        "B):   Postal cheques",
        "C):   Library cards",
        "D):   E-commerce and online shopping"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>E-commerce sites (like Amazon) allow online ordering and home delivery of products.</div>"
    },
    {
      "id": "cc7-mcq-10",
      "question": "<div style='text-align: justify;'>A person who buys goods from the market for personal use is a:</div>",
      "options": [
        "A):   Consumer",
        "B):   Producer",
        "C):   Wholesaler",
        "D):   Distributor"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Consumers are the final users of any product or service sold in the market.</div>"
    },
    {
      "id": "cc7-mcq-11",
      "question": "<div style='text-align: justify;'>Traders in a weekly market sell from:</div>",
      "options": [
        "A):   Permanent shops",
        "B):   Temporary stalls set up for the day",
        "C):   Large malls",
        "D):   Factories"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Weekly market traders set up temporary stalls for the day.</div>"
    },
    {
      "id": "cc7-mcq-12",
      "question": "<div style='text-align: justify;'>A big advantage of neighbourhood shops is that they are:</div>",
      "options": [
        "A):   Open only one day a week",
        "B):   Far from our homes",
        "C):   Near our homes and open all week",
        "D):   Selling only luxury goods"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Neighbourhood shops are close to home and open on all days.</div>"
    },
    {
      "id": "cc7-mcq-13",
      "question": "<div style='text-align: justify;'>At a neighbourhood shop, we can often buy goods on:</div>",
      "options": [
        "A):   Credit, to be paid later",
        "B):   Auction",
        "C):   Lottery",
        "D):   Free of cost"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Shopkeepers know buyers, so they often sell goods on credit.</div>"
    },
    {
      "id": "cc7-mcq-14",
      "question": "<div style='text-align: justify;'>Products promoted through advertisements and claiming high quality are:</div>",
      "options": [
        "A):   Unbranded goods",
        "B):   Second-hand goods",
        "C):   Waste goods",
        "D):   Branded goods"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Branded goods are advertised, claim high quality and are costly.</div>"
    },
    {
      "id": "cc7-mcq-15",
      "question": "<div style='text-align: justify;'>Shopping complexes and malls sell:</div>",
      "options": [
        "A):   Only vegetables",
        "B):   Only unbranded goods",
        "C):   Both branded and non-branded goods",
        "D):   Only second-hand goods"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Malls sell both branded and non-branded goods.</div>"
    },
    {
      "id": "cc7-mcq-16",
      "question": "<div style='text-align: justify;'>Which is the correct order in the chain of markets?</div>",
      "options": [
        "A):   Retailer → Wholesaler → Factory → Consumer",
        "B):   Consumer → Retailer → Wholesaler → Factory",
        "C):   Wholesaler → Consumer → Factory → Retailer",
        "D):   Factory or farm → Wholesaler → Retailer → Consumer"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Goods move from producer to wholesaler, then retailer, then consumer.</div>"
    },
    {
      "id": "cc7-mcq-17",
      "question": "<div style='text-align: justify;'>Who mostly shops in costly malls and shopping complexes?</div>",
      "options": [
        "A):   Only low-income people",
        "B):   High-income, wealthy people",
        "C):   Only farmers",
        "D):   Only small children"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Costly branded goods in malls are bought mostly by wealthy people.</div>"
    },
    {
      "id": "cc7-mcq-18",
      "question": "<div style='text-align: justify;'>Compared with a shop owner, a hawker has:</div>",
      "options": [
        "A):   Higher rent to pay",
        "B):   Big electricity bills",
        "C):   Very low expenses with no rent",
        "D):   A large air-conditioned shop"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>A hawker has no shop, so pays no rent or electricity bills.</div>"
    },
    {
      "id": "cc7-mcq-19",
      "question": "<div style='text-align: justify;'>Under the Constitution, who has the right to enter any public shop?</div>",
      "options": [
        "A):   Every citizen",
        "B):   Only rich people",
        "C):   Only shopkeepers",
        "D):   Only officials"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Legally, every citizen has an equal right to enter any public shop.</div>"
    },
    {
      "id": "cc7-mcq-20",
      "question": "<div style='text-align: justify;'>Besides bringing far-off goods to us, a chain of markets also:</div>",
      "options": [
        "A):   Closes local shops",
        "B):   Raises shop rents",
        "C):   Stops all trade",
        "D):   Creates jobs for many traders"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The chain of markets gives employment to many traders.</div>"
    }
  ],
  "summary": [
    "The chapter 'Markets Around Us' contrasts weekly markets, neighbourhood shops, and modern urban shopping malls. It explains the trading channels (chain of markets) that connect agricultural and industrial producers to consumers, and details virtual markets operating online."
  ]
};
