---
caseNumber: "015"
title: "Lead CRM"
shortTitle: "Lead CRM"
summary: "Lead CRM qualifies service inquiries and prepares follow-up drafts for review in a searchable sales pipeline."
category: "AI Automation"
sector: "Sales operations"
role: "Full-stack developer and automation builder"
businessProblem: "Small service teams need to spot actionable inquiries quickly without losing incomplete requests in the inbox."
solution: "Lead CRM stores the inquiry, starts n8n to extract project details, and routes the draft according to qualification rules. The operator approves the draft and records outreach in the pipeline."
ownership: ["Sales pipeline and list view","Inquiry qualification and draft approval","Published n8n workflow and live demo"]
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["Sales pipeline and list view","Inquiry qualification and draft approval"]
screenshot: "../../assets/automation/lead-crm.jpg"
screenshotAlt: "Lead pipeline showing the fictional Alder Studio inquiry in the Qualified column."
automationEvidence: {"screenshot":"../../assets/automation/lead-crm-n8n.jpg","executionId":"61","executionUrl":"https://dendev08.app.n8n.cloud/workflow/ssNyMxprXaDiujcm/executions/61","outcome":"The booking-site inquiry qualified and n8n saved a follow-up draft."}
liveUrl: "https://denforge-lead-crm.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
order: 15
lastVerified: "2026-12-07"
published: "2026-12-07"
---

The demo uses fictional inquiries. The operator reviews the draft in the CRM before contacting the lead.
