---
caseNumber: "014"
title: "Ani: Crop Health Helper for Filipino Farmers"
shortTitle: "Ani"
summary: "Expo app that lets a farmer photograph one sick leaf and get a possible diagnosis, a plain confidence level and next steps quoted from license-checked crop guides, with a farm technician reviewing every unsure case. The live link is a demo with mock data."
metaDescription: "AI mobile case study: an Expo crop health app with a Bedrock diagnosis pipeline, cited advice, Guardrails, technician review and an offline photo queue."
category: "Mobile"
sector: "Agriculture"
role: "Mobile and AI engineer, diagnosis pipeline through field screens"
businessProblem: "A farmer with a sick crop needs an answer in the field, often with weak signal. An AI that names a disease with false confidence, or suggests a pesticide dose, can cost a harvest or harm someone. Advice has to be honest about doubt and traceable to a real source."
solution: "The farmer photographs one leaf. Ani checks the photo, asks a Bedrock vision model what problem it might show, and writes next steps that quote licensed crop guides from a knowledge base. Guardrails screen the advice, and when Ani is unsure a technician reviews the case before the farmer sees anything. Photos queue on the phone until signal returns."
ownership:
  - "Expo app for farmers and technicians with capture, results, history and a review queue"
  - "Offline photo queue on SQLite that sends when signal returns"
  - "Diagnosis pipeline on Step Functions: photo check, Bedrock vision, grounding and finalize"
  - "Bedrock Knowledge Base on S3 Vectors with license checks on every source"
  - "Bedrock Guardrails and a rule that blocks pesticide doses and mixing ratios"
  - "Technician review flow, push notifications and a diagnosis evaluation suite"
architecture:
  - decision: "Every advice step must cite a source"
    rationale: "A step with no source is not shown. A farmer can trace each recommendation to a licensed crop guide."
  - decision: "Doubt is shown in words"
    rationale: "Results say possible and give confidence as high, medium or low. An unclear photo gets retake tips instead of a guess."
  - decision: "A technician reviews unsure cases first"
    rationale: "A low-confidence diagnosis waits for a person before the farmer sees an answer, so the model never has the last word on a doubtful call."
  - decision: "No doses, ever"
    rationale: "Ani tells farmers to follow the product label and ask the municipal agriculturist instead of giving pesticide amounts."
  - decision: "Location is kept coarse"
    rationale: "Only the province and municipality are stored, never coordinates. The original photo is deleted once checked."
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
  - "AI safety guardrails"
  - "Offline-first capture"
  - "Infrastructure as code"
screenshot: "../../assets/projects/ani.png"
screenshotAlt: "Three Ani phone screens: the farmer home with a weather tip, a tomato result reading possible early blight with high confidence, and the technician review queue."
liveUrl: "https://ani-crop-demo.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
featured: false
order: 2
lastVerified: 2026-11-23
---

A farmer takes a photo of one sick leaf. Ani says what the problem possibly is, how
sure it is in plain words and what to do next. When it is not sure, a farm technician
looks first.

### An answer that admits doubt

Every result says "posibleng" and carries a confidence level in words. A blurry or dark
photo gets retake tips rather than a guess.

### Advice with a source

Next steps are grounded in license-checked crop guides through a Bedrock Knowledge Base.
A step without a citation is dropped, and Guardrails screen the rest. Ani never gives a
pesticide dose.

### A person in the loop

Unsure cases go to a technician queue. The farmer is told the case is being checked and
gets a push notification when the reviewed answer is ready.

### Evidence in the build

The live link runs the app in a browser with made-up results, so it does not diagnose the
photo it is given. It is not connected to AWS. The backend is defined in Terraform and was
deployed separately to an AWS development account in the Singapore region. The crop guide
knowledge base has not been synced yet, so live advice is not claimed here. The app is not
published to an app store.
