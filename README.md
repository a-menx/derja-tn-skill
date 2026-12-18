# Derja-TN Skill (`a-menx/derja-tn-skill`)

A production-grade, MIT-licensed [Agent Skill](https://agentskills.io) for co-writing, reviewing, translating, and voice-extracting **Tunisian Derja** short-form video scripts (Reels, TikTok, Shorts, UGC ads, storytelling, and teardowns) in **digit-based Tunisian Arabizi (`2/3/5/7/8/9`)**.

Built to eliminate the three biggest AI failures in Tunisian creator scripting:
1. **Pan-Arab & MSA Drift** (`dilwa2ti`, `3ashan`, `dyal`, `bzaf`, `hal ta3lam` leaking into Tunisian lines).
2. **Retention Slop** (throat-clearing intros, Double Loops, invented statistics, generic CTAs, and literal idiom translations).
3. **Passive Ghostwriting** (giving you robotic lines instead of beat-clock strategy, named mechanics, and native-verified choices).

---

## Install & Use

### Option 1: Agent Skills CLI (Claude Code, Codex, Cursor, Antigravity)

```bash
npx skills add a-menx/derja-tn-skill
```

### Option 2: Single-File Chat Bundle (Claude.ai, Gemini, ChatGPT)

[`dist/derja-tn-chat.md`](dist/derja-tn-chat.md) is ~39k characters (all 12 references + schemas + templates compiled into one file), so upload/attach it as **Project Knowledge / Knowledge Files** rather than pasting it into a short message box:
- **Claude.ai**: Upload `dist/derja-tn-chat.md` to **Project Knowledge** (and tell Claude in Project Instructions: *"Follow `derja-tn-chat.md` in Project Knowledge."*).
- **Google Gemini**: Attach `dist/derja-tn-chat.md` as a **Knowledge File** in a **Gem** (or attach it to the chat if your plan supports file context).
- **ChatGPT**: Upload `dist/derja-tn-chat.md` under **Knowledge** in a **Custom GPT** (or attach it to a conversation and instruct it to follow the attached spec).

---

## Before & After Example

**Before (AI Pan-Arab Slop):**
> *"Ahla bikom fi video jdid! Dilwa2ti 3ashan el-video ykoun kwayes lazem ta3ref elli 87% men nes y-scrolliw fisa3. Follow for more!"*
> *(Failures: throat-clearing intro, Egyptian `dilwa2ti`/`3ashan`/`kwayes`, fabricated `87%` stat, generic CTA.)*

**After (`derja-tn` Co-Writer + Hook Engine):**
> - **0.0–3.0s (3-Channel Hook)**
>   - **Visual**: Drop phone onto desk mid-notification, hard zoom on analytics flatline.
>   - **OST**: `3 seconds = dead reel`
>   - **Spoken**: `Ki t7ot reel jdid w ya7bes fi 200 views // el mochkla mouch fel algorithme.`
> - **Mechanics**: `Context Lean -> Scroll-Stop -> Contrarian Snapback` `[Strategic Interpretation]` + zero dialect drift (`ki`, `t7ot`, `mouch`).

---

## 4 Operating Modes

| Mode | Default Trigger | What You Get |
| :--- | :--- | :--- |
| **1. Co-Writer** *(Default)* | Full scripts, rewrites, reviews | English strategy, beat-clock, named mechanics + confidence tags, 2–4 divergent angles, Arabizi cues. **You hold the pen for final Derja.** |
| **2. Draft** | Explicit opt-in (`"Draft Mode: ..."`), or auto for 1-line hooks | Full digit-based Arabizi first pass (`2/3/5/7/8/9`, `/` & `//` breath breaks), flagged **Needs Native Review** + `[?]` on uncertain terms. |
| **3. Meaning-First Translation** | EN/FR <-> Derja requests | **EN/FR -> Derja**: Stripped Core Message -> Natural Restructured Arabizi -> Structural Change Note. **Derja -> EN/FR**: Intent + `[?]` flags on unclear slang. |
| **4. Reference Intake** | Video/audio or text transcript | Split **Voice DNA Card** (`persistent_traits` vs `catchphrase_bank` with `flavor_only: true`). Sets `delivery_telemetry: unavailable` on text-only inputs. |

---

## The 3-Tier Feedback Loop

1. **Micro-Loop (In-Session)**: Gap Check -> Concept Lock (English skeleton + beat-clock + motif) -> Block-by-Block Lock-and-Advance via the **4-Move Script Doctor** (`Restate -> Verdict -> Name mechanic -> 2–4 divergent directions`) -> Pre-Shoot Gate Audit (with optional [`hyperframes-handoff.md`](skills/derja-tn/assets/hyperframes-handoff.md) export).
2. **Meso-Loop (Session Harvest)**: At session end, propose at most **3 candidates** for explicit approval—confirmed lexicon terms, 1 Bad -> Good contrast pair, and 1 patch rule. Unanswered `[?]` guesses are never auto-saved.
3. **Macro-Loop (Post-Publish Audit)**: Map retention cliffs back to beat-clock segments via [`post-mortem-template.md`](skills/derja-tn/assets/post-mortem-template.md) and log a prevention rule into `patches.jsonl`.

---

## Repository Layout

```text
skills/derja-tn/
  SKILL.md                  # Lean router (<3,500 tokens) following agentskills.io
  references/               # 12 focused craft, dialect, anti-slop, and mode guides
  assets/                   # Schemas, JSONL corpora, post-mortem & HyperFrames templates
scripts/
  validate.mjs              # Zero-dependency frontmatter, token, link & JSONL validator
  build-chat-prompt.mjs     # Compiles dist/derja-tn-chat.md from source files
evals/
  briefs.json               # 6 realistic evaluation briefs across all modes/formats
  rubric.md                 # Objective pass/fail grading rubric
dist/
  derja-tn-chat.md          # Single-file chat prompt bundle
```

## Local Verification (Node 22, Zero Dependencies)

```bash
npm run validate
npm run build
npm test
```

## License

MIT © 2026 Amen. See [`LICENSE`](LICENSE).
