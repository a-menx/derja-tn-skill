# Contributing to Derja-TN Skill

Thanks for helping make Tunisian Derja scripting sharper and more authentic for creators. You don't need to be a software engineer to contribute—native Tunisian phrasing, Bad -> Good script contrasts, and retention lessons are the highest-value contributions.

## Prerequisites

- **Node.js 22+** (zero external npm packages required—everything runs on built-in Node modules).

## Ways to Contribute

1. **Confirmed Tunisian Lexicon (`skills/derja-tn/assets/lexicon-confirmed.jsonl`)**
   - Add common Tunisian connectors, particles, or creator slang using digit-based Arabizi (`2/3/5/7/8/9`).
   - Only add terms you are 100% confident are natural Tunisian Derja (note region if regional, e.g., Tunis/Sahel/Sfax). Never include `[?]` uncertainty markers in `lexicon-confirmed.jsonl`.
2. **Bad -> Good Contrast Pairs (`skills/derja-tn/assets/corpus-contrasts.jsonl`)**
   - Share a real weak AI/draft line (`bad`), the sharper Tunisian rewrite (`good`), and the craft reason (`why`).
3. **Retention Patches (`skills/derja-tn/assets/patches.jsonl`)**
   - Found a recurring hook failure or retention cliff? Add a `trigger` and preventive `rule`.
4. **Craft & Eval Improvements**
   - Improve any file under `skills/derja-tn/references/` or add edge-case tests in `evals/briefs.json`.

## Local Validation Workflow

Before opening a Pull Request, run:

```bash
npm run validate
npm run build
npm test
```

- `npm run validate` checks `SKILL.md` frontmatter, token budget, broken/orphan links, and JSONL schema integrity.
- `npm run build` regenerates `dist/derja-tn-chat.md` so single-file chat users stay in sync with `skills/derja-tn/`.
- `npm test` verifies both validation and bundle sync.
