---
caseNumber: "002"
title: "Smiley: Multi-Tenant Dental Practice Platform"
shortTitle: "Smiley"
summary: "One application that serves many dental clinics without mixing their records. The database decides which clinic a person can read, patients sign in with a one-time code, and subscription payments are accepted only with a valid signature."
metaDescription: "Multi-tenant dental SaaS case study: clinic isolation by row-level security, one-time patient codes, signed payment webhooks and an audit log."
category: "SaaS"
sector: "Dental"
role: "Full-stack developer, tenancy model through interface"
businessProblem: "Independent dental clinics often fall back to shared spreadsheets because practice software is priced for larger groups. A platform that serves several clinics must keep every patient's data inside the right clinic without relying on a developer to remember a filter."
solution: "Every record carries its clinic. Database policies look up the signed-in person's clinic and role, then return only the rows they may see. Scheduling, records, consent, invoices, insurance claims and reminders all sit behind the same boundary."
ownership:
  - "Tenant model with 23 database policies across patients, records, billing and consent"
  - "Admin, dentist and patient portals"
  - "Two-step patient sign-in with a one-time code sent by email"
  - "PayMongo subscription checkout with signature-checked webhooks"
  - "Audit log, rate limits on sensitive routes, patient import and export"
  - "Daily reminder job and a no-show risk score with visible rules"
system:
  - stage: "Sign in"
    parts: ["Supabase Auth", "One-time code", "Rate limit"]
    does: "A patient's name and birth date are not enough. A code sent to the email on file proves who is asking."
  - stage: "Scope"
    parts: ["Profile lookup", "Row-level security"]
    does: "PostgreSQL finds the person's clinic and role, then filters every query."
  - stage: "Work"
    parts: ["Scheduling", "Records", "Billing"]
    does: "Screens ask for data normally. The boundary does not depend on them."
  - stage: "Record"
    parts: ["Audit log", "Reminders"]
    does: "Sensitive actions leave a trace that clinic admins can read."
architecture:
  - decision: "The clinic comes from the signed-in profile"
    rationale: "Two database functions return the caller's clinic and role. Every policy uses them, so no screen or route has to pass a clinic filter."
    cost: "Each policy depends on those functions, so a mistake there would reach every table."
  - decision: "One shared schema with policies instead of a database per clinic"
    rationale: "Migrations and releases stay on one path, which matters when the number of clinics is unknown."
    cost: "Isolation rests on the policies being right, so they need their own review on every schema change."
  - decision: "One-time codes are stored as keyed hashes"
    rationale: "A copy of the database does not reveal a working code. Codes last 10 minutes and allow five attempts."
  - decision: "The no-show score is a rule, not a model"
    rationale: "It uses the patient's own cancellations and whether a reminder went out. Staff can see why a visit is marked high risk."
    cost: "It cannot find patterns nobody wrote down."
checks:
  date: 2026-12-26
  tests: 89
  detail: "89 unit tests covering billing, signatures, access checks, imports, reminders and rate limits passed in a local run."
limits:
  - "No clinic is paying for it yet. The live site is a demo."
  - "Clinic subdomains are shown at sign-up but are not routed yet."
  - "Payments, email and shared rate limits need the owner's provider accounts to run live."
technologies:
  - "Next.js"
  - "TypeScript"
  - "Supabase"
  - "PostgreSQL"
  - "PayMongo"
  - "Upstash Redis"
  - "Tailwind CSS"
capabilities:
  - "Multi-tenant isolation"
  - "Row-level security"
  - "Payment webhook verification"
  - "Audit logging"
  - "Appointment scheduling"
screenshot: "../../assets/projects/smiley.png"
screenshotAlt: "Smiley dental platform interface showing the clinic portal and appointment view."
liveUrl: "https://smiley-app-tau.vercel.app/"
repositoryUrl: "https://github.com/TsuTsu03/smiley-app"
repositoryVisibility: "public"
status: "Deployed"
tier: "product"
order: 6
lastVerified: 2026-12-26
---

Multi-tenancy decides whether a software product can safely accept its second customer.
Smiley was designed around that question from the first table.

### The first policies were too open

The starting schema let any signed-in person read every clinic. The next migration drops
all of those policies and replaces them with rules tied to the caller's clinic and role.
Both files stay in the public repository, so the change can be read.

### Payments need proof

A payment notice is accepted only when its signature matches, compared in a way that does
not leak timing. The clinic's plan changes after that check, never from the browser.
