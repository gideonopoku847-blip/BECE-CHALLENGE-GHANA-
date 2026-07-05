import AsyncStorage from "@react-native-async-storage/async-storage";
import { SubjectStat } from "@/context/AuthContext";
import { SUBJECTS } from "@/constants/questions";

export interface WeakTopic {
  subject: string;
  subjectName: string;
  accuracy: number;
  questionsAnswered: number;
  priority: "critical" | "high" | "medium";
}

export interface StudyGoal {
  id: string;
  date: string;
  target: number;
  completed: number;
  type: "questions" | "minutes" | "score";
  label: string;
}

export interface StudyPlanDay {
  day: string;
  subject: string;
  subjectName: string;
  activity: string;
  duration: number;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

export interface AIExplanation {
  questionId: string;
  explanation: string;
  tip: string;
  relatedConcept: string;
  difficulty: string;
}

export interface TutorMessage {
  id: string;
  role: "user" | "tutor";
  text: string;
  timestamp: number;
}

const CACHE_KEY_TUTOR = "@bece_tutor_chat";
const CACHE_KEY_GOALS = "@bece_daily_goals";
const CACHE_KEY_STUDY_PLAN = "@bece_study_plan";

const SUBJECT_TIPS: Record<string, string[]> = {
  mathematics: [
    "Always show your working — partial marks count in BECE.",
    "Memorise the multiplication tables up to 12×12.",
    "Practice mental arithmetic daily for speed.",
    "Draw diagrams for geometry questions to visualise the problem.",
    "Check your answer by substituting back into the equation.",
  ],
  english: [
    "Read the passage twice before answering comprehension questions.",
    "Identify the topic sentence in each paragraph.",
    "Use context clues to determine the meaning of unfamiliar words.",
    "For essays, plan your introduction, body, and conclusion first.",
    "Review common grammar rules: subject-verb agreement, tenses, punctuation.",
  ],
  science: [
    "Learn the scientific method: observation, hypothesis, experiment, conclusion.",
    "Memorise the periodic table symbols for the first 20 elements.",
    "Understand the difference between physical and chemical changes.",
    "Practice drawing and labelling diagrams of cells, plants, and body organs.",
    "Link cause and effect in ecological and biological processes.",
  ],
  social_studies: [
    "Create timeline charts for Ghana's historical events.",
    "Understand the three arms of government and their functions.",
    "Learn the names of Ghana's regions and their capitals.",
    "Connect current events to topics in civic education.",
    "Memorise important dates: Independence 1957, Republic 1960.",
  ],
};

const TUTOR_KNOWLEDGE: Record<string, string> = {
  "what is bece": "BECE stands for Basic Education Certificate Examination. It is the national examination taken by Junior High School (JHS) students in Ghana at the end of JHS 3. It covers Mathematics, English Language, Integrated Science, Social Studies, and other subjects.",
  "how to pass": "To pass BECE you need consistent practice, mastering past questions, understanding concepts deeply (not memorising), and managing your time during the exam. Use this app daily!",
  "mathematics": "Mathematics in BECE covers Number & Numerals, Algebra, Geometry, Statistics, and Problem Solving. Always show your working for Section B questions.",
  "english": "English Language covers Composition, Comprehension, Vocabulary, Grammar, and Literature. Read widely and practise writing essays regularly.",
  "science": "Integrated Science covers Biology, Chemistry, Physics, and Earth Science. Understanding concepts and being able to apply them is key.",
  "social studies": "Social Studies covers Ghana's History, Geography, Civic Education, and Economics. Learn the key facts about Ghana's governance and natural resources.",
  "streak": "Your streak shows how many consecutive days you have studied. Keeping your streak alive builds good study habits — aim for a 7-day streak!",
  "coins": "Coins are earned by answering questions correctly. They reflect your effort and can help you track your progress on the leaderboard.",
  "section b": "Section B questions require written answers and essays. You will be awarded marks based on content, organisation, and language use. Practice is essential.",
  "mock exam": "The Mock Exam simulates the real BECE experience with timed sections. It helps you practise time management — a crucial skill for the actual exam.",
  "past questions": "Practising past BECE questions (2021–2023) is one of the most effective revision strategies. Patterns in questions often repeat across years.",
  "study notes": "Study notes summarise key concepts topic by topic. Use them for quick revision, especially in the week before your exam.",
  "weak": "Weak topic detection analyses your quiz performance to find subjects where you score below 60%. Focus on these topics to improve your overall grade.",
  "study plan": "Your personalised study plan schedules daily revision activities based on your performance and the number of days left before your exam.",
  "daily goal": "Your daily goal sets a target number of questions to answer each day. Meeting your daily goal keeps you on track for exam readiness.",
  "default": "That's a great question! Keep practising with quizzes and study notes in this app. If you have a specific subject or topic question, ask me about it!",
};

function matchTutorQuery(query: string): string {
  const lower = query.toLowerCase();
  for (const key of Object.keys(TUTOR_KNOWLEDGE)) {
    if (key !== "default" && lower.includes(key)) {
      return TUTOR_KNOWLEDGE[key];
    }
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return "Hello! I am your BECE AI Tutor. I can answer questions about BECE subjects, exam strategies, and how to use this app. What would you like to know?";
  }
  if (lower.includes("thank")) {
    return "You are welcome! Keep studying hard and you will do great in your BECE. Is there anything else I can help you with?";
  }
  if (lower.includes("help")) {
    return "I can help you with:\n• BECE subject explanations\n• Study tips and strategies\n• Understanding your weak topics\n• Exam preparation advice\n\nJust ask me anything!";
  }
  return TUTOR_KNOWLEDGE["default"];
}

export const AIService = {
  getWeakTopics(subjectStats: SubjectStat[]): WeakTopic[] {
    const weak: WeakTopic[] = [];
    for (const stat of subjectStats) {
      if (stat.totalAnswered < 3) continue;
      const accuracy = (stat.correct / stat.totalAnswered) * 100;
      if (accuracy < 75) {
        const subj = SUBJECTS.find((s) => s.id === stat.subject);
        weak.push({
          subject: stat.subject,
          subjectName: subj?.name ?? stat.subject,
          accuracy: Math.round(accuracy),
          questionsAnswered: stat.totalAnswered,
          priority: accuracy < 40 ? "critical" : accuracy < 60 ? "high" : "medium",
        });
      }
    }
    return weak.sort((a, b) => a.accuracy - b.accuracy);
  },

  getQuizRecommendations(subjectStats: SubjectStat[]): { subject: string; reason: string; route: string }[] {
    const recs: { subject: string; reason: string; route: string }[] = [];
    const weak = AIService.getWeakTopics(subjectStats);
    for (const w of weak.slice(0, 2)) {
      recs.push({
        subject: w.subjectName,
        reason: `Your accuracy is ${w.accuracy}% — needs improvement`,
        route: `/quiz/difficulty-select?subject=${w.subject}`,
      });
    }
    const unattempted = SUBJECTS.filter((s) => !subjectStats.find((st) => st.subject === s.id));
    for (const u of unattempted.slice(0, 2)) {
      recs.push({ subject: u.name, reason: "Not started yet", route: `/quiz/difficulty-select?subject=${u.id}` });
    }
    return recs.slice(0, 3);
  },

  getTopicRecommendations(subjectStats: SubjectStat[]): string[] {
    const weak = AIService.getWeakTopics(subjectStats);
    const topics: string[] = [];
    for (const w of weak) {
      const tips = SUBJECT_TIPS[w.subject] ?? [];
      if (tips.length) topics.push(`${w.subjectName}: ${tips[0]}`);
    }
    if (topics.length === 0) {
      topics.push("Mathematics: Practice algebra and number work daily.");
      topics.push("English: Read past comprehension passages for fluency.");
    }
    return topics.slice(0, 4);
  },

  generateStudyPlan(subjectStats: SubjectStat[], streak: number): StudyPlanDay[] {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const weak = AIService.getWeakTopics(subjectStats);
    const plan: StudyPlanDay[] = [];
    const activities = [
      "MCQ Quiz (20 questions)",
      "Study Notes Review",
      "Section B Practice",
      "Past Questions",
      "Mock Exam",
      "Weak Topic Drill",
      "Full Subject Review",
    ];
    for (let i = 0; i < 7; i++) {
      const subj = weak[i % Math.max(1, weak.length)] ?? {
        subject: SUBJECTS[i % 4].id,
        subjectName: SUBJECTS[i % 4].name,
        accuracy: 70,
        priority: "medium" as const,
      };
      plan.push({
        day: days[i],
        subject: subj.subject,
        subjectName: subj.subjectName,
        activity: activities[i % activities.length],
        duration: subj.priority === "critical" ? 60 : subj.priority === "high" ? 45 : 30,
        priority: subj.priority === "critical" ? "high" : subj.priority === "high" ? "medium" : "low",
        completed: false,
      });
    }
    return plan;
  },

  getAIExplanation(questionText: string, correctAnswer: string, subject: string): AIExplanation {
    const tips = SUBJECT_TIPS[subject] ?? SUBJECT_TIPS["mathematics"];
    const tip = tips[Math.floor(Math.random() * tips.length)];
    return {
      questionId: questionText.slice(0, 20),
      explanation: `The correct answer is: "${correctAnswer}". ${getSubjectExplanationHint(subject, questionText)}`,
      tip,
      relatedConcept: getRelatedConcept(subject, questionText),
      difficulty: "Review this concept in your Study Notes and past questions.",
    };
  },

  async getTutorResponse(message: string): Promise<string> {
    await new Promise((r) => setTimeout(r, 600));
    return matchTutorQuery(message);
  },

  async getChatHistory(): Promise<TutorMessage[]> {
    try {
      const stored = await AsyncStorage.getItem(CACHE_KEY_TUTOR);
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  },

  async saveChatMessage(msg: TutorMessage): Promise<void> {
    const history = await AIService.getChatHistory();
    const updated = [...history, msg].slice(-100);
    await AsyncStorage.setItem(CACHE_KEY_TUTOR, JSON.stringify(updated));
  },

  async clearChat(): Promise<void> {
    await AsyncStorage.removeItem(CACHE_KEY_TUTOR);
  },

  async getDailyGoal(): Promise<StudyGoal> {
    try {
      const stored = await AsyncStorage.getItem(CACHE_KEY_GOALS);
      if (stored) {
        const goal: StudyGoal = JSON.parse(stored);
        if (goal.date === new Date().toDateString()) return goal;
      }
    } catch {}
    const newGoal: StudyGoal = {
      id: Date.now().toString(),
      date: new Date().toDateString(),
      target: 20,
      completed: 0,
      type: "questions",
      label: "Answer 20 questions today",
    };
    await AsyncStorage.setItem(CACHE_KEY_GOALS, JSON.stringify(newGoal));
    return newGoal;
  },

  async updateDailyGoalProgress(questionsAnswered: number): Promise<void> {
    const goal = await AIService.getDailyGoal();
    goal.completed = Math.min(goal.target, goal.completed + questionsAnswered);
    await AsyncStorage.setItem(CACHE_KEY_GOALS, JSON.stringify(goal));
  },

  async getStudyPlanCached(subjectStats: SubjectStat[], streak: number): Promise<StudyPlanDay[]> {
    try {
      const stored = await AsyncStorage.getItem(CACHE_KEY_STUDY_PLAN);
      if (stored) {
        const { date, plan } = JSON.parse(stored);
        const dayOfWeek = new Date().getDay();
        if (date === new Date().toDateString() || dayOfWeek !== 1) return plan;
      }
    } catch {}
    const plan = AIService.generateStudyPlan(subjectStats, streak);
    await AsyncStorage.setItem(CACHE_KEY_STUDY_PLAN, JSON.stringify({ date: new Date().toDateString(), plan }));
    return plan;
  },

  getWeeklyReport(subjectStats: SubjectStat[], streak: number, totalScore: number, coins: number) {
    const totalAnswered = subjectStats.reduce((a, s) => a + s.totalAnswered, 0);
    const totalCorrect = subjectStats.reduce((a, s) => a + s.correct, 0);
    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const weak = AIService.getWeakTopics(subjectStats);
    const best = [...subjectStats].sort((a, b) =>
      (b.correct / Math.max(1, b.totalAnswered)) - (a.correct / Math.max(1, a.totalAnswered))
    )[0];
    const bestSubj = best ? SUBJECTS.find((s) => s.id === best.subject)?.name ?? best.subject : "None yet";

    return {
      period: "This Week",
      totalQuestions: totalAnswered,
      totalCorrect,
      accuracy,
      streak,
      totalScore,
      coins,
      bestSubject: bestSubj,
      weakSubjects: weak.slice(0, 2).map((w) => w.subjectName),
      recommendations: AIService.getTopicRecommendations(subjectStats).slice(0, 3),
      grade: accuracy >= 80 ? "A" : accuracy >= 70 ? "B" : accuracy >= 60 ? "C" : accuracy >= 50 ? "D" : "F",
      message: getProgressMessage(accuracy, streak),
    };
  },

  getMonthlyReport(subjectStats: SubjectStat[], streak: number, totalScore: number, coins: number, joinedAt: string) {
    const weekly = AIService.getWeeklyReport(subjectStats, streak, totalScore, coins);
    const daysActive = Math.ceil((Date.now() - new Date(joinedAt).getTime()) / 86400000);
    return {
      ...weekly,
      period: "This Month",
      daysActive,
      averagePerDay: daysActive > 0 ? Math.round(weekly.totalQuestions / daysActive) : 0,
      projectedScore: Math.round(weekly.accuracy * 1.05),
      examReadiness: weekly.accuracy >= 70 ? "Good" : weekly.accuracy >= 50 ? "Needs Work" : "Critical",
    };
  },

  getSmartRevisionSuggestions(subjectStats: SubjectStat[]): string[] {
    const suggestions: string[] = [];
    const weak = AIService.getWeakTopics(subjectStats);
    if (weak.length === 0) {
      suggestions.push("Great work! Maintain your accuracy by doing daily quizzes.");
      suggestions.push("Try mock exams to simulate real BECE conditions.");
      suggestions.push("Review Section B to strengthen written answers.");
    } else {
      for (const w of weak.slice(0, 3)) {
        suggestions.push(`Revise ${w.subjectName} — your accuracy is only ${w.accuracy}%. Focus on weak areas.`);
      }
      suggestions.push("Use Study Notes for quick concept reviews before quizzes.");
    }
    return suggestions;
  },
};

function getSubjectExplanationHint(subject: string, question: string): string {
  const hints: Record<string, string> = {
    mathematics: "In Mathematics, always identify what is being asked, write down what you know, then apply the correct formula or method step by step.",
    english: "In English, look for key words in the question and the passage. The answer is usually supported by evidence in the text.",
    science: "In Science, think about the underlying principle or law that applies. Recall similar examples from your notes.",
    social_studies: "In Social Studies, link your answer to what you have learned about Ghana's history, geography, or government.",
  };
  return hints[subject] ?? "Review this concept carefully in your study notes.";
}

function getRelatedConcept(subject: string, question: string): string {
  const concepts: Record<string, string[]> = {
    mathematics: ["Number & Numerals", "Algebra", "Geometry", "Statistics", "Fractions", "Percentages"],
    english: ["Comprehension", "Grammar", "Vocabulary", "Essay Writing", "Literature"],
    science: ["Biology", "Chemistry", "Physics", "Earth Science", "Ecology"],
    social_studies: ["Ghana History", "Civic Education", "Geography", "Economics", "Culture"],
  };
  const list = concepts[subject] ?? ["General Knowledge"];
  return list[Math.floor(Math.random() * list.length)];
}

function getProgressMessage(accuracy: number, streak: number): string {
  if (accuracy >= 80 && streak >= 7) return "Outstanding! You are exam-ready. Keep this momentum!";
  if (accuracy >= 70) return "You are doing well! A few more weeks of consistent practice will make you unstoppable.";
  if (accuracy >= 60) return "Good progress! Focus on your weak subjects and you will see rapid improvement.";
  if (streak >= 5) return "Great streak! Your consistency is admirable — now push harder on accuracy.";
  return "Every practice session counts. Set a daily goal and stick to it — you can do this!";
}
