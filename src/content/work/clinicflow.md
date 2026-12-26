---
caseNumber: "001"
title: "ClinicFlow: Scheduling Engine with a Tamper-Evident Audit Log"
shortTitle: "ClinicFlow"
summary: "Clinic scheduling system built on an event log. It refuses double bookings by doctor, room and patient, moves waitlisted patients into freed time, and can show whether its own history was changed. It runs entirely in the browser with fictional people."
metaDescription: "Scheduling engine case study: event sourcing, conflict detection, an automatic waitlist, role-based access and a hash-chained audit log."
category: "SaaS"
sector: "Healthcare"
role: "Full-stack developer, domain rules through interface"
businessProblem: "Small clinics often run scheduling through paper diaries, group chats and memory. Two people get the same room, a cancelled slot stays empty while others wait, and nobody can say who changed what. Software that simply saves the latest value repeats the same problem faster."
solution: "ClinicFlow never overwrites. Every booking, change and cancellation is added to a log, and the schedule is rebuilt from it. Each action is checked against the current schedule, the person's role and the version they were looking at. Front desk, doctor and patient each get their own view of the same record."
ownership:
  - "Scheduling rules for hours, breaks, visit lengths, doctors, rooms and patients"
  - "Event log with replay, legal steps and version checks"
  - "Waitlist that fills a freed slot with the longest-waiting patient who fits"
  - "One access policy for front desk, doctor and patient, closed by default"
  - "Audit log where each entry seals the one before it"
  - "Browser storage that stays correct with several tabs open"
system:
  - stage: "Ask"
    parts: ["Person and role", "Version seen"]
    does: "Every button sends a command with who is asking and what they were looking at."
  - stage: "Decide"
    parts: ["Access policy", "Scheduling rules"]
    does: "A refusal gives the reason, and a clash offers the nearest free times."
  - stage: "Record"
    parts: ["Event log", "SHA-256 chain", "IndexedDB"]
    does: "The change and any waitlist move are saved together or not at all."
  - stage: "Share"
    parts: ["Web Locks", "Broadcast"]
    does: "Other open tabs update at once, and two tabs cannot take the same slot."
architecture:
  - decision: "Store what happened, not only the result"
    rationale: "The schedule is rebuilt from the log, so the history is always complete and an impossible step stops the replay."
    cost: "Reading means replaying. That is fine for one clinic, and a larger one would need saved snapshots."
  - decision: "Every command carries a version"
    rationale: "If someone else changed the visit first, the older action is refused instead of quietly undoing their work."
    cost: "The second person has to look again and repeat the action."
  - decision: "Each log entry seals the previous one"
    rationale: "Changing an old entry breaks the chain, and the check names the entry. A button in the demo tampers with one on purpose."
    cost: "It cannot catch someone who rewrites the whole log. That needs a copy kept somewhere else."
  - decision: "The front desk cannot read clinical notes"
    rationale: "Access is denied unless a rule allows it. A doctor sees their own patients, and a patient sees only their own record."
    cost: "In a browser-only demo this shows the design. It is not a security boundary."
checks:
  date: 2026-12-26
  tests: 103
  detail: "103 tests passed, including 20 bookings for one slot across two tabs with one winner, every access refusal that matters, and recovery from damaged storage."
limits:
  - "There is no server, so it is not for real patients and nothing leaves the browser."
  - "It was checked in Chromium only."
  - "Reminders, billing and multiple branches are not built."
technologies:
  - "Next.js"
  - "React"
  - "TypeScript"
  - "IndexedDB"
  - "Web Locks"
  - "Web Crypto"
  - "Vitest"
capabilities:
  - "Event sourcing"
  - "Conflict detection"
  - "Optimistic concurrency"
  - "Access policy design"
  - "Tamper-evident audit log"
screenshot: "../../assets/projects/clinicflow.png"
screenshotAlt: "ClinicFlow front desk view: a day schedule for four doctors with visits by status, a list of open visits and a month calendar."
liveUrl: "https://clinicflow-beige.vercel.app/"
repositoryUrl: "https://github.com/TsuTsu03/clinicflow"
repositoryVisibility: "public"
status: "Deployed"
tier: "product"
order: 8
lastVerified: 2026-12-26
---

A clinic schedule looks like a calendar. Underneath, it is a set of promises to people
who are not in the room, made by staff who cannot see each other's screens.

### Try to break it

The demo has a booking race that sends 20 requests at one slot through the same path as a
normal booking. One is accepted. The other 19 are told why. Another page changes an old
entry in the log, and the check points straight at it.

### A cancelled visit finds its next patient

When a visit is cancelled or moved, the freed time goes to the patient who has waited
longest and whose visit fits. Someone who needs an hour is skipped for a half-hour gap
and keeps their place.

### Damaged data does not break the day

Stored records are checked before they are used. If they cannot be read, the demo data
comes back and the page says so.
