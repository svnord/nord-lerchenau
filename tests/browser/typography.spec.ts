import { readdirSync } from "node:fs";

import { expect, test, type Page } from "@playwright/test";

const examples: Record<string, string> = {
  "/fussball/[team]": "/fussball/typografie-test",
  "/news/[slug]": "/news/typografie-test",
};

const routes = readdirSync("app/(frontend)", {
  recursive: true,
  encoding: "utf8",
})
  .filter((file) => /(^|\/)page\.[jt]sx?$/.test(file))
  .map((file) => "/" + file.replace(/(^|\/)page\.[jt]sx?$/, ""))
  .map((route) => {
    if (!route.includes("[")) return route;
    if (!examples[route]) throw new Error(`Add a browser fixture for ${route}`);
    return examples[route];
  });

const mobileSizes = [12, 16, 26, 36];
const desktopSizes = [12, 16, 30, 80];

async function unexpectedSizes(page: Page, allowed: number[]) {
  return page.locator("body").evaluate((body, sizes) => {
    const errors = new Set<string>();
    function check(el: Element, pseudo?: string) {
      const style = getComputedStyle(el, pseudo);
      if (!sizes.includes(parseFloat(style.fontSize))) {
        errors.add(
          `${style.fontSize} on ${el.tagName}${pseudo ?? ""}: ${el.textContent?.trim().slice(0, 55)}`,
        );
      }
    }
    for (const el of body.querySelectorAll("*")) {
      if (
        el.closest("script, style, noscript, nextjs-portal") ||
        !el.checkVisibility()
      )
        continue;
      if (
        [...el.childNodes].some(
          (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim(),
        ) ||
        el.matches("input, select, textarea")
      )
        check(el);
      if (el.matches("[placeholder]")) check(el, "::placeholder");
      for (const pseudo of ["::before", "::after"]) {
        const content = getComputedStyle(el, pseudo).content;
        if (!["none", "normal", '""'].includes(content)) check(el, pseudo);
      }
    }
    return [...errors];
  }, allowed);
}

for (const route of routes) {
  test(`public text uses the shared scale on ${route}`, async ({
    page,
    viewport,
  }) => {
    const mobile = viewport!.width < 768;
    const allowed = mobile ? mobileSizes : desktopSizes;
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    const title = page.locator("main h1").first();
    await expect(title).toBeVisible();
    await expect(
      page.getByText("404 · Seite nicht gefunden", { exact: true }),
    ).toHaveCount(0);
    await expect(title).toHaveCSS("font-size", mobile ? "36px" : "80px");
    await page.evaluate(() => document.fonts.ready);
    expect(await unexpectedSizes(page, allowed)).toEqual([]);
  });
}

test("the homepage uses each size for its intended role", async ({
  page,
  viewport,
}) => {
  const [meta, body, heading, title] =
    viewport!.width < 768 ? mobileSizes : desktopSizes;
  await page.goto("/");
  const hero = page.locator("main section").first();
  await expect(hero.getByText("Gegründet", { exact: true })).toHaveCSS(
    "font-size",
    `${meta}px`,
  );
  await expect(hero.getByText("1947", { exact: true })).toHaveCSS(
    "font-size",
    `${heading}px`,
  );
  await expect(hero.locator("p").last()).toHaveCSS("font-size", `${body}px`);
  await expect(hero.getByRole("heading", { level: 1 })).toHaveCSS(
    "font-size",
    `${title}px`,
  );
});

test("the shared navigation and assistant use the scale when opened", async ({
  page,
  viewport,
}) => {
  const mobile = viewport!.width < 768;
  const allowed = mobile ? mobileSizes : desktopSizes;
  await page.goto("/verein/jugendschutz");
  if (mobile) {
    await page.getByRole("button", { name: "Menü öffnen" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    expect(await unexpectedSizes(page, allowed)).toEqual([]);
    await page.getByRole("button", { name: "Menü schließen" }).click();
  } else {
    await page
      .locator("header")
      .getByRole("link", { name: "Verein", exact: true })
      .hover();
    await expect(
      page
        .locator("header")
        .getByRole("link", { name: "Vorstand", exact: true }),
    ).toBeVisible();
    expect(await unexpectedSizes(page, allowed)).toEqual([]);
  }
  await page.getByRole("button", { name: "Nord-Assistent öffnen" }).click();
  await expect(page.getByPlaceholder("Frag den Verein…")).toBeVisible();
  expect(await unexpectedSizes(page, allowed)).toEqual([]);
});
