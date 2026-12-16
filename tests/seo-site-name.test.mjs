import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const INDEX_HTML_PATH = path.resolve("index.html");
const ABOUT_PATH = path.resolve("src/pages/AboutUs.tsx");

test("1. index.html defines Google WebSite JSON-LD structured data for 'Rishta Matrimony' site name", () => {
  const html = fs.readFileSync(INDEX_HTML_PATH, "utf-8");

  const ldMatch = html.match(
    /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/
  );
  assert.ok(ldMatch, "index.html must include a JSON-LD structured data script");

  const data = JSON.parse(ldMatch[1].trim());
  assert.equal(data["@context"], "https://schema.org");
  assert.equal(data["@type"], "WebSite");
  assert.equal(data.name, "Rishta Matrimony");
  assert.equal(data.url, "https://rishtamatrimony.vercel.app/");
});

test("2. index.html includes application-name and Index.tsx sets single homepage canonical URL", () => {
  const html = fs.readFileSync(INDEX_HTML_PATH, "utf-8");
  const indexPage = fs.readFileSync(path.resolve("src/pages/Index.tsx"), "utf-8");

  assert.doesNotMatch(
    html,
    /<link\s+rel=["']canonical["']/,
    "index.html must not hardcode canonical so inner routes do not get duplicate canonical tags"
  );
  assert.match(
    indexPage,
    /https:\/\/rishtamatrimony\.vercel\.app\//,
    "Index.tsx must define canonical link to https://rishtamatrimony.vercel.app/"
  );
  assert.match(
    html,
    /<meta\s+name=["']application-name["']\s+content=["']Rishta Matrimony["']\s*\/?>/,
    "index.html must define application-name meta tag as 'Rishta Matrimony'"
  );
});

test("3. AboutUs.tsx sets distinct Helmet title and canonical URL so it does not duplicate homepage title", () => {
  const content = fs.readFileSync(ABOUT_PATH, "utf-8");

  assert.match(
    content,
    /from\s+["']react-helmet-async["']/,
    "AboutUs.tsx must import Helmet from react-helmet-async"
  );
  assert.ok(
    content.includes("<title>About Us - Rishta Matrimony</title>"),
    "AboutUs.tsx must set distinct page title 'About Us - Rishta Matrimony'"
  );
  assert.ok(
    content.includes('href="https://rishtamatrimony.vercel.app/about-us"'),
    "AboutUs.tsx must set canonical link to /about-us"
  );
});
