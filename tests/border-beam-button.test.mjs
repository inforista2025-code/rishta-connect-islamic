import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const PKG_PATH = path.resolve("package.json");
const BORDER_BEAM_PATH = path.resolve("src/components/ui/border-beam.tsx");
const HERO_PATH = path.resolve("src/components/HeroSection.tsx");

test("1. border-beam package is installed in package.json", () => {
  const pkg = JSON.parse(fs.readFileSync(PKG_PATH, "utf-8"));
  assert.ok(
    pkg.dependencies && pkg.dependencies["border-beam"],
    "package.json must include 'border-beam' dependency"
  );
});

test("2. src/components/ui/border-beam.tsx exists and re-exports BorderBeam", () => {
  assert.ok(
    fs.existsSync(BORDER_BEAM_PATH),
    "src/components/ui/border-beam.tsx must exist"
  );
  const content = fs.readFileSync(BORDER_BEAM_PATH, "utf-8");
  assert.match(
    content,
    /from\s+["']border-beam["']/,
    "border-beam.tsx must import from 'border-beam'"
  );
  assert.match(
    content,
    /export\s*\{[^}]*BorderBeam[^}]*\}/,
    "border-beam.tsx must export BorderBeam"
  );
});

test("3. HeroSection wraps 'Browse Verified Profiles' Button in BorderBeam without changing button color or icon", () => {
  const heroContent = fs.readFileSync(HERO_PATH, "utf-8");

  assert.match(
    heroContent,
    /import\s*\{[^}]*BorderBeam[^}]*\}\s*from\s*["']@\/components\/ui\/border-beam["']/,
    "HeroSection must import BorderBeam from '@/components/ui/border-beam'"
  );

  const beamMatch = heroContent.match(/<BorderBeam([\s\S]*?)<\/BorderBeam>/);
  assert.ok(beamMatch, "HeroSection must render <BorderBeam>...</BorderBeam>");

  const beamBlock = beamMatch[0];
  assert.ok(
    beamBlock.includes("Browse Verified Profiles"),
    "BorderBeam must wrap the 'Browse Verified Profiles' button"
  );
  assert.ok(
    beamBlock.includes("<Users className=\"w-5 h-5\" />"),
    "Browse Verified Profiles button must keep its original <Users className=\"w-5 h-5\" /> icon"
  );
  assert.ok(
    beamBlock.includes('className="w-full sm:w-auto h-12 rounded-full cursor-pointer"'),
    "Browse Verified Profiles button must keep its original className and color"
  );
  assert.ok(
    beamBlock.includes("navigate('/profiles')"),
    "Browse Verified Profiles button must keep its navigate('/profiles') onClick handler"
  );
  assert.doesNotMatch(
    beamBlock,
    /variant=/,
    "Browse Verified Profiles button must keep its default variant (no variant override)"
  );
});
