import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { projects } from "../../content/projects.ts";
import { getSourcePreview, sourcePreviews } from "../../content/source-previews.ts";
import { highlightSnippet } from "../../lib/source-preview/highlight.ts";

const forbiddenPathPattern = /(^|\/)(\.env|secrets?|credentials?|private|repository)(\.|\/|$)/i;
const forbiddenContentPattern = /(api[_-]?key|client[_-]?secret|private[_-]?key|password\s*=|bearer\s+[a-z0-9])/i;

test("source preview registry matches project metadata and remains curated", () => {
  for (const project of projects) {
    const preview = getSourcePreview(project.slug);
    assert.equal(preview.projectSlug, project.slug);
    assert.equal(preview.isCompleteSource, false);
    assert.equal(preview.files.length, project.sourceCode.previewFileCount);

    for (const file of preview.files) {
      assert.equal(forbiddenPathPattern.test(file.path), false);
      assert.equal(forbiddenContentPattern.test(file.code), false);
      assert.ok(file.code.split("\n").length <= 20, `${file.path} must remain a short snippet`);
    }
  }
});

test("source preview lookup falls back safely and Myndy uses ai-employee-fr excerpts", () => {
  assert.equal(getSourcePreview("unknown").projectSlug, "red-spectrum");
  assert.equal(sourcePreviews.myndy.files.length, 5);
  assert.ok(
    sourcePreviews.myndy.files.every((file) =>
      file.path.startsWith("ai-employee-fr/src/"),
    ),
  );
});

test("minimal highlighter preserves the exact source text", () => {
  const file = sourcePreviews.factiiv.files[0];
  const reconstructed = highlightSnippet(file.code, file.language)
    .map((line) => line.tokens.map((token) => token.value).join(""))
    .join("\n");

  assert.equal(reconstructed, file.code);
});

test("public assets contain no source packages or environment files", async () => {
  const publicRoot = path.join(process.cwd(), "public");
  const entries = await readdir(publicRoot, { recursive: true });
  const forbiddenAsset = entries.find((entry) => /(?:\.env|\.zip|\.tar|\.gz|\.tsx?|\.jsx?)$/i.test(entry));

  assert.equal(forbiddenAsset, undefined);
});
