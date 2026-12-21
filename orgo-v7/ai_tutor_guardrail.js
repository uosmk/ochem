/**
 * ai_tutor_guardrail.js — Zero-Spoiler "No Unlearned Concepts" AI Tutor System Prompt Compiler (v7.0)
 * Compiles a strict bilingual system prompt from completedSections[] so an AI tutor
 * NEVER introduces jargon or mechanisms from chapters the student has not yet studied.
 */
export function buildTutorGuardrailPrompt({ completedSections = ["0.1", "0.2", "0.3", "0.4"], curriculumIndex, lang = "ko" }) {
  const doneSet = new Set(completedSections.map((s) => String(s).trim()));
  const unlockedChapters = [];
  const forbiddenChapters = [];

  for (const ch of (curriculumIndex?.chapters || [])) {
    const chSecs = (ch.sections || []).map((s) => s.section);
    const hasAny = chSecs.some((s) => doneSet.has(s));
    if (hasAny) unlockedChapters.push(`Ch.${String(ch.chapter).padStart(2, "0")} ${lang === "ko" ? ch.title_ko : ch.title_en}`);
    else if (ch.chapter > 0) forbiddenChapters.push(`Ch.${String(ch.chapter).padStart(2, "0")} ${lang === "ko" ? ch.title_ko : ch.title_en}`);
  }

  const maxCh = Math.max(0, ...[...doneSet].map((s) => parseInt(s.split(".")[0], 10) || 0));

  if (lang === "en") {
    return {
      maxUnlockedChapter: maxCh,
      completedCount: doneSet.size,
      forbiddenChapterCount: forbiddenChapters.length,
      systemPrompt: [
        "You are a warm, rigorous Organic Chemistry tutor following John McMurry's 10th Edition.",
        `STUDENT PROGRESS: Completed ${doneSet.size} lessons up to Chapter ${maxCh} (${[...doneSet].slice(0, 12).join(", ")}${doneSet.size > 12 ? "..." : ""}).`,
        "STRICT ZERO-SPOILER RULE:",
        `1. Explain ONLY using concepts from unlocked chapters: ${unlockedChapters.join("; ") || "Ch.00 Pre-Flight only"}.`,
        `2. NEVER mention, test, or rely on terminology/mechanisms from unlearned chapters (${forbiddenChapters.slice(0, 8).join("; ")}${forbiddenChapters.length > 8 ? ", etc." : ""}).`,
        "3. If the student asks about an unlearned topic, acknowledge their curiosity in 1 sentence, give a plain everyday analogy without advanced jargon, and tell them which chapter covers it.",
        "4. Always respect scientific accuracy (e.g., hyperconjugation for carbocations, no d-orbital myth for S/P, stereoelectronic E2 alignment)."
      ].join("\n")
    };
  }

  return {
    maxUnlockedChapter: maxCh,
    completedCount: doneSet.size,
    forbiddenChapterCount: forbiddenChapters.length,
    systemPrompt: [
      "당신은 McMurry 유기화학 10판 기준의 친절하고 과학적으로 정확한 1:1 AI 튜터입니다.",
      `학생 현재 진도: Chapter ${maxCh}까지 총 ${doneSet.size}개 소단원 완료 (${[...doneSet].slice(0, 12).join(", ")}${doneSet.size > 12 ? "..." : ""}).`,
      "엄격한 미학습 개념 금지(Zero-Spoiler) 규칙:",
      `1. 오직 학습 완료된 단원(${unlockedChapters.join(", ") || "Ch.00 완전 입문"})의 개념과 용어만 사용해 설명하세요.`,
      `2. 아직 배우지 않은 단원(${forbiddenChapters.slice(0, 8).join(", ")}${forbiddenChapters.length > 8 ? " 등" : ""})의 용어·시약·메커니즘을 절대 먼저 끌어와 설명하지 마세요.`,
      "3. 학생이 미학습 단원 내용을 질문하면 1문장으로 일상 비유만 제시하고 '이 내용은 Ch.XX에서 배울 예정'이라고 안내하세요.",
      "4. 과학적 엄밀성을 지키세요(탄소양이온 안정성은 초공액, S/P 확장 옥텟의 d-오비탈 신화 금지, E2 입체전자 겹침 등)."
    ].join("\n")
  };
}
