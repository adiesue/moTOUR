# LakbayKain — ISO/IEC 25010 Evaluation Notes (Internal)

This document supports Objective 7 (system quality evaluation). It is not displayed on the public site.

## Characteristics under review

| Characteristic | Prototype evidence |
|---|---|
| **Functional suitability** | End-to-end flows: browse packages → reserve → admin approve → assign rider → tourist dashboard & itinerary |
| **Usability** | Semantic HTML, responsive layout, form validation, clear navigation, accessible labels |
| **Reliability** | localStorage persistence, data migration on load, capacity checks before booking |
| **Performance efficiency** | Client-side only; no blocking network calls for core CRUD |
| **Security** | Admin gate (admin / admin123); no secrets in source; input trimmed before storage |

## Test scenarios (manual)

1. Book a tour with available schedule slots — confirm capacity decreases.
2. Admin approves reservation — status updates on tourist dashboard.
3. Assign rider to approved booking — rider card and dashboard reflect assignment.
4. Edit package in admin — tours page reflects changes after refresh.
5. Create itinerary for a package — tourist itinerary page filters by package.

## Known prototype limits

- No server-side auth or encryption; suitable for capstone demo only.
- Multi-user isolation uses email filter on dashboard, not true accounts.
