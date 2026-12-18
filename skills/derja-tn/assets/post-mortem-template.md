# Post-Publish Retention Post-Mortem (Macro-Loop)

Use this template when a published short underperforms or shows a sharp retention cliff. Map platform timestamps directly back to your locked **beat-clock**.

## 1. Snapshot Metadata

- **Script / Video ID**: `<title or link>`
- **Format**: `<Teardown | Story | UGC Ad>`
- **Target Duration**: `<e.g., 45s>`
- **3-Second Hold Rate**: `<% — user supplied only>`
- **Average Watch Time / Completion %**: `<user supplied only>`
- **Primary Drop-Off Timestamp(s)**: `<e.g., 0:02, 0:14, 0:31>`

## 2. Beat-Clock Drop-Off Audit

| Timestamp | Beat-Clock Segment | Planned Mechanic | Observed Symptom | Root Cause Diagnosis |
| :--- | :--- | :--- | :--- | :--- |
| `0:00–0:03` | Hook | `<e.g., 3-Channel + Contrarian Snapback>` | `<e.g., 42% swipe-away>` | `<e.g., Visual was static talking head; OST repeated spoken line>` |
| `0:03–0:15` | `<Beat 2>` | `<Mechanic>` | `<Drop-off / flat hold>` | `<e.g., Double Loop re-explained the hook>` |
| `0:15–0:30` | `<Beat 3>` | `<Mechanic>` | `<Drop-off / flat hold>` | `<e.g., Gimmick fatigue or abstract jargon>` |

## 3. Macro-Loop Output (1 Patch Candidate)

Propose **one concrete rule** to add to `assets/patches.jsonl` after user confirmation:

```json
{"id":"pat-XXX","source_loop":"macro_post_mortem","trigger":"<exact condition that caused drop>","rule":"<preventive rule for future Concept Locks>","status":"proposed"}
```
