---
caseNumber: "017"
title: "Invoice Review"
shortTitle: "Invoice Review"
summary: "Invoice Review extracts fields from PDFs and gives reviewers a side-by-side view to confirm values before exporting approved invoices."
category: "AI Automation"
sector: "Accounts payable"
role: "Full-stack developer and automation builder"
businessProblem: "Manually copying invoice values takes time and makes it easy to miss inconsistent totals or duplicate invoice numbers."
solution: "After a PDF is uploaded, n8n extracts text and maps it to invoice fields. The app validates values and flags exceptions. The reviewer compares the original, corrects fields, and approves them for export."
ownership: ["PDF preview and invoice validation","Human approval and CSV export","Published n8n workflow and live demo"]
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["PDF preview and invoice validation","Human approval and CSV export"]
screenshot: "../../assets/automation/invoice-review.jpg"
screenshotAlt: "The fictional Northline Supply PDF and extracted invoice fields shown side by side."
automationEvidence: {"screenshot":"../../assets/automation/invoice-review-n8n.jpg","executionId":"62","executionUrl":"https://dendev08.app.n8n.cloud/workflow/xkljjnWsGx29aoys/executions/62","outcome":"n8n extracted invoice NL-1001 and sent it to the review queue."}
liveUrl: "https://denforge-invoice-review.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
order: 17
lastVerified: "2026-12-07"
published: "2026-12-07"
---

Reviewers can correct extracted values before approving. The register and CSV use the approved values. Image-only scans go to manual review.
