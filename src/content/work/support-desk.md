---
caseNumber: "016"
title: "Support Desk: Support Triage Automation Backed by Policy"
shortTitle: "Support Desk"
summary: "Support Desk verifies order references, drafts routine shipping and refund replies from policy, and routes exceptions to a person."
category: "AI Automation"
sector: "E-commerce support"
role: "Full-stack developer and automation builder"
businessProblem: "Support teams need to handle routine questions consistently and surface requests that require a decision from a person."
solution: "n8n checks order references against the customer’s message. It prepares a policy reply for routine shipping or refunds, and uses AI to draft other replies from the available sources. A person reviews refunds and urgent or unresolved requests."
ownership: ["Searchable support queues","Policy-backed ticket triage and resolution","Published n8n workflow and live demo"]
system:
  - stage: "Save"
    parts: ["Express API", "PostgreSQL"]
    does: "A ticket is stored before the workflow starts, so nothing is lost when n8n is down."
  - stage: "Claim"
    parts: ["n8n", "Signed token"]
    does: "The workflow claims one attempt once. A repeated webhook finds nothing to claim."
  - stage: "Check"
    parts: ["Order lookup", "Policy", "AI drafting"]
    does: "An order number must match a real record before its status is quoted."
  - stage: "Approve"
    parts: ["Reviewer", "Status rules"]
    does: "Refunds, urgent and unresolved requests always wait for a person."
architecture:
  - decision: "Policy answers first, AI second"
    rationale: "Routine shipping and refund replies come from the order record and the written policy. The model drafts only what those cannot answer."
    cost: "A policy change means updating the source, not just a prompt."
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
  tests: 3
  detail: "3 API and database tests passed in a local run, covering triage, repeated callbacks and the routing in the workflow."
limits:
  - "Orders and policies are fixed sample data, not a connected store."
  - "The demo uses made-up records."
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["Searchable support queues","Policy-backed ticket triage and resolution"]
screenshot: "../../assets/automation/support-desk.jpg"
screenshotAlt: "Support Desk showing the verified shipment status, delivery estimate, and draft reply for fictional order DF-4102."
automationEvidence: {"screenshot":"../../assets/automation/support-desk-n8n.jpg","executionId":"72","executionUrl":"https://dendev08.app.n8n.cloud/workflow/IcfuXVe2ZSI5buEN/executions/72","outcome":"n8n verified order DF-4102 and prepared a reply from its shipment record without a second AI call."}
liveUrl: "https://denforge-support-desk.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "product"
order: 16
lastVerified: 2026-12-26
published: "2026-12-07"
---

The demo uses fictional order records. A refund request gets a policy reply and goes to the operator. A routine shipping draft uses the recorded estimate. General questions can use the AI drafting step with the relevant policy.
