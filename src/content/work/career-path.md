---
caseNumber: "006"
title: "Career Path Recommender: Explainable Decision Tree"
shortTitle: "Career Path"
summary: "Student assessment platform that recommends a senior high school strand and shows the exact path that led there. The C4.5 decision tree is written from scratch in TypeScript, so every recommendation can be traced step by step."
metaDescription: "Explainable machine learning case study: a C4.5 decision tree written from scratch, traced recommendations and role-based school dashboards."
category: "AI Systems"
sector: "Education"
role: "Full-stack developer, model through dashboards"
businessProblem: "Career guidance in schools does not scale cleanly. One counsellor may cover hundreds of students, paper assessments move slowly, and results can arrive after the decision they were meant to inform."
solution: "Students answer a timed aptitude assessment across six areas. A decision tree classifies the scores into one of four strands and returns the questions it asked along the way. Students see one result they can challenge, while administrators see the whole cohort."
ownership:
  - "C4.5 decision tree with gain ratio splits, written without a machine learning library"
  - "Traced predictions that list each rule a student's scores passed through"
  - "Assessment flow scored on the server, with a PDF report"
  - "Administrator dashboards, tracks, announcements and student queries"
  - "Email verification, password reset, role checks and rate limits"
  - "Express and MongoDB API, with tests and a CI pipeline"
architecture:
  - decision: "A decision tree instead of a language model"
    rationale: "A recommendation about a student's future has to explain itself. A tree gives the same answer every time and can show each rule it used."
    cost: "It only knows the patterns in its training data."
  - decision: "The algorithm is written in the project"
    rationale: "Splitting, stopping and tracing are plain code that a teacher or panel can read. The tree is rebuilt the same way at every start."
    cost: "It carries maintenance that a library would have covered."
  - decision: "Answers are scored on the server"
    rationale: "Questions arrive without their answers, and a signed token ties each attempt to the questions it was given."
  - decision: "A document database for responses"
    rationale: "Assessments change between school years. New shapes fit without a migration each time."
checks:
  date: 2026-12-26
  tests: 68
  detail: "19 server tests and 49 interface tests covering the assessment, security and access rules passed in a local run."
limits:
  - "The 320 training profiles are synthetic. The 92.2 percent holdout score shows the algorithm works, not that it predicts real students."
  - "The site is for students and staff with accounts. Visitors see the public pages only."
  - "Lists are capped instead of paged, which suits one school."
technologies:
  - "React"
  - "TypeScript"
  - "Node.js"
  - "Express"
  - "MongoDB"
  - "Vite"
capabilities:
  - "Explainable machine learning"
  - "Server-side assessment scoring"
  - "Administrator dashboards"
  - "Role-based access"
screenshot: "../../assets/projects/Carpath.png"
screenshotAlt: "Career Path Recommender interface showing an assessment result with its supporting reasoning."
liveUrl: "https://career-path-ecru.vercel.app/"
repositoryUrl: "https://github.com/TsuTsu03/career-path"
repositoryVisibility: "public"
status: "Deployed"
tier: "product"
order: 10
lastVerified: 2026-12-26
---

Career guidance gets hard when one counsellor is responsible for hundreds of students.
The platform handles the assessment so the conversation can start with something to
discuss.

### The answer comes with its path

A result lists each question the tree asked, such as whether a score was above or below
a threshold, and which way the student went. A counsellor can point at the step they
disagree with.

### Real records would change the model

The code trains on whatever labelled records it is given. Replacing the synthetic set with
real enrolment data is the step that would make the accuracy figure mean something.
