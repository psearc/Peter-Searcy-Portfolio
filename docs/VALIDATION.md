# V2 validation

Reviewed December 25, 2026. This is a development preview, not a production deployment.

## Completed

- Built the homepage and four case studies with the Python standard-library builder.
- Static checks validate HTML nesting, unique IDs, local links and anchors, JSON-LD, and required historical experience and metrics.
- JavaScript syntax check passed.
- Original MP3 matches the original Git commit byte for byte. Playback and pause worked in the browser, with one elapsed timestamp, synchronized captions, and no autoplay.
- Desktop homepage and case-study layouts inspected at 1280 × 900; phone layouts at 390 × 844. Case page also checked at 320 px with no horizontal overflow.
- Mobile menu opened and closed with Escape. Project navigation worked. Architecture diagram stacked legibly on mobile.
- No browser console errors observed during the reviewed flows.
- Reduced-motion handling retained in CSS and canvas code; canvas pauses offscreen and when the document is hidden.
- No PDF resume links or files, unearned certifications, private CRM records, credentials or local filesystem paths in generated public HTML.
- Original backup ZIP integrity and SHA-256 manifest verified before editing.

## Limits

- This is not a full accessibility, Lighthouse, cross-browser or physical-device audit. Reduced-motion preference was checked in source, not switched at OS level.
- Seeking did not reliably advance during the local preview check; the Python server’s media range support may contribute. Playback/pause were verified; seek/replay should be rechecked on the eventual HTTPS preview or GitHub Pages deployment.
- Logical architecture diagrams are authored illustrations, not workflow screenshots or execution traces.
- Backend integrations and client results are not certified by these website checks. See EVIDENCE-CHECKLIST.md for missing runtime evidence.
- Production deployment requires Peter's approval. Main and the backup branch must remain at the original commit until then.

## Independent review

The separate review could not run because of a usage limit. The checks above were performed by the implementing assistant; no independent pass is claimed.

## December 28 voice replacement

Replaced the prior simulation with extracted speech from the two user-supplied recordings. Six speech turns were trimmed and interleaved, loudness balanced, and encoded as a 128 kbps mono MP3 (26.8 seconds). Automatic transcription verified turn order and wording; peak measurement was -2.4 dBFS. Transcript cues and waveform were regenerated. This is still an assembled prerecorded simulation, not proof of a live backend call. Original audio and code remain in backup-before-voice-update-2026-12-28.
