import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { accessCallToAction, accessContact, promotionMessage } from "../../content/access.ts";

test("promotional contact content uses the current centralized details", () => {
  assert.equal(accessContact.email, "abdur258rahman258@gmail.com");
  assert.equal(accessContact.phone, "+1 (208) 823-5004");
  assert.equal(accessContact.phoneHref, "tel:+12088235004");
  assert.match(promotionMessage, /receive data for 300k\+ users/i);
  assert.match(promotionMessage, /pay me \$250/i);
  assert.equal(accessCallToAction.href, `mailto:${accessContact.email}`);
});

test("the previous email address is absent from application source", async () => {
  const roots = ["app", "components", "content"];
  const files = (
    await Promise.all(
      roots.map(async (root) => {
        const rootPath = path.join(process.cwd(), root);
        const entries = await readdir(rootPath, { recursive: true });
        return entries
          .filter((entry) => /\.tsx?$/.test(entry))
          .map((entry) => path.join(rootPath, entry));
      }),
    )
  ).flat();
  const sources = await Promise.all(files.map((file) => readFile(file, "utf8")));

  assert.equal(sources.some((source) => source.includes("bobbybediofficial@gmail.com")), false);
});
