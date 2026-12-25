# Portfolio V2 design system

This document records the implemented extension to the original portfolio. It does not replace the archived original design notes.

## Identity and surfaces

The homepage keeps the original dark studio identity and interactive blue/violet waveform. Project detail pages use a quieter reading layout with a sticky table of contents on desktop and an inline table of contents on phones. The existing PS mark, voice recording and local fonts remain the visual anchors.

## Shared tokens

| Token | Value | Use |
| --- | --- | --- |
| --bg | #06080e | Page background |
| --fg | #f5f7ff | Primary text |
| --muted | #b2baca | Supporting text |
| --blue | #79a9ff | Links and role text |
| --line | #232a38 | Dividers |
| --ease | cubic-bezier(.16,1,.3,1) | Interface motion |

Space Grotesk is the display and heading face. IBM Plex Sans is the body face. IBM Plex Mono supports technical labels. Font files are hosted locally with font-display: swap. Headings use fluid clamp sizing; body text starts at 17px with 1.6 line height.

## Layout and components

- Shared content wrapper is min(86%, 1280px). Mobile rules widen usable content while keeping edge padding.
- The hero pairs an introduction with the original canvas waveform, stacking on phones.
- ForgeFlow remains the primary project with its playable prerecorded call and transcript.
- Three secondary project links use consistent cards with short logical workflow previews.
- Case-study sections share overview, architecture, implementation and validation anchors.
- Architecture diagrams are semantic HTML lists. Four nodes use a two-column desktop arrangement and a vertical phone arrangement.
- Experience and skill lists retain the original editorial dividers and typographic hierarchy.

## Interaction and accessibility

Use real links, buttons, details disclosures and a labeled native range input. Preserve visible focus outlines, the skip link, menu Escape handling and reduced-motion behavior. Canvas animation stops offscreen or while the document is hidden. The voice demo has one visible elapsed timer, a readable transcript and no autoplay.

## Content rules

Diagrams explain system design and must not masquerade as screenshots or execution traces. Label prerecorded demonstrations and paused schedulers accurately. Add evidence only after removing private data. Certifications render only from verified earned entries; unbuilt projects stay in maintenance documentation. Never add a resume PDF to this site without a new explicit request.

## Review limitation

Desktop and mobile screenshots were inspected by the implementing assistant. The separate reviewer and documenter could not run because of a usage limit; this documentation was completed directly. Do not treat it as an independent design audit.
