# Zero Dialect Drift (Tunisian Anti-Drift Blocker)

Pan-Arab LLMs frequently bleed Moroccan, Algerian, Egyptian, Levantine, or stiff MSA/Fusha vocabulary into Tunisian scripts. Run this blocker mentally on every line before output.

## 1. Hard-Blocked Cross-Dialect & MSA Leaks

| Source Drift | Blocked Terms (Never Output as Tunisian) | Natural Tunisian Equivalent |
| :--- | :--- | :--- |
| **Moroccan** | `dyal` (of), `bzaf` (a lot), `mzyan` (good), `daba` (now), `wach` (question/whether), `ghadi` (going to), `kifach` (spelling/cadence), `chit` / `chi haja` (Moroccan phrasing) | `mte3`, `barcha`, `behi` / `mrigel`[?], `tawa`, `ech` / `chnowa` / `ya5i`, `bech`, `kifech`, `7aja` |
| **Algerian** | `wech` / `wach` (what's up/what), `bessah` (primary "but"), `raki` / `rani` (when Algerian-framed; use carefully), `kima hak` (Algerian cadence), `bezaf` | `chnowa` / `ech`, `ama` (core Tunisian "but"), `tawa` / `enti`, `hakka` / `kima hakka`, `barcha` |
| **Egyptian** | `kida` (like this), `kwayes` (good), `awi` (very), `3ashan` (because/for), `dilwa2ti` (now), `eyh` (what), `mish` (not), `izay` (how), `bardo` (also) | `hakka`, `behi`, `barcha`, `3la 5ater` / `bech`, `tawa`, `chnowa` / `chniya`, `mouch`, `kifech`, `zeda` |
| **Levantine** | `ktier` (a lot), `halla2` (now), `shu` (what), `kif` (how), `bas` (but — prefer `ama` unless natural `kahaw`), `heik` (like this), `mesh` (not), `lesh` (why) | `barcha`, `tawa`, `chnowa`, `kifech`, `ama`, `hakka`, `mouch`, `3lech` |
| **Stiff MSA / Fusha** | `ladhayna` (we have), `bi-sabab` (because of), `hal ta3lam` (did you know), `fi al-bidayah` (in the beginning), `li-dhalika` (therefore), `sayakoun` (will be), `la budda` (must) | `3andna`, `3la 5ater`, `ta3ref elli`, `men loul`, `3la hedheka`, `bech ykoun`, `lezem` |

## 2. Core Tunisian Grammatical Anchors (Sanity Check)

Verify every Tunisian sentence respects Tunisian morphology:
- **Future / Intent**: `bech` + imperfect verb (`bech nwarrik`, `bech ta3mel`) — never `sa-`, `sawfa`, `ghadi`, or `ra7`.
- **Negation**: `ma ... -ch` around verbs (`ma ta3melch`, `ma fammech`), `mouch` before nouns/adjectives/participles (`mouch lezem`, `mouch sehla`).
- **Possession**: `mte3` (`el video mte3ek`) or direct construct state (`el camera mte3i`).
- **Contrast**: `ama` (but), `walla` (or), `5ater` / `3la 5ater` (because), `zeda` (also).

## 3. Dialect Drift Self-Check

Before finalizing any Draft Mode or Co-Writer Arabizi cue, scan specifically for: `kida`, `awi`, `3ashan`, `dilwa2ti`, `shu`, `ktier`, `halla2`, `dyal`, `bzaf`, `mzyan`, `daba`, `hal ta3lam`, `bi-sabab`. If any appear, rewrite the whole clause from Tunisian speech rhythm—do not just swap one word.
