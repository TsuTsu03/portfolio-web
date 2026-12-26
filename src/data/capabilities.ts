/**
 * Capabilities, grouped by what they are used for rather than by badge.
 *
 * A capability only counts as demonstrated when a project on this site proves
 * it. `provenBy` holds project short titles; `thisSite` covers the tools this
 * portfolio itself is built with. Anything with neither says so in its own
 * line — no percentages, no bars, no quiet padding.
 */

export type Capability = {
  name: string;
  /** What was built with it. Never a description of the tool itself. */
  proof: string;
  /** Project short titles that demonstrate it. */
  provenBy: string[];
  /** True when this portfolio is the demonstration. */
  thisSite?: boolean;
};

export type CapabilityGroup = {
  id: string;
  title: string;
  /** One line on what this group is responsible for. */
  role: string;
  items: Capability[];
};

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "systems",
    title: "Distributed systems and architecture",
    role: "The hard part is what happens when two things arrive at once, late or never.",
    items: [
      {
        name: "Concurrency control",
        proof: "Conditional database transactions decide every race: one winner for a night, one rider for a trip, one patient for a slot, one buyer for a jacket.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "ClinicFlow", "The Thrift Store"],
      },
      {
        name: "Long-running workflows and sagas",
        proof: "Step Functions workflows that wait on people and payment providers, then undo their own steps when the answer is no.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Crop Diagnosis AI"],
      },
      {
        name: "Event-driven architecture",
        proof: "Database change streams start the work, so a crash between saving and notifying cannot lose a request.",
        provenBy: ["Ride Dispatch Platform", "Stay Booking Platform", "Flood Monitoring Platform"],
      },
      {
        name: "Event sourcing and audit",
        proof: "A schedule rebuilt from an append-only log, where each entry seals the one before it and a check names the first broken entry.",
        provenBy: ["ClinicFlow"],
      },
      {
        name: "Real-time systems",
        proof: "Live trips over WebSocket and live river gauges over MQTT, with reconnection and a stated age for old numbers.",
        provenBy: ["Ride Dispatch Platform", "Flood Monitoring Platform"],
      },
      {
        name: "Architecture decision records and threat models",
        proof: "Twenty written decisions across four systems, each with its cost, plus a threat model per system that lists what is still open.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Flood Monitoring Platform", "Crop Diagnosis AI"],
      },
    ],
  },
  {
    id: "backend",
    title: "Backend, data and security",
    role: "The rules stay where a skipped screen cannot bypass them.",
    items: [
      {
        name: "Multi-tenant isolation with row-level security",
        proof: "PostgreSQL policies read the caller's clinic and role, so no screen has to remember a filter.",
        provenBy: ["Smiley", "ShiftDesk", "Courier Operations"],
      },
      {
        name: "Payment and webhook security",
        proof: "Signed notices checked in constant time. Forged, stale and repeated ones change nothing on the booking platform.",
        provenBy: ["Stay Booking Platform", "Smiley"],
      },
      {
        name: "Contract-first APIs",
        proof: "One OpenAPI file builds the routes, validates requests and generates the client types.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Crop Diagnosis AI", "Flood Monitoring Platform"],
      },
      {
        name: "PostgreSQL and Supabase",
        proof: "Relational models, policies and sign-in behind clinic, workforce and commerce products.",
        provenBy: ["Smiley", "ShiftDesk", "The Thrift Store", "CodeDaddy"],
      },
      {
        name: "DynamoDB single-table design",
        proof: "Bookings, trips, sensors and cases modelled around fixed access patterns and conditional writes.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Flood Monitoring Platform", "Crop Diagnosis AI"],
      },
      {
        name: "Node.js, Express and MongoDB",
        proof: "The API behind the student assessment platform, with role checks, rate limits and signed assessment sessions.",
        provenBy: ["Career Path"],
      },
      {
        name: "Data processing in the browser",
        proof: "Streaming file parsing, quality checks and queries that run in a worker, so files never leave the visitor's device.",
        provenBy: ["Data Analysis Platform"],
      },
    ],
  },
  {
    id: "ai",
    title: "Applied AI and machine learning",
    role: "Models do useful work inside clear permissions, formats and failure limits.",
    items: [
      {
        name: "Grounded answers on Amazon Bedrock",
        proof: "A vision pipeline whose advice must cite a licensed source, screened by safety filters and a local dose rule.",
        provenBy: ["Crop Diagnosis AI"],
      },
      {
        name: "Human review of AI output",
        proof: "Low confidence, near ties and missing sources go to a person first. The same rule guards outreach drafts and invoices.",
        provenBy: ["Crop Diagnosis AI", "Invoice Review", "Support Desk", "Lead CRM"],
      },
      {
        name: "AI evaluation",
        proof: "Recorded cases replay on every change, and the build fails if a dose or an unsourced step gets through.",
        provenBy: ["Crop Diagnosis AI", "Prior Authorization AI"],
      },
      {
        name: "Verified evidence for AI output",
        proof: "Every fact needs an exact quote with the right label and unit. Code applies the policy, so the model never decides.",
        provenBy: ["Prior Authorization AI"],
      },
      {
        name: "Retrieval in Python with pgvector",
        proof: "Word and meaning search on PostgreSQL, measured on held-out charts and compared with reranking and with reading everything.",
        provenBy: ["Prior Authorization AI"],
      },
      {
        name: "Structured model output",
        proof: "The model fills a schema, gets one repair attempt, and is sent to review after a second bad answer.",
        provenBy: ["Crop Diagnosis AI"],
      },
      {
        name: "Explainable machine learning",
        proof: "A C4.5 decision tree written from scratch that shows each rule behind a recommendation.",
        provenBy: ["Career Path"],
      },
      {
        name: "Claude API and tool use",
        proof: "Used in client and internal work. The evidence sits outside this portfolio, so the capability remains unverified here.",
        provenBy: [],
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend and interface",
    role: "Interfaces built for live data, impatient users and the screen already in their hand.",
    items: [
      {
        name: "React and Next.js",
        proof: "Server-rendered sites, live dashboards and multi-role portals.",
        provenBy: ["Stay Booking Platform", "Flood Monitoring Platform", "CodeDaddy", "Smiley", "ClinicFlow", "Courier Operations", "ShiftDesk", "The Thrift Store"],
      },
      {
        name: "TypeScript",
        proof: "Typed contracts across the interface, the data layer and the API boundary.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Flood Monitoring Platform", "Crop Diagnosis AI", "CodeDaddy", "Smiley", "Career Path", "Data Analysis Platform", "ClinicFlow"],
        thisSite: true,
      },
      {
        name: "Sandboxed code execution",
        proof: "Learner code compiles, runs and is graded in locked-down frames without reaching the site around it.",
        provenBy: ["CodeDaddy"],
      },
      {
        name: "Accessible interface patterns",
        proof: "Keyboard navigation, reduced motion, semantic landmarks and tested contrast. Flood levels use a word, a color and a pattern.",
        provenBy: ["Flood Monitoring Platform"],
        thisSite: true,
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile application development",
    role: "The same product thinking, on the screen people actually carry.",
    items: [
      {
        name: "React Native and Expo",
        proof: "Ride dispatch, crop diagnosis and study apps built on Expo Router, checked on Android.",
        provenBy: ["Ride Dispatch Platform", "Crop Diagnosis AI", "Offline Study App"],
      },
      {
        name: "Flutter and Dart",
        proof: "A camera field guide for Android and iOS with Riverpod state, light and dark themes and spoken results.",
        provenBy: ["Species Identification App"],
      },
      {
        name: "Offline-first mobile storage",
        proof: "A local SQLite database with versioned migrations, and a photo queue that sends once signal returns.",
        provenBy: ["Offline Study App", "Crop Diagnosis AI"],
      },
      {
        name: "Device camera and media pipelines",
        proof: "Capture, import, focus and flash, with type, size, rotation and blur checks before a photo leaves the phone.",
        provenBy: ["Species Identification App", "Crop Diagnosis AI"],
      },
      {
        name: "Mobile release engineering",
        proof: "Build profiles, store assets and a written Google Play release and rollback procedure. No app here is in a store yet.",
        provenBy: ["Offline Study App"],
      },
    ],
  },
  {
    id: "delivery",
    title: "Cloud delivery and operations",
    role: "A build counts when people can reach it and the evidence still holds.",
    items: [
      {
        name: "AWS serverless with Terraform",
        proof: "Four stacks deployed to a development account, using Lambda, DynamoDB, Step Functions, API Gateway, IoT Core and CloudFront between them. Built to cost about nothing while idle.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Flood Monitoring Platform", "Crop Diagnosis AI"],
      },
      {
        name: "CI pipelines",
        proof: "GitHub Actions run lint, type checks and tests on each push. The cloud systems add Terraform validation and policy scans, and deploy with short-lived roles instead of stored AWS keys.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Flood Monitoring Platform", "Crop Diagnosis AI", "ClinicFlow", "Data Analysis Platform", "ShiftDesk", "Career Path"],
      },
      {
        name: "Cost design",
        proof: "Each cloud system has a written estimate at zero, low and high use, with budget alerts at USD 1 and USD 5.",
        provenBy: ["Stay Booking Platform", "Ride Dispatch Platform", "Flood Monitoring Platform", "Crop Diagnosis AI"],
      },
      {
        name: "Workflow automation with n8n",
        proof: "Published workflows for leads, support and invoices, each with a recorded run and a person approving the result.",
        provenBy: ["Lead CRM", "Support Desk", "Invoice Review"],
      },
      {
        name: "Static delivery with Astro",
        proof: "The portfolio pages ship as static HTML with small scripts.",
        provenBy: [],
        thisSite: true,
      },
    ],
  },
];

/** True when a project or this site demonstrates the capability. */
export const isProven = (item: Capability): boolean =>
  item.provenBy.length > 0 || Boolean(item.thisSite);
