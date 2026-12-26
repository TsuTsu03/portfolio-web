---
caseNumber: "012"
title: "Flood Monitoring Platform: IoT Alerts That Stay Credible"
shortTitle: "Flood Monitoring Platform"
productName: "Bantay Baha"
summary: "River monitoring platform that turns sensor readings into one plain answer for residents. Each sensor proves its identity, alerts do not flap when water sits on a line, and pages are cached for the night everyone visits. Every reading is simulated."
metaDescription: "AWS IoT case study: a flood monitoring platform with per-device certificates, stable alert rules, live MQTT gauges and low-cost history."
category: "Operations"
sector: "Public safety and local government"
role: "Full-stack and cloud engineer, device security through interface"
businessProblem: "During a typhoon, residents need one plain answer about the river near them, and local officials need to set alert lines and send announcements. Alerts that fire every few minutes train people to ignore them, and a storm sends a surge of visitors exactly when the site matters most."
solution: "Simulated river stations publish readings to AWS IoT Core, each with its own certificate. Shared rules decide each area's alert level and hold it steady when water sits on a line. Residents see live gauges, officers set the alert lines for their own area, and followers get a notice when a river crosses one."
ownership:
  - "Next.js website for residents and an officer area limited to each local government"
  - "AWS IoT Core setup with a certificate and a topic policy per sensor"
  - "Alert rules shared by the backend, the simulator and the site"
  - "Live browser gauges over MQTT with short-lived guest access that can only listen"
  - "Reading history in Parquet files on S3, queried by Athena with a 100 MB limit"
  - "Simulator with twelve stations and three weather scenarios, plus a storm load test"
system:
  - stage: "Sense"
    parts: ["River sensor", "Own certificate", "IoT Core"]
    does: "A sensor can publish to its own topic and nothing else."
  - stage: "Judge"
    parts: ["Ingest Lambda", "Alert rules"]
    does: "Impossible, stale and spiking readings are rejected before the rules run."
  - stage: "Tell"
    parts: ["EventBridge", "Web Push", "MQTT gauges"]
    does: "A changed level notifies the people who follow that area and updates every open page."
  - stage: "Remember"
    parts: ["Firehose", "Parquet on S3", "Athena"]
    does: "Long-term history sits in cheap files. Pages never wait for it."
architecture:
  - decision: "Each sensor speaks only for itself"
    rationale: "A stolen certificate can forge readings for one station and nothing more. A test reads the device policy to prove it."
    cost: "A slow, believable lie from a real sensor would still pass. Comparing nearby stations is not built."
  - decision: "Alert levels use hysteresis"
    rationale: "A level needs a second reading to rise and ten minutes clearly below the line to fall. Readings of 450, 449, 451 and 449 around a 450 line give one change of level."
    cost: "A normal rise is announced one reading late. A separate rule skips the wait when water rises fast."
  - decision: "Public pages are cached for 30 seconds"
    rationale: "On a storm night most visitors are served by the CDN and never reach the server."
    cost: "A page can be half a minute old. Live gauges fill that gap."
  - decision: "History in files instead of a time-series database"
    rationale: "A managed time-series service would cost USD 25 or more a month while idle. Files cost pennies to keep."
    cost: "New questions about history are slow to answer, which is fine for yearly reports."
  - decision: "Levels never rely on color alone"
    rationale: "Every level has a word, a color and a pattern. The evacuation level carries diagonal hatching."
checks:
  date: 2026-11-12
  tests: 215
  detail: "199 tests across the rules, simulator, backend and site, plus 16 browser tests, passed in GitHub Actions."
incidents:
  - broke: "The live gauges never connected."
    fix: "IoT Core wants the session token added after the address is signed. The order is corrected."
  - broke: "The site build failed on an empty backend, because no local government existed yet."
    fix: "The home page skips that request until one is registered."
  - broke: "The API template added the same prefix twice, so the first plan failed."
    fix: "A Terraform test now renders the template on every change."
limits:
  - "No real sensor is connected. Nothing here is an official PAGASA, NDRRMC or local government warning."
  - "Text message alerts are not built. The estimate is USD 300 to 750 for one storm with 5,000 subscribers."
  - "One stolen officer account could post a false notice. Real use should need two officers for an evacuation."
technologies:
  - "Next.js"
  - "TypeScript"
  - "AWS IoT Core"
  - "MQTT"
  - "AWS Lambda"
  - "EventBridge"
  - "DynamoDB"
  - "S3 and Athena"
  - "Cognito"
  - "CloudFront"
  - "Terraform"
capabilities:
  - "IoT device security"
  - "Real-time updates over MQTT"
  - "Alert hysteresis"
  - "Threat modelling"
  - "Infrastructure as code"
  - "Accessible status levels"
screenshot: "../../assets/projects/bantay-baha.png"
screenshotAlt: "Bantay Baha Marikina page during the storm demo: station cards with flood levels beside a map of the river stations."
liveUrl: "https://bantay-baha-demo.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
tier: "flagship"
order: 3
lastVerified: 2026-12-26
---

The site is called Bantay Baha, Filipino for flood watch. A resident picks an area and
gets one answer in plain words. An officer sets the alert lines and sends announcements.

### The same rules everywhere

The backend, the simulator and the browser demo run the same alert code. The demo cannot
drift from the rules a real sensor would meet.

### Trust is the thing to protect

The threat model starts from false calm and false alarm rather than stolen data. Every
page says the readings are simulated, stations are marked as approximate, and nothing
borrows a government name or seal.

### What the live link shows

The demo runs a simulator in the browser. Its storm button plays a four-hour typhoon in
about a minute. It is not connected to AWS. The backend was deployed separately to an AWS
development account in the Singapore region.
