---
caseNumber: "013"
title: "Ride Dispatch Platform: Real-Time Matching on AWS"
shortTitle: "Ride Dispatch Platform"
productName: "Hatid"
summary: "Motorcycle ride-hailing app and dispatch backend. The nearest free rider gets 15 seconds to accept, the offer moves on by itself, and both phones follow the trip live until drop-off. The live link is a demo with mock data."
metaDescription: "Mobile and AWS case study: a ride dispatch platform with geohash matching, 15-second offers on Step Functions and live WebSocket trips."
category: "Mobile"
sector: "Transport"
role: "Mobile and cloud engineer, matching workflow through app screens"
businessProblem: "Ride-hailing breaks in the moments between taps. Two riders accept one trip, a passenger double-taps Book, an offer goes to a phone that is switched off, or the server saves a trip and crashes before anyone is told. Each failure strands a passenger at the curb."
solution: "A passenger books from the app. A workflow finds the nearest free rider and offers the trip for 15 seconds, then moves to the next rider, for up to five. One conditional database transaction decides every race between accept and cancel. Once a rider accepts, both phones follow the trip over a live connection until drop-off."
ownership:
  - "Expo app for passengers and riders with booking, matching, live trip and offer screens"
  - "HTTP and WebSocket APIs on API Gateway with Lambda handlers"
  - "Matching workflow on Step Functions with 15-second offers"
  - "Single-table DynamoDB design whose change stream starts matching and pushes updates"
  - "Booking that survives a double tap or a retry without creating a second trip"
  - "Preferred rider rule and a change note for cash passengers"
  - "Terraform stack, budget alerts and a demo mode that needs no backend"
system:
  - stage: "Book"
    parts: ["Expo app", "HTTP API", "Idempotency key"]
    does: "A retry with the same key returns the same trip. Each passenger can have one unfinished trip."
  - stage: "Match"
    parts: ["DynamoDB stream", "EventBridge Pipe", "Geohash cells"]
    does: "The saved trip starts the search. It reads the pickup cell and its neighbours, then widens once."
  - stage: "Offer"
    parts: ["Step Functions", "Task token", "WebSocket API"]
    does: "The workflow sleeps for up to 15 seconds and moves on when the rider declines or stays silent."
  - stage: "Follow"
    parts: ["Conditional write", "notify Lambda", "Both phones"]
    does: "One write assigns the rider. Every later status change reaches both phones."
architecture:
  - decision: "Riders are filed by map cell"
    rationale: "A geographic database bills every hour, even when nobody rides. Here each rider sits in a geohash cell of about 5 by 5 km, and a location expires after two minutes."
    cost: "A search can take up to 25 small reads, and the cell size suits a city rather than a province."
  - decision: "Offers wait on a task token"
    rationale: "The workflow pauses without polling. A rider cannot answer an offer that has already moved on, because the token is no longer valid."
    cost: "A trip with five offers uses about 40 workflow steps, which becomes the largest cost at scale."
  - decision: "Handlers only write to the table"
    rationale: "The table's change stream starts matching and sends updates. A crash between saving and notifying cannot leave a trip unmatched."
    cost: "The same update can arrive twice, so the app replaces the trip it shows instead of adding to it."
  - decision: "One transaction decides every race"
    rationale: "An accept and a cancel at the same moment resolve in one conditional write, and the losing side is released."
    cost: "Queries are fixed up front. A new kind of question needs a new index."
  - decision: "The app reads the contract from the backend"
    rationale: "The API contract and the live message format are imported from the backend folder, so the two cannot drift apart."
checks:
  date: 2026-11-12
  tests: 401
  detail: "233 backend tests and 168 app tests passed in GitHub Actions."
incidents:
  - broke: "The live connection failed to deploy in a new AWS account."
    fix: "API Gateway needs an account-wide logging role that new accounts lack. The stack creates it now."
  - broke: "The first Terraform plan failed on alarm names that did not exist yet."
    fix: "Alarms use fixed names, and a Terraform test now covers a first deploy."
limits:
  - "The app is not in an app store, and the live demo uses mock riders."
  - "The load test scripts are written, but no results from AWS are published."
  - "Fares use example values, not an official fare table."
technologies:
  - "React Native"
  - "Expo"
  - "TypeScript"
  - "AWS Lambda"
  - "API Gateway WebSocket"
  - "Step Functions"
  - "DynamoDB"
  - "EventBridge Pipes"
  - "Cognito"
  - "Terraform"
  - "MapLibre"
capabilities:
  - "Real-time trip tracking"
  - "Geospatial matching"
  - "Race-safe transactions"
  - "Event-driven architecture"
  - "Infrastructure as code"
screenshot: "../../assets/projects/hatid.png"
screenshotAlt: "Three Hatid phone screens: the passenger asking where to be picked up, a live trip with the rider's plate number and a rider's 145 peso trip offer."
liveUrl: "https://hatid-ride-demo.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "flagship"
order: 3
lastVerified: 2026-12-26
---

The app is called Hatid, Filipino for giving someone a ride. The screens are in Filipino
because its riders and passengers are.

### Every failure has an owner

Declines, timeouts, a cancel that races an accept, late answers and a rider who already
holds another offer each have a test. They run the real matching steps against a local
copy of the database.

### What it would cost to run

The stack costs about nothing while idle. The written estimate is under USD 1 a month for
1,000 trips and about USD 200 for 100,000. At that size, half the bill is the matching
workflow, so that is the first part to change.

### What the live link shows

The demo runs the app in a browser with mock riders, a mock location and simulated trips,
for both the passenger and the rider. It is not connected to AWS, and SOS never dials. The
backend was deployed separately to an AWS development account in the Singapore region.
