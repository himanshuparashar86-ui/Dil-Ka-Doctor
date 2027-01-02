# Future Patient Mode & OPD Integration Plan

> **Architectural note only — NOT implemented in Version 1 (Guest Mode).**

## Logical Data Separation
1. **Public Educational Content** (`content/booklets-*.js`, `know-heart.html`, cached WordPress articles): read-only, static/cached, zero personal data.
2. **Guest Mode Local Diary** (`dil_ka_doctor_guest_db` IndexedDB): strictly on-device, self-reported, isolated from clinical systems.
3. **Future Authenticated Patient Mode** (planned V2): separate authenticated API boundary; never mixed into Guest Mode storage.
4. **OPD Patient-Tracking & Prescription System** (separately developed): authoritative clinical source of truth with UHID indexing, per-visit records, scanning/OCR, and document storage.

## Planned V2 Integration Principles
- **Identity & Verification:** Reliable patient identity verification bound to UHID before unlocking records.
- **Visit Isolation:** Same UHID persists across visits, while each OPD visit remains a distinct immutable record.
- **Document & Prescription Association:** Every prescription PDF/scan links explicitly to `{ uhid, visitId }`.
- **Security & Compliance:** Authentication, role-based authorisation, explicit patient consent, encrypted transport, audit logs, and strict cross-patient isolation.
- **No Fabricated APIs:** Integration adapters must only target verified, documented OPD endpoints once deployed.
