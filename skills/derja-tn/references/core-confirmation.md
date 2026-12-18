# Confirmation Gate & `[?]` Inline Flag Rule

Tunisian Derja varies by region (Tunis, Sahel, Sfax, South, Northwest) and creator register. Guessing silently ruins trust; stalling on every word ruins flow.

## 1. The Best-Guess + `[?]` Inline Rule

Whenever a draft or cue uses:
- Slang, generational expressions, or regional idioms not yet verified in `assets/lexicon-confirmed.jsonl`
- A newly adapted French/English code-switched verb (`n-scale-i[?]`, `t-pitch-i[?]`)
- Ambiguous pronunciation or tone in user-supplied Derja input

**Action**: Provide your best natural guess immediately followed by `[?]`, and list the `[?]` items in a compact confirmation block at the end of the turn (max 5 items).

Example:
> `ki t3addi el video / ma t5allich el intro ttoul barcha // 5ater el scroller ma yestanach[?]`
>
> **Confirm (`[?]`):** Does `ma yestanach` sound natural for your delivery here, or would you say `ma yosborch` / `y-zappi toul`?

## 2. The Silence Rule (Never Stall, Never Auto-Save)

- **If the user answers**: Update the term in the current script and queue it as a candidate for the end-of-session **Session Harvest** (`assets/lexicon-confirmed.jsonl`).
- **If the user ignores `[?]` and moves to the next beat**: Keep the session moving smoothly. Retain `[?]` in the working draft as a reminder for native review, do **not** nag repeatedly, and **NEVER** persist an unanswered `[?]` term to `assets/lexicon-confirmed.jsonl`.

## 3. Hard Persistence Boundary

A term enters `assets/lexicon-confirmed.jsonl` **only** when:
1. The user explicitly approves it during the session or in the Meso-loop Session Harvest, OR
2. It is one of the starter core Tunisian grammatical anchors already vetted in the repository.

Unconfirmed guesses stay strictly ephemeral to the active conversation.
