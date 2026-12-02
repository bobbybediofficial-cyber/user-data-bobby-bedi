import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { myndyDemoCoupons } from "../../content/myndy-coupons.ts";
import { projects } from "../../content/projects.ts";

test("coupon catalog contains every public availability variant", () => {
  assert.deepEqual(new Set(projects.map((project) => project.coupons.status)), new Set(["available", "coming-soon", "unavailable"]));
});

test("project coupon registry keeps centralized availability metadata", () => {
  for (const project of projects) {
    const coupon = project.coupons;
    assert.ok(coupon.category.length > 0);
    assert.ok(coupon.benefitType.length > 0);
    assert.ok(coupon.expirationLabel.length > 0);
    assert.ok(coupon.eligibilityNote.length > 0);
  }
});

test("Myndy dummy coupon registry matches the supplied reference set", () => {
  assert.equal(myndyDemoCoupons.length, 23);
  assert.ok(myndyDemoCoupons.every((coupon) => coupon.code.length > 0));
  assert.ok(myndyDemoCoupons.every((coupon) => coupon.image.startsWith("/images/coupons/")));
  assert.deepEqual(new Set(myndyDemoCoupons.map((coupon) => coupon.status)), new Set(["active", "expired"]));
});

test("every Myndy coupon reference image exists locally", async () => {
  const images = new Set(myndyDemoCoupons.map((coupon) => coupon.image));
  for (const image of images) {
    await access(path.join(process.cwd(), "public", image));
  }
});
