// Run after the static build. Only reads the local export.
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = (name) => readFileSync("out/" + name, "utf8");
const html = read("index.html");
const { "@graph": graph } = JSON.parse(
  html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1],
);
const entity = (type) => graph.find((item) => item["@type"] === type);
const person = entity("Person");
assert.equal(person.name, "Max Lambert");
assert.equal(person.jobTitle, "Solutions Architect");
assert.equal(person.worksFor.name, "Lenovo");
const orgs = graph.filter((item) => item["@type"] === "Organization");
assert.equal(
  orgs.find((org) => org.name === "Lenovo").department.alternateName,
  "LETS",
);
const role = orgs.find((org) => org.name === "SquareScan").employee;
assert.equal(role.employee["@id"], person["@id"]);
assert.equal(role.roleName, "Technical Co-Founder");
assert.equal(role.endDate, "2026-04-01");
const main = html.split("<main>")[1].split("</main>")[0];
for (const [id, values] of Object.entries({
  analytics: ["11.4M", "20", "4", "~300", "19"],
  sales: ["$1.1M+", "250+", "0"],
  pitch: ["$1,900", "90 sec", "10+"],
})) {
  const chapter = main.split('id="' + id + '"')[1].split("</article>")[0];
  assert.deepEqual(
    [...chapter.matchAll(/<b>([^<]+)<\/b>/g)].map((m) => m[1]),
    values,
  );
}
assert.match(main, /Sales booked in one quarter/);
const sales = main
  .split('id="sales"')[1]
  .split("</article>")[0]
  .replace(/<[^>]+>/g, "");
assert.match(sales, /portfolio of 250\+ businesses with 0 inherited accounts/);

assert.equal(entity("ProfilePage").mainEntity["@id"], person["@id"]);
const projects = graph.filter((item) => item["@type"] === "SoftwareSourceCode");
assert.equal(projects.length, 4);
assert.ok(projects.every((project) => !project.url));
const repos = projects.filter((project) => project.codeRepository);
assert.equal(repos.length, 3);
for (const project of repos) {
  assert.ok(main.includes('href="' + project.codeRepository + '"'));
}
assert.doesNotMatch(main, /Live demo|<iframe\b/i);
assert.match(main, /Technical Co-Founder/);
assert.match(main, /less than a year/);
assert.equal(new Set(graph.map((item) => item["@id"])).size, graph.length);
for (const match of html.matchAll(/href="#([^"]+)"/g))
  assert.ok(html.includes('id="' + match[1] + '"'), match[1]);
for (const match of html.matchAll(/(?:src|href)="(\/[^"?]+)/g))
  assert.ok(existsSync("out" + decodeURIComponent(match[1])), match[1]);
assert.match(read("404.html"), /noindex/);
assert.match(read("robots.txt"), /Allow: \//);
assert.ok(existsSync("out/share.png"));
const origin = process.env.SITE_URL && new URL(process.env.SITE_URL).origin;
if (origin) {
  assert.ok(html.includes('rel="canonical" href="' + origin + '/"'));
  assert.ok(
    html.includes('property="og:image" content="' + origin + '/share.png"'),
  );
  assert.ok(
    html.includes('name="twitter:image" content="' + origin + '/share.png"'),
  );
  assert.ok(read("robots.txt").includes(origin + "/sitemap.xml"));
  assert.ok(read("sitemap.xml").includes("<loc>" + origin + "/</loc>"));
  assert.equal(person.url, origin);
} else {
  assert.doesNotMatch(html, /rel="canonical"|localhost|127\.0\.0\.1/);
  assert.doesNotMatch(read("sitemap.xml"), /<loc>/);
}
console.log("Export checks passed", origin || "(no SITE_URL configured)");
