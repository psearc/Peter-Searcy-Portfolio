# Project verification — December 31, 2026

Portfolio review only. No production deployment authorized by this change.

## ForgeFlow
11 n8n JSON exports inspected for node types and responsibilities. No credentials or customer payloads copied into the portfolio. Reviewed availability, booking, lookup, update, cancellation, client lookup, new client, emergency alert, manager message, end-of-call report and Vapi MCP server exports.
8 assertions rerun against the approved demo module: cooling classification; maintenance classification; leak priority; safety escalation; short-input validation; invalid slot rejection; urgent request cannot produce a booking; ordinary request can book a listed sample slot. All passed. No external integration requests.

## Hey House
Existing isolated application test suite rerun: 26 tests passed, 0 failed. Test setup uses mock AI, a fake Follow Up Boss endpoint, an email outbox and a temporary data directory. Coverage includes login, fact review, withheld drafts, seller permission, source-ID filtering, conflict resolution, capture/consent, deduplication, rate limits and usage budget.

## Presentation
Homepage summaries distinguish implementations, local checks and demo behavior. Longer evidence is collapsed inline. Existing ForgeFlow case study updated to match inspected workflow evidence. No new case-study navigation added.
