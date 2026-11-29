import Link from "next/link";

import { resolveBfvTeamPhoto } from "@/lib/bfv";
import { getFupaTeamPhoto } from "@/lib/fupa";
import { teamPhotoAllowed } from "@/lib/photo-consent";
import { mediaSrc } from "@/lib/publicUploads";
import type { Person, Team } from "@/payload-types";

type Props = { team: Team };

export async function TeamCard({ team }: Props) {
  const hasBfv = Boolean(team.bfv?.teamId);
  const hasFupa = Boolean(
    team.fupa?.slug || team.fupa?.springSlug || team.fupa?.autumnSlug,
  );
  const sublabel =
    team.bfv?.spielklasse ??
    team.league ??
    (team.ageGroup ? `Altersklasse ${team.ageGroup}` : null) ??
    "Mannschaft";

  const trainerNames = (team.trainers ?? [])
    .filter((t): t is Person => typeof t === "object" && t !== null)
    .map((t) => t.name)
    .filter((n): n is string => typeof n === "string" && n.length > 0);

  // Reihenfolge: selbst hochgeladenes Foto aus dem Admin (bewusste
  // Vereinsentscheidung) vor dem aktuellen fupa-Mannschaftsfoto, das der
  // Verein dort laufend pflegt, und erst dann das BFV-Bild.
  // Fehlt die Zustimmung der Eltern, gibt es aus keiner Quelle ein Foto.
  const photoAllowed = teamPhotoAllowed(team);
  const cmsPhoto =
    photoAllowed && team.photo && typeof team.photo === "object"
      ? mediaSrc(team.photo)
      : null;
  const fupaPhoto =
    photoAllowed && team.fupa
      ? await getFupaTeamPhoto(team.fupa, new Date(), "512x288")
      : null;
  // BFV nur, wenn dahinter ein echtes Foto liegt und kein Wappen-Ausschnitt.
  const teamImage = photoAllowed
    ? (cmsPhoto ??
      fupaPhoto?.url ??
      (await resolveBfvTeamPhoto(team.bfv?.teamId)))
    : null;

  const sources = [team.ageGroup, hasBfv && "BFV", hasFupa && "FuPa"]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      href={`/fussball/${team.slug}`}
      className="group grid min-w-0 auto-cols-fr grid-flow-col items-start gap-4 border-b border-nord-line py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nord-navy"
    >
      <div className="min-w-0 wrap-anywhere">
        {sources && (
          <div className="mb-1 font-mono text-meta font-semibold uppercase tracking-[0.12em] text-nord-muted">
            {sources}
          </div>
        )}
        <h3 className="font-display text-heading font-bold leading-tight text-nord-navy group-hover:underline group-focus-visible:underline">
          {team.name}
        </h3>
        <div className="mt-1 text-body text-nord-muted">{sublabel}</div>
        {team.bfv?.partner && (
          <div className="mt-1 text-body text-nord-muted">
            SG · {team.bfv.partner.replace(/^Spielgemeinschaft\s*mit\s*/i, "")}
          </div>
        )}
        {trainerNames.length > 0 && (
          <div className="mt-1 text-body text-nord-ink">
            Trainer · {trainerNames.join(", ")}
          </div>
        )}
        {hasBfv && (
          <div className="mt-2 font-display text-body font-semibold text-nord-navy">
            Tabelle · Spielplan →
          </div>
        )}
      </div>
      {teamImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={teamImage}
          alt={`Mannschaftsfoto ${team.name}`}
          className="aspect-[auto_16/9] h-auto w-full rounded-sm"
          loading="lazy"
        />
      )}
    </Link>
  );
}
