import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";

import { FupaBlock } from "@/components/home/FupaBlock";
import { Hero } from "@/components/home/Hero";
import { MatchdayBlock } from "@/components/home/MatchdayBlock";

vi.mock("@/lib/payload", () => ({ getPayloadClient: vi.fn() }));
vi.mock("@/lib/cms", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/cms")>()),
  cachedQuery: async () => ({ docs: [] }),
}));

function serveMatches(flags?: string[] | null) {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-11-28T10:00:00+01:00"));
  const match = {
    id: 14901612,
    slug: "spvgg-unterhaching-m2-sv-nord-muenchen-lerchenau-m1-261129",
    kickoff: "2026-11-29T15:30:00+01:00",
    homeTeam: { name: { full: "Haching II", middle: "Haching II" } },
    awayTeam: { slug: "sv-nord-muenchen-lerchenau-m1-2026-27", name: {} },
    homeGoal: null,
    awayGoal: null,
    flags,
  };
  vi.stubGlobal("fetch", async (url: string) =>
    url.includes("/matches?flavor=current")
      ? Response.json([match])
      : new Response(null, { status: 404 }),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe.each([
  {
    view: "Startseite",
    render: () =>
      Hero({ hero: { headlineLine1: "SV Nord", headlineLine2: "Lerchenau" } }),
  },
  { view: "Spielplan", render: MatchdayBlock },
  { view: "Fußballübersicht", render: FupaBlock },
])("$view", ({ render }) => {
  test("zeigt die abgesagte Begegnung ohne Anstoßzeit", async () => {
    serveMatches(["ticker", "cancelled"]);
    const html = renderToStaticMarkup(await render());
    expect(html).toContain("Haching II");
    expect(html).toMatch(/abgesagt/i);
    expect(html).not.toMatch(/15:30|Anstoß/);
  });

  test.each([{ flags: null }, { flags: undefined }, { flags: ["ticker"] }])(
    "zeigt die Anstoßzeit ohne Absagekennzeichen (%j)",
    async ({ flags }) => {
      serveMatches(flags);
      const html = renderToStaticMarkup(await render());
      expect(html).toContain("15:30");
      expect(html).not.toMatch(/abgesagt/i);
    },
  );
});
