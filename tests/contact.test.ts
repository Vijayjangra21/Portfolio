import { test } from "node:test";
import assert from "node:assert/strict";
import { phoneHref, profile } from "../src/data/profile.ts";

test("email and phone are usable as direct contact destinations", () => {
  assert.match(profile.email, /^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/);
  assert.match(phoneHref, /^tel:\+[1-9]\d{6,14}$/);
  assert.equal(phoneHref.slice(5), profile.phone.replace(/\D/g, ""));
});

test("LinkedIn points to a public HTTPS profile", () => {
  const url = new URL(profile.linkedin);
  assert.equal(url.origin, "https://www.linkedin.com");
  assert.match(url.pathname, /^\/in\/[^/]+\/?$/);
});
