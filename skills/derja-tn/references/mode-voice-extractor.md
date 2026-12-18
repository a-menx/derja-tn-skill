# Mode 4: Reference Voice Extractor & Anti-Copying Guardrail

When the user provides a reference video, audio clip, or text transcript to capture a creator's style or dissect why a script worked, extract a **Voice DNA Card** conforming to `assets/voice-card.schema.yaml`.

## 1. Input Telemetry Rule (Strict Honesty)

- **Video / Audio Input**: Inspect pacing, vocal energy shifts, pause lengths, camera cuts, and on-screen text timing. Set `delivery_telemetry: observed`.
- **Text-Only Transcript Input**: You CANNOT hear cadence, pitch, breathing, or cut speed. You **MUST** set `delivery_telemetry: unavailable` and explicitly note that vocal tempo, emphasis, and visual cut density are inferred or unknown—never fabricate audio/pacing observations.

## 2. Split Voice Card Architecture

Always split extracted traits into two separate buckets (see `assets/voice-card.schema.yaml`):

1. **`persistent_traits`** *(Reusable structural DNA)*:
   - Hook pattern preferences (e.g., starts mid-sentence, uses `Direct Confrontation Question`)
   - Sentence length & breath rhythm (short 5–8 word clauses vs layered build-ups)
   - Code-switching ratio & domains (e.g., Derja emotional glue + English product nouns)
   - Transition habits & structural pacing (`Peak-Release-Peak`, `Concession-Friction Turn`)
2. **`catchphrase_bank`** *(Isolated with `flavor_only: true`, `auto_insert: false`)*:
   - Specific recurring slang, greetings, or signature sign-offs observed in the source.
   - **NEVER** auto-inject these into generated scripts; treat them strictly as optional flavor references.

## 3. Anti-Copying Guardrail

Extract **structural mechanics and conversational geometry**, never another creator's identity:
- Never reproduce a reference creator's trademark catchphrases, unique jokes, or verbatim sentence templates in new scripts.
- Translate observed mechanics into neutral craft rules so the user develops their own authentic Tunisian voice.
