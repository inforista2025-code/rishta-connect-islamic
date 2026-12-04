import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const MOVING_BORDER_PATH = path.resolve("src/components/ui/moving-border.tsx");
const HERO_PATH = path.resolve("src/components/HeroSection.tsx");

test("1. moving-border.tsx UI component exists and exports Button and MovingBorder", () => {
  assert.ok(
    fs.existsSync(MOVING_BORDER_PATH),
    "src/components/ui/moving-border.tsx must exist"
  );
  const content = fs.readFileSync(MOVING_BORDER_PATH, "utf-8");

  assert.match(
    content,
    /export\s+function\s+Button\b/,
    "moving-border.tsx must export Button"
  );
  assert.match(
    content,
    /export\s+const\s+MovingBorder\b|export\s+function\s+MovingBorder\b/,
    "moving-border.tsx must export MovingBorder"
  );
});

test("2. moving-border.tsx uses motion/react animation primitives (not unmounted framer-motion)", () => {
  const content = fs.readFileSync(MOVING_BORDER_PATH, "utf-8");

  assert.match(
    content,
    /from\s+["']motion\/react["']/,
    "moving-border.tsx must import from 'motion/react'"
  );
  assert.ok(
    content.includes("useAnimationFrame") &&
      content.includes("useMotionValue") &&
      content.includes("useTransform") &&
      content.includes("useMotionTemplate"),
    "moving-border.tsx must use motion/react hooks for smooth SVG path animation"
  );
  assert.ok(
    content.includes("getTotalLength") && content.includes("getPointAtLength"),
    "MovingBorder must compute SVG rect path coordinates dynamically"
  );
});

test("3. moving-border.tsx defaults or supports green radial-gradient border glow", () => {
  const content = fs.readFileSync(MOVING_BORDER_PATH, "utf-8");

  // Must NOT default to sky/blue #0ea5e9; should use green (#22c55e / #16a34a / #25D366)
  assert.doesNotMatch(
    content,
    /#0ea5e9/i,
    "moving-border.tsx should not use blue #0ea5e9; moving border must be green"
  );
  assert.match(
    content,
    /#22c55e|#16a34a|#25D366/i,
    "moving-border.tsx must use green color for the rotating border glow"
  );
});

test("4. HeroSection uses MovingBorder Button for 'Join WhatsApp Community' with green border animation", () => {
  const heroContent = fs.readFileSync(HERO_PATH, "utf-8");

  assert.match(
    heroContent,
    /import\s*\{[^}]*MovingBorderButton[^}]*\}\s*from\s*["']@\/components\/ui\/moving-border["']/,
    "HeroSection must import Button as MovingBorderButton from '@/components/ui/moving-border'"
  );

  // Ensure Join WhatsApp Community is wrapped inside MovingBorderButton
  const movingBtnMatch = heroContent.match(
    /<MovingBorderButton([\s\S]*?)<\/MovingBorderButton>/
  );
  assert.ok(
    movingBtnMatch,
    "HeroSection must render <MovingBorderButton>...</MovingBorderButton>"
  );

  const btnBlock = movingBtnMatch[0];
  assert.ok(
    btnBlock.includes("Join WhatsApp Community"),
    "MovingBorderButton must contain 'Join WhatsApp Community' label"
  );
  assert.ok(
    btnBlock.includes("handleWhatsAppClick"),
    "MovingBorderButton must preserve onClick={handleWhatsAppClick}"
  );
  assert.ok(
    btnBlock.includes('borderRadius="1.75rem"'),
    "MovingBorderButton must use borderRadius=\"1.75rem\""
  );
  assert.match(
    btnBlock,
    /#22c55e|#16a34a|#25D366|#4ade80|green/i,
    "MovingBorderButton must configure green color for the animated border"
  );
  assert.ok(
    btnBlock.includes("bg-green-500") &&
      btnBlock.includes("text-white") &&
      btnBlock.includes("hover:bg-green-600"),
    "Join WhatsApp Community button must preserve its original bg-green-500 text-white hover:bg-green-600 styling"
  );
});

test("5. HeroSection preserves 'Browse Verified Profiles' standard Button and layout", () => {
  const heroContent = fs.readFileSync(HERO_PATH, "utf-8");

  assert.ok(
    heroContent.includes("Browse Verified Profiles"),
    "HeroSection must still render 'Browse Verified Profiles' button"
  );
  assert.ok(
    heroContent.includes("lg:-mt-7"),
    "HeroSection must preserve desktop-only upward shift"
  );
});
