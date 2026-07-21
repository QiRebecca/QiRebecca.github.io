import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist", "client");

const projectSlugs = [
  "traceevolve",
  "switchboard",
  "effectguard",
  "boids-agents",
  "sage",
  "protein-ligand-binding",
  "meaning-preserving-rewriter",
];

async function htmlAt(relativePath) {
  return readFile(path.join(output, relativePath, "index.html"), "utf8");
}

function visibleText(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

async function allHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return allHtmlFiles(entryPath);
      return entry.isFile() && entry.name.endsWith(".html") ? [entryPath] : [];
    }),
  );
  return nested.flat();
}

test("exports every public route without publishing the CV", async () => {
  const routes = ["", "about", "research", "publications", "projects"];
  for (const route of routes) {
    await access(path.join(output, route, "index.html"));
  }
  for (const slug of projectSlugs) {
    await access(path.join(output, "projects", slug, "index.html"));
  }

  await assert.rejects(access(path.join(output, "assets", "pdf", "Qi_Zhang_CV.pdf")));
  await access(path.join(output, "robots.txt"));
  await access(path.join(output, "sitemap.xml"));
  await access(path.join(output, ".nojekyll"));

  const htmlFiles = await allHtmlFiles(output);
  const pages = await Promise.all(htmlFiles.map((file) => readFile(file, "utf8")));
  assert.doesNotMatch(pages.join("\n"), /Qi_Zhang_CV\.pdf|Curriculum vitae/i);
});

test("homepage communicates the research identity and contains no template content", async () => {
  const html = await htmlAt("");
  const text = visibleText(html);

  assert.match(html, /<title>Qi Zhang \| Foundation-Model Agents and AI for Scientific Discovery<\/title>/i);
  assert.match(text, /Foundation-Model Agents/);
  assert.match(text, /Four connected levels of an agent system/);
  assert.match(text, /Reliable Agent Execution/);
  assert.match(text, /AI for Bioscience and Scientific Discovery/);
  assert.doesNotMatch(text, /Your site is taking shape|Building your site|Starter Project/i);
});

test("publication statuses remain separate and explicit", async () => {
  const html = await htmlAt("publications");
  const text = visibleText(html);
  const accepted = text.indexOf("Accepted publications");
  const review = text.indexOf("Manuscripts under review");
  const preparation = text.indexOf("Work in preparation");

  assert.ok(accepted >= 0 && review > accepted && preparation > review);
  assert.match(text, /Accepted Workshop Paper/);
  assert.match(text, /Under Review/);
  assert.match(text, /In Preparation/);
  assert.match(text, /workshop papers\. They are not ICML or NeurIPS main-conference papers/);
});

test("faculty-review priorities and evidence labels remain explicit", async () => {
  const projectsText = visibleText(await htmlAt("projects"));
  const trace = projectsText.indexOf("TraceEvolve");
  const switchboard = projectsText.indexOf("Switchboard");
  const boids = projectsText.indexOf("Boids Agents");
  const bioscience = projectsText.indexOf("Protein-Ligand Binding");
  const rewriter = projectsText.indexOf("Meaning-Preserving Rewriter");

  assert.ok(trace >= 0 && switchboard > trace && boids > switchboard);
  assert.ok(bioscience > boids && rewriter > bioscience);

  const traceText = visibleText(await htmlAt("projects/traceevolve"));
  assert.match(traceText, /Submitted to NeurIPS 2026 and currently under review/);
  assert.match(traceText, /My role Research design, model training, evaluation, and analysis/);
  assert.match(traceText, /Manuscript findings/);

  const rewriterText = visibleText(await htmlAt("projects/meaning-preserving-rewriter"));
  assert.match(rewriterText, /technical experience rather than an experimental result/);
  assert.match(rewriterText, /No scientific performance claim is made from the hardware scale/);
});

test("rendered prose contains no sample copy, visible ampersands, or prohibited construction", async () => {
  const files = await allHtmlFiles(output);
  const forbidden = /lorem ipsum|your name|example publication|fake doi|template author|not only[\s\S]{0,120}but also/i;

  for (const file of files) {
    const text = visibleText(await readFile(file, "utf8"));
    assert.doesNotMatch(text, forbidden, file);
    assert.equal(text.includes("&"), false, `visible ampersand found in ${file}`);
  }
});

test("external new-tab links use safe relationship attributes", async () => {
  const files = await allHtmlFiles(output);
  for (const file of files) {
    const html = await readFile(file, "utf8");
    const newTabLinks = html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || [];
    for (const link of newTabLinks) {
      assert.match(link, /rel="[^"]*noopener[^"]*noreferrer[^"]*"/);
    }
  }
});

test("all internal page and file links resolve in the static export", async () => {
  const files = await allHtmlFiles(output);
  for (const file of files) {
    const html = await readFile(file, "utf8");
    const hrefs = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)].map((match) => match[1]);
    for (const href of hrefs) {
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const clean = href.split("#")[0].split("?")[0];
      if (!clean) continue;
      const target = clean.endsWith("/")
        ? path.join(output, clean, "index.html")
        : path.join(output, clean);
      await access(target);
    }
  }
});
