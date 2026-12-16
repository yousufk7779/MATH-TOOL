import { ChapterContent } from "../types";

export const c8Civ7: ChapterContent = {
  "id": "c8-civ-7",
  "number": 7,
  "title": "Understanding Marginalisation",
  "introduction": "Explores the social, economic, and political exclusion experienced by marginalised communities in India. Examines the struggles of Adivasis (tribals) displaced from their ancestral forests by mining and industrial projects, the challenges of stereotyping, and the socio-economic disparities faced by Indian Muslims as documented by the landmark Justice Rajindar Sachar Committee (2005).",
  "isHtmlView": true,
  "htmlOverview": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #D0F7F7; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #D0F7F7; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #D0F7F7; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #D0F7F7; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #D0F7F7 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #D0F7F7; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #D0F7F7; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #D0F7F7; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #D0F7F7; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00E5FF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">✦ 1. Marginalisation</div><div class=\"pr s\">To be <span class=\"lb\">marginalised</span> means to be forced to live on the edges <span class=\"nb\">(margins)</span> of society and not at the centre of things.</div><div class=\"pr s\">Marginalised groups face discrimination. They do not get an equal share of resources and have little voice in decision-making.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 2. Who are Adivasis?</div><div class=\"pr\"><span class=\"lb\">Adivasis</span> literally means 'original inhabitants'. They are communities who lived, and often still live, in close association with forests. They are around 8% of India's population.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 3. Displacement of Adivasis</div><div class=\"pr s\">Over 50% of the people displaced by dams, mines and industrial projects in India are tribal people. They lose their livelihood and work as poor labourers in cities.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 4. Stereotyping</div><div class=\"pr s\">Adivasis are often shown only as exotic, colourful dancers. Their knowledge of plants and forests and their history are ignored.</div></div>\n<div class=\"q-card\"><div class=\"q-title\">✦ 5. Minorities and the Sachar Committee (2005)</div><div class=\"pr\">The Justice Rajindar Sachar Committee showed that Muslims are behind in literacy, basic amenities and government jobs. Their condition is comparable to that of the Scheduled Castes and Scheduled Tribes.</div></div>\n</div>",
  "htmlExercises": {
    "exercises": "<style>\n  .frac { display: inline-flex; flex-direction: column; vertical-align: middle; text-align: center; font-size: 0.95em; margin: 2px 6px; line-height: 1.25; }\n  .frac .num { border-bottom: 1.5px solid currentColor; padding: 1px 4px; }\n  .frac .den { padding: 1px 4px; }\n  .nb { white-space: nowrap; }\n  .ov { border-top: 1.5px solid currentColor; padding: 0 2px; }\n  .q-card sup { font-size: 0.72em; line-height: 1; }\n  .lad, .ldv { border-collapse: collapse; width: auto !important; margin: 8px 0 8px 6px !important; font-size: 15px; color: #FFFFFF; }\n  .lad td { padding: 2px 10px; line-height: 1.5; text-align: center !important; }\n  .lad td:first-child { border-right: 1.5px solid #00E5FF; color: #D0F7F7; font-weight: 700; }\n  .lad tr + tr td:last-child { border-top: 1.2px solid #00E5FF; }\n  .ldv td { padding: 2px 4px; line-height: 1.55; text-align: right !important; white-space: nowrap; }\n  .ldv td:first-child { border-right: 1.5px solid #00E5FF; padding-right: 9px; color: #D0F7F7; font-weight: 700; }\n  .ldv td:nth-child(2) { padding-left: 9px; }\n  .ldv .top td { border-bottom: 1.5px solid #00E5FF; font-weight: 700; color: #D0F7F7; }\n  .ldv .top td:first-child { border-bottom: none; border-right: none; }\n  .ldv .ln td { border-top: 1.2px solid rgba(255, 255, 255, 0.6); }\n  .ldv .bar { border-top: 1.2px solid #FFFFFF; }\n  .q-card .frac { margin: 2px 2px !important; }\n  .q-card { background: rgba(15, 23, 42, 0.75); border: 1.5px solid rgba(0, 229, 255, 0.35) !important; border-radius: 12px; padding: 16px; margin-bottom: 24px; box-shadow: 0 4px 15px rgba(0,0,0,0.25); }\n  .q-title { font-size: 17.5px; font-weight: 700; color: #00E5FF; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }\n  .q-text, .sub-q { font-size: 15.5px; line-height: 2.1; }\n  .q-card .q-text, .q-card .sub-q { color: #00E5FF !important; font-weight: 600 !important; text-align: left !important; }\n  .q-card .sub-item { border-top: 1px dashed rgba(0, 229, 255, 0.3) !important; }\n  .q-card .sub-item.first { border-top: none !important; margin-top: 0 !important; padding-top: 0 !important; }\n  .sol-box { background: rgba(0, 0, 0, 0.32); border-left: 3.5px solid #00E5FF !important; border-radius: 8px; padding: 14px 16px; margin-top: 12px; }\n  .sol-title { font-size: 14.5px; font-weight: 700; color: #D0F7F7; margin-bottom: 6px; display: flex; align-items: center; gap: 6px; }\n  .sol-step { font-size: 15px; color: #E2E8F0; line-height: 2.35; }\n  .sol-step .why { color: #D0F7F7 !important; line-height: 1.75; }\n  .th { font-size: 15px; color: #FFFFFF; line-height: 1.9; margin: 6px 0; text-align: justify !important; }\n  .th.m { text-align: left !important; line-height: 2.2; }\n  .sec { color: #00E5FF !important; font-weight: 700; font-size: 15.5px; margin: 14px 0 4px; }\n  .ans-box { background: rgba(76, 175, 80, 0.15); border: 1.5px solid #4CAF50; border-radius: 8px; padding: 8px 14px; margin-top: 14px; display: inline-block; line-height: 1.8; }\n  .ans-label { color: #A5D6A7; font-weight: 700; font-size: 14px; }\n  .ans-val { color: #FFFFFF; font-weight: 700; font-size: 15px; }\n  .prop-chip { background: rgba(0, 229, 255, 0.15); border: 1px solid #00E5FF; color: #D0F7F7; padding: 3px 8px; border-radius: 6px; font-size: 14px; font-weight: 600; display: inline-block; margin: 4px 6px 4px 0; line-height: 1.7; }\n  .diagram-card { border: 1.5px solid rgba(0, 229, 255, 0.4); border-radius: 10px; padding: 6px; margin: 14px 0 4px; text-align: center; background: #1E1E2E; }\n  .diagram-card svg { display: block; width: 100%; height: auto; max-width: 440px; margin: 0 auto; }\n  .tw { margin: 10px 0; overflow-x: auto; }\n  .dt .frac, .q-card .dt .frac { margin: 1px 2px !important; }\n  .dt { width: 100%; border-collapse: collapse; font-size: 14px; color: #FFFFFF; }\n  .dt th, .dt td { border: 1px solid rgba(255, 255, 255, 0.25); padding: 6px 5px; text-align: center !important; line-height: 1.6; word-break: normal !important; overflow-wrap: normal !important; }\n  .dt th { background: rgba(0, 229, 255, 0.2); color: #D0F7F7; }\n  .diagram-caption { color: #CBD5E1; font-size: 13.5px; text-align: center !important; margin: 4px 0; line-height: 1.9; }\n</style>\n<style>\n  .q-card .q-text, .q-card .sub-q { text-align: left !important; line-height: 1.85 !important; }\n  .q-card .pr { text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li { display: flex; gap: 8px; text-align: left !important; line-height: 1.8 !important; margin: 5px 0 !important; color: #E2E8F0; }\n  .q-card .li > span:first-child { flex: 0 0 auto; min-width: 24px; color: #D0F7F7; font-weight: 700; }\n  .q-card .li > span:last-child { flex: 1 1 auto; text-align: left; }\n  .q-card .pr.s { text-align: left !important; }\n  .q-card .th .lb, .q-card .pr .lb, .q-card .li .lb, .q-card .dt .lb { color: #D0F7F7; font-weight: 700; }\n  .q-card .opt { color: #FFFFFF; font-size: 15px; line-height: 1.8; margin: 2px 0 2px 6px; text-align: left !important; }\n  .q-card .blk { color: #00E5FF; font-size: 15.5px; font-weight: 600; line-height: 1.85; margin: 6px 0; text-align: left !important; }\n  .q-card .dt.l td { text-align: left !important; padding: 6px 8px !important; }\n  .q-card .dt.eq { table-layout: fixed; }\n  .q-card .dt.eq td { vertical-align: top; }\n  .q-card .th.li { font-size: 15px; color: #FFFFFF; }\n  .ans-val { line-height: 1.7; }\n</style>\n<div style=\"padding: 4px 2px;\">\n<div class=\"q-card\"><div class=\"q-title\">Question 1:</div><div class=\"q-text\">Write in your own words two or more sentences of what you understand by the word ‘marginalisation’.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span>Marginalisation means that a social or religious group is pushed to the edges of society and is not a part of the mainstream.</span></div><div class=\"li\"><span>2.</span><span>Such groups do not get equal access to education, health care, resources and political power.</span></div><div class=\"li\"><span>3.</span><span>They face discrimination and feel powerless, because their language, customs or religion are different from those of the majority.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Being pushed to the edges of society, without equal access to resources and power</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 2:</div><div class=\"q-text\">List two reasons why Adivasis are becoming increasingly marginalised.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Loss of forests and land:</span> Forest laws, and the cutting of forests for mining, timber and dams, have taken away their lands and forest produce.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Displacement and migration:</span> They are displaced without enough compensation. They move to cities, live in slums and work as low-paid labourers at construction sites and brick kilns.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Loss of forests and land, and forced displacement and migration</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 3:</div><div class=\"q-text\">Write one reason why you think the Constitution's safeguards to protect minority communities are very important.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr\">Without safeguards, the majority community could dominate the minorities culturally and politically. The minorities could lose their culture, language, religious identity and rights.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">They protect minorities from being dominated by the majority.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 4:</div><div class=\"q-text\">Re-read the section on Minorities and Marginalisation. What do you understand by the term minority?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Number:</span> A minority is a community that is small in number in relation to the rest of the population.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Power and resources:</span> It is not only a matter of numbers. It also includes issues of power and access to resources.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Safeguards:</span> The Constitution protects religious and linguistic minorities (such as Muslims, Christians, Sikhs, Buddhists, Jains and Parsis) from discrimination. It protects India's cultural diversity.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">A community that is small in number in relation to the rest of the population</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 5:</div><div class=\"q-text\">You are participating in a debate where you have to provide reasons to support the following statement: ‘Muslims are a marginalised community.’ Using the data provided in this chapter, list two reasons that you would give.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">1. Low literacy rate</div><div class=\"pr s\">According to the census data, the literacy rate of Muslims was the lowest.</div><div class=\"tw\"><table class=\"dt \" style=\"font-size:13.5px\"><tr><th>Community</th><th>Literacy rate</th></tr><tr><td>Muslims</td><td>59%</td></tr><tr><td>Hindus</td><td>65%</td></tr><tr><td>Sikhs</td><td>70%</td></tr><tr><td>Buddhists</td><td>73%</td></tr><tr><td>Christians</td><td>80%</td></tr><tr><td>Jains</td><td>94%</td></tr></table></div><div class=\"sec\">2. Few government jobs</div><div class=\"pr s\">Muslims are 14.2% of India's population. But they are only <span class=\"lb\">3%</span> in the Indian Administrative Service <span class=\"nb\">(IAS)</span> and <span class=\"lb\">4%</span> in the Indian Police Service <span class=\"nb\">(IPS).</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The lowest literacy rate <span class=\"nb\">(59%)</span> and few government jobs (3% in the IAS and 4% in the IPS)</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 6:</div><div class=\"q-text\">Imagine that you are watching the Republic Day parade on TV with a friend, and she remarks, “Look at these tribal people. They look so exotic. And they seem to be dancing all the time.” List three things that you would tell her about the lives of Adivasis in India.</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"li\"><span>1.</span><span><span class=\"lb\">Knowledge of forests:</span> Adivasis have a deep knowledge of forests and medicinal herbs. In the past, rulers depended on them for forest produce and elephants.</span></div><div class=\"li\"><span>2.</span><span><span class=\"lb\">Language and culture:</span> Adivasis have their own languages. Santhali has its own script and the largest number of speakers. Adivasi languages have influenced Indian languages such as Bengali and Oriya.</span></div><div class=\"li\"><span>3.</span><span><span class=\"lb\">Real problems:</span> Adivasis do not just dance. They face displacement, poverty, loss of land and malnutrition, because their lands are taken over for mines and projects.</span></div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Their knowledge of forests, their languages and culture, and their real problems</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 7:</div><div class=\"q-text\">In the storyboard, you read about how Helen hopes to make a movie on the Adivasi story. Can you help her by developing a short story on Adivasis?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"sec\">The Whispering Forest</div><div class=\"pr s\">Birsa grew up in a green valley in Odisha. His clan lived happily with streams, sal trees and wildlife.</div><div class=\"pr\">One day, mining contractors came with bulldozers. They said that the hill had been sold for bauxite mining. The elders were threatened, false cases were filed and the sacred trees were cut. Birsa's family had to leave the village. They lived in a slum in the city, where his father worked as a low-paid labourer.</div><div class=\"pr\">Birsa studied hard and became a lawyer. He returned and worked with tribal youth groups. With the help of the Constitution and the Forest Rights Act, they fought in court and won back the rights of their community over the sacred hill.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">The story shows how Adivasis lost their land and fought for their rights.</span></div></div></div>\n<div class=\"q-card\"><div class=\"q-title\">Question 8:</div><div class=\"q-text\">Would you agree with the statement that economic marginalisation and social marginalisation are interlinked? Why?</div><div class=\"sol-box\"><div class=\"sol-title\">💡 Answer:</div><div class=\"sol-step\"><div class=\"pr s\"><span class=\"lb\">Yes</span>, they are interlinked.</div><div class=\"li\"><span>1.</span><span>A group that faces social discrimination is pushed to the edges of society.</span></div><div class=\"li\"><span>2.</span><span>Its children do not get good schools and health care.</span></div><div class=\"li\"><span>3.</span><span>Without education and skills, its members cannot get good jobs or start a business. They remain poor.</span></div><div class=\"li\"><span>4.</span><span>Poverty lowers their social status further.</span></div><div class=\"pr s\">So each form of marginalisation increases the other.</div></div><div class=\"ans-box\"><span class=\"ans-label\">✓ Final Answer: </span><span class=\"ans-val\">Yes, social discrimination causes poverty, and poverty lowers social status further.</span></div></div></div>\n</div>"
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
      "id": "c8-civ-7-mcq-1",
      "question": "<div style='text-align: justify;'>What does the Hindi term 'Adivasi' literally mean?</div>",
      "options": [
        "A):   Original Inhabitants",
        "B):   Forest Workers",
        "C):   Nomadic Herders",
        "D):   Foreign Settlers"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Adivasi is a Hindi word that literally translates to 'original inhabitants' of the land.</div>"
    },
    {
      "id": "c8-civ-7-mcq-2",
      "question": "<div style='text-align: justify;'>Approximately what percentage of India's total population is comprised of tribal people (Adivasis)?</div>",
      "options": [
        "A):   Around 2%",
        "B):   Around 8%",
        "C):   Around 15%",
        "D):   Around 25%"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Adivasis make up approximately 8 percent of the total population of India.</div>"
    },
    {
      "id": "c8-civ-7-mcq-3",
      "question": "<div style='text-align: justify;'>Which high-level committee appointed by the Prime Minister in 2005 examined the social, economic, and educational status of the Muslim community?</div>",
      "options": [
        "A):   Sarkaria Commission",
        "B):   Mandal Commission",
        "C):   Justice Rajindar Sachar Committee",
        "D):   Kothari Commission"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>The Sachar Committee (2005) studied the condition of Muslims in India.</div>"
    },
    {
      "id": "c8-civ-7-mcq-4",
      "question": "<div style='text-align: justify;'>What percentage of all persons displaced by large dams, mines, and industrial projects across India are estimated to be Adivasis?</div>",
      "options": [
        "A):   Less than 10%",
        "B):   About 20%",
        "C):   Around 30%",
        "D):   Over 50%"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Over 50% of the people displaced by dams, mines and projects are Adivasis.</div>"
    },
    {
      "id": "c8-civ-7-mcq-5",
      "question": "<div style='text-align: justify;'>Which Adivasi language has its own distinct script, the largest number of speakers, and a significant body of printed literature?</div>",
      "options": [
        "A):   Santhali",
        "B):   Gondi",
        "C):   Bhil",
        "D):   Munda"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Santhali has its own script and the largest number of Adivasi speakers.</div>"
    },
    {
      "id": "c8-civ-7-mcq-6",
      "question": "<div style='text-align: justify;'>What is 'ghettoisation', a social process described in the context of minority marginalisation?</div>",
      "options": [
        "A):   Living in luxury government quarters",
        "B):   Concentration of a minority community in a specific neighbourhood driven by social isolation and fear",
        "C):   Moving to modern villages for farming",
        "D):   Emigrating to foreign countries for higher education"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Ghettoisation is when a marginalised community is pushed to live in one area.</div>"
    },
    {
      "id": "c8-civ-7-mcq-7",
      "question": "<div style='text-align: justify;'>According to the national census data provided in the textbook, which religious community had a literacy rate of only 59%?</div>",
      "options": [
        "A):   Christians",
        "B):   Sikhs",
        "C):   Muslims",
        "D):   Jains"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Census data show Muslims had the lowest literacy rate, only 59%.</div>"
    },
    {
      "id": "c8-civ-7-mcq-8",
      "question": "<div style='text-align: justify;'>In mainstream television and media, how are Adivasi communities most commonly portrayed and stereotyped?</div>",
      "options": [
        "A):   As prominent corporate bankers",
        "B):   As leading supreme court lawyers",
        "C):   As advanced scientific inventors",
        "D):   As exotic, colourful people who are always dancing in traditional tribal headgear"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Adivasis are wrongly shown as exotic, colourful dancers, ignoring their real lives.</div>"
    },
    {
      "id": "c8-civ-7-mcq-9",
      "question": "<div style='text-align: justify;'>Which valuable mineral deposit in the sacred Niyamgiri hills of Odisha sparked a major resistance by the Dongria Kondh Adivasis?</div>",
      "options": [
        "A):   Bauxite (Aluminium ore)",
        "B):   Gold",
        "C):   Uranium",
        "D):   Diamond"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Dongria Kondhs fought bauxite mining in their sacred Niyamgiri hills.</div>"
    },
    {
      "id": "c8-civ-7-mcq-10",
      "question": "<div style='text-align: justify;'>The social term 'marginalisation' essentially refers to:</div>",
      "options": [
        "A):   Being placed at the centre of political decision-making",
        "B):   Being pushed to the fringes or edges of society with unequal access to power and resources",
        "C):   Receiving the highest share of government funding",
        "D):   Ruling over other social groups"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Marginalisation means being pushed to the edges of society, away from power.</div>"
    },
    {
      "id": "c8-civ-7-mcq-11",
      "question": "<div style='text-align: justify;'>Adivasis have traditionally lived in close association with:</div>",
      "options": [
        "A):   big cities",
        "B):   the sea",
        "C):   forests",
        "D):   deserts"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Adivasis lived, and often still live, in close association with forests.</div>"
    },
    {
      "id": "c8-civ-7-mcq-12",
      "question": "<div style='text-align: justify;'>Which community had the highest literacy rate (94%) in the census data of the chapter?</div>",
      "options": [
        "A):   Muslims",
        "B):   Hindus",
        "C):   Sikhs",
        "D):   Jains"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>The census data in the chapter show that Jains had the highest literacy rate, 94%.</div>"
    },
    {
      "id": "c8-civ-7-mcq-13",
      "question": "<div style='text-align: justify;'>What percentage of India’s population do Muslims form?</div>",
      "options": [
        "A):   14.2%",
        "B):   3%",
        "C):   59%",
        "D):   50%"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>Muslims form 14.2% of India’s population.</div>"
    },
    {
      "id": "c8-civ-7-mcq-14",
      "question": "<div style='text-align: justify;'>What is the share of Muslims in the Indian Administrative Service (IAS)?</div>",
      "options": [
        "A):   14%",
        "B):   3%",
        "C):   25%",
        "D):   50%"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Muslims form only 3% of the IAS, though they are 14.2% of the population.</div>"
    },
    {
      "id": "c8-civ-7-mcq-15",
      "question": "<div style='text-align: justify;'>What often happens to Adivasis after they lose their land?</div>",
      "options": [
        "A):   They become rich traders",
        "B):   They get jobs abroad",
        "C):   They work as poor labourers in cities",
        "D):   They become landlords"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Displaced Adivasis often move to cities and work as low-paid labourers.</div>"
    },
    {
      "id": "c8-civ-7-mcq-16",
      "question": "<div style='text-align: justify;'>A minority community is one that is:</div>",
      "options": [
        "A):   the largest in number",
        "B):   ruling the country",
        "C):   the richest of all",
        "D):   small in number compared to the rest of the population"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>A minority is a community that is small in number compared to the rest.</div>"
    },
    {
      "id": "c8-civ-7-mcq-17",
      "question": "<div style='text-align: justify;'>What protects religious and linguistic minorities in India from discrimination?</div>",
      "options": [
        "A):   Safeguards in the Constitution",
        "B):   Private companies",
        "C):   Foreign countries",
        "D):   Village landlords"
      ],
      "correctAnswer": "A",
      "explanation": "<div style='text-align: justify;'>The Constitution gives safeguards to protect minorities and cultural diversity.</div>"
    },
    {
      "id": "c8-civ-7-mcq-18",
      "question": "<div style='text-align: justify;'>Adivasi languages have influenced which Indian languages?</div>",
      "options": [
        "A):   English and French",
        "B):   Bengali and Oriya",
        "C):   Latin and Greek",
        "D):   Arabic and Persian"
      ],
      "correctAnswer": "B",
      "explanation": "<div style='text-align: justify;'>Adivasi languages have deeply influenced Bengali and Oriya.</div>"
    },
    {
      "id": "c8-civ-7-mcq-19",
      "question": "<div style='text-align: justify;'>Economic marginalisation and social marginalisation are:</div>",
      "options": [
        "A):   not connected",
        "B):   found only in cities",
        "C):   linked, each increasing the other",
        "D):   found only in villages"
      ],
      "correctAnswer": "C",
      "explanation": "<div style='text-align: justify;'>Social discrimination causes poverty, and poverty lowers social status further.</div>"
    },
    {
      "id": "c8-civ-7-mcq-20",
      "question": "<div style='text-align: justify;'>Why are Adivasis losing their forests and lands?</div>",
      "options": [
        "A):   They sell land to buy luxuries",
        "B):   Forests are growing too fast",
        "C):   They have moved abroad",
        "D):   Forests are cut for mining, timber and dams"
      ],
      "correctAnswer": "D",
      "explanation": "<div style='text-align: justify;'>Mining, timber and dams have taken away Adivasi forests and lands.</div>"
    }
  ],
  "summary": []
};
