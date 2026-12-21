# OrgoMaster v7.0 — Bilingual Organic Chemistry Learning Platform

McMurry Organic Chemistry (10th Ed., Ch.01–31) + Ch.00 Zero-Base Pre-Flight Curriculum (32 chapters, 310 lessons, 5,947 mapped questions) with 100% Korean/English parity, professor-level misconception corrections, a 184-term scientifically grounded glossary, and 5 interactive learning modules.

## Quick Start

- **Interactive Web App**: Open `orgo_learning_hub_app.html` directly in any browser (or enable GitHub Pages to serve it online).
- **Full Unpacked App Kit**: Unzip `orgo_v7_concepts_bilingual_and_5modules.zip` to access all 194 modular files (`concepts/`, `parts_min/`, `topics_min/`, `indexes/`, `reference_library/`, `visual_assets/`).

## Key Files (Directly Editable)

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
| `db_manifest.json` | File manifest and SHA-256 integrity hashes |
| `db_schema.d.ts` | TypeScript schema definitions for all DB modules |
| `PROFESSOR_MISCONCEPTION_AUDIT_REPORT.md` | 15 physical-organic chemistry rigor fixes (`AUDIT-01`–`AUDIT-15`) |
| `McMurry_10e_Beginner_Concept_Master_Guide_EN.md` | Complete English concept master guide |
| `MASTER_TOC_WITH_PROBLEM_BANK.md` | Master table of contents mapped 100% to the 5,947-question problem bank |
| `orgo_v7_concepts_bilingual_and_5modules.zip` | Full v7.0 archive including per-chapter `concepts/ch00–ch31.min.json`, `visual_assets/`, and `reference_library/` |

## Updating Content

- **Edit Drills / Puzzles / Glossary**: Modify the corresponding `.json` files directly and commit.
- **Edit Engine Logic**: Update `orgoLoader.js`, `srs_diagnostic_engine.js`, or `ai_tutor_guardrail.js`.
- **Unpack Full Folder Tree Locally**:
  ```bash
  unzip -o orgo_v7_concepts_bilingual_and_5modules.zip -d .
  git add .
  git commit -m "Unpack full v7.0 chapter concepts and visual assets"
  git push
  ```
