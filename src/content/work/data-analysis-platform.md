---
caseNumber: "005"
title: "Data Analysis Platform: Every Figure Shows Its Query"
shortTitle: "Data Analysis Platform"
productName: "Evidence Workbench"
summary: "Browser tool that opens a CSV of up to a million rows, finds what is wrong or unusual in it, and links every number it reports to the exact query behind it. A checker reruns them all and flags any figure that does not match. The file never leaves the visitor's device."
metaDescription: "Data engineering case study: a browser CSV analysis tool with a streaming parser, columnar queries and findings that carry their own proof."
category: "SaaS"
sector: "Business intelligence"
role: "Full-stack developer, parsing engine through interface"
businessProblem: "Small teams hold useful data in spreadsheets without an analyst to read it. A generic chat gives confident prose about a file, and nobody can tell a real figure from an invented one. Uploading customer records to a stranger's server is a problem of its own."
solution: "The tool reads the file inside the browser, checks its quality and looks for unusual rises, drops and lasting changes. Each finding is written in plain English, and every number in it opens the query that produced it. Anyone can change the query, rerun it and export the result."
ownership:
  - "Streaming CSV parser that handles quoted text, line breaks inside fields and three separators"
  - "Column storage and a query engine for filters, groups, medians and date periods"
  - "Quality checks for missing values, repeats, mixed types and outliers"
  - "Findings written by rules, with a checker that recomputes every figure"
  - "Background processing with progress and cancel"
  - "Query builder, charts, shared links and safe CSV export"
system:
  - stage: "Read"
    parts: ["Web Worker", "Streaming parser"]
    does: "The file arrives in pieces. A record cut in half between two pieces still comes out whole."
  - stage: "Store"
    parts: ["Typed arrays", "Value dictionary"]
    does: "Each distinct value is kept once, so filters and groups work on small numbers."
  - stage: "Find"
    parts: ["Quality rules", "Change detection"]
    does: "Outliers are measured from the median, so one huge value cannot hide the rest."
  - stage: "Prove"
    parts: ["Query per figure", "Checker"]
    does: "Every reported number is recomputed from its own query before it is trusted."
architecture:
  - decision: "No figure without its query"
    rationale: "Each number in a finding carries the query behind it. A visitor can change one on purpose and watch the checker catch it."
    cost: "Findings are limited to what the query engine can express, so there are no joins yet."
  - decision: "Rules write the findings, not a language model"
    rationale: "The same file always gives the same findings, and nothing is invented. It also costs nothing to run."
    cost: "It only notices the patterns someone wrote a rule for."
  - decision: "The file stays on the device"
    rationale: "The page's security policy blocks every outgoing connection, so the promise does not depend on good behaviour."
    cost: "Nothing is saved between visits, and a large file is limited by the visitor's own machine."
  - decision: "Each file gets its own worker"
    rationale: "Reading a million rows does not freeze the page. Cancel stops the work at once and the last file stays open."
checks:
  date: 2026-12-26
  tests: 197
  detail: "197 engine tests passed, including a small file cut at every possible pair of positions and 300 random queries compared with a plain row-by-row count."
incidents:
  - broke: "The first version depended on a hosted database that was later removed, so the live page showed only an error."
    fix: "The new version has no server to lose. It opens with a sample file and works offline once loaded in the tab."
limits:
  - "One file at a time, up to 100 MB and 1,000,000 rows."
  - "One group at a time, and no joins between files."
  - "The engine is tested automatically. The screens were checked by hand in Chrome only."
technologies:
  - "React"
  - "TypeScript"
  - "Web Workers"
  - "Vite"
  - "Tailwind CSS"
  - "Vitest"
capabilities:
  - "Streaming file parsing"
  - "Columnar query engine"
  - "Anomaly detection"
  - "Verifiable reporting"
  - "Privacy by design"
screenshot: "../../assets/projects/saas.png"
screenshotAlt: "Evidence Workbench showing findings for a sample shop beside a query, a chart of orders per day with two marked days, and a result table."
liveUrl: "https://data-analysis-nine.vercel.app/"
repositoryUrl: "https://github.com/TsuTsu03/saas-data-analysis-platform"
repositoryVisibility: "public"
status: "Deployed"
tier: "product"
order: 9
lastVerified: 2026-12-26
---

A report earns trust when the reader can check it. This tool was rebuilt around that one
idea: a number that cannot show where it came from does not appear.

### A sample with planted problems

The demo opens with about 50,000 made-up orders. Missing values, repeated rows, a demand
spike and a mistyped amount are hidden inside, so a visitor can see what the checks find
before opening a file of their own.

### Real files are messy

Semicolons, decimal commas, day-first dates, short rows and text from a spreadsheet that
looks like a formula are all handled or reported. Rows are never dropped in silence.

### Measured on the visitor's machine

The page shows how long the file took to read and how many rows a second that was. It
does not quote a speed from someone else's computer.
