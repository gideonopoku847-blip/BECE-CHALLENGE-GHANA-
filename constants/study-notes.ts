import { Subject } from "./questions";

export interface NoteKeyPoint {
  text: string;
}

export interface NoteExample {
  title?: string;
  text: string;
}

export interface NoteSubtopic {
  title: string;
  content: string;
  keyPoints?: string[];
  examples?: NoteExample[];
  formula?: string;
}

export interface StudyNote {
  id: string;
  subject: Subject;
  topic: string;
  summary: string;
  subtopics: NoteSubtopic[];
  difficulty: "basic" | "intermediate" | "advanced";
  tags: string[];
  estimatedMinutes: number;
}

export const STUDY_NOTES: StudyNote[] = [

  // ======================== MATHEMATICS ========================

  {
    id: "note-m1",
    subject: "mathematics",
    topic: "Algebra: Equations & Expressions",
    summary: "Solving linear and quadratic equations, simplifying expressions, and working with formulae.",
    difficulty: "intermediate",
    tags: ["algebra", "equations", "expressions", "BECE"],
    estimatedMinutes: 15,
    subtopics: [
      {
        title: "Linear Equations (One Variable)",
        content: "A linear equation has one variable (usually x) raised to the power of 1. To solve, isolate the variable by performing the same operation on both sides.",
        formula: "ax + b = c → x = (c − b) / a",
        keyPoints: [
          "Whatever you do to one side, do to the other.",
          "Move constants to the right and variables to the left.",
          "Always check your answer by substituting back.",
        ],
        examples: [
          { title: "Solve 3x + 7 = 22", text: "3x = 22 − 7 = 15 → x = 15 ÷ 3 = 5" },
          { title: "Solve 2(x − 4) = 10", text: "2x − 8 = 10 → 2x = 18 → x = 9" },
        ],
      },
      {
        title: "Simultaneous Equations",
        content: "Two equations with two unknowns. Solve by substitution (express one variable in terms of the other) or elimination (add/subtract equations to remove one variable).",
        keyPoints: [
          "Elimination: multiply equations to make coefficients equal, then add/subtract.",
          "Substitution: isolate one variable in one equation, substitute into the other.",
          "Always verify both values in BOTH original equations.",
        ],
        examples: [
          {
            title: "Solve: 2x + y = 7 and x − y = 2",
            text: "Add equations: 3x = 9 → x = 3\nSubstitute: 3 − y = 2 → y = 1\nCheck: 2(3) + 1 = 7 ✓, 3 − 1 = 2 ✓",
          },
        ],
      },
      {
        title: "Quadratic Equations",
        content: "Equations of the form ax² + bx + c = 0. Solve by factorisation, completing the square, or the quadratic formula.",
        formula: "x = (−b ± √(b²−4ac)) / 2a",
        keyPoints: [
          "Factorisation is fastest when the equation factors neatly.",
          "The discriminant (b² − 4ac) tells you: >0 two real roots, =0 one root, <0 no real roots.",
          "BECE usually asks for factorisation or the formula.",
        ],
        examples: [
          {
            title: "Solve x² − 5x + 6 = 0",
            text: "Factorise: (x − 2)(x − 3) = 0 → x = 2 or x = 3",
          },
          {
            title: "Solve 2x² + 5x − 3 = 0",
            text: "a=2, b=5, c=−3\nx = (−5 ± √(25+24)) / 4 = (−5 ± 7) / 4\nx = 0.5 or x = −3",
          },
        ],
      },
      {
        title: "Indices (Laws of Powers)",
        content: "Rules for working with powers (exponents). Essential for simplifying expressions.",
        formula: "aᵐ × aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐⁿ | a⁰ = 1 | a⁻ⁿ = 1/aⁿ",
        keyPoints: [
          "Multiply → add indices (same base)",
          "Divide → subtract indices (same base)",
          "Power of a power → multiply indices",
          "Any number to the power 0 equals 1",
        ],
        examples: [
          { title: "Simplify 2³ × 2⁴", text: "= 2^(3+4) = 2⁷ = 128" },
          { title: "Simplify (3²)³", text: "= 3^(2×3) = 3⁶ = 729" },
        ],
      },
    ],
  },

  {
    id: "note-m2",
    subject: "mathematics",
    topic: "Geometry & Mensuration",
    summary: "Areas, perimeters, volumes, and angle properties of 2D and 3D shapes.",
    difficulty: "intermediate",
    tags: ["geometry", "mensuration", "shapes", "angles", "BECE"],
    estimatedMinutes: 18,
    subtopics: [
      {
        title: "Areas of Common Shapes",
        content: "Knowing area formulae is essential for BECE. Always include units² in your answer.",
        formula: "Rectangle: A = l × w | Triangle: A = ½ × b × h | Circle: A = πr² | Trapezium: A = ½(a+b)h | Parallelogram: A = b × h",
        keyPoints: [
          "Area is always measured in square units (cm², m², etc.)",
          "For composite shapes, split into simpler shapes and add (or subtract) areas.",
          "π ≈ 3.14 or use 22/7 when radius is a multiple of 7.",
        ],
        examples: [
          { title: "Area of triangle: base = 10 cm, height = 6 cm", text: "A = ½ × 10 × 6 = 30 cm²" },
          { title: "Area of circle: radius = 7 cm", text: "A = (22/7) × 7² = 22 × 7 = 154 cm²" },
        ],
      },
      {
        title: "Volumes of 3D Shapes",
        content: "Volume is the amount of space inside a 3D shape. Always include units³.",
        formula: "Cuboid: V = l × w × h | Cylinder: V = πr²h | Sphere: V = (4/3)πr³ | Cone: V = (1/3)πr²h | Prism: V = cross-section area × length",
        keyPoints: [
          "For cylinder and cone problems, identify r and h clearly.",
          "Surface area ≠ volume — read questions carefully.",
          "Most BECE questions use π = 22/7.",
        ],
        examples: [
          { title: "Volume of cylinder: r = 3.5 cm, h = 10 cm", text: "V = (22/7) × 3.5² × 10 = (22/7) × 12.25 × 10 = 385 cm³" },
        ],
      },
      {
        title: "Angle Properties",
        content: "Understanding angles is key to many geometry questions.",
        keyPoints: [
          "Angles on a straight line add up to 180°.",
          "Angles at a point (full revolution) add up to 360°.",
          "Vertically opposite angles are equal.",
          "Interior angles of a triangle sum to 180°.",
          "Interior angles of a quadrilateral sum to 360°.",
          "Interior angle of regular polygon = (n−2) × 180° ÷ n",
          "Alternate angles are equal (parallel lines).",
          "Co-interior angles add to 180° (parallel lines).",
        ],
        examples: [
          { title: "Interior angle of regular hexagon (n=6)", text: "= (6−2) × 180° ÷ 6 = 4 × 30° = 120°" },
        ],
      },
      {
        title: "Pythagoras' Theorem",
        content: "In any right-angled triangle, the square of the hypotenuse equals the sum of squares of the other two sides.",
        formula: "c² = a² + b² (where c is the hypotenuse — the longest side, opposite the right angle)",
        keyPoints: [
          "Always identify the hypotenuse first (opposite the 90° angle).",
          "Pythagorean triples to memorise: 3-4-5, 5-12-13, 8-15-17.",
          "Use to find a missing side in any right-angled triangle.",
        ],
        examples: [
          { title: "Find hypotenuse: sides = 6 cm and 8 cm", text: "c² = 6² + 8² = 36 + 64 = 100 → c = 10 cm" },
          { title: "Find missing side: hypotenuse = 13 cm, one side = 5 cm", text: "5² + b² = 13² → b² = 169 − 25 = 144 → b = 12 cm" },
        ],
      },
    ],
  },

  {
    id: "note-m3",
    subject: "mathematics",
    topic: "Statistics & Probability",
    summary: "Collecting, organizing, and interpreting data; calculating measures of central tendency and spread; basic probability.",
    difficulty: "intermediate",
    tags: ["statistics", "probability", "mean", "median", "mode", "BECE"],
    estimatedMinutes: 14,
    subtopics: [
      {
        title: "Measures of Central Tendency",
        content: "Three ways to describe the 'centre' or 'typical' value of a data set.",
        formula: "Mean = Σ(fx) / Σf | Median = middle value | Mode = most frequent value",
        keyPoints: [
          "Mean: add all values, divide by number of values. Best for symmetric data.",
          "Median: arrange in order, find the middle. For even n, average the two middle values.",
          "Mode: the value(s) that appear most often. A set can have 0, 1, or more modes.",
          "For grouped data, use midpoint of each class for the mean calculation.",
        ],
        examples: [
          {
            title: "Data: 4, 7, 9, 12, 7, 5, 7",
            text: "Mean = (4+7+9+12+7+5+7)/7 = 51/7 ≈ 7.3\nMedian: arrange as 4,5,7,7,7,9,12 → middle = 7\nMode = 7",
          },
        ],
      },
      {
        title: "Frequency Tables and Bar Charts",
        content: "How to construct and read frequency distribution tables and bar charts.",
        keyPoints: [
          "Tally in groups of 5 (four vertical lines crossed by one diagonal).",
          "For grouped frequency tables, decide on class intervals (e.g., 10–19, 20–29).",
          "Bar chart: bars are separate (not touching) for discrete data.",
          "Histogram: bars touch each other — used for continuous grouped data.",
        ],
        examples: [
          { title: "Reading a frequency table", text: "If marks 60–69 have frequency 8, and total students = 40, then 8/40 = 20% scored in that range." },
        ],
      },
      {
        title: "Probability",
        content: "Probability measures how likely an event is to occur. Values range from 0 (impossible) to 1 (certain).",
        formula: "P(event) = Number of favourable outcomes / Total number of possible outcomes",
        keyPoints: [
          "P(event) always lies between 0 and 1.",
          "P(A does not happen) = 1 − P(A).",
          "For combined events: P(A and B) = P(A) × P(B) if independent.",
          "P(A or B) = P(A) + P(B) − P(A and B).",
          "List all possible outcomes in a sample space to avoid errors.",
        ],
        examples: [
          {
            title: "Bag with 3 red, 4 blue, 3 green balls",
            text: "P(red) = 3/10\nP(not red) = 1 − 3/10 = 7/10\nP(blue or green) = 4/10 + 3/10 = 7/10",
          },
        ],
      },
    ],
  },

  {
    id: "note-m4",
    subject: "mathematics",
    topic: "Number Theory: Fractions, Decimals & Percentages",
    summary: "Converting between fractions, decimals, and percentages; operations with fractions; real-world percentage problems.",
    difficulty: "basic",
    tags: ["fractions", "decimals", "percentages", "ratio", "BECE"],
    estimatedMinutes: 12,
    subtopics: [
      {
        title: "Fractions",
        content: "A fraction represents a part of a whole. The top number is the numerator; the bottom is the denominator.",
        keyPoints: [
          "To add/subtract fractions: find the LCM of denominators (common denominator), then add/subtract numerators.",
          "To multiply fractions: multiply numerators × numerators and denominators × denominators.",
          "To divide fractions: multiply by the reciprocal (flip the second fraction).",
          "To simplify: divide both numerator and denominator by their HCF.",
        ],
        examples: [
          { title: "2/3 + 3/4", text: "LCM = 12: 8/12 + 9/12 = 17/12 = 1 5/12" },
          { title: "3/5 ÷ 2/3", text: "= 3/5 × 3/2 = 9/10" },
        ],
      },
      {
        title: "Percentages in Real Life",
        content: "Percentages appear in profit/loss, interest, VAT, discounts, and commission questions.",
        formula: "Percentage = (Part / Whole) × 100 | % of amount = (% ÷ 100) × amount\nProfit% = (Profit/CP) × 100 | Discount = (Disc% / 100) × Original Price",
        keyPoints: [
          "Always identify what the percentage is 'of' (the whole/base).",
          "Profit = Selling Price − Cost Price (SP > CP).",
          "Loss = Cost Price − Selling Price (CP > SP).",
          "Simple Interest (SI) = (P × R × T) / 100 where P=principal, R=rate%, T=time in years.",
        ],
        examples: [
          { title: "Item costs GH₵ 200, sold at 15% profit", text: "Profit = 15% × 200 = GH₵ 30 → SP = GH₵ 230" },
          { title: "SI: P=GH₵ 500, R=10%, T=3 years", text: "SI = (500 × 10 × 3) / 100 = GH₵ 150" },
        ],
      },
      {
        title: "Ratio and Proportion",
        content: "Ratio compares two or more quantities. Proportion states that two ratios are equal.",
        keyPoints: [
          "To share in a ratio a:b:c, find total parts = a+b+c, then multiply each part by the total amount.",
          "Direct proportion: as one quantity increases, the other increases at the same rate.",
          "Inverse proportion: as one quantity increases, the other decreases.",
        ],
        examples: [
          { title: "Share GH₵ 240 in ratio 3:5:4", text: "Total parts = 12. Shares: (3/12)×240=60, (5/12)×240=100, (4/12)×240=80" },
        ],
      },
    ],
  },

  // ======================== ENGLISH LANGUAGE ========================

  {
    id: "note-e1",
    subject: "english",
    topic: "Essay Writing",
    summary: "Types of essays, structure, planning strategies, and techniques for high marks in BECE English composition.",
    difficulty: "intermediate",
    tags: ["essay", "composition", "writing", "BECE"],
    estimatedMinutes: 16,
    subtopics: [
      {
        title: "Types of Essays",
        content: "BECE requires students to write different types of essays. Know the purpose and features of each.",
        keyPoints: [
          "Narrative essay: tells a story (uses past tense, first person 'I'). Includes setting, characters, plot, climax, resolution.",
          "Descriptive essay: paints a vivid picture of a person, place, or object. Uses sensory language (sight, sound, smell, taste, touch).",
          "Expository essay: explains or informs (e.g., 'The importance of…'). Uses facts, examples, and clear explanations.",
          "Argumentative essay: presents a viewpoint and argues for it. Includes counter-argument and refutation.",
          "Personal essay: a reflection on your own experience or opinion.",
        ],
        examples: [
          { title: "Narrative prompt example", text: "'Write about a day when you helped someone in need.' → Use 'I', past tense, vivid details about what happened." },
          { title: "Expository prompt example", text: "'The importance of education in Ghana.' → Structure: intro + at least 3 reasons with evidence + conclusion." },
        ],
      },
      {
        title: "Essay Structure: Introduction–Body–Conclusion",
        content: "Every well-written essay follows this three-part structure.",
        keyPoints: [
          "Introduction (1 paragraph): Hook the reader, provide context, state your main idea (thesis statement). 3–4 sentences.",
          "Body (2–4 paragraphs): Each paragraph covers ONE main point. Use the PEEL method: Point → Evidence → Explanation → Link.",
          "Conclusion (1 paragraph): Summarize key points, restate the thesis in different words, end with a thought-provoking statement. Do NOT introduce new ideas.",
          "Each paragraph should begin with a topic sentence.",
        ],
      },
      {
        title: "Language and Style Tips",
        content: "BECE examiners assess content, organization, language, and mechanics. Strong language scores matter.",
        keyPoints: [
          "Vary your sentence structure — mix short and long sentences.",
          "Use connectives/linking words: however, furthermore, in addition, consequently, therefore, on the other hand.",
          "Use vocabulary appropriate to your topic — show range.",
          "Avoid repetition of the same words — use synonyms.",
          "Avoid slang, texting language, or Ghanaian Pidgin in formal essays.",
          "Always write in paragraphs — never submit a wall of text.",
        ],
      },
      {
        title: "Planning Your Essay",
        content: "Spending 3–5 minutes planning saves time and improves quality.",
        keyPoints: [
          "Read the prompt carefully — identify the TYPE of essay required.",
          "Brainstorm 4–5 key ideas in a rough outline.",
          "Organise ideas in logical order before writing.",
          "Keep your word count in mind (BECE = 200–250 words typically).",
          "Review for spelling, grammar, and punctuation when done.",
        ],
      },
    ],
  },

  {
    id: "note-e2",
    subject: "english",
    topic: "Letter Writing",
    summary: "Formats for formal and informal letters, key features, language conventions, and BECE examiner expectations.",
    difficulty: "basic",
    tags: ["letter", "formal", "informal", "writing", "BECE"],
    estimatedMinutes: 12,
    subtopics: [
      {
        title: "Formal Letter Format",
        content: "Formal letters are written to people you do not know personally (officials, companies, schools).",
        keyPoints: [
          "WRITER'S ADDRESS: top right (or top left). Include P.O. Box or physical address, then town/city.",
          "DATE: below writer's address on the right. Write in full: e.g., '4th July, 2024'.",
          "RECIPIENT'S ADDRESS: on the left, below the date.",
          "SALUTATION: 'Dear Sir/Madam,' or 'Dear Mr. /Mrs. [Surname],'.",
          "SUBJECT HEADING: in CAPITALS, underlined, after the salutation (e.g., RE: APPLICATION FOR EMPLOYMENT).",
          "BODY: formal language, short paragraphs, no contractions (don't → do not).",
          "SIGN-OFF: 'Yours faithfully,' (if started Dear Sir/Madam) OR 'Yours sincerely,' (if you named the person).",
          "SIGNATURE + FULL NAME printed below.",
        ],
        examples: [
          {
            title: "Common mistake",
            text: "Do NOT use 'Yours sincerely' with 'Dear Sir/Madam.' The rule: Sir/Madam → faithfully | Named person → sincerely.",
          },
        ],
      },
      {
        title: "Informal Letter Format",
        content: "Informal letters are written to friends, family, or people you know well.",
        keyPoints: [
          "Writer's address: top right.",
          "Date: below address.",
          "No recipient's address needed.",
          "Salutation: 'Dear [First name],' or 'My dear [name],'.",
          "Body: relaxed, friendly language. Contractions allowed (I'm, you're).",
          "Sign-off: 'Your friend,' / 'Yours affectionately,' / 'With love,'",
          "First name only for signature.",
        ],
      },
      {
        title: "Common Letter Types in BECE",
        content: "Be prepared to write any of these letter types in the examination.",
        keyPoints: [
          "Complaint letter: clearly state the problem, when it occurred, your expectations for resolution.",
          "Request letter: state clearly what you are requesting, give reasons, thank in advance.",
          "Invitation letter: state the occasion, date, time, venue, and dress code.",
          "Application letter: apply for a position/scholarship. Include qualifications and why you deserve consideration.",
          "Thank-you letter: express genuine gratitude, be specific about what you are grateful for.",
        ],
      },
    ],
  },

  {
    id: "note-e3",
    subject: "english",
    topic: "Grammar & Parts of Speech",
    summary: "Parts of speech, tenses, subject-verb agreement, punctuation, and common BECE grammar questions.",
    difficulty: "basic",
    tags: ["grammar", "tenses", "parts of speech", "punctuation", "BECE"],
    estimatedMinutes: 14,
    subtopics: [
      {
        title: "Parts of Speech",
        content: "Every word in English belongs to one of eight parts of speech.",
        keyPoints: [
          "Noun: names a person, place, thing, or idea. (Accra, joy, school, Kwame)",
          "Pronoun: replaces a noun. (he, she, it, they, who, which)",
          "Verb: expresses action or state of being. (run, is, seem, play)",
          "Adjective: describes a noun. (tall, beautiful, three, Ghanaian)",
          "Adverb: modifies a verb, adjective, or other adverb. (quickly, very, often, there)",
          "Preposition: shows relationship between words. (in, on, under, between, across)",
          "Conjunction: joins words or clauses. (and, but, because, although, however)",
          "Interjection: expresses emotion. (Oh! Wow! Alas!)",
        ],
      },
      {
        title: "Verb Tenses",
        content: "Tenses show WHEN an action happens. BECE tests present, past, future, and perfect tenses.",
        keyPoints: [
          "Simple Present: 'I go to school.' / 'She goes.' (add -s/-es for 3rd person singular)",
          "Simple Past: 'I went to school.' (irregular verbs must be memorised: go→went, take→took)",
          "Simple Future: 'I will go to school.'",
          "Present Continuous: 'I am going to school.' (am/is/are + verb-ing)",
          "Present Perfect: 'I have gone to school.' (have/has + past participle)",
          "Past Perfect: 'I had gone before you arrived.' (had + past participle)",
        ],
        examples: [
          { title: "Irregular verbs to know", text: "go/went/gone | write/wrote/written | see/saw/seen | take/took/taken | bring/brought/brought | buy/bought/bought" },
        ],
      },
      {
        title: "Subject-Verb Agreement",
        content: "The verb must agree with its subject in number (singular or plural).",
        keyPoints: [
          "Singular subject → singular verb: 'The boy runs.'",
          "Plural subject → plural verb: 'The boys run.'",
          "Neither/nor, either/or: verb agrees with the NEARER subject. 'Neither the students nor the teacher WAS present.'",
          "Collective nouns (team, class, committee) take singular verb: 'The team IS ready.'",
          "'Each,' 'every,' 'anyone,' 'everyone' take singular: 'Everyone HAS a pencil.'",
        ],
      },
      {
        title: "Punctuation",
        content: "Correct punctuation is assessed in BECE composition. Key marks to master:",
        keyPoints: [
          "Full stop (.): ends a statement.",
          "Question mark (?): ends a question.",
          "Comma (,): separates items in a list; joins clauses; after introductory phrases.",
          "Apostrophe: for possession (boy's book) and contractions (don't).",
          "Quotation marks (' '): for direct speech. 'She said, \"Come here.\"'",
          "Colon (:): introduces a list or explanation.",
          "Semicolon (;): joins related independent clauses.",
          "Capital letters: start of sentence, proper nouns, 'I', headings.",
        ],
      },
    ],
  },

  {
    id: "note-e4",
    subject: "english",
    topic: "Comprehension Techniques",
    summary: "How to read passages effectively, answer comprehension questions, and score maximum marks in Section B.",
    difficulty: "basic",
    tags: ["comprehension", "reading", "analysis", "BECE"],
    estimatedMinutes: 10,
    subtopics: [
      {
        title: "Before You Read: Skimming & Scanning",
        content: "Use these two strategies to orient yourself before reading carefully.",
        keyPoints: [
          "Skimming: read quickly to get the general idea/topic of the passage.",
          "Scanning: search for specific information (names, dates, key terms) without reading every word.",
          "Read the questions BEFORE reading the passage carefully — know what to look for.",
          "Underline or circle key words in both the questions and the passage.",
        ],
      },
      {
        title: "Types of Comprehension Questions",
        content: "Understanding the question type helps you give the right type of answer.",
        keyPoints: [
          "Literal/factual questions: answer directly from the text. Quote or closely paraphrase. 'According to the passage…'",
          "Inference questions: read between the lines. Use clues in the passage + your knowledge.",
          "Vocabulary questions: 'Find a word that means…' or 'What does X mean in the passage?'",
          "Summary/main idea questions: identify the overall message, not just one detail.",
          "Evaluation questions: 'Do you agree? Give reasons.' Use evidence + your view.",
        ],
      },
      {
        title: "Answering Strategies",
        content: "These habits consistently earn higher marks in comprehension.",
        keyPoints: [
          "Use your OWN words where possible — copying verbatim loses marks for understanding.",
          "For 2-mark questions, give 2 separate points.",
          "Refer to the passage explicitly: 'The writer states that…' / 'According to the passage…'",
          "For vocabulary questions: give both the meaning AND use it in a sentence.",
          "Avoid one-word answers unless specifically asked.",
          "Check that your answer is grammatically correct and makes sense as a standalone sentence.",
        ],
      },
    ],
  },

  // ======================== INTEGRATED SCIENCE ========================

  {
    id: "note-s1",
    subject: "science",
    topic: "Living Things: Cells, Plants & Animals",
    summary: "Cell structure, plant and animal biology, classification, and life processes — core BECE science topics.",
    difficulty: "basic",
    tags: ["cells", "plants", "animals", "biology", "BECE"],
    estimatedMinutes: 16,
    subtopics: [
      {
        title: "The Cell: Basic Unit of Life",
        content: "All living things are made of cells. Cells carry out all life processes.",
        keyPoints: [
          "Cell membrane: controls what enters and exits the cell.",
          "Nucleus: contains genetic material (DNA); controls cell activities. The 'brain' of the cell.",
          "Cytoplasm: jelly-like fluid filling the cell; site of many chemical reactions.",
          "Mitochondria: releases energy from food through respiration. 'Powerhouse of the cell.'",
          "Ribosomes: where proteins are made.",
          "PLANT cells also have: Cell wall (rigid, made of cellulose), Chloroplasts (contain chlorophyll for photosynthesis), Large central vacuole (stores water and sap).",
          "ANIMAL cells do NOT have cell wall, chloroplasts, or large central vacuole.",
        ],
      },
      {
        title: "Photosynthesis",
        content: "The process by which green plants make food using light energy.",
        formula: "6CO₂ + 6H₂O → (light/chlorophyll) → C₆H₁₂O₆ + 6O₂\n(Carbon dioxide + Water → Glucose + Oxygen)",
        keyPoints: [
          "Occurs in the chloroplasts, which contain the green pigment chlorophyll.",
          "Requires: light, carbon dioxide (from air), and water (from roots).",
          "Produces: glucose (food) and oxygen (released into air).",
          "Factors affecting rate: light intensity, CO₂ concentration, temperature.",
          "Starch test: add iodine → blue-black = starch present (positive result).",
        ],
      },
      {
        title: "Respiration",
        content: "The process by which living organisms release energy from food.",
        formula: "Aerobic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy\nAnaerobic (in yeast): Glucose → Ethanol + CO₂ + (small amount of energy)",
        keyPoints: [
          "Aerobic respiration requires oxygen; produces CO₂, water, and lots of energy.",
          "Anaerobic respiration occurs WITHOUT oxygen; produces less energy.",
          "In muscles during intense exercise: glucose → lactic acid (anaerobic).",
          "Respiration occurs in ALL living cells, 24 hours a day.",
          "Difference from breathing: breathing is the physical movement of air; respiration is a chemical process.",
        ],
      },
      {
        title: "Classification of Living Things",
        content: "Living things are grouped into kingdoms based on shared characteristics.",
        keyPoints: [
          "Five kingdoms: Monera (bacteria), Protista (amoeba, algae), Fungi (mushrooms), Plantae (plants), Animalia (animals).",
          "Vertebrates have a backbone: fish, amphibians, reptiles, birds, mammals (FARBM).",
          "Invertebrates have NO backbone: insects, spiders, snails, worms, crabs.",
          "Mammals: warm-blooded, give birth to live young (mostly), have hair/fur, feed young with milk.",
          "Amphibians: live both on land and in water; examples: frog, toad, salamander.",
        ],
      },
    ],
  },

  {
    id: "note-s2",
    subject: "science",
    topic: "Forces, Motion & Energy",
    summary: "Newton's laws, types of forces, speed/velocity/acceleration, energy forms and conversion.",
    difficulty: "intermediate",
    tags: ["forces", "motion", "energy", "physics", "BECE"],
    estimatedMinutes: 14,
    subtopics: [
      {
        title: "Forces and Newton's Laws",
        content: "A force is a push or pull that can change the shape, speed, or direction of an object.",
        formula: "Force (F) = mass (m) × acceleration (a) → F = ma | Weight = mass × g (g ≈ 10 N/kg)",
        keyPoints: [
          "Newton's 1st Law: An object remains at rest or moves in a straight line unless acted on by a net force.",
          "Newton's 2nd Law: F = ma. Greater force → greater acceleration. Greater mass → less acceleration for same force.",
          "Newton's 3rd Law: Every action has an equal and opposite reaction.",
          "Types of force: gravitational, magnetic, frictional, upthrust, tension, normal reaction.",
          "Friction opposes motion and produces heat. Can be useful (brakes) or a problem (wear on parts).",
        ],
        examples: [
          { title: "F = ma example", text: "Force = 30 N, mass = 6 kg → a = F/m = 30/6 = 5 m/s²" },
          { title: "Weight", text: "Mass = 70 kg, g = 10 N/kg → Weight = 70 × 10 = 700 N" },
        ],
      },
      {
        title: "Speed, Velocity & Acceleration",
        content: "Describing how objects move.",
        formula: "Speed = Distance / Time | Velocity = Displacement / Time (direction matters)\nAcceleration = (v − u) / t (where v = final speed, u = initial speed)",
        keyPoints: [
          "Speed is a scalar (magnitude only); velocity is a vector (magnitude + direction).",
          "Average speed = total distance / total time.",
          "Acceleration is positive when speeding up, negative (deceleration) when slowing down.",
        ],
        examples: [
          { title: "Car travels 120 km in 2 hours", text: "Speed = 120/2 = 60 km/h" },
          { title: "Car accelerates from 10 m/s to 30 m/s in 5 s", text: "Acceleration = (30−10)/5 = 4 m/s²" },
        ],
      },
      {
        title: "Forms of Energy & Conservation",
        content: "Energy cannot be created or destroyed — it can only be converted from one form to another.",
        keyPoints: [
          "Forms: kinetic, potential (gravitational, elastic), thermal (heat), chemical, electrical, light, sound, nuclear.",
          "Law of Conservation of Energy: total energy remains constant in a closed system.",
          "Efficiency = (useful energy output / total energy input) × 100%.",
          "Energy conversion examples: electric kettle (electrical → thermal + sound), solar panel (light → electrical), car engine (chemical → kinetic + heat).",
        ],
        examples: [
          { title: "Efficiency of a motor", text: "Input = 1000 J, useful output = 800 J → Efficiency = (800/1000)×100 = 80%" },
        ],
      },
    ],
  },

  {
    id: "note-s3",
    subject: "science",
    topic: "Matter, Atoms & Chemical Changes",
    summary: "Structure of matter, atomic theory, chemical vs physical changes, acids and bases, and common reactions.",
    difficulty: "intermediate",
    tags: ["matter", "atoms", "chemistry", "acids", "BECE"],
    estimatedMinutes: 14,
    subtopics: [
      {
        title: "States of Matter",
        content: "Matter exists in three main states: solid, liquid, and gas.",
        keyPoints: [
          "Solid: fixed shape, fixed volume, particles vibrate in fixed positions.",
          "Liquid: takes shape of container, fixed volume, particles slide past each other.",
          "Gas: no fixed shape, no fixed volume, particles move freely and rapidly.",
          "Melting: solid → liquid (at melting point) | Freezing: liquid → solid",
          "Evaporation/Boiling: liquid → gas | Condensation: gas → liquid",
          "Sublimation: solid → gas directly (e.g., iodine, dry ice/solid CO₂)",
        ],
      },
      {
        title: "Atoms and the Periodic Table",
        content: "Atoms are the basic building blocks of matter.",
        keyPoints: [
          "Atom contains: protons (positive, in nucleus), neutrons (neutral, in nucleus), electrons (negative, orbit nucleus).",
          "Atomic number = number of protons = number of electrons (in neutral atom).",
          "Mass number = protons + neutrons. So: neutrons = mass number − atomic number.",
          "Elements are arranged in the Periodic Table by increasing atomic number.",
          "Groups (columns): elements with same number of outer electrons → similar properties.",
          "Periods (rows): elements with same number of electron shells.",
        ],
        examples: [
          { title: "Carbon: atomic number 6, mass number 12", text: "Protons = 6, Electrons = 6, Neutrons = 12 − 6 = 6" },
        ],
      },
      {
        title: "Acids, Bases & pH",
        content: "Acids and bases are important classes of chemicals with distinct properties.",
        keyPoints: [
          "Acids: pH < 7. Taste sour. Turn blue litmus RED. Examples: HCl (hydrochloric), H₂SO₄ (sulphuric), CH₃COOH (acetic/vinegar).",
          "Bases: pH > 7. Feel slippery/soapy. Turn red litmus BLUE. Examples: NaOH (sodium hydroxide), Ca(OH)₂ (lime water).",
          "Neutral: pH = 7. Examples: pure water, common salt solution.",
          "Neutralisation: acid + base → salt + water.",
          "Universal indicator / pH meter used to measure pH.",
          "Common reactions: acid + metal → salt + hydrogen gas; acid + carbonate → salt + water + CO₂.",
        ],
        examples: [
          { title: "Neutralisation example", text: "HCl + NaOH → NaCl + H₂O (hydrochloric acid + sodium hydroxide → common salt + water)" },
        ],
      },
    ],
  },

  // ======================== SOCIAL STUDIES ========================

  {
    id: "note-ss1",
    subject: "social_studies",
    topic: "Ghana: History & Independence",
    summary: "Ghana's pre-colonial history, colonial period, independence movement, key figures, and post-independence development.",
    difficulty: "intermediate",
    tags: ["Ghana history", "independence", "Nkrumah", "colonial", "BECE"],
    estimatedMinutes: 16,
    subtopics: [
      {
        title: "Pre-Colonial Ghana: Early States",
        content: "Before British colonisation, the Gold Coast (now Ghana) had powerful kingdoms and trading empires.",
        keyPoints: [
          "Ashanti Empire (Asante Kingdom): Founded in the late 17th century under Osei Tutu and Okyeame Anokye. Gold stool (Sika Dwa) symbolises unity and the soul of the Ashanti nation. Capital: Kumasi.",
          "Fante Confederacy: Coastal states (Fante people) that formed an alliance. Later signed the Bond of 1844 with the British.",
          "Dagomba, Gonja, and other northern states: Important in trade across the Sahara.",
          "Gold Coast's wealth: Gold (hence the name), cocoa, palm oil, and the trans-Saharan trade.",
          "Slave trade: Ghana was tragically involved — Elmina Castle and Cape Coast Castle were key slave trade centres.",
        ],
      },
      {
        title: "Colonial Period",
        content: "The British gradually took control of the Gold Coast during the 19th century.",
        keyPoints: [
          "Bond of 1844: Fante chiefs agreed to British protection — the beginning of formal colonial control.",
          "1874: Gold Coast formally declared a British colony.",
          "Ashanti-British Wars: Multiple conflicts (1823–1900). Final annexation of Ashanti in 1902.",
          "Northern Territories Protectorate: North brought under British control by 1901.",
          "Trans-Volta Togoland: After WWI, part of German Togoland placed under British administration.",
        ],
      },
      {
        title: "The Road to Independence",
        content: "The independence movement grew rapidly after World War II.",
        keyPoints: [
          "1947: United Gold Coast Convention (UGCC) formed by J.B. Danquah, invited Nkrumah as General Secretary.",
          "1948: Accra Riots — ex-servicemen protested; 29 killed by colonial police. Watershed moment.",
          "1949: Kwame Nkrumah broke from UGCC to form the Convention People's Party (CPP). Slogan: 'Self-Government Now.'",
          "1950: Positive Action campaign — strikes and boycotts. Nkrumah imprisoned.",
          "1951: CPP won general election. Nkrumah released from prison; became Prime Minister.",
          "1957, 6th March: Ghana declared independence — first sub-Saharan African country to gain independence.",
          "1960: Ghana became a Republic; Nkrumah became first President.",
          "1966: Military coup (NLC) overthrew Nkrumah while he was abroad.",
        ],
      },
      {
        title: "Ghana's Constitutions & Democracy",
        content: "Ghana has alternated between civilian and military rule, with four republican constitutions.",
        keyPoints: [
          "First Republic (1960–1966): Nkrumah declared one-party state — CPP only party.",
          "Military rule (1966–1969; 1972–1979; 1981–1992): National Liberation Council, National Redemption Council, PNDC under Rawlings.",
          "Second Republic (1969–1972): Busia's Progress Party won elections.",
          "Third Republic (1979–1981): Limann's People's National Party.",
          "Fourth Republic (1993–present): Multi-party democracy. NDC and NPP have alternated power peacefully.",
          "1992 Constitution: Establishes the Fourth Republic. Guarantees fundamental human rights, separation of powers, multiparty democracy.",
          "Presidential term: 4 years, maximum 2 terms.",
        ],
      },
    ],
  },

  {
    id: "note-ss2",
    subject: "social_studies",
    topic: "Government & Democracy",
    summary: "Types of government, Ghana's governmental structure, rights and responsibilities of citizens, and the role of institutions.",
    difficulty: "basic",
    tags: ["government", "democracy", "rights", "citizenship", "BECE"],
    estimatedMinutes: 14,
    subtopics: [
      {
        title: "Types of Government",
        content: "Different systems determine how countries are governed.",
        keyPoints: [
          "Democracy: power belongs to the people through free elections. Features: rule of law, free press, human rights.",
          "Monarchy: ruled by a king or queen. Constitutional monarchy (UK): monarch is head of state but parliament governs. Absolute monarchy: monarch has total power.",
          "Oligarchy: ruled by a small group (military or elite).",
          "Dictatorship: one person holds all power, usually by force; no free elections.",
          "Theocracy: religious leaders govern; law based on religion.",
          "Ghana operates as a Presidential Constitutional Democracy.",
        ],
      },
      {
        title: "Ghana's Three Arms of Government",
        content: "Power in Ghana is divided among three branches to prevent abuse.",
        keyPoints: [
          "Executive: The President, Vice President, and Cabinet. Implements laws and runs day-to-day governance. President is Head of State, Head of Government, and Commander-in-Chief.",
          "Legislature: Parliament (275 Members of Parliament). Makes laws (acts of parliament), approves budget, oversees executive.",
          "Judiciary: Courts (Supreme Court → Court of Appeal → High Court → Circuit Court → District Court). Interprets laws, settles disputes, protects rights. Independent from executive and legislature.",
          "Principle of separation of powers: each arm operates independently to prevent concentration of power.",
          "Checks and balances: each arm can limit the power of others. E.g., Parliament can impeach the President; courts can declare laws unconstitutional.",
        ],
      },
      {
        title: "Rights and Responsibilities of Citizens",
        content: "Rights are entitlements; responsibilities are duties. They go hand in hand.",
        keyPoints: [
          "Rights (1992 Constitution): right to vote (18+), right to education, freedom of speech, freedom of movement, freedom of religion, right to a fair trial, right to life.",
          "Responsibilities: pay taxes, obey laws, vote responsibly, protect the environment, respect others' rights, participate in community development.",
          "National service: young graduates serve the nation for 1 year.",
          "Good citizenship: active participation in democracy and community.",
        ],
      },
      {
        title: "Key Government Institutions",
        content: "Various institutions support Ghana's governance.",
        keyPoints: [
          "Electoral Commission (EC): conducts free and fair elections. Independent of government.",
          "National Commission for Civic Education (NCCE): promotes civic awareness and democratic values.",
          "Commission on Human Rights and Administrative Justice (CHRAJ): investigates human rights abuses and corruption.",
          "National Development Planning Commission (NDPC): plans national development.",
          "Ghana Police Service: maintains law and order.",
          "Ghana Armed Forces: defends the nation's sovereignty.",
        ],
      },
    ],
  },

  {
    id: "note-ss3",
    subject: "social_studies",
    topic: "Environment, Resources & Development",
    summary: "Ghana's natural resources, environmental challenges, sustainable development, and management strategies.",
    difficulty: "basic",
    tags: ["environment", "resources", "development", "deforestation", "BECE"],
    estimatedMinutes: 13,
    subtopics: [
      {
        title: "Ghana's Natural Resources",
        content: "Ghana is richly endowed with natural resources that drive economic development.",
        keyPoints: [
          "Minerals: Gold (world's 6th largest producer), diamond, manganese, bauxite, oil (Jubilee Fields, offshore), natural gas.",
          "Agricultural resources: cocoa (world's 2nd largest producer), timber, rubber, palm oil, coffee.",
          "Water resources: Volta River Basin, Lake Volta (world's largest man-made lake), rivers (Pra, Ankobra, Tano, Offin).",
          "Land: fertile agricultural land in forest and transitional zones.",
          "Marine resources: Atlantic Ocean coastline — fishing is a major livelihood.",
        ],
      },
      {
        title: "Environmental Problems in Ghana",
        content: "Environmental degradation threatens sustainable development in Ghana.",
        keyPoints: [
          "Deforestation: illegal logging, charcoal production, farming. Ghana loses thousands of hectares of forest yearly.",
          "Galamsey (illegal small-scale mining): pollutes rivers with chemicals (mercury, cyanide), degrades farmland.",
          "Flooding: poor urban drainage, building on floodplains, blocked gutters in cities like Accra and Kumasi.",
          "Pollution: plastic waste in rivers and ocean, vehicle emissions in cities, industrial effluents.",
          "Soil erosion: removal of vegetation cover leads to gully erosion, especially in Northern Ghana.",
          "Desertification: southward advance of the desert in the north; loss of vegetation.",
        ],
      },
      {
        title: "Sustainable Development",
        content: "Development that meets present needs without compromising the ability of future generations to meet their own needs (Brundtland definition).",
        keyPoints: [
          "Three pillars: economic growth, social equity, environmental protection.",
          "Sustainable Development Goals (SDGs): 17 goals set by the UN for 2030; Ghana is committed to all.",
          "Renewable energy: Ghana's Bui Dam (hydroelectric), solar farms, wind energy are sustainable alternatives.",
          "Reforestation: planting trees to replace those cut down. Ghana Green Ghana Project.",
          "Waste management: composting, recycling, proper landfill sites.",
          "Education: informing citizens about environmental protection is key to sustainability.",
        ],
      },
    ],
  },
];

export function getNotesBySubject(subject: Subject): StudyNote[] {
  return STUDY_NOTES.filter((n) => n.subject === subject);
}

export function getNoteById(id: string): StudyNote | undefined {
  return STUDY_NOTES.find((n) => n.id === id);
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  STUDY_NOTES.forEach((n) => n.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}

export function getNotesByDifficulty(difficulty: StudyNote["difficulty"]): StudyNote[] {
  return STUDY_NOTES.filter((n) => n.difficulty === difficulty);
}
