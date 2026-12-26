---
caseNumber: "018"
title: "Prior Authorization AI: Evidence Checks Against a Medicare Policy"
shortTitle: "Prior Authorization AI"
summary: "Reads a patient chart, checks it against Medicare's CPAP policy and shows the exact words behind each answer. The model only finds facts. Code decides, and doubt goes to a person. The live link uses made-up patients and saved sample answers."
metaDescription: "Applied AI case study in Python: chart evidence checked against a Medicare policy, verified quotes, policy rules in code and an evaluation suite."
category: "AI Systems"
sector: "Healthcare operations"
role: "AI engineer, policy rules through evaluation"
businessProblem: "Before some treatments, a US clinic must get the insurer's approval. Staff read a long chart and compare it with a written policy by hand. A model can read faster, but a confident wrong yes sends a weak request and delays care."
solution: "A language model lists facts and copies the words that prove them. Python drops any fact whose quote is missing, cut short or about something else. Then code applies seven policy requirements and marks each one met, not met, missing or needs a person."
ownership:
  - "Policy file with seven requirements, each tied to a quote from the published Medicare text"
  - "Policy rules for short recordings, conflicting records and gaps in the policy"
  - "Checks that tie every fact to an exact quote, label, unit and patient"
  - "Combined word and meaning search on PostgreSQL with pgvector"
  - "85 synthetic charts of 17 types, with answers written by hand"
  - "Scoring, a release gate, a command line tool and a FastAPI service"
system:
  - stage: "Read"
    parts: ["Chart passages", "GPT-OSS 120B on Groq", "Fixed schema"]
    does: "The model fills a list of facts, each with a quote. It is never asked whether the patient qualifies."
  - stage: "Verify"
    parts: ["Quote check", "Label and unit check"]
    does: "Time in bed cannot prove sleep time, and a mother's stroke cannot count as the patient's."
  - stage: "Decide"
    parts: ["NCD 240.4 rules", "Conflict check"]
    does: "Code applies the policy. Two records that disagree, or a rejected fact, can never end as met."
  - stage: "Score"
    parts: ["Synthetic charts", "Saved replies", "Release gate"]
    does: "Any requirement wrongly marked as met is built to block a release."
architecture:
  - decision: "The model reads, code decides"
    rationale: "Rules in code give the same answer every time, can be tested, and can be shown to an auditor."
    cost: "Each new policy has to be written and checked by a person."
  - decision: "The whole chart is read by default"
    rationale: "A top-five search can hide the one note that disagrees with the others, which turns a conflict into a wrong yes."
    cost: "Each request uses more tokens. Search was built and measured, and stays available as an option."
  - decision: "Doubt never becomes a yes"
    rationale: "The policy covers a score of 5 to 14, and 15 or more. It has no rule for 14.5, so the system does not round."
    cost: "Unusual but correct wording also goes to a person."
  - decision: "Model replies are saved and replayed"
    rationale: "Checks are free and repeatable. A changed prompt has no saved reply, so it needs a new scored run."
checks:
  date: 2026-12-26
  tests: 291
  detail: "All passed in a local run. A stand-in reader that is always right got all 595 requirements correct on 85 charts, and seven kinds of deliberate reading mistake never produced a wrong yes."
incidents:
  - broke: "Search returned the top five passages, so a record that disagreed could stay hidden and a conflict was marked as met."
    fix: "The whole chart became the default, and a chart type with copied notes now tests for it."
  - broke: "A real quote could prove the wrong thing. Time in bed passed as sleep time."
    fix: "Each fact now needs the right label, unit and person in its quote. Every reported case became a failing test first."
  - broke: "A run that failed the quality gate could still replace the saved baseline."
    fix: "A blocked run no longer saves anything."
limits:
  - "Scoring with a real language model has started and is not finished, so no accuracy figure is claimed."
  - "All patients are synthetic. Results on real charts have not been measured and would likely be lower."
  - "It covers one policy, and only the first 12-week CPAP period."
  - "There is no login, approval workflow or audit log yet. It is not medical software."
technologies:
  - "Python"
  - "FastAPI"
  - "PostgreSQL"
  - "pgvector"
  - "Pydantic"
  - "Groq"
  - "pytest"
capabilities:
  - "Verified evidence for AI output"
  - "AI evaluation and release gates"
  - "Policy rules in code"
  - "Hybrid search"
  - "Structured model output"
screenshot: "../../assets/projects/prior-auth.png"
screenshotAlt: "Prior authorization checker with a severity requirement marked Needs a person, two conflicting sleep scores quoted beside it, and the matching note highlighted in the patient chart."
liveUrl: "https://prior-auth-evidence.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "flagship"
order: 1
lastVerified: 2026-12-26
published: 2026-12-26
---

Prior authorization is the approval an insurer gives before a treatment. Affected US
insurers must answer urgent requests within 72 hours and explain each denial. They generally need
an electronic interface for these requests from January 1, 2027.

### Search was measured, then switched off

On development charts, the top five results held every passage a requirement needed. On
held-out charts with different wording, that fell to 89.2 percent. Reranking was about 70
times slower and found slightly less. Reading the whole chart was the safer default.

### The tests try to fool it

A test set that only checks correct reading would miss a broken safety check. Seven
stand-in readers make plausible mistakes on purpose, such as inventing a quote or rounding
a score up. Turning off the quote, number, choice or rejection check makes those tests fail.

### What the live link shows

The page holds one made-up patient for each of the 17 chart types. Its answers come from
the stand-in reader and are saved, so the page calls no model and stores nothing. Select a
quote to see where it sits in the chart.
