---
caseNumber: "004"
title: "ShiftDesk: Workforce Ticketing and Shift Tracking"
shortTitle: "ShiftDesk"
summary: "Workforce platform that records where each shift starts and ends, keeps every support conversation on its ticket and gives employees, admins and super admins their own view."
metaDescription: "Workforce SaaS case study with location-stamped shifts, threaded support tickets, organization roles and exportable records."
category: "SaaS"
sector: "HR and internal operations"
role: "Full-stack developer, schema through role dashboards"
businessProblem: "Distributed teams often track attendance in one tool, raise IT problems in another and escalate through a group chat where requests disappear. Managers cannot see who is on shift and what is blocking them from the same place."
solution: "ShiftDesk puts attendance and support in one picture. A clock-in stores the location the phone reported, tickets move through named states with their conversation attached, and each role sees the decisions it is responsible for."
ownership:
  - "Shift model that stores the start and end location"
  - "Ticket lifecycle with priority, assignment and comments"
  - "Chat-style assistant for raising a ticket"
  - "Separate dashboards for employees, admins and super admins"
  - "Organizations, invitations and access checks on each route"
  - "CSV export for shifts and tickets"
architecture:
  - decision: "The location is stored on the shift"
    rationale: "An attendance question is settled against the record that created it, not a separate log that may not line up."
    cost: "The coordinates come from the employee's device, so they are evidence and not proof."
  - decision: "The conversation belongs to the ticket"
    rationale: "Context and resolution live together, so reassigning a ticket carries its history."
  - decision: "Routes act as the signed-in user"
    rationale: "Queries run with the person's own session, so database policies still apply behind the route."
limits:
  - "A clock-in is not checked against a work site boundary."
  - "It has no automated tests yet."
technologies:
  - "Next.js"
  - "TypeScript"
  - "Supabase"
  - "PostgreSQL"
  - "Zod"
  - "Tailwind CSS"
capabilities:
  - "Location-stamped attendance"
  - "Ticket lifecycle management"
  - "Threaded support conversations"
  - "Role-based dashboards"
screenshot: "../../assets/projects/Employee.png"
screenshotAlt: "ShiftDesk dashboard showing the shift roster alongside the open ticket queue."
liveUrl: "https://employee-system-nine-rosy.vercel.app/"
repositoryUrl: "https://github.com/TsuTsu03/employee-ticketing-system"
repositoryVisibility: "public"
status: "Deployed"
tier: "earlier"
order: 15
lastVerified: 2026-12-26
---

A manager needs two answers at the start of a shift: who is working, and what is keeping
them from working. ShiftDesk keeps both in one place.

### Attendance keeps the evidence beside the claim

If attendance is questioned weeks later, the reported location is already on the shift
record instead of in another log that has to be matched by time.

### A ticket never loses its history

Reassignment carries the conversation with it, so the next person continues the diagnosis
instead of starting again.
