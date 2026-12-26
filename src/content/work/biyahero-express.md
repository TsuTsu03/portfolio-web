---
caseNumber: "003"
title: "Courier Operations Platform: Dispatch to Cash Reconciliation"
shortTitle: "Courier Operations"
productName: "Biyahero Express"
summary: "Logistics platform that follows one shipment through booking, dispatch, proof of delivery, cash collection and invoicing. The live link runs on resettable sample data, with a tenant-scoped PostgreSQL schema written for a real deployment."
metaDescription: "Courier logistics case study covering dispatch, route ordering, proof of delivery, COD reconciliation and client invoicing."
category: "Operations"
sector: "Logistics"
role: "Full-stack developer, operations model through interface"
businessProblem: "Regional couriers often coordinate by phone. A booking starts in one place, dispatch happens in another, proof of delivery arrives in a chat thread, and cash collected in the field is rebuilt from memory at the end of the week."
solution: "One shipment record runs from booking to remittance. Assignment, delivery status, proof, cash handling and invoicing stay attached to it, so dispatch and finance read the same account of what happened."
ownership:
  - "Booking, dispatch and shipment status model"
  - "Driver assignment by distance, with vehicles matched by weight"
  - "Route planning with arrival estimates and the distance saved"
  - "Proof of delivery with signature, photo, location and time"
  - "Cash-on-delivery remittance, invoicing, fleet and attendance records"
  - "PostgreSQL schema with policies that scope 17 tables to one company"
architecture:
  - decision: "One shipment record carries the full lifecycle"
    rationale: "Booking, dispatch, delivery and remittance are stages on one record, so nothing has to be matched across tables at the end of a run."
  - decision: "Collected cash is an obligation attached to the shipment"
    rationale: "Money in the field is the hardest thing to reconcile. Tying it to the delivery makes the outstanding balance a query."
  - decision: "A shipment moves only along allowed steps"
    rationale: "Delivery needs proof and comes after pickup. A failed attempt can be assigned again, and a finished shipment cannot be reopened."
    cost: "Staff cannot jump a status to tidy up. A mistake needs its own step."
  - decision: "Routes start with the nearest stop, then uncross"
    rationale: "Nearest-first is quick but doubles back. A second pass reverses any stretch that makes the run shorter. On the sample route it cut 39.4 km to 22.2 km."
    cost: "Distances are straight lines, not roads, and the result is good rather than proven best."
checks:
  date: 2026-12-26
  tests: 9
  detail: "9 tests covering shipment steps, route planning and cash remittance passed in GitHub Actions."
incidents:
  - broke: "The public booking form sent its own shipping price, so a visitor could change it."
    fix: "The server now quotes every booking itself."
  - broke: "A shipment could jump from delivered back to pending, and cash could be remitted as a negative amount."
    fix: "One table of allowed steps and one remittance rule now guard every path."
limits:
  - "The live demo keeps sample data in memory. The PostgreSQL schema and policies are written, but the screens do not read from them yet."
  - "The demo is shared, so visitors can see each other's sample bookings until it resets."
technologies:
  - "Next.js"
  - "TypeScript"
  - "PostgreSQL"
  - "Supabase"
  - "Leaflet"
  - "Zod"
  - "Tailwind CSS"
capabilities:
  - "Shipment lifecycle tracking"
  - "Route optimisation"
  - "Proof of delivery"
  - "COD reconciliation"
  - "Invoicing"
screenshot: "../../assets/projects/logistics.png"
screenshotAlt: "Biyahero Express logistics dashboard showing active deliveries and fleet status."
liveUrl: "https://logistics-system-five.vercel.app/dashboard"
repositoryUrl: "https://github.com/TsuTsu03/logistics-system"
repositoryVisibility: "public"
status: "Deployed"
tier: "product"
order: 12
lastVerified: 2026-12-26
---

The app is called Biyahero Express. Courier work leaves a trail of handoffs, physical
proof and money moving back toward the business. The model has to understand that trail
before a screen can tell the truth about it.

### One shipment carries the whole chain

Booking, assignment, transit, delivery, proof and remittance attach to the same shipment.
The end-of-day position becomes a query instead of an afternoon spent matching paper.

### Cash in the field stays accountable

Cash collected by a driver remains an obligation until it is remitted. Finance sees which
driver holds how much and which delivery it came from.
