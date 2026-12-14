import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("mobile header has explicit compact logo and tap-safe menu without a duplicate booking button", async () => {
  const nav = await readFile("app/components/NavigationBar.tsx", "utf8");
  const logo = await readFile("app/components/Logo.tsx", "utf8");

  assert.match(nav, /h-20/);
  // Figma 2031:1130: 261px header band at 1920, scaled through --nav-h.
  assert.match(nav, /md:h-\[var\(--nav-h\)\]/);
  assert.match(nav, /h-11 w-11/);
  assert.match(logo, /h-\[42px\] w-\[88px\]/);
  assert.match(logo, /LogoCasaZii@4x\.png/);
  assert.doesNotMatch(logo, /scale-75/);
  assert.match(nav, /aria-hidden=\{!isMobileMenuOpen\}/);
  assert.match(nav, /tabIndex=\{isMobileMenuOpen \? 0 : -1\}/);
  assert.doesNotMatch(nav, /openDirectReservation|BOOKING_URL|BookNowButton|casitahomes/);
  assert.match(nav, /lastScrollY/);
  assert.match(nav, /scrollDirection|isHeaderVisible/);
  assert.match(nav, /transition-transform/);
  assert.match(nav, /scrollThreshold = 5/);
  assert.match(nav, /currentScrollY <= 0/);
  assert.match(nav, /duration-\[350ms\]/);
  assert.match(nav, /ease-\[ease\]/);
  assert.match(nav, /-translate-y-full/);
});
