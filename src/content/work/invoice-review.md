---
caseNumber: "017"
title: "Invoice Review"
shortTitle: "Invoice Review"
summary: "Invoice Review reads PDF invoices, checks whether the amounts add up, and flags exceptions before a person approves the export."
category: "AI Automation"
sector: "Accounts payable"
role: "Full-stack developer and automation builder"
businessProblem: "Manually copying invoice values takes time and makes it easy to miss inconsistent totals or duplicate invoice numbers."
solution: "n8n uses explicit labelled fields on supported PDFs and calls AI for other readable layouts. The workflow checks net plus tax against the total. The reviewer compares flagged values with the original, corrects them, and approves them for export."
ownership: ["PDF preview and invoice validation","Human approval and CSV export","Published n8n workflow and live demo"]
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["PDF preview and invoice validation","Human approval and CSV export"]
screenshot: "../../assets/automation/invoice-review.jpg"
screenshotAlt: "The fictional Cedar Studio PDF beside a review flag for a total that does not match net plus tax."
automationEvidence: {"screenshot":"../../assets/automation/invoice-review-n8n.jpg","executionId":"73","executionUrl":"https://dendev08.app.n8n.cloud/workflow/xkljjnWsGx29aoys/executions/73","outcome":"n8n read invoice CS-2204 directly, found that the amounts did not add up, and routed it for review."}
liveUrl: "https://denforge-invoice-review.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
order: 17
lastVerified: "2026-12-07"
published: "2026-12-07"
---

Reviewers can correct extracted values before approving. The register and CSV use the approved values. Image-only scans go to manual review.
