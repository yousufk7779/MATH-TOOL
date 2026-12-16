import { ChapterContent } from "../types";

export const c8Civ2: ChapterContent = {
  "id": "c8-civ-2",
  "number": 2,
  "title": "Understanding Secularism",
  "introduction": "Explores the concept of secularism in the Indian context – the separation of religion from State power. Examines why separating religion from the state is vital in a democracy, the three key objectives of Indian secularism, the strategy of non-interference (e.g. helmet exemptions for Sikhs), and the strategy of principled intervention (e.g. banning untouchability).",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #448AFF; color: #CEDCFF; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #448AFF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #448AFF; padding-right: 9px; color: #CEDCFF; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #448AFF; font-weight: 700; color: #CEDCFF; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(68, 138, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #448AFF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #448AFF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(68, 138, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #448AFF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #CEDCFF; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #CEDCFF !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #448AFF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(68, 138, 255, 0.15); border: 1px solid #448AFF; color: #CEDCFF; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(68, 138, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(68, 138, 255, 0.2); color: #CEDCFF; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #CEDCFF; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #CEDCFF; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #448AFF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. What is Secularism?</div><div class=\"pr s\"><span class=\"lb\">Secularism</span> is the separation of religion from the power of the State.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Objectives of a Secular State</div><div class=\"li\"><span>1.</span><span>One religious community does not dominate another.</span></div><div class=\"li\"><span>2.</span><span>Some members do not dominate other members of the same religious community.</span></div><div class=\"li\"><span>3.</span><span>The State does not enforce any religion or take away the religious freedom of individuals.</span></div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Why Religion is Kept Separate</div><div class=\"pr\">It prevents the tyranny of the majority. It protects the freedom of people to leave their religion, accept another religion or understand religious teachings differently.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Strategy of Distance</div><div class=\"pr s\">The Indian State is not ruled by a religious group and does not support any one religion. Government schools and offices cannot promote or celebrate religious festivals.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Strategy of Non-interference</div><div class=\"pr s\">The State respects religious feelings and makes exceptions. For example, Sikhs who wear a turban do not have to wear a helmet.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 6. Strategy of Intervention</div><div class=\"pr s\">The State intervenes in religion to end social evils. For example, it banned untouchability to protect the rights of Dalits, and it ensures equal inheritance rights.</div></div>\n</div>",
  "htmlExercises": {
    "exercises": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #448AFF; color: #CEDCFF; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #448AFF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #448AFF; padding-right: 9px; color: #CEDCFF; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #448AFF; font-weight: 700; color: #CEDCFF; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(68, 138, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #448AFF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #448AFF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(68, 138, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #448AFF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #CEDCFF; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #CEDCFF !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #448AFF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(68, 138, 255, 0.15); border: 1px solid #448AFF; color: #CEDCFF; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(68, 138, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(68, 138, 255, 0.2); color: #CEDCFF; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #CEDCFF; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #CEDCFF; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #448AFF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">List the different types of religious practices that you find in your neighbourhood. This could be different forms of prayer, worship of different gods, sacred sites, different kinds of religious music and singing, etc. Does this indicate freedom of religious practice?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Hindus</span> worship in temples, perform aarti, chant mantras and sing bhajans.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Muslims</span> offer namaz five times a day in mosques, recite the Holy Quran and fast in Ramzan.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Sikhs</span> pray in gurdwaras, recite hymns from the Guru Granth Sahib and listen to kirtan. They follow the teachings of Guru Nanak.</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Christians</span> pray in churches, read the Holy Bible and sing hymns.</span></div><div class=\"pr s\"><span class=\"lb\">Yes</span>, this indicates freedom of religious practice. People of different faiths practise their religion and celebrate their festivals freely and peacefully.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Yes, people of all faiths practise their religion freely.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">Will the government intervene if some religious group says that their religion allows them to practise infanticide? Give reasons for your answer.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Yes</span>, the government will intervene.</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Right to Life:</span> Article 21 of the Constitution guarantees the right to life. Infanticide (killing of an infant) is a crime under Indian law.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Limits of religious freedom:</span> Religious freedom is subject to public order, morality and health. No religion can be allowed to harm human life.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Duty of the State:</span> The State has to stop any inhuman practice done in the name of religion.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Yes, because infanticide is a crime and it takes away the right to life.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Complete the following table: Objective, Why is it important, Example of a violation of this objective</div><div class=\"sub-item first\"><div class=\"sub-q\">(a) One religious community does not dominate another</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Why is it important:</span> It prevents the tyranny of the majority and communal violence. All communities can live in peace and respect.</div><div class=\"pr s\"><span class=\"lb\">Example of a violation:</span> A religious majority does not allow a minority to celebrate its festivals or build a place of worship.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It lets all communities live in peace.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(b) The state does not enforce any particular religion nor take away religious freedom</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Why is it important:</span> The government treats all citizens equally and protects their religious freedom.</div><div class=\"pr s\"><span class=\"lb\">Example of a violation:</span> A government declares one religion as the state religion, or makes the prayers of one religion compulsory in public schools.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It protects the religious freedom of all citizens.</span></div></div></div><div class=\"sub-item\"><div class=\"sub-q\">(c) That some members do not dominate other members of the same religious community</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Why is it important:</span> It protects equality within a religion, prevents upper-caste domination and protects the rights of weaker groups, such as Dalits and women.</div><div class=\"pr s\"><span class=\"lb\">Example of a violation:</span> Upper-caste Hindus do not allow Dalits to enter temples or take water from wells.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It protects equality within the same religion.</span></div></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Look up the annual calendar of holidays of your school. How many of them pertain to different religions? What does this indicate?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The school calendar has holidays of different religions, such as:</div><div class=\"li\"><span>1.</span><span><span class=\"lb\">Hinduism:</span> Diwali, Holi, Dussehra, Janmashtami and Maha Shivratri</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Islam:</span> Eid-ul-Fitr, Eid-ul-Adha and Muharram</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Christianity:</span> Christmas and Good Friday</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Sikhism:</span> Guru Nanak Jayanti and Guru Gobind Singh Jayanti</span></div><div class=\"li\"><span>5.</span><span><span class=\"lb\">Buddhism and Jainism:</span> Buddha Purnima and Mahavir Jayanti</span></div><div class=\"pr s\">This indicates that India is a secular country. The State respects all religions equally.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Holidays of all religions show that India is a secular country.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 5:</div><div class=\"q-text\">Find out some examples of different views within the same religion.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Hinduism:</span> Some people worship Lord Shiva, some Lord Vishnu and some Goddess Durga (Shaivites, Vaishnavites and Shaktas). The Arya Samaj does not accept idol worship, while others practise it.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Islam:</span> There are Shias and Sunnis. There are also different schools of law: Hanafi, Shafi, Maliki and Hanbali.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Buddhism:</span> There are the Theravada <span class=\"nb\">(Hinayana)</span> and Mahayana traditions.</span></div><div class=\"li\"><span>4.</span><span><span class=\"lb\">Jainism:</span> There are the Digambara and Shvetambara sects.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Shias and Sunnis; Digambara and Shvetambara; Theravada and Mahayana</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 6:</div><div class=\"q-text\">The Indian State both keeps away from religion as well as intervenes in religion. This idea can be quite confusing. Discuss this once again in class using examples from the chapter as well as those that you might have come up with.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\">The Indian State keeps a <span class=\"lb\">principled distance</span> from religion. It respects religious freedom, but it acts when the rights given by the Constitution are in danger.</div><div class=\"sec\">When the State keeps away</div><div class=\"pr\">The State has no official religion. It does not interfere in peaceful religious practices. For example, Sikhs who wear a turban <span class=\"nb\">(pugri)</span> do not have to wear a helmet while riding a two-wheeler.</div><div class=\"sec\">When the State intervenes</div><div class=\"pr\">The State intervenes when a religious practice causes inequality or cruelty. For example, the Constitution bans <span class=\"lb\">untouchability <span class=\"nb\">(Article 17)</span></span> to protect Dalits. The State has also banned Sati and child marriage, and it has given women equal rights in ancestral property.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">It keeps away from peaceful practices and intervenes to stop inequality and cruelty.</span></div></div></div>\n</div>"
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
      "id": "c8-civ-2-mcq-1",
      "question": "<div style='text-align: justify;'>What is the fundamental essence of secularism in the democratic context?</div>",
      "options": [
        "A):   Separation of religion from the power of the State",
        "B):   Promotion of one dominant religion by the government",
        "C):   Banning all forms of personal prayer and worship",
        "D):   Forced religious conversion by law"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Secularism means keeping religion separate from the power of the State.</div>"
    },
    {
      "id": "c8-civ-2-mcq-2",
      "question": "<div style='text-align: justify;'>Why does the Indian State exempt Sikh two-wheeler riders from wearing compulsory motorcycle helmets?</div>",
      "options": [
        "A):   Traffic police do not monitor Sikhs",
        "B):   Wearing a pugri (turban) is central to their religious practice and the State respects this",
        "C):   Helmets cannot be manufactured in Punjab",
        "D):   Two-wheeler laws do not apply in northern states"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The State respects that wearing a turban (pugri) is central to Sikh religious practice.</div>"
    },
    {
      "id": "c8-civ-2-mcq-3",
      "question": "<div style='text-align: justify;'>Which deeply entrenched social evil did the Indian State abolish through principled constitutional intervention under Article 17?</div>",
      "options": [
        "A):   Wearing religious lockets",
        "B):   Fasting during religious festivals",
        "C):   Untouchability",
        "D):   Pilgrimage travel"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Article 17 of the Constitution abolished untouchability.</div>"
    },
    {
      "id": "c8-civ-2-mcq-4",
      "question": "<div style='text-align: justify;'>In February 2004, which European country passed a controversial law banning students from wearing conspicuous religious symbols like Islamic headscarves?</div>",
      "options": [
        "A):   United Kingdom",
        "B):   Germany",
        "C):   Italy",
        "D):   France"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>In 2004 France banned students from wearing visible religious symbols in schools.</div>"
    },
    {
      "id": "c8-civ-2-mcq-5",
      "question": "<div style='text-align: justify;'>Which of the following public institutions in India is strictly forbidden from celebrating religious festivals on its premises?</div>",
      "options": [
        "A):   Government schools and police stations",
        "B):   Private homes",
        "C):   Community marriage halls",
        "D):   Private clubhouses"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Government schools and offices cannot promote or celebrate any religion.</div>"
    },
    {
      "id": "c8-civ-2-mcq-6",
      "question": "<div style='text-align: justify;'>How does Indian secularism differ primarily from the strict American model of secularism?</div>",
      "options": [
        "A):   In India, religious minorities cannot vote",
        "B):   In India, the State can intervene in religious practices to end social injustices like caste discrimination",
        "C):   American courts can rewrite religious scriptures",
        "D):   The USA has an official state church"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>In India the State can intervene in religion to stop injustice like untouchability.</div>"
    },
    {
      "id": "c8-civ-2-mcq-7",
      "question": "<div style='text-align: justify;'>The Indian Constitution grants religious and linguistic minorities the fundamental right to:</div>",
      "options": [
        "A):   Form an independent military army",
        "B):   Stop paying taxes to the government",
        "C):   Set up and administer their own educational institutions",
        "D):   Exempt themselves from criminal laws"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Minorities have the right to set up and run their own educational institutions.</div>"
    },
    {
      "id": "c8-civ-2-mcq-8",
      "question": "<div style='text-align: justify;'>In the United States, the First Amendment of the Constitution prohibits the legislature from:</div>",
      "options": [
        "A):   Collecting income taxes from citizens",
        "B):   Building federal highways",
        "C):   Declaring war on foreign enemies",
        "D):   Making laws respecting an establishment of religion or prohibiting the free exercise thereof"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The First Amendment stops the US Congress from setting up or restricting any religion.</div>"
    },
    {
      "id": "c8-civ-2-mcq-9",
      "question": "<div style='text-align: justify;'>Why is it democratic and necessary to keep religion separate from State power?</div>",
      "options": [
        "A):   To prevent tyranny of the majority religious group and protect individual religious freedom",
        "B):   To close down all places of worship",
        "C):   To force everyone to become atheists",
        "D):   To collect more revenue from temples and mosques"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Keeping religion separate from the State prevents the tyranny of the majority.</div>"
    },
    {
      "id": "c8-civ-2-mcq-10",
      "question": "<div style='text-align: justify;'>Which constitutional amendment formally inserted the word 'Secular' into the Preamble of the Indian Constitution?</div>",
      "options": [
        "A):   44th Amendment Act (1978)",
        "B):   42nd Amendment Act (1976)",
        "C):   First Amendment Act (1951)",
        "D):   73rd Amendment Act (1992)"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The 42nd Amendment (1976) added the word 'Secular' to the Preamble.</div>"
    },
    {
      "id": "c8-civ-2-mcq-11",
      "question": "<div style='text-align: justify;'>When the State respects religious feelings and makes exceptions, the strategy is called:</div>",
      "options": [
        "A):   intervention",
        "B):   distance",
        "C):   non-interference",
        "D):   domination"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Respecting religious feelings and making exceptions is non-interference.</div>"
    },
    {
      "id": "c8-civ-2-mcq-12",
      "question": "<div style='text-align: justify;'>Banning untouchability to protect the rights of Dalits is the State’s strategy of:</div>",
      "options": [
        "A):   distance",
        "B):   non-interference",
        "C):   silence",
        "D):   intervention"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The State intervenes in religion to end social evils like untouchability.</div>"
    },
    {
      "id": "c8-civ-2-mcq-13",
      "question": "<div style='text-align: justify;'>When the State is not ruled by a religious group and supports no one religion, the strategy is:</div>",
      "options": [
        "A):   distance",
        "B):   intervention",
        "C):   non-interference",
        "D):   reservation"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Under the strategy of distance, the State does not support any one religion.</div>"
    },
    {
      "id": "c8-civ-2-mcq-14",
      "question": "<div style='text-align: justify;'>Which of these is an objective of a secular State?</div>",
      "options": [
        "A):   One religion should rule the country",
        "B):   One religious community should not dominate another",
        "C):   Only the majority can follow its religion",
        "D):   All festivals must be banned"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>A secular State ensures that one community does not dominate another.</div>"
    },
    {
      "id": "c8-civ-2-mcq-15",
      "question": "<div style='text-align: justify;'>Shias and Sunnis are two groups within which religion?</div>",
      "options": [
        "A):   Hinduism",
        "B):   Jainism",
        "C):   Islam",
        "D):   Christianity"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Shias and Sunnis are different groups within Islam.</div>"
    },
    {
      "id": "c8-civ-2-mcq-16",
      "question": "<div style='text-align: justify;'>Digambara and Shvetambara are two sects of:</div>",
      "options": [
        "A):   Buddhism",
        "B):   Sikhism",
        "C):   Islam",
        "D):   Jainism"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Digambara and Shvetambara are the two main sects of Jainism.</div>"
    },
    {
      "id": "c8-civ-2-mcq-17",
      "question": "<div style='text-align: justify;'>Will the government intervene if a religious group says its religion allows infanticide?</div>",
      "options": [
        "A):   Yes, because it takes away the right to life",
        "B):   No, because religion is a private matter",
        "C):   No, because the State keeps a distance",
        "D):   Only if the group agrees"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Infanticide is a crime and takes away the right to life, so the State intervenes.</div>"
    },
    {
      "id": "c8-civ-2-mcq-18",
      "question": "<div style='text-align: justify;'>By intervening in religious law, the State has given daughters what share in ancestral property?</div>",
      "options": [
        "A):   No share at all",
        "B):   An equal share",
        "C):   Half of a son’s share",
        "D):   A share only after marriage"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>The State intervened to give daughters equal rights in ancestral property.</div>"
    },
    {
      "id": "c8-civ-2-mcq-19",
      "question": "<div style='text-align: justify;'>In the USA, how are religion and the State related?</div>",
      "options": [
        "A):   The President heads the church",
        "B):   The State funds one church",
        "C):   Religion and the State are strictly separate",
        "D):   Courts follow religious law"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>In the USA, religion and the State are strictly separate and do not interfere.</div>"
    },
    {
      "id": "c8-civ-2-mcq-20",
      "question": "<div style='text-align: justify;'>Secularism protects the freedom of individuals to:</div>",
      "options": [
        "A):   force others to change religion",
        "B):   make one religion the state religion",
        "C):   stop the festivals of others",
        "D):   leave their religion or interpret it differently"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>People are free to leave their religion or understand its teachings differently.</div>"
    }
  ],
  "summary": []
};
