import { ChapterContent } from "../types";

const themeColor = "#FEC15E"; // Matches getChapterGradient for c7-civ-6 (Teal)

export const c7Civ6: ChapterContent = {
  "id": "c7-civ-6",
  "number": 6,
  "title": "Understanding Media",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FFD54F; color: #FFF2D0; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FFD54F; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FFD54F; padding-right: 9px; color: #FFF2D0; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FFD54F; font-weight: 700; color: #FFF2D0; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 213, 79, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FFD54F; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FFD54F !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 213, 79, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FFD54F !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFF2D0; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFF2D0 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FFD54F !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 213, 79, 0.15); border: 1px solid #FFD54F; color: #FFF2D0; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 213, 79, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 213, 79, 0.2); color: #FFF2D0; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFF2D0; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFF2D0; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FFD54F; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Mass Media</div><div class=\"pr\">The word <span class=\"lb\">media</span> refers to all means of communication, from a phone call to national news. Media plays a vital role in our lives. It connects us with national and global events.</div><div class=\"pr s\">Television, radio and newspapers are called <span class=\"lb\">mass media</span> because they reach millions of people across the country and the world at the same time.</div><div class=\"pr s\">Media can be print or electronic.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Media and Money</div><div class=\"li\"><span>1.</span><span>The technologies that mass media uses (studios, cameras, satellites) are highly expensive.</span></div><div class=\"li\"><span>2.</span><span>So, most television channels and newspapers are owned by big business houses.</span></div><div class=\"li\"><span>3.</span><span>Media houses earn money by showing <span class=\"lb\">advertisements</span> for products like chocolates, cars and clothes.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Independent Media</div><div class=\"pr s\">An <span class=\"lb\">independent media</span> is free from control or influence by the government or business houses. It is crucial in a democracy.</div><div class=\"pr s\">It ensures that the news we receive is balanced and presents all points of view without bias.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Setting the Agenda</div><div class=\"pr s\">The media plays a major role in deciding which stories to focus on.</div><div class=\"pr\">By highlighting certain issues (like water shortages or food safety), it shapes public opinion and forces the government to take action. This is called <span class=\"lb\">setting the agenda</span>.</div></div>\n</div>",
  "htmlExercises": {
    "c7c6-ex-all": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #FFD54F; color: #FFF2D0; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #FFD54F; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #FFD54F; padding-right: 9px; color: #FFF2D0; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #FFD54F; font-weight: 700; color: #FFF2D0; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(255, 213, 79, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #FFD54F; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #FFD54F !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(255, 213, 79, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #FFD54F !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #FFF2D0; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #FFF2D0 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #FFD54F !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(255, 213, 79, 0.15); border: 1px solid #FFD54F; color: #FFF2D0; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(255, 213, 79, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(255, 213, 79, 0.2); color: #FFF2D0; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #FFF2D0; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #FFF2D0; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #FFD54F; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">In what ways does the media play an important role in a democracy?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Informing citizens:</span> It tells people about government decisions, policies and national news.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Forming public opinion:</span> It provides a platform for citizens to discuss issues, share opinions and protest against bad policies.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Ensuring accountability:</span> It highlights corruption and tracks if political leaders are fulfilling their promises.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It informs citizens, forms public opinion and ensures accountability.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Can you give this diagram a title? What do you understand about the link between media and big business from this diagram?</div><div class=\"diagram-card\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 236\"><polygon fill=\"#6A1B9A\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"95,10 225,10 225,58 95,58\"/><text x=\"160\" y=\"29.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Big business</text><text x=\"160\" y=\"48.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">houses</text><polygon fill=\"#1565C0\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"176,172 312,172 312,220 176,220\"/><text x=\"244\" y=\"191.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">TV channels,</text><text x=\"244\" y=\"210.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">newspapers, radio</text><polygon fill=\"#2E7D32\" stroke=\"#FFF\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" points=\"10,172 138,172 138,220 10,220\"/><text x=\"74\" y=\"191.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">Readers and</text><text x=\"74\" y=\"210.9\" fill=\"#FFF\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">viewers</text><line x1=\"196\" x2=\"234\" y1=\"62\" y2=\"168\" stroke=\"#FFF2D0\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#FFF2D0\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"m227.3 162 6.7 6 1.4-8.9\"/><line x1=\"172\" x2=\"142\" y1=\"196\" y2=\"196\" stroke=\"#FFF2D0\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#FFF2D0\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M149.9 191.7 142 196l7.9 4.3\"/><line x1=\"84\" x2=\"124\" y1=\"168\" y2=\"62\" stroke=\"#FFF2D0\" stroke-linecap=\"round\" stroke-width=\"2.4\"/><path fill=\"none\" stroke=\"#FFF2D0\" stroke-linecap=\"round\" stroke-width=\"2.4\" d=\"M125.2 70.9 124 62l-6.8 5.9\"/><text x=\"264\" y=\"108.7\" fill=\"#FFF2D0\" font-size=\"13.5\" font-weight=\"600\" text-anchor=\"middle\">own and</text><text x=\"264\" y=\"126.7\" fill=\"#FFF2D0\" font-size=\"13.5\" font-weight=\"600\" text-anchor=\"middle\">advertise in</text><text x=\"54\" y=\"108.7\" fill=\"#FFF2D0\" font-size=\"13.5\" font-weight=\"600\" text-anchor=\"middle\">buy products,</text><text x=\"54\" y=\"126.7\" fill=\"#FFF2D0\" font-size=\"13.5\" font-weight=\"600\" text-anchor=\"middle\">pay money</text><text x=\"157\" y=\"140.7\" fill=\"#FFF2D0\" font-size=\"13.5\" font-weight=\"600\" text-anchor=\"middle\">show</text><text x=\"157\" y=\"157.7\" fill=\"#FFF2D0\" font-size=\"13.5\" font-weight=\"600\" text-anchor=\"middle\">adverts to</text></svg><div class=\"diagram-caption\">Media and big business</div></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Title</div><div class=\"pr s\">\"How Media and Big Businesses are Connected\"</div><div class=\"sec\">Understanding the link</div><div class=\"li\"><span>1.</span><span>Big business houses own many TV channels, newspapers and radio stations.</span></div><div class=\"li\"><span>2.</span><span>They use these media channels to advertise their own products.</span></div><div class=\"li\"><span>3.</span><span>Readers and viewers see these advertisements and buy those products.</span></div><div class=\"li\"><span>4.</span><span>In this way, money flows back to the big business houses.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Big businesses own the media and advertise in it. People buy the products, and the money flows back to the businesses.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">You have read about the ways in which the media 'sets the agenda'. What kind of effect does this have in a democracy? Provide two examples to support your point of view.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">Effect in democracy</div><div class=\"li\"><span>1.</span><span>The media selects which issues to focus on.</span></div><div class=\"li\"><span>2.</span><span>This draws public attention to key matters that need immediate action and helps shape national priorities.</span></div><div class=\"sec\">Examples</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Cola pesticides controversy:</span> The media reported high pesticide levels in Coca-Cola. This forced the government to set safety standards.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Drinking water shortage:</span> The media often highlights the lack of drinking water in villages. This forces government departments to act.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It draws public attention to key matters and shapes national priorities. Examples: cola pesticides and drinking water shortage.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">As a class project, decide to focus on a particular news topic and cut out stories from different newspapers on this. Also watch the coverage of this topic on TV news. Compare two newspapers and write down the similarity and differences in their reports. It might help to ask the following questions:</div><div class=\"opt\">(a) What information is this article providing?</div><div class=\"opt\">(b) What information is it leaving out?</div><div class=\"opt\">(c) From whose point of view is the article being written?</div><div class=\"opt\">(d) Whose point of view is being left out and why?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Here is a comparison of two newspaper reports covering a factory protest.</div><div class=\"sec\">Similarity</div><div class=\"pr s\">Both newspapers cover the same main event <span class=\"nb\">(the protest)</span> at the same factory on the same day.</div><div class=\"sec\">Differences</div><div class=\"tw\"><table class=\"dt l eq\" style=\"font-size:13.5px\"><tr><th>Newspaper A</th><th>Newspaper B</th></tr><tr><td>Reports that the protest is causing traffic jams and public inconvenience</td><td>Reports that workers are protesting due to bad working conditions and low wages</td></tr><tr><td>Leaves out the workers' grievances</td><td>Leaves out public traffic issues</td></tr><tr><td>Written from the factory owners' point of view</td><td>Written from the workers' point of view</td></tr></table></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Both cover the same protest. Newspaper A takes the owners' point of view and Newspaper B takes the workers'.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 5:</div><div class=\"q-text\">Do projects (solo, pair or group) about types of advertisements. Create commercial advertisements about some products and social advertisements about public health, road safety and the need to save water and energy.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Commercial advertisement:</span> \"Buy Bright Toothpaste for sparkling white teeth and fresh breath!\"</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Social advertisement <span class=\"nb\">(road safety):</span></span> \"Alert Today, Alive Tomorrow! Always wear a helmet while riding.\"</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">A commercial advertisement sells a product. A social advertisement educates the public, as on road safety.</span></div></div></div>\n</div>"
  },
  "introduction": "This chapter introduces mass media, how it links with business and money, the meaning of independent reporting, and media agenda setting.",
  "definitions": [
    {
      "term": "Media",
      "description": "All means of communication, ranging from phone calls to television networks."
    },
    {
      "term": "Public Protest",
      "description": "When a large number of people gather to publicly express opposition to an issue."
    },
    {
      "term": "Censorship",
      "description": "The power of the government to prevent media from publishing or broadcasting certain news or scenes."
    }
  ],
  "keyPoints": [
    "Television, radio, and newspapers are called mass media because they reach millions of people globally.",
    "Technology changes quickly, and media uses expensive setups to broadcast.",
    "An independent media is necessary to present balanced, unbiased news reports.",
    "Media sets the agenda by highlighting specific issues like pollution or health."
  ],
  "formulas": [],
  "crux": [
    "Mass media requires heavy investment, linking it closely to big business houses.",
    "Advertisements are the major source of revenue for independent media houses.",
    "A balanced report shares both sides of a story without taking a stance.",
    "Censorship allows governments to restrict content in the interest of national safety."
  ],
  "exercises": [
    {
      "id": "c7c6-ex-all",
      "name": "Chapter Solutions",
      "questions": []
    }
  ],
  "examples": [],
  "mcqs": [
    {
      "id": "cc6-mcq-1",
      "question": "<div style='text-align: justify;'>What does the term 'media' refer to?</div>",
      "options": [
        "A):   Only telephone networks",
        "B):   Various means of communication in society",
        "C):   Reading storybooks at school",
        "D):   Playing outdoor games"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Media represents the channels of communication through which news, values, and information spread.</div>"
    },
    {
      "id": "cc6-mcq-2",
      "question": "<div style='text-align: justify;'>TV, radio, and newspapers are called mass media because they reach:</div>",
      "options": [
        "A):   Only a few family members",
        "B):   Only school classrooms",
        "C):   Millions of people at the same time",
        "D):   Only government offices"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Mass media has a massive outreach, connecting with millions of people simultaneously.</div>"
    },
    {
      "id": "cc6-mcq-3",
      "question": "<div style='text-align: justify;'>Which of the following is a classic example of print media?</div>",
      "options": [
        "A):   Newspaper",
        "B):   Television",
        "C):   Radio broadcast",
        "D):   YouTube video"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Newspapers, magazines, and booklets are forms of printed communication.</div>"
    },
    {
      "id": "cc6-mcq-4",
      "question": "<div style='text-align: justify;'>Why does mass media require a massive amount of money to operate?</div>",
      "options": [
        "A):   It needs expensive technology, studios, and staff",
        "B):   It buys toys for distribution",
        "C):   It is run purely by charity",
        "D):   It relies only on raw paper"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Satellites, high-end studios, cameras, and technical staff make mass media operations expensive.</div>"
    },
    {
      "id": "cc6-mcq-5",
      "question": "<div style='text-align: justify;'>How does independent mass media earn most of its operating revenue?</div>",
      "options": [
        "A):   Through student donations",
        "B):   Selling second-hand paper",
        "C):   Charging local libraries",
        "D):   By broadcasting advertisements"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Showing commercial advertisements is the primary source of income for media channels.</div>"
    },
    {
      "id": "cc6-mcq-6",
      "question": "<div style='text-align: justify;'>An 'independent media' means that:</div>",
      "options": [
        "A):   The government runs it completely",
        "B):   No one controls or influences its news coverage",
        "C):   It only plays music and movies",
        "D):   It is operated by minor children"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Independent media reports fairly, without pressure from politicians or business.</div>"
    },
    {
      "id": "cc6-mcq-7",
      "question": "<div style='text-align: justify;'>Media's power to highlight specific news stories to draw public attention is called:</div>",
      "options": [
        "A):   Business planning",
        "B):   Press censorship",
        "C):   Setting the agenda",
        "D):   Solidarity"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>By selecting what is news, media directs what society thinks and debates.</div>"
    },
    {
      "id": "cc6-mcq-8",
      "question": "<div style='text-align: justify;'>Censorship refers to the power of:</div>",
      "options": [
        "A):   People to protest",
        "B):   Kids to play games",
        "C):   Advertisers to set pricing",
        "D):   Government to block media from publishing certain news"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Censorship is the legal restriction of media content by state authorities.</div>"
    },
    {
      "id": "cc6-mcq-9",
      "question": "<div style='text-align: justify;'>Which drink controversy led the media to publish reports on pesticide levels?</div>",
      "options": [
        "A):   Fresh milk controversy",
        "B):   Cola soft drinks controversy",
        "C):   Tea dust controversy",
        "D):   Orange juice controversy"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The pesticide content in aerated soft drinks was exposed by investigative media reporting.</div>"
    },
    {
      "id": "cc6-mcq-10",
      "question": "<div style='text-align: justify;'>An advertisement designed to educate the public on issues like health or safety is a:</div>",
      "options": [
        "A):   Social advertisement",
        "B):   Commercial advertisement",
        "C):   Political banner",
        "D):   Corporate card"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Social advertisements spread awareness, e.g. about road safety and saving water.</div>"
    },
    {
      "id": "cc6-mcq-11",
      "question": "<div style='text-align: justify;'>Television and radio are examples of:</div>",
      "options": [
        "A):   Print media",
        "B):   Electronic media",
        "C):   Handwritten notes",
        "D):   Wall paintings"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>TV and radio work with electronic technology, so they are electronic media.</div>"
    },
    {
      "id": "cc6-mcq-12",
      "question": "<div style='text-align: justify;'>Most TV channels and newspapers are owned by:</div>",
      "options": [
        "A):   School children",
        "B):   Farmers",
        "C):   Big business houses",
        "D):   Village panchayats"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Mass media is costly to run, so big business houses own most of it.</div>"
    },
    {
      "id": "cc6-mcq-13",
      "question": "<div style='text-align: justify;'>An advertisement that tries to sell a product like toothpaste is a:</div>",
      "options": [
        "A):   Social advertisement",
        "B):   Public notice",
        "C):   News report",
        "D):   Commercial advertisement"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>A commercial advertisement aims to sell a product.</div>"
    },
    {
      "id": "cc6-mcq-14",
      "question": "<div style='text-align: justify;'>The media connects us with:</div>",
      "options": [
        "A):   National and global events",
        "B):   Only our family",
        "C):   Only our street",
        "D):   Only our school"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Media keeps us informed about events in the country and the world.</div>"
    },
    {
      "id": "cc6-mcq-15",
      "question": "<div style='text-align: justify;'>By highlighting issues like water shortage, the media can make the:</div>",
      "options": [
        "A):   Children leave school",
        "B):   Shops close down",
        "C):   Government take action",
        "D):   Rain fall"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Media attention on an issue pushes the government to take action.</div>"
    },
    {
      "id": "cc6-mcq-16",
      "question": "<div style='text-align: justify;'>In the media and business diagram, big businesses use TV channels to:</div>",
      "options": [
        "A):   Hide their products",
        "B):   Stop all news",
        "C):   Teach maths",
        "D):   Advertise their own products"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Big businesses advertise their products on the channels they own.</div>"
    },
    {
      "id": "cc6-mcq-17",
      "question": "<div style='text-align: justify;'>When viewers buy the advertised products, the money flows back to:</div>",
      "options": [
        "A):   Big business houses",
        "B):   School teachers",
        "C):   Village heads",
        "D):   News readers"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>People buy the products, and the money goes back to big businesses.</div>"
    },
    {
      "id": "cc6-mcq-18",
      "question": "<div style='text-align: justify;'>Mass media uses costly technology such as:</div>",
      "options": [
        "A):   Slate and chalk",
        "B):   Studios, cameras and satellites",
        "C):   Clay pots",
        "D):   Bullock carts"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Studios, cameras and satellites make mass media very expensive.</div>"
    },
    {
      "id": "cc6-mcq-19",
      "question": "<div style='text-align: justify;'>A report that shows only the factory owners' view and leaves out the workers is:</div>",
      "options": [
        "A):   Balanced",
        "B):   Complete",
        "C):   One-sided",
        "D):   Independent"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>A report giving only one side's point of view is one-sided.</div>"
    },
    {
      "id": "cc6-mcq-20",
      "question": "<div style='text-align: justify;'>By reporting corruption, the media helps to keep leaders:</div>",
      "options": [
        "A):   Unknown",
        "B):   Above the law",
        "C):   Away from people",
        "D):   Accountable"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Media exposes wrongdoing and checks if leaders keep their promises.</div>"
    }
  ],
  "summary": [
    "The chapter 'Understanding Media' outlines how print and electronic media function, describes the financial links between media houses and big businesses, defines the necessity of independent balanced reporting, and details how media sets the agenda for democratic debate."
  ]
};
