---
caseNumber: "013"
title: "Hatid: Motorcycle Ride-Hailing App and AWS Backend"
shortTitle: "Hatid"
summary: "Expo ride-hailing app for Philippine cities with a serverless AWS backend: the nearest free rider gets 15 seconds to take a trip, then both phones follow it live until drop-off. The live link is a demo with mock data."
metaDescription: "React Native case study: a ride-hailing app with geohash rider matching on Step Functions, live WebSocket trips and a backend that idles at zero cost."
category: "Mobile"
sector: "Transport"
role: "Mobile and cloud engineer, matching workflow through app screens"
businessProblem: "Ride-hailing breaks in the moments between taps. Two riders accept one trip, a passenger double-taps Book, an offer goes to a phone that is switched off, or the server saves a trip and crashes before anyone is told. Each failure strands a passenger at the curb."
solution: "A passenger books from the app. A Step Functions workflow finds the nearest free rider by geohash cell and offers the trip for 15 seconds, moving to the next rider for up to five. One conditional DynamoDB transaction decides every accept-or-cancel race. Once a rider accepts, both phones follow the trip over WebSocket until drop-off."
ownership:
  - "Expo app for passengers and riders with booking, matching, live trip and rider offer screens"
  - "HTTP and WebSocket APIs on API Gateway with Lambda handlers"
  - "Rider matching workflow on Step Functions with 15-second task-token offers"
  - "Single-table DynamoDB design with a stream that starts matching and pushes updates"
  - "Idempotent booking, so a double tap never creates two trips"
  - "Terraform stack, budget alerts and a demo mode that needs no backend"
architecture:
  - decision: "Riders are filed by geohash cell"
    rationale: "A geo database bills every hour, even when idle. A search reads the pickup cell and its neighbours, then widens once."
  - decision: "Offers wait on a Step Functions task token"
    rationale: "The workflow pauses for exactly 15 seconds without polling, and a rider cannot answer an offer that has already moved on."
  - decision: "Handlers only write to the table"
    rationale: "The table's stream starts matching and sends updates, so a crash between saving and notifying cannot leave a trip unmatched."
  - decision: "One transaction decides every race"
    rationale: "An accept and a cancel at the same moment resolve in one conditional write, and the loser is released."
  - decision: "The app reads the contract from the backend"
    rationale: "The app imports the API contract and WebSocket protocol straight from the backend folder, so the two cannot drift apart."
technologies:
  - "React Native"
  - "Expo"
  - "TypeScript"
  - "MapLibre"
  - "AWS Lambda"
  - "API Gateway WebSocket"
  - "Step Functions"
  - "DynamoDB"
  - "Cognito"
  - "Terraform"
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
featured: false
order: 1
lastVerified: 2026-11-23
---

A passenger books a motorcycle ride. The nearest free rider gets 15 seconds to take it.
After that, both phones follow the same trip until drop-off. The work is in everything
that can go wrong in between.

### Matching without a geo database

Riders are filed by geohash cell, about five kilometres across. A search reads the
pickup cell and its neighbours and widens once. Location rows expire after two minutes,
so a phone that went quiet is never offered a trip.

### An offer that really expires

The matching workflow pauses on a Step Functions task token for 15 seconds. If the rider
declines or does not answer, the offer moves to the next rider, up to five.

### Races decided in one place

Accept versus cancel, two riders on one trip, a double-tapped Book button: each is
settled by a single conditional DynamoDB write or an idempotency key.

### Evidence in the build

The live link runs the app in a browser with mock riders, a mock location and simulated
trips, for both the passenger and the rider. It is not connected to AWS, and SOS never
dials. The backend is defined in Terraform and was deployed separately to an AWS
development account in the Singapore region. The app is not published to an app store.
