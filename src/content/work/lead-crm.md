---
caseNumber: "015"
title: "Lead CRM"
shortTitle: "Lead CRM"
summary: "Lead CRM qualifies service inquiries, suggests a follow-up date, and drafts questions for missing details."
category: "AI Automation"
sector: "Sales operations"
role: "Full-stack developer and automation builder"
businessProblem: "Small service teams need to spot actionable inquiries quickly without losing incomplete requests in the inbox."
solution: "n8n extracts project details, applies qualification rules, and suggests a follow-up date in Manila time. For incomplete inquiries, it builds a reply around the missing details. The operator reviews the draft and records outreach in the pipeline."
ownership: ["Sales pipeline and list view","Inquiry qualification and draft approval","Published n8n workflow and live demo"]
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["Sales pipeline and list view","Inquiry qualification and draft approval"]
screenshot: "../../assets/automation/lead-crm.jpg"
screenshotAlt: "Lead CRM showing a suggested follow-up date and questions about the fictional lead’s scope, timeline, and budget."
automationEvidence: {"screenshot":"../../assets/automation/lead-crm-n8n.jpg","executionId":"76","executionUrl":"https://dendev08.app.n8n.cloud/workflow/ssNyMxprXaDiujcm/executions/76","outcome":"The incomplete inquiry got a follow-up date and a draft asking for scope, timeline, and budget."}
liveUrl: "https://denforge-lead-crm.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
order: 15
lastVerified: "2026-12-07"
published: "2026-12-07"
---

The demo uses fictional inquiries. Qualified leads get a suggested discovery call and a date one weekday later. Incomplete leads get a clarification draft and a date two weekdays later. The operator reviews the draft in the CRM before contacting the lead.
