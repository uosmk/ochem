/**
 * orgoLoader.js — Organic Chemistry Master Problem Bank & Concept Curriculum Loader (v6.1.0)
 * Zero-dependency ES Module / Browser / Node / Claude Artifact compatible loader.
 * Supports:
 *  - 5,947 bilingual questions (sharded parts_min/ <=250q, 65 topics_min/)
 *  - 310-lesson Zero-Gap Concept Curriculum (Ch.00 Zero-Base + McMurry 10e Ch.01-31)
 *  - Strict Concept-Gated Question Unlocking (never serve questions before their concept is learned)
 *  - 7 inverted indexes, 8 Reference Library cards, Part Mastery Guides, Beginner Roadmap
 */
export const LOADER_VERSION = "7.0.0-Complete-Platform";

export function isValidQuestion(q) {
  if (!q || typeof q !== "object") return false;
  if (typeof q.id !== "string" || typeof q.q !== "string" || typeof q.ko !== "string") return false;
  if (q.langCount !== undefined && q.langCount !== 1) return false;
  if (q.type === "choice") {
    if (!Array.isArray(q.options) || q.options.length < 2) return false;
    if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.options.length) return false;
  }
  return true;
}

export class OrgoDBLoader {
  constructor({ baseUrl = "/db", inlineMap = null, strict = true } = {}) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.inlineMap = inlineMap;
    this.strict = strict;
    this.cache = new Map();
    this.manifest = null;
  }

  async _fetchJson(relPath) {
    if (this.cache.has(relPath)) return this.cache.get(relPath);
    let data;
    if (this.inlineMap && Object.prototype.hasOwnProperty.call(this.inlineMap, relPath)) {
      data = this.inlineMap[relPath];
    } else {
      const res = await fetch(`${this.baseUrl}/${relPath}`);
      if (!res.ok) throw new Error(`OrgoDBLoader HTTP ${res.status} for ${relPath}`);
      data = await res.json();
    }
    this.cache.set(relPath, data);
    return data;
  }

  _normalizeList(raw) {
    const arr = Array.isArray(raw) ? raw : (raw && Array.isArray(raw.questions) ? raw.questions : []);
    return this.strict ? arr.filter(isValidQuestion) : arr;
  }

  async init() {
    this.manifest = await this._fetchJson("db_manifest.json");
    return this.manifest;
  }

  async loadPart(partNumber) {
    if (!this.manifest) await this.init();
    const part = this.manifest.parts.find((p) => p.part === Number(partNumber));
    if (!part) throw new Error(`Unknown Part: ${partNumber}`);
    const chunks = await Promise.all(part.shards.map((s) => this._fetchJson(s.path)));
    return chunks.flatMap((c) => this._normalizeList(c));
  }

  async loadTopic(topicNumber) {
    if (!this.manifest) await this.init();
    const mods = this.manifest.modules.filter((m) => m.topic === Number(topicNumber));
    const chunks = await Promise.all(mods.map((m) => this._fetchJson(m.minifiedPath)));
    return chunks.flatMap((c) => this._normalizeList(c));
  }

  async loadIndex(indexKey) {
    if (!this.manifest) await this.init();
    const rel = this.manifest.indexes?.[indexKey];
    if (!rel) throw new Error(`Unknown indexKey: ${indexKey}`);
    return this._fetchJson(rel);
  }

  async loadRoadmap() {
    if (!this.manifest) await this.init();
    return this._fetchJson(this.manifest.roadmapFile || "beginner_roadmap_v5.json");
  }

  async loadReferenceIndex() {
    return this._fetchJson("reference_library/index.json");
  }

  async loadReferenceCard(cardIdOrSlug) {
    const idx = await this.loadReferenceIndex();
    const cards = idx.cards || idx.resources || [];
    const found = cards.find((c) => c.id === cardIdOrSlug || c.slug === cardIdOrSlug);
    if (!found) throw new Error(`Reference card not found: ${cardIdOrSlug}`);
    return this._fetchJson(found.file);
  }

  async getWorkedExamples(cardIdOrSlug) {
    const card = await this.loadReferenceCard(cardIdOrSlug);
    return Array.isArray(card.workedExamples) ? card.workedExamples : [];
  }

  filterByKeyTerm(questions, term) {
    const needle = String(term || "").toLowerCase().trim();
    if (!needle) return questions;
    return questions.filter((q) =>
      Array.isArray(q.keyTerms) &&
      q.keyTerms.some((kt) => kt.en.toLowerCase().includes(needle) || kt.ko.toLowerCase().includes(needle))
    );
  }

  async loadPartMasteryGuides() {
    return this._fetchJson("part_mastery_guides.json");
  }

  async loadQuestionIdsByKeyTerm(term) {
    const idx = await this.loadIndex("byKeyTerm");
    return idx[String(term || "").toLowerCase().trim()] || [];
  }

  // === Concept Learning & Zero-Gap Question Gating APIs (v6.1.0) ===

  async loadConceptIndex() {
    return this._fetchJson("concepts/curriculum_index.json");
  }

  async loadChapterConcepts(chapterNumber) {
    const num = Number(chapterNumber);
    if (Number.isNaN(num) || num < 0 || num > 31) {
      throw new Error(`Invalid chapterNumber (0-31): ${chapterNumber}`);
    }
    const pad = String(num).padStart(2, "0");
    return this._fetchJson(`concepts/ch${pad}.min.json`);
  }

  async getLessonForQuestion(questionId) {
    const rev = await this._fetchJson("concepts/question_to_lesson.min.json");
    return rev[questionId] || null;
  }

  /**
   * Enforces Zero-Gap Learning: returns ONLY question IDs whose concepts
   * belong to completedSections (e.g., ["1.1", "1.2", "1.3"]), ordered easy -> hard.
   */
  async getUnlockedQuestionIds(completedSections = []) {
    const done = new Set(completedSections.map((s) => String(s).trim()));
    if (done.size === 0) return { all: [], byDifficulty: { foundation: [], core: [], advanced: [], synthesis: [] } };
    const chaptersNeeded = new Set();
    for (const sec of done) {
      const ch = parseInt(sec.split(".")[0], 10);
      if (!Number.isNaN(ch) && ch >= 0 && ch <= 31) chaptersNeeded.add(ch);
    }
    const chapters = await Promise.all([...chaptersNeeded].map((c) => this.loadChapterConcepts(c)));
    const byDifficulty = { foundation: [], core: [], advanced: [], synthesis: [] };
    const seen = new Set();
    for (const ch of chapters) {
      for (const s of ch.sections || []) {
        if (!done.has(s.section)) continue;
        for (const diff of ["foundation", "core", "advanced", "synthesis"]) {
          for (const qid of s.linkedQuestionIds?.byDifficulty?.[diff] || []) {
            if (!seen.has(qid)) {
              seen.add(qid);
              byDifficulty[diff].push(qid);
            }
          }
        }
      }
    }
    return {
      all: [...byDifficulty.foundation, ...byDifficulty.core, ...byDifficulty.advanced, ...byDifficulty.synthesis],
      byDifficulty
    };
  }


  // === Visual Assets & Unified Chapter Study Bundle APIs (v6.2.0) ===

  async loadVisualIndex() {
    return this._fetchJson("visual_assets/visual_index.json");
  }

  async getChapterVisuals(chapterNumber) {
    const idx = await this.loadVisualIndex();
    const num = Number(chapterNumber);
    return (idx.visuals || []).filter((v) => Array.isArray(v.chapters) && v.chapters.includes(num));
  }

  /**
   * One-call helper for Concept Learning screens: loads a chapter's full concepts
   * (decisionTree, edgeCases, studentFAQ, sections), visual diagrams, and reference card metadata.
   */
  async getChapterStudyBundle(chapterNumber) {
    const [chapter, visuals, refIndex] = await Promise.all([
      this.loadChapterConcepts(chapterNumber),
      this.getChapterVisuals(chapterNumber),
      this.loadReferenceIndex()
    ]);
    const refIds = new Set(chapter.linkedReferenceCards || chapter.refCards || []);
    const refCards = (refIndex.cards || refIndex.resources || []).filter((c) => refIds.has(c.id));
    return { chapter, visuals, refCards };
  }


  // === v7.0 Platform Modules (Scientific Glossary, 3D Catalog, Counter-Examples, Retrosynthesis) ===

  async loadScientificGlossary() {
    return this._fetchJson("scientific_glossary_v1.json");
  }

  async load3DMolecules() {
    return this._fetchJson("3d_molecules_catalog.json");
  }

  async loadCounterExampleDrills(chapterNumber = null) {
    const data = await this._fetchJson("counter_example_drills_v1.json");
    if (chapterNumber === null) return data.drills || [];
    return (data.drills || []).filter((d) => d.chapter === Number(chapterNumber));
  }

  async loadRetrosynthesisPuzzles(chapterNumber = null) {
    const data = await this._fetchJson("retrosynthesis_puzzles_v1.json");
    if (chapterNumber === null) return data.puzzles || [];
    return (data.puzzles || []).filter((p) => p.chapter === Number(chapterNumber));
  }

  clearCache() {
    this.cache.clear();
  }
}

export default OrgoDBLoader;
