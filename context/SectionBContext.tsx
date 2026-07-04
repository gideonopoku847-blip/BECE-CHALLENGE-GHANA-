import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

import { SectionBQuestion } from "@/constants/section-b-questions";
import { Subject } from "@/constants/questions";

export interface SectionBAnswer {
  part: string;
  text: string;
  selfScore?: number;
  maxMarks: number;
}

export interface SectionBSession {
  question: SectionBQuestion;
  answers: SectionBAnswer[];
  submitted: boolean;
  startedAt: string;
  submittedAt?: string;
  totalSelfScore?: number;
}

export interface SectionBSubmission {
  id: string;
  questionId: string;
  subject: Subject;
  type: string;
  title: string;
  answers: SectionBAnswer[];
  totalSelfScore: number;
  totalMarks: number;
  completedAt: string;
}

interface SectionBContextType {
  session: SectionBSession | null;
  submissions: SectionBSubmission[];
  startSession: (question: SectionBQuestion) => void;
  updateAnswer: (part: string, text: string) => void;
  submitSession: () => void;
  scorePart: (part: string, score: number) => void;
  finalizeScores: () => SectionBSubmission | null;
  clearSession: () => void;
  loadSubmissions: (userId: string) => Promise<void>;
}

const SectionBContext = createContext<SectionBContextType | null>(null);

const SUBMISSIONS_KEY = (uid: string) => `@bece_sb_submissions_${uid}`;

export function SectionBProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<SectionBSession | null>(null);
  const [submissions, setSubmissions] = useState<SectionBSubmission[]>([]);
  const sessionRef = useRef<SectionBSession | null>(null);

  const startSession = useCallback((question: SectionBQuestion) => {
    const newSession: SectionBSession = {
      question,
      answers: question.parts.map((p) => ({
        part: p.part,
        text: "",
        maxMarks: p.marks,
      })),
      submitted: false,
      startedAt: new Date().toISOString(),
    };
    setSession(newSession);
    sessionRef.current = newSession;
  }, []);

  const updateAnswer = useCallback((part: string, text: string) => {
    setSession((prev) => {
      if (!prev) return null;
      const updated: SectionBSession = {
        ...prev,
        answers: prev.answers.map((a) =>
          a.part === part ? { ...a, text } : a
        ),
      };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const submitSession = useCallback(() => {
    setSession((prev) => {
      if (!prev) return null;
      const updated: SectionBSession = {
        ...prev,
        submitted: true,
        submittedAt: new Date().toISOString(),
      };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const scorePart = useCallback((part: string, score: number) => {
    setSession((prev) => {
      if (!prev) return null;
      const updated: SectionBSession = {
        ...prev,
        answers: prev.answers.map((a) =>
          a.part === part ? { ...a, selfScore: score } : a
        ),
      };
      sessionRef.current = updated;
      return updated;
    });
  }, []);

  const finalizeScores = useCallback((): SectionBSubmission | null => {
    const current = sessionRef.current;
    if (!current) return null;
    const totalSelfScore = current.answers.reduce(
      (sum, a) => sum + (a.selfScore ?? 0),
      0
    );
    const totalMarks = current.question.totalMarks;
    const submission: SectionBSubmission = {
      id: `sb_${Date.now()}`,
      questionId: current.question.id,
      subject: current.question.subject,
      type: current.question.type,
      title: current.question.title,
      answers: current.answers,
      totalSelfScore,
      totalMarks,
      completedAt: new Date().toISOString(),
    };
    setSubmissions((prev) => [submission, ...prev]);
    return submission;
  }, []);

  const clearSession = useCallback(() => {
    setSession(null);
    sessionRef.current = null;
  }, []);

  const loadSubmissions = useCallback(async (userId: string) => {
    try {
      const stored = await AsyncStorage.getItem(SUBMISSIONS_KEY(userId));
      if (stored) {
        setSubmissions(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("[SectionBContext] loadSubmissions error:", e);
    }
  }, []);

  const saveSubmissions = useCallback(async (userId: string, subs: SectionBSubmission[]) => {
    try {
      await AsyncStorage.setItem(SUBMISSIONS_KEY(userId), JSON.stringify(subs));
    } catch (e) {
      console.warn("[SectionBContext] saveSubmissions error:", e);
    }
  }, []);

  return (
    <SectionBContext.Provider
      value={{
        session,
        submissions,
        startSession,
        updateAnswer,
        submitSession,
        scorePart,
        finalizeScores,
        clearSession,
        loadSubmissions,
      }}
    >
      {children}
    </SectionBContext.Provider>
  );
}

export function useSectionB() {
  const ctx = useContext(SectionBContext);
  if (!ctx) throw new Error("useSectionB must be used within SectionBProvider");
  return ctx;
}
