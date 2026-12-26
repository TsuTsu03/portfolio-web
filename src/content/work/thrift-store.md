---
caseNumber: "007"
title: "The Thrift Store: One-of-One Resale Commerce"
shortTitle: "The Thrift Store"
summary: "Resale storefront and seller dashboard built around items that exist only once. Shoppers filter by size and condition, reserve a piece, and ask a shopping assistant that answers only from the current catalog."
metaDescription: "Resale commerce case study for one-of-one fashion: reservations, seller dashboard, condition-led pages and a catalog-grounded assistant."
category: "Commerce"
sector: "E-commerce"
role: "Full-stack developer, storefront through seller tools"
businessProblem: "Resale inventory breaks the assumptions behind ordinary store templates. Most pieces are single units, sizes do not repeat, and condition matters more than a size picker that can only offer one choice. Many sellers still take orders by reading comments and messages."
solution: "The store treats one-of-one stock as the default. Pages put condition and measurements before the decision, a reservation marks the item as held, and the seller manages products and orders from a dashboard."
ownership:
  - "Storefront, filters and product pages for single-unit stock"
  - "Reservation function that claims a whole bag or nothing, with order states up to completed"
  - "Seller sign-in and dashboard for products, images and orders"
  - "PostgreSQL schema with public and seller access policies"
  - "English and Taglish assistant that answers from the catalog"
architecture:
  - decision: "Single-unit inventory is the default"
    rationale: "A size picker on one-of-one stock adds a step with only one answer. Removing it shortens the path to a reservation."
  - decision: "The database reserves the whole bag"
    rationale: "One function locks the pieces, takes prices from the shop and writes the order. In a test, 20 buyers ask for the same jacket and one gets it."
    cost: "Buyers cannot write orders any other way, so each new checkout option means changing the function."
  - decision: "Condition is primary product information"
    rationale: "It decides the sale in resale and is a common reason for a return, so it sits beside the photos."
  - decision: "The assistant works without a paid model"
    rationale: "A rule-based version answers from the catalog. A language model is optional, and the rules take over when it fails."
checks:
  date: 2026-12-26
  tests: 6
  detail: "6 database tests covering 20 buyers for one piece, mixed bags, prices and access rules passed in GitHub Actions against a local PostgreSQL engine."
incidents:
  - broke: "Two buyers could both get an order for the same piece, and the price came from the browser."
    fix: "Orders now go through one database function that locks, prices and reserves together."
limits:
  - "The live store runs on sample inventory."
  - "A reservation does not expire by itself. The seller releases a piece by hand."
technologies:
  - "Next.js"
  - "TypeScript"
  - "Supabase"
  - "PostgreSQL"
  - "Zustand"
  - "Tailwind CSS"
capabilities:
  - "Single-unit inventory"
  - "Race-safe reservations"
  - "Seller dashboard"
  - "Catalog-grounded assistant"
screenshot: "../../assets/projects/thriftstore.png"
screenshotAlt: "The Thrift Store homepage showing curated second-hand fashion listings."
liveUrl: "https://thrift-store-beige.vercel.app/"
repositoryUrl: "https://github.com/TsuTsu03/thrift-store"
repositoryVisibility: "public"
status: "Deployed"
tier: "earlier"
order: 13
lastVerified: 2026-12-26
---

Resale carries a different inventory model from ordinary retail. Each piece appears once
and then disappears for good. A standard product template adds controls the catalog cannot
use and buries what the buyer needs to know.

### One item means one clear decision

When only one size exists, the page has no reason to ask the buyer to select it.

### Condition carries the weight

Condition decides the sale and often the return. It sits near the top of the page beside
the photographs that support it.
