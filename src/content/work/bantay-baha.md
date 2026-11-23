---
caseNumber: "012"
title: "Bantay Baha: Flood Watch Site and IoT Backend"
shortTitle: "Bantay Baha"
summary: "Flood watch website that tells residents in plain words whether the river near them is safe, fed by simulated river sensors over AWS IoT Core, with alert rules that do not flap and pages built to survive a storm night. The live link is a demo with mock data."
metaDescription: "AWS IoT case study: a Next.js flood watch site with per-device certificates, hysteresis alerts, live MQTT gauges and Parquet history on S3."
category: "Operations"
sector: "Public safety and local government"
role: "Full-stack and cloud engineer, device security through interface"
businessProblem: "During a typhoon, residents need one plain answer about the river near them, and local officials need to set alert lines and send announcements. Sensor alerts that fire every few minutes train people to ignore them, and a storm night sends a surge of visitors exactly when the site matters most."
solution: "Simulated river stations publish readings to AWS IoT Core, each with its own certificate. Shared alert rules decide each barangay's level with hysteresis, so water sitting on a line does not flap. Residents see live gauges over MQTT, officers set alert lines per station, and followers are notified when a river crosses one. Every reading is simulated and labelled as such."
ownership:
  - "Next.js website for residents and an officer area scoped to each LGU"
  - "AWS IoT Core setup with a certificate and topic policy per sensor"
  - "Shared alert rules used by the backend, the simulator and the site"
  - "Live browser gauges over MQTT with short-lived guest credentials"
  - "Reading history in Parquet on S3, queried by Athena with a 100 MB limit per query"
  - "Simulator with twelve stations and three weather scenarios, plus a storm-night load test"
architecture:
  - decision: "Each sensor publishes only to its own topic"
    rationale: "A stolen device certificate can then speak for one station and nothing else. A test reads the IoT policy to prove it."
  - decision: "Alerts use hysteresis"
    rationale: "A level needs a second reading to rise and a real drop to fall, so water resting on a line does not send an alert every few minutes."
  - decision: "Public pages are cached for 30 seconds at the CDN"
    rationale: "A surge of visitors on a storm night mostly never reaches the server, and the page stays current enough to act on."
  - decision: "History in Parquet on S3 instead of a time-series database"
    rationale: "Five years of readings cost pennies to keep, and Athena reads them only when someone asks."
  - decision: "Levels never rely on color alone"
    rationale: "Every level has a word, a color and a pattern. The evacuation level carries diagonal hatching."
technologies:
  - "Next.js"
  - "TypeScript"
  - "AWS IoT Core"
  - "MQTT"
  - "AWS Lambda"
  - "DynamoDB"
  - "S3 and Athena"
  - "Cognito"
  - "CloudFront"
  - "Terraform"
capabilities:
  - "IoT device security"
  - "Real-time updates over MQTT"
  - "Alert hysteresis"
  - "Infrastructure as code"
  - "Accessible status levels"
screenshot: "../../assets/projects/bantay-baha.png"
screenshotAlt: "Bantay Baha Marikina page during the storm demo: station cards with flood levels beside a map of the river stations."
liveUrl: "https://bantay-baha-demo.vercel.app/"
repositoryUrl: null
repositoryVisibility: "private"
status: "Deployed"
featured: false
order: 4
lastVerified: 2026-11-23
---

A resident opens the site, picks a barangay and gets one answer in plain words. An LGU
officer sets the alert lines for each river station and sends announcements. Nothing
here is an official PAGASA, NDRRMC or LGU warning: every reading is simulated.

### Each device speaks for itself only

Every sensor has its own certificate and can publish only to its own topic. The
security claim is tested, not assumed.

### Alerts that do not cry wolf

A level rises only after a second reading confirms it and falls only after a real drop.
Water hovering on a line stays one alert, not twenty.

### Built for the night it matters

Public pages are cached at the edge for 30 seconds. Browsers listen for live gauges
over MQTT with guest credentials that can only read public topics.

### Evidence in the build

The live link opens a demo where a simulator runs in the browser. Its storm button plays
a four-hour typhoon in about a minute. The demo is not connected to AWS. The IoT backend
is defined in Terraform and was deployed separately to an AWS development account in the
Singapore region, with no stations registered there.
