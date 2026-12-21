export type QuestionType = "choice" | "number" | "tap" | "draw" | "essay";
export type DifficultyLabel = "foundation" | "core" | "advanced" | "synthesis";
export type BloomLevel = "remember" | "understand" | "apply" | "analyze" | "evaluate" | "create";

export interface ChoiceOption {
  text: string;
  ko: string;
  why?: string;
}

export interface QuestionV5 {
  id: string;
  topic: number;
  step: 1 | 2 | 3 | 4 | 5 | 6;
  level: 1 | 2 | 3;
  card: number;
  type: QuestionType;
  q: string;
  ko: string;
  langCount: 1; // Bilingual invariant: 1 EN+KO pair = 1 question
  difficultyTier: 1 | 2 | 3 | 4 | 5 | 6;
  difficultyLabel: DifficultyLabel;
  bloom: BloomLevel;
  subtopic: string;
  mcmurrySection: string;
  estimatedSec: number;
  srsEase: number;
  examYield: 'high' | 'core';
  studyTip?: string;
  keyTerms: { en: string; ko: string }[];
  resourceIds: string[];
  fingerprint: string;
  hint1: string;
  hint2: string;
  steps: string[];
  keep: string;
  trap: string;
  link: number[];
  ref: string;
  sections: string[];
  options?: ChoiceOption[];
  answer?: number;
  unit?: string;
  tol?: number;
  code?: string;
  atoms?: string[];
  need?: string;
  want?: number[];
  why?: Record<string, string>;
  start?: string;
  reagent?: string;
  target?: string;
  traps?: string[];
  rubric?: string[];
  model?: string;
}
