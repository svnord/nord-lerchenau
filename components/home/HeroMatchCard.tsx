import Link from "next/link";

import { ClubLogo } from "@/components/ClubLogo";
import type { FupaTeamRef } from "@/lib/fupa";

type Props = {
  cancelled: boolean;
  opponent: FupaTeamRef | null;
  opponentCrest: string | null;
  kickoffTime: string;
  compLabel: string;
  matchDateLine: string;
  matchUrl?: string | null;
};

export function HeroMatchCard({
  cancelled,
  opponent,
  opponentCrest,
  kickoffTime,
  compLabel,
  matchDateLine,
  matchUrl,
}: Props) {
  return (
    <div className="w-full self-center rounded-[10px] border border-white/20 bg-nord-navy/90 p-6">
      <div className="flex items-center justify-between">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
          Nächstes Spiel
        </div>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-nord-gold">
          {compLabel}
        </span>
      </div>

      <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
        {matchDateLine}
      </div>

      {opponent ? (
        <>
          <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
            <div className="flex flex-col items-center gap-2">
              <ClubLogo
                size={52}
                className="drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
              />
              <div className="text-center font-display text-[14px] font-extrabold leading-tight sm:text-[16px]">
                SV Nord
                <br />
                Lerchenau
              </div>
            </div>
            <div className="font-display text-[36px] font-black leading-none text-nord-gold drop-shadow-[0_6px_18px_rgba(200,169,106,0.35)] sm:text-[44px]">
              vs
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center overflow-hidden rounded-md bg-white/95 p-1.5 shadow-lg sm:size-14">
                {opponentCrest ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={opponentCrest}
                    alt={`Wappen ${opponent.name.full}`}
                    className="size-full object-contain"
                  />
                ) : (
                  <span className="font-display text-[14px] font-black text-nord-navy sm:text-[16px]">
                    {opponent.name.short}
                  </span>
                )}
              </div>
              <div className="line-clamp-2 text-center font-display text-[14px] font-extrabold leading-tight sm:text-[16px]">
                {opponent.name.full}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                {cancelled ? "Spielstatus" : "Anstoß"}
              </div>
              <div className="font-display text-[28px] font-black leading-none text-nord-gold">
                {cancelled ? "Abgesagt" : kickoffTime}
              </div>
            </div>
            {matchUrl ? (
              <a
                href={matchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-display text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 hover:text-nord-gold"
              >
                Spielinfo ↗
              </a>
            ) : (
              <Link
                href="/fussball"
                className="inline-flex min-h-11 items-center font-display text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 hover:text-nord-gold"
              >
                Spielinfo →
              </Link>
            )}
          </div>
        </>
      ) : (
        <div className="mt-5 border-t border-white/15 pt-4 text-sm text-white/70">
          Aktuell kein Spiel angesetzt.
        </div>
      )}
    </div>
  );
}
