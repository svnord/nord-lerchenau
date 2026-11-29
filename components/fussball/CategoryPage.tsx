import Link from "next/link";

import { PageHero } from "@/components/PageHero";
import { TeamCard } from "@/components/TeamCard";
import { BFV_CLUB_URL } from "@/lib/bfv";
import { cachedQuery, collectionTag } from "@/lib/cms";
import {
  FUSSBALL_CATEGORIES,
  type FussballCategorySlug,
} from "@/lib/fussball-categories";
import { getPayloadClient } from "@/lib/payload";
import type { Person } from "@/payload-types";

export type LeadershipGroup = { role: string; names: string[] };

type LeadershipContact = { phone?: string | null; email?: string | null };

/**
 * Wessen Telefonnummer oeffentlich stehen darf. Aktuell ist keine Nummer
 * freigegeben. Eine private Handynummer wird nicht ohne ausdrueckliche
 * Freigabe veroeffentlicht. E-Mail-Adressen sind davon nicht betroffen.
 */
const PHONE_PUBLIC = new Set<string>();

type Props = {
  slug: FussballCategorySlug;
  belowIntro?: React.ReactNode;
  leadership?: LeadershipGroup[];
};

export async function CategoryPage({ slug, belowIntro, leadership }: Props) {
  const def = FUSSBALL_CATEGORIES[slug];

  const result = await cachedQuery(
    ["fussball-category-teams", slug],
    // depth 1 pulls the trainers out of people and TeamCard renders their
    // names, so a Person edit has to invalidate this too.
    [collectionTag("teams"), collectionTag("people")],
    async () => {
      const payload = await getPayloadClient();
      return payload.find({
        collection: "teams",
        where: {
          and: [
            { sport: { equals: "fussball" } },
            { category: { equals: def.category } },
          ],
        },
        sort: "order",
        limit: 100,
        depth: 1,
      });
    },
  );

  const teams = result.docs;
  const bfvCount = teams.filter((t) => t.bfv?.teamId).length;

  // Kontaktdaten der sportlichen Leitung kommen aus "2. Sport -> Personen",
  // damit der Verein Telefon und E-Mail im Admin pflegen kann, statt sie hier
  // fest zu verdrahten. Ohne passenden Personen-Eintrag bleibt es beim Namen.
  const leadershipNames = [
    ...new Set((leadership ?? []).flatMap((g) => g.names)),
  ];
  const contactByName = new Map<string, LeadershipContact>();
  if (leadershipNames.length > 0) {
    const people = await cachedQuery(
      ["fussball-category-leadership", slug, leadershipNames.join("|")],
      [collectionTag("people")],
      async () => {
        const payload = await getPayloadClient();
        return payload.find({
          collection: "people",
          // Nur Leitungsfunktionen. Ohne diesen Filter wuerde ein
          // gleichnamiger Spieler-Eintrag seine private Nummer auf eine
          // oeffentliche Seite bringen, und genau das schliesst die
          // Feldbeschreibung in People.ts aus.
          where: {
            and: [
              { name: { in: leadershipNames } },
              {
                function: {
                  in: ["vorstand", "sportleitung", "jugendleitung", "trainer"],
                },
              },
            ],
          },
          limit: 50,
          depth: 0,
        });
      },
    );
    for (const person of people.docs as Person[]) {
      contactByName.set(person.name, {
        phone: PHONE_PUBLIC.has(person.name) ? person.phone : null,
        email: person.email,
      });
    }
  }

  return (
    <>
      <PageHero eyebrow={def.eyebrow} title={def.label} lede={def.lede} />
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <section className="mb-12 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-base leading-relaxed text-nord-ink">
              {def.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={BFV_CLUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-display text-sm font-semibold text-nord-navy underline underline-offset-4 hover:decoration-2"
              >
                BFV-Vereinsprofil ↗
              </a>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-nord-muted">
                {bfvCount} {bfvCount === 1 ? "Mannschaft" : "Mannschaften"} ·
                live beim BFV gemeldet
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-nord-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-nord-gold-ink">
              Weitere Kategorien
            </div>
            <ul className="space-y-1.5 text-sm">
              {(
                Object.values(FUSSBALL_CATEGORIES) as ReadonlyArray<
                  (typeof FUSSBALL_CATEGORIES)[FussballCategorySlug]
                >
              )
                .filter((c) => c.slug !== slug)
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/fussball/${c.slug}`}
                      className="inline-flex items-center gap-2 font-display font-semibold text-nord-navy transition hover:underline hover:underline-offset-4"
                    >
                      {c.label} →
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href="/schiedsrichter"
                  className="inline-flex items-center gap-2 font-display font-semibold text-nord-navy transition hover:underline hover:underline-offset-4"
                >
                  Schiedsrichter →
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {leadership && leadership.length > 0 ? (
          <section className="mb-10">
            <div className="mb-5 flex items-baseline justify-between border-b border-nord-line pb-2">
              <h2 className="font-display text-2xl font-black tracking-tight text-nord-ink md:text-3xl">
                Sportliche Leitung
              </h2>
            </div>
            <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.map((g) => (
                <div key={g.role} className="border-b border-nord-line py-4">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-nord-gold-ink">
                    {g.role}
                  </div>
                  <ul className="mt-2 space-y-3">
                    {g.names.map((n) => (
                      <li key={`${g.role}-${n}`}>
                        <div className="font-display text-base font-semibold text-nord-ink">
                          {n}
                        </div>
                        <LeadershipContactLinks
                          contact={contactByName.get(n)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {belowIntro ?? null}

        {teams.length === 0 ? (
          <div className="border-y border-nord-line py-6 text-sm text-nord-muted">
            Aktuell keine Mannschaft in dieser Kategorie. Pflege Teams im Admin
            unter <em>Sport → Mannschaften</em>.
          </div>
        ) : (
          <section>
            <div className="mb-5 flex items-baseline justify-between border-b border-nord-line pb-2">
              <h2 className="font-display text-2xl font-black tracking-tight text-nord-ink md:text-3xl">
                Mannschaften
              </h2>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-nord-muted">
                {teams.length} {teams.length === 1 ? "Team" : "Teams"}
              </span>
            </div>
            <div className="grid gap-x-10 lg:grid-cols-2">
              {teams.map((team) => (
                <TeamCard key={team.id} team={team} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <Link
            href="/fussball"
            className="font-display text-base text-nord-muted transition hover:text-nord-ink"
          >
            ← Übersicht Fußball
          </Link>
        </div>
      </div>
    </>
  );
}

/** Telefon- und E-Mail-Links einer Person. Fehlt ein Feld im CMS oder ist die
 *  Nummer nicht freigegeben, faellt der jeweilige Link weg. */
function LeadershipContactLinks({ contact }: { contact?: LeadershipContact }) {
  const phone = contact?.phone?.trim() || null;
  const email = contact?.email?.trim() || null;
  if (!phone && !email) return null;

  return (
    <div className="flex flex-wrap gap-x-3">
      {phone ? (
        <a
          href={`tel:${phone.replace(/\s+/g, "")}`}
          className="inline-flex items-center gap-1.5 py-1 text-xs text-nord-navy underline underline-offset-4 hover:decoration-2"
        >
          <span className="uppercase tracking-[0.14em]">Tel</span>
          <span>{phone}</span>
        </a>
      ) : null}
      {email ? (
        <a
          href={`mailto:${email}`}
          className="inline-block py-1 text-xs text-nord-navy underline underline-offset-4 hover:decoration-2"
        >
          E-Mail
        </a>
      ) : null}
    </div>
  );
}
