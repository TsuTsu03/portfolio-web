---
caseNumber: "016"
title: "Support Desk"
shortTitle: "Support Desk"
summary: "Support Desk triages customer tickets, drafts replies from policy and sample order facts, and routes exceptions to a person."
category: "AI Automation"
sector: "E-commerce support"
role: "Full-stack developer and automation builder"
businessProblem: "Support teams need to handle routine questions consistently and surface requests that require a decision from a person."
solution: "Support Desk groups tickets into queues. n8n classifies each request and drafts a reply from available sources. A person takes ownership, edits the draft, and records the resolution."
ownership: ["Searchable support queues","Policy-backed ticket triage and resolution","Published n8n workflow and live demo"]
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["Searchable support queues","Policy-backed ticket triage and resolution"]
screenshot: "../../assets/automation/support-desk.jpg"
screenshotAlt: "Ticket inbox showing a fictional refund request marked High priority and Escalated."
automationEvidence: {"screenshot":"../../assets/automation/support-desk-n8n.jpg","executionId":"63","executionUrl":"https://dendev08.app.n8n.cloud/workflow/IcfuXVe2ZSI5buEN/executions/63","outcome":"The refund request was escalated for a person to review."}
liveUrl: "https://denforge-support-desk.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
order: 16
lastVerified: "2026-12-07"
published: "2026-12-07"
---

The demo uses fictional order records. Ticket resolution saves a reply for review in the app.
