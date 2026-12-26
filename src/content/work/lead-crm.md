---
caseNumber: "015"
title: "Lead CRM: Lead Qualification Automation with Human Approval"
shortTitle: "Lead CRM"
summary: "Lead CRM qualifies service inquiries, suggests a follow-up date, and drafts questions for missing details."
category: "AI Automation"
sector: "Sales operations"
role: "Full-stack developer and automation builder"
businessProblem: "Small service teams need to spot actionable inquiries quickly without losing incomplete requests in the inbox."
solution: "n8n extracts project details, applies qualification rules, and suggests a follow-up date in Manila time. For incomplete inquiries, it builds a reply around the missing details. The operator reviews the draft and records outreach in the pipeline."
ownership: ["Sales pipeline and list view","Inquiry qualification and draft approval","Published n8n workflow and live demo"]
system:
  - stage: "Save"
    parts: ["Express API", "PostgreSQL"]
    does: "An inquiry gets an ID from the browser, so a double click saves one lead."
  - stage: "Claim"
    parts: ["n8n", "Signed token"]
    does: "The workflow claims one attempt once. A repeated webhook finds nothing to claim."
  - stage: "Check"
    parts: ["AI extraction", "Qualification rules"]
    does: "The app accepts only a result with the expected fields, lengths and dates."
  - stage: "Approve"
    parts: ["Reviewer", "Status rules"]
    does: "A lead can be marked as contacted only after a person approves the draft."
architecture:
  - decision: "AI extracts, rules decide"
    rationale: "The model reads the inquiry. Plain rules decide whether it is qualified and what is missing, so the same facts give the same answer."
    cost: "New kinds of service need a rule before they qualify."
  - decision: "Every run belongs to one numbered attempt"
    rationale: "A late or repeated callback from an old attempt is refused. Sending the same result twice changes nothing."
    cost: "A run that takes longer than three minutes is marked as failed and has to be retried."
  - decision: "The workflow holds a token for one run only"
    rationale: "Each call to n8n carries a signature for that record and attempt. A leaked token cannot open another record."
  - decision: "Demo visitors are kept apart"
    rationale: "Each browser gets its own records and a daily limit, counted in the database, so one visitor cannot use up the AI quota."
    cost: "Demo access ends after a day."
checks:
  date: 2026-12-26
  tests: 6
  detail: "6 API and database tests passed in a local run, covering double submits, expired runs, approval order and separate demo workspaces."
limits:
  - "The app does not send email. The operator sends the approved draft."
  - "The demo uses made-up records."
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["Sales pipeline and list view","Inquiry qualification and draft approval"]
screenshot: "../../assets/automation/lead-crm.jpg"
screenshotAlt: "Lead CRM showing a suggested follow-up date and questions about the fictional lead’s scope, timeline, and budget."
automationEvidence: {"screenshot":"../../assets/automation/lead-crm-n8n.jpg","executionId":"76","executionUrl":"https://dendev08.app.n8n.cloud/workflow/ssNyMxprXaDiujcm/executions/76","outcome":"The incomplete inquiry got a follow-up date and a draft asking for scope, timeline, and budget."}
liveUrl: "https://denforge-lead-crm.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "product"
order: 16
lastVerified: 2026-12-26
published: "2026-12-07"
---

The demo uses fictional inquiries. Qualified leads get a suggested discovery call and a date one weekday later. Incomplete leads get a clarification draft and a date two weekdays later. The operator reviews the draft in the CRM before contacting the lead.
