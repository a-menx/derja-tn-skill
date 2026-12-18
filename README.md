![Derja-TN Skill — Tunisian Co-Writer Agent Skill](docs/social-preview.png)

# Derja-TN Skill (`a-menx/derja-tn-skill`)

[![CI](https://github.com/a-menx/derja-tn-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/a-menx/derja-tn-skill/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[Install](#install) · [Before & After](#before--after) · [How It Works](#how-it-works) · [Contribute in 3 Min](#contribute-in-3-min) · [Limits](#scope--limits)

A production-grade, MIT-licensed [Agent Skill](https://agentskills.io) for co-writing, reviewing, translating, and voice-extracting **Tunisian Derja** short-form video scripts (Reels, TikTok, Shorts, UGC ads, storytelling, teardowns) in **digit-based Tunisian Arabizi (`2/3/5/7/8/9`)**.

---

## Before & After

![Generic AI Derja vs derja-tn-skill](docs/before-after.svg)

---

## Install

### Option 1: Agent Skills CLI (Claude Code, Codex, Cursor, Antigravity)

```bash
npx skills add a-menx/derja-tn-skill
```

### Option 2: Single-File Chat Bundle (Claude.ai, Gemini, ChatGPT)

[`dist/derja-tn-chat.md`](dist/derja-tn-chat.md) is ~40k characters (all 12 references + schemas + templates compiled into one file), so upload/attach it as **Project Knowledge / Knowledge Files** rather than pasting it into a short message box:
- **Claude.ai**: Upload `dist/derja-tn-chat.md` to **Project Knowledge** (and instruct Claude: *"Follow `derja-tn-chat.md` in Project Knowledge."*).
- **Google Gemini**: Attach `dist/derja-tn-chat.md` as a **Knowledge File** in a **Gem** (or attach it directly to a chat).
- **ChatGPT**: Upload `dist/derja-tn-chat.md` under **Knowledge** in a **Custom GPT** (or attach it to a conversation).

---

## How It Works

### 4 Operating Modes

| Mode | Trigger | Output |
| :--- | :--- | :--- |
| **1. Co-Writer** *(Default)* | Full scripts, rewrites, reviews | English strategy, beat-clock, named mechanics + confidence tags, 2–4 divergent angles, Arabizi cues. **You hold the pen.** |
| **2. Draft** | Explicit opt-in (`"Draft Mode: ..."`), or auto for 1-line hooks | Digit-based Arabizi first pass (`2/3/5/7/8/9`, `/` & `//` breath breaks), flagged **Needs Native Review** + `[?]` markers. |
| **3. Meaning-First Translation** | EN/FR <-> Derja requests | **EN/FR -> Derja**: Stripped Core Message -> Restructured Arabizi -> Structural Change Note. **Derja -> EN/FR**: Intent + `[?]` flags. |
| **4. Reference Intake** | Video/audio or text transcript | Split **Voice DNA Card** (`persistent_traits` vs `catchphrase_bank` with `flavor_only: true`); `delivery_telemetry: unavailable` on text. |

### 3-Tier Feedback Loop

```mermaid
flowchart LR
  A["1. Gap Check"] --> B["2. Concept Lock (Beat-Clock + Motif)"]
  B --> C["3. 4-Move Script Doctor (Beat by Beat)"]
  C --> D["4. Pre-Shoot Gate (+ HyperFrames Export)"]
  D --> E["Meso-Loop: Session Harvest (<=3 Confirmed Items)"]
  D --> F["Macro-Loop: Post-Mortem Retention Audit"]
  F --> G["Patch Candidate -> patches.jsonl"]
```

- **Micro-Loop (In-Session)**: Gap Check -> Concept Lock -> Block-by-Block Lock-and-Advance (`Restate -> Verdict -> Name mechanic -> 2–4 divergent directions`) -> Pre-Shoot Gate (optional [`hyperframes-handoff.md`](skills/derja-tn/assets/hyperframes-handoff.md)).
- **Meso-Loop (Session Harvest)**: Propose at most **3 candidates** for explicit approval—confirmed lexicon terms, 1 contrast pair, and 1 patch rule. Unanswered `[?]` guesses are never auto-saved.
- **Macro-Loop (Post-Publish)**: Map retention drop-offs to beat-clock segments via [`post-mortem-template.md`](skills/derja-tn/assets/post-mortem-template.md) and log a rule to `patches.jsonl`.

---

## Contribute in 3 Min

1. Pick an item from [good first issues](https://github.com/a-menx/derja-tn-skill/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or open [`CONTRIBUTING.md`](CONTRIBUTING.md).
2. Add native-verified Tunisian anchors to [`lexicon-confirmed.jsonl`](skills/derja-tn/assets/lexicon-confirmed.jsonl) (zero `[?]` entries) or Bad -> Good rewrites to [`corpus-contrasts.jsonl`](skills/derja-tn/assets/corpus-contrasts.jsonl).
3. Run zero-dependency validation (Node 22+):

```bash
npm run validate
npm run build
npm test
```

---

## Scope & Limits

- **Assists native speakers; never replaces native review.** Every full Draft Mode pass is explicitly flagged *Needs Native Review* and uncertain slang carries inline `[?]`.
- **No fabricated proof.** The skill refuses to invent retention stats, customer counts, or verbatim framework quotes; missing numbers stay bracketed `[Needs-Your-Verification]`.
- **Tunisian house style only.** Cross-dialect leaks (Moroccan, Algerian, Egyptian, Levantine) and stiff MSA are blocked by design.
- **Zero runtime dependencies.** Validation and chat bundling require only Node.js 22+.

---

## License

MIT © 2026 Amen. See [`LICENSE`](LICENSE).
