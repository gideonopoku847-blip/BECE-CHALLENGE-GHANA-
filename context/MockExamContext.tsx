import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { Question } from "@/constants/questions";
import { SectionBQuestion } from "@/constants/section-b-questions";

export type MockSection = "A" | "B" | "complete";

export interface MockAnswerA {
  questionIndex: number;
  selectedIndex: number;
  correct: boolean;
}

export interface MockAnswerB {
  questionId: string;
  answers: { part: string; text: string }[];
  selfScores: { part: string; score: number }[];
  selfTotal: number;
  maxMarks: number;
}

export interface MockExamConfig {
  subject: string;
  durationMinutes: number;
  sectionACount: number;
  sectionBCount: number;
}

export interface MockExamSession {
  config: MockExamConfig;
  sectionAQuestions: Question[];
  sectionBQuestions: SectionBQuestion[];
  answersA: MockAnswerA[];
  answersB: MockAnswerB[];
  currentSection: MockSection;
  currentIndexA: number;
  currentIndexB: number;
  startedAt: string;
  completedAt?: string;
  timeRemainingSeconds: number;
}

export interface MockExamResult {
  config: MockExamConfig;
  sectionAScore: number;
  sectionATotal: number;
  sectionAPercent: number;
  sectionBScore: number;
  sectionBTotal: number;
  sectionBPercent: number;
  overallPercent: number;
  grade: string;
  answersA: MockAnswerA[];
  answersB: MockAnswerB[];
  sectionAQuestions: Question[];
  sectionBQuestions: SectionBQuestion[];
  completedAt: string;
  durationTaken: number;
}

interface MockExamContextType {
  session: MockExamSession | null;
  result: MockExamResult | null;
  startExam: (config: MockExamConfig, sectionA: Question[], sectionB: SectionBQuestion[]) => void;
  answerSectionA: (selectedIndex: number) => void;
  nextSectionA: () => void;
  moveToSectionB: () => void;
  updateSectionBAnswer: (questionId: string, part: string, text: string) => void;
  scoreSectionBPart: (questionId: string, part: string, score: number) => void;
  finishExam: () => void;
  clearExam: () => void;
}

const MockExamContext = createContext<MockExamContextType | null>(null);

function computeGrade(percent: number): string {
  if (percent >= 80) return "A1 — Excellent";
  if (percent >= 70) return "B2 — Very Good";
  if (percent >= 60) return "B3 — Good";
  if (percent >= 55) return "C4 — Credit";
  if (percent >= 50) return "C5 — Credit";
  if (percent >= 45) return "C6 — Credit";
  if (percent >= 40) return "D7 — Pass";
  if (percent >= 35) return "E8 — Pass";
  return "F9 — Fail";
}

export function MockExamProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<MockExamSession | null>(null);
  const [result, setResult] = useState<MockExamResult | null>(null);
  const sessionRef = useRef<MockExamSession | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (session && session.currentSection !== "complete" && !timerRef.current) {
      startTimeRef.current = Date.now();
      timerRef.current = setInterval(() => {
        setSession((prev) => {
          if (!prev || prev.currentSection === "complete") {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = null;
            return prev;
          }
          const newTime = prev.timeRemainingSeconds - 1;
          if (newTime <= 0) {
            if (timerRef.current) clearInterval(timerRef.current);
            timerRef.current = null;
            return { ...prev, timeRemainingSeconds: 0, currentSection: "complete" };
          }
          const updated = { ...prev, timeRemainingSeconds: newTime };
          sessionRef.current = updated;
          return updated;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [session?.currentSection]);

  const startExam = useCallback(
    (config: MockExamConfig, sectionA: Question[], sectionB: SectionBQuestion[]) => {
      if (timerRef.current) clearInterval(timerRef.current);
      const answersB: MockAnswerB[] = sectionB.map((q) => ({
        questionId: q.id,
        answers: q.parts.map((p) => ({ part: p.part, text: "" })),
        selfScores: q.parts.map((p) => ({ part: p.part, score: 0 })),
        selfTotal: 0,
        maxMarks: q.totalMarks,
      }));
      const newSession: MockExamSession = {
        config,
        sectionAQuestions: sectionA,
        sectionBQuestions: sectionB,
        answersA: [],
        answersB,
        currentSection: "A",
        currentIndexA: 0,
        currentIndexB: 0,
        startedAt: new Date().toISOString(),
        timeRemainingSeconds: config.durationMinutes * 60,
      };
      setSession(newSession);
      sessionRef.current = newSession;
      setResult(null);
      timerRef.current = null;
    },
    []
  );

  const answerSectionA = useCallback((selectedIndex: number) => {
    setSession((prev) => {
      if (!prev) return null;
      const q = prev.sectionAQuestions[prev.currentIndexA];
      if (!q) return prev;
      const answer: MockAnswerA = {
        questionIndex: prev.currentIndexA,
        selectedIndex,
        correct: selectedIndex === q.correctIndex,
      };
      const answersA = [...prev.answersA.filter((a) => a.questionIndex !== prev.currentIndexA), answer];
      const updated = { ...prev, answersA };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const nextSectionA = useCallback(() => {
    setSession((prev) => {
      if (!prev) return null;
      const next = prev.currentIndexA + 1;
      const updated = { ...prev, currentIndexA: next };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const moveToSectionB = useCallback(() => {
    setSession((prev) => {
      if (!prev) return null;
      const updated = { ...prev, currentSection: "B" as MockSection, currentIndexB: 0 };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const updateSectionBAnswer = useCallback((questionId: string, part: string, text: string) => {
    setSession((prev) => {
      if (!prev) return null;
      const answersB = prev.answersB.map((ab) => {
        if (ab.questionId !== questionId) return ab;
        return {
          ...ab,
          answers: ab.answers.map((a) => (a.part === part ? { ...a, text } : a)),
        };
      });
      const updated = { ...prev, answersB };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const scoreSectionBPart = useCallback((questionId: string, part: string, score: number) => {
    setSession((prev) => {
      if (!prev) return null;
      const answersB = prev.answersB.map((ab) => {
        if (ab.questionId !== questionId) return ab;
        const selfScores = ab.selfScores.map((s) => (s.part === part ? { ...s, score } : s));
        const selfTotal = selfScores.reduce((sum, s) => sum + s.score, 0);
        return { ...ab, selfScores, selfTotal };
      });
      const updated = { ...prev, answersB };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const finishExam = useCallback(() => {
    const current = sessionRef.current;
    if (!current) return;
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const sectionAScore = current.answersA.filter((a) => a.correct).length;
    const sectionATotal = current.sectionAQuestions.length;
    const sectionAPercent = sectionATotal > 0 ? Math.round((sectionAScore / sectionATotal) * 100) : 0;
    const sectionBScore = current.answersB.reduce((sum, b) => sum + b.selfTotal, 0);
    const sectionBTotal = current.answersB.reduce((sum, b) => sum + b.maxMarks, 0);
    const sectionBPercent = sectionBTotal > 0 ? Math.round((sectionBScore / sectionBTotal) * 100) : 0;
    const totalScore = sectionAScore + sectionBScore;
    const grandTotal = sectionATotal + sectionBTotal;
    const overallPercent = grandTotal > 0 ? Math.round((totalScore / grandTotal) * 100) : 0;
    const durationTaken = Math.round(
      (current.config.durationMinutes * 60 - current.timeRemainingSeconds) / 60
    );
    const examResult: MockExamResult = {
      config: current.config,
      sectionAScore,
      sectionATotal,
      sectionAPercent,
      sectionBScore,
      sectionBTotal,
      sectionBPercent,
      overallPercent,
      grade: computeGrade(overallPercent),
      answersA: current.answersA,
      answersB: current.answersB,
      sectionAQuestions: current.sectionAQuestions,
      sectionBQuestions: current.sectionBQuestions,
      completedAt: new Date().toISOString(),
      durationTaken,
    };
    setResult(examResult);
    setSession((prev) => prev ? { ...prev, currentSection: "complete", completedAt: new Date().toISOString() } : null);
  }, []);

  const clearExam = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setSession(null);
    setResult(null);
    sessionRef.current = null;
  }, []);

  return (
    <MockExamContext.Provider
      value={{
        session,
        result,
        startExam,
        answerSectionA,
        nextSectionA,
        moveToSectionB,
        updateSectionBAnswer,
        scoreSectionBPart,
        finishExam,
        clearExam,
      }}
    >
      {children}
    </MockExamContext.Provider>
  );
}

export function useMockExam() {
  const ctx = useContext(MockExamContext);
  if (!ctx) throw new Error("useMockExam must be used within MockExamProvider");
  return ctx;
}
