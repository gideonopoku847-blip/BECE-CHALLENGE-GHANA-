import { Subject } from "./questions";

export type SectionBType = "essay" | "letter" | "structured" | "comprehension";

export interface MarkingPoint {
  point: string;
  marks: number;
}

export interface SectionBPart {
  part: string;
  question: string;
  marks: number;
  hint?: string;
  modelAnswer: string;
  markingPoints?: MarkingPoint[];
}

export interface SectionBQuestion {
  id: string;
  subject: Subject;
  type: SectionBType;
  title: string;
  instructions: string;
  passage?: string;
  parts: SectionBPart[];
  totalMarks: number;
  timeAllowed: number;
  year?: number;
  topic?: string;
}

export const SECTION_B_QUESTIONS: SectionBQuestion[] = [

  // ===================== MATHEMATICS =====================

  {
    id: "sb-m1",
    subject: "mathematics",
    type: "structured",
    title: "Profit, Loss & Percentages",
    topic: "Business Maths",
    instructions: "A trader bought 60 mangoes at GH₵ 1.50 each and sold 45 of them at GH₵ 2.20 each. The remaining mangoes were sold at GH₵ 1.00 each. Answer all parts.",
    totalMarks: 12,
    timeAllowed: 20,
    parts: [
      {
        part: "a",
        question: "Calculate the total cost price of the 60 mangoes.",
        marks: 2,
        hint: "Cost Price = Number of items × Price each",
        modelAnswer: "Cost Price = 60 × GH₵ 1.50 = GH₵ 90.00",
        markingPoints: [
          { point: "Correct multiplication: 60 × 1.50", marks: 1 },
          { point: "Correct answer: GH₵ 90.00", marks: 1 },
        ],
      },
      {
        part: "b",
        question: "Calculate the total selling price of all the mangoes.",
        marks: 4,
        hint: "Calculate selling price for each group separately",
        modelAnswer: "Selling price of 45 mangoes = 45 × GH₵ 2.20 = GH₵ 99.00\nRemaining mangoes = 60 − 45 = 15\nSelling price of 15 mangoes = 15 × GH₵ 1.00 = GH₵ 15.00\nTotal selling price = GH₵ 99.00 + GH₵ 15.00 = GH₵ 114.00",
        markingPoints: [
          { point: "45 × 2.20 = GH₵ 99.00", marks: 1 },
          { point: "15 remaining mangoes identified", marks: 1 },
          { point: "15 × 1.00 = GH₵ 15.00", marks: 1 },
          { point: "Total SP = GH₵ 114.00", marks: 1 },
        ],
      },
      {
        part: "c",
        question: "Calculate the profit made and express it as a percentage of the cost price. Give your answer to 1 decimal place.",
        marks: 4,
        hint: "Profit% = (Profit / Cost Price) × 100",
        modelAnswer: "Profit = SP − CP = GH₵ 114.00 − GH₵ 90.00 = GH₵ 24.00\nProfit% = (24 / 90) × 100 = 26.7% (to 1 d.p.)",
        markingPoints: [
          { point: "Profit = 114 − 90 = GH₵ 24.00", marks: 1 },
          { point: "Profit% formula stated or implied", marks: 1 },
          { point: "(24/90) × 100 = 26.666…", marks: 1 },
          { point: "Rounded to 26.7%", marks: 1 },
        ],
      },
      {
        part: "d",
        question: "If the trader had sold all 60 mangoes at GH₵ 2.20, what would the profit percentage have been? Comment on the difference.",
        marks: 2,
        hint: "Calculate new SP then new profit %",
        modelAnswer: "New SP = 60 × 2.20 = GH₵ 132.00\nNew Profit = 132 − 90 = GH₵ 42.00\nNew Profit% = (42/90) × 100 = 46.7%\nDifference: 46.7% − 26.7% = 20.0% more profit. Selling all at the higher price significantly increases profitability.",
        markingPoints: [
          { point: "New SP = GH₵ 132.00 and profit% = 46.7%", marks: 1 },
          { point: "Correct comparison and comment", marks: 1 },
        ],
      },
    ],
  },

  {
    id: "sb-m2",
    subject: "mathematics",
    type: "structured",
    title: "Geometry & Mensuration",
    topic: "Shapes and Measurements",
    instructions: "The diagram shows a composite shape made of a rectangle and a semi-circle. The rectangle has length 14 cm and width 8 cm. The semi-circle sits on one of the shorter sides of the rectangle. Use π = 22/7.",
    totalMarks: 10,
    timeAllowed: 18,
    parts: [
      {
        part: "a",
        question: "Calculate the area of the rectangle.",
        marks: 2,
        modelAnswer: "Area of rectangle = length × width = 14 × 8 = 112 cm²",
        markingPoints: [
          { point: "Correct formula A = l × w", marks: 1 },
          { point: "Answer: 112 cm²", marks: 1 },
        ],
      },
      {
        part: "b",
        question: "The semi-circle has a diameter equal to the width of the rectangle. Calculate the area of the semi-circle.",
        marks: 3,
        hint: "Radius = diameter ÷ 2. Area of semi-circle = ½πr²",
        modelAnswer: "Diameter = 8 cm, so radius = 4 cm\nArea of full circle = πr² = (22/7) × 4² = (22/7) × 16 = 352/7 = 50.28 cm²\nArea of semi-circle = 50.28 ÷ 2 = 25.14 cm²\nAlternatively: ½ × (22/7) × 16 = 176/7 ≈ 25.14 cm²",
        markingPoints: [
          { point: "Radius = 4 cm identified", marks: 1 },
          { point: "½πr² formula applied", marks: 1 },
          { point: "Answer: 25.14 cm² (accept 176/7)", marks: 1 },
        ],
      },
      {
        part: "c",
        question: "Calculate the total area of the composite shape.",
        marks: 1,
        modelAnswer: "Total area = 112 + 25.14 = 137.14 cm²",
        markingPoints: [{ point: "137.14 cm² (follow through from (a) and (b))", marks: 1 }],
      },
      {
        part: "d",
        question: "Calculate the perimeter of the composite shape. (The perimeter includes both lengths of the rectangle, one width, and the curved edge of the semi-circle.)",
        marks: 4,
        hint: "Perimeter = 2 lengths + 1 width + semicircle arc (πd/2)",
        modelAnswer: "Two lengths = 2 × 14 = 28 cm\nOne width = 8 cm\nArc of semi-circle = πd/2 = (22/7) × 8/2 = (22/7) × 4 = 88/7 = 12.57 cm\nPerimeter = 28 + 8 + 12.57 = 48.57 cm",
        markingPoints: [
          { point: "2 lengths = 28 cm", marks: 1 },
          { point: "1 width = 8 cm", marks: 1 },
          { point: "Arc = πd/2 = 12.57 cm", marks: 1 },
          { point: "Total = 48.57 cm", marks: 1 },
        ],
      },
    ],
  },

  {
    id: "sb-m3",
    subject: "mathematics",
    type: "structured",
    title: "Statistics: Frequency Distribution",
    topic: "Data Handling",
    instructions: "The marks scored by 20 students in a Mathematics test are: 45, 62, 70, 55, 48, 70, 62, 80, 55, 45, 70, 62, 55, 80, 48, 62, 70, 55, 45, 80. Answer all parts below.",
    totalMarks: 12,
    timeAllowed: 20,
    parts: [
      {
        part: "a",
        question: "Construct a frequency distribution table for the data, including a Tally column.",
        marks: 4,
        modelAnswer: "Mark | Tally | Frequency\n45   | |||   | 3\n48   | ||    | 2\n55   | ||||  | 4\n62   | ||||  | 4\n70   | ||||  | 4\n80   | |||   | 3\nTotal              | 20",
        markingPoints: [
          { point: "All 6 distinct values listed", marks: 1 },
          { point: "Correct tallies", marks: 1 },
          { point: "Correct frequencies (all 6)", marks: 1 },
          { point: "Total = 20", marks: 1 },
        ],
      },
      {
        part: "b",
        question: "Calculate the mean mark.",
        marks: 3,
        hint: "Mean = Sum of (mark × frequency) ÷ Total frequency",
        modelAnswer: "Sum = (45×3) + (48×2) + (55×4) + (62×4) + (70×4) + (80×3)\n= 135 + 96 + 220 + 248 + 280 + 240 = 1219\nMean = 1219 ÷ 20 = 60.95",
        markingPoints: [
          { point: "Correct sum of fx values: 1219", marks: 1 },
          { point: "Divides by 20", marks: 1 },
          { point: "Mean = 60.95", marks: 1 },
        ],
      },
      {
        part: "c",
        question: "Find the modal mark and the median mark.",
        marks: 3,
        hint: "Mode = most frequent value. Median = middle value when data is ordered.",
        modelAnswer: "Modal mark = 55, 62, or 70 (all appear 4 times — tri-modal). Accept any one or all three.\nOrdered data: 45,45,45, 48,48, 55,55,55,55, 62,62,62,62, 70,70,70,70, 80,80,80\nMedian = average of 10th and 11th values = (62 + 62)/2 = 62",
        markingPoints: [
          { point: "Mode: 55, 62, or 70 (tri-modal)", marks: 1 },
          { point: "Correct ordering / identification of 10th and 11th values", marks: 1 },
          { point: "Median = 62", marks: 1 },
        ],
      },
      {
        part: "d",
        question: "What percentage of students scored 62 or above?",
        marks: 2,
        modelAnswer: "Students scoring 62 or above: 62(×4) + 70(×4) + 80(×3) = 4+4+3 = 11 students\nPercentage = (11/20) × 100 = 55%",
        markingPoints: [
          { point: "11 students identified", marks: 1 },
          { point: "55%", marks: 1 },
        ],
      },
    ],
  },

  // ===================== ENGLISH LANGUAGE =====================

  {
    id: "sb-e1",
    subject: "english",
    type: "letter",
    title: "Formal Letter Writing",
    topic: "Letter Writing",
    instructions: "Write a formal letter in about 200–250 words. Use the standard letter format. You will be assessed on content, organization, language, and mechanics.",
    parts: [
      {
        part: "a",
        question: "You are Ama Mensah, a student at Accra New Town JHS. Write a formal letter to the District Education Officer, P.O. Box 45, Accra, complaining about the poor condition of your school library and requesting assistance to improve it. Include specific problems and solutions.",
        marks: 20,
        hint: "Include: heading/address, date, salutation, introduction, body (problems + solutions), conclusion, sign-off. Use formal language throughout.",
        modelAnswer: `Ama Mensah
Accra New Town JHS
P.O. Box 12
Accra
4th July, 2024

The District Education Officer
P.O. Box 45
Accra

Dear Sir/Madam,

RE: POOR CONDITION OF SCHOOL LIBRARY

I am writing on behalf of the students of Accra New Town Junior High School to bring to your attention the deplorable state of our school library, which urgently requires improvement.

Currently, our library faces several serious problems. First, the building has a leaking roof that damages books during the rainy season. Second, the bookshelves are broken and cannot hold books properly. Furthermore, the book collection is outdated — most texts were published over twenty years ago and do not reflect the current BECE syllabus. Finally, there is no electricity supply, making the library unusable in the evenings.

We therefore humbly request your intervention in the following ways: repair the roof and replace the broken shelves; provide new and updated textbooks covering all core subjects; and connect the library to the school's electricity supply.

We believe these improvements will greatly enhance academic performance in our school. We look forward to your prompt attention to this matter.

Yours faithfully,
Ama Mensah
(Student Representative)`,
        markingPoints: [
          { point: "Correct letter format (heading, date, address, salutation, sign-off)", marks: 4 },
          { point: "Clear introduction stating purpose", marks: 2 },
          { point: "At least 2 specific problems described clearly", marks: 4 },
          { point: "At least 2 specific solutions proposed", marks: 4 },
          { point: "Formal language used throughout", marks: 3 },
          { point: "Correct spelling and punctuation (max 1 error)", marks: 3 },
        ],
      },
    ],
    totalMarks: 20,
    timeAllowed: 40,
  },

  {
    id: "sb-e2",
    subject: "english",
    type: "essay",
    title: "Narrative Essay",
    topic: "Essay Writing",
    instructions: "Write a well-organized essay of about 200–250 words. You will be assessed on content, organization, expression, and mechanics.",
    parts: [
      {
        part: "a",
        question: "Write a narrative essay about a day when something unexpected happened to you that taught you an important lesson.",
        marks: 20,
        hint: "Use first person (I). Include: beginning (setting the scene), middle (the unexpected event), end (the lesson learned). Use vivid descriptions and proper paragraphing.",
        modelAnswer: `The Day I Nearly Lost My Father's Trust

It was a bright Saturday morning when I decided to borrow my father's bicycle without his permission. I was twelve years old and felt certain I could ride it safely to my friend Kwame's house just three streets away.

However, as I turned the corner near the market, I failed to notice a pothole and lost control of the bicycle. I crashed into a mango tree, bending the front wheel and scraping my knee badly. A kind market woman helped me up and offered to call my father. My heart sank as I imagined his reaction.

When my father arrived, I expected anger. Instead, he crouched down, checked my injury first, and then asked me calmly why I had not simply asked for permission. I could not answer. He explained that it was not the bicycle he was worried about, but my safety, and that borrowing without asking showed disrespect and poor judgment.

That afternoon, as we straightened the wheel together, I apologized sincerely and promised never to take anything without permission again. From that day forward, I understood that responsibility and respect go hand in hand. An honest conversation always achieves more than a careless shortcut.`,
        markingPoints: [
          { point: "Clear narrative structure (beginning, middle, end)", marks: 4 },
          { point: "Unexpected event clearly described", marks: 4 },
          { point: "Lesson stated explicitly and believably", marks: 4 },
          { point: "Vivid, engaging language and varied sentence structure", marks: 4 },
          { point: "Correct grammar, spelling, and punctuation", marks: 4 },
        ],
      },
    ],
    totalMarks: 20,
    timeAllowed: 40,
  },

  {
    id: "sb-e3",
    subject: "english",
    type: "comprehension",
    title: "Reading Comprehension",
    topic: "Comprehension Skills",
    instructions: "Read the following passage carefully and answer all questions that follow.",
    passage: `Water is life. This simple statement captures one of the most important truths about our planet. Every living organism — from the smallest bacterium to the largest elephant — depends on water to survive. Without water, life as we know it would be impossible.

In Ghana, access to clean water remains a significant challenge in many communities, particularly in rural areas. Thousands of people, mostly women and children, walk several kilometres each day to fetch water from streams, rivers, or communal standpipes. This water is often contaminated with harmful bacteria and parasites, leading to diseases such as cholera, typhoid, and diarrhoea — all of which are preventable with access to safe, clean water.

The government, working alongside non-governmental organisations (NGOs), has made progress in extending pipe-borne water to more communities. However, the pace of change must accelerate if Ghana is to meet its commitment to the Sustainable Development Goals (SDGs), which include ensuring access to clean water and sanitation for all by 2030.

As individuals, we also have a role to play. We can conserve water by fixing leaking taps, using water wisely, and not polluting our streams and rivers. Schools and communities can educate the young generation about the value of water and the dangers of its misuse.

Water is not a luxury — it is a basic human right. Every Ghanaian deserves access to safe, clean water, and it is our collective responsibility to make this a reality.`,
    parts: [
      {
        part: "a",
        question: "What does the writer mean by the statement 'Water is life'? (2 marks)",
        marks: 2,
        modelAnswer: "The writer means that water is essential for all living things to survive. Without water, no organism — plant, animal, or human — can exist. Water is therefore as fundamental to life as life itself.",
        markingPoints: [
          { point: "Water is essential/necessary for all living things", marks: 1 },
          { point: "Without it life cannot exist / it is fundamental", marks: 1 },
        ],
      },
      {
        part: "b",
        question: "Mention THREE diseases caused by drinking contaminated water, as stated in the passage. (3 marks)",
        marks: 3,
        modelAnswer: "According to the passage, the three diseases caused by contaminated water are:\n1. Cholera\n2. Typhoid\n3. Diarrhoea",
        markingPoints: [
          { point: "Cholera", marks: 1 },
          { point: "Typhoid", marks: 1 },
          { point: "Diarrhoea", marks: 1 },
        ],
      },
      {
        part: "c",
        question: "According to the passage, what has the government done to address the water problem? (2 marks)",
        marks: 2,
        modelAnswer: "According to the passage, the government has worked alongside NGOs (non-governmental organisations) to extend pipe-borne water to more communities.",
        markingPoints: [
          { point: "Working with NGOs", marks: 1 },
          { point: "Extending pipe-borne water to more communities", marks: 1 },
        ],
      },
      {
        part: "d",
        question: "State TWO ways individuals can help conserve water, as mentioned in the passage. (2 marks)",
        marks: 2,
        modelAnswer: "According to the passage, individuals can:\n1. Fix leaking taps\n2. Use water wisely (not wastefully)\n(Also acceptable: not polluting streams and rivers)",
        markingPoints: [
          { point: "First correct way (e.g. fixing leaking taps)", marks: 1 },
          { point: "Second correct way (e.g. using water wisely / not polluting)", marks: 1 },
        ],
      },
      {
        part: "e",
        question: "Find a word or phrase in the passage that means the same as 'to speed up'. (1 mark)",
        marks: 1,
        modelAnswer: "The word/phrase is 'accelerate'.",
        markingPoints: [{ point: "'accelerate'", marks: 1 }],
      },
      {
        part: "f",
        question: "What is the writer's main message in this passage? Use evidence from the passage to support your answer. (4 marks)",
        marks: 4,
        modelAnswer: "The writer's main message is that access to clean, safe water is a basic human right that every Ghanaian deserves, and that achieving this requires effort from both the government and individuals.\n\nEvidence: The writer states, 'Water is not a luxury — it is a basic human right,' which directly expresses this view. The passage also calls on the government to 'accelerate' its efforts and on individuals to conserve and protect water, showing that the writer believes responsibility is shared.",
        markingPoints: [
          { point: "Main message clearly stated (clean water is a right)", marks: 1 },
          { point: "Relevant quote or reference from the passage", marks: 1 },
          { point: "Explanation of how evidence supports the message", marks: 1 },
          { point: "Mention of shared responsibility (government + individuals)", marks: 1 },
        ],
      },
    ],
    totalMarks: 14,
    timeAllowed: 30,
  },

  // ===================== INTEGRATED SCIENCE =====================

  {
    id: "sb-s1",
    subject: "science",
    type: "structured",
    title: "Photosynthesis & Respiration",
    topic: "Living Things",
    instructions: "Answer all parts of the question below.",
    totalMarks: 12,
    timeAllowed: 20,
    parts: [
      {
        part: "a",
        question: "Write the word equation for photosynthesis and state where in the plant cell this process occurs.",
        marks: 3,
        modelAnswer: "Word equation: Carbon dioxide + Water → (light energy / chlorophyll) → Glucose + Oxygen\nPhotosynthesis occurs in the chloroplasts of plant cells (specifically in the green parts of the plant that contain chlorophyll).",
        markingPoints: [
          { point: "Correct reactants: carbon dioxide + water", marks: 1 },
          { point: "Correct products: glucose + oxygen", marks: 1 },
          { point: "Location: chloroplasts (or 'in the chlorophyll')", marks: 1 },
        ],
      },
      {
        part: "b",
        question: "Explain why a plant kept in a dark room will eventually die, even if given water and minerals.",
        marks: 3,
        hint: "Think about what a plant cannot do without light.",
        modelAnswer: "A plant kept in a dark room cannot perform photosynthesis because photosynthesis requires light energy. Without photosynthesis, the plant cannot produce glucose (food/sugar). Since glucose provides energy for all cellular processes and materials for growth and repair, the plant will be unable to grow, carry out cellular respiration properly, or sustain itself. It will eventually use up its stored food, weaken, and die.",
        markingPoints: [
          { point: "Cannot photosynthesise without light", marks: 1 },
          { point: "Therefore cannot produce glucose/food", marks: 1 },
          { point: "No energy for life processes → death", marks: 1 },
        ],
      },
      {
        part: "c",
        question: "State THREE differences between photosynthesis and aerobic respiration.",
        marks: 3,
        modelAnswer: "| | Photosynthesis | Aerobic Respiration |\n|---|---|---|\n| 1 | Uses CO₂ and H₂O | Uses glucose and O₂ |\n| 2 | Produces glucose and O₂ | Produces CO₂ and H₂O |\n| 3 | Requires light energy | Occurs continuously (day and night) |\n| 4 | Occurs only in green plants | Occurs in all living cells |",
        markingPoints: [
          { point: "First correct difference (1 mark each)", marks: 1 },
          { point: "Second correct difference", marks: 1 },
          { point: "Third correct difference", marks: 1 },
        ],
      },
      {
        part: "d",
        question: "A student tests a leaf for starch using iodine solution. Describe the procedure and explain what positive and negative results would look like.",
        marks: 3,
        modelAnswer: "Procedure:\n1. Remove the leaf from the plant and dip it in boiling water to soften it and stop chemical reactions.\n2. Place the leaf in a test tube with ethanol and heat in a water bath to remove the green chlorophyll (decolourize the leaf).\n3. Wash the decolourized leaf in cold water to soften it.\n4. Lay the leaf flat on a white tile and add drops of iodine solution.\n\nResults:\n- Positive result (starch present): The leaf turns blue-black.\n- Negative result (no starch): The leaf remains orange-brown (the normal colour of iodine solution).",
        markingPoints: [
          { point: "Correct procedure (decolourizing in ethanol, iodine applied)", marks: 1 },
          { point: "Positive result: blue-black colour", marks: 1 },
          { point: "Negative result: orange-brown colour", marks: 1 },
        ],
      },
    ],
  },

  {
    id: "sb-s2",
    subject: "science",
    type: "structured",
    title: "Electricity & Circuits",
    topic: "Energy",
    instructions: "Answer all parts of the question.",
    totalMarks: 10,
    timeAllowed: 18,
    parts: [
      {
        part: "a",
        question: "State Ohm's Law and write the formula relating voltage (V), current (I), and resistance (R).",
        marks: 2,
        modelAnswer: "Ohm's Law states that the current flowing through a conductor is directly proportional to the voltage across it, provided temperature and other physical conditions remain constant.\nFormula: V = I × R (or I = V/R or R = V/I)",
        markingPoints: [
          { point: "Correct statement of Ohm's Law", marks: 1 },
          { point: "Formula: V = IR", marks: 1 },
        ],
      },
      {
        part: "b",
        question: "A light bulb has a resistance of 60 Ω and is connected to a 240 V mains supply. Calculate the current flowing through the bulb.",
        marks: 2,
        modelAnswer: "Using I = V/R\nI = 240 ÷ 60 = 4 A",
        markingPoints: [
          { point: "Correct formula I = V/R", marks: 1 },
          { point: "I = 4 A", marks: 1 },
        ],
      },
      {
        part: "c",
        question: "State TWO differences between a series circuit and a parallel circuit.",
        marks: 4,
        modelAnswer: "Series Circuit:\n1. All components are connected in one loop; if one breaks, all stop working.\n2. The same current flows through all components; voltage is shared.\n\nParallel Circuit:\n1. Components are connected in separate branches; if one breaks, others continue working.\n2. Voltage across each branch is the same; current is shared.",
        markingPoints: [
          { point: "Series: one loop, one breaks all stop", marks: 1 },
          { point: "Series: same current throughout / voltage shared", marks: 1 },
          { point: "Parallel: separate branches, others work if one fails", marks: 1 },
          { point: "Parallel: same voltage across branches / current shared", marks: 1 },
        ],
      },
      {
        part: "d",
        question: "Give TWO reasons why household appliances are connected in parallel rather than in series.",
        marks: 2,
        modelAnswer: "1. If one appliance fails or is switched off, others continue to work — they are independent of each other.\n2. Each appliance operates at the same full mains voltage (240 V), ensuring all devices work at their correct rated voltage.",
        markingPoints: [
          { point: "Devices work independently (if one fails, others work)", marks: 1 },
          { point: "Each device gets full mains voltage", marks: 1 },
        ],
      },
    ],
  },

  // ===================== SOCIAL STUDIES =====================

  {
    id: "sb-ss1",
    subject: "social_studies",
    type: "essay",
    title: "Ghana's Independence",
    topic: "Ghana History",
    instructions: "Answer all parts carefully. Write in clear, well-structured paragraphs.",
    totalMarks: 20,
    timeAllowed: 35,
    parts: [
      {
        part: "a",
        question: "Explain THREE factors that led to the independence of Ghana from British colonial rule in 1957. (9 marks)",
        marks: 9,
        hint: "Think about: nationalism, UGCC/CPP, World War II effects, international pressure, economic factors.",
        modelAnswer: `Three key factors that led to Ghana's independence:

1. The Rise of Nationalism: After World War II, educated Ghanaians like Dr. Kwame Nkrumah became increasingly determined to end colonial rule. The United Gold Coast Convention (UGCC) was formed in 1947 under J.B. Danquah, and Nkrumah later formed the Convention People's Party (CPP) in 1949 with the motto 'Self-Government Now.' Mass rallies, strikes, and boycotts pressured the British to grant independence.

2. Effects of World War II: Many Ghanaian soldiers served in the war fighting for freedom and democracy, yet returned home to continued colonial subjugation. This created deep resentment. The 1948 Accra Riots, triggered partly by ex-servicemen's grievances, demonstrated that Ghanaians were ready to fight for their freedom and could not be easily suppressed.

3. International Pressure and the Atlantic Charter: The United Nations and the Atlantic Charter (1941) promoted the right of people to self-determination. Pressure from newly independent countries like India and from the international community made it increasingly difficult and costly for Britain to maintain colonial rule. Britain also faced economic difficulties after the war that made administering colonies harder.`,
        markingPoints: [
          { point: "Factor 1 clearly identified and explained (3 marks)", marks: 3 },
          { point: "Factor 2 clearly identified and explained (3 marks)", marks: 3 },
          { point: "Factor 3 clearly identified and explained (3 marks)", marks: 3 },
        ],
      },
      {
        part: "b",
        question: "Describe the role of Dr. Kwame Nkrumah in achieving Ghana's independence. (6 marks)",
        marks: 6,
        modelAnswer: `Dr. Kwame Nkrumah played the most central role in Ghana's independence movement:

Formation of the CPP (1949): Nkrumah broke away from the UGCC to form the Convention People's Party, which was a mass movement that included ordinary workers, farmers, and the youth — not just the educated elite. The CPP's slogan 'Self-Government Now' captured the nation's desire for immediate independence.

Positive Action Campaign (1950): Nkrumah launched a campaign of non-violent civil disobedience including strikes, boycotts, and demonstrations. Although he was imprisoned by the British, this only increased his popularity.

Electoral Success: In 1951, while still in prison, Nkrumah's CPP won a landslide election victory. The Governor, Sir Charles Arden-Clarke, released Nkrumah and invited him to form a government as Prime Minister. Nkrumah then negotiated with the British for full independence.

Proclamation of Independence: On 6th March 1957, Nkrumah proclaimed Ghana's independence, declaring 'Ghana, your beloved country is free forever.' He became Ghana's first Prime Minister and later its first President.`,
        markingPoints: [
          { point: "Formation of CPP and its significance", marks: 1 },
          { point: "Positive Action / civil disobedience", marks: 1 },
          { point: "Imprisonment and increased popularity", marks: 1 },
          { point: "CPP election victory (1951)", marks: 1 },
          { point: "Negotiation with British as PM", marks: 1 },
          { point: "Role on 6th March 1957", marks: 1 },
        ],
      },
      {
        part: "c",
        question: "Why is 6th March important to Ghana? Give TWO reasons. (5 marks)",
        marks: 5,
        modelAnswer: `6th March is important to Ghana for the following reasons:

1. Independence Day: On 6th March 1957, Ghana became the first country in sub-Saharan Africa to gain independence from colonial rule. This was a historic moment not just for Ghana but for the entire African continent. It inspired other African nations to pursue their own independence and began the era of decolonisation in Africa.

2. National Identity and Pride: Independence Day is a national public holiday celebrated annually with parades, traditional performances, and speeches. It is a day for all Ghanaians to reflect on their history, honour the sacrifices of independence heroes, and recommit to national development. It reinforces Ghanaian identity and national unity.`,
        markingPoints: [
          { point: "First sub-Saharan African country to gain independence", marks: 2 },
          { point: "Inspired other African nations to seek independence", marks: 1 },
          { point: "National public holiday / celebrated annually", marks: 1 },
          { point: "Symbol of national pride and identity", marks: 1 },
        ],
      },
    ],
  },

  {
    id: "sb-ss2",
    subject: "social_studies",
    type: "structured",
    title: "Democracy & Government",
    topic: "Governance",
    instructions: "Answer all parts of the question.",
    totalMarks: 15,
    timeAllowed: 25,
    parts: [
      {
        part: "a",
        question: "Define democracy and state THREE features of a democratic government.",
        marks: 5,
        modelAnswer: `Definition: Democracy is a system of government in which power belongs to the people, who exercise it either directly or through freely elected representatives.

Three features of a democratic government:
1. Free and Fair Elections: Citizens have the right to vote and choose their leaders through regular, transparent elections.
2. Rule of Law: Every person, including government officials, is subject to and accountable under the law. No one is above the law.
3. Protection of Fundamental Human Rights: Democratic governments protect citizens' rights such as freedom of speech, freedom of assembly, and freedom of the press.
(Other acceptable features: separation of powers, independent judiciary, multiparty system, accountability and transparency.)`,
        markingPoints: [
          { point: "Correct definition of democracy", marks: 2 },
          { point: "Feature 1 (1 mark each)", marks: 1 },
          { point: "Feature 2", marks: 1 },
          { point: "Feature 3", marks: 1 },
        ],
      },
      {
        part: "b",
        question: "Explain the THREE arms of government in Ghana and state the role of each.",
        marks: 6,
        modelAnswer: `Ghana operates under a separation of powers with three arms of government:

1. The Executive: Headed by the President, the executive arm implements and enforces laws. The President is the head of state, head of government, and commander-in-chief of the armed forces. The Cabinet (ministers) helps run government departments.

2. The Legislature: This is Parliament, comprising Members of Parliament (MPs) elected from the 275 constituencies. Parliament makes laws, approves the national budget, and oversees the executive to prevent abuse of power.

3. The Judiciary: This consists of the courts (Supreme Court, Court of Appeal, High Court, and lower courts). The judiciary interprets the law, settles disputes, and protects citizens' constitutional rights. The Supreme Court can declare laws unconstitutional.`,
        markingPoints: [
          { point: "Executive: President, implements laws", marks: 2 },
          { point: "Legislature: Parliament, makes laws", marks: 2 },
          { point: "Judiciary: Courts, interprets laws", marks: 2 },
        ],
      },
      {
        part: "c",
        question: "Give FOUR rights of a citizen in Ghana.",
        marks: 4,
        modelAnswer: `Four rights of a citizen in Ghana (as enshrined in the 1992 Constitution):
1. Right to vote and be voted for (at age 18)
2. Right to free basic education
3. Freedom of speech and expression
4. Freedom of movement within Ghana
(Other acceptable answers: right to a fair trial, right to life, freedom of religion, freedom of assembly and association)`,
        markingPoints: [
          { point: "Each correct right (1 mark each, max 4)", marks: 4 },
        ],
      },
    ],
  },
];

export function getSectionBBySubject(subject: Subject): SectionBQuestion[] {
  return SECTION_B_QUESTIONS.filter((q) => q.subject === subject);
}

export function getSectionBById(id: string): SectionBQuestion | undefined {
  return SECTION_B_QUESTIONS.find((q) => q.id === id);
}

export function getSectionBByType(type: SectionBType): SectionBQuestion[] {
  return SECTION_B_QUESTIONS.filter((q) => q.type === type);
}
