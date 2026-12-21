/**
 * srs_diagnostic_engine.js — Adaptive SM-2 Spaced Repetition & Wrong-Answer Redirect Engine (v7.0)
 * Schedules optimal review intervals (1d -> 3d -> 7d -> 14d...) and redirects missed questions
 * directly to the exact Concept Lesson, Edge Case, and Visual Diagram.
 */
export const ERROR_PATTERN_MAP = {
  rearrangement: { chapter: 7, visual: "V07", label_ko: "탄소양이온 재배열 누락", label_en: "Missed Carbocation Rearrangement" },
  stereochem_rs: { chapter: 5, visual: "V05", label_ko: "R/S 또는 메소 판정 오류", label_en: "R/S or Meso Stereochemistry Error" },
  sn_e_competition: { chapter: 11, visual: "V08", label_ko: "SN2/SN1/E2/E1 경로 혼동", label_en: "SN2/SN1/E2/E1 Pathway Confusion" },
  protecting_group: { chapter: 17, visual: "V11", label_ko: "보호기·시약 충돌 누락", label_en: "Protecting Group / Reagent Clash" },
  eas_directing: { chapter: 16, visual: "V10", label_ko: "벤젠 EAS 지향성·활성화 오류", label_en: "EAS Directing / Activation Error" },
  enolate_control: { chapter: 22, visual: "V13", label_ko: "속도론적 vs 열역학적 에놀레이트 혼동", label_en: "Kinetic vs Thermodynamic Enolate Mix-up" },
  acidity_ario: { chapter: 2, visual: "V03", label_ko: "pKa / ARIO 산도 비교 오류", label_en: "pKa / ARIO Acidity Ranking Error" }
};

export function scheduleNextReview(cardState = {}, quality = 3) {
  // SM-2 algorithm: quality 0-5 (0-2 = wrong -> reset to 1 day; 3-5 = pass -> grow interval)
  let ease = typeof cardState.ease === "number" ? cardState.ease : 2.5;
  let reps = typeof cardState.reps === "number" ? cardState.reps : 0;
  let intervalDays = typeof cardState.intervalDays === "number" ? cardState.intervalDays : 0;

  if (quality < 3) {
    reps = 0;
    intervalDays = 1;
  } else {
    if (reps === 0) intervalDays = 1;
    else if (reps === 1) intervalDays = 3;
    else if (reps === 2) intervalDays = 7;
    else intervalDays = Math.round(intervalDays * ease);
    reps += 1;
  }
  ease = Math.max(1.3, +(ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2));
  return { reps, ease, intervalDays, nextReviewIso: new Date(Date.now() + intervalDays * 86400000).toISOString() };
}

export function diagnoseMiss(questionId, questionToLessonMap, errorTag = null) {
  const lesson = questionToLessonMap?.[questionId] || null;
  const pattern = errorTag && ERROR_PATTERN_MAP[errorTag] ? ERROR_PATTERN_MAP[errorTag] : null;
  return {
    questionId,
    redirectChapter: lesson ? lesson.chapter : (pattern ? pattern.chapter : 1),
    redirectSection: lesson ? lesson.primarySection : null,
    lessonTitle_ko: lesson ? lesson.title_ko : null,
    recommendedVisual: pattern ? pattern.visual : null,
    patternDiagnosis: pattern,
    action_ko: lesson
      ? `오답 감지 → Ch.${String(lesson.chapter).padStart(2, "0")} (§${lesson.primarySection} ${lesson.title_ko}) 개념 및 예외 정리로 즉시 복습하세요.`
      : "해당 단원 개념 카드와 시각화 도표를 먼저 복습하세요.",
    action_en: lesson
      ? `Miss detected → Jump to Ch.${String(lesson.chapter).padStart(2, "0")} (§${lesson.primarySection}) concept & edge cases.`
      : "Review the linked concept lesson and visual chart before retrying."
  };
}
