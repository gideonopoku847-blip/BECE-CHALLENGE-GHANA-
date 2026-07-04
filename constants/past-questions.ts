import { Subject } from "./questions";

export type PQSection = "A" | "B";
export type PQType = "mcq" | "essay" | "structured" | "letter" | "comprehension";

export interface PastQuestion {
  id: string;
  year: number;
  subject: Subject;
  section: PQSection;
  questionNumber: number;
  question: string;
  options?: string[];
  correctIndex?: number;
  modelAnswer?: string;
  markingPoints?: string[];
  marks: number;
  type: PQType;
  topic?: string;
}

export const PAST_QUESTIONS: PastQuestion[] = [

  // ===== 2023 - MATHEMATICS =====
  {
    id: "pq-2023-m-a1",
    year: 2023, subject: "mathematics", section: "A", questionNumber: 1,
    type: "mcq", topic: "Percentages",
    question: "A laptop was sold for GH₵ 1,800 after a 10% discount. What was the original price?",
    options: ["GH₵ 1,900", "GH₵ 1,980", "GH₵ 2,000", "GH₵ 2,100"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-m-a2",
    year: 2023, subject: "mathematics", section: "A", questionNumber: 2,
    type: "mcq", topic: "Algebra",
    question: "Solve for x: 5x − 8 = 3x + 6",
    options: ["x = 4", "x = 5", "x = 6", "x = 7"],
    correctIndex: 3,
    marks: 1,
  },
  {
    id: "pq-2023-m-a3",
    year: 2023, subject: "mathematics", section: "A", questionNumber: 3,
    type: "mcq", topic: "Geometry",
    question: "A circle has a radius of 10 cm. What is its area? (Use π = 3.14)",
    options: ["31.4 cm²", "62.8 cm²", "314 cm²", "628 cm²"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-m-a4",
    year: 2023, subject: "mathematics", section: "A", questionNumber: 4,
    type: "mcq", topic: "Statistics",
    question: "The mean of 5, 8, 12, x, and 15 is 10. Find x.",
    options: ["8", "10", "12", "15"],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2023-m-a5",
    year: 2023, subject: "mathematics", section: "A", questionNumber: 5,
    type: "mcq", topic: "Number Theory",
    question: "Which of the following is a prime number?",
    options: ["51", "57", "59", "63"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-m-b1",
    year: 2023, subject: "mathematics", section: "B", questionNumber: 1,
    type: "structured", topic: "Simultaneous Equations",
    question: "Solve the simultaneous equations:\n3x + 2y = 20\n2x − y = 5\n\n(a) Show all working steps. [6 marks]\n(b) Verify your answer by substituting back into both equations. [2 marks]",
    marks: 8,
    modelAnswer: "(a) From equation 2: y = 2x − 5\nSubstitute into equation 1: 3x + 2(2x − 5) = 20\n3x + 4x − 10 = 20\n7x = 30\nx = 30/7 ≈ 4.3\n\nWait — let's use elimination:\nMultiply eq.2 by 2: 4x − 2y = 10\nAdd to eq.1: 7x = 30 → x = 30/7\n\nActually, let me check: if 3x+2y=20 and 2x-y=5\nFrom eq2: y = 2x-5\n3x + 2(2x-5) = 20 → 7x - 10 = 20 → 7x = 30 → x = 30/7\ny = 2(30/7) - 5 = 60/7 - 35/7 = 25/7\n\n(b) Verify in eq.1: 3(30/7) + 2(25/7) = 90/7 + 50/7 = 140/7 = 20 ✓\nVerify in eq.2: 2(30/7) - 25/7 = 60/7 - 25/7 = 35/7 = 5 ✓",
    markingPoints: [
      "Correct method to eliminate one variable",
      "x = 30/7 (≈ 4.29)",
      "y = 25/7 (≈ 3.57)",
      "Verification in both original equations",
    ],
  },

  // ===== 2023 - ENGLISH =====
  {
    id: "pq-2023-e-a1",
    year: 2023, subject: "english", section: "A", questionNumber: 1,
    type: "mcq", topic: "Grammar",
    question: "Choose the correct sentence:",
    options: [
      "Neither the students nor the teacher were present.",
      "Neither the students nor the teacher was present.",
      "Neither the students nor the teacher are present.",
      "Neither the students nor the teacher been present.",
    ],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2023-e-a2",
    year: 2023, subject: "english", section: "A", questionNumber: 2,
    type: "mcq", topic: "Vocabulary",
    question: "The word 'benevolent' most nearly means:",
    options: ["cruel", "kind and generous", "intelligent", "stubborn"],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2023-e-a3",
    year: 2023, subject: "english", section: "A", questionNumber: 3,
    type: "mcq", topic: "Punctuation",
    question: "Which sentence is correctly punctuated?",
    options: [
      "She said, I will come tomorrow.",
      "She said, 'I will come tomorrow.'",
      "She said 'I will come tomorrow'.",
      "She said: I will come tomorrow!",
    ],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2023-e-a4",
    year: 2023, subject: "english", section: "A", questionNumber: 4,
    type: "mcq", topic: "Idioms",
    question: "The idiom 'to burn the midnight oil' means:",
    options: [
      "to waste energy",
      "to work or study late into the night",
      "to light a fire at midnight",
      "to be careless with resources",
    ],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2023-e-b1",
    year: 2023, subject: "english", section: "B", questionNumber: 1,
    type: "letter",
    question: "Write a letter to your headteacher requesting permission for the Junior Secondary School students to visit a museum in Accra. Your letter should include the purpose of the visit, the benefits to students, and the arrangements you have made. (20 marks)",
    marks: 20,
    modelAnswer: `[Your Name]
[Your Class]
[School Name]
[Date]

The Headteacher
[School Name]
[Address]

Dear Sir/Madam,

RE: REQUEST FOR PERMISSION TO VISIT GHANA NATIONAL MUSEUM

I am writing to respectfully request your permission for all JHS 3 students to visit the Ghana National Museum in Accra on Friday, 14th March 2024.

The purpose of this visit is to enhance our studies in Social Studies and History. By seeing historical artefacts, traditional costumes, and exhibits on Ghana's past, students will gain a deeper appreciation of our culture and heritage. This practical experience will complement our classroom learning and help us prepare better for our BECE examinations.

We have already made the following arrangements: transport has been arranged through Mr. Boateng's bus company at a cost of GH₵ 20 per student; the museum has confirmed our booking for 10:00 a.m.; and three parent volunteers have agreed to accompany us.

We assure you that students will be well-supervised at all times. We request your permission and hope you will find this educational trip beneficial.

Yours faithfully,
[Student Representative Name]
JHS 3 Student Representative`,
    markingPoints: [
      "Correct formal letter format (heading, date, address, salutation, subject heading, sign-off)",
      "Clear purpose of visit stated",
      "At least 2 benefits to students",
      "Arrangements detailed",
      "Formal language and tone throughout",
      "Correct spelling and punctuation",
    ],
  },

  // ===== 2023 - SCIENCE =====
  {
    id: "pq-2023-s-a1",
    year: 2023, subject: "science", section: "A", questionNumber: 1,
    type: "mcq", topic: "Cells",
    question: "Which organelle is known as the 'powerhouse of the cell'?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Vacuole"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-s-a2",
    year: 2023, subject: "science", section: "A", questionNumber: 2,
    type: "mcq", topic: "Forces",
    question: "A force of 20 N acts on an object of mass 4 kg. What is the acceleration?",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "80 m/s²"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-s-a3",
    year: 2023, subject: "science", section: "A", questionNumber: 3,
    type: "mcq", topic: "Chemistry",
    question: "What gas is produced when dilute hydrochloric acid reacts with zinc?",
    options: ["Oxygen", "Carbon dioxide", "Hydrogen", "Nitrogen"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-s-a4",
    year: 2023, subject: "science", section: "A", questionNumber: 4,
    type: "mcq", topic: "Human Body",
    question: "Which part of the human eye controls the amount of light entering?",
    options: ["Cornea", "Lens", "Iris", "Retina"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-s-b1",
    year: 2023, subject: "science", section: "B", questionNumber: 1,
    type: "structured", topic: "Digestive System",
    question: "a) Name FOUR organs of the human digestive system and state the role of each. [8 marks]\nb) Explain why it is important to chew food thoroughly before swallowing. [2 marks]",
    marks: 10,
    modelAnswer: `a) Four organs of the digestive system:
1. Mouth: Where digestion begins. Teeth mechanically break down food; saliva (containing amylase) begins chemical digestion of starch.
2. Stomach: Secretes gastric juice (hydrochloric acid and enzymes like pepsin) to chemically digest proteins. Churning mixes food into chyme.
3. Small Intestine: The main site of digestion and absorption. Digestive enzymes from the pancreas and bile from the liver complete digestion; nutrients are absorbed into the blood through villi.
4. Large Intestine: Absorbs water from undigested material; forms faeces for excretion.

b) Chewing food thoroughly increases the surface area of food particles, which allows digestive enzymes to act more efficiently. It also mixes food with saliva, beginning carbohydrate digestion and forming a bolus that is easier to swallow and digest in the stomach.`,
    markingPoints: [
      "Each correct organ + role (2 marks each)",
      "Chewing increases surface area for enzyme action",
      "Mixing with saliva / easier digestion",
    ],
  },

  // ===== 2023 - SOCIAL STUDIES =====
  {
    id: "pq-2023-ss-a1",
    year: 2023, subject: "social_studies", section: "A", questionNumber: 1,
    type: "mcq", topic: "Ghana History",
    question: "In which year did Ghana gain independence from British colonial rule?",
    options: ["1955", "1956", "1957", "1960"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-ss-a2",
    year: 2023, subject: "social_studies", section: "A", questionNumber: 2,
    type: "mcq", topic: "Government",
    question: "Ghana operates under which type of government?",
    options: ["Monarchy", "Oligarchy", "Constitutional Democracy", "Military Government"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-ss-a3",
    year: 2023, subject: "social_studies", section: "A", questionNumber: 3,
    type: "mcq", topic: "Geography",
    question: "Which of the following is NOT a region in Ghana?",
    options: ["Bono Region", "Savannah Region", "Kalahari Region", "Volta Region"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2023-ss-b1",
    year: 2023, subject: "social_studies", section: "B", questionNumber: 1,
    type: "essay", topic: "Environment",
    question: "Describe FOUR effects of deforestation on Ghana's environment and suggest TWO solutions to reduce deforestation. (20 marks)",
    marks: 20,
    modelAnswer: `Four effects of deforestation on Ghana's environment:

1. Soil Erosion: Trees hold soil in place with their roots. When forests are cleared, rain washes away the topsoil, making land infertile and causing flooding downstream in rivers like the Pra and Offin.

2. Climate Change and Reduced Rainfall: Forests act as carbon sinks, absorbing CO₂. Their removal releases stored carbon, contributing to global warming. Fewer trees also mean less transpiration, reducing rainfall patterns in Ghana.

3. Loss of Biodiversity: Deforestation destroys the habitats of animals, birds, and insects. Species such as forest elephants, leopards, and rare birds found in Ghana's forests face extinction when their habitat disappears.

4. Reduced Water Supply: Forests act as watersheds, regulating water in rivers and streams. Without them, rivers dry up in dry seasons and flood in wet seasons, threatening farming and domestic water supply.

Two solutions:
1. Reforestation Programmes: The government should enforce laws requiring logging companies to replant at least as many trees as they cut. Community tree-planting drives should be organised and supported.

2. Sustainable Land Use Policies: Alternative livelihoods should be provided for communities that depend on forest clearing. Strict enforcement of forest reserve boundaries and penalties for illegal logging will also reduce deforestation.`,
    markingPoints: [
      "Effect 1 clearly explained (4 marks each)",
      "Effect 2 clearly explained",
      "Effect 3 clearly explained",
      "Effect 4 clearly explained",
      "Solution 1 (2 marks)",
      "Solution 2 (2 marks)",
    ],
  },

  // ===== 2022 - MATHEMATICS =====
  {
    id: "pq-2022-m-a1",
    year: 2022, subject: "mathematics", section: "A", questionNumber: 1,
    type: "mcq", topic: "Fractions",
    question: "Simplify: 3½ + 2¾",
    options: ["6¼", "6½", "6¾", "7"],
    correctIndex: 0,
    marks: 1,
  },
  {
    id: "pq-2022-m-a2",
    year: 2022, subject: "mathematics", section: "A", questionNumber: 2,
    type: "mcq", topic: "Trigonometry",
    question: "In a right-angled triangle, if sin θ = 3/5, what is cos θ?",
    options: ["3/4", "4/5", "5/4", "3/5"],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2022-m-a3",
    year: 2022, subject: "mathematics", section: "A", questionNumber: 3,
    type: "mcq", topic: "Algebra",
    question: "Factorise: 6x² + 9x",
    options: ["3x(2x + 3)", "3(2x² + 3x)", "6x(x + 9)", "x(6x + 9)"],
    correctIndex: 0,
    marks: 1,
  },
  {
    id: "pq-2022-m-a4",
    year: 2022, subject: "mathematics", section: "A", questionNumber: 4,
    type: "mcq", topic: "Probability",
    question: "A bag contains 4 red, 3 blue, and 3 green balls. A ball is picked at random. What is the probability it is blue?",
    options: ["1/4", "3/10", "3/7", "1/3"],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2022-m-b1",
    year: 2022, subject: "mathematics", section: "B", questionNumber: 1,
    type: "structured", topic: "Circle Geometry",
    question: "a) Calculate the circumference and area of a circle with diameter 21 cm. (Use π = 22/7.) [4 marks]\nb) A wheel of diameter 56 cm rotates 100 times. How far does it travel? Give your answer in metres. [4 marks]",
    marks: 8,
    modelAnswer: `a) Radius = 21/2 = 10.5 cm
Circumference = πd = (22/7) × 21 = 66 cm
Area = πr² = (22/7) × 10.5² = (22/7) × 110.25 = 346.5 cm²

b) Circumference of wheel = πd = (22/7) × 56 = 176 cm = 1.76 m
Distance = 100 × 1.76 m = 176 m`,
    markingPoints: [
      "Circumference = 66 cm",
      "Area = 346.5 cm²",
      "Wheel circumference = 176 cm",
      "Distance = 176 m",
    ],
  },

  // ===== 2022 - ENGLISH =====
  {
    id: "pq-2022-e-a1",
    year: 2022, subject: "english", section: "A", questionNumber: 1,
    type: "mcq", topic: "Parts of Speech",
    question: "Identify the underlined word: 'She runs very QUICKLY.'",
    options: ["Adjective", "Verb", "Adverb", "Noun"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2022-e-a2",
    year: 2022, subject: "english", section: "A", questionNumber: 2,
    type: "mcq", topic: "Tenses",
    question: "Change to indirect speech: He said, 'I am going to school.'",
    options: [
      "He said that he is going to school.",
      "He said that he was going to school.",
      "He said that I am going to school.",
      "He said that he goes to school.",
    ],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2022-e-b1",
    year: 2022, subject: "english", section: "B", questionNumber: 1,
    type: "essay",
    question: "Write an essay of about 200–250 words on the topic: 'The importance of education to the development of Ghana.' (20 marks)",
    marks: 20,
    modelAnswer: `The Importance of Education to the Development of Ghana

Education is widely regarded as the most powerful tool for national development. For Ghana, a nation with a vision to become an upper-middle-income country, education forms the foundation on which progress must be built.

Firstly, education creates a skilled workforce. Trained doctors, engineers, teachers, and entrepreneurs drive economic growth and reduce Ghana's dependence on foreign expertise. When Ghanaian universities produce quality graduates, the country benefits from home-grown solutions to its challenges.

Secondly, education promotes good governance and citizenship. Educated citizens can read, understand their rights, and hold leaders accountable. Democracy functions better when citizens make informed choices at the ballot box. This reduces corruption and promotes transparency in public life.

Thirdly, education empowers individuals out of poverty. A child from a poor family who receives quality education can secure better employment and improve the living standards of their entire family. This breaks the cycle of poverty that has held many communities back.

Furthermore, education promotes gender equality. When girls are educated, they marry later, have healthier children, and contribute more productively to the economy.

In conclusion, education is not merely a right but an investment in Ghana's future. Every cedi spent on quality education yields enormous returns in national development, social cohesion, and individual wellbeing.`,
    markingPoints: [
      "Clear introduction with thesis statement",
      "At least 3 well-developed points",
      "Logical organization and paragraphing",
      "Relevant examples and evidence",
      "Strong conclusion",
      "Correct grammar and vocabulary",
    ],
  },

  // ===== 2022 - SCIENCE =====
  {
    id: "pq-2022-s-a1",
    year: 2022, subject: "science", section: "A", questionNumber: 1,
    type: "mcq", topic: "Atoms",
    question: "An element has atomic number 11 and mass number 23. How many neutrons does it have?",
    options: ["11", "12", "23", "34"],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2022-s-a2",
    year: 2022, subject: "science", section: "A", questionNumber: 2,
    type: "mcq", topic: "Ecology",
    question: "Which of the following is a producer in a food chain?",
    options: ["Lion", "Grasshopper", "Grass", "Frog"],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2022-s-b1",
    year: 2022, subject: "science", section: "B", questionNumber: 1,
    type: "structured", topic: "Weather",
    question: "a) Name THREE instruments used to measure weather conditions and state what each measures. [6 marks]\nb) Explain why studying weather patterns is important for farmers in Ghana. [4 marks]",
    marks: 10,
    modelAnswer: `a) Three weather instruments:
1. Thermometer: Measures temperature of the air (in degrees Celsius or Fahrenheit).
2. Rain gauge: Measures the amount of rainfall (in millimetres) that has fallen over a given period.
3. Anemometer: Measures the speed of wind (in km/h or m/s).
(Other acceptable: barometer [air pressure], hygrometer [humidity], wind vane [wind direction])

b) Importance of weather patterns for farmers:
Farmers in Ghana depend heavily on rainfall for their crops. Understanding seasonal rainfall patterns allows them to plant at the right time to maximise yields and avoid crop failure. Knowledge of dry seasons helps farmers plan irrigation and choose drought-resistant crops. Additionally, awareness of strong winds or storms helps farmers protect crops and farm structures. In northern Ghana especially, where rainfall is erratic, weather prediction can be the difference between a good harvest and famine.`,
    markingPoints: [
      "Instrument 1 + correct measurement (2 marks each)",
      "Instrument 2 + correct measurement",
      "Instrument 3 + correct measurement",
      "Importance: planting time planning",
      "Importance: irrigation / drought planning",
      "Further relevant point",
    ],
  },

  // ===== 2022 - SOCIAL STUDIES =====
  {
    id: "pq-2022-ss-a1",
    year: 2022, subject: "social_studies", section: "A", questionNumber: 1,
    type: "mcq", topic: "Geography",
    question: "Which river forms part of Ghana's eastern border?",
    options: ["Volta River", "Pra River", "Tano River", "Oti River"],
    correctIndex: 0,
    marks: 1,
  },
  {
    id: "pq-2022-ss-b1",
    year: 2022, subject: "social_studies", section: "B", questionNumber: 1,
    type: "essay", topic: "Population",
    question: "Explain FOUR effects of rapid population growth on Ghana's development and suggest TWO measures to control population growth. (20 marks)",
    marks: 20,
    modelAnswer: `Four effects of rapid population growth:

1. Pressure on Social Services: A rapidly growing population strains schools, hospitals, and water systems. There are more children per classroom, longer queues at clinics, and more people competing for limited clean water and sanitation facilities.

2. Unemployment: When the population grows faster than the economy creates jobs, unemployment rises. Young people without jobs may turn to crime or migrate to cities, creating urban slums and social problems.

3. Food Insecurity: More people require more food. If agricultural production does not keep pace with population growth, food shortages and malnutrition result, particularly among children.

4. Environmental Degradation: Growing populations clear more forests for farming and housing, leading to deforestation, soil erosion, and loss of biodiversity. Urban expansion also pollutes rivers and reduces green spaces.

Two measures to control population growth:
1. Family Planning and Education: Governments should promote accessible family planning services and educate communities — especially women — about contraception and reproductive health. Empowered women choose to have fewer, better-cared-for children.

2. Educating Girls: Research shows that educated women have fewer children and later in life. Keeping girls in school through secondary and tertiary levels is one of the most effective long-term population control measures.`,
    markingPoints: [
      "Each effect clearly explained (4 marks each)",
      "Measure 1 (2 marks)",
      "Measure 2 (2 marks)",
    ],
  },

  // ===== 2021 - MATHEMATICS =====
  {
    id: "pq-2021-m-a1",
    year: 2021, subject: "mathematics", section: "A", questionNumber: 1,
    type: "mcq", topic: "Number Theory",
    question: "What is the value of 2⁴ × 3²?",
    options: ["72", "144", "288", "324"],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2021-m-a2",
    year: 2021, subject: "mathematics", section: "A", questionNumber: 2,
    type: "mcq", topic: "Mensuration",
    question: "The volume of a cylinder with radius 7 cm and height 10 cm is (Use π = 22/7):",
    options: ["1,540 cm³", "1,400 cm³", "154 cm³", "440 cm³"],
    correctIndex: 0,
    marks: 1,
  },
  {
    id: "pq-2021-m-b1",
    year: 2021, subject: "mathematics", section: "B", questionNumber: 1,
    type: "structured", topic: "Linear Graphs",
    question: "a) Given the equation y = 2x + 1, complete the table of values for x = -2, -1, 0, 1, 2. [3 marks]\nb) Using a scale of 2 cm to 1 unit on both axes, draw the graph of y = 2x + 1 for -2 ≤ x ≤ 2. [3 marks]\nc) From your graph, find the value of x when y = 0. [1 mark]\nd) Find the gradient and y-intercept of the line. [2 marks]",
    marks: 9,
    modelAnswer: `a) Table of values:
x:  -2, -1, 0, 1, 2
y:  -3, -1, 1, 3, 5

b) Points to plot: (-2,-3), (-1,-1), (0,1), (1,3), (2,5) — straight line through all points.

c) From graph: when y = 0, x = -0.5 (or -½)
(Algebraically: 0 = 2x + 1 → x = -½)

d) Gradient = change in y / change in x = 2 (coefficient of x)
y-intercept = 1 (value of y when x = 0, i.e., the constant term)`,
    markingPoints: [
      "All 5 y-values correct",
      "Correct axes labelled and scaled",
      "Straight line through all 5 points",
      "x = -0.5 when y = 0",
      "Gradient = 2",
      "y-intercept = 1",
    ],
  },

  // ===== 2021 - ENGLISH =====
  {
    id: "pq-2021-e-a1",
    year: 2021, subject: "english", section: "A", questionNumber: 1,
    type: "mcq", topic: "Vocabulary",
    question: "The synonym of 'meticulous' is:",
    options: ["careless", "careful and precise", "aggressive", "generous"],
    correctIndex: 1,
    marks: 1,
  },
  {
    id: "pq-2021-e-b1",
    year: 2021, subject: "english", section: "B", questionNumber: 1,
    type: "essay",
    question: "Write a story that ends with the words: '…and from that day on, I never gave up.' Your story should be about 200–250 words. (20 marks)",
    marks: 20,
    modelAnswer: `A Story of Perseverance

The examination hall was silent except for the scratch of pens. I stared at the mathematics paper and my heart sank — the first three questions looked completely unfamiliar. This was the BECE, the examination I had worked towards for three years.

For a moment, I panicked. I could hear my mother's voice in my memory: 'Kofi, nothing comes easily. You must work harder than anyone else.' Two years before, I had failed my class exams so badly that my teacher had suggested I repeat the year. I had been devastated. But instead of giving up, I had studied every evening for two hours, asked questions I was afraid to ask, and practised past questions until my hands ached.

I took a slow, deep breath, said a quiet prayer, and began. Question by question, I worked through what I knew. By the end of the three-hour paper, I had attempted every question. Some answers I was certain about; others I had struggled with. But I had not left a single question blank.

Three months later, the results came out. I had passed. Not just passed — I had scored well enough to be admitted to the secondary school of my choice.

Standing in our compound, letter in hand, my father embraced me tightly. I realized then that success was not about being the cleverest. It was about refusing to quit. And from that day on, I never gave up.`,
    markingPoints: [
      "Story ends with exact or close variation of given words",
      "Clear narrative with beginning, middle, end",
      "Theme of perseverance/determination evident",
      "Vivid language and character development",
      "Correct grammar, punctuation, and spelling",
    ],
  },

  // ===== 2021 - SCIENCE =====
  {
    id: "pq-2021-s-a1",
    year: 2021, subject: "science", section: "A", questionNumber: 1,
    type: "mcq", topic: "Matter",
    question: "Which of the following is an example of a physical change?",
    options: [
      "Iron rusting",
      "Wood burning",
      "Ice melting",
      "Bread baking",
    ],
    correctIndex: 2,
    marks: 1,
  },
  {
    id: "pq-2021-s-b1",
    year: 2021, subject: "science", section: "B", questionNumber: 1,
    type: "structured", topic: "Reproduction",
    question: "a) Distinguish between sexual and asexual reproduction. [4 marks]\nb) Give TWO examples of plants that reproduce asexually and describe the method each uses. [4 marks]\nc) State TWO advantages of sexual reproduction over asexual reproduction. [2 marks]",
    marks: 10,
    modelAnswer: `a) Sexual reproduction involves the fusion of two sex cells (gametes) — a male gamete and a female gamete — to form a zygote. It requires two parents and produces offspring with genetic variation. 
Asexual reproduction involves only one parent and produces offspring that are genetically identical (clones) to the parent. No fusion of gametes occurs.

b) Two plants with asexual reproduction:
1. Potato plant: Reproduces by tubers. The underground storage stems (tubers) develop buds ('eyes') which grow into new plants when planted.
2. Spider plant (Chlorophytum): Produces runners (long shoots called stolons) which develop into new plants at their tips when they touch the soil.
(Also acceptable: banana [suckers/shoots], onion [bulbs], ginger [rhizomes], strawberry [runners])

c) Two advantages of sexual reproduction:
1. Produces genetic variation in offspring, which allows species to adapt to changing environments and increases survival chances.
2. The mixing of genes from two parents can produce offspring with stronger characteristics (hybrid vigour), making them more resistant to disease.`,
    markingPoints: [
      "Sexual: fusion of gametes, two parents, variation",
      "Asexual: one parent, no fusion, identical offspring",
      "Plant 1 + method correctly described (2 marks)",
      "Plant 2 + method correctly described (2 marks)",
      "Advantage 1 (1 mark each)",
      "Advantage 2",
    ],
  },

  // ===== 2021 - SOCIAL STUDIES =====
  {
    id: "pq-2021-ss-b1",
    year: 2021, subject: "social_studies", section: "B", questionNumber: 1,
    type: "essay", topic: "Natural Resources",
    question: "Ghana is endowed with many natural resources. Discuss FOUR natural resources found in Ghana and explain how each contributes to the country's development. (20 marks)",
    marks: 20,
    modelAnswer: `Ghana's Natural Resources and Their Contributions:

1. Gold: Ghana is one of Africa's largest gold producers and the country's nickname — 'Gold Coast' — reflects this heritage. Gold mining generates significant foreign exchange earnings for the government through taxes and royalties. Companies like Newmont and AngloGold Ashanti employ thousands of Ghanaians. However, the government must ensure that mining revenues are reinvested in infrastructure and social services.

2. Cocoa: Ghana is the world's second-largest cocoa producer. Cocoa farming provides livelihoods for millions of smallholder farmers and their families, particularly in the Ashanti, Brong-Ahafo (Bono), Eastern, and Western regions. Cocoa export earnings fund schools, hospitals, and road construction through the Cocoa Marketing Company (COCOBOD).

3. Oil and Gas: The discovery of oil in the Jubilee Fields in 2007 transformed Ghana's economy. Oil and gas exports have funded the creation of the Ghana National Petroleum Corporation (GNPC) and provided revenue for infrastructure projects. However, careful management is needed to avoid the 'resource curse.'

4. Timber/Forest Resources: Ghana's forests provide timber for construction and export. The Forestry Commission manages these resources to balance economic use with environmental sustainability. The timber industry creates employment in logging, sawmilling, and furniture making.

Conclusion: These resources are national assets that must be managed sustainably for the benefit of both present and future generations.`,
    markingPoints: [
      "Resource 1 + development contribution (4 marks each)",
      "Resource 2 + development contribution",
      "Resource 3 + development contribution",
      "Resource 4 + development contribution",
    ],
  },
];

export const PAST_QUESTION_YEARS = [2021, 2022, 2023];

export function getPastQuestionsByYear(year: number): PastQuestion[] {
  return PAST_QUESTIONS.filter((q) => q.year === year);
}

export function getPastQuestionsByYearAndSubject(year: number, subject: Subject): PastQuestion[] {
  return PAST_QUESTIONS.filter((q) => q.year === year && q.subject === subject);
}

export function getPastQuestionsByYearSubjectSection(
  year: number,
  subject: Subject,
  section: PQSection
): PastQuestion[] {
  return PAST_QUESTIONS.filter(
    (q) => q.year === year && q.subject === subject && q.section === section
  );
}

export function getYearsForSubject(subject: Subject): number[] {
  const years = new Set(PAST_QUESTIONS.filter((q) => q.subject === subject).map((q) => q.year));
  return Array.from(years).sort((a, b) => b - a);
}
