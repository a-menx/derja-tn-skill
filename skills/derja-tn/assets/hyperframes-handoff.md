# HyperFrames Handoff Template (Zero-Dependency Export)

Use this format when exporting a locked Derja-TN script for timeline rendering or motion graphics in [`heygen-com/hyperframes`](https://github.com/heygen-com/hyperframes). This template has zero runtime dependency on HyperFrames—paste the table or JSON block directly into your HyperFrames project brief.

## 1. Timeline Beat Sheet

- **Title**: `<script_title>`
- **Aspect Ratio**: `9:16` (`1080x1920`, `30fps`)
- **Total Beat-Clock**: `<e.g., 42s>`
- **Caption Script Mode**: `Digit-based Tunisian Arabizi (2/3/5/7/8/9)` *(or Arabic toggle)*

| Beat ID | Time (`start -> end`) | Cut Type | Visual / Camera Direction | On-Screen Text (OST) | Spoken Arabizi + Breath Breaks |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `beat-01` | `0.0s -> 3.0s` | `Hard Cut` | `<e.g., Tight zoom on broken checkout screen>` | `<3-5 words max>` | `<Spoken line / with breath // breaks>` |
| `beat-02` | `3.0s -> 11.0s` | `J-Cut` | `<A-roll + UI highlight overlay>` | `<2-4 punch words>` | `<Spoken line / second clause>` |
| `beat-03` | `11.0s -> 22.0s` | `Hard Cut` | `<B-roll or comparison split>` | `<Contrast label>` | `<Spoken line // pivot>` |

## 2. Optional Machine-Readable Scene Spec

```json
{
  "schema": "hyperframes-handoff/v1",
  "aspect_ratio": "9:16",
  "fps": 30,
  "duration_sec": 30,
  "beats": [
    {
      "id": "beat-01",
      "start_sec": 0.0,
      "end_sec": 3.0,
      "transition_out": "hard_cut",
      "visual_cue": "<describe camera/b-roll/motion>",
      "on_screen_text": "<3-5 words max>",
      "spoken_arabizi": "<digit-based Arabizi with / and //>",
      "emphasis_words": ["<CAPS_WORD>"]
    }
  ]
}
```
