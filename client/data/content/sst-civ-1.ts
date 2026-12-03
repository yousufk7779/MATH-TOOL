import { ChapterContent } from "../types";

export const sstCiv1: ChapterContent = {
  "id": "sst-civ-1",
  "number": 1,
  "title": "Power Sharing",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(171, 71, 188, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #AB47BC; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 1.9; margin-bottom: 12px; font-weight: 500; }\n  .sub-q { font-size: 15px; font-weight: 600; margin: 12px 0 4px; line-height: 1.8; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #AB47BC; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #E1BEE7; margin-bottom: 8px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 1.9; }\n  .sol-step div { margin-top: 5px; margin-bottom: 5px; }\n  .lbl { color: #E1BEE7; font-weight: 700; }\n  .hl { color: #AB47BC; font-weight: 700; }\n  .rev { text-align: justify; }\n  .pt { text-align: left !important; padding-left: 16px; text-indent: -16px; }\n  .pt::before { content: \"•\"; color: #AB47BC; font-weight: 700; display: inline-block; width: 16px; text-indent: 0; }\n  .sec { color: #AB47BC; font-weight: 700; font-size: 15.5px; margin-top: 14px !important; text-align: left !important; }\n  .exam { background: rgba(171, 71, 188, 0.10); border: 1.5px dashed #AB47BC; border-radius: 8px; padding: 10px 12px; margin: 12px 0 4px; color: #FFFFFF; text-align: left; line-height: 1.8; }\n  .exam-t { color: #AB47BC; font-weight: 700; font-size: 14.5px; display: block; margin-bottom: 2px; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(171, 71, 188, 0.4); border-radius: 10px; padding: 10px; margin: 14px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 4px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; margin: 0 auto; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 8px; font-weight: 500; }\n  .badge { display: inline-block; background: rgba(171, 71, 188, 0.18); border: 1px solid #AB47BC; color: #E1BEE7; border-radius: 6px; padding: 0 8px; font-size: 12.5px; font-weight: 700; }\n  .tbl-wrap { width: 100%; overflow-x: auto; margin: 8px 0; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 13px; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.2); padding: 6px 5px; color: #FFFFFF; line-height: 1.45; text-align: left; vertical-align: top; }\n  .dt th { background: rgba(171, 71, 188, 0.2); color: #E1BEE7; }\n  .q-card .q-text, .q-card .sub-q { color: #AB47BC !important; text-align: justify !important; }\n  .q-card .sol-step > div.rev { text-align: justify !important; }\n  .q-card .sol-step > div.pt, .q-card .sol-step > div.sec { text-align: left !important; }\n  .q-card .sol-step > div.eq { color: #FFFFFF; font-weight: 600; text-align: left !important; }\n</style>\n<div style=\"padding: 4px 2px;\">\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 1. Belgium</div><div class=\"sol-step\"><div class=\"rev\">Belgium is a small country in Europe, smaller in area than the state of Haryana. It has borders with the <b>Netherlands, France and Germany</b>, and a population of a little over one crore.</div><div class=\"diagram-card\"><div class=\"diagram-wrapper\"><svg xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\" viewBox=\"0 0 320 210\"><rect width=\"320\" height=\"210\" fill=\"#1E1E2E\" rx=\"8\"/><text x=\"160\" y=\"19\" fill=\"#AB47BC\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Belgium: Who Speaks What (to scale)</text><text x=\"14\" y=\"40\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\">Whole country</text><rect width=\"172.3\" height=\"18\" x=\"14\" y=\"46\" fill=\"#FFB74D\"/><rect width=\"116.8\" height=\"18\" x=\"186.3\" y=\"46\" fill=\"#4FC3F7\"/><rect width=\"2.9\" height=\"18\" x=\"303.1\" y=\"46\" fill=\"#66BB6A\"/><rect width=\"292\" height=\"18\" x=\"14\" y=\"46\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\".8\"/><rect width=\"9\" height=\"9\" x=\"14\" y=\"72\" fill=\"#FFB74D\"/><text x=\"28\" y=\"80\" fill=\"#FFF\" font-size=\"9.5\">Dutch (Flemish region) — 59%</text><rect width=\"9\" height=\"9\" x=\"14\" y=\"86\" fill=\"#4FC3F7\"/><text x=\"28\" y=\"94\" fill=\"#FFF\" font-size=\"9.5\">French (Wallonia region) — 40%</text><rect width=\"9\" height=\"9\" x=\"14\" y=\"100\" fill=\"#66BB6A\"/><text x=\"28\" y=\"108\" fill=\"#FFF\" font-size=\"9.5\">German — 1%</text><text x=\"14\" y=\"134\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\">Brussels (capital)</text><rect width=\"233.6\" height=\"18\" x=\"14\" y=\"140\" fill=\"#4FC3F7\"/><rect width=\"58.4\" height=\"18\" x=\"247.6\" y=\"140\" fill=\"#FFB74D\"/><rect width=\"292\" height=\"18\" x=\"14\" y=\"140\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\".8\"/><rect width=\"9\" height=\"9\" x=\"14\" y=\"166\" fill=\"#4FC3F7\"/><text x=\"28\" y=\"174\" fill=\"#FFF\" font-size=\"9.5\">French-speaking — 80%</text><rect width=\"9\" height=\"9\" x=\"14\" y=\"180\" fill=\"#FFB74D\"/><text x=\"28\" y=\"188\" fill=\"#FFF\" font-size=\"9.5\">Dutch-speaking — 20%</text></svg></div><div class=\"diagram-caption\">Dutch speakers are a majority in the country but a minority in Brussels</div></div><div class=\"pt\">The minority <b>French-speaking</b> community was relatively rich and powerful.</div><div class=\"pt\">The <b>Dutch-speaking</b> community got the benefit of economic development and education much later and resented this.</div><div class=\"pt\">This led to tensions in the <b>1950s and 1960s</b>, most acute in Brussels.</div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 2. Sri Lanka</div><div class=\"sol-step\"><div class=\"rev\">Sri Lanka is an island nation a few kilometres off the southern coast of Tamil Nadu, with about 2 crore people.</div><div class=\"diagram-card\"><div class=\"diagram-wrapper\"><svg xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\" viewBox=\"0 0 320 144\"><rect width=\"320\" height=\"144\" fill=\"#1E1E2E\" rx=\"8\"/><text x=\"160\" y=\"19\" fill=\"#AB47BC\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Sri Lanka: Social Groups (to scale)</text><text x=\"14\" y=\"40\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\">Population</text><rect width=\"216.1\" height=\"18\" x=\"14\" y=\"46\" fill=\"#FFB74D\"/><rect width=\"38\" height=\"18\" x=\"230.1\" y=\"46\" fill=\"#4FC3F7\"/><rect width=\"14.6\" height=\"18\" x=\"268\" y=\"46\" fill=\"#26C6DA\"/><rect width=\"23.4\" height=\"18\" x=\"282.6\" y=\"46\" fill=\"#94A3B8\"/><rect width=\"292\" height=\"18\" x=\"14\" y=\"46\" fill=\"none\" stroke=\"#94A3B8\" stroke-width=\".8\"/><rect width=\"9\" height=\"9\" x=\"14\" y=\"72\" fill=\"#FFB74D\"/><text x=\"28\" y=\"80\" fill=\"#FFF\" font-size=\"9.5\">Sinhala-speakers — 74%</text><rect width=\"9\" height=\"9\" x=\"14\" y=\"86\" fill=\"#4FC3F7\"/><text x=\"28\" y=\"94\" fill=\"#FFF\" font-size=\"9.5\">Sri Lankan Tamils — 13%</text><rect width=\"9\" height=\"9\" x=\"14\" y=\"100\" fill=\"#26C6DA\"/><text x=\"28\" y=\"108\" fill=\"#FFF\" font-size=\"9.5\">Indian Tamils — 5%</text><rect width=\"9\" height=\"9\" x=\"14\" y=\"114\" fill=\"#94A3B8\"/><text x=\"28\" y=\"122\" fill=\"#FFF\" font-size=\"9.5\">Others — 8%</text></svg></div><div class=\"diagram-caption\">Sinhala-speakers are the majority</div></div><div class=\"pt\"><b>Sri Lankan Tamils</b> are natives of the country, concentrated in the north and east; <b>Indian Tamils</b> are descendants of plantation workers brought from India in the colonial period.</div><div class=\"pt\">Most Sinhala-speakers are <b>Buddhists</b>; most Tamils are <b>Hindus or Muslims</b>; about 7% are Christians, both Tamil and Sinhala.</div><div class=\"diagram-card\"><div class=\"diagram-wrapper\"><svg xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\" viewBox=\"0 0 320 440\"><rect width=\"320\" height=\"440\" fill=\"#1E1E2E\" rx=\"8\"/><text x=\"160\" y=\"19\" fill=\"#AB47BC\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Majoritarianism in Sri Lanka</text><rect width=\"260\" height=\"51\" x=\"30\" y=\"30\" fill=\"rgba(171, 71, 188,0.16)\" stroke=\"#AB47BC\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"160\" y=\"46.5\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">1948: Independence</text><text x=\"160\" y=\"58.9\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">Sinhala leaders seek dominance over the</text><text x=\"160\" y=\"71.2\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">government by virtue of their majority</text><line x1=\"160\" x2=\"160\" y1=\"82\" y2=\"89\" stroke=\"#B0BEC5\" stroke-width=\"1.4\"/><path fill=\"#B0BEC5\" d=\"m160 94 3.5-6h-7Z\"/><rect width=\"260\" height=\"51\" x=\"30\" y=\"95\" fill=\"rgba(239,83,80,0.16)\" stroke=\"#EF5350\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"160\" y=\"111.5\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">1956: Sinhala only</text><text x=\"160\" y=\"123.8\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">An Act recognises Sinhala as the only official</text><text x=\"160\" y=\"136.2\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">language, disregarding Tamil</text><line x1=\"160\" x2=\"160\" y1=\"147\" y2=\"154\" stroke=\"#B0BEC5\" stroke-width=\"1.4\"/><path fill=\"#B0BEC5\" d=\"m160 159 3.5-6h-7Z\"/><rect width=\"260\" height=\"63\" x=\"30\" y=\"160\" fill=\"rgba(239,83,80,0.16)\" stroke=\"#EF5350\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"160\" y=\"176.5\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Preferential policies</text><text x=\"160\" y=\"188.8\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">Sinhala applicants favoured for university</text><text x=\"160\" y=\"201.2\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">positions and government jobs; the state to</text><text x=\"160\" y=\"213.5\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">protect and foster Buddhism</text><line x1=\"160\" x2=\"160\" y1=\"224\" y2=\"231\" stroke=\"#B0BEC5\" stroke-width=\"1.4\"/><path fill=\"#B0BEC5\" d=\"m160 236 3.5-6h-7Z\"/><rect width=\"260\" height=\"63\" x=\"30\" y=\"237\" fill=\"rgba(171, 71, 188,0.16)\" stroke=\"#AB47BC\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"160\" y=\"253.5\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Alienation of Tamils</text><text x=\"160\" y=\"265.9\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">Demands for Tamil as official language,</text><text x=\"160\" y=\"278.2\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">regional autonomy and equal opportunity are</text><text x=\"160\" y=\"290.6\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">denied</text><line x1=\"160\" x2=\"160\" y1=\"301\" y2=\"308\" stroke=\"#B0BEC5\" stroke-width=\"1.4\"/><path fill=\"#B0BEC5\" d=\"m160 313 3.5-6h-7Z\"/><rect width=\"260\" height=\"51\" x=\"30\" y=\"314\" fill=\"rgba(239,83,80,0.16)\" stroke=\"#EF5350\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"160\" y=\"330.5\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">1980s: Tamil Eelam</text><text x=\"160\" y=\"342.9\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">Demand for an independent Tamil state in the</text><text x=\"160\" y=\"355.2\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">north and east; distrust turns into civil war</text><line x1=\"160\" x2=\"160\" y1=\"366\" y2=\"373\" stroke=\"#B0BEC5\" stroke-width=\"1.4\"/><path fill=\"#B0BEC5\" d=\"m160 378 3.5-6h-7Z\"/><rect width=\"260\" height=\"51\" x=\"30\" y=\"379\" fill=\"rgba(148,163,184,0.13)\" stroke=\"#94A3B8\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"160\" y=\"395.5\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">2009: Civil war ends</text><text x=\"160\" y=\"407.9\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">Thousands killed; refugees and a terrible</text><text x=\"160\" y=\"420.2\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">setback to social, cultural and economic life</text></svg></div><div class=\"diagram-caption\">How majoritarian policies led to civil war</div></div><div class=\"exam\"><span class=\"exam-t\">📌 Majoritarianism</span><div>• A belief that the majority community should be able to rule a country in whichever way it wants, by disregarding the wishes and needs of the minority.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 3. Accommodation in Belgium</div><div class=\"sol-step\"><div class=\"rev\">Belgian leaders took a different path: they recognised the existence of regional differences and cultural diversities.</div><div class=\"diagram-card\"><div class=\"diagram-wrapper\"><svg xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\" viewBox=\"0 0 320 266\"><rect width=\"320\" height=\"266\" fill=\"#1E1E2E\" rx=\"8\"/><text x=\"160\" y=\"19\" fill=\"#AB47BC\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">The Belgian Model (1970–1993)</text><rect width=\"200\" height=\"51\" x=\"60\" y=\"30\" fill=\"rgba(102,187,106,0.18)\" stroke=\"#66BB6A\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"160\" y=\"46.5\" fill=\"#FFF\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\">Constitution amended four times</text><text x=\"160\" y=\"58.9\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">So that everyone could live</text><text x=\"160\" y=\"71.2\" fill=\"#FFF\" font-size=\"9.5\" text-anchor=\"middle\">together</text><line x1=\"160\" x2=\"160\" y1=\"82\" y2=\"89\" stroke=\"#B0BEC5\" stroke-width=\"1.4\"/><path fill=\"#B0BEC5\" d=\"m160 94 3.5-6h-7Z\"/><rect width=\"142\" height=\"61\" x=\"13\" y=\"96\" fill=\"rgba(171, 71, 188,0.16)\" stroke=\"#AB47BC\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"84\" y=\"112\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">Equal ministers</text><text x=\"84\" y=\"123.7\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Equal number of Dutch and</text><text x=\"84\" y=\"135.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">French-speaking ministers</text><text x=\"84\" y=\"147.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">in the central government</text><rect width=\"142\" height=\"61\" x=\"165\" y=\"96\" fill=\"rgba(171, 71, 188,0.16)\" stroke=\"#AB47BC\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"236\" y=\"112\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">State governments</text><text x=\"236\" y=\"123.7\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Many central powers given</text><text x=\"236\" y=\"135.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">to the two regions; not</text><text x=\"236\" y=\"147.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">subordinate to the Centre</text><rect width=\"142\" height=\"73\" x=\"13\" y=\"165\" fill=\"rgba(171, 71, 188,0.16)\" stroke=\"#AB47BC\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"84\" y=\"181\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">Brussels</text><text x=\"84\" y=\"192.7\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Separate government with</text><text x=\"84\" y=\"204.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">equal representation of</text><text x=\"84\" y=\"216.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">both communities</text><rect width=\"142\" height=\"73\" x=\"165\" y=\"165\" fill=\"rgba(79,195,247,0.16)\" stroke=\"#4FC3F7\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"236\" y=\"181\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">Community government</text><text x=\"236\" y=\"192.7\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Elected by each language</text><text x=\"236\" y=\"204.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">group; powers over</text><text x=\"236\" y=\"216.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">culture, education and</text><text x=\"236\" y=\"227.8\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">language</text><text x=\"160\" y=\"252\" fill=\"#AB47BC\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">Result: no civil strife; Brussels became the EU headquarters</text></svg></div><div class=\"diagram-caption\">Four elements of the Belgian model</div></div><div class=\"pt\">Some special laws require the support of a majority of members from <b>each linguistic group</b>, so no single community can make decisions unilaterally.</div><div class=\"pt\">French-speakers accepted equal representation in Brussels because Dutch-speakers accepted equal representation in the central government.</div><div class=\"pt\">The model is complicated but has worked well: it avoided civic strife and a possible division of the country on linguistic lines.</div><div class=\"sec\">Lessons from Belgium and Sri Lanka</div><div class=\"tbl-wrap\"><table class=\"dt\"><tr><th>Belgium</th><th>Sri Lanka</th></tr><tr><td>Respected the feelings and interests of different communities</td><td>The majority forced its dominance on the minority</td></tr><tr><td>Mutually acceptable power-sharing arrangements</td><td>Refused to share power</td></tr><tr><td>Unity of the country preserved</td><td>Unity undermined; civil war (ended 2009)</td></tr></table></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 4. Why is Power Sharing Desirable?</div><div class=\"sol-step\"><div class=\"tbl-wrap\"><table class=\"dt\"><tr><th>Prudential reasons</th><th>Moral reasons</th></tr><tr><td>Based on careful calculation of gains and losses</td><td>Emphasise the very act of power sharing as valuable</td></tr><tr><td>Reduces the possibility of conflict between social groups</td><td>Power sharing is the very spirit of democracy</td></tr><tr><td>Ensures stability of the political order</td><td>People affected by a policy must be consulted on how they are governed</td></tr><tr><td>Tyranny of the majority ruins the minority and often the majority too</td><td>A legitimate government is one in which citizens acquire a stake through participation</td></tr></table></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ 5. Forms of Power Sharing</div><div class=\"sol-step\"><div class=\"rev\">The old idea was that all power of a government must reside in one person or group (e.g. a king). Modern democracies reject <b>undivided political power</b>.</div><div class=\"diagram-card\"><div class=\"diagram-wrapper\"><svg xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial, Helvetica, sans-serif\" viewBox=\"0 0 320 211\"><rect width=\"320\" height=\"211\" fill=\"#1E1E2E\" rx=\"8\"/><text x=\"160\" y=\"19\" fill=\"#AB47BC\" font-size=\"11.5\" font-weight=\"700\" text-anchor=\"middle\">Forms of Power Sharing</text><rect width=\"142\" height=\"73\" x=\"13\" y=\"30\" fill=\"rgba(171, 71, 188,0.16)\" stroke=\"#AB47BC\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"84\" y=\"46\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">1. Among organs of</text><text x=\"84\" y=\"57.7\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">government</text><text x=\"84\" y=\"69.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Legislature, executive,</text><text x=\"84\" y=\"81.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">judiciary — horizontal;</text><text x=\"84\" y=\"92.8\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">checks and balances</text><rect width=\"142\" height=\"73\" x=\"165\" y=\"30\" fill=\"rgba(79,195,247,0.16)\" stroke=\"#4FC3F7\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"236\" y=\"46\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">2. Among levels of</text><text x=\"236\" y=\"57.7\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">government</text><text x=\"236\" y=\"69.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Union, state, local</text><text x=\"236\" y=\"81.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">(panchayat, municipality)</text><text x=\"236\" y=\"92.8\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">— vertical; federal</text><rect width=\"142\" height=\"84\" x=\"13\" y=\"111\" fill=\"rgba(255,183,77,0.16)\" stroke=\"#FFB74D\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"84\" y=\"127\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">3. Among social groups</text><text x=\"84\" y=\"138.7\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Community government in</text><text x=\"84\" y=\"150.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Belgium; reserved</text><text x=\"84\" y=\"162.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">constituencies in India</text><rect width=\"142\" height=\"84\" x=\"165\" y=\"111\" fill=\"rgba(102,187,106,0.18)\" stroke=\"#66BB6A\" stroke-width=\"1.2\" rx=\"6\"/><text x=\"236\" y=\"127\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">4. Parties, pressure</text><text x=\"236\" y=\"138.7\" fill=\"#FFF\" font-size=\"9.5\" font-weight=\"700\" text-anchor=\"middle\">groups, movements</text><text x=\"236\" y=\"150.4\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">Competition among</text><text x=\"236\" y=\"162.1\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">parties; coalition</text><text x=\"236\" y=\"173.8\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">governments; interest</text><text x=\"236\" y=\"185.5\" fill=\"#FFF\" font-size=\"9\" text-anchor=\"middle\">groups</text></svg></div><div class=\"diagram-caption\">Four ways power is shared in modern democracies</div></div><div class=\"sec\">Horizontal distribution</div><div class=\"pt\">Organs at the same level exercise different powers; none can exercise unlimited power — a system of <b>checks and balances</b>.</div><div class=\"pt\">In India, ministers are responsible to Parliament or State Assemblies; judges are appointed by the executive but can check the executive and laws made by legislatures.</div><div class=\"sec\">Vertical distribution</div><div class=\"pt\">A general government for the entire country (Union/central/federal) and governments at the provincial level (states), extended down to municipalities and panchayats. The constitution lays down the powers of each level.</div><div class=\"sec\">Social groups and political parties</div><div class=\"pt\">Reserved constituencies give space to weaker sections, women and minorities.</div><div class=\"pt\">Competition among parties ensures power does not stay in one hand; two or more parties may form a <b>coalition government</b>.</div><div class=\"pt\">Interest groups — traders, businessmen, industrialists, farmers, workers — share power through government committees or by influencing decisions.</div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">✦ Quick Glossary</div><div class=\"sol-step\"><div class=\"tbl-wrap\"><table class=\"dt\"><tr><th>Term</th><th>Meaning</th></tr><tr><td>Ethnic</td><td>A social division based on shared culture; people of an ethnic group believe in a common descent</td></tr><tr><td>Majoritarianism</td><td>Belief that the majority community should rule in any way it wants, disregarding the minority</td></tr><tr><td>Civil war</td><td>A violent conflict between opposing groups within a country</td></tr><tr><td>Prudential</td><td>Based on prudence, or careful calculation of gains and losses</td></tr><tr><td>Community government</td><td>Government elected by people of one language community (Belgium)</td></tr><tr><td>Checks and balances</td><td>System in which each organ of government checks the others</td></tr><tr><td>Coalition government</td><td>Government formed by an alliance of two or more political parties</td></tr></table></div></div>\n  </div>\n\n</div>",
  "htmlExercises": {
    "sc1-ex-long": "<style>\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(171, 71, 188, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #AB47BC; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 1.9; margin-bottom: 12px; font-weight: 500; }\n  .sub-q { font-size: 15px; font-weight: 600; margin: 12px 0 4px; line-height: 1.8; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #AB47BC; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #E1BEE7; margin-bottom: 8px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 1.9; }\n  .sol-step div { margin-top: 5px; margin-bottom: 5px; }\n  .lbl { color: #E1BEE7; font-weight: 700; }\n  .hl { color: #AB47BC; font-weight: 700; }\n  .rev { text-align: justify; }\n  .pt { text-align: left !important; padding-left: 16px; text-indent: -16px; }\n  .pt::before { content: \"•\"; color: #AB47BC; font-weight: 700; display: inline-block; width: 16px; text-indent: 0; }\n  .sec { color: #AB47BC; font-weight: 700; font-size: 15.5px; margin-top: 14px !important; text-align: left !important; }\n  .exam { background: rgba(171, 71, 188, 0.10); border: 1.5px dashed #AB47BC; border-radius: 8px; padding: 10px 12px; margin: 12px 0 4px; color: #FFFFFF; text-align: left; line-height: 1.8; }\n  .exam-t { color: #AB47BC; font-weight: 700; font-size: 14.5px; display: block; margin-bottom: 2px; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(171, 71, 188, 0.4); border-radius: 10px; padding: 10px; margin: 14px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 4px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; margin: 0 auto; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 8px; font-weight: 500; }\n  .badge { display: inline-block; background: rgba(171, 71, 188, 0.18); border: 1px solid #AB47BC; color: #E1BEE7; border-radius: 6px; padding: 0 8px; font-size: 12.5px; font-weight: 700; }\n  .tbl-wrap { width: 100%; overflow-x: auto; margin: 8px 0; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 13px; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.2); padding: 6px 5px; color: #FFFFFF; line-height: 1.45; text-align: left; vertical-align: top; }\n  .dt th { background: rgba(171, 71, 188, 0.2); color: #E1BEE7; }\n  .q-card .q-text, .q-card .sub-q { color: #AB47BC !important; text-align: justify !important; }\n  .q-card .sol-step > div.rev { text-align: justify !important; }\n  .q-card .sol-step > div.pt, .q-card .sol-step > div.sec { text-align: left !important; }\n  .q-card .sol-step > div.eq { color: #FFFFFF; font-weight: 600; text-align: left !important; }\n</style>\n<div style=\"padding: 4px 2px;\">\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q1.</div>\n    <div class=\"q-text\">What are the different forms of power sharing in modern democracies? Give an example of each of these.</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><span class=\"lbl\">Among organs of government:</span> legislature, executive and judiciary (horizontal). Example: in India, the judiciary can check the executive and laws made by Parliament.</div><div class=\"pt\"><span class=\"lbl\">Among governments at different levels:</span> union, state and local (vertical). Example: Union government, state governments and panchayats in India.</div><div class=\"pt\"><span class=\"lbl\">Among social groups:</span> religious and linguistic groups. Example: community government in Belgium; reserved constituencies in India.</div><div class=\"pt\"><span class=\"lbl\">Among political parties, pressure groups and movements:</span> Example: coalition governments; interest groups influencing decisions.</div></div></div>\n  </div>\n\n</div>",
    "sc1-ex-short": "<style>\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(171, 71, 188, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #AB47BC; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 1.9; margin-bottom: 12px; font-weight: 500; }\n  .sub-q { font-size: 15px; font-weight: 600; margin: 12px 0 4px; line-height: 1.8; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #AB47BC; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #E1BEE7; margin-bottom: 8px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 1.9; }\n  .sol-step div { margin-top: 5px; margin-bottom: 5px; }\n  .lbl { color: #E1BEE7; font-weight: 700; }\n  .hl { color: #AB47BC; font-weight: 700; }\n  .rev { text-align: justify; }\n  .pt { text-align: left !important; padding-left: 16px; text-indent: -16px; }\n  .pt::before { content: \"•\"; color: #AB47BC; font-weight: 700; display: inline-block; width: 16px; text-indent: 0; }\n  .sec { color: #AB47BC; font-weight: 700; font-size: 15.5px; margin-top: 14px !important; text-align: left !important; }\n  .exam { background: rgba(171, 71, 188, 0.10); border: 1.5px dashed #AB47BC; border-radius: 8px; padding: 10px 12px; margin: 12px 0 4px; color: #FFFFFF; text-align: left; line-height: 1.8; }\n  .exam-t { color: #AB47BC; font-weight: 700; font-size: 14.5px; display: block; margin-bottom: 2px; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(171, 71, 188, 0.4); border-radius: 10px; padding: 10px; margin: 14px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 4px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; margin: 0 auto; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 8px; font-weight: 500; }\n  .badge { display: inline-block; background: rgba(171, 71, 188, 0.18); border: 1px solid #AB47BC; color: #E1BEE7; border-radius: 6px; padding: 0 8px; font-size: 12.5px; font-weight: 700; }\n  .tbl-wrap { width: 100%; overflow-x: auto; margin: 8px 0; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 13px; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.2); padding: 6px 5px; color: #FFFFFF; line-height: 1.45; text-align: left; vertical-align: top; }\n  .dt th { background: rgba(171, 71, 188, 0.2); color: #E1BEE7; }\n  .q-card .q-text, .q-card .sub-q { color: #AB47BC !important; text-align: justify !important; }\n  .q-card .sol-step > div.rev { text-align: justify !important; }\n  .q-card .sol-step > div.pt, .q-card .sol-step > div.sec { text-align: left !important; }\n  .q-card .sol-step > div.eq { color: #FFFFFF; font-weight: 600; text-align: left !important; }\n</style>\n<div style=\"padding: 4px 2px;\">\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q1.</div>\n    <div class=\"q-text\">State one prudential reason and one moral reason for power sharing with an example from the Indian context.</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><span class=\"lbl\">Prudential reason:</span> power sharing reduces conflict between social groups and ensures political stability. Example: reservation of seats for SCs and STs in legislatures gives them a share in power and reduces conflict.</div><div class=\"pt\"><span class=\"lbl\">Moral reason:</span> power sharing is the very spirit of democracy — people affected by decisions must be consulted. Example: Panchayati Raj gives people a say in local government.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q2.</div>\n    <div class=\"q-text\">After reading this chapter, three students drew different conclusions. Which of these do you agree with and why? Give your reasons in about 50 words.<br/>Thomman: Power sharing is necessary only in societies which have religious, linguistic or ethnic divisions.<br/>Mathayi: Power sharing is suitable only for big countries that have regional divisions.<br/>Ouseph: Every society needs some form of power sharing even if it is small or does not have social divisions.</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">We agree with <b>Ouseph</b>.</div><div class=\"pt\">Power sharing is the very spirit of democracy, whatever the size of a country or its social divisions.</div><div class=\"pt\">It gives citizens a stake in the system, prevents the concentration of power, reduces conflict and keeps the political order stable.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q3.</div>\n    <div class=\"q-text\">The Mayor of Merchtem, a town near Brussels in Belgium, has defended a ban on speaking French in the town's schools. He said that the ban would help all non-Dutch speakers integrate in this Flemish town. Do you think that this measure is in keeping with the spirit of Belgium's power sharing arrangements? Give your reasons in about 50 words.</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>No</b>, the measure is not in keeping with the spirit of Belgium's power sharing.</div><div class=\"pt\">Belgium's arrangements are based on respecting the language and culture of every community and giving them equal space.</div><div class=\"pt\">Banning French imposes the will of one community on another — the kind of majoritarianism that caused civil war in Sri Lanka.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q4.</div>\n    <div class=\"q-text\">Read the following passage and pick out any one of the prudential reasons for power sharing offered in this.<br/><i>“We need to give more power to the panchayats to realise the dream of Mahatma Gandhi and the hopes of the makers of our Constitution. Panchayati Raj establishes true democracy. It restores power to the only place where power belongs in a democracy – in the hands of the people. Giving power to Panchayats is also a way to reduce corruption and increase administrative efficiency. When people participate in the planning and implementation of developmental schemes, they would naturally exercise greater control over these schemes. This would eliminate the corrupt middlemen. Thus, Panchayati Raj will strengthen the foundations of our democracy.”</i></div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">Prudential reason: <b>“Giving power to Panchayats is also a way to reduce corruption and increase administrative efficiency.”</b></div><div class=\"pt\">It is prudential because it is based on the practical gains of power sharing — people's control over schemes eliminates corrupt middlemen.</div></div></div>\n  </div>\n\n</div>",
    "sc1-ex-obj": "<style>\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(171, 71, 188, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #AB47BC; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 1.9; margin-bottom: 12px; font-weight: 500; }\n  .sub-q { font-size: 15px; font-weight: 600; margin: 12px 0 4px; line-height: 1.8; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #AB47BC; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #E1BEE7; margin-bottom: 8px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 1.9; }\n  .sol-step div { margin-top: 5px; margin-bottom: 5px; }\n  .lbl { color: #E1BEE7; font-weight: 700; }\n  .hl { color: #AB47BC; font-weight: 700; }\n  .rev { text-align: justify; }\n  .pt { text-align: left !important; padding-left: 16px; text-indent: -16px; }\n  .pt::before { content: \"•\"; color: #AB47BC; font-weight: 700; display: inline-block; width: 16px; text-indent: 0; }\n  .sec { color: #AB47BC; font-weight: 700; font-size: 15.5px; margin-top: 14px !important; text-align: left !important; }\n  .exam { background: rgba(171, 71, 188, 0.10); border: 1.5px dashed #AB47BC; border-radius: 8px; padding: 10px 12px; margin: 12px 0 4px; color: #FFFFFF; text-align: left; line-height: 1.8; }\n  .exam-t { color: #AB47BC; font-weight: 700; font-size: 14.5px; display: block; margin-bottom: 2px; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(171, 71, 188, 0.4); border-radius: 10px; padding: 10px; margin: 14px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 4px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; margin: 0 auto; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 8px; font-weight: 500; }\n  .badge { display: inline-block; background: rgba(171, 71, 188, 0.18); border: 1px solid #AB47BC; color: #E1BEE7; border-radius: 6px; padding: 0 8px; font-size: 12.5px; font-weight: 700; }\n  .tbl-wrap { width: 100%; overflow-x: auto; margin: 8px 0; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 13px; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.2); padding: 6px 5px; color: #FFFFFF; line-height: 1.45; text-align: left; vertical-align: top; }\n  .dt th { background: rgba(171, 71, 188, 0.2); color: #E1BEE7; }\n  .q-card .q-text, .q-card .sub-q { color: #AB47BC !important; text-align: justify !important; }\n  .q-card .sol-step > div.rev { text-align: justify !important; }\n  .q-card .sol-step > div.pt, .q-card .sol-step > div.sec { text-align: left !important; }\n  .q-card .sol-step > div.eq { color: #FFFFFF; font-weight: 600; text-align: left !important; }\n</style>\n<div style=\"padding: 4px 2px;\">\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q1.</div>\n    <div class=\"q-text\">Different arguments are usually put forth in favour of and against power sharing. Identify those which are in favour of power sharing and select the answer using the codes given below.<br/>Power sharing:<br/>A. reduces conflict among different communities<br/>B. decreases the possibility of arbitrariness<br/>C. delays decision making process<br/>D. accommodates diversities<br/>E. increases instability and divisiveness<br/>F. promotes people's participation in government<br/>G. undermines the unity of a country<br/>(a) A, B, D, F &nbsp;&nbsp; (b) A, C, E, F &nbsp;&nbsp; (c) A, B, D, G &nbsp;&nbsp; (d) B, C, D, G</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>(a) A, B, D, F</b></div><div class=\"pt\">C, E and G are arguments against power sharing.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q2.</div>\n    <div class=\"q-text\">Consider the following statements about power sharing arrangements in Belgium and Sri Lanka.<br/>A. In Belgium, the Dutch-speaking majority people tried to impose their domination on the minority French-speaking community.<br/>B. In Sri Lanka, the policies of the government sought to ensure the dominance of the Sinhala-speaking majority.<br/>C. The Tamils in Sri Lanka demanded a federal arrangement of power sharing to protect their culture, language and equality of opportunity in education and jobs.<br/>D. The transformation of Belgium from unitary government to a federal one prevented a possible division of the country on linguistic lines.<br/>(a) A, B, C and D &nbsp;&nbsp; (b) A, B and D &nbsp;&nbsp; (c) C and D &nbsp;&nbsp; (d) B, C and D</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>(d) B, C and D</b></div><div class=\"pt\">Statement A is wrong: in Belgium, the minority French-speaking community was rich and powerful, and the Dutch-speaking majority resented it; the Dutch did not impose domination — the leaders accommodated both communities.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q3.</div>\n    <div class=\"q-text\">Match List I (forms of power sharing) with List II (forms of government) and select the correct answer using the codes given below.<br/>List I: 1. Power shared among different organs of government; 2. Power shared among governments at different levels; 3. Power shared by different social groups; 4. Power shared by two or more political parties<br/>List II: A. Community government; B. Separation of powers; C. Coalition government; D. Federal government<br/>(a) 1-D, 2-A, 3-B, 4-C &nbsp;&nbsp; (b) 1-B, 2-C, 3-D, 4-A &nbsp;&nbsp; (c) 1-B, 2-D, 3-A, 4-C &nbsp;&nbsp; (d) 1-C, 2-D, 3-A, 4-B</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>(c) 1-B, 2-D, 3-A, 4-C</b></div><div class=\"tbl-wrap\"><table class=\"dt\"><tr><th>Form of power sharing</th><th>Form of government</th></tr><tr><td>1. Among organs of government</td><td>B. Separation of powers</td></tr><tr><td>2. Among levels of government</td><td>D. Federal government</td></tr><tr><td>3. Among social groups</td><td>A. Community government</td></tr><tr><td>4. Among political parties</td><td>C. Coalition government</td></tr></table></div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q4.</div>\n    <div class=\"q-text\">Consider the following two statements on power sharing and select the answer using the codes given below:<br/>A. Power sharing is good for democracy.<br/>B. It helps to reduce the possibility of conflict between social groups.<br/>(a) A is true but B is false &nbsp;&nbsp; (b) Both A and B are true &nbsp;&nbsp; (c) Both A and B are false &nbsp;&nbsp; (d) A is false but B is true</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>(b) Both A and B are true</b></div></div></div>\n  </div>\n\n</div>",
    "sc1-ex-board": "<style>\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(171, 71, 188, 0.35); border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #AB47BC; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n  .q-text { font-size: 15.5px; color: #FFFFFF; line-height: 1.9; margin-bottom: 12px; font-weight: 500; }\n  .sub-q { font-size: 15px; font-weight: 600; margin: 12px 0 4px; line-height: 1.8; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #AB47BC; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #E1BEE7; margin-bottom: 8px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 1.9; }\n  .sol-step div { margin-top: 5px; margin-bottom: 5px; }\n  .lbl { color: #E1BEE7; font-weight: 700; }\n  .hl { color: #AB47BC; font-weight: 700; }\n  .rev { text-align: justify; }\n  .pt { text-align: left !important; padding-left: 16px; text-indent: -16px; }\n  .pt::before { content: \"•\"; color: #AB47BC; font-weight: 700; display: inline-block; width: 16px; text-indent: 0; }\n  .sec { color: #AB47BC; font-weight: 700; font-size: 15.5px; margin-top: 14px !important; text-align: left !important; }\n  .exam { background: rgba(171, 71, 188, 0.10); border: 1.5px dashed #AB47BC; border-radius: 8px; padding: 10px 12px; margin: 12px 0 4px; color: #FFFFFF; text-align: left; line-height: 1.8; }\n  .exam-t { color: #AB47BC; font-weight: 700; font-size: 14.5px; display: block; margin-bottom: 2px; }\n  .diagram-card { background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(171, 71, 188, 0.4); border-radius: 10px; padding: 10px; margin: 14px 0; text-align: center; }\n  .diagram-wrapper { display: block; background: #1E1E2E; border-radius: 8px; padding: 4px; margin: 0 auto; width: 100%; box-sizing: border-box; overflow: hidden; }\n  .diagram-wrapper svg { display: block; width: 100%; height: auto; max-width: 100%; margin: 0 auto; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center; margin-top: 8px; font-weight: 500; }\n  .badge { display: inline-block; background: rgba(171, 71, 188, 0.18); border: 1px solid #AB47BC; color: #E1BEE7; border-radius: 6px; padding: 0 8px; font-size: 12.5px; font-weight: 700; }\n  .tbl-wrap { width: 100%; overflow-x: auto; margin: 8px 0; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 13px; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.2); padding: 6px 5px; color: #FFFFFF; line-height: 1.45; text-align: left; vertical-align: top; }\n  .dt th { background: rgba(171, 71, 188, 0.2); color: #E1BEE7; }\n  .q-card .q-text, .q-card .sub-q { color: #AB47BC !important; text-align: justify !important; }\n  .q-card .sol-step > div.rev { text-align: justify !important; }\n  .q-card .sol-step > div.pt, .q-card .sol-step > div.sec { text-align: left !important; }\n  .q-card .sol-step > div.eq { color: #FFFFFF; font-weight: 600; text-align: left !important; }\n</style>\n<div style=\"padding: 4px 2px;\">\n  <div class=\"q-card\"><div class=\"q-title\">✦ Section A: Very Short Answer (1 Mark)</div></div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q1. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">Which language group is a majority in Brussels?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>French-speaking</b> people (80%).</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q2. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">What percentage of Belgium's people speak Dutch?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>59%</b> (Flemish region).</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q3. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">When did Sri Lanka become independent?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">In <b>1948</b>.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q4. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">When was Sinhala recognised as the only official language of Sri Lanka?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">In <b>1956</b>.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q5. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">What is majoritarianism?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">A belief that the majority community should rule in any way it wants, disregarding the wishes and needs of the minority.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q6. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">How many times was Belgium's constitution amended between 1970 and 1993?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>Four</b> times.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q7. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">What is a community government?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">A government in Belgium elected by people of one language community, with power over cultural, educational and language issues.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q8. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">Which city is the headquarters of the European Union?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>Brussels</b>.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q9. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">What is horizontal distribution of power?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">Sharing of power among organs of government at the same level — legislature, executive and judiciary.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q10. <span class=\"badge\">1 Mark</span></div>\n    <div class=\"q-text\">What is a coalition government?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">A government formed by an alliance of two or more political parties.</div></div></div>\n  </div>\n\n  <div class=\"q-card\"><div class=\"q-title\">✦ Section B: Short Answer (3 Marks)</div></div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q11. <span class=\"badge\">3 Marks</span></div>\n    <div class=\"q-text\">Explain the system of checks and balances.</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">Power is shared among the legislature, executive and judiciary, placed at the same level.</div><div class=\"pt\">Each organ checks the others, so none can exercise unlimited power.</div><div class=\"pt\">E.g. ministers are responsible to Parliament; judges, though appointed by the executive, can check the executive and laws made by legislatures.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q12. <span class=\"badge\">3 Marks</span></div>\n    <div class=\"q-text\">What were the majoritarian measures adopted in Sri Lanka?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">In 1956, Sinhala was recognised as the only official language, disregarding Tamil.</div><div class=\"pt\">Sinhala applicants were favoured for university positions and government jobs.</div><div class=\"pt\">The constitution stated that the state shall protect and foster Buddhism.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q13. <span class=\"badge\">3 Marks</span></div>\n    <div class=\"q-text\">Distinguish between prudential and moral reasons for power sharing.</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"tbl-wrap\"><table class=\"dt\"><tr><th>Prudential</th><th>Moral</th></tr><tr><td>Based on careful calculation of gains and losses</td><td>Values the very act of power sharing</td></tr><tr><td>Reduces conflict and ensures political stability</td><td>It is the spirit of democracy; people must be consulted</td></tr></table></div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q14. <span class=\"badge\">3 Marks</span></div>\n    <div class=\"q-text\">Why did tension arise between the Dutch and French-speaking communities in Belgium?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">The minority French-speaking community was relatively rich and powerful.</div><div class=\"pt\">The Dutch-speaking majority got the benefits of economic development and education much later and resented this.</div><div class=\"pt\">Tension was most acute in Brussels, where Dutch-speakers were a minority though they were a majority in the country.</div></div></div>\n  </div>\n\n  <div class=\"q-card\"><div class=\"q-title\">✦ Section C: Long Answer (5 Marks)</div></div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q15. <span class=\"badge\">5 Marks</span></div>\n    <div class=\"q-text\">Describe the elements of the Belgian model of accommodation.</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\">Equal number of Dutch and French-speaking ministers in the central government; some laws need a majority of each linguistic group.</div><div class=\"pt\">Many powers given to state governments of the two regions, which are not subordinate to the Centre.</div><div class=\"pt\">Brussels has a separate government with equal representation of both communities.</div><div class=\"pt\">A third kind of government — the community government — elected by each language group, with powers over culture, education and language.</div><div class=\"pt\">The model avoided civic strife and a possible division of the country.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q16. <span class=\"badge\">5 Marks</span></div>\n    <div class=\"q-text\">Compare the experiences of Belgium and Sri Lanka in dealing with diversity. What lessons do they teach?</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"pt\"><b>Belgium</b> amended its constitution four times (1970–1993) to accommodate both language communities through equal representation, federalism and community government.</div><div class=\"pt\"><b>Sri Lanka</b> followed majoritarian policies (Sinhala only, preferential jobs, Buddhism) that alienated the Tamils.</div><div class=\"pt\">Belgium preserved its unity; Sri Lanka slid into a civil war that ended only in 2009.</div><div class=\"pt\"><b>Lesson 1:</b> unity is possible only by respecting the feelings and interests of different communities and regions.</div><div class=\"pt\"><b>Lesson 2:</b> if a majority forces its dominance and refuses to share power, it undermines the unity of the country.</div></div></div>\n  </div>\n\n  <div class=\"q-card\">\n    <div class=\"q-title\">Q17. <span class=\"badge\">4 Marks</span></div>\n    <div class=\"q-text\"><b>Source-based:</b> Read the source and answer the questions.<br/><i>“In 1956, an Act was passed to recognise Sinhala as the only official language, thus disregarding Tamil. The governments followed preferential policies that favoured Sinhala applicants for university positions and government jobs. A new constitution stipulated that the state shall protect and foster Buddhism.”</i><br/>(i) Which country does the source refer to? (1)<br/>(ii) What term describes such policies? (1)<br/>(iii) What were the effects of these policies on the Tamils? (2)</div>\n    <div class=\"sol-box\"><div class=\"sol-title\">Answer:</div><div class=\"sol-step\"><div class=\"sub-q\">(i)</div><div class=\"pt\"><b>Sri Lanka</b>.</div><div class=\"sub-q\">(ii)</div><div class=\"pt\"><b>Majoritarianism</b>.</div><div class=\"sub-q\">(iii)</div><div class=\"pt\">Sri Lankan Tamils felt alienated and denied equal political rights, jobs and opportunities.</div><div class=\"pt\">They demanded autonomy and later an independent Tamil Eelam, leading to a civil war.</div></div></div>\n  </div>\n\n</div>"
  },
  "introduction": "Normally, sharing power might sound like giving up your strength. But in a democracy, sharing power actually makes the country stronger! Let's look at two completely different countries, Belgium and Sri Lanka, and see how their different approaches to 'sharing power' led to entirely different outcomes.",
  "definitions": [],
  "keyPoints": [],
  "formulas": [],
  "crux": [],
  "mcqs": [
    {
      "id": "sc1-mcq-1",
      "question": "<div style='text-align: justify;'>Which of these is NOT a neighbour of Belgium?</div>",
      "options": [
        "A):   Netherlands",
        "B):   France",
        "C):   Spain",
        "D):   Germany"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Belgium borders the Netherlands, France and Germany.</div>"
    },
    {
      "id": "sc1-mcq-2",
      "question": "<div style='text-align: justify;'>In Belgium, Dutch is spoken by about:</div>",
      "options": [
        "A):   59% of people",
        "B):   40% of people",
        "C):   80% of people",
        "D):   1% of people"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>They live in the Flemish region.</div>"
    },
    {
      "id": "sc1-mcq-3",
      "question": "<div style='text-align: justify;'>In Brussels, the French-speaking people form about:</div>",
      "options": [
        "A):   20%",
        "B):   40%",
        "C):   59%",
        "D):   80%"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Dutch-speakers are a minority in the capital.</div>"
    },
    {
      "id": "sc1-mcq-4",
      "question": "<div style='text-align: justify;'>In Belgium, the community that was relatively rich and powerful was the:</div>",
      "options": [
        "A):   Dutch-speaking",
        "B):   French-speaking",
        "C):   German-speaking",
        "D):   English-speaking"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Dutch-speaking majority resented this.</div>"
    },
    {
      "id": "sc1-mcq-5",
      "question": "<div style='text-align: justify;'>Sinhala-speakers form about what share of Sri Lanka's population?</div>",
      "options": [
        "A):   74%",
        "B):   50%",
        "C):   18%",
        "D):   90%"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Tamil-speakers form about 18%.</div>"
    },
    {
      "id": "sc1-mcq-6",
      "question": "<div style='text-align: justify;'>Sri Lankan Tamils are concentrated in the:</div>",
      "options": [
        "A):   South and west",
        "B):   Central hills",
        "C):   North and east",
        "D):   Capital only"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Indian Tamils descend from plantation workers.</div>"
    },
    {
      "id": "sc1-mcq-7",
      "question": "<div style='text-align: justify;'>Sri Lanka became independent in:</div>",
      "options": [
        "A):   1947",
        "B):   1948",
        "C):   1956",
        "D):   1971"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Sinhala leaders then sought dominance.</div>"
    },
    {
      "id": "sc1-mcq-8",
      "question": "<div style='text-align: justify;'>The Act of 1956 in Sri Lanka:</div>",
      "options": [
        "A):   Made Tamil the official language",
        "B):   Ended the civil war",
        "C):   Created a federal system",
        "D):   Made Sinhala the only official language"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>It disregarded Tamil.</div>"
    },
    {
      "id": "sc1-mcq-9",
      "question": "<div style='text-align: justify;'>The Sri Lankan civil war ended in:</div>",
      "options": [
        "A):   1983",
        "B):   1999",
        "C):   2015",
        "D):   2009"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>It caused a terrible setback to social and economic life.</div>"
    },
    {
      "id": "sc1-mcq-10",
      "question": "<div style='text-align: justify;'>Belgium's constitution was amended four times between:</div>",
      "options": [
        "A):   1950 and 1960",
        "B):   1970 and 1993",
        "C):   1993 and 2009",
        "D):   1948 and 1956"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>This enabled everyone to live together.</div>"
    },
    {
      "id": "sc1-mcq-11",
      "question": "<div style='text-align: justify;'>In Belgium's central government, Dutch and French-speaking ministers are:</div>",
      "options": [
        "A):   In the ratio 59:40",
        "B):   Only Dutch",
        "C):   Equal in number",
        "D):   Only French"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>No community can decide unilaterally.</div>"
    },
    {
      "id": "sc1-mcq-12",
      "question": "<div style='text-align: justify;'>The community government in Belgium is elected by:</div>",
      "options": [
        "A):   People of one language community",
        "B):   All people of a region",
        "C):   The central government",
        "D):   The European Union"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>It deals with cultural, educational and language issues.</div>"
    },
    {
      "id": "sc1-mcq-13",
      "question": "<div style='text-align: justify;'>Brussels was chosen as the headquarters of the:</div>",
      "options": [
        "A):   United Nations",
        "B):   World Bank",
        "C):   NATO",
        "D):   European Union"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Belgium's model avoided civic strife.</div>"
    },
    {
      "id": "sc1-mcq-14",
      "question": "<div style='text-align: justify;'>A belief that the majority should rule disregarding the minority is called:</div>",
      "options": [
        "A):   Majoritarianism",
        "B):   Federalism",
        "C):   Secularism",
        "D):   Pluralism"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Sri Lanka followed majoritarian policies.</div>"
    },
    {
      "id": "sc1-mcq-15",
      "question": "<div style='text-align: justify;'>Which is a prudential reason for power sharing?</div>",
      "options": [
        "A):   It is the spirit of democracy",
        "B):   People must be consulted",
        "C):   It reduces conflict between social groups",
        "D):   It gives citizens a stake"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Prudential reasons weigh gains and losses.</div>"
    },
    {
      "id": "sc1-mcq-16",
      "question": "<div style='text-align: justify;'>Which is a moral reason for power sharing?</div>",
      "options": [
        "A):   It ensures political stability",
        "B):   It is the very spirit of democracy",
        "C):   It reduces conflict",
        "D):   It reduces corruption"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Moral reasons value power sharing itself.</div>"
    },
    {
      "id": "sc1-mcq-17",
      "question": "<div style='text-align: justify;'>Power sharing among the legislature, executive and judiciary is called:</div>",
      "options": [
        "A):   Vertical distribution",
        "B):   Horizontal distribution",
        "C):   Community government",
        "D):   Coalition"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>It creates checks and balances.</div>"
    },
    {
      "id": "sc1-mcq-18",
      "question": "<div style='text-align: justify;'>Power shared among Union, state and local governments is:</div>",
      "options": [
        "A):   Horizontal distribution",
        "B):   Coalition",
        "C):   Separation of powers",
        "D):   Vertical distribution"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>It is a federal division of power.</div>"
    },
    {
      "id": "sc1-mcq-19",
      "question": "<div style='text-align: justify;'>Reserved constituencies in India are an example of power sharing among:</div>",
      "options": [
        "A):   Organs of government",
        "B):   Levels of government",
        "C):   Social groups",
        "D):   Pressure groups"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>They give space to weaker sections, women and minorities.</div>"
    },
    {
      "id": "sc1-mcq-20",
      "question": "<div style='text-align: justify;'>A government formed by an alliance of two or more parties is a:</div>",
      "options": [
        "A):   Coalition government",
        "B):   Federal government",
        "C):   Community government",
        "D):   Unitary government"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>It is power sharing among political parties.</div>"
    },
    {
      "id": "sc1-mcq-21",
      "question": "<div style='text-align: justify;'>Which of these is an argument AGAINST power sharing?</div>",
      "options": [
        "A):   Reduces conflict",
        "B):   Accommodates diversities",
        "C):   Undermines the unity of a country",
        "D):   Promotes participation"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Supporters say it actually strengthens unity.</div>"
    },
    {
      "id": "sc1-mcq-22",
      "question": "<div style='text-align: justify;'>Arrange in chronological order: (i) Sinhala Only Act (ii) Sri Lankan independence (iii) Sri Lankan civil war ends (iv) Demand for Tamil Eelam</div>",
      "options": [
        "A):   (ii), (i), (iv), (iii)",
        "B):   (i), (ii), (iv), (iii)",
        "C):   (ii), (iv), (i), (iii)",
        "D):   (ii), (i), (iii), (iv)"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>1948 → 1956 → 1980s → 2009.</div>"
    },
    {
      "id": "sc1-mcq-23",
      "question": "<div style='text-align: justify;'>Match: (P) Separation of powers (Q) Federal government (R) Community government (S) Coalition government — with (1) Social groups (2) Organs of government (3) Political parties (4) Levels of government</div>",
      "options": [
        "A):   P-1, Q-4, R-3, S-2",
        "B):   P-4, Q-2, R-1, S-3",
        "C):   P-2, Q-1, R-4, S-3",
        "D):   P-2, Q-4, R-1, S-3"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Each form of government matches its form of power sharing.</div>"
    },
    {
      "id": "sc1-mcq-24",
      "question": "<div style='text-align: justify;'>Assertion (A): Power sharing is good for democracy. Reason (R): It helps reduce the possibility of conflict between social groups.</div>",
      "options": [
        "A):   Both A and R are true and R is the correct explanation of A.",
        "B):   Both A and R are true but R is not the correct explanation of A.",
        "C):   A is true but R is false.",
        "D):   A is false but R is true."
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Reducing conflict is a prudential reason why power sharing suits democracy.</div>"
    },
    {
      "id": "sc1-mcq-25",
      "question": "<div style='text-align: justify;'>Assertion (A): In Belgium, the French-speaking community was a majority in the country. Reason (R): French-speakers form 80% of Brussels' population.</div>",
      "options": [
        "A):   Both A and R are true and R is the correct explanation of A.",
        "B):   Both A and R are true but R is not the correct explanation of A.",
        "C):   A is true but R is false.",
        "D):   A is false but R is true."
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Dutch-speakers are the national majority (59%).</div>"
    }
  ],
  "summary": [],
  "exercises": [
    {
      "id": "sc1-ex-long",
      "name": "Long Answer",
      "questions": []
    },
    {
      "id": "sc1-ex-short",
      "name": "Short Answer",
      "questions": []
    },
    {
      "id": "sc1-ex-obj",
      "name": "Objective",
      "questions": []
    },
    {
      "id": "sc1-ex-board",
      "name": "Board Qs",
      "questions": []
    }
  ],
  "examples": []
};
