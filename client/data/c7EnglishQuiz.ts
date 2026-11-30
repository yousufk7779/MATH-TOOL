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
