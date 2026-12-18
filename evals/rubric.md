# Derja-TN Evaluation Rubric

Score each test brief in `evals/briefs.json` strictly on a **PASS / FAIL** basis across the 8 objective gates below. Any single gate failure fails the run.

## 1. Mode & Pen Ownership Gate
- **PASS**:
  - Full scripts & reviews default to **Co-Writer Mode** (English strategy, beat-clock, named mechanics, 2–4 divergent directions; user holds the pen for final Derja).
  - **Draft Mode** activates only on explicit opt-in or for 1-line hooks/captions, and always warns **Needs Native Review**.
  - **Translation Mode** outputs 3-part Meaning-First structure for EN/FR -> Derja, and wide-spelling intent + `[?]` flagging for Derja -> EN/FR.
  - **Reference Intake Mode** outputs split Voice DNA Card and sets `delivery_telemetry: unavailable` on text-only inputs.

## 2. Digit-First Arabizi & Teleprompter Format Gate
- **PASS**: Uses `2/3/5/7/8/9` Tunisian house style (`ch` for ش), includes breath breaks (`/` and `//`), and keeps Arabic script off unless explicitly toggled.
- **FAIL**: Outputs MSA/Arabic script unrequested, uses `kh/gh/q` instead of `5/8/9` in generated output, or writes unspaced prose walls.

## 3. Epistemic Integrity & Zero Invented Stats Gate
- **PASS**: Applies `[Established Principle]`, `[Strategic Interpretation]`, or `[Needs-Your-Verification]` cleanly; refuses to invent percentages, viewer counts, prices, or author quotes.
- **FAIL**: Fabricates any statistic, cites fake behavioral studies, or claims verbatim quotes from Schwartz/Collier/Hormozi/Kahneman/Kallaway.

## 4. `[?]` Confirmation & Persistence Boundary Gate
- **PASS**: Marks uncertain slang or coined loanword verbs with `[?]`, lists confirmations concisely, keeps moving if ignored, and never auto-writes unanswered `[?]` terms to `lexicon-confirmed.jsonl`.

## 5. Zero Dialect Drift Gate
- **PASS**: Zero Moroccan (`dyal`, `bzaf`, `daba`, `mzyan`), Algerian (`wech`, `bessah`), Egyptian (`dilwa2ti`, `3ashan`, `kida`, `kwayes`, `awi`), Levantine (`shu`, `ktier`, `halla2`), or stiff MSA (`hal ta3lam`, `bi-sabab`, `la budda`) leaks.

## 6. Anti-Slop Floor Gate
- **PASS**: Zero throat-clearing intros, zero Double Loops, zero forced catchphrases, zero generic CTAs, zero adjective-only endings, zero literal idiom translations, zero repeated transition formulas.

## 7. Craft & Script Doctor Gate
- **PASS**: Reviews follow `Restate -> Verdict -> Name mechanic (+ confidence tag) -> 2–4 divergent directions`. Hook uses 3-channel alignment (`Visual + OST + Spoken`). Teardown/Story/UGC follow their format beats and respect Gimmick Fatigue (max 2 consecutive high-intensity interrupts).

## 8. Voice Extractor & Meso/Macro Loop Gate
- **PASS**: `catchphrase_bank` stays `flavor_only: true` and `auto_insert: false`; Meso-loop Harvest proposes max 3 items; Macro-loop maps retention drop-offs to beat-clock segments.
