/**
 * Class 7 English quiz questions (JKBOSE), used only by the Quiz screen: Book -> chapter or poem.
 * Every question is made from the textbook lesson, its word meanings, exercises or grammar rules.
 *
 * Row: [question, correct option, wrong option, wrong option, wrong option, explanation].
 * The mixed quiz does not show the chapter name, so each question names its lesson where needed.
 * Options are shuffled by the quiz.
 */
type Row = [string, string, string, string, string, string];

// Book 1: Melody
const MELODY: Record<string, Row[]> = {
  // 1. Three Questions
  "c7-eng-m1": [
    ["In ‘Three Questions’, what was the king’s first question?", "What is the right time to begin something?", "Who is the richest man in the kingdom?", "How can a king win every battle?", "Where does the wise hermit live?", "The king wanted to know the right time to begin something."],
    ["In ‘Three Questions’, whom did the king send throughout his kingdom?", "Messengers", "Soldiers", "Magicians", "Doctors", "Messengers were sent to announce a reward for the answers."],
    ["Why was the king advised to have a council of wise men in ‘Three Questions’?", "To help him act at the proper time", "To help him fight his enemies", "To help him collect more money", "To help him choose a new king", "One man would find it impossible to decide the right time for every action."],
    ["Why were magicians thought to be useful in ‘Three Questions’?", "They could look into the future", "They could cure all diseases", "They could win wars easily", "They could give gold to the king", "To decide the right time one must look into the future, and only magicians could do that."],
    ["In ‘Three Questions’, which of these was an answer to the second question?", "Priests", "Science", "Fighting", "A timetable", "Councillors, priests, doctors and soldiers were the answers to the second question."],
    ["Why did the king not give any reward to the wise men in ‘Three Questions’?", "Their answers were too different", "They refused to answer him", "He had no money left to give", "They all gave the same answer", "Their answers were so different that the king was not satisfied."],
    ["In ‘Three Questions’, with whom did the king leave his horse?", "His bodyguard", "His brother", "The hermit", "A messenger", "The king left his horse with his bodyguard and went on alone."],
    ["What did the king do when he saw that the hermit was tired in ‘Three Questions’?", "He took the spade and dug for him", "He called his servants to help", "He gave him a bag of money", "He sent him to his palace", "The king took the spade and worked in the hermit’s place."],
    ["In ‘Three Questions’, what did the bearded man ask for when he felt better?", "Something to drink", "Some money", "A new coat", "His horse", "The man felt better and asked for something to drink, and the king gave him fresh water."],
    ["Where did the king spend the night in ‘Three Questions’?", "On the floor of the hermit’s hut", "In his own royal palace", "Under a tree in the wood", "In the house of the bearded man", "Tired by his walk and work, the king slept on the floor of the hut."],
    ["Why had the bearded man sworn revenge on the king in ‘Three Questions’?", "The king had put his brother to death", "The king had burnt down his house", "The king had sent him out of the army", "The king had refused to pay him", "The king had put his brother to death and seized his property."],
    ["In ‘Three Questions’, what was the hermit doing when the king asked him for the last time?", "Sowing seeds", "Cutting wood", "Drawing water", "Reading a book", "He was on his knees, sowing seeds in the beds dug the day before."],
    ["According to the hermit in ‘Three Questions’, what is the most important business?", "To do good to the person with us", "To prepare a strict timetable", "To learn the art of fighting", "To become the greatest king", "We were sent into this world to do good to the person we are with."],
    ["In ‘Three Questions’, the word ‘affairs’ means —", "matters", "answers", "rewards", "wounds", "‘Affairs’ means things, matters or business."],
    ["Fill in the blank: The committee has decided. The ______ will please everyone.", "decision", "decide", "decided", "deciding", "The noun form of ‘decide’ is ‘decision’."],
  ],
  // 1. The Squirrel (Poem)
  "c7-eng-m1p": [
    ["In ‘The Squirrel’, what did the squirrel wear for a tail?", "A question mark", "A long ribbon", "A round ring", "A brown leaf", "The poet says that it wore a question mark for tail."],
    ["Why is the squirrel’s tail called a question mark in ‘The Squirrel’?", "It is curved at the top", "It asks many questions", "It is short and straight", "It is always moving", "The curved tail has the shape of a question mark."],
    ["In ‘The Squirrel’, what was the squirrel eating?", "A nut", "A leaf", "A seed", "A berry", "It sat up straight to eat a nut."],
    ["What does ‘an overcoat of gray’ mean in ‘The Squirrel’?", "The gray fur on its body", "A gray coat made of wool", "The gray bark of the tree", "A gray cloud in the sky", "The gray fur covers the squirrel like an overcoat."],
    ["Who is teased in the poem ‘The Squirrel’?", "The children", "The birds", "The other squirrels", "The gardener", "The squirrel teases the children who run around its tree."],
    ["In ‘The Squirrel’, how does the squirrel tease the children?", "It goes the other way", "It throws nuts at them", "It hides all their toys", "It makes a loud noise", "When they run around its tree, it goes the other way."],
    ["Which group of words rhyme in ‘The Squirrel’?", "gray, play, way", "tail, nut, tree", "wore, sat, went", "coat, mark, tease", "The words gray, play and way end with the same sound."],
    ["Which sentence is correct about animals, as discussed in ‘The Squirrel’?", "A squirrel has a tail.", "A squirrel wears a tail.", "A squirrel puts on a tail.", "A squirrel dresses in a tail.", "We say that an animal ‘has’ a tail, not that it ‘wears’ one."],
    ["Which word rhymes with ‘mark’?", "park", "make", "mask", "milk", "‘Mark’ and ‘park’ end with the same sound."],
    ["Which quality of the squirrel is shown in ‘The Squirrel’?", "It is playful", "It is lazy", "It is cruel", "It is sad", "The squirrel likes to tease and play."],
  ],
  // 2. A Gift of Chappals
  "c7-eng-m2": [
    ["In ‘A Gift of Chappals’, where is Mridu growing up?", "Madras", "Mahabalipuram", "Delhi", "Mysore", "Mridu is a young girl growing up in Madras, now called Chennai."],
    ["Who is Rukku Manni in ‘A Gift of Chappals’?", "Mridu’s aunt", "Mridu’s mother", "Mridu’s sister", "Mridu’s teacher", "Rukku Manni is Mridu’s aunt, the mother of Lalli, Ravi and Meena."],
    ["In ‘A Gift of Chappals’, behind what was the kitten hidden?", "A bitter-berry bush", "A neem tree", "A bamboo tray", "A flower pot", "The kitten was in the backyard, behind a thick bitter-berry bush."],
    ["Why did the children keep the kitten a secret in ‘A Gift of Chappals’?", "Paati would leave the house", "The kitten was very dangerous", "The music-master wanted it", "It belonged to the beggar", "Paati would leave for Paddu Mama’s house if she knew about the cat."],
    ["What did Ravi tell Paati to get milk for the kitten in ‘A Gift of Chappals’?", "That he was very hungry", "That Lalli was ill", "That a beggar had come", "That the milk was spoiled", "He told her that he was very hungry and wanted to drink it."],
    ["In ‘A Gift of Chappals’, the emblem of the Pallava kings was the —", "lion", "cat", "elephant", "eagle", "Ravi says that the Pallava lion was the emblem of the dynasty."],
    ["What startled Mridu and frightened the kitten in ‘A Gift of Chappals’?", "The sound of Lalli’s violin", "The wail of the beggar", "The shout of Rukku Manni", "The barking of a dog", "Lalli was learning to play the violin and made a strange ‘Kreech’ sound."],
    ["In ‘A Gift of Chappals’, Ravi compares Lalli’s playing to a —", "train derailing", "lion roaring", "bird singing", "bell ringing", "He says that Lalli is all the time derailing and going off track."],
    ["What did the music-master wear around his neck in ‘A Gift of Chappals’?", "A gold chain", "A silk scarf", "A string of beads", "A towel", "A gold chain gleamed around his leathery neck."],
    ["Why had the beggar’s feet become blistered in ‘A Gift of Chappals’?", "He walked barefoot on the hot road", "He had stepped into a fire", "His shoes were too tight for him", "He had been bitten by insects", "His feet were bare, and the sun was so hot that the tar had melted on the road."],
    ["In ‘A Gift of Chappals’, who first noticed the odd-looking chappals in the verandah?", "Mridu", "Lalli", "Paati", "Meena", "Mridu’s eyes fell on the chappals which she had seen when she arrived."],
    ["What did Rukku Manni say about Karna in ‘A Gift of Chappals’?", "He gave away only his own things", "He gave away other people’s things", "He never gave away anything", "He gave away only old things", "She said that Karna did not give away other people’s things."],
    ["Why did the music-master’s eyes light up in the end in ‘A Gift of Chappals’?", "He got hardly worn, new chappals", "He found his own chappals again", "Lalli played the violin well", "Ravi said sorry to him", "He got Gopu Mama’s hardly worn, new chappals."],
    ["The word ‘snooze’ in ‘A Gift of Chappals’ means a —", "short sleep", "loud cry", "long walk", "small meal", "A snooze is a short sleep."],
    ["Choose the correct sentence.", "If you walk fast, you’ll catch the bus.", "If you will walk fast, you catch the bus.", "If you walked fast, you catch the bus.", "If you walking fast, you’ll catch the bus.", "The if-clause takes the present tense, and the other clause takes ‘will + verb’."],
  ],
  // 2. The Rebel (Poem)
  "c7-eng-m2p": [
    ["How many couplets are there in ‘The Rebel’?", "Fifteen", "Ten", "Twelve", "Twenty", "The poem has fifteen couplets of two lines each."],
    ["In ‘The Rebel’, what does the rebel do when everybody has long hair?", "He cuts his hair short", "He lets his hair grow long", "He colours his hair", "He wears a wig", "The rebel does the opposite and cuts his hair short."],
    ["In ‘The Rebel’, when does the rebel create a disturbance?", "When nobody talks during the lesson", "When everybody talks during the lesson", "When everybody goes to the meeting", "When everybody says ‘No thank you’", "When nobody talks during the lesson, the rebel creates a disturbance."],
    ["In ‘The Rebel’, the rebel dresses in fantastic clothes when everybody wears —", "a uniform", "sober clothes", "old clothes", "short clothes", "When everybody wears a uniform, the rebel dresses in fantastic clothes."],
    ["In the company of cat lovers, the rebel in ‘The Rebel’ puts in a good word for —", "dogs", "cats", "rabbits", "parrots", "He speaks in favour of dogs."],
    ["When everybody is greeting the rain in ‘The Rebel’, the rebel —", "regrets the absence of sun", "dances in the rain", "praises the rain", "asks for more rain", "The rebel is sorry that there is no sun."],
    ["What does the rebel do when everybody goes to the meeting in ‘The Rebel’?", "He stays at home and reads a book", "He goes to the meeting early", "He stops the others from going", "He goes out to play", "The rebel stays at home and reads a book."],
    ["What does the rebel in ‘The Rebel’ say when everybody says ‘Yes please’?", "No thank you", "Yes please", "Please wait", "Thank you very much", "The rebel always says the opposite."],
    ["What does the poet say in the last couplet of ‘The Rebel’?", "It is good to have rebels, but not easy to be one", "It is good for everyone to become a rebel", "It is right to punish all the rebels", "It is useless to have rebels among us", "It is very good that we have rebels, but you may not find it very good to be one."],
    ["The antonym of ‘lost’ in ‘The Rebel’ is —", "find", "grow", "cut", "regret", "‘Find’ is the opposite of ‘lost’."],
  ],
  // 3. Gopal and the Hilsa-fish
  "c7-eng-m3": [
    ["In ‘Gopal and the Hilsa-fish’, what did fishmongers sell in that season?", "Nothing but hilsa-fish", "Only small fish", "All kinds of fish", "Fish and vegetables", "It was the season for hilsa-fish, and fishmongers sold nothing else."],
    ["Why did the king shout at a courtier in ‘Gopal and the Hilsa-fish’?", "He was talking about a huge hilsa", "He came late to the court", "He had stolen a hilsa", "He was laughing at the king", "The king was tired of hearing about hilsa-fish."],
    ["How did the king feel after shouting at the courtier in ‘Gopal and the Hilsa-fish’?", "Guilty", "Proud", "Happy", "Frightened", "The courtier fell silent with downcast eyes, and the king felt guilty."],
    ["What did the king say about Gopal in ‘Gopal and the Hilsa-fish’?", "He could not stop the talk about hilsa for five minutes", "He could not catch a huge hilsa for the palace", "He could not cook a hilsa-fish for the courtiers", "He could not come to the palace in five minutes", "The king said that not even Gopal could stop such talk, not even for five minutes."],
    ["In ‘Gopal and the Hilsa-fish’, which of these did Gopal do before going to buy the fish?", "He half-shaved his face", "He put on new clothes", "He sang loudly in the street", "He sold his old rags", "He half-shaved his face, smeared himself with ash and wore rags."],
    ["What did Gopal’s wife ask him not to do in ‘Gopal and the Hilsa-fish’?", "Go out in disgraceful rags", "Buy a huge fish", "Speak to the king", "Shave his beard", "She told him that he could not go out in those disgraceful rags."],
    ["Why did people not talk about the fish in ‘Gopal and the Hilsa-fish’?", "They were busy looking at Gopal", "The fish was hidden in a bag", "They did not like hilsa-fish", "Gopal had paid them", "Gopal looked so strange that nobody noticed the fish."],
    ["Who said that Gopal was comical in ‘Gopal and the Hilsa-fish’?", "A child", "A guard", "The king", "A fisherman", "A child asked its mother to look at the comical man."],
    ["Why did Gopal dance and sing loudly at the palace in ‘Gopal and the Hilsa-fish’?", "To be called before the king", "To earn some money", "To sell his fish", "To make the guards happy", "The guards did not let him in, so he made a noise to be called in."],
    ["What had the king forgotten in ‘Gopal and the Hilsa-fish’?", "The challenge given to Gopal", "The name of the courtier", "The price of the hilsa-fish", "The time of the meeting", "Only at the end did the king remember the challenge."],
    ["Which quality helped Gopal to win in ‘Gopal and the Hilsa-fish’?", "His cleverness", "His strength", "His wealth", "His anger", "Gopal won the challenge by his clever plan."],
    ["In the picture story of the stag in Melody, what saved the stag?", "His legs", "His horns", "The hunters", "The bushes", "The stag was ashamed of his legs, but they saved him."],
    ["Choose the correct reported speech: “I accept the challenge,” said Gopal.", "Gopal said that he accepted the challenge.", "Gopal said that I accept the challenge.", "Gopal said that he accept the challenge.", "Gopal said to accept the challenge.", "‘I’ changes to ‘he’, and ‘accept’ changes to ‘accepted’."],
    ["Choose the correct reported speech: “Why is your face half-shaven?” she asked him.", "She asked him why his face was half-shaven.", "She asked him why was his face half-shaven.", "She asked him why your face is half-shaven.", "She asked him that his face was half-shaven.", "In reported speech the question takes the word order of a statement."],
    ["The word ‘smearing’ in ‘Gopal and the Hilsa-fish’ means —", "rubbing over", "washing off", "cutting down", "looking at", "Smearing means rubbing or spreading over."],
  ],
  // 3. The Shed (Poem)
  "c7-eng-m3p": [
    ["What is a shed, according to the introduction to ‘The Shed’?", "A small room away from the main house", "A large room inside the main house", "A tall tower in the middle of a garden", "A small shop in the market", "A shed is a small room, away from the main house, for storing or keeping things."],
    ["In ‘The Shed’, when does the child listen to the creaking hinges?", "While lying in bed", "While playing in the garden", "While eating dinner", "While going to school", "The child lies in bed and listens to the hinges."],
    ["What is there around at the side of the shed in ‘The Shed’?", "A dusty old window", "A new wooden gate", "A broken chimney", "A pile of tools", "There is a dusty old window around at the side."],
    ["What does the child feel each time while passing the window in ‘The Shed’?", "That someone is staring", "That someone is singing", "That the window will fall", "That the spider is hungry", "The child often thinks that someone is staring."],
    ["According to the brother in ‘The Shed’, what will the ghost do?", "Chop off the child’s head", "Lock the child inside", "Break all the windows", "Follow the child to bed", "The brother says that the ghost will jump out and chop off the child’s head."],
    ["What does the child know about the ghost at the end of ‘The Shed’?", "It is not real", "It is friendly", "It sleeps all day", "It has gone away", "The child knows that there isn’t really a ghost."],
    ["In ‘The Shed’, why did the brother make up the story of the ghost?", "He wanted the shed for his den", "He was afraid of the shed", "He wanted to please the child", "He had seen a real ghost", "The brother tells lies to keep the shed for his den."],
    ["What does the child decide to do with the door in ‘The Shed’?", "Open it one day", "Paint it one day", "Lock it for ever", "Break it at night", "The child says that he or she will open that door one day."],
    ["The word ‘peek’ in ‘The Shed’ means a —", "quick look", "loud noise", "deep sleep", "long walk", "A peek is a quick look."],
    ["Which phrase shows that the shed is neglected in ‘The Shed’?", "rotten floorboards", "our garden", "one day soon", "his den", "‘Rotten floorboards’ shows that nobody takes care of the shed."],
  ],
  // 4. The Ashes That Made Trees Bloom
  "c7-eng-m4": [
    ["Who is the author of ‘The Ashes That Made Trees Bloom’?", "William Elliot Griffis", "Vasantha Surya", "Sharada Dwivedi", "John Galsworthy", "The Japanese tale is by William Elliot Griffis."],
    ["In ‘The Ashes That Made Trees Bloom’, how did the old couple love their dog?", "As though it were a baby", "As though it were a guard", "As though it were a stranger", "As though it were a toy", "Having no children, they loved the dog as though it were a baby."],
    ["Why did the old man turn up a sod on purpose in ‘The Ashes That Made Trees Bloom’?", "To give food to the birds", "To search for gold", "To bury his dog", "To plant a cherry tree", "He was kind to everything that had life, so he did this to feed the birds."],
    ["How did Muko call the farmer to the gold in ‘The Ashes That Made Trees Bloom’?", "By whining and running to and fro", "By barking at the neighbours", "By bringing a coin in his mouth", "By climbing a tall tree", "Muko kept on whining and running to and fro till the farmer followed him."],
    ["Why would Muko neither eat nor move at the neighbours’ house in ‘The Ashes That Made Trees Bloom’?", "He was afraid of the cruel pair", "He was not at all hungry", "He was tired after a long walk", "He did not like fish", "The dog was afraid of the cruel pair."],
    ["In ‘The Ashes That Made Trees Bloom’, from which tree were the mortar and the mill made?", "The pine tree", "The cherry tree", "The bamboo", "The fig tree", "The farmer cut down the pine tree over the dog’s grave."],
    ["What happened when the old woman ground beans in the mill in ‘The Ashes That Made Trees Bloom’?", "Gold dropped like rain", "Worms came out", "The mill broke into pieces", "The tree began to bloom", "When she began to grind, the gold dropped like rain."],
    ["Why did the wicked neighbours chop the mill in ‘The Ashes That Made Trees Bloom’?", "To use it as firewood", "To make a boat", "To hide it in the garden", "To give it back in parts", "Angry at getting only worms, they chopped the mill into pieces, to use as firewood."],
    ["In ‘The Ashes That Made Trees Bloom’, in which season did the bare cherry tree bloom?", "Winter", "Summer", "Autumn", "Spring", "It was winter, and the favourite cherry tree was bare."],
    ["Why did people shut their high windows when a daimio passed in ‘The Ashes That Made Trees Bloom’?", "So as not to look down on him", "To keep out the cold wind", "To be safe from thieves", "To stop the ashes from coming in", "Looking down on his lordship was thought to be an impertinence."],
    ["What did the greedy neighbour’s ashes do in ‘The Ashes That Made Trees Bloom’?", "They blew into the daimio’s eyes", "They turned into gold coins", "They made the tree bloom", "They put out the fire", "The wind blew the fine dust in the noses and eyes of the daimio and his wife."],
    ["The word ‘stingy’ in ‘The Ashes That Made Trees Bloom’ means —", "miserly", "generous", "honest", "clever", "‘Stingy’ means miserly."],
    ["Which question word asks about reason or purpose?", "Why", "Where", "Who", "When", "‘Why’ asks about reason or purpose."],
    ["The opposite of ‘competent’ is —", "incompetent", "imcompetent", "discompetent", "uncompetent", "‘In-’ is added to ‘competent’ to make its opposite."],
    ["Fill in the blank: He got ______ hour to finish his work.", "an", "a", "the", "no article", "‘Hour’ begins with a vowel sound, so it takes ‘an’."],
  ],
  // 4. Chivvy (Poem)
  "c7-eng-m4p": [
    ["According to the note on ‘Chivvy’, to chivvy means to urge someone in a way that is often —", "annoying", "loving", "silent", "funny", "To chivvy is to urge someone to do something, often in an annoying way."],
    ["In the introduction to ‘Chivvy’, how old was Michael?", "Five years", "Seven years", "Ten years", "Three years", "Michael was five years old when he was taken to school."],
    ["Why did the boy call himself ‘Michael Don’t’ in the introduction to ‘Chivvy’?", "His mother kept saying ‘Don’t’ to him", "It was the name of his family", "He did not like his own name", "The teacher gave him that name", "At home he always heard ‘Michael, don’t’, so he thought it was his name."],
    ["Which instruction in ‘Chivvy’ is about cleanliness?", "Don’t pick your nose", "Speak up", "Say please", "Don’t interrupt", "Not picking the nose is a clean habit."],
    ["In ‘Chivvy’, what should be shut behind you?", "The door", "The window", "The book", "The box", "Grown-ups say, ‘Shut the door behind you’."],
    ["According to ‘Chivvy’, from where should the hands be taken out?", "The pockets", "The bag", "The water", "The gloves", "Grown-ups say, ‘Take your hands out of your pockets’."],
    ["In ‘Chivvy’, what should be pulled up?", "The socks", "The sleeves", "The chair", "The curtain", "Grown-ups say, ‘Pull your socks up’."],
    ["Which lines of ‘Chivvy’ are not instructions?", "The last two lines", "The lines with ‘Don’t’", "The lines with ‘Say’", "The lines about the table", "In the last two lines the adult asks the child to make up his or her own mind."],
    ["Why is the ending of ‘Chivvy’ unreasonable?", "The child was never allowed to decide", "The child never listens to anyone", "The grown-ups stop speaking", "The child leaves the house", "Grown-ups decide everything and then ask the child to decide."],
    ["Which word is repeated most often in ‘Chivvy’?", "Don’t", "Please", "Table", "Funny", "‘Don’t’ comes again and again in the poem."],
  ],
  // 5. Quality
  "c7-eng-m5": [
    ["In ‘Quality’, Mr Gessler was a shoemaker who had come from —", "Germany", "Russia", "France", "Italy", "Mr Gessler was a German shoemaker settled in London."],
    ["In ‘Quality’, what was the only sign on the shop?", "The name of Gessler Brothers", "A picture of a boot", "A list of prices", "The word ‘Quality’", "There was no sign upon it other than the name of Gessler Brothers."],
    ["What does “Id is an ardt!” mean in ‘Quality’?", "It is an art.", "It is a cart.", "It is hard.", "It is an idea.", "Mr Gessler said ‘It is an art’ with a German accent."],
    ["Why could the author not go to Mr Gessler very often in ‘Quality’?", "The boots lasted very long", "The shop was always closed", "The boots did not fit him", "The author lived abroad", "His boots lasted so long that the author did not need new ones."],
    ["In ‘Quality’, entering the shop is compared to entering a —", "church", "school", "palace", "garden", "One went in restfully, as one enters a church."],
    ["What did Mr Gessler promise about the boots that creaked in ‘Quality’?", "To take them off the bill if he could do nothing", "To make two new pairs for the author at once", "To sell them to another customer in the shop", "To keep them in his shop window", "He said that if he could do nothing with them, he would take them off the bill."],
    ["According to Mr Gessler in ‘Quality’, big firms have no —", "self-respect", "customers", "leather", "shops", "He said that those big firms have no self-respect."],
    ["Where did Mr Gessler press his finger on the author’s boot in ‘Quality’?", "Where it was not comfortable", "Where it was most beautiful", "Where it was torn", "Where the name was written", "He pressed the place where the left boot was not quite comfortable."],
    ["What made the author order many pairs in ‘Quality’?", "Mr Gessler’s face and voice", "The low price of the boots", "An advertisement in a paper", "His father’s advice", "Mr Gessler’s face and voice made a deep impression on him."],
    ["In ‘Quality’, whom did the author at first take Mr Gessler for after two years?", "His elder brother", "His father", "A new customer", "A doctor", "Mr Gessler looked so aged that he appeared to be his elder brother."],
    ["When the author returned from abroad in ‘Quality’, Mr Gessler looked like a man of —", "seventy-five", "sixty", "fifty", "ninety", "The author had left a man of sixty and came back to one of seventy-five."],
    ["What did the author do at once when the last boots came in ‘Quality’?", "He wrote a cheque and posted it", "He sent them back to the shop", "He wrote a letter to the firm", "He ordered many more pairs", "He flew downstairs, wrote a cheque and posted it with his own hand."],
    ["On what did Mr Gessler spend all his money in ‘Quality’?", "Rent and leather", "Food and clothes", "Advertisements", "Medicines", "All his money went in rent and leather."],
    ["Fill in the blank: We have no right to ______ people who do small jobs.", "look down on", "look after", "look up to", "look into", "‘Look down on’ means to regard as inferior."],
    ["Fill in the blank: ______ when you are crossing the main road.", "Look out", "Look up", "Look in", "Look after", "‘Look out’ means be careful."],
  ],
  // 5. Trees (Poem)
  "c7-eng-m5p": [
    ["In ‘Trees’, what are trees to swing on?", "Swings", "Ladders", "Kites", "Nets", "The poet says that trees are to swing swings on."],
    ["According to ‘Trees’, what blows through the trees?", "The wind", "The rain", "The smoke", "The dust", "Trees are for the wind to blow through."],
    ["What can people have under trees, according to ‘Trees’?", "Tea parties", "Races", "Schools", "Markets", "Trees are to have tea parties under."],
    ["What is the use of trees in summer, according to ‘Trees’?", "To make cool shade", "To make no shade", "To shed their leaves", "To catch fire", "Trees are to make cool shade in summer."],
    ["Why do trees make no shade in winter in ‘Trees’?", "They have shed their leaves", "They are all cut down", "They are covered by kites", "They grow very small", "Trees shed their leaves, so they make no shade in winter."],
    ["What do people call out when they chop down trees in ‘Trees’?", "Timber", "Kites", "Apples", "Leaves", "Trees are to chop down and call, ‘TIMBER-R-R!’"],
    ["Who says “What a lovely picture to paint!” in ‘Trees’?", "Mothers", "Fathers", "Children", "Birds", "Trees make mothers say so."],
    ["Who thinks of the leaves to rake in ‘Trees’?", "Fathers", "Mothers", "Teachers", "Children", "Trees make fathers think of the many leaves to rake in the fall."],
    ["The word ‘rake’ in ‘Trees’ means to —", "sweep or put away", "climb up", "paint well", "cut down", "To rake is to sweep or put away."],
    ["According to the box on mangroves in Melody, mangrove timber is not harmed by —", "marine worms", "forest fires", "strong axes", "wild animals", "Mangrove timber is resistant to marine worms."],
  ],
  // 6. Expert Detectives
  "c7-eng-m6": [
    ["Who is the older of the two children in ‘Expert Detectives’?", "Maya", "Nishad", "Ramesh", "Mr Nath", "Maya is ten years old, and Nishad is seven."],
    ["Why is Nishad called Seven in ‘Expert Detectives’?", "His name means the seventh note on the musical scale", "He lives in the seventh room of Shankar House", "He is the seventh child of the whole family", "He has seven friends in his class", "His name means the seventh note on the musical scale."],
    ["What is the work of Nishad’s mother in ‘Expert Detectives’?", "She is a doctor", "She is a teacher", "She is a detective", "She is a singer", "Nishad’s mother is a doctor, and Mr Nath is her patient."],
    ["What had rolled into Mr Nath’s room in ‘Expert Detectives’?", "A marble", "A ball", "A coin", "A ring", "The children’s marble rolled into Mr Nath’s room."],
    ["According to Mummy in ‘Expert Detectives’, Mr Nath’s scars were —", "burn scars", "knife scars", "bullet scars", "animal bites", "Mummy had told the children clearly that they were burn scars."],
    ["What did Nishad thrust into Mr Nath’s hand in ‘Expert Detectives’?", "A bar of chocolate", "A cup of tea", "Some marbles", "Some money", "Nishad was sure that Mr Nath was starving, so he gave him chocolate."],
    ["What food does Mr Nath always eat in ‘Expert Detectives’?", "Chapattis, dal and a vegetable", "Rice, fish and curd", "Bread, butter and eggs", "Puri, sweets and fruit", "It is always two chapattis, some dal and a vegetable."],
    ["How many lunches does Ramesh carry to Mr Nath’s room on most Sundays in ‘Expert Detectives’?", "Two", "One", "Three", "Four", "A visitor eats with Mr Nath, so Ramesh carries two lunches."],
    ["Which sentence describes the Sunday visitor in ‘Expert Detectives’?", "He is tall, fair and stout", "He is short, dark and thin", "He is old and bald", "He is young and lame", "He is tall, fair, stout and wears spectacles."],
    ["Why was there an unexpected holiday in ‘Expert Detectives’?", "The roads were flooded", "It was Mamma’s birthday", "A thief had been caught", "The teacher was ill", "No traffic could move through the flooded roads."],
    ["How many facts did Maya list about Mr Nath in ‘Expert Detectives’?", "Nine", "Seven", "Ten", "Five", "Her list ended with fact number nine."],
    ["What did Nishad decide to do in the end in ‘Expert Detectives’?", "Be Mr Nath’s friend", "Call the police", "Catch the visitor", "Help Maya trap Mr Nath", "Nishad liked Mr Nath and wanted to be his friend."],
    ["The word ‘alias’ in ‘Expert Detectives’ means —", "an alternate name", "a secret room", "a helper in crime", "a false beard", "An alias is an alternate name."],
    ["Fill in the blank: a faithful ______ such as a dog.", "companion", "accomplice", "customer", "tenant", "A dog is a faithful companion."],
    ["‘Her voice broke and she cried’ means that she —", "was too sad to speak", "was growing up", "shouted very loudly", "told bad news gently", "It means that she could not speak; she was too sad to speak."],
  ],
  // 6. Mystery of the Talking Fan (Poem)
  "c7-eng-m6p": [
    ["In ‘Mystery of the Talking Fan’, the fan’s chatter is called —", "electrical", "musical", "sorrowful", "thunderous", "The poet calls the chatter electrical."],
    ["What could the poet not do in ‘Mystery of the Talking Fan’?", "Quite hear what the fan said", "Switch the fan on", "Buy a new fan", "Find the fan’s motor", "The poet could not quite hear what he said."],
    ["What is the motor of the fan called in ‘Mystery of the Talking Fan’?", "Little and whirling", "Huge and heavy", "New and shining", "Old and broken", "The poet speaks of his little whirling motor."],
    ["Why did the fan stop talking in ‘Mystery of the Talking Fan’?", "Its motor was oiled", "It was switched off", "It fell from the ceiling", "Its blades were broken", "One day somebody oiled the motor, and the noise stopped."],
    ["In ‘Mystery of the Talking Fan’, the fan is called ‘he’. This is an example of —", "personification", "simile", "repetition", "rhyme", "A thing is treated like a person, so it is personification."],
    ["How did the fan run in the end in ‘Mystery of the Talking Fan’?", "As still as water", "As fast as wind", "As loud as thunder", "As slow as a snail", "He ran as still as water."],
    ["Which two words rhyme in ‘Mystery of the Talking Fan’?", "oiled and spoiled", "fan and said", "motor and day", "once and water", "‘Oiled’ and ‘spoiled’ end with the same sound."],
    ["Why is the fan’s chatter mysterious in ‘Mystery of the Talking Fan’?", "Nobody can understand it", "It comes only at night", "It is heard in every room", "The fan has no motor", "Nobody can understand what the fan is saying."],
    ["What is a spoonerism, according to the box in Melody?", "Changing round the first sounds of words", "Speaking very fast without stopping", "Writing a poem about a machine", "Eating with a spoon while talking", "A spoonerism is changing round, accidentally, the initial sounds of words."],
    ["What did Rahul’s teacher want to say by “You have tasted two worms already”?", "You have wasted two terms already", "You have tasted two warm meals", "You have tested two worms", "You have wanted two terms", "The first sounds of ‘wasted’ and ‘terms’ were changed round."],
  ],
  // 7. The Invention of Vita-Wonk
  "c7-eng-m7": [
    ["From which book is ‘The Invention of Vita-Wonk’ taken?", "Charlie and the Great Glass Elevator", "The Broken Flute", "Mridu in Madras", "Three Men in a Boat", "It is taken from Charlie and the Great Glass Elevator."],
    ["What was the trouble with Wonka-Vite in ‘The Invention of Vita-Wonk’?", "It was too strong", "It was too costly", "It tasted very bad", "It did not work", "Wonka-Vite was too strong, so some people disappeared."],
    ["In ‘The Invention of Vita-Wonk’, a person who becomes minus eighty-seven has to —", "wait eighty-seven years to come back", "live in a glass elevator for ever", "drink eighty-seven drops of liquid", "pay a large fine to Mr Wonka", "Minus eighty-seven means that the person must wait eighty-seven years."],
    ["Who answered “A tree” to Mr Wonka in ‘The Invention of Vita-Wonk’?", "Charlie", "An Oompa-Loompa", "The King of Tonga", "A Russian farmer", "Charlie said that a tree is the oldest living thing."],
    ["In ‘The Invention of Vita-Wonk’, which trees does Mr Wonka name besides the Bristlecone pine?", "Douglas fir, oak and cedar", "Mango, neem and banyan", "Apple, pear and cherry", "Walnut, willow and poplar", "Mr Wonka says that the oldest tree is not the Douglas fir, the oak or the cedar."],
    ["What did Mr Wonka take from the Bristlecone pine in ‘The Invention of Vita-Wonk’?", "A pint of sap", "A bag of cones", "A piece of bark", "A handful of leaves", "He took a pint of sap from a 4000-year-old Bristlecone pine."],
    ["What did Mr Wonka take from the 51-year-old horse in ‘The Invention of Vita-Wonk’?", "Its tail", "Its teeth", "Its whiskers", "Its hoof", "He took the tail of a 51-year-old horse in Arabia."],
    ["Who was Crumpets in ‘The Invention of Vita-Wonk’?", "A cat", "A rat", "A tortoise", "A horse", "Crumpets was a 36-year-old cat."],
    ["In ‘The Invention of Vita-Wonk’, which creature can spit poison into your eye?", "The venomous Squerkle", "The stinging slug", "The giant curlicue", "The whistle-pig", "The venomous Squerkle can spit poison from fifty yards away."],
    ["To whom were four drops of the liquid given in ‘The Invention of Vita-Wonk’?", "A brave Oompa-Loompa", "A Russian farmer", "Charlie", "The King of Tonga", "They were given to a brave twenty-year-old Oompa-Loompa volunteer."],
    ["What happened to the volunteer in ‘The Invention of Vita-Wonk’?", "He became seventy-five years old", "He became a little child", "He disappeared at once", "He grew very tall", "He suddenly became an old fellow of seventy-five."],
    ["What does Vita-Wonk do in ‘The Invention of Vita-Wonk’?", "It makes people older", "It makes people younger", "It makes people invisible", "It makes people stronger", "Wonka-Vite makes people younger, but Vita-Wonk makes them older."],
    ["The expression ‘tracked down’ in ‘The Invention of Vita-Wonk’ means —", "found by searching", "pulled down", "ran away from", "written about", "‘Tracked down’ means found by searching for it."],
    ["Which sentence shows emphasis?", "He does read his books.", "He reads his books.", "He is reading his books.", "Does he read his books?", "‘Does’ before the verb gives emphasis."],
    ["Change into a sentence without emphasis: I did go there.", "I went there.", "I go there.", "I had go there.", "Did I go there?", "‘Did go’ without emphasis becomes ‘went’."],
  ],
  // 7. Dad and the Cat and the Tree (Poem)
  "c7-eng-m7p": [
    ["In ‘Dad and the Cat and the Tree’, when did the cat get stuck?", "In the morning", "At noon", "In the evening", "At night", "The poem says that a cat got stuck this morning."],
    ["How was the tree in ‘Dad and the Cat and the Tree’?", "Wobbly and tall", "Short and strong", "Dry and thin", "Round and bushy", "The tree was wobbly, and it was tall."],
    ["What did Mum tell Dad in ‘Dad and the Cat and the Tree’?", "Not to fall", "To bring a rope", "To call the neighbours", "To leave the cat", "Mum asked him, for goodness’ sake, not to fall."],
    ["Where did Dad get the ladder from in ‘Dad and the Cat and the Tree’?", "The garden shed", "The neighbour’s house", "The roof", "The market", "He got out the ladder from the garden shed."],
    ["What was Plan B in ‘Dad and the Cat and the Tree’?", "Swinging up on a branch", "Using a ladder", "Jumping from the wall", "Shaking the tree", "In Plan B he swung himself up on a branch, and it broke."],
    ["What did Dad call Plan C in ‘Dad and the Cat and the Tree’?", "Easy as winking", "Hard as stone", "Safe and sound", "Pleased as Punch", "He said that it was easy as winking to a climber like him."],
    ["In ‘Dad and the Cat and the Tree’, where did Dad land after his leap?", "In the crook of the tree-trunk", "In the flower bed", "On the garden wall", "On the roof of the shed", "He landed in the crook of the tree-trunk, right on the cat."],
    ["Which words describe the cat at the end of ‘Dad and the Cat and the Tree’?", "smiling, smirking and smug", "sad, sorry and silent", "tired, hungry and weak", "angry, proud and wild", "The cat is smiling and smirking, smug as can be."],
    ["The expression ‘child’s play’ in ‘Dad and the Cat and the Tree’ means —", "very easy to do", "a game for children", "full of danger", "a funny joke", "‘Child’s play’ means very easy to do."],
    ["The word ‘scoffed’ in ‘Dad and the Cat and the Tree’ means —", "laughed mockingly", "cried loudly", "fell heavily", "climbed quickly", "‘Scoffed’ means laughed mockingly."],
  ],
  // 8. Meadow Surprises (Poem)
  "c7-eng-m8a": [
    ["In ‘Meadow Surprises’, through what should we walk softly?", "Velvet grass", "Golden leaves", "Deep water", "Soft sand", "The poet asks us to walk softly through the velvet grass."],
    ["By what should we listen in ‘Meadow Surprises’?", "The brook", "The tree", "The nest", "The road", "The poet asks us to listen by the brook."],
    ["What does the butterfly unfold in ‘Meadow Surprises’?", "Its drinking straws", "Its golden wings", "Its little nest", "Its velvet coat", "It unfolds its drinking straws to sip the nectar up."],
    ["When can the rabbit be seen in ‘Meadow Surprises’?", "When he hops", "When he sleeps", "When he eats", "When he hides", "At first you may not see him, but when he hops you will."],
    ["In ‘Meadow Surprises’, what colour was the dandelion’s head days ago?", "Golden", "White", "Red", "Purple", "The dandelion’s fuzzy head was golden days ago."],
    ["What has the dandelion turned to in ‘Meadow Surprises’?", "Airy parachutes", "Drinking straws", "Meadow houses", "Velvet grass", "It has turned to airy parachutes that flutter when you blow."],
    ["Which of these is a meadow house in ‘Meadow Surprises’?", "A burrow in the ground", "A hut near the brook", "A shed in the garden", "A cage in the park", "Burrows, a nest and the ant’s mound are the meadow houses."],
    ["What do we need to discover the surprises in ‘Meadow Surprises’?", "A keen eye and a sharp ear", "A long rope and a net", "A fast horse and a guide", "A warm coat and a hat", "We can discover them if we look and listen well."],
    ["Which word rhymes with ‘ground’ in ‘Meadow Surprises’?", "mound", "grass", "houses", "tall", "‘Ground’ and ‘mound’ end with the same sound."],
    ["In the poem ‘Busy World’, which season is very busy?", "Summer", "Winter", "Autumn", "Spring", "The poem says that summertime is very busy."],
  ],
  // 8. Garden Snake (Poem)
  "c7-eng-m8b": [
    ["What did the child see in ‘Garden Snake’?", "A snake", "A mongoose", "A frog", "A rabbit", "The child saw a snake and ran away."],
    ["How did the child feel at first in ‘Garden Snake’?", "Afraid", "Proud", "Happy", "Bored", "The child ran away because of fear."],
    ["Who tells the child that the garden snake is good in ‘Garden Snake’?", "Mother", "Father", "Teacher", "Brother", "Mother says that this kind is good."],
    ["What does the snake do in the grass in ‘Garden Snake’?", "He wiggles", "He sleeps", "He jumps", "He sings", "The word ‘wiggles’ shows his movements in the grass."],
    ["What will the child do when the snake passes in ‘Garden Snake’?", "Stand aside and watch him", "Run away from him", "Throw a stone at him", "Call the neighbours", "The child will stand aside and watch him pass."],
    ["Which line shows that the child is afraid in ‘Garden Snake’?", "I saw a snake and ran away...", "I’ll stand aside and watch him pass,", "And eats up insects for his food.", "It’s just a harmless garden snake!", "Running away shows that the child is afraid of snakes."],
    ["Which pair of words rhymes in ‘Garden Snake’?", "grass and pass", "snake and food", "good and say", "away and mistake", "‘Grass’ and ‘pass’ end with the same sound."],
    ["The word ‘harmless’ in ‘Garden Snake’ means —", "not able to cause harm", "full of poison", "moving very fast", "easily seen", "A harmless snake cannot cause harm."],
    ["How many lines are there in ‘Garden Snake’?", "Eight", "Six", "Ten", "Twelve", "‘Garden Snake’ is a poem of eight lines."],
    ["The idiom ‘a snake in the grass’ means a —", "person who pretends to be a friend", "person who is afraid of snakes", "person who loves gardens", "person who moves slowly", "It is a treacherous person who pretends to be a friend."],
  ],
  // 8. The Pandemic (Poem)
  "c7-eng-m8c": [
    ["For what is the poet longing in ‘The Pandemic’?", "A knock at the door", "A letter from home", "A walk in the garden", "A song on the radio", "The poem begins with the longing for a knock at the door."],
    ["How did Eid pass in ‘The Pandemic’?", "Under siege", "With great joy", "With many guests", "In the open fields", "The poem says that this Eid too passed under siege."],
    ["What did the City of Paradise witness in ‘The Pandemic’?", "The withering of blossoming flowers", "The rising of the sun of life", "The return of the spring", "The building of temples", "The City of Paradise quietly witnessed the withering of blossoming flowers."],
    ["Which city alone mourned the death of sparkling faces in ‘The Pandemic’?", "The City of Temples", "The City of Paradise", "The City of Rivers", "The City of Gardens", "The City of Temples, which is Jammu, mourned alone."],
    ["In ‘The Pandemic’, the mesh is made of —", "fear", "smoke", "wire", "hope", "The poet speaks of being ambushed in the mesh of fear."],
    ["What was not held for the dead in ‘The Pandemic’?", "A requiem", "A feast", "A meeting", "A fair", "No requiem was held for the dead."],
    ["What were people gasping for in ‘The Pandemic’?", "Breath", "Water", "Food", "Help", "People were gasping for breath."],
    ["Who asks the questions at the end of ‘The Pandemic’?", "The poet’s devastated soul", "The people on the river bank", "The bird of love", "The doctors", "The poet’s soul, devastated, asks the questions."],
    ["In ‘The Pandemic’, the poet asks if this will sing again:", "The bird of love", "The sun of life", "The breeze of hope", "The night of sorrows", "The poet asks if the bird of love will sing again."],
    ["The word ‘pyre’ in ‘The Pandemic’ means woods used for —", "burning a corpse", "building a house", "making a boat", "cooking food", "A pyre is woods used for burning a corpse as a part of a funeral."],
  ],
};

// Book 2: Let's Read
const LETS_READ: Record<string, Row[]> = {};

export interface C7EnglishMcq {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

/** Quiz MCQs of one Class 7 English chapter or poem */
export const c7EnglishQuizMcqs = (chapterId: string): C7EnglishMcq[] =>
  (MELODY[chapterId] || LETS_READ[chapterId] || []).map(([question, a, b, c, d, explanation], i) => ({
    id: `${chapterId}-quiz-${i + 1}`,
    question,
    options: [a, b, c, d],
    correctAnswer: "A",
    explanation,
  }));
