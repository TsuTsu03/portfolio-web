---
caseNumber: "016"
title: "Support Desk"
shortTitle: "Support Desk"
summary: "Support Desk verifies order references, drafts routine shipping and refund replies from policy, and routes exceptions to a person."
category: "AI Automation"
sector: "E-commerce support"
role: "Full-stack developer and automation builder"
businessProblem: "Support teams need to handle routine questions consistently and surface requests that require a decision from a person."
solution: "n8n checks order references against the customer’s message. It prepares a policy reply for routine shipping or refunds, and uses AI to draft other replies from the available sources. A person reviews refunds and urgent or unresolved requests."
ownership: ["Searchable support queues","Policy-backed ticket triage and resolution","Published n8n workflow and live demo"]
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["Searchable support queues","Policy-backed ticket triage and resolution"]
screenshot: "../../assets/automation/support-desk.jpg"
screenshotAlt: "Support Desk showing the verified shipment status, delivery estimate, and draft reply for fictional order DF-4102."
automationEvidence: {"screenshot":"../../assets/automation/support-desk-n8n.jpg","executionId":"72","executionUrl":"https://dendev08.app.n8n.cloud/workflow/IcfuXVe2ZSI5buEN/executions/72","outcome":"n8n verified order DF-4102 and prepared a reply from its shipment record without a second AI call."}
liveUrl: "https://denforge-support-desk.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
order: 16
lastVerified: "2026-12-07"
published: "2026-12-07"
---

The demo uses fictional order records. A refund request gets a policy reply and goes to the operator. A routine shipping draft uses the recorded estimate. General questions can use the AI drafting step with the relevant policy.
