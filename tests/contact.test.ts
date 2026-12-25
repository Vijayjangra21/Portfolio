import { test } from "node:test";
import assert from "node:assert/strict";
import { links, phoneHref, profile } from "../src/data/profile.ts";

test("email and phone are usable as direct contact destinations", () => {
  assert.match(profile.email, /^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/);
  assert.match(phoneHref, /^tel:\+[1-9]\d{6,14}$/);
  assert.equal(phoneHref.slice(5), profile.phone.replace(/\D/g, ""));
});

test("only configured public profile links are included", () => {
  assert.ok(links.some((link) => link.label === "LinkedIn"));
  for (const link of links) {
    const url = new URL(link.href);
    assert.equal(url.protocol, "https:");
    assert.ok(!link.commercial || profile.allowCommercial);
    if (link.label === "LinkedIn") {
      assert.equal(url.hostname, "www.linkedin.com");
      assert.match(url.pathname, /^\/in\/[^/]+\/?$/);
    }
  }
});
