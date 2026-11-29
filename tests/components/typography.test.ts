import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

test("the public theme defines four type roles", () => {
  const css = readFileSync("app/globals.css", "utf8");
  const roles = new Set(
    [...css.matchAll(/--text-([\w-]+)\s*:/g)].map((match) => match[1]),
  );
  expect([...roles].sort()).toEqual(["body", "heading", "meta", "title"]);
});

// Also cover conditional content which may have no records in the CI database.
test("public components choose font sizes from the shared scale", () => {
  const legacyUtility = /\btext-(?:xs|sm|base|lg|(?:\d+)?xl)\b/;
  const arbitrarySize =
    /\btext-\[(?:length:|(?:clamp|min|max|calc)\(|[.\d]+(?:px|rem|em|%|vw)\])/;
  const sizeDeclaration = /\bfont-size\s*:\s*([^;!}]+)/g;
  const sharedSize = /^(?:inherit|var\(--text-(?:meta|body|heading|title)\))$/;
  const files = ["app/globals.css"];
  for (const root of ["app/(frontend)", "components"]) {
    for (const file of readdirSync(root, {
      recursive: true,
      encoding: "utf8",
    })) {
      if (/\.(?:tsx|jsx|css)$/.test(file) && file !== "opengraph-image.tsx") {
        files.push(join(root, file));
      }
    }
  }
  const violations = files.flatMap((file) =>
    readFileSync(file, "utf8")
      .split("\n")
      .flatMap((line, index) => {
        const customCSS = [...line.matchAll(sizeDeclaration)].some(
          ([, value]) => !sharedSize.test(value.trim()),
        );
        const invalid =
          customCSS ||
          legacyUtility.test(line) ||
          arbitrarySize.test(line) ||
          /\bfontSize\s*[:=]/.test(line);
        return invalid ? [`${file}:${index + 1} ${line.trim()}`] : [];
      }),
  );
  expect(violations).toEqual([]);
});
