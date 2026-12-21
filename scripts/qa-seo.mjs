import { access, readFile, readdir } from "node:fs/promises";

const root = new URL("..", import.meta.url);
const dist = new URL("dist/", root);
const fail = (message) => {
  throw new Error(message);
};
const assert = (condition, message) => {
  if (!condition) fail(message);
};
const read = (path) => readFile(new URL(path, dist), "utf8");

/**
 * The site constants are the source of truth, so the QA gate reads them rather
 * than restating them. A domain or date change then cannot pass a check that is
 * quietly asserting the previous value.
 */
const siteSource = await readFile(new URL("src/data/site.ts", root), "utf8");
const constant = (name) => {
  const match = siteSource.match(new RegExp(`export const ${name} = "([^"]+)"`));
  if (!match) fail(`site.ts: ${name} not found`);
  return match[1];
};
const SITE_URL = constant("SITE_URL");
const SITE_DOMAIN = constant("SITE_DOMAIN");
const SITE_NAME = constant("SITE_NAME");
const SITE_UPDATED = constant("SITE_UPDATED");
const PERSON_NAME = siteSource.match(/export const person = \{\s*name: "([^"]+)"/)?.[1];
const PERSON_ALTERNATE_NAME = siteSource.match(
  /export const person = \{[\s\S]*?alternateName: "([^"]+)"/
)?.[1];
assert(PERSON_NAME, "site.ts: person name not found");
assert(PERSON_ALTERNATE_NAME, "site.ts: person alternate name not found");
const previousDomain = siteSource.match(/previousDomains = \["([^"]+)"\]/)?.[1];
assert(previousDomain, "site.ts: previous domain not found");

const vercel = JSON.parse(await readFile(new URL("vercel.json", root), "utf8"));
const permissionPolicy = vercel.headers?.flatMap((rule) => rule.headers ?? []).find((header) => header.key === "Permissions-Policy")?.value;
assert(permissionPolicy?.includes("microphone=(self)"), "vercel.json: same-origin front desk microphone is blocked");
const retiredHostRootRedirect = vercel.redirects?.find(
  (redirect) =>
    redirect.source === "/" &&
    redirect.destination === `${SITE_URL}/` &&
    redirect.permanent === true &&
    redirect.has?.some(
      (condition) => condition.type === "host" && condition.value === previousDomain
    )
);
const retiredHostRedirect = vercel.redirects?.find(
  (redirect) =>
    redirect.source === "/:path*" &&
    redirect.destination === `${SITE_URL}/:path*` &&
    redirect.permanent === true &&
    redirect.has?.some(
      (condition) => condition.type === "host" && condition.value === previousDomain
    )
);
assert(retiredHostRootRedirect, "vercel.json: missing permanent root redirect from retired host");
assert(retiredHostRedirect, "vercel.json: missing permanent catch-all redirect from retired host");

const projectDirs = (await readdir(new URL("work/", dist), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
const serviceDirs = (await readdir(new URL("services/", dist), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
const insightDirs = (await readdir(new URL("insights/", dist), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
const agentDirs = (await readdir(new URL("agents/", dist), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
const htmlPaths = [
  "index.html",
  "agents/index.html",
  ...agentDirs.map((slug) => `agents/${slug}/index.html`),
  "resume/index.html",
  "insights/index.html",
  ...insightDirs.map((slug) => `insights/${slug}/index.html`),
  ...projectDirs.map((slug) => `work/${slug}/index.html`),
  ...serviceDirs.map((slug) => `services/${slug}/index.html`),
];
const htmlDocuments = await Promise.all(htmlPaths.map(async (path) => [path, await read(path)]));
const seenTitles = new Set();
const seenDescriptions = new Set();
let homepageGraph = [];

for (const [path, html] of htmlDocuments) {
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1] || "";
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] || "";
  const expectedCanonical = path === "index.html"
    ? `${SITE_URL}/`
    : `${SITE_URL}/${path.replace(/\/index\.html$/, "")}`;

  assert((html.match(/<h1\b/gi) || []).length === 1, `${path}: expected exactly one h1`);
  assert(/<html[^>]+lang="en-PH"/i.test(html), `${path}: missing en-PH language`);
  assert(title.length >= 20 && title.length <= 75, `${path}: title length is ${title.length}`);
  assert(description.length >= 70 && description.length <= 180, `${path}: description length is ${description.length}`);
  assert(!seenTitles.has(title), `${path}: duplicate title`);
  assert(!seenDescriptions.has(description), `${path}: duplicate meta description`);
  seenTitles.add(title);
  seenDescriptions.add(description);
  assert(html.includes(`<link rel="canonical" href="${expectedCanonical}">`), `${path}: canonical is not self-referential`);
  assert(/<meta name="robots" content="index, follow, max-image-preview:large/i.test(html), `${path}: incomplete robots directive`);
  assert(/<meta property="og:image" content="https:\/\//i.test(html), `${path}: missing absolute social image`);
  for (const image of html.match(/<img\b[^>]*>/gi) || []) {
    assert(/\balt(?:=|\s|>)/i.test(image), `${path}: image without alt attribute`);
  }

  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert(match, `${path}: missing JSON-LD graph`);
  assert(html.includes('data-theme="dark"'), `${path}: dark theme must be the default`);
  assert(html.includes('class="pixel-world"'), `${path}: missing shared pixel background`);
  const graph = JSON.parse(match[1])["@graph"];
  assert(Array.isArray(graph), `${path}: JSON-LD graph is not an array`);

  const types = new Set(graph.map((node) => node["@type"]));
  if (path === "index.html") {
    homepageGraph = graph;
    for (const type of ["Person", "WebSite", "ProfilePage", "ItemList", "FAQPage"]) {
      assert(types.has(type), `${path}: missing ${type} schema`);
    }
    const profile = graph.find((node) => node["@type"] === "ProfilePage");
    const person = graph.find((node) => node["@type"] === "Person");
    for (const role of ["Forward Deployed Engineer", "AI Automation Specialist", "Full-Stack Developer"]) {
      assert(person.jobTitle.includes(role), `index.html: missing ${role} in Person job titles`);
      assert(person.hasOccupation.some((occupation) => occupation.name === role), `index.html: missing ${role} occupation`);
      assert(html.includes(`<li class="`) && html.includes(`>${role}</li>`), `index.html: missing visible ${role}`);
    }
    const website = graph.find((node) => node["@type"] === "WebSite");
    const itemList = graph.find((node) => node["@type"] === "ItemList");
    assert(website.name === PERSON_NAME, "index.html: WebSite name must match the public personal name");
    assert(
      JSON.stringify(website.alternateName) ===
        JSON.stringify([SITE_NAME, PERSON_ALTERNATE_NAME, SITE_DOMAIN]),
      "index.html: WebSite alternate names are missing or out of preference order"
    );
    assert(
      html.includes(`<meta property="og:site_name" content="${PERSON_NAME}">`),
      "index.html: Open Graph site name must match WebSite name"
    );
    assert(profile.dateModified === SITE_UPDATED, `${path}: stale profile dateModified`);
    for (const slug of projectDirs) {
      assert(html.includes(`href="/work/${slug}"`), `index.html: missing case study link for ${slug}`);
    }
    for (const id of ["work", "mobile", "about", "ai-automation", "contact"]) {
      assert(html.includes(`id="${id}"`), `index.html: missing navigation target #${id}`);
    }
    assert(profile.hasPart.length === projectDirs.length, `${path}: profile/project relationship mismatch`);
    assert(itemList.numberOfItems === projectDirs.length, `${path}: ItemList count mismatch`);
    assert(html.indexOf('id="about"') < html.indexOf('id="work"'), "index.html: About must precede the project gallery");
    assert(html.includes('id="services"'), `${path}: visible services section missing`);
    assert(html.includes('id="agents"'), `${path}: visible AI agents section missing`);
  } else if (path === "agents/index.html") {
    for (const type of ["WebPage", "ItemList"]) {
      assert(types.has(type), `${path}: missing ${type} schema`);
    }
    const itemList = graph.find((node) => node["@type"] === "ItemList");
    assert(itemList.numberOfItems === agentDirs.length, `${path}: AI agent count mismatch`);
  } else if (path.startsWith("agents/")) {
    for (const type of ["WebPage", "BreadcrumbList", "SoftwareApplication"]) {
      assert(types.has(type), `${path}: missing ${type} schema`);
    }
    assert(html.includes('id="demo"'), `${path}: demo section missing`);
  } else if (path.startsWith("work/")) {
    assert(types.has("Article"), `${path}: missing Article schema`);
    assert(types.has("BreadcrumbList"), `${path}: missing BreadcrumbList schema`);
    assert(types.has("SoftwareApplication") || types.has("CreativeWork"), `${path}: missing project schema`);
    const article = graph.find((node) => node["@type"] === "Article");
    const project = graph.find((node) => ["SoftwareApplication", "CreativeWork"].includes(node["@type"]));
    /* The case study is dated by its own verification check, so the gate
       verifies the shape and that the date is real, not that every page
       carries one shared value. */
    assert(/^\d{4}-\d{2}-\d{2}$/.test(article.dateModified || ""), `${path}: Article dateModified is not a plain date`);
    assert(article.dateModified <= SITE_UPDATED, `${path}: Article dateModified is in the future`);
    assert(article.dateModified === project.dateModified, `${path}: Article and project disagree on the date`);
    assert(article.about?.["@id"] === project["@id"], `${path}: Article does not reference project`);
    assert(project.mainEntityOfPage?.["@id"] === article["@id"], `${path}: project does not reference Article`);
  } else if (path.startsWith("services/")) {
    for (const type of ["Person", "WebSite", "Service", "WebPage", "FAQPage", "BreadcrumbList"]) {
      assert(types.has(type), `${path}: missing ${type} schema`);
    }
    const page = graph.find((node) => node["@type"] === "WebPage");
    const service = graph.find((node) => node["@type"] === "Service");
    assert(page.dateModified === SITE_UPDATED, `${path}: stale WebPage dateModified`);
    assert(page.mainEntity?.["@id"] === service["@id"], `${path}: WebPage does not reference Service`);
    const faq = graph.find((node) => node["@type"] === "FAQPage");
    assert(faq.mainEntity.length === 4, `${path}: service FAQ count mismatch`);
  } else if (path === "resume/index.html") {
    for (const type of ["Person", "WebSite", "WebPage", "BreadcrumbList"]) {
      assert(types.has(type), `${path}: missing ${type} schema`);
    }
    const page = graph.find((node) => node["@type"] === "WebPage");
    assert(page.dateModified === SITE_UPDATED, `${path}: stale résumé dateModified`);
    assert(page.mainEntity?.["@id"] === `${SITE_URL}/#person`, `${path}: résumé does not reference Person`);
  } else if (path === "insights/index.html") {
    for (const type of ["Person", "WebSite", "CollectionPage", "ItemList", "BreadcrumbList"]) {
      assert(types.has(type), `${path}: missing ${type} schema`);
    }
    const collection = graph.find((node) => node["@type"] === "CollectionPage");
    const itemList = graph.find((node) => node["@type"] === "ItemList");
    assert(collection.dateModified === SITE_UPDATED, `${path}: stale collection dateModified`);
    assert(itemList.numberOfItems === insightDirs.length, `${path}: insight ItemList count mismatch`);
  } else if (path.startsWith("insights/")) {
    for (const type of ["Person", "WebSite", "Article", "BreadcrumbList"]) {
      assert(types.has(type), `${path}: missing ${type} schema`);
    }
    const article = graph.find((node) => node["@type"] === "Article");
    assert(/^\d{4}-\d{2}-\d{2}$/.test(article.datePublished || ""), `${path}: Article datePublished is not a plain date`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(article.dateModified || ""), `${path}: Article dateModified is not a plain date`);
    assert(article.datePublished <= article.dateModified, `${path}: Article dates are out of order`);
    assert(article.dateModified <= SITE_UPDATED, `${path}: Article dateModified is in the future`);
  }
}

const sitemap = await read("sitemap.xml");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert(sitemapUrls.length === htmlPaths.length, "sitemap: URL count does not match indexable HTML pages");
assert(sitemapUrls.includes(`${SITE_URL}/`), "sitemap: homepage missing");
for (const slug of projectDirs) {
  assert(sitemapUrls.includes(`${SITE_URL}/work/${slug}`), `sitemap: ${slug} missing`);
}
for (const slug of serviceDirs) {
  assert(sitemapUrls.includes(`${SITE_URL}/services/${slug}`), `sitemap: ${slug} missing`);
}
for (const route of ["resume", "insights"]) {
  assert(sitemapUrls.includes(`${SITE_URL}/${route}`), `sitemap: ${route} missing`);
}
for (const slug of insightDirs) {
  assert(sitemapUrls.includes(`${SITE_URL}/insights/${slug}`), `sitemap: insight ${slug} missing`);
}
for (const route of ["agents", ...agentDirs.map((slug) => `agents/${slug}`)]) {
  assert(sitemapUrls.includes(`${SITE_URL}/${route}`), `sitemap: ${route} missing`);
}
assert((sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length === htmlPaths.length, "sitemap: lastmod missing");

const robots = await read("robots.txt");
for (const crawler of ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "Bingbot"]) {
  assert(robots.includes(`User-agent: ${crawler}`), `robots.txt: ${crawler} missing`);
}
assert(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`), "robots.txt: sitemap declaration missing");

for (const endpoint of ["llms.txt", "llms-full.txt", "portfolio.json", "humans.txt", "sitemap.xml", "rss.xml"]) {
  await access(new URL(endpoint, dist));
}
const portfolio = JSON.parse(await read("portfolio.json"));
assert(portfolio.person.roles.includes("AI Automation Specialist"), "portfolio.json: missing AI Automation Specialist role");
await access(new URL("agent-demos/front-desk/index.html", dist));
assert(portfolio.projects.length === projectDirs.length, "portfolio.json: project count mismatch");
assert(portfolio.insights.length === insightDirs.length, "portfolio.json: insight count mismatch");
assert(portfolio.aiAgents.length === agentDirs.length, "portfolio.json: AI agent count mismatch");
assert(portfolio.expertise.length >= 8, "portfolio.json: expertise list is too thin");
assert(portfolio.lastUpdated === SITE_UPDATED, "portfolio.json: stale lastUpdated value");
assert(portfolio.site?.language === "en-PH", "portfolio.json: language missing");
for (const endpoint of ["llms.txt", "llms-full.txt", "sitemap.xml", "humans.txt", "rss.xml"]) {
  assert(
    Object.values(portfolio.site.machineReadable).includes(`${SITE_URL}/${endpoint}`),
    `portfolio.json: ${endpoint} machine-readable link missing`
  );
}
assert(portfolio.site.resume === `${SITE_URL}/resume`, "portfolio.json: résumé route missing");
assert(portfolio.site.insights === `${SITE_URL}/insights`, "portfolio.json: insights route missing");
for (const insight of portfolio.insights) {
  assert(insight.relatedWork.length > 0, `portfolio.json: ${insight.id} has no related work`);
  for (const url of insight.relatedWork) {
    assert(portfolio.projects.some((project) => project.pageUrl === url), `portfolio.json: ${insight.id} has unknown related work ${url}`);
  }
}
const frontDeskPage = await read("agents/front-desk/index.html");
assert(frontDeskPage.includes('href="/agent-demos/front-desk/index.html"'), "front desk: demo link missing");
const frontDeskDemo = await read("agent-demos/front-desk/index.html");
assert(frontDeskDemo.includes('name="robots" content="noindex, follow"'), "front desk: standalone demo should not compete with its case page");
const frontDeskScript = frontDeskDemo.match(/<script[^>]+src="\.\/([^"]+)"/)?.[1];
assert(frontDeskScript, "front desk: bundled script missing");
await access(new URL(`agent-demos/front-desk/${frontDeskScript}`, dist));

const homepage = htmlDocuments.find(([path]) => path === "index.html")[1];
for (const service of portfolio.services) {
  assert(homepage.includes(service.name), `index.html: visible service missing: ${service.name}`);
}
for (const faq of portfolio.questions) {
  assert(homepage.includes(faq.question), `index.html: visible FAQ missing: ${faq.question}`);
}
for (const insight of portfolio.insights) {
  assert(homepage.includes(insight.title), `index.html: visible insight missing: ${insight.title}`);
}

const personSchema = homepageGraph.find((node) => node["@type"] === "Person");
const types = (graph) => new Set(graph.map((node) => node["@type"]));
/* The site presents Stackwise, Den's company, selling builds and consulting. */
const business = homepageGraph.find((node) => node["@type"] === "ProfessionalService");
assert(business, "schema: homepage is missing the ProfessionalService");
/* The portfolio must not claim the company's url or logo, or search engines
   merge Stackwise with the DenForge site name. */
assert(business.name === "Stackwise", "schema: business should be Stackwise");
for (const key of ["@id", "url", "logo"]) {
  assert(String(business[key]).startsWith("https://stackwise-solutions.com/"), `schema: business ${key} should belong to Stackwise`);
}
assert(personSchema.worksFor?.["@id"] === business["@id"], "schema: Person should work for the business node");
assert(personSchema.makesOffer?.length === portfolio.services.length, "schema: Person offers do not match the visible services");
assert(business.hasOfferCatalog?.itemListElement?.length === portfolio.services.length, "schema: business catalog does not match the visible services");

/* Salaried employment after January 2025 appears only on the downloadable CV,
   never on the site, its structured data or its machine feeds. */
const publishedFiles = (await readdir(dist, { recursive: true })).filter((file) => /\.(html|txt|json|xml)$/i.test(file));
for (const file of publishedFiles) {
  const text = await read(file.replaceAll("\\", "/"));
  assert(!/artech|full-time role|open to senior/i.test(text), `${file}: current-employment or job-seeking copy found`);
}
const llms = await read("llms.txt");
for (const endpoint of ["llms-full.txt", "portfolio.json", "humans.txt", "sitemap.xml", "rss.xml"]) {
  assert(llms.includes(`${SITE_URL}/${endpoint}`), `llms.txt: ${endpoint} link missing`);
}

for (const [path, html] of htmlDocuments) {
  for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
    const route = href.split("#")[0].split("?")[0];
    if (!route || route.startsWith("/_astro/") || /\.[a-z0-9]+$/i.test(route)) continue;
    const target = route === "/" ? new URL("index.html", dist) : new URL(`${route.replace(/^\//, "")}/index.html`, dist);
    try {
      await access(target);
    } catch {
      fail(`${path}: broken internal route ${href}`);
    }
  }
}

const rss = await read("rss.xml");
assert((rss.match(/<item>/g) || []).length === insightDirs.length, "rss.xml: insight count mismatch");
for (const slug of insightDirs) {
  assert(rss.includes(`${SITE_URL}/insights/${slug}`), `rss.xml: insight ${slug} missing`);
}

console.log(`SEO QA passed: ${htmlPaths.length} indexable pages, ${projectDirs.length} case studies, ${serviceDirs.length} service pages, ${insightDirs.length} insight articles, 6 machine-readable endpoints.`);
