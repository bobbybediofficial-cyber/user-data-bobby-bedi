import assert from "node:assert/strict";
import test from "node:test";
import { whyThisContent } from "../../content/pages.ts";

test("why-this placeholder content covers the complete editorial structure", () => {
  assert.equal(whyThisContent.isPlaceholder, true);
  assert.equal(whyThisContent.chapters.length, 5);
  assert.equal(whyThisContent.principles.length, 4);
  assert.equal(whyThisContent.roadmap.length, 3);
  assert.ok(whyThisContent.chapters.every((chapter) => chapter.paragraphs.length >= 2));
});

test("why-this content documents the required public boundaries", () => {
  const text = JSON.stringify(whyThisContent).toLowerCase();
  for (const term of ["dataset", "authorized", "source", "database", "coupon", "privacy", "request", "payment"]) {
    assert.ok(text.includes(term), `expected editorial content to cover ${term}`);
  }
});
