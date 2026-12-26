---
caseNumber: "017"
title: "Invoice Review: Invoice Review Automation with Exception Checks"
shortTitle: "Invoice Review"
summary: "Invoice Review reads PDF invoices, checks whether the amounts add up, and flags exceptions before a person approves the export."
category: "AI Automation"
sector: "Accounts payable"
role: "Full-stack developer and automation builder"
businessProblem: "Manually copying invoice values takes time and makes it easy to miss inconsistent totals or duplicate invoice numbers."
solution: "n8n uses explicit labelled fields on supported PDFs and calls AI for other readable layouts. The workflow checks net plus tax against the total. The reviewer compares flagged values with the original, corrects them, and approves them for export."
ownership: ["PDF preview and invoice validation","Human approval and CSV export","Published n8n workflow and live demo"]
system:
  - stage: "Save"
    parts: ["Express API", "PostgreSQL"]
    does: "The PDF is checked and stored before the workflow starts."
  - stage: "Claim"
    parts: ["n8n", "Signed token"]
    does: "The workflow claims one attempt once. A repeated webhook finds nothing to claim."
  - stage: "Check"
    parts: ["PDF text", "Amount checks", "AI fallback"]
    does: "Net plus tax must equal the total to the cent, and repeated invoice numbers are flagged."
  - stage: "Approve"
    parts: ["Reviewer", "Status rules"]
    does: "The reviewer sees the PDF beside the values, corrects them and approves the export."
architecture:
  - decision: "Read labelled fields directly, use AI as the fallback"
    rationale: "A clear layout is read by rules. The model is called only for layouts the rules cannot read, and its values pass the same checks."
    cost: "A new layout can cost one model call."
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
  tests: 4
  detail: "4 API and database tests passed in a local run, covering amount checks, duplicate invoices, approval and export safety."
limits:
  - "Scanned images without text go to manual review."
  - "The demo uses made-up records."
technologies: ["n8n","Groq","Node.js","PostgreSQL","Vercel"]
capabilities: ["PDF preview and invoice validation","Human approval and CSV export"]
screenshot: "../../assets/automation/invoice-review.jpg"
screenshotAlt: "The fictional Cedar Studio PDF beside a review flag for a total that does not match net plus tax."
automationEvidence: {"screenshot":"../../assets/automation/invoice-review-n8n.jpg","executionId":"73","executionUrl":"https://dendev08.app.n8n.cloud/workflow/xkljjnWsGx29aoys/executions/73","outcome":"n8n read invoice CS-2204 directly, found that the amounts did not add up, and routed it for review."}
liveUrl: "https://denforge-invoice-review.vercel.app/workspace"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "product"
order: 18
lastVerified: 2026-12-26
published: "2026-12-07"
---

Reviewers can correct extracted values before approving. The register and CSV use the approved values. Image-only scans go to manual review.
