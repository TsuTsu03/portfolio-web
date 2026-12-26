---
caseNumber: "011"
title: "Stay Booking Platform: Race-Safe Reservations on AWS"
shortTitle: "Stay Booking Platform"
productName: "Tuloy"
summary: "Short-stay booking platform where two guests can never buy the same night. One database transaction claims a whole stay, and a payment workflow undoes its own steps when money arrives late, twice or never. The live link is a demo with mock data."
metaDescription: "AWS case study: a booking platform with race-safe reservations, a Step Functions payment saga, signed webhooks and near-zero idle cost."
category: "Commerce"
sector: "Travel and hospitality"
role: "Full-stack and cloud engineer, Terraform through interface"
businessProblem: "A booking site earns trust or loses it on one failure: two guests holding the same night. Payments make it harder, because a payment notice can arrive early, late, twice or forged. A small host also does not want a home address on a public page before anyone has paid."
solution: "Every night of every listing is its own database row, and a stay claims all of its nights in one transaction or none of them. A workflow holds the nights for 10 minutes, waits for a signed payment notice and releases them when payment fails. Public pages show a shifted map pin. The exact address appears only on a confirmed trip."
ownership:
  - "Next.js website for guests and hosts, with priced nights and a visible hold countdown"
  - "Serverless backend on Lambda, DynamoDB, HTTP API and Step Functions"
  - "Reservation rules that claim a full stay in one DynamoDB transaction"
  - "Payment workflow that handles early, late, forged and repeated notices with mock payments"
  - "One OpenAPI contract that builds the routes, checks requests and generates the site's types"
  - "Photo pipeline that rejects disguised files and strips location data"
  - "Terraform for both stacks, CloudFront delivery and GitHub Actions deploys"
system:
  - stage: "Request"
    parts: ["Next.js site", "CloudFront", "HTTP API"]
    does: "The API is built from the OpenAPI file, so a route exists only when the contract says so."
  - stage: "Claim"
    parts: ["Lambda", "DynamoDB transaction"]
    does: "The booking and all of its nights are written together, each on the condition that the night is free."
  - stage: "Wait"
    parts: ["DynamoDB stream", "EventBridge Pipe", "Step Functions"]
    does: "The new booking row starts the workflow, which pauses for up to 10 minutes at no cost."
  - stage: "Decide"
    parts: ["Signed webhook", "Task token"]
    does: "A verified payment confirms the stay. A failure or a timeout frees the nights."
architecture:
  - decision: "Every night is its own row"
    rationale: "A date range cannot be locked in DynamoDB, but a set of rows can. In the test, 20 guests ask for overlapping dates at the same moment. One wins, and the other 19 are told which dates clashed."
    cost: "A transaction holds 100 items, so stays are capped at 30 nights."
  - decision: "Payment runs as a saga that can undo itself"
    rationale: "A payment provider answers on its own schedule. Four timing cases have their own tests, including a notice that arrives before the workflow starts waiting and one that arrives after the hold ended."
    cost: "More moving parts than one request, so failed records go to a queue that raises an alarm."
  - decision: "One contract for the API and the site"
    rationale: "The OpenAPI file builds the routes, checks every request and generates the site's types. A client cannot send its own price or status, because unknown fields are refused."
    cost: "Every function carries the whole contract, about 30 KB."
  - decision: "No search engine"
    rationale: "Guests choose from 17 areas, so database indexes cover search. A managed search service would cost USD 25 or more a month while idle."
    cost: "There is no free-text search. That is the first decision to revisit if demand appears."
  - decision: "Location privacy by default"
    rationale: "Public pages get a random pin 150 to 400 metres from the real place. It is stored once, so reading it many times gives an attacker nothing to average."
    cost: "Search by distance is measured from the shifted pin."
checks:
  date: 2026-11-11
  tests: 621
  detail: "420 backend tests, 180 website tests and 21 browser tests passed in GitHub Actions."
incidents:
  - broke: "Page changes redirected in a loop on CloudFront."
    fix: "The CDN was not forwarding a header that Next.js uses in its addresses. It is forwarded now."
  - broke: "The site build was refused because a new AWS account runs only 10 functions at once."
    fix: "Server reads now retry a throttled answer after a short wait."
  - broke: "The first Terraform plan failed on alarm names that did not exist yet."
    fix: "Alarms use fixed names, and a Terraform test now covers a first deploy."
limits:
  - "Payments are mocks. No real money moves."
  - "One account can still hold many listings at once. A cap per account is the next step."
  - "The load test scripts are written, but no results from AWS are published."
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
  - "OpenAPI"
  - "MapLibre"
capabilities:
  - "Double-booking prevention"
  - "Payment saga with webhook verification"
  - "Contract-first API"
  - "Threat modelling"
  - "Infrastructure as code"
screenshot: "../../assets/projects/tuloy.png"
screenshotAlt: "Tuloy home page in dark mode: the greeting Tuloy po kayo, a sentence-style search and listing cards for Baguio."
liveUrl: "https://tuloy-stays-demo.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "flagship"
order: 1
lastVerified: 2026-12-26
---

The app is called Tuloy, from "tuloy po kayo", the welcome at the door of a Filipino
home. The welcome is easy. Making sure two guests never get the same night is the work.

### Payments that arrive at the wrong time

The payment notice carries a signature. A forged one is refused, a repeated one changes
nothing, and one older than five minutes fails. If a guest pays after the hold ended, the
booking stays expired and the payment is refunded once, whichever part of the system
notices first.

### The host's address stays private

Search and listing pages show the shifted pin. Uploaded photos are rebuilt without their
location data, and the original is deleted right after. A stranger who guesses a booking
address gets the same "not found" as a booking that never existed.

### What the live link shows

The demo keeps mock listings and mock payments in the browser tab and is not connected to
AWS. The full stack is defined in Terraform and was deployed separately to an AWS
development account in the Singapore region.
