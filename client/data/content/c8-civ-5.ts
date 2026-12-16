import { ChapterContent } from "../types";

export const c8Civ5: ChapterContent = {
  "id": "c8-civ-5",
  "number": 5,
  "title": "Judiciary",
  "introduction": "Examines the role and independence of the Indian Judiciary. Details the three-tier court structure (Subordinate Courts, High Courts, and Supreme Court), the appellate system (illustrated by the landmark Sudha Goel dowry death case), the distinction between Criminal Law and Civil Law, and revolutionary reforms like Public Interest Litigation (PIL) that ensure access to justice for all.",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #E6FF6E; color: #F6FFD1; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #E6FF6E; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #E6FF6E; padding-right: 9px; color: #F6FFD1; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #E6FF6E; font-weight: 700; color: #F6FFD1; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(230, 255, 110, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #E6FF6E; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #E6FF6E !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(230, 255, 110, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #E6FF6E !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #F6FFD1; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #F6FFD1 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #E6FF6E !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(230, 255, 110, 0.15); border: 1px solid #E6FF6E; color: #F6FFD1; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(230, 255, 110, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(230, 255, 110, 0.2); color: #F6FFD1; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #F6FFD1; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #F6FFD1; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #E6FF6E; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Role of the Judiciary</div><div class=\"pr s\">The judiciary is very important for democracy. An independent judiciary:</div><div class=\"li\"><span>1.</span><span>upholds the Constitution</span></div><div class=\"li\"><span>2.</span><span>protects Fundamental Rights</span></div><div class=\"li\"><span>3.</span><span>settles disputes between citizens and governments</span></div><div class=\"li\"><span>4.</span><span>reviews laws <span class=\"nb\">(judicial review)</span></span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Independent Judiciary</div><div class=\"pr\">The legislature and the executive cannot interfere in its work. There is very little political interference in the appointment of judges, and it is difficult to remove a judge.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Structure of Courts</div><div class=\"pr s\">The courts are like a pyramid:</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">District <span class=\"nb\">(subordinate)</span> courts</span> at the base</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">High Courts</span> at the state level</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Supreme Court of India</span> in New Delhi at the top</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Appellate System</div><div class=\"pr s\">A person who feels that the judgment of a lower court is not just can appeal to a higher court.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Criminal Law and Civil Law</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Criminal law</span> deals with acts that the law defines as offences, such as theft and murder.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Civil law</span> deals with harm to the rights of individuals, such as disputes over property, rent and divorce.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 6. Public Interest Litigation (PIL)</div><div class=\"pr s\">The Supreme Court introduced it in the 1980s. Any person or organisation can go to court on behalf of people whose rights are violated.</div></div>\n</div>",
  "htmlExercises": {
    "exercises": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #E6FF6E; color: #F6FFD1; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #E6FF6E; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #E6FF6E; padding-right: 9px; color: #F6FFD1; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #E6FF6E; font-weight: 700; color: #F6FFD1; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(230, 255, 110, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #E6FF6E; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #E6FF6E !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(230, 255, 110, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #E6FF6E !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #F6FFD1; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #F6FFD1 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #E6FF6E !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(230, 255, 110, 0.15); border: 1px solid #E6FF6E; color: #F6FFD1; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(230, 255, 110, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(230, 255, 110, 0.2); color: #F6FFD1; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #F6FFD1; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #F6FFD1; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #E6FF6E; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">You read that one of the main functions of the judiciary is ‘upholding the law and enforcing Fundamental Rights’. Why do you think an independent judiciary is necessary to carry out this important function?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">No political pressure:</span> Judges are protected from the pressure of politicians, ministers and rich people.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Fair justice:</span> Judgments are based only on facts, evidence and law, without fear or favour.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Protection of rights:</span> Any citizen can go to court, even against the government, if their Fundamental Rights are violated.</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Judicial review:</span> The courts can strike down a law made by Parliament if it violates the Constitution.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">So that courts can give fair justice and protect rights without any pressure</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Re-read the list of Fundamental Rights provided in Chapter 1. How do you think the Right to Constitutional Remedies connects to the idea of judicial review?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Right to Constitutional Remedies:</span> It allows citizens to go to the High Court or the Supreme Court if they believe that the State has violated their Fundamental Rights.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Judicial review:</span> The court can examine a law or an order of the executive. It can strike it down if it violates Fundamental Rights.</span></div><div class=\"pr s\">So the Right to Constitutional Remedies allows a citizen to challenge an unjust law, and judicial review gives the court the power to cancel it.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Citizens can go to court for their rights, and the court can strike down the unjust law.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">In the following illustration, fill in each tier with the judgments given by the various courts in the Sudha Goel case.</div><div class=\"sub-item first\"><div class=\"sub-q\">(a) Lower Court <span class=\"nb\">(Trial Court)</span></div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">In 1980, the Trial Court found Sudha's husband Laxman, his mother Shakuntala and his brother-in-law Subhash Chandra guilty of murder. It sentenced all three to death.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">All three were sentenced to death.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(b) High Court</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">In 1983, on appeal, the High Court decided that Sudha had died due to an accidental fire from the kerosene stove. It acquitted all three.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">All three were acquitted.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(c) Supreme Court</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr\">In 1985, on the appeal of women's groups, the Supreme Court found Laxman and his mother guilty and sentenced them to life imprisonment. It acquitted Subhash Chandra because there was not enough evidence against him.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Laxman and his mother got life imprisonment; Subhash Chandra was acquitted.</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Keeping the Sudha Goel case in mind, tick the sentences that are true and correct the ones that are false.</div><div class=\"sub-item first\"><div class=\"sub-q\">(a) The accused took the case to the High Court because they were unhappy with the decision of the Trial Court.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Under the appellate system, a person can appeal to a higher court.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">True</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(b) They went to the High Court after the Supreme Court had given its decision.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Correction:</span> They went to the High Court after the <span class=\"lb\">Trial Court</span> had given its decision.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(c) If they do not like the Supreme Court verdict, the accused can go back again to the Trial Court.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr\"><span class=\"lb\">Correction:</span> If they do not like the Supreme Court verdict, the accused <span class=\"lb\">cannot</span> go back to the Trial Court. The Supreme Court is the highest court and its decisions are binding.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">False</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 5:</div><div class=\"q-text\">Why do you think the introduction of Public Interest Litigation <span class=\"nb\">(PIL)</span> in the 1980s is a significant step in ensuring access to justice for all?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Help to the poor:</span> Poor and illiterate people could not go to court because of heavy expenses, paperwork and fear.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Others can file a case:</span> PIL allows any person or organisation to file a case in the High Court or the Supreme Court on behalf of those whose rights are violated.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Simple process:</span> Even a letter or telegram to the Chief Justice could be treated as a PIL.</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Results:</span> PIL helped to free bonded labourers from inhuman work conditions and to release prisoners in Bihar who were kept in jail even after their punishment was over. It also brought the mid-day meal in government schools.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It is a simple process by which anyone can seek justice on behalf of the poor.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 6:</div><div class=\"q-text\">Re-read excerpts from the judgment on the Olga Tellis vs Bombay Municipal Corporation case. Now, write in your own words what the judges meant when they said that the Right to Livelihood was part of the Right to Life.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Meaning of life:</span> Life <span class=\"nb\">(Article 21)</span> does not mean only animal existence. It includes everything that makes life worth living.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Link with livelihood:</span> A person cannot live without the means of living, that is, food, clothing and shelter.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Slum dwellers:</span> The slum and pavement dwellers of Mumbai lived near their place of work. If they were evicted, they would lose their jobs and livelihood. This would take away their life.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">No one can live without a means of livelihood, so it is a part of the Right to Life.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 7:</div><div class=\"q-text\">Write a story around the theme, ‘Justice delayed is justice denied’.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">Ramu was an honest farmer. A rich landlord took away his land illegally. Ramu went to court for justice.</div><div class=\"pr\">The hearings were put off again and again, and new dates were given. The case went on for 28 years. Ramu spent all his savings on the case and became very poor. He died waiting for the verdict.</div><div class=\"pr s\">Two years after his death, the court ruled in his favour and ordered that the land should be returned. But it was too late. The justice was of no use to Ramu.</div><div class=\"pr s\">The story shows that justice delayed is justice denied.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Justice that comes too late is of no use to the person who needs it.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 8:</div><div class=\"q-text\">Make sentences with each of the glossary words given below:</div><div class=\"sub-item first\"><div class=\"sub-q\">1. Acquit</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Meaning:</span> to declare that a person is not guilty</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The judge decided to acquit the innocent man after the police found no evidence against him.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">2. To Appeal</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Meaning:</span> to ask a higher court to hear a case again</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The lawyer advised the family to appeal to the High Court against the verdict of the trial court.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">3. Compensation</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Meaning:</span> money given to make up for a loss or injury</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The state government gave compensation to the accident victims and their families.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">4. Eviction</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Meaning:</span> the removal of people from the place where they live</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The slum dwellers protested against their sudden eviction by the municipal authorities.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">5. Violation</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Meaning:</span> the act of breaking a law or a right</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Not allowing children to go to school is a violation of their Fundamental Rights.</span></div></div></div></div>\n</div>"
  },
  "exercises": [
    {
      "id": "exercises",
      "name": "Textbook Solutions",
      "questions": []
    }
  ],
  "mcqs": [
    {
      "id": "c8-civ-5-mcq-1",
      "question": "<div style='text-align: justify;'>Where is the apex Supreme Court of India located?</div>",
      "options": [
        "A):   New Delhi",
        "B):   Mumbai",
        "C):   Kolkata",
        "D):   Chennai"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Supreme Court of India is located in New Delhi.</div>"
    },
    {
      "id": "c8-civ-5-mcq-2",
      "question": "<div style='text-align: justify;'>Who presides over the Supreme Court of India as its judicial head?</div>",
      "options": [
        "A):   Attorney General",
        "B):   Chief Justice of India (CJI)",
        "C):   Union Law Minister",
        "D):   Solicitor General"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The Chief Justice of India heads the Supreme Court.</div>"
    },
    {
      "id": "c8-civ-5-mcq-3",
      "question": "<div style='text-align: justify;'>Which landmark procedural innovation was devised by the Supreme Court in the 1980s to make justice accessible to the poorest citizens?</div>",
      "options": [
        "A):   Martial Law",
        "B):   Summary Trial",
        "C):   Public Interest Litigation (PIL)",
        "D):   Special Ordinance"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Through PIL, any person or group can go to court on behalf of the poor.</div>"
    },
    {
      "id": "c8-civ-5-mcq-4",
      "question": "<div style='text-align: justify;'>What is the constitutional system called where an individual dissatisfied with a lower court verdict can take the case to a higher court?</div>",
      "options": [
        "A):   Arbitration System",
        "B):   Feudal System",
        "C):   Inquisitorial System",
        "D):   Appellate System"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Under the appellate system, a person can appeal to a higher court.</div>"
    },
    {
      "id": "c8-civ-5-mcq-5",
      "question": "<div style='text-align: justify;'>In the famous Olga Tellis vs Bombay Municipal Corporation (1985) case, which right did the court declare as an integral part of the Right to Life under Article 21?</div>",
      "options": [
        "A):   Right to Livelihood",
        "B):   Right to Property",
        "C):   Right to Bear Arms",
        "D):   Right to Free Travel Abroad"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The court said no one can live without a livelihood, so it is part of Article 21.</div>"
    },
    {
      "id": "c8-civ-5-mcq-6",
      "question": "<div style='text-align: justify;'>Which were the first three High Courts established in India in 1862 during British colonial rule?</div>",
      "options": [
        "A):   Delhi, Allahabad, and Patna",
        "B):   Calcutta, Bombay, and Madras",
        "C):   Lahore, Nagpur, and Cuttack",
        "D):   Lucknow, Hyderabad, and Bangalore"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The first High Courts were set up in 1862 in Calcutta, Bombay and Madras.</div>"
    },
    {
      "id": "c8-civ-5-mcq-7",
      "question": "<div style='text-align: justify;'>In Indian criminal justice procedure, what does the abbreviation 'FIR' stand for?</div>",
      "options": [
        "A):   Final Investigation Report",
        "B):   Formal Inquiry Request",
        "C):   First Information Report",
        "D):   Federal Intelligence Record"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>FIR stands for First Information Report, written by the police about a crime.</div>"
    },
    {
      "id": "c8-civ-5-mcq-8",
      "question": "<div style='text-align: justify;'>What does the vital constitutional principle 'Independence of the Judiciary' guarantee?</div>",
      "options": [
        "A):   Judges do not receive salaries from the government",
        "B):   Courts are not subject to the Constitution",
        "C):   Judges make their own separate criminal laws",
        "D):   The legislature and executive cannot interfere in judicial decisions, and judges cannot be easily removed"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>An independent judiciary works without pressure from the legislature or executive.</div>"
    },
    {
      "id": "c8-civ-5-mcq-9",
      "question": "<div style='text-align: justify;'>Which two northern Indian states share a single common High Court located at Chandigarh?</div>",
      "options": [
        "A):   Punjab and Haryana",
        "B):   Rajasthan and Gujarat",
        "C):   Himachal Pradesh and Uttarakhand",
        "D):   Bihar and Jharkhand"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Punjab and Haryana share one High Court at Chandigarh.</div>"
    },
    {
      "id": "c8-civ-5-mcq-10",
      "question": "<div style='text-align: justify;'>Disputes relating to property deals, divorce, child custody, and non-payment of rent are dealt with under which branch of law?</div>",
      "options": [
        "A):   Criminal Law",
        "B):   Civil Law",
        "C):   Military Law",
        "D):   Maritime Law"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Civil law deals with harm to the rights of individuals, like property disputes.</div>"
    },
    {
      "id": "c8-civ-5-mcq-11",
      "question": "<div style='text-align: justify;'>Which court is at the top of the pyramid of courts in India?</div>",
      "options": [
        "A):   District Court",
        "B):   High Court",
        "C):   Supreme Court",
        "D):   Panchayat"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The Supreme Court of India in New Delhi is the highest court.</div>"
    },
    {
      "id": "c8-civ-5-mcq-12",
      "question": "<div style='text-align: justify;'>Which courts are at the base (lowest level) of the court system?</div>",
      "options": [
        "A):   Supreme Court",
        "B):   High Courts",
        "C):   State Assemblies",
        "D):   District (subordinate) courts"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>District or subordinate courts form the base of the court pyramid.</div>"
    },
    {
      "id": "c8-civ-5-mcq-13",
      "question": "<div style='text-align: justify;'>Theft and murder are dealt with under which law?</div>",
      "options": [
        "A):   Criminal law",
        "B):   Civil law",
        "C):   Rent law",
        "D):   Marriage law"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Criminal law deals with offences like theft and murder.</div>"
    },
    {
      "id": "c8-civ-5-mcq-14",
      "question": "<div style='text-align: justify;'>Which court is the highest court in a state?</div>",
      "options": [
        "A):   District Court",
        "B):   High Court",
        "C):   Supreme Court",
        "D):   Gram Panchayat"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Each state has a High Court at the state level.</div>"
    },
    {
      "id": "c8-civ-5-mcq-15",
      "question": "<div style='text-align: justify;'>In the Sudha Goel case, what did the Trial Court decide in 1980?</div>",
      "options": [
        "A):   All three were acquitted",
        "B):   Only Laxman was fined",
        "C):   All three were sentenced to death",
        "D):   The case was dropped"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The Trial Court found all three guilty and sentenced them to death.</div>"
    },
    {
      "id": "c8-civ-5-mcq-16",
      "question": "<div style='text-align: justify;'>In the Sudha Goel case, what did the High Court decide in 1983?</div>",
      "options": [
        "A):   Death for all three",
        "B):   Life imprisonment for all three",
        "C):   A small fine for all three",
        "D):   All three were acquitted"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The High Court called the death an accident and acquitted all three.</div>"
    },
    {
      "id": "c8-civ-5-mcq-17",
      "question": "<div style='text-align: justify;'>In the Sudha Goel case, the Supreme Court gave Laxman and his mother:</div>",
      "options": [
        "A):   life imprisonment",
        "B):   the death sentence",
        "C):   an acquittal",
        "D):   only a warning"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>In 1985 the Supreme Court sentenced Laxman and his mother to life imprisonment.</div>"
    },
    {
      "id": "c8-civ-5-mcq-18",
      "question": "<div style='text-align: justify;'>The power of a court to strike down a law that violates the Constitution is called:</div>",
      "options": [
        "A):   appeal",
        "B):   judicial review",
        "C):   arbitration",
        "D):   FIR"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Judicial review lets courts cancel laws that violate the Constitution.</div>"
    },
    {
      "id": "c8-civ-5-mcq-19",
      "question": "<div style='text-align: justify;'>What does the word ‘acquit’ mean?</div>",
      "options": [
        "A):   To punish heavily",
        "B):   To appeal again",
        "C):   To declare a person not guilty",
        "D):   To arrest someone"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>To acquit means to declare that a person is not guilty.</div>"
    },
    {
      "id": "c8-civ-5-mcq-20",
      "question": "<div style='text-align: justify;'>The saying ‘Justice delayed is justice denied’ means:</div>",
      "options": [
        "A):   fast trials are unfair",
        "B):   courts should be closed",
        "C):   only the rich get justice",
        "D):   justice that comes too late is of no use"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>If justice comes too late, it is of no use to the person who needs it.</div>"
    }
  ],
  "summary": []
};
