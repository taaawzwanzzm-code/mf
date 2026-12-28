# Natural French voice — free/licensed options (Stage 209 research)

Current MF audio: Piper `fr_FR-siwis-medium` (SIWIS, CC BY 4.0) +
`fr_FR-gilles` (CSS10/LibriVox, CC0 data). Synthetic, honestly labelled.
Regenerating ~19k clips is a big job; any switch should start with a
small A/B sample judged by ear before replacing anything.

## Options checked (Dec 2026 sources)

1. **Kokoro-82M** — Apache-2.0 weights+code, French voice `ff_siwis`
   (same speaker as current siwis). Generally more natural/prosodic
   than Piper medium, runs on CPU locally, no account/key, commercial
   use allowed. Limit: **one** French voice, so dialogues would lose
   the male/female contrast unless paired with Piper gilles.
   Best candidate for a sample test: regenerate 30 clips (5/level)
   and compare by ear.
2. **Piper fr_FR-mls-medium** — CC BY 4.0, 125 speakers (MLS corpus).
   On Piper's commercial-use list with siwis-medium. Multi-speaker
   could give dialogue variety, but per-speaker quality varies
   (published scores: best French MLS speaker well below English).
   Note: newer licence reviews say only siwis-medium and mls-medium
   French Piper voices are clearly commercial-safe; gilles data is
   CC0 but its model lineage is less documented — fine for a free
   site, re-check before any monetisation.
3. **Lingua Libre** (Wikimedia) — real human recordings, CC BY-SA.
   Genuinely natural, but word/short-phrase coverage only; cannot
   voice arbitrary lesson sentences. Useful for single-word audio
   spot upgrades, with attribution + share-alike obligations.
4. **Mozilla Common Voice (French)** — CC0 human clips, but noisy,
   variable quality/mics, sentence coverage random. Not a TTS voice.
5. **Rejected:** XTTS-v2 / Coqui (non-commercial licence), MMS-TTS
   (CC BY-NC), edge-tts (unofficial network service, ToS risk),
   paid APIs (owner ruled out subscriptions).

## Recommendation

Sample-test Kokoro `ff_siwis` vs current Piper on the same 30 sentences;
if clearly more natural, regenerate sentence/dialogue audio in bundled
sprites (file-count safe) keeping Piper gilles as second dialogue voice.
No change shipped in Stage 209 — voice replacement needs the owner's
ear verdict first.
