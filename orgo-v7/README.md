# OrgoMaster v7.0 — Bilingual Organic Chemistry Learning Platform

McMurry Organic Chemistry (10th Ed., Ch.01–31) + Ch.00 Zero-Base Pre-Flight Curriculum (32 chapters, 310 lessons, 5,947 mapped questions) with 100% Korean/English parity, professor-level misconception corrections, a 184-term scientifically grounded glossary, and 5 interactive learning modules.

## Live App

- **GitHub Pages**: https://uosmk.github.io/ochem/orgo-v7/orgo_learning_hub_app.html
- **Local**: Open `orgo_learning_hub_app.html` directly in any browser.

GitHub Pages is deployed from the `main` branch, `/ (root)` folder of the `uosmk/ochem` repository. Commits to `main` are reflected on the live link after deployment.

## Repository Structure (115 core files)

| Location | Count | Contents |
| :--- | ---: | :--- |
| `concepts/` | 34 | Per-chapter concept data `ch00.min.json`–`ch31.min.json`, plus `curriculum_index.json` and `question_to_lesson.min.json` |
| `parts_min/` | 29 | Part-level minified data, `Part01a.min.json`–`Part15a.min.json` |
| `visual_assets/` | 17 | 16 visual maps `V01`–`V16` (PNG) plus `visual_index.json` |
| `indexes/` | 7 | Lookup indexes: `by_bloom`, `by_difficulty`, `by_keyterm`, `by_resource`, `by_section`, `by_topic`, `by_type` |
| `reference_library/` | 9 | `index.json` plus 8 reference cards in `cards/` (pKa table, reagent encyclopedia, spectroscopy, stereochem/SN–E matrix, named reactions, bioorganic/polymers, pericyclic/Woodward–Hoffmann, question-type guides) |
| Root of `orgo-v7/` | 19 | Web app, engines, guides, and JSON data listed below |
| **Total** | **115** | |

## Root Files (19)

| File | Description |
| :--- | :--- |
| `orgo_learning_hub_app.html` | Single-file bilingual (KO/EN) web app with 6 tabs: Concepts & 3D Viewer, Zero-Gap Quiz & SRS, Counter-Example Drills, Retrosynthesis Puzzles, Scientific Glossary, and AI Tutor Guardrail |
| `orgoLoader.js` | Platform data loader (`v7.0.0-Complete-Platform`) |
| `srs_diagnostic_engine.js` | SM-2 spaced repetition scheduler + wrong-answer concept redirect engine |
| `ai_tutor_guardrail.js` | Zero-Spoiler AI tutor system prompt compiler (blocks unlearned chapters) |
| `3d_molecules_catalog.json` | 8 interactive 3D molecular coordinate models (including methylcyclohexane ring flip) |
| `counter_example_drills_v1.json` | 40 bilingual "Why won't this reagent work?" counter-example drills (`CE-01`–`CE-40`) |
| `retrosynthesis_puzzles_v1.json` | 30 bilingual 2-to-4-step retrosynthesis block puzzles (`RP-01`–`RP-30`) |
| `scientific_glossary_v1.json` | 184 bilingual chemistry terms with IUPAC/MO/thermodynamic basis & common misconceptions |
| `beginner_roadmap_v5.json` | Zero-base beginner roadmap data |
| `part_mastery_guides.json` | Part-level mastery guide data |
| `db_manifest.json` | File manifest and SHA-256 integrity hashes |
| `db_schema.d.ts` | TypeScript schema definitions for all DB modules |
| `McMurry_10e_Beginner_Concept_Master_Guide.md` | Beginner concept master guide (Korean) |
| `McMurry_10e_Beginner_Concept_Master_Guide_EN.md` | Complete English concept master guide |
| `MASTER_TOC_WITH_PROBLEM_BANK.md` | Master table of contents mapped 100% to the 5,947-question problem bank |
| `PROFESSOR_MISCONCEPTION_AUDIT_REPORT.md` | 15 physical-organic chemistry rigor fixes (`AUDIT-01`–`AUDIT-15`) |
| `ROUND_100_AUDIT_REPORT.md` | Round-100 audit report |
| `CLAUDE_INTEGRATION_GUIDE_v6.md` | AI integration guide |
| `README.md` | This file |

## How to Edit

- **Chapter concepts**: Edit the matching file in `concepts/` (`ch00.min.json`–`ch31.min.json`). Keep the JSON structure unchanged so `orgoLoader.js` can read it.
- **Part data**: Edit the matching file in `parts_min/`.
- **Drills, puzzles, glossary**: Edit `counter_example_drills_v1.json`, `retrosynthesis_puzzles_v1.json`, or `scientific_glossary_v1.json` directly.
- **Reference cards**: Edit the matching file in `reference_library/cards/`, and update `reference_library/index.json` if you add or rename a card.
- **Visuals**: Replace or add PNG files in `visual_assets/`, and update `visual_assets/visual_index.json` to match.
- **Indexes**: The 7 files in `indexes/` are lookup tables. Regenerate or edit them whenever concept IDs, topics, or difficulty tags change.
- **Engine logic**: Update `orgoLoader.js`, `srs_diagnostic_engine.js`, or `ai_tutor_guardrail.js`.
- **App UI**: Edit `orgo_learning_hub_app.html`.
- **Manifest**: After changing data files, refresh `db_manifest.json` so the SHA-256 hashes stay accurate.

Edit on GitHub (pencil icon on the file page) or locally, then commit to `main`. The live GitHub Pages link updates after deployment.
