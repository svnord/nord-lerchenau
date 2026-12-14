import { expect, test, type Page } from "@playwright/test";

const torwart = "/fussball/torwart";

async function expectTorwartPage(page: Page) {
  await expect(page).toHaveURL((url) => url.pathname === torwart);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Torwarttraining",
      exact: true,
    }),
  ).toBeVisible();
}

for (const source of ["/fussball", "/verein/jugendkonzept"]) {
  test(`Torwarttraining is reachable from ${source}`, async ({ page }) => {
    await page.goto(source);
    // The page may also have an in-page jump link called "Torwart" (#torwart),
    // so match the link to the goalkeeper page by its target.
    await page.locator(`main a[href="${torwart}"]`).first().click();
    await expectTorwartPage(page);
  });
}

test("Torwarttraining is reachable through the football menu", async ({
  page,
  viewport,
}) => {
  await page.goto("/");
  const mobile = viewport!.width < 768;
  const menu = mobile ? page.getByRole("dialog") : page.locator("header");
  if (mobile) await page.getByRole("button", { name: "Menü öffnen" }).click();
  for (const name of ["Abteilungen", "Fußball"]) {
    if (mobile) {
      await menu
        .getByRole("button", { name: name + " aufklappen", exact: true })
        .click();
    } else {
      await menu.getByRole("link", { name, exact: true }).hover();
    }
  }
  await menu
    .getByRole("link", { name: "Torwarttraining", exact: true })
    .click();
  await expectTorwartPage(page);
});

test("links from the training page lead to the advertised pages", async ({
  page,
}) => {
  for (const [name, path, heading] of [
    ["Schutzkonzept", "/verein/jugendschutz", "Kinder- & Jugendschutz"],
    ["Kontaktformular", "/kontakt", "Schreib uns."],
    ["Junioren", "/fussball/junioren", "Junioren"],
    ["Jugendkonzept", "/verein/jugendkonzept", "Jugendkonzept"],
  ]) {
    await page.goto(torwart);
    await page.locator("main").getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === path);
    await expect(
      page.getByRole("heading", { level: 1, name: heading, exact: true }),
    ).toBeVisible();
  }
});

test("the sitemap includes the training page", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBeTruthy();
  expect(await response.text()).toMatch(
    /<loc>https?:\/\/[^/<]+\/fussball\/torwart<\/loc>/,
  );
});
