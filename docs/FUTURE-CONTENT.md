# Extending the portfolio

## Add a completed project

`src/projects.json` contains the content used for both homepage cards and case-study pages. Copy one entry and assign a unique slug. Supply only verified facts. Keep unsupported screenshots, video links and metrics absent. Run `python3 scripts/build.py`, then `python3 scripts/check.py`.

The first entry is ForgeFlow, whose voice demo is authored in `src/home.html`. Subsequent entries automatically become cards and case studies. A future knowledge assistant can use this same schema after it has been built. Document actual ingestion, embeddings, vector storage, retrieval and citation behavior at that time. Do not add a public placeholder entry now.

Project entries may optionally define `evidence` as a list of objects with `src`, `alt` and `caption`. These must point to genuine, redacted local images under `assets/evidence/`. Empty or absent evidence lists produce no gallery. Use `links` for a verified walkthrough or source-code URL. Do not substitute fabricated product screenshots.

## Earned credentials

`src/credentials.json` is currently empty. The section and navigation link are omitted from generated HTML.

Add only verified, earned credentials. Each entry requires `verified: true`, `name`, `issuer`, `date`, `url` and `kind`. Use an official verification URL. `kind` distinguishes an exam-based certification from a course-completion certificate. Optional `credential_id` and `badge` support an issuer-issued identifier and official badge image. Check exact current credential names and issuer requirements when adding them. No proposed credentials have been published.

## Evidence and privacy

Keep candidate resumes, job records, customer data and agent settings outside this public repository. Sanitized diagrams can explain system boundaries without exposing private records. Do not convert an intended workflow into a claimed live integration without execution evidence.
