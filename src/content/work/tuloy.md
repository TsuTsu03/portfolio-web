---
caseNumber: "011"
title: "Tuloy: Short-Stay Booking on Serverless AWS"
shortTitle: "Tuloy"
summary: "Short-stay booking website for the Philippines with a serverless AWS backend that cannot sell the same night twice, a payment saga that survives bad timing, and hosts whose homes stay private. The live link is a demo with mock data."
metaDescription: "AWS case study: a Next.js booking site with per-night DynamoDB rows, a Step Functions payment saga and zero idle cost, with a live mock-data demo."
category: "Commerce"
sector: "Travel and hospitality"
role: "Full-stack and cloud engineer, Terraform through interface"
businessProblem: "A booking site earns trust or loses it on one failure: two guests holding the same night. Payments make it harder, because a webhook can arrive early, late, twice or forged, and a small host does not want their home address on a public page before anyone has paid."
solution: "Tuloy stores every night of every listing as its own database row and claims a whole stay in one transaction, so a booking either gets every night or none. A Step Functions saga holds the nights for 10 minutes, waits for a signed payment webhook and undoes its own steps when payment fails. Public pages show a shifted pin, and the exact address appears only on a confirmed trip."
ownership:
  - "Next.js website with sentence-style search, a strip of priced nights and a visible hold countdown"
  - "Serverless backend on Lambda, DynamoDB on demand, HTTP API and Step Functions"
  - "Per-night booking rows claimed in one DynamoDB transaction"
  - "Payment saga that handles early, late, forged and replayed webhooks with mock payments"
  - "One OpenAPI contract that builds the API routes, validates requests and generates the site's types"
  - "Terraform for both stacks, CloudFront delivery and GitHub Actions deploys"
architecture:
  - decision: "Every night is its own row"
    rationale: "A date range cannot be locked in DynamoDB, but a set of rows can. In a test, 20 guests went for overlapping dates at once and exactly one won."
  - decision: "Payment runs as a saga, not a request"
    rationale: "A payment provider answers on its own schedule. A workflow that can wait and undo its own steps keeps a slow or failed payment from leaving nights stuck on hold."
  - decision: "One contract for the API and the site"
    rationale: "The OpenAPI file builds the routes, checks every request and generates the website's types, so the front end and back end cannot drift apart."
  - decision: "Location privacy by default"
    rationale: "Public pages get a pin 150 to 400 metres from the real place, and uploaded photos lose their location data before anyone can see them."
  - decision: "Only pay-per-use services"
    rationale: "No database server, NAT gateway or load balancer. The stack costs about nothing while idle, with budget alerts at USD 1 and USD 5."
technologies:
  - "Next.js"
  - "TypeScript"
  - "AWS Lambda"
  - "DynamoDB"
  - "Step Functions"
  - "API Gateway"
  - "CloudFront"
  - "Cognito"
  - "Terraform"
  - "MapLibre"
capabilities:
  - "Double-booking prevention"
  - "Payment saga with webhook verification"
  - "Contract-first API"
  - "Infrastructure as code"
  - "Zero idle cost"
screenshot: "../../assets/projects/tuloy.png"
screenshotAlt: "Tuloy home page in dark mode: the greeting Tuloy po kayo, a sentence-style search and listing cards for Baguio."
liveUrl: "https://tuloy-stays-demo.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
featured: true
order: 3
lastVerified: 2026-11-23
---

The name comes from "tuloy po kayo", the welcome at the door of a Filipino home. The
hard part of a booking site is not the welcome. It is making sure two guests never get
the same night.

### A night is a row

Every night of every listing is stored on its own. Booking a stay claims all of its
nights in one transaction, or none of them. A concurrency test sends 20 overlapping
requests at once, and exactly one succeeds.

### Payments that arrive at the wrong time

A Step Functions saga holds the nights for 10 minutes while the guest pays. It verifies
the signed webhook, ignores a replay, rejects a forgery and releases the nights when
payment never comes. Payments are mocks, so no real money moves.

### The host's address stays private

Search and listing pages show a shifted pin inside a 500 metre circle. The exact address
is released only on a confirmed trip, and uploaded photos are stripped of location data.

### Evidence in the build

The live link opens a demo with mock listings and mock payments that keeps its data in
the browser tab. It is not connected to AWS. The full stack is defined in Terraform and
was deployed separately to an AWS development account in the Singapore region.
