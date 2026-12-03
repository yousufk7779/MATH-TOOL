import { JiguuColors } from "@/constants/theme";
import { CHAPTER_COLOURS } from "./chapterColours";
import { c10EnglishTopics, C10_ENGLISH_GRADIENTS } from "./c10English";
import { c9EnglishTopics, C9_ENGLISH_GRADIENTS } from "./c9English";
import { c8EnglishTopics, C8_ENGLISH_GRADIENTS } from "./c8English";
import { c7EnglishTopics, C7_ENGLISH_GRADIENTS } from "./c7English";
import { c7UrduTopics, C7_URDU_GRADIENTS } from "./c7Urdu";
import { c8UrduTopics, C8_URDU_GRADIENTS } from "./c8Urdu";
import { c9UrduTopics, C9_URDU_GRADIENTS } from "./c9Urdu";
import { c10UrduTopics, C10_URDU_GRADIENTS } from "./c10Urdu";

export interface Chapter {
  id: string;
  number: number;
  name: string;
  color: string;
  locked?: boolean;
  marks?: string;
  section?: string;
}

export const class10Chapters: Chapter[] = [
  { id: "ch1", number: 1, name: "Real Numbers", color: "#E91E63" }, // Pink
  { id: "ch2", number: 2, name: "Polynomials", color: "#00C853" }, // Green
  { id: "ch3", number: 3, name: "Pair of Linear Equations", color: "#FFAB00" }, // Amber
  { id: "ch4", number: 4, name: "Quadratic Equations", color: "#FF6D00" }, // Vibrant Orange
  { id: "ch5", number: 5, name: "Arithmetic Progressions", color: "#7C4DFF" }, // Deep Purple
  { id: "ch6", number: 6, name: "Triangles", color: "#00B0FF" }, // Bright Sky Blue
  { id: "ch7", number: 7, name: "Coordinate Geometry", color: "#FF4081" }, // Rose Pink
  {
    id: "ch8",
    number: 8,
    name: "Introduction to Trigonometry",
    color: "#E040FB",
  }, // Orange
  {
    id: "ch9",
    number: 9,
    name: "Some Applications of Trigonometry",
    color: "#1DE9B6",
  }, // Teal / Turquoise
  { id: "ch10", number: 10, name: "Circles", color: "#FFD600" }, // Yellow
  {
    id: "ch11",
    number: 11,
    name: "Areas Related to Circles",
    color: "#64DD17",
  },
  {
    id: "ch12",
    number: 12,
    name: "Surface Areas and Volumes",
    color: "#FF3D00",
  },
  { id: "ch13", number: 13, name: "Statistics", color: "#00E676" },
  { id: "ch14", number: 14, name: "Probability", color: "#2979FF" },
];

export const otherSubjectsData: Record<string, Record<string, Chapter[]>> = {
  "Class 12 Science": {
    Physics: [
      { id: "c12-phy-1", number: 1, name: "Electrostatics", color: "#FF6E54" },
      { id: "c12-phy-2", number: 2, name: "Current Electricity", color: "#FF9100" },
      { id: "c12-phy-3", number: 3, name: "Magnetic Effects of Current & Magnetism", color: "#26D0B0" },
      { id: "c12-phy-4", number: 4, name: "Electromagnetic Induction & Alternating Currents", color: "#00C6FF" },
      { id: "c12-phy-5", number: 5, name: "Electromagnetic Waves", color: "#00E5FF" },
      { id: "c12-phy-6", number: 6, name: "Optics", color: "#FF5252" },
      { id: "c12-phy-7", number: 7, name: "Dual Nature of Matter & Radiation", color: "#E040FB" },
      { id: "c12-phy-8", number: 8, name: "Atoms & Nuclei", color: "#FDC830" },
      { id: "c12-phy-9", number: 9, name: "Electronic Devices", color: "#FF4FA3" },
    ],
    Chemistry: [
      { id: "c12-chem-1", number: 1, name: "Solutions", color: "#FF4081" },
      { id: "c12-chem-2", number: 2, name: "Electrochemistry", color: "#00E5FF" },
      { id: "c12-chem-3", number: 3, name: "Chemical Kinetics", color: "#FF5252" },
      { id: "c12-chem-4", number: 4, name: "d and f-Block Elements", color: "#00E676" },
      { id: "c12-chem-5", number: 5, name: "Coordination Compounds", color: "#FF9100" },
      { id: "c12-chem-6", number: 6, name: "Haloalkanes and Haloarenes", color: "#5C9DFF" },
      { id: "c12-chem-7", number: 7, name: "Alcohols, Phenols and Ethers", color: "#FF007F" },
      { id: "c12-chem-8", number: 8, name: "Aldehydes, Ketones and Carboxylic Acids", color: "#FFD600" },
      { id: "c12-chem-9", number: 9, name: "Organic Compounds Containing Nitrogen", color: "#FF1744" },
      { id: "c12-chem-10", number: 10, name: "Biomolecules", color: "#00B0FF" },
    ],
    Botany: [
      { id: "c12-bot-1", number: 1, name: "Reproduction in Flowering Plants", color: "#00E676" },
      { id: "c12-bot-2", number: 2, name: "Genetics", color: "#FF9100" },
      { id: "c12-bot-3", number: 3, name: "Biology and Human Welfare", color: "#E040FB" },
      { id: "c12-bot-4", number: 4, name: "Ecology and Environment", color: "#00E5FF" },
    ],
    Zoology: [
      { id: "c12-zoo-1", number: 1, name: "Reproduction in Animals", color: "#FF3D00" },
      { id: "c12-zoo-2", number: 2, name: "Genetics and Evolution", color: "#7C4DFF" },
      { id: "c12-zoo-3", number: 3, name: "Biology in Human Welfare", color: "#FF007F" },
      { id: "c12-zoo-4", number: 4, name: "Biotechnology and its Applications", color: "#00B0FF" },
    ],
    Mathematics: [
      { id: "c12-math-1", number: 1, name: "Relations and Functions", color: "#FF512F" },
      { id: "c12-math-2", number: 2, name: "Inverse Trigonometric Functions", color: "#00C6FF" },
      { id: "c12-math-3", number: 3, name: "Matrices", color: "#B388FF" },
      { id: "c12-math-4", number: 4, name: "Determinants", color: "#FF9100" },
      { id: "c12-math-5", number: 5, name: "Continuity and Differentiability", color: "#00E676" },
      { id: "c12-math-6", number: 6, name: "Application of Derivatives", color: "#FF4D94" },
      { id: "c12-math-7", number: 7, name: "Integrals", color: "#5B9BFF" },
      { id: "c12-math-8", number: 8, name: "Application of Integrals", color: "#FFD600" },
      { id: "c12-math-9", number: 9, name: "Differential Equations", color: "#E040FB" },
      { id: "c12-math-10", number: 10, name: "Vector Algebra", color: "#00E5FF" },
      { id: "c12-math-11", number: 11, name: "Three Dimensional Geometry", color: "#FF7043" },
      { id: "c12-math-12", number: 12, name: "Linear Programming", color: "#00B0FF" },
      { id: "c12-math-13", number: 13, name: "Probability", color: "#2DD4BF" },
    ],
  },
  "Class 11 Arts": {
    Education: [
      { id: "c11-edu-1", number: 1, name: "Concept and Nature of Education", color: "#FF512F" },
      { id: "c11-edu-2", number: 2, name: "Aims of Education", color: "#00C6FF" },
      { id: "c11-edu-3", number: 3, name: "Psychological Foundations of Education", color: "#26C6B6" },
      { id: "c11-edu-4", number: 4, name: "Sociological Foundations of Education", color: "#B57BFF" },
      { id: "c11-edu-5", number: 5, name: "Guidance and Counseling", color: "#FF8A65" },
      { id: "c11-edu-6", number: 6, name: "National Educational Policy 2020 and the Curriculum Frameworks", color: "#FDC830" },
      { id: "c11-edu-7", number: 7, name: "Statistics and Education", color: "#FF5CAB" },
      { id: "c11-edu-8", number: 8, name: "Peace and Value Education", color: "#29B6F6" },
    ],
    "Political Science": [
      // Part A: Indian Constitution at Work (40 Marks)
      { id: "c11-pol-1", number: 1, name: "Making of the Constitution", color: "#FF512F", marks: "3 Marks", section: "Part A" },
      { id: "c11-pol-2", number: 2, name: "Fundamental Rights", color: "#00C6FF", marks: "5 Marks", section: "Part A" },
      { id: "c11-pol-3", number: 3, name: "System of Representational Democracy", color: "#26C6B6", marks: "6 Marks", section: "Part A" },
      { id: "c11-pol-4", number: 4, name: "Executive in a Parliamentary System", color: "#B57BFF", marks: "4 Marks", section: "Part A" },
      { id: "c11-pol-5", number: 5, name: "Legislature at the Central and State Level", color: "#FF8A65", marks: "4 Marks", section: "Part A" },
      { id: "c11-pol-6", number: 6, name: "Judiciary", color: "#FDC830", marks: "4 Marks", section: "Part A" },
      { id: "c11-pol-7", number: 7, name: "Federalism", color: "#00E676", marks: "6 Marks", section: "Part A" },
      { id: "c11-pol-8", number: 8, name: "Local Government", color: "#FF6D00", marks: "4 Marks", section: "Part A" },
      { id: "c11-pol-9", number: 9, name: "Political Philosophy Underlying the Constitution", color: "#64A0FF", marks: "2 Marks", section: "Part A" },
      { id: "c11-pol-10", number: 10, name: "Constitution as a Living Document", color: "#00BFA5", marks: "2 Marks", section: "Part A" },

      // Part B: Political Theory (40 Marks)
      { id: "c11-pol-11", number: 11, name: "Introduction to Political Theory", color: "#E040FB", marks: "4 Marks", section: "Part B" },
      { id: "c11-pol-12", number: 12, name: "Freedom", color: "#FF5CAB", marks: "6 Marks", section: "Part B" },
      { id: "c11-pol-13", number: 13, name: "Equality", color: "#FF5252", marks: "6 Marks", section: "Part B" },
      { id: "c11-pol-14", number: 14, name: "Social Justice", color: "#A78BFF", marks: "6 Marks", section: "Part B" },
      { id: "c11-pol-15", number: 15, name: "Rights", color: "#00C853", marks: "4 Marks", section: "Part B" },
      { id: "c11-pol-16", number: 16, name: "Citizenship", color: "#FFAB00", marks: "4 Marks", section: "Part B" },
      { id: "c11-pol-17", number: 17, name: "Nationalism", color: "#00E5FF", marks: "4 Marks", section: "Part B" },
      { id: "c11-pol-18", number: 18, name: "Secularism", color: "#FF5C8D", marks: "6 Marks", section: "Part B" },
    ],
  },
  // Class 10 English (JKBOSE Tulip Series Book-X): Prose, Poetry, Short Stories, Play, Grammar & Writing Skills
  "Class 10 English": c10EnglishTopics(),
  // Class 9 English (JKBOSE Tulip Series Book-IX): same structure and colours as Class 10 English
  "Class 9 English": c9EnglishTopics(),
  // Class 8 English (JKBOSE): Prose, Poetry, Short Stories, Play
  "Class 8 English": c8EnglishTopics(),
  // Class 7 English (JKBOSE): Book 1 Melody, Book 2 Let's Read
  "Class 7 English": c7EnglishTopics(),
  // Class 7 Urdu (JKBOSE بہارستانِ اردو، اُردو کی ساتویں کتاب): one list, lessons and poems in serial order
  "Class 7 Urdu": c7UrduTopics(),
  // Class 8 Urdu (JKBOSE بہارستانِ اردو، اُردو کی آٹھویں کتاب): Prose, Nazms
  "Class 8 Urdu": c8UrduTopics(),
  // Class 9 Urdu (JKBOSE بہارستانِ اردو): Prose, Ghazals, Nazms, Grammar & Writing
  "Class 9 Urdu": c9UrduTopics(),
  // Class 10 Urdu (JKBOSE بہارستانِ اردو): Prose, Ghazals, Qasida/Naat/Marsiya, Nazms/Rubaiyat/Qita, Grammar & Writing
  "Class 10 Urdu": c10UrduTopics(),
  "Class 11 English": {
    Hornbill: [
      { id: "c11-eng-h1", number: 1, name: "The Portrait of a Lady", color: "#FF4F8B", marks: "Prose", section: "Prose" },
      { id: "c11-eng-h2", number: 2, name: "A Photograph", color: "#C77DFF", marks: "Poem", section: "Poetry" },
      { id: "c11-eng-h3", number: 3, name: "We're Not Afraid to Die... If We Can All Be Together", color: "#2196F3", marks: "Prose", section: "Prose" },
      { id: "c11-eng-h4", number: 4, name: "Discovering Tut: The Saga Continues", color: "#FF9800", marks: "Prose", section: "Prose" },
      { id: "c11-eng-h5", number: 5, name: "The Laburnum Top", color: "#FBC02D", marks: "Poem", section: "Poetry" },
      { id: "c11-eng-h6", number: 6, name: "The Voice of the Rain", color: "#00BCD4", marks: "Poem", section: "Poetry" },
      { id: "c11-eng-h7", number: 7, name: "The Ailing Planet: The Green Movement's Role", color: "#4CAF50", marks: "Prose", section: "Prose" },
      { id: "c11-eng-h8", number: 8, name: "Childhood", color: "#E040FB", marks: "Poem", section: "Poetry" },
      { id: "c11-eng-h9", number: 9, name: "The Adventure", color: "#8C9BFF", marks: "Prose", section: "Prose" },
      { id: "c11-eng-h10", number: 10, name: "Silk Road", color: "#D7A98C", marks: "Prose", section: "Prose" },
      { id: "c11-eng-h11", number: 11, name: "Father to Son", color: "#FF5722", marks: "Poem", section: "Poetry" },
    ],
    Snapshots: [
      { id: "c11-eng-s1", number: 1, name: "The Summer of the Beautiful White Horse", color: "#00B0FF", marks: "Story", section: "Supplementary" },
      { id: "c11-eng-s2", number: 2, name: "The Address", color: "#A594FF", marks: "Story", section: "Supplementary" },
      { id: "c11-eng-s3", number: 3, name: "Mother's Day", color: "#FF4081", marks: "Play", section: "Play" },
      { id: "c11-eng-s4", number: 4, name: "Birth", color: "#00E676", marks: "Story", section: "Supplementary" },
      { id: "c11-eng-s5", number: 5, name: "The Tale of Melon City", color: "#FFAB00", marks: "Poetic Story", section: "Poetic Narrative" },
    ],
    "Writing & Grammar": [
      { id: "c11-eng-w1", number: 1, name: "Note-Making & Summarizing", color: "#FF512F", marks: "10 Marks", section: "Reading Skills" },
      { id: "c11-eng-w2", number: 2, name: "Notice, Poster & Advertisement Writing", color: "#00C6FF", marks: "4 Marks", section: "Writing Skills" },
      { id: "c11-eng-w3", number: 3, name: "Formal & Business Letter Writing", color: "#26C2B5", marks: "6 Marks", section: "Writing Skills" },
      { id: "c11-eng-w4", number: 4, name: "Personal Email Writing", color: "#B78CFF", marks: "4 Marks", section: "Writing Skills" },
      { id: "c11-eng-w5", number: 5, name: "Article, Speech, Report & Debate Writing", color: "#FF8A65", marks: "8 Marks", section: "Writing Skills" },
      { id: "c11-eng-w6", number: 6, name: "Grammar Error Correction Master Toolkit", color: "#FDC830", marks: "8 Marks", section: "Grammar" },
    ],
  },
  "Class 12 Arts": {
    Education: [
      { id: "c12-edu-1", number: 1, name: "Philosophical Foundations of Education", color: "#FF512F" },
      { id: "c12-edu-2", number: 2, name: "Mental Health and Wellbeing", color: "#00C6FF" },
      { id: "c12-edu-3", number: 3, name: "Adjustment and Maladjustment", color: "#26C6B6" },
      { id: "c12-edu-4", number: 4, name: "Human Growth and Development", color: "#B57BFF" },
      { id: "c12-edu-5", number: 5, name: "Educational Technology", color: "#FF8A65" },
      { id: "c12-edu-6", number: 6, name: "Inclusive Education", color: "#FDC830" },
      { id: "c12-edu-7", number: 7, name: "Statistics in Education", color: "#FF5CAB" },
      { id: "c12-edu-8", number: 8, name: "Education and the Contemporary World", color: "#29B6F6" },
    ],
    "Political Science": [
      // Part A: Contemporary World Politics (40 Marks)
      { id: "c12-pol-1", number: 1, name: "Disintegration of the Second World & Collapse of Bipolarity", color: "#FF512F", marks: "6 Marks", section: "Part A" },
      { id: "c12-pol-2", number: 2, name: "Alternative Centres of Economic & Political Power", color: "#00C6FF", marks: "6 Marks", section: "Part A" },
      { id: "c12-pol-3", number: 3, name: "South Asia in the Post-Cold War Era", color: "#26C6B6", marks: "6 Marks", section: "Part A" },
      { id: "c12-pol-4", number: 4, name: "International Organizations in a Unipolar World", color: "#B57BFF", marks: "6 Marks", section: "Part A" },
      { id: "c12-pol-5", number: 5, name: "Security in Contemporary World", color: "#FF8A65", marks: "6 Marks", section: "Part A" },
      { id: "c12-pol-6", number: 6, name: "Globalization and its Critics", color: "#FDC830", marks: "4 Marks", section: "Part A" },
      { id: "c12-pol-7", number: 7, name: "Environmental & Natural Resources in Global Politics", color: "#00E676", marks: "6 Marks", section: "Part A" },

      // Part B: Politics in India since Independence (40 Marks)
      { id: "c12-pol-8", number: 8, name: "Nation-Building and Its Problems", color: "#FF6D00", marks: "6 Marks", section: "Part B" },
      { id: "c12-pol-9", number: 9, name: "Era of One-Party Dominance", color: "#64A0FF", marks: "4 Marks", section: "Part B" },
      { id: "c12-pol-10", number: 10, name: "Politics of Planned Development", color: "#00BFA5", marks: "2 Marks", section: "Part B" },
      { id: "c12-pol-11", number: 11, name: "India's External Relations", color: "#E040FB", marks: "6 Marks", section: "Part B" },
      { id: "c12-pol-12", number: 12, name: "Challenge to & Restoration of Congress System", color: "#FF5CAB", marks: "5 Marks", section: "Part B" },
      { id: "c12-pol-13", number: 13, name: "Crisis of the Constitutional Order", color: "#FF5252", marks: "4 Marks", section: "Part B" },
      { id: "c12-pol-14", number: 14, name: "Regional Aspirations and Conflicts", color: "#A78BFF", marks: "6 Marks", section: "Part B" },
      { id: "c12-pol-15", number: 15, name: "Recent Developments in Indian Politics", color: "#00C853", marks: "7 Marks", section: "Part B" },
    ],
  },
  "Class 12 English": {
    Flamingo: [
      { id: "c12-eng-f1", number: 1, name: "The Last Lesson", color: "#FF512F" },
      { id: "c12-eng-f2", number: 2, name: "Lost Spring", color: "#00C6FF" },
      { id: "c12-eng-f3", number: 3, name: "Deep Water", color: "#1ABFAF" },
      { id: "c12-eng-f4", number: 4, name: "The Rattrap", color: "#B388FF" },
      { id: "c12-eng-f5", number: 5, name: "Indigo", color: "#FF8A65" },
      { id: "c12-eng-f6", number: 6, name: "Poets and Pancakes", color: "#FDC830" },
      { id: "c12-eng-f7", number: 7, name: "The Interview (Part I & II)", color: "#FF4F9A" },
      { id: "c12-eng-f8", number: 8, name: "Going Places", color: "#29B6F6" },
      { id: "c12-eng-f9", number: 9, name: "My Mother at Sixty-six", color: "#E040FB" },
      { id: "c12-eng-f10", number: 10, name: "Keeping Quiet", color: "#00E5FF" },
      { id: "c12-eng-f11", number: 11, name: "A Thing of Beauty", color: "#00E676" },
      { id: "c12-eng-f12", number: 12, name: "A Roadside Stand", color: "#FF9100" },
      { id: "c12-eng-f13", number: 13, name: "Aunt Jennifer's Tigers", color: "#FF5252" },
    ],
    Vistas: [
      { id: "c12-eng-v1", number: 1, name: "The Third Level", color: "#00B0FF" },
      { id: "c12-eng-v2", number: 2, name: "The Tiger King", color: "#FF6D00" },
      { id: "c12-eng-v3", number: 3, name: "Journey to The End of the Earth", color: "#26C6DA" },
      { id: "c12-eng-v4", number: 4, name: "The Enemy", color: "#FF4D6D" },
      { id: "c12-eng-v5", number: 5, name: "On the Face of It", color: "#CE7BE0" },
      { id: "c12-eng-v6", number: 6, name: "Memories of Childhood", color: "#64DD17" },
    ],
    "Writing & Grammar": [
      { id: "c12-eng-w1", number: 1, name: "Note-Making & Summarizing", color: "#FF512F" },
      { id: "c12-eng-w2", number: 2, name: "Advertisements & Invitations/Replies", color: "#00C6FF" },
      { id: "c12-eng-w3", number: 3, name: "Formal & Business Letter Writing", color: "#1ABFAF" },
      { id: "c12-eng-w4", number: 4, name: "Resume & Cover Letter Writing", color: "#B388FF" },
      { id: "c12-eng-w5", number: 5, name: "Article, Debate, Speech & Narrative Writing", color: "#FF8A65" },
      { id: "c12-eng-w6", number: 6, name: "Grammar Editing Master Toolkit", color: "#FDC830" },
    ],
  },
  "Class 11 Science": {
    Physics: [
      { id: "c11-phy-1", number: 1, name: "Physical World and Measurement", color: "#FF512F" },
      { id: "c11-phy-2", number: 2, name: "Kinematics", color: "#B388FF" },
      { id: "c11-phy-3", number: 3, name: "Laws of Motion", color: "#FF8A65" },
      { id: "c11-phy-4", number: 4, name: "Work, Energy and Power", color: "#00c6ff" },
      { id: "c11-phy-5", number: 5, name: "Motion of System of Particles and Rigid Body", color: "#E07BF0" },
      { id: "c11-phy-6", number: 6, name: "Gravitation", color: "#FDC830" },
      { id: "c11-phy-7", number: 7, name: "Properties of Bulk Matter", color: "#FF4D94" },
      { id: "c11-phy-8", number: 8, name: "Thermodynamics", color: "#26C6DA" },
      { id: "c11-phy-9", number: 9, name: "Behaviour of Perfect Gases and Kinetic Theory of Gases", color: "#42A5F5" },
      { id: "c11-phy-10", number: 10, name: "Oscillations and Waves", color: "#00E5FF" },
    ],
    Chemistry: [
      { id: "c11-chem-1", number: 1, name: "Some Basic Concepts of Chemistry", color: "#66BB6A" },
      { id: "c11-chem-2", number: 2, name: "Structure of Atom", color: "#26C6DA" },
      { id: "c11-chem-3", number: 3, name: "Classification of Elements & Periodicity in Properties", color: "#FF8A65" },
      { id: "c11-chem-4", number: 4, name: "Chemical Bonding & Molecular Structure", color: "#5EE173" },
      { id: "c11-chem-5", number: 5, name: "Thermodynamics", color: "#FF8A65" },
      { id: "c11-chem-6", number: 6, name: "Equilibrium", color: "#E07BF0" },
      { id: "c11-chem-7", number: 7, name: "Redox Reactions", color: "#FDC830" },
      { id: "c11-chem-8", number: 8, name: "ORGANIC CHEMISTRY-SOME BASIC PRINCIPLES AND TECHNIQUES", color: "#FF5CAB" },
      { id: "c11-chem-9", number: 9, name: "Hydrocarbons", color: "#29B6F6" },
    ],
    Botany: [
      { id: "c11-bot-1", number: 1, name: "Diversity of Life", color: "#00E676" },
      { id: "c11-bot-2", number: 2, name: "Kingdom Plantae", color: "#FF9100" },
      { id: "c11-bot-3", number: 3, name: "Plant Anatomy", color: "#E040FB" },
      { id: "c11-bot-4", number: 4, name: "Plant Physiology", color: "#00E5FF" },
    ],
    Zoology: [
      { id: "c11-zoo-1", number: 1, name: "Diversity in Living World", color: "#FF3D00" },
      { id: "c11-zoo-2", number: 2, name: "Structural Organisation and Animal Biomolecules", color: "#00B09B" },
      { id: "c11-zoo-3", number: 3, name: "Cell Structure and Function", color: "#FF007F" },
      { id: "c11-zoo-4", number: 4, name: "Human Physiology", color: "#00B0FF" },
    ],
    Mathematics: [
      { id: "c11-math-1", number: 1, name: "Sets", color: "#FF512F" },
      { id: "c11-math-2", number: 2, name: "Relations and Functions", color: "#00C6FF" },
      { id: "c11-math-3", number: 3, name: "Trigonometric Functions", color: "#9D7BFF" },
      { id: "c11-math-4", number: 4, name: "Complex Numbers and Quadratic Equations", color: "#FF9100" },
      { id: "c11-math-5", number: 5, name: "Linear Inequalities", color: "#00E676" },
      { id: "c11-math-6", number: 6, name: "Permutations and Combinations", color: "#FF55A8" },
      { id: "c11-math-7", number: 7, name: "Binomial Theorem", color: "#5C9DFF" },
      { id: "c11-math-8", number: 8, name: "Sequences and Series", color: "#FDC830" },
      { id: "c11-math-9", number: 9, name: "Straight Lines", color: "#E879F9" },
      { id: "c11-math-10", number: 10, name: "Conic Sections", color: "#00E5FF" },
      { id: "c11-math-11", number: 11, name: "Introduction to Three Dimensional Geometry", color: "#FF7A4D" },
      { id: "c11-math-12", number: 12, name: "Limits and Derivatives", color: "#38BDFF" },
      { id: "c11-math-13", number: 13, name: "Statistics", color: "#2DD4BF" },
      { id: "c11-math-14", number: 14, name: "Probability", color: "#C084FC" },
    ],
  },
  "Class 10 Social Science": {
    History: [
      {
        id: "sst-his-1",
        number: 1,
        name: "The Rise of Nationalism in Europe",
        color: "#FF8A65",
      },
      {
        id: "sst-his-2",
        number: 2,
        name: "Nationalism in India",
        color: "#7986CB",
      },
      {
        id: "sst-his-3",
        number: 3,
        name: "The Making of a Global World",
        color: "#AB47BC",
      },
      {
        id: "sst-his-4",
        number: 4,
        name: "The Age of Industrialisation",
        color: "#FDC830",
      },
      {
        id: "sst-his-5",
        number: 5,
        name: "Print Culture and the Modern World",
        color: "#26C6DA",
      },
      {
        id: "sst-his-6",
        number: 6,
        name: "Post Independence Era: Jammu and Kashmir on the Path of Modernisation",
        color: "#FF007F",
      },
    ],
    Geography: [
      {
        id: "sst-geo-1",
        number: 1,
        name: "Resources and Development",
        color: "#66BB6A",
      },
      {
        id: "sst-geo-2",
        number: 2,
        name: "Forest and Wildlife Resources",
        color: "#26C6DA",
      },
      { id: "sst-geo-3", number: 3, name: "Water Resources", color: "#00C6FF" },
      { id: "sst-geo-4", number: 4, name: "Agriculture", color: "#00FFAB" },
      {
        id: "sst-geo-5",
        number: 5,
        name: "Minerals and Energy Resources",
        color: "#FDC830",
      },
      {
        id: "sst-geo-6",
        number: 6,
        name: "Manufacturing Industries",
        color: "#00B4DB",
      },
      {
        id: "sst-geo-7",
        number: 7,
        name: "Lifelines of National Economy",
        color: "#FF8A65",
      },
    ],
    Civics: [
      { id: "sst-civ-1", number: 1, name: "Power Sharing", color: "#AB47BC" },
      { id: "sst-civ-2", number: 2, name: "Federalism", color: "#7986CB" },
      {
        id: "sst-civ-3",
        number: 3,
        name: "Gender, Religion and Caste",
        color: "#42A5F5",
      },
      {
        id: "sst-civ-4",
        number: 4,
        name: "Political Parties",
        color: "#8E2DE2",
      },
      {
        id: "sst-civ-5",
        number: 5,
        name: "Outcomes of Democracy",
        color: "#FF00FF",
      },
    ],
    Economics: [
      { id: "sst-eco-1", number: 1, name: "Development", color: "#FDC830" },
      {
        id: "sst-eco-2",
        number: 2,
        name: "Sectors of the Indian Economy",
        color: "#FF4DA6",
      },
      {
        id: "sst-eco-3",
        number: 3,
        name: "Money and Credit",
        color: "#FFB74D",
      },
      {
        id: "sst-eco-4",
        number: 4,
        name: "Globalization and the Indian Economy",
        color: "#FF8A65",
      },
      { id: "sst-eco-5", number: 5, name: "Consumer Rights", color: "#8E2DE2" },
    ],
  },
  "Class 9 Social Science": {
    History: [
      {
        id: "sst-his-c9-1",
        number: 1,
        name: "The French Revolution",
        color: "#FF8A65",
      },
      {
        id: "sst-his-c9-2",
        number: 2,
        name: "Socialism in Europe and the Russian Revolution",
        color: "#7986CB",
      },
      {
        id: "sst-his-c9-3",
        number: 3,
        name: "Nazism and the Rise of Hitler",
        color: "#AB47BC",
      },
      {
        id: "sst-his-c9-4",
        number: 4,
        name: "Forest Society and Colonialism",
        color: "#FDC830",
      },
      {
        id: "sst-his-c9-5",
        number: 5,
        name: "Pastoralists in the Modern World",
        color: "#26C6DA",
      },
      {
        id: "sst-his-c9-6",
        number: 6,
        name: "The Integration of Princely States: A case study of Jammu and Kashmir",
        color: "#FF007F",
      },
    ],
    Geography: [
      {
        id: "sst-geo-c9-1",
        number: 1,
        name: "India - Size and Location",
        color: "#66BB6A",
      },
      {
        id: "sst-geo-c9-2",
        number: 2,
        name: "Physical Features of India",
        color: "#26C6DA",
      },
      {
        id: "sst-geo-c9-3",
        number: 3,
        name: "Drainage",
        color: "#00C6FF",
      },
      {
        id: "sst-geo-c9-4",
        number: 4,
        name: "Climate",
        color: "#00FFAB",
      },
      {
        id: "sst-geo-c9-5",
        number: 5,
        name: "Natural Vegetation and Wildlife",
        color: "#FDC830",
      },
      {
        id: "sst-geo-c9-6",
        number: 6,
        name: "Population",
        color: "#00B4DB",
      },
      {
        id: "sst-geo-c9-7",
        number: 7,
        name: "Geography of Jammu & Kashmir and Ladakh",
        color: "#FF8A65",
      },
    ],
    Civics: [
      {
        id: "sst-civ-c9-1",
        number: 1,
        name: "What is Democracy? Why Democracy?",
        color: "#AB47BC",
      },
      {
        id: "sst-civ-c9-2",
        number: 2,
        name: "Constitutional Design",
        color: "#7986CB",
      },
      {
        id: "sst-civ-c9-3",
        number: 3,
        name: "Electoral Politics",
        color: "#42A5F5",
      },
      {
        id: "sst-civ-c9-4",
        number: 4,
        name: "Working of Institutions",
        color: "#8E2DE2",
      },
      {
        id: "sst-civ-c9-5",
        number: 5,
        name: "Democratic Rights",
        color: "#FF00FF",
      },
      {
        id: "sst-civ-c9-6",
        number: 6,
        name: "Electoral Politics in the Erstwhile State of Jammu & Kashmir",
        color: "#00C6FF",
      },
    ],
    Economics: [
      {
        id: "sst-eco-c9-1",
        number: 1,
        name: "Money & Banking",
        color: "#FDC830",
      },
      {
        id: "sst-eco-c9-2",
        number: 2,
        name: "Understanding the Indian Economy",
        color: "#FF4DA6",
      },
      {
        id: "sst-eco-c9-3",
        number: 3,
        name: "Natural Disasters",
        color: "#FFB74D",
      },
      {
        id: "sst-eco-c9-4",
        number: 4,
        name: "Man-Made Disasters",
        color: "#FF8A65",
      },
      {
        id: "sst-eco-c9-5",
        number: 5,
        name: "Road Safety Education (Part- I)",
        color: "#8E2DE2",
      },
    ],
  },
  "Class 8 Social Science": {
    History: [
      {
        id: "c8-hist-1",
        number: 1,
        name: "How, When and Where",
        color: "#FF5722",
      },
      {
        id: "c8-hist-2",
        number: 2,
        name: "From Trade to Territory: The Company Establishes Power",
        color: "#2979FF",
      },
      {
        id: "c8-hist-3",
        number: 3,
        name: "Ruling the Countryside",
        color: "#11998E",
      },
      {
        id: "c8-hist-4",
        number: 4,
        name: "Tribals, Dikus and the Vision of a Golden Age",
        color: "#FDC830",
      },
      {
        id: "c8-hist-5",
        number: 5,
        name: "When People Rebel: 1857 and After",
        color: "#E53935",
      },
      {
        id: "c8-hist-6",
        number: 6,
        name: "Civilising the “Native”, Educating the Nation",
        color: "#00C6FF",
      },
      {
        id: "c8-hist-7",
        number: 7,
        name: "Women, Caste and Reform",
        color: "#A66BFF",
      },
      {
        id: "c8-hist-8",
        number: 8,
        name: "The Making of the National Movement: 1870s–1947",
        color: "#FF007F",
      },
    ],
    Geography: [
      {
        id: "c8-geo-1",
        number: 1,
        name: "Resources",
        color: "#43A047",
      },
      {
        id: "c8-geo-2",
        number: 2,
        name: "Land, Soil, Water, Natural Vegetation and Wildlife Resources",
        color: "#00C6FF",
      },
      {
        id: "c8-geo-3",
        number: 3,
        name: "Agriculture",
        color: "#FDC830",
      },
      {
        id: "c8-geo-4",
        number: 4,
        name: "Industries",
        color: "#CE5BE0",
      },
      {
        id: "c8-geo-5",
        number: 5,
        name: "Human Resources",
        color: "#FF5722",
      },
    ],
    Civics: [
      {
        id: "c8-civ-1",
        number: 1,
        name: "The Indian Constitution",
        color: "#7B8CFF",
      },
      {
        id: "c8-civ-2",
        number: 2,
        name: "Understanding Secularism",
        color: "#00897B",
      },
      {
        id: "c8-civ-3",
        number: 3,
        name: "Why Do We Need a Parliament",
        color: "#BA68C8",
      },
      {
        id: "c8-civ-4",
        number: 4,
        name: "Understanding Laws",
        color: "#0288D1",
      },
      {
        id: "c8-civ-5",
        number: 5,
        name: "Judiciary",
        color: "#FF4F93",
      },
      {
        id: "c8-civ-6",
        number: 6,
        name: "Understanding Our Criminal Justice System",
        color: "#FB8C00",
      },
      {
        id: "c8-civ-7",
        number: 7,
        name: "Understanding Marginalisation",
        color: "#FF5252",
      },
      {
        id: "c8-civ-8",
        number: 8,
        name: "Confronting Marginalisation",
        color: "#4CAF50",
      },
      {
        id: "c8-civ-9",
        number: 9,
        name: "Public Facilities",
        color: "#00ACC1",
      },
      {
        id: "c8-civ-10",
        number: 10,
        name: "Law and Social Justice",
        color: "#E040FB",
      },
    ],
  },
  Science: {
    Physics: [
      {
        id: "sci-phy-1",
        number: 1,
        name: "Light - Reflection and Refraction",
        color: "#FF5722",
      },
      {
        id: "sci-phy-2",
        number: 2,
        name: "The Human Eye and the Colourful World",
        color: "#FF9800",
      },
      { id: "sci-phy-3", number: 3, name: "Electricity", color: "#00E5FF" },
      {
        id: "sci-phy-4",
        number: 4,
        name: "Magnetic Effects of Electric Current",
        color: "#BA68C8",
      },
    ],
    Chemistry: [
      {
        id: "sci-chem-1",
        number: 1,
        name: "Chemical Reactions and Equations",
        color: "#EC407A",
      },
      {
        id: "sci-chem-2",
        number: 2,
        name: "Acids, Bases and Salts",
        color: "#26C6DA",
      },
      {
        id: "sci-chem-3",
        number: 3,
        name: "Metals and Non-metals",
        color: "#FFB74D",
      },
      {
        id: "sci-chem-4",
        number: 4,
        name: "Carbon and its Compounds",
        color: "#7E57C2",
      },
    ],
    Biology: [
      { id: "sci-bio-1", number: 1, name: "Life Processes", color: "#4CAF50" },
      {
        id: "sci-bio-2",
        number: 2,
        name: "Control and Coordination",
        color: "#00E676",
      },
      {
        id: "sci-bio-3",
        number: 3,
        name: "How do Organisms Reproduce?",
        color: "#FF4081",
      },
      { id: "sci-bio-4", number: 4, name: "Heredity", color: "#42A5F5" },
      { id: "sci-bio-5", number: 5, name: "Our Environment", color: "#8BC34A" },
    ],
  },
  "Class 9": {
    Mathematics: [
      { id: "c9-math-1", number: 1, name: "Number Systems", color: "#FFB74D" },
      { id: "c9-math-2", number: 2, name: "Polynomials", color: "#FF4081" },
      {
        id: "c9-math-3",
        number: 3,
        name: "Linear Equations in Two Variables",
        color: "#AB47BC",
      },
      {
        id: "c9-math-4",
        number: 4,
        name: "Coordinate Geometry",
        color: "#42A5F5",
      },
      {
        id: "c9-math-5",
        number: 5,
        name: "Lines and Angles",
        color: "#66BB6A",
      },
      { id: "c9-math-6", number: 6, name: "Triangles", color: "#FF4081" },
      { id: "c9-math-7", number: 7, name: "Quadrilaterals", color: "#FFA726" },
      { id: "c9-math-8", number: 8, name: "Circles", color: "#FF8A65" },
      { id: "c9-math-9", number: 9, name: "Heron’s Formula", color: "#00C6FF" },
      {
        id: "c9-math-10",
        number: 10,
        name: "Surface Areas and Volumes",
        color: "#FFA726",
      },
      { id: "c9-math-11", number: 11, name: "Statistics", color: "#FF4DA6" },
    ],
  },
  "Class 8": {
    Mathematics: [
      {
        id: "c8-math-1",
        number: 1,
        name: "Rational Numbers",
        color: "#FF8C00",
      },
      {
        id: "c8-math-2",
        number: 2,
        name: "Linear Equations in One Variable",
        color: "#00C6FF",
      },
      {
        id: "c8-math-3",
        number: 3,
        name: "Understanding Quadrilaterals",
        color: "#FF1744",
      },
      {
        id: "c8-math-4",
        number: 4,
        name: "Practical Geometry",
        color: "#9D7BFF",
      },
      {
        id: "c8-math-5",
        number: 5,
        name: "Data Handling",
        color: "#84CC16",
      },
      {
        id: "c8-math-6",
        number: 6,
        name: "Squares and Square Roots",
        color: "#FF007F",
      },
      {
        id: "c8-math-7",
        number: 7,
        name: "Cubes and Cube Roots",
        color: "#00E676",
      },
      {
        id: "c8-math-8",
        number: 8,
        name: "Comparing Quantities",
        color: "#FF5C8D",
      },
      {
        id: "c8-math-9",
        number: 9,
        name: "Algebraic Expressions and Identities",
        color: "#8C9EFF",
      },
      {
        id: "c8-math-10",
        number: 10,
        name: "Mensuration",
        color: "#FF5722",
      },
      {
        id: "c8-math-11",
        number: 11,
        name: "Exponents and Powers",
        color: "#FDC830",
      },
      {
        id: "c8-math-12",
        number: 12,
        name: "Direct and Inverse Proportions",
        color: "#1DB5A3",
      },
      { id: "c8-math-13", number: 13, name: "Factorisation", color: "#CE7BE0" },
      {
        id: "c8-math-14",
        number: 14,
        name: "Introduction to Graphs",
        color: "#5C9DFF",
      },
    ],
  },
  "Class 7": {
    Mathematics: [
      { id: "c7-math-1", number: 1, name: "Integers", color: "#FF9800" },
      {
        id: "c7-math-2",
        number: 2,
        name: "Fractions and Decimals",
        color: "#FF4081",
      },
      { id: "c7-math-3", number: 3, name: "Data Handling", color: "#FFAB00" },
      {
        id: "c7-math-4",
        number: 4,
        name: "Simple Equations",
        color: "#2196F3",
      },
      {
        id: "c7-math-5",
        number: 5,
        name: "Lines and Angles",
        color: "#43A047",
      },
      {
        id: "c7-math-6",
        number: 6,
        name: "The Triangle and its Properties",
        color: "#F06292",
      },
      {
        id: "c7-math-7",
        number: 7,
        name: "Comparing Quantities",
        color: "#FFA726",
      },
      {
        id: "c7-math-8",
        number: 8,
        name: "Rational Numbers",
        color: "#FF6D00",
      },
      {
        id: "c7-math-9",
        number: 9,
        name: "Perimeter and Area",
        color: "#FF5C8D",
      },
      {
        id: "c7-math-10",
        number: 10,
        name: "Algebraic Expressions",
        color: "#FFD600",
      },
      {
        id: "c7-math-11",
        number: 11,
        name: "Exponents and Powers",
        color: "#FF4081",
      },
      { id: "c7-math-12", number: 12, name: "Symmetry", color: "#00BFA5" },
      {
        id: "c7-math-13",
        number: 13,
        name: "Visualising Solid Shapes",
        color: "#E040FB",
      },
    ],
  },
  "Class 9 Science": {
    Physics: [
      { id: "c9-sci-phy-1", number: 1, name: "Motion", color: "#FF5722" },
      {
        id: "c9-sci-phy-2",
        number: 2,
        name: "Force and Laws of Motion",
        color: "#FF9800",
      },
      {
        id: "c9-sci-phy-3",
        number: 3,
        name: "Work, Energy and Power",
        color: "#00C853",
      },
      { id: "c9-sci-phy-4", number: 4, name: "Gravitation", color: "#00E5FF" },
      { id: "c9-sci-phy-5", number: 5, name: "Floatation", color: "#2979FF" },
      { id: "c9-sci-phy-6", number: 6, name: "Sound", color: "#BA68C8" },
    ],
    Chemistry: [
      {
        id: "c9-sci-chem-1",
        number: 1,
        name: "Matter in Our Surroundings",
        color: "#00BCD4",
      },
      {
        id: "c9-sci-chem-2",
        number: 2,
        name: "Is Matter Around Us Pure?",
        color: "#EC407A",
      },
      {
        id: "c9-sci-chem-3",
        number: 3,
        name: "Atoms and Molecules",
        color: "#7E57C2",
      },
      {
        id: "c9-sci-chem-4",
        number: 4,
        name: "Structure of the Atom",
        color: "#3F51B5",
      },
    ],
    Biology: [
      {
        id: "c9-sci-bio-1",
        number: 1,
        name: "The Fundamental Unit of Life",
        color: "#4CAF50",
      },
      { id: "c9-sci-bio-2", number: 2, name: "Tissues", color: "#FFB300" },
      {
        id: "c9-sci-bio-3",
        number: 3,
        name: "Improvement in Food Resources",
        color: "#00BFA5",
      },
      {
        id: "c9-sci-bio-4",
        number: 4,
        name: "Prevention of Drug Abuse and Sexually Transmitted Diseases",
        color: "#FF4081",
      },
    ],
  },
  "Class 8 Science": {
    Science: [
      {
        id: "c8-sci-1",
        number: 1,
        name: "Micro-Organisms: Friend and Foe",
        color: "#66BB6A",
      },
      {
        id: "c8-sci-2",
        number: 2,
        name: "Coal and Petroleum",
        color: "#FFB300",
      },
      {
        id: "c8-sci-3",
        number: 3,
        name: "Conservation of Plants and Animals",
        color: "#26C6A2",
      },
      {
        id: "c8-sci-4",
        number: 4,
        name: "Reproduction in Animals",
        color: "#FF6F9C",
      },
      { id: "c8-sci-5", number: 5, name: "Sound", color: "#BA68C8" },
      {
        id: "c8-sci-6",
        number: 6,
        name: "Food Production and Management",
        color: "#9CCC65",
      },
      {
        id: "c8-sci-7",
        number: 7,
        name: "Combustion and Flame",
        color: "#FF7043",
      },
      {
        id: "c8-sci-8",
        number: 8,
        name: "Chemical Effects of Electric Current",
        color: "#00BCD4",
      },
      {
        id: "c8-sci-9",
        number: 9,
        name: "Force and Pressure",
        color: "#5C9DFF",
      },
      {
        id: "c8-sci-10",
        number: 10,
        name: "Reaching the Age of Adolescence",
        color: "#FF8A80",
      },
      { id: "c8-sci-11", number: 11, name: "Light", color: "#FFD54F" },
      { id: "c8-sci-12", number: 12, name: "Friction", color: "#FF9800" },
      {
        id: "c8-sci-13",
        number: 13,
        name: "Some Natural Phenomena",
        color: "#00E5FF",
      },
    ],
  },
  "Class 7 Science": {
    Science: [
      {
        id: "c7-sci-1",
        number: 1,
        name: "Nutrition in Plants",
        color: "#66BB6A",
      },
      {
        id: "c7-sci-2",
        number: 2,
        name: "Nutrition in Animals",
        color: "#FF7043",
      },
      { id: "c7-sci-3", number: 3, name: "Heat", color: "#FF5252" },
      {
        id: "c7-sci-4",
        number: 4,
        name: "Acids, Bases and Salts",
        color: "#BA68C8",
      },
      {
        id: "c7-sci-5",
        number: 5,
        name: "Physical and Chemical Changes",
        color: "#26C6DA",
      },
      {
        id: "c7-sci-6",
        number: 6,
        name: "Respiration in Organisms",
        color: "#64B5F6",
      },
      {
        id: "c7-sci-7",
        number: 7,
        name: "Transportation in Animals and Plants",
        color: "#F06292",
      },
      {
        id: "c7-sci-8",
        number: 8,
        name: "Reproduction in Plants",
        color: "#FFCA28",
      },
      { id: "c7-sci-9", number: 9, name: "Motion and Time", color: "#D4E157" },
      {
        id: "c7-sci-10",
        number: 10,
        name: "Electric Current and its Effects",
        color: "#8C9EFF",
      },
      { id: "c7-sci-11", number: 11, name: "Light", color: "#FFA726" },
      {
        id: "c7-sci-12",
        number: 12,
        name: "Forests: Our Lifeline",
        color: "#9CCC65",
      },
      {
        id: "c7-sci-13",
        number: 13,
        name: "Wastewater Story",
        color: "#4DB6AC",
      },
    ],
  },
  "Class 7 Social Science": {
    History: [
      {
        id: "c7-hist-1",
        number: 1,
        name: "Tracing Changes Through A Thousand Years",
        color: "#FF7043",
      },
      {
        id: "c7-hist-2",
        number: 2,
        name: "New Kings And Kingdoms",
        color: "#42A5F5",
      },
      {
        id: "c7-hist-3",
        number: 3,
        name: "The Delhi Sultans",
        color: "#26C6A2",
      },
      {
        id: "c7-hist-4",
        number: 4,
        name: "The Mughal Empire",
        color: "#FFCA28",
      },
      {
        id: "c7-hist-5",
        number: 5,
        name: "Tribes, Nomads And Settled Communities",
        color: "#FF5C5C",
      },
      {
        id: "c7-hist-6",
        number: 6,
        name: "Devotional Paths To The Divine",
        color: "#29B6F6",
      },
      {
        id: "c7-hist-7",
        number: 7,
        name: "The Making Of Regional Cultures",
        color: "#A98BFF",
      },
      {
        id: "c7-hist-8",
        number: 8,
        name: "Eighteenth-Century Political Formations",
        color: "#FF5C9A",
      },
    ],
    Geography: [
      { id: "c7-geo-1", number: 1, name: "Environment", color: "#66BB6A" },
      { id: "c7-geo-2", number: 2, name: "Inside Our Earth", color: "#FF8A50" },
      {
        id: "c7-geo-3",
        number: 3,
        name: "Our Changing Earth",
        color: "#FFCA28",
      },
      { id: "c7-geo-4", number: 4, name: "Air", color: "#4FC3F7" },
      { id: "c7-geo-5", number: 5, name: "Water", color: "#2DD4BF" },
      {
        id: "c7-geo-6",
        number: 6,
        name: "Human Environment Interactions - The Tropical and the Subtropical Region",
        color: "#D4E157",
      },
      {
        id: "c7-geo-7",
        number: 7,
        name: "Life in the Deserts",
        color: "#FF7B7B",
      },
      {
        id: "c7-geo-8",
        number: 8,
        name: "Jammu & Kashmir - Life and People",
        color: "#B388FF",
      },
    ],
    Civics: [
      { id: "c7-civ-1", number: 1, name: "On Equality", color: "#5C9DFF" },
      {
        id: "c7-civ-2",
        number: 2,
        name: "Role of the Government in Health",
        color: "#FF8A65",
      },
      {
        id: "c7-civ-3",
        number: 3,
        name: "How the State Government Works",
        color: "#4DD0A1",
      },
      {
        id: "c7-civ-4",
        number: 4,
        name: "Growing up as Boys and Girls",
        color: "#FFD54F",
      },
      {
        id: "c7-civ-5",
        number: 5,
        name: "Women Change the World",
        color: "#F570A6",
      },
      {
        id: "c7-civ-6",
        number: 6,
        name: "Understanding Media",
        color: "#4DD0E1",
      },
      {
        id: "c7-civ-7",
        number: 7,
        name: "Markets Around Us",
        color: "#AED581",
      },
      {
        id: "c7-civ-8",
        number: 8,
        name: "A Shirt in the Market",
        color: "#BA8CFF",
      },
      {
        id: "c7-civ-9",
        number: 9,
        name: "Structures of the Governance in J&K and Ladakh",
        color: "#FFA94D",
      },
    ],
  },
};

// Class 7 Maths: per-chapter gradients
const C7_MATH_GRADIENTS: Record<string, string[]> = {
  "c7-math-1": ["#FF9800", "#F57C00"], // Warm Orange (Integers)
  "c7-math-2": ["#FF4081", "#D81B60"], // Bright Pink (Fractions and Decimals)
  "c7-math-3": ["#FFAB00", "#FF6F00"], // Amber (Data Handling)
  "c7-math-4": ["#2196F3", "#1565C0"], // Azure Blue (Simple Equations)
  "c7-math-5": ["#43A047", "#1B5E20"], // Leaf Green (Lines and Angles)
  "c7-math-6": ["#F06292", "#C2185B"], // Rose Pink (The Triangle and its Properties)
  "c7-math-7": ["#FFA726", "#EF6C00"], // Soft Orange (Comparing Quantities)
  "c7-math-8": ["#FF6D00", "#E65100"], // Deep Orange (Rational Numbers)
  "c7-math-9": ["#FF5C8D", "#D81B60"], // Rose Pink (Perimeter and Area)
  "c7-math-10": ["#FFD600", "#F9A825"], // Bright Yellow (Algebraic Expressions)
  "c7-math-11": ["#FF4081", "#C2185B"], // Hot Pink (Exponents and Powers)
  "c7-math-12": ["#00BFA5", "#00796B"], // Teal (Symmetry)
  "c7-math-13": ["#E040FB", "#8E24AA"], // Magenta (Visualising Solid Shapes)
};

// Class 7 Science: per-chapter gradients
const C7_SCI_GRADIENTS: Record<string, string[]> = {
  "c7-sci-1": ["#66BB6A", "#2E7D32"], // Leaf Green (Nutrition in Plants)
  "c7-sci-2": ["#FF7043", "#D84315"], // Coral Orange (Nutrition in Animals)
  "c7-sci-3": ["#FF5252", "#C62828"], // Heat Red (Heat)
  "c7-sci-4": ["#BA68C8", "#8E24AA"], // Litmus Purple (Acids, Bases and Salts)
  "c7-sci-5": ["#26C6DA", "#00838F"], // Crystal Cyan (Physical and Chemical Changes)
  "c7-sci-6": ["#64B5F6", "#1565C0"], // Breath Blue (Respiration in Organisms)
  "c7-sci-7": ["#F06292", "#AD1457"], // Pulse Pink (Transportation in Animals and Plants)
  "c7-sci-8": ["#FFCA28", "#FF8F00"], // Pollen Yellow (Reproduction in Plants)
  "c7-sci-9": ["#D4E157", "#9E9D24"], // Motion Lime (Motion and Time)
  "c7-sci-10": ["#8C9EFF", "#3949AB"], // Electric Indigo (Electric Current and its Effects)
  "c7-sci-11": ["#FFA726", "#EF6C00"], // Light Orange (Light)
  "c7-sci-12": ["#9CCC65", "#558B2F"], // Forest Lime (Forests: Our Lifeline)
  "c7-sci-13": ["#4DB6AC", "#00695C"], // Clean Teal (Wastewater Story)
};

// Class 7 Social Science: per-chapter gradients
const C7_SST_GRADIENTS: Record<string, string[]> = {
  "c7-hist-1": ["#FF7043", "#D84315"], // Sunset Coral (Tracing Changes Through A Thousand Years)
  "c7-hist-2": ["#42A5F5", "#1565C0"], // Royal Blue (New Kings And Kingdoms)
  "c7-hist-3": ["#26C6A2", "#00796B"], // Mint Emerald (The Delhi Sultans)
  "c7-hist-4": ["#FFCA28", "#F57F17"], // Golden Amber (The Mughal Empire)
  "c7-hist-5": ["#FF5C5C", "#C62828"], // Bold Crimson (Tribes, Nomads And Settled Communities)
  "c7-hist-6": ["#29B6F6", "#0277BD"], // Electric Cyan (Devotional Paths To The Divine)
  "c7-hist-7": ["#A98BFF", "#5E35B1"], // Violet Purple (The Making Of Regional Cultures)
  "c7-hist-8": ["#FF5C9A", "#C2185B"], // Neon Rose (Eighteenth-Century Political Formations)
  "c7-geo-1": ["#66BB6A", "#2E7D32"], // Nature Green (Environment)
  "c7-geo-2": ["#FF8A50", "#D84315"], // Lava Orange (Inside Our Earth)
  "c7-geo-3": ["#FFCA28", "#F57F17"], // Desert Gold (Our Changing Earth)
  "c7-geo-4": ["#4FC3F7", "#0277BD"], // Sky Blue (Air)
  "c7-geo-5": ["#2DD4BF", "#14B8A6"], // Bright Turquoise
  "c7-geo-6": ["#D4E157", "#C0CA33"], // Bright Lime
  "c7-geo-7": ["#FF7B7B", "#EF5350"], // Bright Coral
  "c7-geo-8": ["#B388FF", "#9575CD"], // Bright Violet
  "c7-civ-1": ["#5C9DFF", "#3D7DE0"], // Bright Blue
  "c7-civ-2": ["#FF8A65", "#F4663B"], // Bright Salmon
  "c7-civ-3": ["#4DD0A1", "#26B583"], // Bright Mint
  "c7-civ-4": ["#FFD54F", "#FFC107"], // Bright Amber
  "c7-civ-5": ["#F570A6", "#E0457F"], // Bright Rose
  "c7-civ-6": ["#4DD0E1", "#26B5C8"], // Bright Cyan
  "c7-civ-7": ["#AED581", "#8BC34A"], // Bright Lime Green
  "c7-civ-8": ["#BA8CFF", "#9C6BEB"], // Bright Lavender
  "c7-civ-9": ["#FFA94D", "#FB8C00"], // Bright Orange
};

export function getChapterGradient(chapter: Chapter | string): string[] {
  const chapterId = typeof chapter === "string" ? chapter : chapter.id;

  // Every chapter in a list has its own colour from the bright palette (data/chapterColours.ts); its page
  // was recoloured to match. The older per-subject colours below are only a fallback for unlisted ids.
  if (CHAPTER_COLOURS[chapterId]) return CHAPTER_COLOURS[chapterId];

  // Class 7 Maths: per-chapter gradients
  if (C7_MATH_GRADIENTS[chapterId]) return C7_MATH_GRADIENTS[chapterId];
  // Class 7 Science: per-chapter gradients
  if (C7_SCI_GRADIENTS[chapterId]) return C7_SCI_GRADIENTS[chapterId];
  // Class 7 Social Science: per-chapter gradients
  if (C7_SST_GRADIENTS[chapterId]) return C7_SST_GRADIENTS[chapterId];
  // Class 10 English: every chapter/module has its own bright two-stop gradient (Class Selector style)
  if (C10_ENGLISH_GRADIENTS[chapterId]) return C10_ENGLISH_GRADIENTS[chapterId];
  // Class 9 English: same per-button gradients as Class 10 English
  if (C9_ENGLISH_GRADIENTS[chapterId]) return C9_ENGLISH_GRADIENTS[chapterId];
  // Class 8 English: per-chapter gradients
  if (C8_ENGLISH_GRADIENTS[chapterId]) return C8_ENGLISH_GRADIENTS[chapterId];
  // Class 7 English: per-chapter gradients
  if (C7_ENGLISH_GRADIENTS[chapterId]) return C7_ENGLISH_GRADIENTS[chapterId];
  // Class 7 Urdu: per-chapter gradients
  if (C7_URDU_GRADIENTS[chapterId]) return C7_URDU_GRADIENTS[chapterId];
  // Class 8 Urdu: per-chapter gradients
  if (C8_URDU_GRADIENTS[chapterId]) return C8_URDU_GRADIENTS[chapterId];
  // Class 9 Urdu: per-chapter gradients
  if (C9_URDU_GRADIENTS[chapterId]) return C9_URDU_GRADIENTS[chapterId];
  // Class 10 Urdu: per-chapter gradients
  if (C10_URDU_GRADIENTS[chapterId]) return C10_URDU_GRADIENTS[chapterId];

  // Targeted theme color replacement for Chemistry Chapter 2 and Math Chapter 7
  const cyanTargetedIds = [
    "c8-sci-chem-2",
    "c7-sci-chem-2",
  ];

  if (cyanTargetedIds.includes(chapterId)) {
    return ["#00E5FF", "#0099CC"];
  }

  // Targeted theme color replacement for Math Chapter 6 (Pink)
  const pinkTargetedIds = [
    "ch6",
    "c9-math-6",
    "c7-math-6",
    "c7-math-9",
  ];

  if (pinkTargetedIds.includes(chapterId)) {
    return ["#FF4081", "#D81B60"];
  }

  // Targeted theme color replacement for Chemistry Chapter 4 (Green-Cyan)
  const greenCyanTargetedIds = [
    "c8-sci-chem-4",
    "c7-sci-chem-4",
  ];

  if (greenCyanTargetedIds.includes(chapterId)) {
    return ["#FFA726", "#FB8C00"];
  }

  // Targeted theme color replacement for Biology Chapter 4 (Pink -> Orange Glossy)
  const pinkOrangeTargetedIds = [
    "c8-sci-bio-4",
    "c7-sci-bio-4",
    "c6-sci-bio-4",
  ];

  if (pinkOrangeTargetedIds.includes(chapterId)) {
    return JiguuColors.gradients.pinkOrange;
  }

  // Targeted theme color replacement for Chapter 10 (Red-Orange Gradient)
  const redTargetedIds = [
    "ch10",
    "c9-math-10",
    "c7-math-10",
    "ch7",
    "c9-math-7",
    "c7-math-7",
  ];

  if (redTargetedIds.includes(chapterId)) {
    return JiguuColors.gradients.premiumOrange as string[];
  }

  // Class 10 Science (Physics, Chemistry, Biology - Full Blueprint & Content Theme Color Alignment)
  // Physics (4 Chapters)
  if (chapterId === "sci-phy-1") return ["#FF5722", "#E64A19"]; // Flame Orange (Light - Reflection and Refraction)
  if (chapterId === "sci-phy-2") return ["#FF9800", "#F57C00"]; // Warm Amber (The Human Eye and the Colourful World)
  if (chapterId === "sci-phy-3") return ["#00E5FF", "#0097A7"]; // Electric Cyan (Electricity)
  if (chapterId === "sci-phy-4") return ["#BA68C8", "#8E24AA"]; // Magnetic Amethyst (Magnetic Effects of Electric Current)

  // Chemistry (4 Chapters)
  if (chapterId === "sci-chem-1") return ["#EC407A", "#C2185B"]; // Crimson Pink (Chemical Reactions and Equations)
  if (chapterId === "sci-chem-2") return ["#26C6DA", "#00838F"]; // Ocean Teal (Acids, Bases and Salts)
  if (chapterId === "sci-chem-3") return ["#FFB74D", "#FFA000"]; // Metallic Gold (Metals and Non-metals)
  if (chapterId === "sci-chem-4") return ["#7E57C2", "#5E35B1"]; // Carbon Royal Violet (Carbon and its Compounds)

  // Biology (5 Chapters)
  if (chapterId === "sci-bio-1") return ["#4CAF50", "#2E7D32"]; // Vivid Leaf Green (Life Processes)
  if (chapterId === "sci-bio-2") return ["#00E676", "#00A344"]; // Neural Spring Green (Control and Coordination)
  if (chapterId === "sci-bio-3") return ["#FF4081", "#D81B60"]; // Floral Rose Pink (How do Organisms Reproduce?)
  if (chapterId === "sci-bio-4") return ["#42A5F5", "#1976D2"]; // Genetics Azure Blue (Heredity)
  if (chapterId === "sci-bio-5") return ["#8BC34A", "#558B2F"]; // Ecology Lime Green (Our Environment)

  // Class 8 Science (13 chapters)
  if (chapterId === "c8-sci-1") return ["#66BB6A", "#2E7D32"]; // Microbe Green (Micro-Organisms: Friend and Foe)
  if (chapterId === "c8-sci-2") return ["#FFB300", "#FF8F00"]; // Fossil Amber (Coal and Petroleum)
  if (chapterId === "c8-sci-3") return ["#26C6A2", "#00897B"]; // Forest Teal (Conservation of Plants and Animals)
  if (chapterId === "c8-sci-4") return ["#FF6F9C", "#D81B60"]; // Life Rose (Reproduction in Animals)
  if (chapterId === "c8-sci-5") return ["#BA68C8", "#8E24AA"]; // Acoustic Amethyst (Sound)
  if (chapterId === "c8-sci-6") return ["#9CCC65", "#558B2F"]; // Harvest Lime (Food Production and Management)
  if (chapterId === "c8-sci-7") return ["#FF7043", "#D84315"]; // Flame Coral (Combustion and Flame)
  if (chapterId === "c8-sci-8") return ["#00BCD4", "#00838F"]; // Electrolyte Cyan (Chemical Effects of Electric Current)
  if (chapterId === "c8-sci-9") return ["#5C9DFF", "#1565C0"]; // Force Blue (Force and Pressure)
  if (chapterId === "c8-sci-10") return ["#FF8A80", "#E53935"]; // Growth Coral Red (Reaching the Age of Adolescence)
  if (chapterId === "c8-sci-11") return ["#FFD54F", "#FBC02D"]; // Ray Yellow (Light)
  if (chapterId === "c8-sci-12") return ["#FF9800", "#E65100"]; // Friction Orange (Friction)
  if (chapterId === "c8-sci-13") return ["#00E5FF", "#0097A7"]; // Lightning Cyan (Some Natural Phenomena)

  // Class 9 Science (Physics, Chemistry, Biology - Full Blueprint & Content Theme Color Alignment)
  // Physics (6 Chapters)
  if (chapterId === "c9-sci-phy-1") return ["#FF5722", "#E64A19"]; // Flame Orange (Motion)
  if (chapterId === "c9-sci-phy-2") return ["#FF9800", "#F57C00"]; // Warm Amber (Force and Laws of Motion)
  if (chapterId === "c9-sci-phy-3") return ["#00C853", "#009624"]; // Vibrant Emerald (Work, Energy and Power)
  if (chapterId === "c9-sci-phy-4") return ["#00E5FF", "#0097A7"]; // Electric Cyan (Gravitation)
  if (chapterId === "c9-sci-phy-5") return ["#2979FF", "#1565C0"]; // Marine Royal Blue (Floatation)
  if (chapterId === "c9-sci-phy-6") return ["#BA68C8", "#8E24AA"]; // Acoustic Amethyst (Sound)

  // Chemistry (4 Chapters)
  if (chapterId === "c9-sci-chem-1") return ["#00BCD4", "#00838F"]; // States of Matter Cyan (Matter in Our Surroundings)
  if (chapterId === "c9-sci-chem-2") return ["#EC407A", "#C2185B"]; // Mixtures Crimson Pink (Is Matter Around Us Pure?)
  if (chapterId === "c9-sci-chem-3") return ["#7E57C2", "#5E35B1"]; // Molecules Royal Violet (Atoms and Molecules)
  if (chapterId === "c9-sci-chem-4") return ["#3F51B5", "#283593"]; // Atomic Shells Indigo (Structure of the Atom)

  // Biology (4 Chapters)
  if (chapterId === "c9-sci-bio-1") return ["#4CAF50", "#2E7D32"]; // Cell Leaf Green (The Fundamental Unit of Life)
  if (chapterId === "c9-sci-bio-2") return ["#FFB300", "#FF8F00"]; // Histology Amber Gold (Tissues)
  if (chapterId === "c9-sci-bio-3") return ["#00BFA5", "#00796B"]; // Agri Aquatic Teal (Improvement in Food Resources)
  if (chapterId === "c9-sci-bio-4") return ["#FF4081", "#D81B60"]; // Health Rose Pink (Prevention of Drug Abuse and STDs)

  // Class 10 Mathematics (Full Blueprint & Content Theme Color Alignment)
  if (chapterId === "ch1") return ["#E91E63", "#C2185B"]; // Rose Pink (Real Numbers)
  if (chapterId === "ch2") return ["#00C853", "#009624"]; // Vibrant Emerald Green (Polynomials)
  if (chapterId === "ch3") return ["#FFAB00", "#FF8F00"]; // Amber Gold (Pair of Linear Equations)
  if (chapterId === "ch4") return ["#FF6D00", "#E65100"]; // Vibrant Orange (Quadratic Equations)
  if (chapterId === "ch5") return ["#7C4DFF", "#536DFE"]; // Deep Purple / Violet (Arithmetic Progressions)
  if (chapterId === "ch6") return ["#00B0FF", "#0081CB"]; // Bright Sky Blue (Triangles)
  if (chapterId === "ch7") return ["#FF4081", "#C2185B"]; // Rose Pink (Coordinate Geometry)
  if (chapterId === "ch8") return ["#E040FB", "#AA00FF"]; // Neon Magenta (Introduction to Trigonometry)
  if (chapterId === "ch9") return ["#1DE9B6", "#00BFA5"]; // Teal / Turquoise (Some Applications of Trigonometry)
  if (chapterId === "ch10") return ["#FFD600", "#FF9100"]; // Bright Yellow / Amber Gold (Circles)
  if (chapterId === "ch11") return ["#64DD17", "#388E3C"]; // Lime Green (Areas Related to Circles)
  if (chapterId === "ch12") return ["#FF3D00", "#DD2C00"]; // Deep Coral Red (Surface Areas and Volumes)

  // Class 8 Mathematics (Chapters 1 to 14 - Full Blueprint & Content Theme Color Alignment)
  if (chapterId === "c8-math-1") return ["#FF8C00", "#F57C00"]; // Vibrant Orange (Rational Numbers)
  if (chapterId === "c8-math-2") return ["#00C6FF", "#0072FF"]; // Sky Cyan (Linear Equations in One Variable)
  if (chapterId === "c8-math-3") return ["#FF1744", "#D50000"]; // Bold Crimson Red (Understanding Quadrilaterals)
  if (chapterId === "c8-math-4") return ["#9D7BFF", "#4A00E0"]; // Royal Violet (Practical Geometry)
  if (chapterId === "c8-math-5") return ["#84CC16", "#4D7C0F"]; // Electric Lime (Data Handling)
  if (chapterId === "c8-math-6") return ["#FF007F", "#C2185B"]; // Hot Magenta (Squares and Square Roots)
  if (chapterId === "c8-math-7") return ["#00E676", "#00C853"]; // Mint Green (Cubes and Cube Roots)
  if (chapterId === "c8-math-8") return ["#FF5C8D", "#C2185B"]; // Rose Pink for Comparing Quantities
  if (chapterId === "c8-math-9") return ["#8C9EFF", "#283593"]; // Indigo for Algebraic Expressions
  if (chapterId === "c8-math-10") return ["#FF5722", "#D84315"]; // Deep Orange for Mensuration
  if (chapterId === "c8-math-11") return ["#FDC830", "#F39C12"]; // Amber Gold for Exponents and Powers
  if (chapterId === "c8-math-12") return ["#1DB5A3", "#004D40"]; // Deep Sea Teal (Direct and Inverse Proportions)
  if (chapterId === "c8-math-13") return ["#CE7BE0", "#7B1FA2"]; // Amethyst Purple for Factorisation
  if (chapterId === "c8-math-14") return ["#5C9DFF", "#1565C0"]; // Cobalt Royal Blue (Introduction to Graphs)

  // Class 8 Social Science - History (8 Chapters)
  if (chapterId === "c8-hist-1") return ["#FF5722", "#D84315"]; // Sunset Coral
  if (chapterId === "c8-hist-2") return ["#2979FF", "#1565C0"]; // Royal Blue
  if (chapterId === "c8-hist-3") return ["#11998E", "#38EF7D"]; // Mint Emerald
  if (chapterId === "c8-hist-4") return ["#FDC830", "#F37335"]; // Golden Amber
  if (chapterId === "c8-hist-5") return ["#E53935", "#B71C1C"]; // Bold Crimson
  if (chapterId === "c8-hist-6") return ["#00C6FF", "#0072FF"]; // Electric Cyan
  if (chapterId === "c8-hist-7") return ["#A66BFF", "#4A00E0"]; // Violet Purple
  if (chapterId === "c8-hist-8") return ["#FF007F", "#C2185B"]; // Neon Rose

  // Class 8 Social Science - Geography (5 Chapters)
  if (chapterId === "c8-geo-1") return ["#43A047", "#1B5E20"]; // Emerald Green
  if (chapterId === "c8-geo-2") return ["#00C6FF", "#0072FF"]; // Sky Cyan
  if (chapterId === "c8-geo-3") return ["#FDC830", "#F57F17"]; // Golden Amber
  if (chapterId === "c8-geo-4") return ["#CE5BE0", "#6A1B9A"]; // Deep Royal Purple
  if (chapterId === "c8-geo-5") return ["#FF5722", "#E64A19"]; // Sunset Flame

  // Class 8 Social Science - Civics (10 Chapters)
  if (chapterId === "c8-civ-1") return ["#7B8CFF", "#1A237E"]; // Royal Navy
  if (chapterId === "c8-civ-2") return ["#00897B", "#004D40"]; // Deep Teal
  if (chapterId === "c8-civ-3") return ["#BA68C8", "#4A148C"]; // Royal Amethyst
  if (chapterId === "c8-civ-4") return ["#0288D1", "#01579B"]; // Electric Azure
  if (chapterId === "c8-civ-5") return ["#FF4F93", "#880E4F"]; // Crimson Magenta
  if (chapterId === "c8-civ-6") return ["#FB8C00", "#EF6C00"]; // Vibrant Tangerine
  if (chapterId === "c8-civ-7") return ["#FF5252", "#D32F2F"]; // Coral Red
  if (chapterId === "c8-civ-8") return ["#4CAF50", "#1B5E20"]; // Emerald Pine
  if (chapterId === "c8-civ-9") return ["#00ACC1", "#006064"]; // Aqua Marine
  if (chapterId === "c8-civ-10") return ["#E040FB", "#7B1FA2"]; // Neon Purple

  // Targeted theme color replacement for Class 7 Math Chapters 10-13
  if (chapterId === "c11-phy-1") return ["#FF512F", "#DD2476"];
  if (chapterId === "c11-phy-2") return ["#B388FF", "#7C4DFF"];
  if (chapterId === "c11-phy-3") return ["#FF8A65", "#FF3D00"];
  if (chapterId === "c11-phy-4") return ["#00c6ff", "#0072ff"];
  if (chapterId === "c11-phy-5") return ["#E07BF0", "#AB47BC"];
  if (chapterId === "c11-phy-6") return ["#FDC830", "#F39C12"];
  if (chapterId === "c11-phy-7") return ["#FF4D94", "#FF007F"];
  if (chapterId === "c11-phy-8") return ["#26C6DA", "#00838F"];
  if (chapterId === "c11-phy-9") return ["#42A5F5", "#1E88E5"];
  if (chapterId === "c11-phy-10") return ["#00E5FF", "#00838F"];
  if (chapterId === "c11-chem-1") return ["#66BB6A", "#388E3C"];
  if (chapterId === "c11-chem-2") return ["#26C6DA", "#00838F"];
  if (chapterId === "c11-chem-3") return ["#FF8A65", "#FF3D00"];
  if (chapterId === "c11-chem-4") return ["#5EE173", "#388E3C"];
  if (chapterId === "c11-chem-5") return ["#FF8A65", "#FF3D00"];
  if (chapterId === "c11-chem-6") return ["#E07BF0", "#7B1FA2"];
  if (chapterId === "c11-chem-7") return ["#FDC830", "#F39C12"];
  if (chapterId === "c11-chem-8") return ["#FF5CAB", "#C2185B"];
  if (chapterId === "c11-chem-9") return ["#29B6F6", "#0288D1"];
  if (chapterId === "c11-bot-1") return ["#00E676", "#11998e"];
  if (chapterId === "c11-bot-2") return ["#FF9100", "#FF3D00"];
  if (chapterId === "c11-bot-3") return ["#E040FB", "#7B1FA2"];
  if (chapterId === "c11-bot-4") return ["#00E5FF", "#00838F"];
  if (chapterId === "c11-zoo-1") return ["#FF3D00", "#DD2476"];
  if (chapterId === "c11-zoo-2") return ["#00B09B", "#96C93D"];
  if (chapterId === "c11-zoo-3") return ["#FF007F", "#C2185B"];
  if (chapterId === "c11-zoo-4") return ["#00B0FF", "#0072ff"];
  if (chapterId === "c12-bot-1") return ["#00E676", "#11998e"];
  if (chapterId === "c12-bot-2") return ["#FF9100", "#FF3D00"];
  if (chapterId === "c12-bot-3") return ["#E040FB", "#7B1FA2"];
  if (chapterId === "c12-bot-4") return ["#00E5FF", "#00838F"];
  if (chapterId === "c12-chem-1") return ["#FF4081", "#D81B60"];
  if (chapterId === "c12-chem-2") return ["#00E5FF", "#00838F"];
  if (chapterId === "c12-chem-3") return ["#FF5252", "#D32F2F"];
  if (chapterId === "c12-chem-4") return ["#00E676", "#00897B"];
  if (chapterId === "c12-chem-5") return ["#FF9100", "#FF5722"];
  if (chapterId === "c12-chem-6") return ["#5C9DFF", "#2979FF"];
  if (chapterId === "c12-chem-7") return ["#FF007F", "#C2185B"];
  if (chapterId === "c12-chem-8") return ["#FFD600", "#F57F17"];
  if (chapterId === "c12-chem-9") return ["#FF1744", "#C2185B"];
  if (chapterId === "c12-chem-10") return ["#00B0FF", "#0072FF"];
  if (chapterId === "c12-phy-1") return ["#FF6E54", "#DD2476"];
  if (chapterId === "c12-phy-2") return ["#FF9100", "#FF5722"];
  if (chapterId === "c12-phy-3") return ["#26D0B0", "#38EF7D"];
  if (chapterId === "c12-phy-4") return ["#00C6FF", "#0072FF"];
  if (chapterId === "c12-phy-5") return ["#00E5FF", "#0097A7"];
  if (chapterId === "c12-phy-6") return ["#FF5252", "#FF793F"];
  if (chapterId === "c12-phy-7") return ["#E040FB", "#7B1FA2"];
  if (chapterId === "c12-phy-8") return ["#FDC830", "#F57F17"];
  if (chapterId === "c12-phy-9") return ["#FF4FA3", "#FF4081"];
  if (chapterId === "c12-zoo-1") return ["#FF3D00", "#DD2476"];
  if (chapterId === "c12-zoo-2") return ["#7C4DFF", "#4A00E0"];
  if (chapterId === "c12-zoo-3") return ["#FF007F", "#C2185B"];
  if (chapterId === "c12-zoo-4") return ["#00B0FF", "#0072ff"];

  // Class 11 Education (8 Chapters - Vibrant Multi-Color Gradients)
  if (chapterId === "c11-edu-1") return ["#FF512F", "#DD2476"]; // Sunset Coral
  if (chapterId === "c11-edu-2") return ["#00C6FF", "#0072FF"]; // Electric Cyan
  if (chapterId === "c11-edu-3") return ["#26C6B6", "#38EF7D"]; // Mint Emerald
  if (chapterId === "c11-edu-4") return ["#B57BFF", "#8E2DE2"]; // Violet Purple
  if (chapterId === "c11-edu-5") return ["#FF8A65", "#FF3D00"]; // Deep Orange
  if (chapterId === "c11-edu-6") return ["#FDC830", "#F39C12"]; // Golden Amber
  if (chapterId === "c11-edu-7") return ["#FF5CAB", "#C2185B"]; // Neon Rose
  if (chapterId === "c11-edu-8") return ["#29B6F6", "#0288D1"]; // Sky Royal Blue

  // Class 12 Education (8 Chapters - Vibrant Multi-Color Gradients)
  if (chapterId === "c12-edu-1") return ["#FF512F", "#DD2476"]; // Sunset Coral
  if (chapterId === "c12-edu-2") return ["#00C6FF", "#0072FF"]; // Electric Cyan
  if (chapterId === "c12-edu-3") return ["#26C6B6", "#38EF7D"]; // Mint Emerald
  if (chapterId === "c12-edu-4") return ["#B57BFF", "#4A00E0"]; // Violet Purple
  if (chapterId === "c12-edu-5") return ["#FF8A65", "#FF3D00"]; // Deep Orange
  if (chapterId === "c12-edu-6") return ["#FDC830", "#F39C12"]; // Golden Amber
  if (chapterId === "c12-edu-7") return ["#FF5CAB", "#C2185B"]; // Neon Rose
  if (chapterId === "c12-edu-8") return ["#29B6F6", "#0288D1"]; // Sky Royal Blue

  // Class 12 Political Science (15 Chapters - Vibrant Two-Stop Gradients)
  if (chapterId === "c12-pol-1") return ["#FF512F", "#DD2476"]; // Sunset Crimson
  if (chapterId === "c12-pol-2") return ["#00C6FF", "#0072FF"]; // Ocean Cyan
  if (chapterId === "c12-pol-3") return ["#26C6B6", "#38EF7D"]; // Mint Teal
  if (chapterId === "c12-pol-4") return ["#B57BFF", "#4A00E0"]; // Royal Violet
  if (chapterId === "c12-pol-5") return ["#FF8A65", "#FF5722"]; // Bronze Coral
  if (chapterId === "c12-pol-6") return ["#FDC830", "#F37335"]; // Golden Amber
  if (chapterId === "c12-pol-7") return ["#00E676", "#00B0FF"]; // Emerald Cyan
  if (chapterId === "c12-pol-8") return ["#FF6D00", "#FFAB00"]; // Saffron Flame
  if (chapterId === "c12-pol-9") return ["#64A0FF", "#1565C0"]; // Cobalt Electric
  if (chapterId === "c12-pol-10") return ["#00BFA5", "#00E5FF"]; // Deep Aqua
  if (chapterId === "c12-pol-11") return ["#E040FB", "#8E24AA"]; // Neon Amethyst
  if (chapterId === "c12-pol-12") return ["#FF5CAB", "#E91E63"]; // Rose Fuchsia
  if (chapterId === "c12-pol-13") return ["#FF5252", "#B71C1C"]; // Bold Crimson
  if (chapterId === "c12-pol-14") return ["#A78BFF", "#536DFE"]; // Deep Indigo
  if (chapterId === "c12-pol-15") return ["#00C853", "#64DD17"]; // Vibrant Green

  // Class 12 Mathematics (13 Chapters - Curated High Contrast Two-Stop Gradients)
  if (chapterId === "c12-math-1") return ["#FF512F", "#DD2476"]; // Relations and Functions
  if (chapterId === "c12-math-2") return ["#00C6FF", "#0072FF"]; // Inverse Trigonometric Functions
  if (chapterId === "c12-math-3") return ["#B388FF", "#7C4DFF"]; // Matrices
  if (chapterId === "c12-math-4") return ["#FF9100", "#FF3D00"]; // Determinants
  if (chapterId === "c12-math-5") return ["#00E676", "#00B0FF"]; // Continuity and Differentiability
  if (chapterId === "c12-math-6") return ["#FF4D94", "#E91E63"]; // Application of Derivatives
  if (chapterId === "c12-math-7") return ["#5B9BFF", "#1565C0"]; // Integrals
  if (chapterId === "c12-math-8") return ["#FFD600", "#F37335"]; // Application of Integrals
  if (chapterId === "c12-math-9") return ["#E040FB", "#8E24AA"]; // Differential Equations
  if (chapterId === "c12-math-10") return ["#00E5FF", "#00838F"]; // Vector Algebra
  if (chapterId === "c12-math-11") return ["#FF7043", "#DD2476"]; // Three Dimensional Geometry
  if (chapterId === "c12-math-12") return ["#00B0FF", "#0072FF"]; // Linear Programming
  if (chapterId === "c12-math-13") return ["#2DD4BF", "#0F766E"]; // Probability

  // Class 11 Mathematics (14 Chapters - Curated High Contrast Two-Stop Gradients)
  if (chapterId === "c11-math-1") return ["#FF512F", "#DD2476"]; // Sets
  if (chapterId === "c11-math-2") return ["#00C6FF", "#0072FF"]; // Relations and Functions
  if (chapterId === "c11-math-3") return ["#9D7BFF", "#6C63FF"]; // Trigonometric Functions
  if (chapterId === "c11-math-4") return ["#FF9100", "#FF3D00"]; // Complex Numbers and Quadratic Equations
  if (chapterId === "c11-math-5") return ["#00E676", "#00B0FF"]; // Linear Inequalities
  if (chapterId === "c11-math-6") return ["#FF55A8", "#E91E63"]; // Permutations and Combinations
  if (chapterId === "c11-math-7") return ["#5C9DFF", "#2979FF"]; // Binomial Theorem
  if (chapterId === "c11-math-8") return ["#FDC830", "#F37335"]; // Sequences and Series
  if (chapterId === "c11-math-9") return ["#E879F9", "#C026D3"]; // Straight Lines
  if (chapterId === "c11-math-10") return ["#00E5FF", "#00838F"]; // Conic Sections
  if (chapterId === "c11-math-11") return ["#FF7A4D", "#FF3D00"]; // Introduction to Three Dimensional Geometry
  if (chapterId === "c11-math-12") return ["#38BDFF", "#0072FF"]; // Limits and Derivatives
  if (chapterId === "c11-math-13") return ["#2DD4BF", "#11998E"]; // Statistics
  if (chapterId === "c11-math-14") return ["#C084FC", "#8E2DE2"]; // Probability


  // Class 11 Political Science (18 Chapters - Vibrant Two-Stop Gradients)
  if (chapterId === "c11-pol-1") return ["#FF512F", "#DD2476"]; // Sunset Crimson
  if (chapterId === "c11-pol-2") return ["#00C6FF", "#0072FF"]; // Ocean Cyan
  if (chapterId === "c11-pol-3") return ["#26C6B6", "#38EF7D"]; // Mint Teal
  if (chapterId === "c11-pol-4") return ["#B57BFF", "#8E2DE2"]; // Royal Violet
  if (chapterId === "c11-pol-5") return ["#FF8A65", "#FF5722"]; // Coral Flame
  if (chapterId === "c11-pol-6") return ["#FDC830", "#F37335"]; // Amber Sunburst
  if (chapterId === "c11-pol-7") return ["#00E676", "#00B0FF"]; // Neon Spring
  if (chapterId === "c11-pol-8") return ["#FF6D00", "#FFAB00"]; // Tangerine Flame
  if (chapterId === "c11-pol-9") return ["#64A0FF", "#1565C0"]; // Cobalt Royal
  if (chapterId === "c11-pol-10") return ["#00BFA5", "#00E5FF"]; // Deep Aqua
  if (chapterId === "c11-pol-11") return ["#E040FB", "#8E24AA"]; // Neon Amethyst
  if (chapterId === "c11-pol-12") return ["#FF5CAB", "#E91E63"]; // Rose Fuchsia
  if (chapterId === "c11-pol-13") return ["#FF5252", "#B71C1C"]; // Bold Crimson
  if (chapterId === "c11-pol-14") return ["#A78BFF", "#536DFE"]; // Deep Indigo
  if (chapterId === "c11-pol-15") return ["#00C853", "#64DD17"]; // Vibrant Green
  if (chapterId === "c11-pol-16") return ["#FFAB00", "#FF6D00"]; // Golden Honey
  if (chapterId === "c11-pol-17") return ["#00E5FF", "#0091EA"]; // Electric Azure
  if (chapterId === "c11-pol-18") return ["#FF5C8D", "#C2185B"]; // Pink Ruby

  if (chapterId === "c7-math-10") return JiguuColors.gradients.gold;
  if (chapterId === "c7-math-11") return JiguuColors.gradients.pink;
  if (chapterId === "c7-math-12") return JiguuColors.gradients.teal;
  if (chapterId === "c7-math-13") return JiguuColors.gradients.magenta;

  const gradientList = Object.values(JiguuColors.gradients) as string[][];

  // Deterministic mapping for consistency between list and screen
  if (chapterId.startsWith("ch") || chapterId.match(/^c[789]-math/)) {
    const numStr = chapterId.startsWith("ch")
      ? chapterId.replace("ch", "")
      : chapterId.split("-").pop() || "1";
    const num = parseInt(numStr);
    return gradientList[(num - 1) % gradientList.length];
  }

  if (chapterId.startsWith("sci-phy")) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    // Physics is Deep Orange / Orange / Pink themed
    const physicsGradients = [
      gradientList[7],
      gradientList[0],
      gradientList[1],
    ];
    return physicsGradients[(num - 1) % physicsGradients.length];
  }

  if (chapterId.startsWith("sci-chem")) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    // Chemistry is Purple / Indigo / Pink themed
    const chemGradients = [gradientList[2], gradientList[6], gradientList[1]];
    return chemGradients[(num - 1) % chemGradients.length];
  }

  if (chapterId.startsWith("sci-bio")) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    // Biology is Green / Teal / Blue themed
    const bioGradients = [
      gradientList[4],
      gradientList[5],
      gradientList[18] ? gradientList[18] : gradientList[3],
    ];
    return bioGradients[(num - 1) % bioGradients.length];
  }

  if (chapterId.match(/^c[789]-sci-phy/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const physicsGradients = [
      gradientList[7],
      gradientList[0],
      gradientList[1],
    ];
    return physicsGradients[(num - 1) % physicsGradients.length];
  }

  if (chapterId.match(/^c[789]-sci-chem/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const chemGradients = [gradientList[2], gradientList[6], gradientList[1]];
    return chemGradients[(num - 1) % chemGradients.length];
  }

  if (chapterId.match(/^c[789]-sci-bio/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const bioGradients = [
      gradientList[4],
      gradientList[5],
      gradientList[18] ? gradientList[18] : gradientList[3],
    ];
    return bioGradients[(num - 1) % bioGradients.length];
  }

  if (chapterId.match(/^sst-his/) || chapterId.match(/^c[789]-hist/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const histPool = [
      JiguuColors.gradients.deepOrange,
      JiguuColors.gradients.indigo,
      JiguuColors.gradients.purple,
      JiguuColors.gradients.gold,
      JiguuColors.gradients.teal,
      JiguuColors.gradients.rose,
      JiguuColors.gradients.violet,
      JiguuColors.gradients.orange,
    ];
    return histPool[(num - 1) % histPool.length] as string[];
  }

  if (chapterId.match(/^sst-geo/) || chapterId.match(/^c[789]-geo/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const geoPool = [
      JiguuColors.gradients.green,
      JiguuColors.gradients.teal,
      JiguuColors.gradients.brightBlue,
      JiguuColors.gradients.mint,
      JiguuColors.gradients.gold,
      JiguuColors.gradients.sky,
      JiguuColors.gradients.deepOrange,
    ];
    return geoPool[(num - 1) % geoPool.length] as string[];
  }

  if (chapterId.match(/^sst-civ/) || chapterId.match(/^c[789]-civ/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const civPool = [
      JiguuColors.gradients.purple,
      JiguuColors.gradients.indigo,
      JiguuColors.gradients.blue,
      JiguuColors.gradients.violet,
      JiguuColors.gradients.magenta,
      JiguuColors.gradients.brightBlue,
    ];
    return civPool[(num - 1) % civPool.length] as string[];
  }

  if (chapterId.match(/^sst-eco/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const ecoPool = [
      JiguuColors.gradients.gold,
      JiguuColors.gradients.pinkOrange,
      JiguuColors.gradients.orange,
      JiguuColors.gradients.deepOrange,
      JiguuColors.gradients.violet,
    ];
    return ecoPool[(num - 1) % ecoPool.length] as string[];
  }

  if (chapterId.match(/^c1[12]-edu-\d+$/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const eduGradients = [
      ["#FF512F", "#DD2476"], // Ch 1 Sunset Coral (#FF512F)
      ["#00C6FF", "#0072FF"], // Ch 2 Electric Cyan (#00C6FF)
      ["#11998E", "#38EF7D"], // Ch 3 Mint Emerald (#11998E)
      ["#8E2DE2", "#4A00E0"], // Ch 4 Violet Purple (#8E2DE2)
      ["#FF8A65", "#FF3D00"], // Ch 5 Deep Orange (#FF8A65)
      ["#FDC830", "#F37335"], // Ch 6 Golden Amber (#FDC830)
      ["#FF007F", "#7928CA"], // Ch 7 Neon Rose (#FF007F)
      ["#29B6F6", "#0288D1"], // Ch 8 Sky Royal Blue (#29B6F6)
    ];
    return eduGradients[(num - 1) % eduGradients.length];
  }

  if (chapterId.match(/^c1[12]-(phy|chem|zoo|bot)-\d+$/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    const multiColorPool = [
      ["#FF512F", "#DD2476"], // Coral Red
      ["#FF9100", "#FF5722"], // Electric Amber
      ["#00b09b", "#96c93d"], // Mint Teal
      ["#11998e", "#38ef7d"], // Emerald
      ["#00c6ff", "#0072ff"], // Bright Blue
      ["#FF8A65", "#FF3D00"], // Deep Orange
      ["#AB47BC", "#7B1FA2"], // Deep Magenta
      ["#FDC830", "#F37335"], // Gold Amber
      ["#FF007F", "#7928CA"], // Neon Rose
    ];
    return multiColorPool[(num - 1) % multiColorPool.length];
  }

  if (chapterId.match(/^c[789]-sci-\d+$/)) {
    const num = parseInt(chapterId.split("-").pop() || "1");
    // Science chapters get a variety of gradients
    const sciGradients = [
      gradientList[2], // Purple
      gradientList[4], // Green
      gradientList[7], // Orange
      gradientList[0], // Pink
      gradientList[6], // Indigo
      gradientList[5], // Teal
    ];
    return sciGradients[(num - 1) % sciGradients.length];
  }

  if (chapterId.startsWith("c11-eng-")) {
    const engGradients: Record<string, string[]> = {
      "c11-eng-h1": ["#FF4F8B", "#D81B60"], // Deep Rose (The Portrait of a Lady)
      "c11-eng-h2": ["#C77DFF", "#8E24AA"], // Purple (A Photograph)
      "c11-eng-h3": ["#2196F3", "#1976D2"], // Ocean Blue (We're Not Afraid to Die)
      "c11-eng-h4": ["#FF9800", "#F57C00"], // Egyptian Gold (Discovering Tut)
      "c11-eng-h5": ["#FBC02D", "#F57F17"], // Yellow/Gold (The Laburnum Top)
      "c11-eng-h6": ["#00BCD4", "#0097A7"], // Rain Cyan (The Voice of the Rain)
      "c11-eng-h7": ["#4CAF50", "#388E3C"], // Green Movement (The Ailing Planet)
      "c11-eng-h8": ["#E040FB", "#AA00FF"], // Nostalgic Magenta (Childhood)
      "c11-eng-h9": ["#8C9BFF", "#3F51B5"], // History Indigo (The Adventure)
      "c11-eng-h10": ["#D7A98C", "#8D6E63"], // Mountain Silk (Silk Road)
      "c11-eng-h11": ["#FF5722", "#E64A19"], // Deep Sunset (Father to Son)
      "c11-eng-s1": ["#00B0FF", "#0091EA"], // Electric Azure (Summer of Beautiful White Horse)
      "c11-eng-s2": ["#A594FF", "#651FFF"], // Deep Violet (The Address)
      "c11-eng-s3": ["#FF4081", "#F50057"], // Playful Pink (Mother's Day)
      "c11-eng-s4": ["#00E676", "#00C853"], // Medical Life Green (Birth)
      "c11-eng-s5": ["#FFAB00", "#FF6D00"], // Satirical Amber (The Tale of Melon City)
      "c11-eng-w1": ["#FF512F", "#DD2476"], // Note-making
      "c11-eng-w2": ["#00C6FF", "#0072FF"], // Notice & Poster
      "c11-eng-w3": ["#26C2B5", "#11998E"], // Letters
      "c11-eng-w4": ["#B78CFF", "#8E2DE2"], // Email
      "c11-eng-w5": ["#FF8A65", "#FF3D00"], // Article & Speech
      "c11-eng-w6": ["#FDC830", "#F37335"], // Grammar Toolkit
    };
    if (engGradients[chapterId]) return engGradients[chapterId];
  }

  if (chapterId.startsWith("c12-eng-")) {
    const eng12Gradients: Record<string, string[]> = {
      // Flamingo
      "c12-eng-f1": ["#FF512F", "#DD2476"], // The Last Lesson
      "c12-eng-f2": ["#00C6FF", "#0072FF"], // Lost Spring
      "c12-eng-f3": ["#1ABFAF", "#11998E"], // Deep Water
      "c12-eng-f4": ["#B388FF", "#7C4DFF"], // The Rattrap
      "c12-eng-f5": ["#FF8A65", "#FF3D00"], // Indigo
      "c12-eng-f6": ["#FDC830", "#F37335"], // Poets and Pancakes
      "c12-eng-f7": ["#FF4F9A", "#7928CA"], // The Interview
      "c12-eng-f8": ["#29B6F6", "#0288D1"], // Going Places
      "c12-eng-f9": ["#E040FB", "#AA00FF"], // My Mother at Sixty-six
      "c12-eng-f10": ["#00E5FF", "#00B0FF"], // Keeping Quiet
      "c12-eng-f11": ["#00E676", "#00C853"], // A Thing of Beauty
      "c12-eng-f12": ["#FF9100", "#FF5722"], // A Roadside Stand
      "c12-eng-f13": ["#FF5252", "#D32F2F"], // Aunt Jennifer's Tigers
      // Vistas
      "c12-eng-v1": ["#00B0FF", "#0091EA"], // The Third Level
      "c12-eng-v2": ["#FF6D00", "#E65100"], // The Tiger King
      "c12-eng-v3": ["#26C6DA", "#00838F"], // Journey to The End of the Earth
      "c12-eng-v4": ["#FF4D6D", "#B71C1C"], // The Enemy
      "c12-eng-v5": ["#CE7BE0", "#7B1FA2"], // On the Face of It
      "c12-eng-v6": ["#64DD17", "#33691E"], // Memories of Childhood
      // Writing & Grammar
      "c12-eng-w1": ["#FF512F", "#DD2476"], // Note-Making
      "c12-eng-w2": ["#00C6FF", "#0072FF"], // Ads & Invitations
      "c12-eng-w3": ["#1ABFAF", "#11998E"], // Letters
      "c12-eng-w4": ["#B388FF", "#7C4DFF"], // Resume & Cover Letter
      "c12-eng-w5": ["#FF8A65", "#FF3D00"], // Article & Debate
      "c12-eng-w6": ["#FDC830", "#F37335"], // Grammar Toolkit
    };
    if (eng12Gradients[chapterId]) return eng12Gradients[chapterId];
  }

  return JiguuColors.primaryGradient;
}

export function getChapter(chapterId: string): Chapter | undefined {
  const mathChapter = class10Chapters.find((ch) => ch.id === chapterId);
  if (mathChapter) return mathChapter;

  for (const subject of Object.values(otherSubjectsData)) {
    for (const topicChapters of Object.values(subject)) {
      const found = topicChapters.find((ch) => ch.id === chapterId);
      if (found) return found;
    }
  }
  return undefined;
}
