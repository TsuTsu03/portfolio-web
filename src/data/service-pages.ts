export interface ServicePage {
  slug: string;
  shortTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  answer: string;
  scopeHeading: string;
  scopeIntro: string;
  scope: { title: string; description: string; id?: string }[];
  fitHeading: string;
  fit: string[];
  evidenceIds: string[];
  proofIntro: string;
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  keywords: string[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "software-consultant-philippines",
    shortTitle: "Software consulting",
    title: "Software Solutions Consultant in the Philippines",
    metaTitle: "Software Consultant in the Philippines | Den Jansen Flores",
    metaDescription:
      "Den Jansen Flores helps businesses decide what software to build, buy or fix: workflow audits, architecture reviews, AI adoption plans and custom builds.",
    eyebrow: "Metro Manila · Advice before the build, ownership during it",
    answer:
      "Den Jansen Flores is a software solutions consultant based in Muntinlupa City, Metro Manila. Through Stackwise, the software company he runs as a sole proprietor, he helps business owners, founders and operations teams decide what software to build, buy or fix, then builds it when a custom system is the right answer.",
    scopeHeading: "What does his consulting cover?",
    scopeIntro:
      "Most software money is lost before the first line of code, when the wrong problem gets solved. Consulting starts with how the business actually runs and ends with a decision the owner can act on.",
    scope: [
      {
        title: "Workflow and systems audit",
        description:
          "A walk through the real process: who touches each record, where work waits, which spreadsheets and chat threads carry the business, and what breaks when someone is away.",
      },
      {
        title: "Build, buy or fix decisions",
        description:
          "A plain comparison of off-the-shelf tools, a custom build and repairing what already exists, with the cost, risk and lock-in of each stated up front.",
      },
      {
        id: "ai-adoption",
        title: "AI adoption planning",
        description:
          "Where AI saves real hours and where it adds risk. Each use case gets a data source, a permission boundary, a failure plan and a cost per run before anything is built.",
      },
      {
        title: "Architecture and code review",
        description:
          "A second opinion on an existing system or a vendor proposal: security, data model, access rules, scalability and the parts that will be expensive to change later.",
      },
    ],
    fitHeading: "When is a consultation worth it?",
    fit: [
      "The business runs on spreadsheets, group chats and manual checks, and it is not clear what to replace first.",
      "A vendor quote or development proposal needs an independent technical read before it is signed.",
      "An existing app is slow, fragile or hard to change, and the team needs to know whether to repair or rebuild.",
      "Leadership wants to use AI but needs a grounded plan instead of a demo.",
    ],
    evidenceIds: ["tuloy", "smiley", "biyahero-express", "invoice-review"],
    proofIntro:
      "The advice comes from systems he has built himself: stay booking with payments, multi-clinic records, courier dispatch with cash reconciliation, and invoice review. Each case study names the problem, the decisions, what each decision cost and what is still missing.",
    process: [
      {
        title: "Listen to the business",
        description:
          "Start with the goal, the deadline and the pain: lost hours, errors, slow reporting or a process that only one person understands.",
      },
      {
        title: "Map the real workflow",
        description:
          "Trace the people, records, approvals and handoffs as they actually happen, not as the org chart says they should.",
      },
      {
        title: "Recommend a path",
        description:
          "Deliver a short written recommendation: what to build, buy or fix, in what order, with scope, risks and a realistic first milestone.",
      },
      {
        title: "Build or hand over",
        description:
          "Either build the first slice with Stackwise or hand the plan to an internal team with the decisions and trade-offs written down.",
      },
    ],
    faqs: [
      {
        question: "Does Den Jansen Flores offer software consulting?",
        answer:
          "Yes. Den Jansen Flores offers software and technology consulting through Stackwise, the software company he runs as a sole proprietor in Metro Manila. He helps businesses audit workflows, choose between off-the-shelf tools and custom software, plan AI adoption and review existing systems or vendor proposals.",
      },
      {
        question: "Who is his consulting for?",
        answer:
          "Small and medium business owners, startup founders and operations teams in the Philippines and abroad, especially where daily work depends on spreadsheets, chat threads or disconnected tools and the next step is unclear.",
      },
      {
        question: "Does consulting lead to a build?",
        answer:
          "It can, but it does not have to. Some clients take the recommendation to their own team or an existing vendor. Others ask Stackwise to build the first slice, in which case the same person who gave the advice owns the delivery.",
      },
      {
        question: "Can he review an existing app or a vendor proposal?",
        answer:
          "Yes. He reviews data models, access rules, security, code quality, hosting and scope, then writes down what is sound, what is risky and what will be expensive to change later, so the owner can decide with clear information.",
      },
    ],
    keywords: [
      "software consultant Philippines",
      "IT consultant Metro Manila",
      "software solutions for small business Philippines",
      "AI consultant Philippines",
      "technology consultant for startups",
    ],
  },
  {
    slug: "full-stack-developer-metro-manila",
    shortTitle: "Full-stack development",
    title: "Full-Stack Developer in Metro Manila",
    metaTitle: "Full-Stack Developer in Metro Manila | Den Jansen Flores",
    metaDescription:
      "Den Jansen Flores is a senior full-stack developer in Metro Manila building operational SaaS with React, Next.js, TypeScript, Supabase and PostgreSQL.",
    eyebrow: "Metro Manila · React, Next.js and PostgreSQL",
    answer:
      "Den Jansen Flores is a senior full-stack developer based in Muntinlupa City, Metro Manila. His work covers React and Next.js interfaces, TypeScript server logic, Supabase and PostgreSQL data models, access control, integrations and deployment.",
    scopeHeading: "What does his full-stack work cover?",
    scopeIntro:
      "The useful boundary is the system, not one layer of it. Den can own the route from an operational problem to a deployed web application, then make every handoff visible enough to maintain.",
    scope: [
      {
        title: "Product interface",
        description:
          "Responsive React or Next.js interfaces with clear states, accessible controls and workflows built around the real job users need to finish.",
      },
      {
        title: "Application and data layer",
        description:
          "TypeScript services, PostgreSQL schemas, Supabase policies, authentication and integrations designed as one authority chain rather than separate features.",
      },
      {
        id: "operational-saas",
        title: "Operational SaaS",
        description:
          "Multi-tenant scheduling, records, dispatch and workforce systems where permissions, history and recovery paths matter as much as the primary screen.",
      },
      {
        title: "Delivery and hardening",
        description:
          "Build checks, deployment configuration, responsive QA, failure-state review and a handoff that states what is verified and what still needs an owner decision.",
      },
    ],
    fitHeading: "What problems does this work solve?",
    fit: [
      "A business process has outgrown spreadsheets, chat threads or disconnected tools.",
      "A product needs one accountable engineer across database, API and interface work.",
      "An existing React or Next.js system needs a careful audit, stabilization or feature build.",
      "A team needs an evidence-backed prototype without pretending it is already production-ready.",
    ],
    evidenceIds: ["tuloy", "bantay-baha", "smiley", "clinicflow"],
    proofIntro:
      "The portfolio covers booking, flood monitoring, dental records and clinic scheduling. Each case study names the problem, the decisions behind the design, the tests that ran, and whether the live link uses sample data.",
    process: [
      {
        title: "Map the operation",
        description:
          "Identify the people, decisions, records and failure points before choosing screens or frameworks.",
      },
      {
        title: "Set the authority",
        description:
          "Define which layer owns validation, access and state so the interface cannot invent business truth.",
      },
      {
        title: "Build the critical path",
        description:
          "Ship the smallest end-to-end workflow that proves the model, then widen it without breaking the chain.",
      },
      {
        title: "Verify the release",
        description:
          "Run build, browser, responsive and accessibility checks, then separate verified behavior from remaining provider or owner gates.",
      },
    ],
    faqs: [
      {
        question: "Who is Den Jansen Flores as a full-stack developer?",
        answer:
          "Den is a senior full-stack developer and software solutions consultant based in Muntinlupa City, Metro Manila, building business systems through Stackwise, the company he runs as a sole proprietor. He has 4+ years of experience building React, Next.js and TypeScript applications with Node.js, Supabase and PostgreSQL behind them.",
      },
      {
        question: "Which full-stack technologies does he use?",
        answer:
          "His primary stack is React, Next.js, TypeScript, Node.js, Supabase and PostgreSQL. The final choice follows the product constraints; the framework is not allowed to become the architecture.",
      },
      {
        question: "Can he take an application from database to deployment?",
        answer:
          "Yes. His documented work includes relational schemas, row-level security, server logic, authentication, responsive interfaces, integrations, deployment configuration and production-style verification.",
      },
      {
        question: "How does he approach a new system?",
        answer:
          "He starts from the current workflow, the failure it causes and the deadline that matters. Then he finds the first useful boundary, the evidence needed and the scope risks before writing the build plan.",
      },
    ],
    keywords: [
      "full-stack developer Metro Manila",
      "senior full-stack developer Philippines",
      "React developer Philippines",
      "Next.js developer Metro Manila",
      "SaaS developer Philippines",
    ],
  },
  {
    slug: "agentic-ai-developer-metro-manila",
    shortTitle: "Agentic AI engineering",
    title: "Agentic AI Developer in Metro Manila",
    metaTitle: "Agentic AI Developer in Metro Manila | Den Jansen Flores",
    metaDescription:
      "Den Jansen Flores is a Forward Deployed Engineer and AI Automation Specialist in Metro Manila. He builds AI agents and n8n workflows for business teams.",
    eyebrow: "Metro Manila · AI agents and workflow automation",
    answer:
      "Den Jansen Flores works with business teams to scope, build, and deploy AI agents and n8n workflows. The agents use tools within set permissions, and the workflows hand decisions back to a person when approval is needed.",
    scopeHeading: "What does agentic AI engineering include?",
    scopeIntro:
      "The model is one component. The engineering value sits around it: authority, tools, state, evaluation, observability, recovery and cost control.",
    scope: [
      {
        title: "Typed tool workflows",
        description:
          "Models call explicit functions with validated arguments instead of improvising actions against production systems.",
      },
      {
        title: "Grounded retrieval",
        description:
          "Relevant business context is retrieved, scoped and attached to the task so answers can be traced to known data.",
      },
      {
        title: "Guarded state and recovery",
        description:
          "Multi-step work keeps an inspectable state, names failure paths and requires approval where an automated action would carry real consequence.",
      },
      {
        id: "data-workflows",
        title: "Data and analysis workflows",
        description:
          "Ingestion, normalization, validation and analysis pipelines that turn uploaded or operational data into dependable decision support.",
      },
      {
        title: "n8n workflow automation",
        description:
          "Connect apps so a new inquiry, support ticket, or invoice starts the right workflow. The workflow checks the details, drafts the next step, and sends exceptions to someone who can review them.",
      },
    ],
    fitHeading: "When should a team use an AI agent?",
    fit: [
      "A repeatable task requires several tools or decisions, not one generated paragraph.",
      "The system can define what the model may read, call, change and escalate.",
      "A human needs evidence, approval or recovery controls around automated work.",
      "The business can measure success, latency and cost per completed task.",
    ],
    evidenceIds: ["prior-auth", "ani", "lead-crm", "support-desk", "invoice-review"],
    proofIntro:
      "The prior authorization project and the crop diagnosis app show how a model is kept inside rules it cannot skip. The Lead CRM, Support Desk, and Invoice Review case studies pair app screenshots with successful n8n runs, so you can see what happened before a person reviewed the result.",
    process: [
      {
        title: "Define the bounded job",
        description:
          "State the decision or task, available evidence, allowed tools and the exact conditions that require a human.",
      },
      {
        title: "Design the control layer",
        description:
          "Specify schemas, permissions, retries, timeouts, budgets and audit records before connecting a model.",
      },
      {
        title: "Evaluate real failure modes",
        description:
          "Test groundedness, tool selection, malformed output, unavailable dependencies and recovery rather than judging one polished demo.",
      },
      {
        title: "Ship with visibility",
        description:
          "Expose status, evidence and owner controls so the system can be trusted, corrected and stopped.",
      },
    ],
    faqs: [
      {
        question: "What AI work has Den Jansen Flores built?",
        answer:
          "He has published three AI agent demos and built n8n workflows that qualify leads, prepare support replies, and check invoice totals. Each automation case study includes a live demo and an n8n execution screenshot.",
      },
      {
        question: "What is the difference between an AI agent and a chatbot?",
        answer:
          "A chatbot mainly returns language. An agent performs a bounded workflow: it may retrieve context, call typed tools, maintain state and request approval. Those actions require permissions, validation, observability and recovery controls.",
      },
      {
        question: "Which AI platforms can he work with?",
        answer:
          "His application work uses OpenAI and Claude APIs, tool calling, retrieval and schema-constrained output. Provider choice follows accuracy, latency, privacy, cost and deployment requirements.",
      },
      {
        question: "Can he add AI to an existing SaaS product?",
        answer:
          "Yes, when the product has a clear task and data boundary. He can map the workflow, add the model behind typed interfaces and preserve human approval for actions that should not run unattended.",
      },
    ],
    keywords: [
      "agentic AI developer Metro Manila",
      "AI developer Philippines",
      "AI agent developer Philippines",
      "AI engineer Metro Manila",
      "agentic workflow developer",
      "n8n automation specialist Philippines",
    ],
  },
  {
    slug: "mobile-app-developer-metro-manila",
    shortTitle: "Mobile app development",
    title: "Mobile App Developer in Metro Manila",
    metaTitle: "Mobile App Developer in Metro Manila | Den Jansen Flores",
    metaDescription:
      "Den Jansen Flores is a Metro Manila mobile app developer building Android and iOS apps with React Native and Expo, or with Flutter and Dart.",
    eyebrow: "Metro Manila · Android and iOS, React Native or Flutter",
    answer:
      "Den Jansen Flores is a mobile and full-stack developer based in Muntinlupa City, Metro Manila. He builds Android and iOS applications with React Native and Expo, and with Flutter and Dart. The work covers on-device data models, camera and media pipelines, offline behaviour, navigation and state layers, and the checks a build passes before it is treated as a release candidate.",
    scopeHeading: "What does a mobile build cover?",
    scopeIntro:
      "A phone app is judged in the worst conditions it meets: no signal, a blurred photo, an interrupted session. The scope below is drawn around those conditions rather than around a list of screens.",
    scope: [
      {
        title: "Cross-platform applications",
        description:
          "One codebase for Android and iOS, built with React Native and Expo or with Flutter and Dart. The choice follows what the app needs from the device, not a framework preference.",
      },
      {
        title: "On-device data and offline behaviour",
        description:
          "Local SQLite schemas with versioned migrations, so records that exist nowhere else survive an app update and a session with no network.",
      },
      {
        title: "Camera, media and device features",
        description:
          "Capture with focus and flash control, gallery import, photo checks before anything is uploaded, and platform text-to-speech, each with a stated path for when it fails.",
      },
      {
        title: "Backend boundary and release checks",
        description:
          "Provider keys held in server-side functions instead of the app bundle, then lint, type checks, unit tests and clean platform exports before a build is called a candidate.",
      },
    ],
    fitHeading: "When is a mobile build the right call?",
    fit: [
      "The work happens away from a desk, on a phone, often with weak signal or none.",
      "The app needs the camera, local storage or another device feature a browser tab cannot reach reliably.",
      "One codebase has to serve Android and iOS without funding two separate teams.",
      "An existing React Native or Flutter app needs an audit, a data model it can migrate safely, or release checks it can trust.",
    ],
    evidenceIds: ["hatid", "ani", "kwagi", "tuklas"],
    proofIntro:
      "Four mobile case studies are published here: a ride dispatch platform, a crop diagnosis app, an offline study app and a species identification app. None is on the App Store or Google Play yet. Each case study says so and gives the date its status was last checked.",
    process: [
      {
        title: "Decide what the phone owns",
        description:
          "Name the records, actions and sessions that must work with no network before choosing screens, because that answer sets the data model.",
      },
      {
        title: "Draw the backend boundary",
        description:
          "Keep provider keys and paid calls on the server, and define exactly what the app sends and receives, so an unpacked bundle gives nothing away.",
      },
      {
        title: "Build one loop end to end",
        description:
          "Ship a single complete path, from capture through result to a saved record, then widen it once the state and navigation layers hold.",
      },
      {
        title: "Prepare the release honestly",
        description:
          "Run lint, type checks, unit tests and clean Android and iOS exports, then separate what is verified from what still waits on a store review or an owner decision.",
      },
    ],
    faqs: [
      {
        question: "Is Den Jansen Flores a mobile app developer?",
        answer:
          "Yes. Den is a full-stack and mobile app developer based in Muntinlupa City, Metro Manila. He builds Android and iOS apps with React Native and Expo, and with Flutter and Dart, and has published four mobile case studies: a ride dispatch platform, a crop diagnosis app, an offline study app and a species identification app.",
      },
      {
        question: "Does he build with React Native or with Flutter?",
        answer:
          "Both, and the portfolio shows each. The ride dispatch, crop diagnosis and offline study apps use React Native with Expo and TypeScript. The species identification app uses Flutter with Dart, Riverpod and go_router. The choice follows what the app needs from the device and who will maintain it afterwards.",
      },
      {
        question: "Are his mobile apps on the App Store or Google Play?",
        answer:
          "Not yet, and this site does not claim it. The offline study app has a public repository and a pipeline that produces clean Android, iOS and web exports. The ride dispatch and crop diagnosis apps can be tried in a browser with sample data.",
      },
      {
        question: "Can he make an app work without a network?",
        answer:
          "Yes, where the data allows it. The offline study app keeps notes, flashcards, review scheduling and progress in one local SQLite database, so it works in airplane mode. The crop diagnosis app queues photos on the phone and sends them when signal returns.",
      },
    ],
    keywords: [
      "mobile app developer Metro Manila",
      "React Native developer Philippines",
      "Flutter developer Metro Manila",
      "Android and iOS developer Philippines",
      "cross-platform app developer Metro Manila",
    ],
  },
];
