---
caseNumber: "014"
title: "Crop Diagnosis AI: Cited Answers with Expert Review"
shortTitle: "Crop Diagnosis AI"
productName: "Ani"
summary: "Mobile app that reads a photo of one sick leaf, names the possible problem and quotes a source for every step. Unsure cases go to a farm technician before the farmer sees an answer. The live link is a demo with mock data."
metaDescription: "Applied AI case study: a crop diagnosis app with a Bedrock vision pipeline, cited advice, safety filters, human review and offline photos."
category: "Mobile"
sector: "Agriculture"
role: "Mobile and AI engineer, diagnosis pipeline through field screens"
businessProblem: "A farmer with a sick crop needs an answer in the field, often with weak signal. An AI that names a disease with false confidence, or suggests a pesticide dose, can cost a harvest or harm someone. Advice has to admit doubt and point to a real source."
solution: "The farmer photographs one leaf. The system checks the photo, asks a vision model what it might show, and writes next steps that must quote a licensed crop guide. Safety filters remove doses. When the result is unsure, a technician reviews the case first. Photos wait on the phone until signal returns."
ownership:
  - "Expo app for farmers and technicians with capture, results, history and a review queue"
  - "Offline photo queue on SQLite that sends when signal returns"
  - "Diagnosis pipeline on Step Functions: photo check, vision model, grounding and routing"
  - "Knowledge base on S3 Vectors with a license check on every source"
  - "Safety rules that block pesticide doses and mixing ratios"
  - "Technician review, push notifications and an evaluation suite that can fail a release"
system:
  - stage: "Capture"
    parts: ["Expo app", "SQLite queue", "S3 upload"]
    does: "The photo waits offline, then uploads with a limit of five cases a day per farmer."
  - stage: "Look"
    parts: ["Photo check", "Bedrock vision model"]
    does: "Blurred and dark photos stop here. The model must fill a fixed form, with one repair attempt."
  - stage: "Ground"
    parts: ["Knowledge base", "Guardrails", "Dose filter"]
    does: "A step without a valid source, or with a dose in it, is dropped."
  - stage: "Route"
    parts: ["Routing rules", "Technician queue", "Push"]
    does: "Clear cases reach the farmer. Doubtful ones wait for a person."
architecture:
  - decision: "A person reviews unsure cases first"
    rationale: "Confidence under 60 percent, a near tie between two different kinds of problem, the wrong crop or missing sources all send the case to a technician."
    cost: "Some farmers wait. The app says so, and the share of reviewed cases is measured."
  - decision: "Every advice step must cite a source"
    rationale: "A step with no source is not shown. The offline evaluation fails the build if one gets through."
    cost: "The sources are openly licensed general guides. Local guides need their reuse terms confirmed first."
  - decision: "No doses, ever"
    rationale: "The app tells farmers to follow the product label and ask the municipal agriculturist instead of giving pesticide amounts."
  - decision: "The model fills a form"
    rationale: "Its answer must match a schema. One repair is allowed, and a second bad answer goes to review. Text written inside a photo cannot change the format."
    cost: "A broken answer costs one extra model call."
  - decision: "Location is kept coarse"
    rationale: "Only the province and municipality are stored, never coordinates. The original photo is deleted once it is checked."
checks:
  date: 2026-12-26
  tests: 234
  detail: "149 backend tests and 85 app tests passed in a local run, along with an offline safety evaluation of 8 synthetic cases: no dose shown, and a source on every step."
incidents:
  - broke: "The chosen text-search model is not offered in the Singapore region."
    fix: "The knowledge base moved to a multilingual model that is offered there and handles Filipino text."
limits:
  - "The knowledge base has not been synced on AWS yet, so live advice is not claimed."
  - "Accuracy on real photos has not been measured. The offline evaluation tests the safety rules, not the model."
  - "An agriculturist has not checked the 31 evaluation photo labels."
technologies:
  - "React Native"
  - "Expo"
  - "TypeScript"
  - "Amazon Bedrock"
  - "Bedrock Knowledge Bases"
  - "Bedrock Guardrails"
  - "Step Functions"
  - "AWS Lambda"
  - "DynamoDB"
  - "Terraform"
capabilities:
  - "Grounded AI with citations"
  - "Human review of AI output"
  - "AI safety evaluation"
  - "Offline-first capture"
  - "Infrastructure as code"
screenshot: "../../assets/projects/ani.png"
screenshotAlt: "Three Ani phone screens: the farmer home with a weather tip, a tomato result reading possible early blight with high confidence, and the technician review queue."
liveUrl: "https://ani-crop-demo.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "flagship"
order: 5
lastVerified: 2026-12-26
---

The app is called Ani, Filipino for harvest. Every result says "posibleng", meaning
possible, and gives its confidence as high, medium or low.

### Cheap enough to offer for free

The written estimate is about a tenth of a US cent per diagnosis, and nothing while idle.
Each farmer gets five diagnoses a day. A failed case gives the slot back.

### The evaluation can stop a release

Recorded cases replay through the real routing and safety rules on every change. One
recording contains a pesticide dose on purpose. The build fails if that dose ever reaches
a farmer.

### What the live link shows

The demo uses made-up results, so it does not diagnose the photo it is given. It is not
connected to AWS. The backend was deployed separately to an AWS development account in the
Singapore region, and the app is not in an app store.
