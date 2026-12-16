import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function read(relPath) {
  return fs.readFileSync(path.resolve(relPath), "utf-8");
}

test("1. index.html targets Primary National Keywords and WebSite + Organization JSON-LD", () => {
  const html = read("index.html");

  assert.match(html, /<title>[^<]*Muslim Matrimony in India[^<]*Rishta Matrimony[^<]*<\/title>/i);
  assert.match(html, /Muslim Matrimonial Site/i);
  assert.match(html, /Muslim Marriage Bureau/i);
  assert.match(html, /Muslim Rishta/i);
  assert.match(html, /Islamic Matrimony/i);
  assert.match(html, /"@type":\s*"Organization"/);
});

test("2. Public pages use Helmet with absolute canonical URLs (no relative canonicals or missing Helmet)", () => {
  const publicPages = [
    { file: "src/pages/Index.tsx", canonical: "https://rishtamatrimony.vercel.app/" },
    { file: "src/pages/Profiles.tsx", canonical: "https://rishtamatrimony.vercel.app/profiles" },
    { file: "src/pages/Pricing.tsx", canonical: "https://rishtamatrimony.vercel.app/pricing" },
    { file: "src/pages/Register.tsx", canonical: "https://rishtamatrimony.vercel.app/register" },
    { file: "src/pages/Contact.tsx", canonical: "https://rishtamatrimony.vercel.app/contact" },
    { file: "src/pages/PrivacyPolicy.tsx", canonical: "https://rishtamatrimony.vercel.app/privacy-policy" },
    { file: "src/pages/Terms.tsx", canonical: "https://rishtamatrimony.vercel.app/terms" },
    { file: "src/pages/Blog.tsx", canonical: "https://rishtamatrimony.vercel.app/blog" },
  ];

  for (const { file, canonical } of publicPages) {
    const content = read(file);
    assert.ok(content.includes("Helmet"), `${file} must use Helmet`);
    assert.ok(
      content.includes(canonical),
      `${file} must include absolute canonical URL ${canonical}`
    );
  }

  const blogDetail = read("src/pages/BlogDetail.tsx");
  assert.ok(
    blogDetail.includes("https://rishtamatrimony.vercel.app/blog/"),
    "BlogDetail.tsx must use an absolute canonical URL"
  );
});

test("3. Private, Auth, Admin, and NotFound routes include noindex and robots.txt disallows private prefixes", () => {
  const privatePages = [
    "src/pages/AdminDashboard.tsx",
    "src/pages/Auth.tsx",
    "src/pages/MemberLogin.tsx",
    "src/pages/MemberDashboard.tsx",
    "src/pages/PremiumDashboard.tsx",
    "src/pages/NotFound.tsx",
  ];

  for (const file of privatePages) {
    const content = read(file);
    assert.match(
      content,
      /noindex/i,
      `${file} must include a noindex robots meta directive`
    );
  }

  const robots = read("public/robots.txt");
  assert.ok(robots.includes("Disallow: /admin"), "robots.txt must disallow /admin");
  assert.ok(robots.includes("Disallow: /auth"), "robots.txt must disallow /auth");
  assert.ok(robots.includes("Disallow: /member/"), "robots.txt must disallow /member/");
});

test("4. Privacy hardening: Profiles.tsx avoids select('*') and api/og-profiles.ts filters verified+live", () => {
  const profiles = read("src/pages/Profiles.tsx");
  assert.doesNotMatch(
    profiles,
    /\.from\(['"]profiles_data['"]\)\s*\.select\(['"]\*['"]\)/,
    "Profiles.tsx must not use .select('*') on profiles_data"
  );

  const ogProfiles = read("api/og-profiles.ts");
  assert.ok(
    ogProfiles.includes("verification_status=eq.verified") &&
      ogProfiles.includes("is_live=eq.true"),
    "api/og-profiles.ts must filter verification_status=eq.verified and is_live=eq.true"
  );
});

test("5. Category & all 10 City SEO landing pages exist, are routed in App.tsx, and listed in sitemap.xml", () => {
  assert.ok(fs.existsSync(path.resolve("src/data/seoLocations.ts")), "src/data/seoLocations.ts must exist");
  assert.ok(fs.existsSync(path.resolve("src/pages/SeoLandingPage.tsx")), "src/pages/SeoLandingPage.tsx must exist");

  const seoData = read("src/data/seoLocations.ts");
  const expectedCities = [
    "delhi",
    "mumbai",
    "kolkata",
    "hyderabad",
    "lucknow",
    "patna",
    "ranchi",
    "dhanbad",
    "bangalore",
    "chennai",
  ];

  const appContent = read("src/App.tsx");
  const sitemap = read("public/sitemap.xml");

  for (const city of expectedCities) {
    assert.ok(
      seoData.includes(`muslim-matrimony-${city}`),
      `seoLocations.ts must define muslim-matrimony-${city}`
    );
    assert.ok(
      appContent.includes(`/muslim-matrimony-${city}`),
      `App.tsx must route /muslim-matrimony-${city}`
    );
    assert.ok(
      sitemap.includes(`https://rishtamatrimony.vercel.app/muslim-matrimony-${city}`),
      `sitemap.xml must include /muslim-matrimony-${city}`
    );
  }

  for (const cat of ["muslim-brides", "muslim-grooms"]) {
    assert.ok(seoData.includes(cat), `seoLocations.ts must define ${cat}`);
    assert.ok(appContent.includes(`/${cat}`), `App.tsx must route /${cat}`);
    assert.ok(
      sitemap.includes(`https://rishtamatrimony.vercel.app/${cat}`),
      `sitemap.xml must include /${cat}`
    );
  }
});
