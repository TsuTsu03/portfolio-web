---
caseNumber: "004"
title: "ShiftDesk: Workforce Platform with Tested Access Rules"
shortTitle: "ShiftDesk"
summary: "Workforce platform for shifts and support tickets across several organizations. Every permission is one small tested function, the database repeats the same rules, and three clock-ins at the same moment create one shift."
metaDescription: "Workforce SaaS case study: tested access rules for three roles, database policies, race-safe clock-ins, support tickets and safe CSV exports."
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
  - "Permission rules for three roles, repeated as 14 database policies on seven tables"
  - "Invitations, role changes that protect the last super admin, and safe CSV exports"
system:
  - stage: "Ask"
    parts: ["Browser", "Session"]
    does: "Every request carries the person's own session. Signed-out visitors go to the login page."
  - stage: "Check"
    parts: ["Memberships", "Access rules"]
    does: "The role comes from the membership table, never from profile data a person can edit."
  - stage: "Write"
    parts: ["PostgreSQL policies", "Unique index"]
    does: "The database applies the same rules again and allows one open shift per person."
  - stage: "Answer"
    parts: ["Plain messages", "Server log"]
    does: "Visitors see a clear reason. Technical details stay on the server."
architecture:
  - decision: "Permissions are plain functions"
    rationale: "Who may do what lives in one file with no database calls, so each refusal has its own test."
    cost: "The database repeats the rules, so a change has to be made in both places."
  - decision: "The database has the last word"
    rationale: "The browser can reach the database directly, so a check in the app is not enough. The policies were tested as a visitor, an employee, two admins and a super admin."
  - decision: "A second clock-in is refused"
    rationale: "Closing the first shift quietly hides a mistake. Now the person is told, and a database index stops a double tap."
    cost: "A forgotten shift has to be closed before a new one starts."
  - decision: "The location is stored on the shift"
    rationale: "An attendance question is settled against the record that created it, not a separate log that may not line up."
    cost: "The coordinates come from the employee's device, so they are evidence and not proof."
checks:
  date: 2026-12-26
  tests: 68
  detail: "68 tests passed in GitHub Actions, including the real request handlers running against an in-memory PostgreSQL."
incidents:
  - broke: "Roles could be read from profile data that a signed-in person can edit."
    fix: "Roles now come only from the membership table, and the last super admin cannot be removed."
  - broke: "Shift times near midnight used the wrong day for Manila."
    fix: "Dates now follow the local calendar."
limits:
  - "A clock-in is not checked against a work site boundary."
  - "Forgotten shifts have to be closed by hand."
technologies:
  - "Next.js"
  - "TypeScript"
  - "Supabase"
  - "PostgreSQL"
  - "Zod"
  - "Tailwind CSS"
capabilities:
  - "Role-based access control"
  - "Row-level security"
  - "Race-safe clock-in"
  - "Ticket lifecycle management"
  - "Threaded support conversations"
  - "Location-stamped attendance"
screenshot: "../../assets/projects/Employee.png"
screenshotAlt: "ShiftDesk dashboard showing the shift roster alongside the open ticket queue."
liveUrl: "https://employee-system-nine-rosy.vercel.app/"
repositoryUrl: "https://github.com/TsuTsu03/employee-ticketing-system"
repositoryVisibility: "public"
status: "Deployed"
tier: "product"
order: 14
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
