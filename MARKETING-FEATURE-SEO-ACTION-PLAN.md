# PulseHub Marketing Site — Feature & SEO Action Plan

_Prepared 2026-12-14. Hand-off doc for the person building out yourpulse.io._

## The one-line problem
The site markets a **generic** accommodation tool (rooms · residents · rent · maintenance · reports) and **hides PulseHub's actual differentiators** (AI Receptionist, Resident Portal, WhatsApp automation, full accounting, attendance, mess, metering). On-page/technical SEO is already strong (audit health **76**, technical **82**); the real gaps are **off-site authority, trust signals, and missing high-intent feature pages**. Every missing feature is also a missing landing page — so closing the feature gap closes an SEO gap at the same time.

## How to use this doc
Work top-down. Each item has **What · Why · Where (repo paths) · Target keywords · Effort (S/M/L) · Impact (H/M/L)**. The canonical feature list the whole site leans on is `components/features.tsx`; the reusable landing-page component is `components/solution-page.tsx`; routes live in `lib/navigation.ts`; SEO helpers in `lib/seo.ts` (`pageMetadata`, `jsonLdScript`); the LLM/AI overview in `app/llms.txt/route.ts`. Mirror the existing `/ask-pulse` page as the pattern for a new feature page.

---

## Priority 0 — Highest ROI, do first

### P0.1 — Build an **AI Receptionist** solution page
- **What:** A dedicated landing page for the 24/7 WhatsApp AI that answers prospect enquiries, shares availability/pricing/room photos, qualifies leads, and tells a prospect when a full room frees up.
- **Why:** It's the strongest, most differentiated, revenue-driving feature (paid add-on) and has **zero presence** on the site today. Nobody else in this space offers it — lead with it.
- **Where:** New `app/ai-receptionist/page.tsx` using `components/solution-page.tsx`; add route to `lib/navigation.ts`; add to nav + footer + `app/llms.txt/route.ts`; add a feature entry in `components/features.tsx`.
- **Target keywords:** "AI receptionist for hostels/HMO", "WhatsApp lead capture property management", "automated enquiry response accommodation", "AI leasing assistant".
- **Effort:** M · **Impact:** H

### P0.2 — Fix the audit's quick wins
- **What:** (a) Add security headers in `next.config.mjs` `headers()` (only HSTS today). (b) In Organization schema, **remove the personal email**, add a support/non-personal email, and add `sameAs` (social/profile links). (c) Add `og:image` to solution/country/pricing/about/features pages.
- **Why:** Low-effort trust + technical wins flagged in `yourpulse.io-audit/audit-data.json`.
- **Where:** `next.config.mjs`, `lib/seo.ts` (schema + default OG), per-page `pageMetadata`.
- **Effort:** S · **Impact:** M

### P0.3 — Add trust signals sitewide
- **What:** Testimonials, client logos, a "**87+ operators**" / properties-managed counter, and 1–2 short case studies. Surface **Audit Log** and **compliance automation** as credibility proof.
- **Why:** Audit flags "**zero trust signals sitewide**" as a top finding; E-E-A-T Authoritativeness scored 13/25. This is the cheapest lever on conversion + rankings after backlinks.
- **Where:** Homepage, `components/` (new `trust-band`/`logos`), About page (`app/about`).
- **Effort:** M · **Impact:** H

---

## Priority 1 — High-intent feature pages (missing differentiators)

Each already has only **blog** coverage (or none) — convert to a **solution/feature page** AND add to `components/features.tsx`. Pattern: `components/solution-page.tsx`.

| # | Feature page to build | Why it matters | Target keywords | Effort | Impact |
|---|---|---|---|---|---|
| P1.1 | **Resident Portal / tenant app** | Residents self-serve: bills/ledger, payment-proof upload, meals & wifi, browse + request room transfer, complaints, give notice. Big retention + ops story. (Only a PH blog exists.) | "resident portal software", "tenant self-service app", "student accommodation resident app" | M | H |
| P1.2 | **WhatsApp Reminders & Receipts** | Auto rent reminders, receipts, pre-due & welcome messages. Site only says generic "Payment Reminders." | "WhatsApp rent reminders", "send rent receipts on WhatsApp", "automated rent collection WhatsApp" | M | H |
| P1.3 | **Mess / Meal Management** | Weekly/monthly menu, meal plans, meal billing. Huge in India/PK/PH. (Only a Bangladesh blog exists.) | "mess management software", "hostel mess billing", "dormitory meal plan software" | M | H |
| P1.4 | **Biometric Attendance** | Hikvision + ZKTeco integration — genuinely rare in this category. | "hostel attendance system", "biometric attendance dormitory", "ZKTeco hostel software" | M | M |
| P1.5 | **Accounts / Cash-book** | Bank + cash + wallet balances, transfers, per-account ledger — a serious finance feature, live in product. | "hostel accounting software", "cash book software for rentals", "property management bookkeeping" | M | M |

**After building:** add each to `components/features.tsx`, `app/llms.txt/route.ts`, nav/footer, and **internal-link the related blog post → the new solution page** (also helps de-cannibalize, see P3.1).

---

## Priority 2 — Expand the core feature story (`components/features.tsx`)

The canonical feature page undersells the product. Add/boost:

- **Utility metering depth** — you market only "bill allocation." Reality: **per-unit AC/electricity + water metering, reading capture, split rules**. Rewrite that card; it powers "electricity submeter billing", "per-unit utility billing" intent (a blog already exists — link it).
- **Staff & Salary** — salaries, advances, repayment, salary receipts, chunked payments.
- **Audit Log + rate history** — full change trail; doubles as a **trust** signal (see P0.3).
- **Petty cash + expense/kitchen cost tracking** — manager cash + grocery/item cost reporting.
- **Reservations & deposits-to-book**, **room condition checklist**, **handed-over/rented items**, **visitor management**, **late-payment fees (auto + waive)**, **annual rent increment**, **advance payments / cash-basis**, **one-time & extra charges**, **custom branded email domain**, **private mode**, **referrals**.

**Effort:** S–M per card · **Impact:** M (depth + topical coverage; feeds AI-citation readiness).

---

## Priority 3 — Market-specific (do NOT globalize these)

- **P3.1 Pakistan page** — add **Hotel Eye** government guest-registration automation (Punjab/Islamabad/Sindh police portals) and **Urdu/i18n**. These are standout selling points *for PK only*. Where: `app/pakistan`.
- **P3.2 UK pages** — strengthen **HMO compliance tracking** (gas 12mo, EICR 5yr, EPC, fire) as a first-class feature, not just blog prose. Where: `app/uk`, `app/uk-hmo-management-software`.

---

## SEO housekeeping (from `yourpulse.io-audit/`, Nov 22)

| # | Action | Where | Effort |
|---|---|---|---|
| S1 | **Off-site authority / backlinks** — the binding ranking constraint (zero backlinks, no measurable DA). Start a link-building + directory + PR plan. | off-site | L (ongoing) |
| S2 | **De-cannibalize 4 keyword pairs** — a solution page and a blog target the identical primary keyword, both self-canonical. Re-scope the blog posts to informational long-tails + add blog→solution funnel links. | `app/blog/*`, `lib/blog.ts` | M |
| S3 | **Thin About page** — add founder/team, credentials, named author/reviewer for blog E-E-A-T. | `app/about`, blog authorship | M |
| S4 | **SoftwareApplication schema** on HMO + other solution pages. | solution pages, `lib/seo.ts` | S |
| S5 | **Blog title fixes** — differentiate `/blog/hmo-compliance` vs `/blog/hmo-compliance-checklist`; fix the "015 or more occupants" counter in hmo-compliance. | `app/blog/*` | S |

---

## Appendix — Feature inventory: marketed vs. live-but-missing

**Marketed today** (`components/features.tsx` + `llms.txt`): rooms/beds, occupancy, resident records & documents, rent + partial payments + arrears, deposits, payment reminders (generic), maintenance & complaints, utility/bill allocation, reports & multi-property portfolio compare, role-based team access, per-property public listing page, Ask Pulse (owner WhatsApp assistant, has `/ask-pulse`).

**Live in product but NOT in the feature story:** AI Receptionist · Resident Portal · WhatsApp reminders/receipts/pre-due/welcome · Accounts/cash-book · Staff & Salary · Biometric Attendance · Mess/Meal management · per-unit AC/electricity + water metering · Audit Log + rate history · Petty cash · Kitchen/expense cost tracking · Reservations · Room condition checklist · Handed-over/rented items · Visitor management · Late-payment fees · Annual rent increment · Advance payments/cash-basis · One-time & extra charges · Custom branded email domain · Private mode · Referrals · (PK) Hotel Eye compliance · (PK) Urdu i18n · (UK) HMO compliance tracking.

---

### Suggested sequencing
**Week 1:** P0.1 (AI Receptionist page) + P0.2 (quick wins). **Week 2:** P0.3 (trust) + P1.1/P1.2. **Week 3:** P1.3–P1.5 + begin P2. **Ongoing:** S1 (backlinks), P2 depth, P3 market pages.
