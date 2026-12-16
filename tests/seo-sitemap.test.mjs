import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const SITEMAP_PATH = path.resolve("public/sitemap.xml");
const ROBOTS_PATH = path.resolve("public/robots.txt");

test("1. public/sitemap.xml exists and is valid XML with primary routes", () => {
  assert.ok(fs.existsSync(SITEMAP_PATH), "public/sitemap.xml must exist");
  const xml = fs.readFileSync(SITEMAP_PATH, "utf-8");

  assert.ok(xml.includes("<urlset"), "sitemap.xml must contain <urlset>");
  assert.ok(
    xml.includes("https://rishtamatrimony.vercel.app/"),
    "sitemap.xml must include homepage URL"
  );
  assert.ok(
    xml.includes("https://rishtamatrimony.vercel.app/profiles"),
    "sitemap.xml must include /profiles"
  );
  assert.ok(
    xml.includes("https://rishtamatrimony.vercel.app/pricing"),
    "sitemap.xml must include /pricing"
  );
  assert.ok(
    xml.includes("https://rishtamatrimony.vercel.app/register"),
    "sitemap.xml must include /register"
  );
  assert.ok(
    xml.includes("https://rishtamatrimony.vercel.app/contact"),
    "sitemap.xml must include /contact"
  );
  assert.ok(
    xml.includes("https://rishtamatrimony.vercel.app/about-us"),
    "sitemap.xml must include /about-us"
  );
});

test("2. public/robots.txt references sitemap.xml", () => {
  const robots = fs.readFileSync(ROBOTS_PATH, "utf-8");
  assert.ok(
    robots.includes("Sitemap: https://rishtamatrimony.vercel.app/sitemap.xml"),
    "robots.txt must declare Sitemap: https://rishtamatrimony.vercel.app/sitemap.xml"
  );
});
