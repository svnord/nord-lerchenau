import Image from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode, SVGProps } from "react";
import {
  GiGoalKeeper,
  GiSoccerBall,
  GiSoccerKick,
  GiWhistle,
} from "react-icons/gi";
import {
  LuActivity,
  LuArrowDown,
  LuArrowLeftRight,
  LuAward,
  LuCalendarCheck,
  LuClock,
  LuDumbbell,
  LuFootprints,
  LuGraduationCap,
  LuHand,
  LuHandshake,
  LuHeart,
  LuHeartHandshake,
  LuHouse,
  LuLeaf,
  LuLightbulb,
  LuListTree,
  LuMapPin,
  LuMegaphone,
  LuMessageCircle,
  LuMessagesSquare,
  LuPartyPopper,
  LuRepeat,
  LuRocket,
  LuRoute,
  LuShieldCheck,
  LuShuffle,
  LuSmile,
  LuSparkles,
  LuSprout,
  LuThumbsUp,
  LuTimer,
  LuTrophy,
  LuUserPlus,
  LuUsers,
  LuUsersRound,
} from "react-icons/lu";

import { PageHero } from "@/components/PageHero";
import { cachedQuery, collectionTag } from "@/lib/cms";
import { getPayloadClient } from "@/lib/payload";

export const metadata = {
  title: "Jugendkonzept · Verein",
  description:
    "So arbeiten wir mit Kindern und Jugendlichen: Leitbild, Spielidee, Trainingsidee, Altersstufen, Trainer, Werte für Spieler, Trainer und Eltern, Weg nach oben und Mädchenfußball.",
  alternates: { canonical: "/verein/jugendkonzept" },
};

const JUGEND_CATEGORIES = new Set<string>([
  "junioren",
  "juniorinnen",
  "bambini",
]);

const BFV_URL = "https://www.bfv.de";
const BFV_TRAINER_URL =
  "https://www.bfv.de/bildung-und-foerderung/trainerausbildung/uebersicht-trainerausbildung-beim-bfv";
const BFV_TRAINER_C_URL =
  "https://www.bfv.de/bildung-und-foerderung/trainerausbildung/trainer-c";
const DFB_TRAININGSPHILOSOPHIE_URL =
  "https://www.dfb.de/mehr-fussball/dfb-akademie/trainingsphilosophie-deutschland";
const DFB_SPIELFORMEN_URL =
  "https://www.dfb.de/news/spielformen-fuer-kinder-und-jugendtraining";
const DFB_KINDERFUSSBALL_URL =
  "https://www.dfb.de/mehr-fussball/kinderfussball-irrtuemer";

type Stage = { name: string; age: string; focus: string };

// Altersklassen laut Jugendordnung des BFV (Stichtag 1. Januar), Spielformen
// im Kinderfußball nach den Vorgaben von DFB und BFV.
const STAGES: Stage[] = [
  {
    name: "Bambini (G-Junioren)",
    age: "bis U7",
    focus:
      "Bewegung, Ball am Fuß, Spaß in der Gruppe. 2 gegen 2 oder 3 gegen 3, ohne Torwart.",
  },
  {
    name: "F-Junioren",
    age: "U8, U9",
    focus:
      "Dribbling, Eins-gegen-eins, Torabschluss. 3 gegen 3 oder 5 gegen 5.",
  },
  {
    name: "E-Junioren",
    age: "U10, U11",
    focus:
      "Passspiel, Zusammenspiel, erste Positionen. 5 gegen 5 oder 7 gegen 7.",
  },
  {
    name: "D-Junioren",
    age: "U12, U13",
    focus:
      "Technik unter Druck, Spielverständnis, Positionsspiel, erste Athletik.",
  },
  {
    name: "C-Junioren",
    age: "U14, U15",
    focus: "Taktik, Spielsysteme, Athletik, Verantwortung im Team.",
  },
  {
    name: "B- und A-Junioren",
    age: "U16 bis U19",
    focus: "Leistung, Wettkampfhärte, Übergang zu den Herren.",
  },
];

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const VALUES: { title: string; text: string; icon: Icon }[] = [
  {
    title: "Spaß",
    icon: LuSmile,
    text: "Viele Ballkontakte, kleine Gruppen, spielerisches Training. Im Kinderfußball spielt jedes Kind.",
  },
  {
    title: "Fairness",
    icon: LuHandshake,
    text: "Handschlag vor und nach dem Spiel, Respekt vor Gegnern, Schiedsrichtern und Mitspielern. Unsere Trainer gehen voran.",
  },
  {
    title: "Gemeinschaft",
    icon: LuUsers,
    text: "Mannschaftsabende, Vereinsfeste und Ältere, die Jüngeren helfen.",
  },
];

type Idea = { title: string; text: string; icon: Icon };

// Wie wir in Spielen und Turnieren auftreten.
const SPIELIDEE: Idea[] = [
  {
    title: "Gewinnen wollen, verlieren können",
    icon: LuTrophy,
    text: "Wir wollen jedes Spiel gewinnen. Ausbildung und Entwicklung haben aber Vorrang vor dem Ergebnis. Eine Niederlage ist kein Drama, sondern zeigt, woran wir als Nächstes arbeiten.",
  },
  {
    title: "Faire Einsatzzeiten",
    icon: LuTimer,
    text: "Wer zuverlässig trainiert, spielt. Im Kinderfußball bekommt jedes Kind gleich viel Spielzeit, und wir wechseln so, dass alle drankommen.",
  },
  {
    title: "Wechselnde Positionen",
    icon: LuShuffle,
    text: "Welche Position zu einem Kind passt, zeigt sich oft erst spät. In den jüngeren Jahrgängen probieren die Kinder deshalb verschiedene Positionen aus, auch im Tor.",
  },
  {
    title: "Mut zum Ausprobieren",
    icon: LuSparkles,
    text: "Was im Training geübt wurde, soll im Spiel vorkommen, auch ein Dribbling oder ein Trick. Fehler gehören dazu. Die Trainer helfen mit Tipps statt mit Kritik.",
  },
  {
    title: "Zeit zum Wachsen",
    icon: LuSprout,
    text: "Kinder entwickeln sich unterschiedlich schnell. Wer körperlich später dran ist, bekommt Geduld und Spielzeit und wird nicht früh aussortiert.",
  },
  {
    title: "Einsatz am Ball",
    icon: GiSoccerBall,
    text: "Wir wollen den Ball haben und kämpfen darum, wenn wir ihn verloren haben. Einsatz und Laufbereitschaft kann jedes Kind zeigen, egal wie spielstark es ist.",
  },
];

// Wie wir im Training ausbilden.
const TRAININGSIDEE: Idea[] = [
  {
    title: "Technik als Grundlage",
    icon: LuFootprints,
    text: "Dribbling, Ballannahme, Passen und Schuss stehen in jedem Alter im Mittelpunkt, mit beiden Füßen. Wer den Ball sicher beherrscht, spielt ruhiger und mutiger.",
  },
  {
    title: "Viele Ballkontakte",
    icon: GiSoccerKick,
    text: "Kleine Gruppen und genug Bälle, damit jedes Kind in jeder Einheit oft am Ball ist.",
  },
  {
    title: "In Bewegung bleiben",
    icon: LuActivity,
    text: "Wir bauen Übungen so auf, dass niemand lange in der Schlange steht. Wartezeit ist verlorene Trainingszeit.",
  },
  {
    title: "Wiederholen",
    icon: LuRepeat,
    text: "Was oft geübt wird, sitzt im Spiel. Wir wiederholen die Grundtechniken regelmäßig und machen sie nach und nach schwerer.",
  },
  {
    title: "Loben und verbessern",
    icon: LuThumbsUp,
    text: "Wir loben Einsatz und Fortschritte und geben konkrete Tipps. Fehler sind ein normaler Teil des Lernens.",
  },
  {
    title: "Altersgerecht und vielseitig",
    icon: LuDumbbell,
    text: "Mit dem Alter kommen Athletik, Taktik und Spielverständnis dazu. Unsere Athletiktrainerin unterstützt die Mannschaften und berät die Trainer.",
  },
];

type ValuePoint = { icon: Icon; text: string };

type ValueGroup = {
  title: string;
  lead: string;
  points: ValuePoint[];
  header: string;
  icon: Icon;
};

const WERTE: ValueGroup[] = [
  {
    title: "Spieler",
    header: "bg-nord-navy text-white",
    icon: GiSoccerBall,
    lead: "Unsere Spieler zeigen, dass Fußball Spaß macht. Sie …",
    points: [
      {
        icon: LuHandshake,
        text: "sind fair und respektvoll gegenüber Mitspielern, Gegnern, Trainern und Schiedsrichtern.",
      },
      {
        icon: LuHand,
        text: "begrüßen und verabschieden sich mit Handschlag und sagen Bitte und Danke.",
      },
      {
        icon: LuClock,
        text: "sind pünktlich und zuverlässig und melden sich ab, wenn sie nicht kommen können.",
      },
      {
        icon: LuHouse,
        text: "gehen sorgsam mit eigenem und fremdem Eigentum und mit unserer Anlage um.",
      },
      {
        icon: LuUsers,
        text: "helfen sich gegenseitig, die Älteren unterstützen die Jüngeren.",
      },
      {
        icon: LuRocket,
        text: "geben ihr Bestes und sehen Fehler und Niederlagen als Chance zu lernen.",
      },
    ],
  },
  {
    title: "Trainer",
    header: "bg-nord-gold text-nord-navy",
    icon: GiWhistle,
    lead: "Unsere Trainer leben die Werte des Vereins vor. Sie …",
    points: [
      {
        icon: LuMessageCircle,
        text: "gehen mit Handschlag und klarer Sprache voran, ohne Schimpfwörter.",
      },
      { icon: LuLeaf, text: "bleiben auch in Stresssituationen ruhig." },
      {
        icon: LuSprout,
        text: "stellen die Entwicklung der Kinder vor das Ergebnis.",
      },
      {
        icon: LuLightbulb,
        text: "geben Tipps statt Kritik und loben den Einsatz.",
      },
      { icon: LuClock, text: "sind pünktlich und verlässlich." },
      {
        icon: LuMessagesSquare,
        text: "suchen das Gespräch mit Kindern und Eltern, bevor aus einem Missverständnis ein Problem wird.",
      },
    ],
  },
  {
    title: "Eltern",
    header: "bg-nord-sky text-nord-navy",
    icon: LuUsersRound,
    lead: "Eltern sind Vorbilder für ihre Kinder. Sie …",
    points: [
      {
        icon: LuMegaphone,
        text: "feuern alle Kinder an und loben den Einsatz, auch nach einer Niederlage.",
      },
      {
        icon: LuArrowLeftRight,
        text: "halten Abstand zum Spielfeld und geben keine Anweisungen vom Rand.",
      },
      {
        icon: GiWhistle,
        text: "bleiben respektvoll gegenüber Schiedsrichtern, Gegnern und anderen Kindern.",
      },
      {
        icon: LuClock,
        text: "bringen ihr Kind pünktlich und melden es ab, wenn es nicht kommen kann.",
      },
      {
        icon: LuRoute,
        text: "wenden sich bei Fragen zur Aufstellung oder Spielzeit zuerst an den Trainer, danach an die Jugendleitung, zuletzt an den Vorstand.",
      },
      { icon: LuHeartHandshake, text: "helfen mit, wo sie können." },
    ],
  },
];

// Six entries on purpose: they fit one aligned row. Each one jumps to the first
// section of its group; the following sections are reached by scrolling.
const JUMP_LINKS = [
  { id: "leitbild", label: "Leitbild" },
  { id: "spielidee", label: "Spielidee" },
  { id: "altersstufen", label: "Altersstufen" },
  { id: "werte", label: "Werte" },
  { id: "weg-nach-oben", label: "Weg nach oben" },
  { id: "gemeinschaft", label: "Gemeinschaft" },
];

const PATH: {
  title: string;
  meta: string;
  text: string;
  icon: Icon;
}[] = [
  {
    title: "Grundlagen",
    icon: LuSprout,
    meta: "Bambini bis E-Jugend",
    text: "Spaß am Spiel, gleiche Chancen für alle, kein frühes Aussortieren.",
  },
  {
    title: "Aufbau",
    icon: LuFootprints,
    meta: "D- und C-Jugend",
    text: "Neben dem Breitensport zählen Leistung und Entwicklung stärker. Zusatzangebote für Talente, zum Beispiel Torwarttraining und Athletiktraining.",
  },
  {
    title: "Leistung",
    icon: LuTrophy,
    meta: "B- und A-Jugend",
    text: "Sichtungstrainings, Videoanalyse und der neue Campus.",
  },
  {
    title: "Herren",
    icon: LuShieldCheck,
    meta: "Landesliga und darunter",
    text: "Probetraining bei den Herren und Einsatz in der Reserve, dann der Sprung in die 1. Mannschaft.",
  },
];

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-nord-navy underline-offset-2 transition hover:text-nord-gold hover:underline"
    >
      {children}
      <span aria-hidden className="ml-0.5">
        ↗
      </span>
    </a>
  );
}

function Int({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold text-nord-navy underline-offset-2 transition hover:text-nord-gold hover:underline"
    >
      {children}
    </Link>
  );
}

function Section({
  id,
  title,
  children,
  aside,
  wide,
}: {
  id: string;
  title: string;
  children: ReactNode;
  aside?: ReactNode;
  /** Let wide content (like the age staircase) use the full page width. */
  wide?: boolean;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-nord-line py-10 first:border-t-0 md:py-14"
    >
      <h2 className="font-display text-heading font-black leading-tight tracking-tight text-nord-ink">
        {title}
      </h2>
      {aside ? (
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div className="space-y-4 text-body leading-relaxed text-nord-muted">
            {children}
          </div>
          <div className="lg:pt-1">{aside}</div>
        </div>
      ) : (
        <div
          className={`mt-5 space-y-4 text-body leading-relaxed text-nord-muted ${
            wide ? "[&>p]:max-w-3xl" : "max-w-3xl"
          }`}
        >
          {children}
        </div>
      )}
    </section>
  );
}

function Bullets({ items }: { items: { icon: Icon; content: ReactNode }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span
            aria-hidden
            className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-nord-navy text-nord-gold"
          >
            <item.icon className="size-4" />
          </span>
          <span className="pt-1">{item.content}</span>
        </li>
      ))}
    </ul>
  );
}

function IdeaGrid({ items }: { items: Idea[] }) {
  return (
    <ul className="grid gap-x-8 md:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.title}
          className="flex gap-4 border-t border-nord-line py-4"
        >
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full bg-nord-navy text-nord-gold"
          >
            <item.icon className="size-5" />
          </span>
          <div>
            <div className="font-display text-body font-extrabold text-nord-ink">
              {item.title}
            </div>
            <p className="mt-1 text-body leading-relaxed">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Half-time board: a pitch seen from above. The two arrows show two players
 * swapping positions, the idea behind "Wechselnde Positionen".
 */
function PitchDiagram() {
  const stripes = [0, 1, 2, 3, 4, 5];
  const players = [
    { x: 34, y: 140 },
    { x: 112, y: 78 },
    { x: 112, y: 202 },
    { x: 200, y: 140 },
    { x: 288, y: 78 },
    { x: 288, y: 202 },
  ];
  return (
    <figure className="overflow-hidden rounded-card border border-nord-line bg-white">
      <svg
        viewBox="0 0 400 280"
        role="img"
        aria-label="Spielfeld von oben: Zwei Spieler tauschen ihre Positionen"
        className="block w-full"
      >
        <defs>
          <marker
            id="pitch-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#c8a96a" />
          </marker>
        </defs>
        <rect width="400" height="280" fill="#2f7d4a" />
        {stripes.map((i) => (
          <rect
            key={i}
            x={10 + i * 63.33}
            y="10"
            width="63.33"
            height="260"
            fill={i % 2 === 0 ? "#2f7d4a" : "#2a7344"}
          />
        ))}
        <g fill="none" stroke="#fff" strokeWidth="2" strokeOpacity="0.9">
          <rect x="10" y="10" width="380" height="260" />
          <line x1="200" y1="10" x2="200" y2="270" />
          <circle cx="200" cy="140" r="34" />
          <rect x="10" y="80" width="62" height="120" />
          <rect x="10" y="114" width="24" height="52" />
          <rect x="328" y="80" width="62" height="120" />
          <rect x="366" y="114" width="24" height="52" />
        </g>
        <circle cx="200" cy="140" r="2.5" fill="#fff" />
        <g stroke="#c8a96a" strokeWidth="3" fill="none" strokeLinecap="round">
          <path
            d="M122 90 C165 118 165 162 122 190"
            markerEnd="url(#pitch-arrow)"
            markerStart="url(#pitch-arrow)"
          />
          <path
            d="M278 90 C235 118 235 162 278 190"
            markerEnd="url(#pitch-arrow)"
            markerStart="url(#pitch-arrow)"
          />
        </g>
        {players.map((pl) => (
          <circle
            key={`${pl.x}-${pl.y}`}
            cx={pl.x}
            cy={pl.y}
            r="11"
            fill="#14306e"
            stroke="#fff"
            strokeWidth="2.5"
          />
        ))}
        <circle cx="338" cy="140" r="6" fill="#fff" stroke="#0b1b3f" />
      </svg>
      <figcaption className="px-4 py-2.5 font-mono text-meta uppercase tracking-[0.14em] text-nord-muted">
        Positionen wechseln, jedes Kind spielt
      </figcaption>
    </figure>
  );
}

/**
 * Training drill seen from above: four players pass the ball around a square
 * of cones. Small groups, many touches.
 */
function DrillDiagram() {
  const cones = [
    { x: 120, y: 80 },
    { x: 280, y: 80 },
    { x: 280, y: 200 },
    { x: 120, y: 200 },
  ];
  const players = [
    { x: 96, y: 56 },
    { x: 304, y: 56 },
    { x: 304, y: 224 },
    { x: 96, y: 224 },
  ];
  return (
    <figure className="overflow-hidden rounded-card border border-nord-line bg-white">
      <svg
        viewBox="0 0 400 280"
        role="img"
        aria-label="Trainingsübung von oben: Vier Spieler passen sich den Ball um ein Viereck aus Hütchen zu"
        className="block w-full"
      >
        <defs>
          <marker
            id="drill-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="#c8a96a" />
          </marker>
        </defs>
        <rect width="400" height="280" fill="#2f7d4a" />
        <rect
          x="20"
          y="20"
          width="360"
          height="240"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <rect
          x="120"
          y="80"
          width="160"
          height="120"
          fill="#fff"
          fillOpacity="0.08"
        />
        <g stroke="#c8a96a" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M114 56 L284 56" markerEnd="url(#drill-arrow)" />
          <path d="M304 74 L304 204" markerEnd="url(#drill-arrow)" />
          <path d="M286 224 L116 224" markerEnd="url(#drill-arrow)" />
          <path d="M96 206 L96 76" markerEnd="url(#drill-arrow)" />
        </g>
        {cones.map((c) => (
          <polygon
            key={`${c.x}-${c.y}`}
            points={`${c.x - 9},${c.y + 8} ${c.x + 9},${c.y + 8} ${c.x},${c.y - 10}`}
            fill="#e8833a"
            stroke="#fff"
            strokeWidth="1.5"
          />
        ))}
        {players.map((pl) => (
          <circle
            key={`${pl.x}-${pl.y}`}
            cx={pl.x}
            cy={pl.y}
            r="11"
            fill="#14306e"
            stroke="#fff"
            strokeWidth="2.5"
          />
        ))}
        <circle cx="200" cy="56" r="6" fill="#fff" stroke="#0b1b3f" />
      </svg>
      <figcaption className="px-4 py-2.5 font-mono text-meta uppercase tracking-[0.14em] text-nord-muted">
        Kleine Gruppen, viele Ballkontakte
      </figcaption>
    </figure>
  );
}

const TRAINER_FACTS: { icon: Icon; title: string; text: string }[] = [
  {
    icon: LuAward,
    title: "Lizenz C oder höher",
    text: "Alle Trainer haben eine Lizenz und bilden sich weiter.",
  },
  {
    icon: LuGraduationCap,
    title: "Ausbildung im Verein",
    text: "Dezentrale C-Trainer-Ausbildung des BFV bei uns vor Ort.",
  },
  {
    icon: LuShieldCheck,
    title: "Erweitertes Führungszeugnis",
    text: "Dazu die Selbstverpflichtung des Vereins.",
  },
  {
    icon: LuDumbbell,
    title: "Athletiktrainerin",
    text: "Unterstützt die Mannschaften und berät die Trainer.",
  },
  {
    icon: GiWhistle,
    title: "Torwarttraining",
    text: "Einmal pro Woche ab der F-Jugend.",
  },
];

const TORWART_FACTS: { icon: Icon; title: string; text: string }[] = [
  {
    icon: LuCalendarCheck,
    title: "Einmal pro Woche",
    text: "Feste Torwarteinheit, parallel zum Mannschaftstraining.",
  },
  {
    icon: LuUsers,
    title: "Ab der F-Jugend",
    text: "Für Torhüterinnen und Torhüter aller Jugendmannschaften.",
  },
  {
    icon: GiGoalKeeper,
    title: "Erfahrene Torhüter",
    text: "Aus dem Herrenbereich leiten das Training.",
  },
];

const GIRLS_PATH: {
  age: string;
  title: string;
  text: string;
  href?: string;
}[] = [
  {
    age: "Jüngere Jahrgänge",
    title: "Gemeinsam am Ball",
    text: "Mädchen und Jungen spielen zusammen.",
  },
  {
    age: "E-Jugend · U11",
    title: "E-Juniorinnen",
    text: "Eigenes Team, gezielte Förderung.",
    href: "/fussball/e-juniorinnen-u11",
  },
  {
    age: "D-Jugend · U13",
    title: "D-Juniorinnen",
    text: "Kreisklasse Nord.",
    href: "/fussball/d-juniorinnen",
  },
  {
    age: "C-Jugend · U15",
    title: "C-Juniorinnen",
    text: "Kreisklasse Nord.",
    href: "/fussball/c-juniorinnen",
  },
  {
    age: "B-Jugend · U17",
    title: "B-Juniorinnen",
    text: "Kreisklasse Nord.",
    href: "/fussball/b-juniorinnen",
  },
];

/** The girls' path through the club, from mixed teams to the B-Juniorinnen. */
function GirlsPathDiagram() {
  return (
    <figure className="overflow-hidden rounded-card border border-nord-line bg-white">
      <figcaption className="border-b border-nord-line px-5 py-3 font-mono text-meta font-bold uppercase tracking-[0.14em] text-nord-gold-ink">
        Der Weg der Juniorinnen
      </figcaption>
      <ol className="relative px-5 py-5">
        {/* Vertical line connecting the stations. */}
        <span
          aria-hidden
          className="absolute bottom-9 left-[2.4rem] top-9 w-0.5 bg-nord-gold/60"
        />
        {GIRLS_PATH.map((step, i) => {
          const body = (
            <>
              <span
                aria-hidden
                className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-nord-navy font-display text-meta font-black text-nord-gold ring-4 ring-white"
              >
                {i === 0 ? <LuUsers className="size-4" /> : i}
              </span>
              <span className="block">
                <span className="block font-mono text-meta font-semibold uppercase tracking-[0.12em] text-nord-muted">
                  {step.age}
                </span>
                <span className="block font-display text-body font-black text-nord-ink">
                  {step.title}
                </span>
                <span className="block text-meta text-nord-muted">
                  {step.text}
                </span>
              </span>
            </>
          );
          return (
            <li key={step.age} className="py-2">
              {step.href ? (
                <Link
                  href={step.href}
                  className="-mx-2 flex items-start gap-3 rounded-lg px-2 py-1 transition hover:bg-nord-paper"
                >
                  {body}
                </Link>
              ) : (
                <div className="-mx-2 flex items-start gap-3 px-2 py-1">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="flex items-start gap-3 border-t border-nord-line bg-nord-gold/15 px-5 py-3 text-meta font-semibold text-nord-navy">
        <LuShuffle aria-hidden className="mt-0.5 size-4 shrink-0" />
        Gemischter Spielbetrieb ist laut BFV bis zur B-Jugend möglich.
      </div>
    </figure>
  );
}

function IconList({
  items,
}: {
  items: { icon: Icon; title: string; text: string }[];
}) {
  return (
    <ul className="overflow-hidden rounded-card border border-nord-line bg-white">
      {items.map((f) => (
        <li
          key={f.title}
          className="flex items-start gap-4 border-t border-nord-line px-4 py-3.5 first:border-t-0"
        >
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-full bg-nord-navy text-nord-gold"
          >
            <f.icon className="size-5" />
          </span>
          <div>
            <div className="font-display text-body font-extrabold text-nord-ink">
              {f.title}
            </div>
            <p className="mt-0.5 text-body leading-snug text-nord-muted">
              {f.text}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function JugendkonzeptPage() {
  const teams = await cachedQuery(
    ["fussball-teams"],
    [collectionTag("teams")],
    async () => {
      const payload = await getPayloadClient();
      return payload.find({
        collection: "teams",
        where: { sport: { equals: "fussball" } },
        sort: "order",
        limit: 200,
        depth: 0,
      });
    },
  );
  const jugendCount = teams.docs.filter(
    (t) => t.category && JUGEND_CATEGORIES.has(t.category),
  ).length;

  return (
    <>
      <PageHero
        eyebrow="Verein · Jugend"
        title="Jugendkonzept"
        lede="So arbeiten wir mit Kindern und Jugendlichen beim SV Nord."
      />

      <div className="mx-auto max-w-6xl px-6 py-8 md:px-8 md:py-12">
        <div className="grid items-center gap-8 pb-4 md:grid-cols-[1fr_380px] md:gap-12">
          <p className="max-w-2xl text-body leading-relaxed text-nord-ink">
            Die Fußballabteilung des SV Nord gibt es seit 1947. Heute spielen
            bei uns {jugendCount} Jugendmannschaften, von den Bambini bis zur
            U19, für Jungen und Mädchen. Wie wir Mädchen gezielt fördern, steht
            im Kapitel <Int href="#maedchen">Mädchenfußball</Int>. Dieses
            Konzept zeigt, wofür wir stehen und welchen Weg wir Kindern und
            Jugendlichen bieten.
          </p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-nord-line">
            <Image
              src="/jugend-bg.jpg"
              alt="Ein Junge in blauem Trikot schießt auf dem Platz den Ball"
              fill
              sizes="(min-width: 768px) 380px, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-8 border-y border-nord-line md:grid-cols-4">
          {[
            { title: String(jugendCount), text: "Jugendmannschaften" },
            { title: "Bambini bis U19", text: "für Jungen und Mädchen" },
            { title: "2× pro Woche", text: "reguläres Training" },
            { title: "Seit 1947", text: "Fußball beim SV Nord" },
          ].map((f) => (
            <div key={f.title} className="py-4">
              <dt className="font-display text-heading font-black text-nord-ink">
                {f.title}
              </dt>
              <dd className="mt-1 text-body leading-relaxed text-nord-muted">
                {f.text}
              </dd>
            </div>
          ))}
        </dl>

        <nav
          aria-label="Inhalt dieser Seite"
          className="mb-2 mt-4 rounded-card border border-nord-navy/15 bg-white p-4 shadow-sm"
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-meta font-bold uppercase tracking-[0.16em] text-nord-gold-ink">
            <LuListTree aria-hidden className="size-4" />
            Auf dieser Seite
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {JUMP_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="group flex items-center justify-between gap-2 rounded-lg border border-nord-navy/30 bg-nord-navy/[0.05] px-3.5 py-2.5 font-mono text-meta font-semibold uppercase tracking-[0.1em] text-nord-navy shadow-sm transition hover:-translate-y-0.5 hover:border-nord-navy hover:bg-nord-navy hover:text-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nord-navy motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  {l.label}
                  <LuArrowDown
                    aria-hidden
                    className="size-3.5 shrink-0 text-nord-gold-ink transition group-hover:translate-y-0.5 group-hover:text-nord-gold motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Section id="leitbild" title="Unser Leitbild">
          <p>
            Kinder spielen bei uns Fußball, weil es ihnen Spaß macht, und lernen
            dabei Fairness, Teamgeist und Verlässlichkeit. Jedes Kind soll einen
            Platz in der Mannschaft haben und jedes Talent einen Weg nach oben.
            Unser Leitsatz:{" "}
            <strong className="font-semibold text-nord-ink">
              Einmal Nordler, immer Nordler.
            </strong>
          </p>
          <dl className="grid gap-px overflow-hidden rounded-card border border-nord-line bg-nord-line md:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-white p-5">
                <span
                  aria-hidden
                  className="mb-3 grid size-11 place-items-center rounded-full bg-nord-navy text-nord-gold"
                >
                  <v.icon className="size-5" />
                </span>
                <dt className="font-display text-heading font-black text-nord-ink">
                  {v.title}
                </dt>
                <dd className="mt-2 text-body leading-relaxed">{v.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          id="spielidee"
          title="Unsere Spielidee"
          aside={<PitchDiagram />}
        >
          <p>
            Die Spielidee beschreibt, wie wir in Spielen und Turnieren
            auftreten. Sie gilt für alle Mannschaften, von den Bambini bis zur
            U19. Entscheidend ist nicht der Spielstand am Wochenende, sondern
            was ein Kind über die Jahre bei uns lernt.
          </p>
          <IdeaGrid items={SPIELIDEE} />
        </Section>

        <Section
          id="trainingsidee"
          title="Unsere Trainingsidee"
          aside={<DrillDiagram />}
        >
          <p>
            Die Trainingsidee beschreibt, wie wir ausbilden. Das Training soll
            Spaß machen und die Kinder Schritt für Schritt besser machen. Was in
            welchem Alter im Mittelpunkt steht, zeigt der Abschnitt{" "}
            <Int href="#altersstufen">Altersstufen</Int>.
          </p>
          <p>
            Das deckt sich mit der{" "}
            <Ext href={DFB_TRAININGSPHILOSOPHIE_URL}>
              Trainingsphilosophie des DFB
            </Ext>
            . Sie nennt für das Kinder- und Jugendtraining drei Grundprinzipien:
            Freude, Intensität und Wiederholung. Standzeiten sollen vermieden
            werden, gespielt wird vor allem in kleinen Spielformen.
          </p>
          <IdeaGrid items={TRAININGSIDEE} />
        </Section>

        <Section id="altersstufen" title="Von den Bambini bis zur U19" wide>
          <p>
            Die Einteilung folgt der Jugendordnung des{" "}
            <Ext href={BFV_URL}>Bayerischen Fußball-Verbands</Ext>. Maßgeblich
            ist das Geburtsjahr (Stichtag 1. Januar). Im Kinderfußball spielen
            die Kinder nach den neuen Spielformen von{" "}
            <Ext href={DFB_KINDERFUSSBALL_URL}>DFB</Ext> und BFV: kleine Teams,
            kleine Felder, Spielnachmittage statt Meisterschaft. So bekommt
            jedes Kind viele Ballkontakte und gleiche Einsatzzeiten.
          </p>
          <ol className="grid overflow-hidden rounded-card border border-nord-line bg-white xl:grid-cols-6">
            {STAGES.map((s, i) => (
              <li
                key={s.name}
                className="border-t border-nord-line first:border-t-0 xl:flex xl:flex-col xl:border-l xl:border-t-0 xl:first:border-l-0"
              >
                {/* Staircase: every step is a little higher than the last. */}
                <div
                  aria-hidden
                  className="hidden h-[124px] items-end bg-nord-paper-2/60 xl:flex"
                >
                  <div
                    className="w-full bg-gradient-to-t from-nord-navy to-nord-navy-2 px-4 py-3 font-mono text-body font-bold text-nord-gold"
                    style={{ height: 36 + i * 17 }}
                  >
                    {s.age}
                  </div>
                </div>
                <div className="grid gap-1 px-5 py-4 sm:grid-cols-[200px_90px_1fr] sm:gap-4 xl:block xl:p-5">
                  <div className="font-display text-body font-extrabold text-nord-ink">
                    {s.name}
                  </div>
                  <div className="font-mono text-meta font-bold text-nord-gold-ink sm:pt-1 xl:hidden">
                    {s.age}
                  </div>
                  <p className="text-body leading-relaxed xl:mt-2">{s.focus}</p>
                </div>
              </li>
            ))}
          </ol>
          <p>
            <strong className="font-semibold text-nord-ink">Training:</strong>{" "}
            Das reguläre Training findet zweimal pro Woche statt. Im Winter kann
            einmal in der Halle trainiert werden. Alle Mannschaften finden Sie
            auf der Seite <Int href="/fussball/junioren">Junioren</Int>.
          </p>
        </Section>

        <Section
          id="trainer"
          title="Unsere Trainer"
          aside={<IconList items={TRAINER_FACTS} />}
        >
          <p>
            Unsere Trainerinnen und Trainer haben eine Lizenz (C oder höher) und
            bilden sich weiter. Alle Lizenzen stehen auf der Seite{" "}
            <Int href="/sport#trainerlizenzen">Sport</Int>. Wir nehmen an der
            dezentralen C-Trainer-Ausbildung des BFV teil und qualifizieren so
            eigene Trainer direkt bei uns im Verein. Unsere Athletiktrainerin
            unterstützt die Mannschaften und berät die Trainer.
          </p>
          <p>
            Die <Ext href={BFV_TRAINER_C_URL}>C-Lizenz des BFV</Ext> ist eine
            DFB-Lizenz. Im klassischen Weg umfasst sie 80 Lerneinheiten mit
            Online-, Präsenz- und Anwendungsphasen im eigenen Verein. Wer sie
            behalten will, verlängert sie alle drei Jahre mit 20 Lerneinheiten
            Fortbildung. Mehr zum Weg zur Lizenz bei der{" "}
            <Ext href={BFV_TRAINER_URL}>Trainerausbildung des BFV</Ext>.
          </p>
          <p>
            Alle unsere Trainer haben ein erweitertes Führungszeugnis vorgelegt
            und unterschreiben die Selbstverpflichtung des Vereins. Mehr dazu im{" "}
            <Int href="/verein/jugendschutz">Schutzkonzept</Int>.
          </p>
        </Section>

        <Section
          id="werte"
          title="Unsere Werte: Spieler, Trainer und Eltern"
          wide
        >
          <p>
            Fußball funktioniert, wenn sich alle an dieselben Regeln halten.
            Diese Punkte gelten für alle, die beim SV Nord dabei sind. Und für
            alle gilt unser Leitsatz: Einmal Nordler, immer Nordler.
          </p>
          <div className="grid gap-px overflow-hidden rounded-card border border-nord-line bg-nord-line lg:grid-cols-3">
            {WERTE.map((g) => (
              <div key={g.title} className="bg-white">
                <h3
                  className={`flex items-center justify-between px-5 py-4 font-display text-heading font-black ${g.header}`}
                >
                  {g.title}
                  <g.icon aria-hidden className="size-8 opacity-80" />
                </h3>
                <div className="p-5">
                  <p className="text-body font-semibold text-nord-ink">
                    {g.lead}
                  </p>
                  <ul className="mt-3 space-y-3">
                    {g.points.map((point) => (
                      <li key={point.text} className="flex items-start gap-3">
                        <span
                          aria-hidden
                          className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-nord-navy/[0.07] text-nord-navy"
                        >
                          <point.icon className="size-4" />
                        </span>
                        <span className="text-body leading-relaxed">
                          {point.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <p>
            Zum Schutz der Kinder gelten außerdem die Regeln unseres{" "}
            <Int href="/verein/jugendschutz">Schutzkonzepts</Int>.
          </p>
        </Section>

        <Section id="weg-nach-oben" title="Der Weg nach oben" wide>
          <p>
            Wer Talent und Ehrgeiz hat, soll bei uns weiterkommen. Unsere 1.
            Mannschaft spielt in der Landesliga. Der Weg dorthin führt über die
            Jugend:
          </p>
          <ol className="grid gap-px overflow-hidden rounded-card border border-nord-line bg-nord-line md:grid-cols-4">
            {PATH.map((step, i) => (
              <li key={step.title} className="bg-white">
                {/* Progress bar: every level is a bit further up the ladder. */}
                <div aria-hidden className="h-1.5 bg-nord-paper-2">
                  <div
                    className="h-full bg-nord-gold"
                    style={{ width: `${(i + 1) * 25}%` }}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-display text-body font-black text-nord-gold-ink">
                      Stufe {i + 1}
                    </div>
                    <span
                      aria-hidden
                      className="grid size-9 place-items-center rounded-full bg-nord-navy text-nord-gold"
                    >
                      <step.icon className="size-4" />
                    </span>
                  </div>
                  <div className="mt-1 font-display text-body font-black text-nord-ink">
                    {step.title}
                  </div>
                  <div className="mt-0.5 text-meta font-semibold text-nord-muted">
                    {step.meta}
                  </div>
                  <p className="mt-2 text-body leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p>
            <strong className="font-semibold text-nord-ink">
              Leistung und Breite:
            </strong>{" "}
            Ab der D- oder C-Jugend lassen wir neben dem Breitensportgedanken
            auch ein gewisses Leistungsprinzip zu. Leistung und Entwicklung
            werden stärker berücksichtigt und gezielt gefördert. Wir verbinden
            beides: eine gute sportliche Ausbildung für alle und Perspektiven
            für Kinder und Jugendliche, die mehr erreichen wollen.
          </p>
          <p>
            <strong className="font-semibold text-nord-ink">
              Zusatzangebote:
            </strong>{" "}
            Für besonders talentierte Kinder gibt es zusätzlich zum normalen
            Training ein Auswahltraining. In den Ferien bieten wir gemeinsam mit
            einem lokalen Anbieter Fußballcamps an. Über Sichtungstrainings
            berichten wir in den <Int href="/news">News</Int>.
          </p>
          <p>
            Wer nicht ganz nach oben kommt, bleibt bei uns: Mit Landesliga,
            Reserve, Dritter, Ehrenliga und Senioren hat der Verein Mannschaften
            auf mehreren Niveaus. Alle{" "}
            <Int href="/fussball/herren">Herren- und Seniorenmannschaften</Int>{" "}
            im Überblick.
          </p>
        </Section>

        <Section
          id="maedchen"
          title="Mädchenfußball"
          aside={<GirlsPathDiagram />}
        >
          <p>
            Mädchen spielen bei uns selbstverständlich Fußball. Jede Spielerin
            soll den Rahmen finden, in dem sie sich wohlfühlt und besser wird.
            Das kann eine gemischte Mannschaft sein oder ein reines Mädchenteam.
          </p>
          <Bullets
            items={[
              {
                icon: LuUsers,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Gemeinsam starten:
                    </strong>{" "}
                    In den jüngeren Jahrgängen spielen Mädchen und Jungen
                    gemeinsam.
                  </>
                ),
              },
              {
                icon: LuHeart,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Unter sich spielen:
                    </strong>{" "}
                    Schon in der E-Jugend gibt es Mädchen, die lieber unter sich
                    spielen. Für sie haben wir ein eigenes E-Juniorinnen-Team,
                    in dem wir sie gezielt fördern.
                  </>
                ),
              },
              {
                icon: LuShuffle,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Freie Wahl:
                    </strong>{" "}
                    Der BFV lässt gemischten Spielbetrieb bis zur B-Jugend zu.
                    Jede Spielerin kann deshalb mit ihren Eltern entscheiden, wo
                    sie sich wohlfühlt.
                  </>
                ),
              },
              {
                icon: LuTrophy,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Eigener Spielbetrieb:
                    </strong>{" "}
                    Die D-, C- und B-Juniorinnen spielen in der Kreisklasse
                    Nord, die E-Juniorinnen in einer eigenen Gruppe.
                  </>
                ),
              },
              {
                icon: LuCalendarCheck,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Regelmäßig trainieren:
                    </strong>{" "}
                    Alle vier Juniorinnenteams trainieren dienstags und
                    donnerstags.
                  </>
                ),
              },
            ]}
          />
          <p>
            Alle <Int href="/fussball/juniorinnen">Juniorinnenteams</Int> mit
            Trainern und Trainingszeiten stehen auf der Website. Zum
            Ausprobieren können Sie ein{" "}
            <Int href="/kontakt">Probetraining anfragen</Int>.
          </p>
        </Section>

        <Section
          id="torwart"
          title="Torwarttraining"
          aside={<IconList items={TORWART_FACTS} />}
        >
          <p>
            Torhüter brauchen eigenes Training. Im Kinderfußball darf jedes Kind
            ins Tor, der Torwart wechselt regelmäßig. So entdecken wir Talente.
            Ab der F-Jugend gibt es einmal pro Woche Torwarttraining für alle
            Jugendmannschaften. Erfahrene Torhüter aus dem Herrenbereich leiten
            es gezielt nach bewährten Methoden. Mehr auf der Seite{" "}
            <Int href="/fussball/torwart">Torwarttraining</Int>.
          </p>
        </Section>

        <Section
          id="gemeinschaft"
          title="Kommunikation, Gemeinschaft und Eltern"
        >
          <p>
            Gute Kommunikation und Organisation sind für uns sehr wichtig. Wir
            wollen eine Gemeinschaft aufbauen, in der sich alle wohlfühlen und
            sich gegenseitig helfen.
          </p>
          <Bullets
            items={[
              {
                icon: LuMessageCircle,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Kommunikation:
                    </strong>{" "}
                    Wir kommunizieren strukturiert, zum Beispiel über
                    WhatsApp-Gruppen und Communities oder den Vereinsplaner. Die
                    Termine planen wir mit Spond, der BFV Teams App oder dem
                    Vereinsplaner, damit alle immer Bescheid wissen. Langfristig
                    wollen wir den Vereinsplaner als zentrale Stelle für
                    Informationen, Termine und Absprachen aufbauen.
                  </>
                ),
              },
              {
                icon: LuHeartHandshake,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Eltern sind dabei:
                    </strong>{" "}
                    Sie helfen bei der Organisation des Trainings, bei
                    Spieltagen und beim Verkauf von Essen und Getränken. Jede
                    Hilfe zählt, von einer Stunde bis zum Fahrdienst.
                  </>
                ),
              },
              {
                icon: LuPartyPopper,
                content: (
                  <>
                    <strong className="font-semibold text-nord-ink">
                      Gemeinsam erleben:
                    </strong>{" "}
                    Teamevents wie der Bodensee Cup oder gemeinsame Teamabende
                    machen aus einer Mannschaft ein Team und aus Eltern Freunde.
                  </>
                ),
              },
            ]}
          />
          <p>
            Sie möchten mithelfen? Schreiben Sie uns an{" "}
            <a
              href="mailto:info@svnord.de"
              className="font-semibold text-nord-navy underline-offset-2 hover:text-nord-gold hover:underline"
            >
              info@svnord.de
            </a>
            . Der{" "}
            <Int href="/verein/jugendfoerderverein">Jugendförderverein</Int>{" "}
            unterstützt Trainingslager, Ausrüstung und Teamevents (Jahresbeitrag
            ab 24 Euro).
          </p>
        </Section>

        <Section id="organisation" title="Organisation und Kontakt">
          <Bullets
            items={[
              {
                icon: LuUsers,
                content: (
                  <>
                    Sportlicher Leiter und Jugendleitung stehen auf der Seite{" "}
                    <Int href="/verein/vorstand">Vorstand</Int>.
                  </>
                ),
              },
              {
                icon: LuMapPin,
                content: (
                  <>
                    Training: Bezirkssportanlage Ebereschenstraße 17 und Halle
                    der Grundschule Waldmeisterstraße 38.
                  </>
                ),
              },
              {
                icon: LuUserPlus,
                content: (
                  <>
                    Anmelden: <Int href="/kontakt">Probetraining anfragen</Int>,{" "}
                    <Int href="/mitgliedschaft">Mitglied werden</Int>,{" "}
                    <Int href="/verein/spielerpass">Spielerpass beantragen</Int>
                    .
                  </>
                ),
              },
              {
                icon: LuShieldCheck,
                content: (
                  <>
                    Sicherheit der Kinder:{" "}
                    <Int href="/verein/jugendschutz">unser Schutzkonzept</Int>.
                  </>
                ),
              },
            ]}
          />
        </Section>

        <Section id="weiterlesen" title="Weiterführende Informationen">
          <Bullets
            items={[
              {
                icon: LuGraduationCap,
                content: (
                  <>
                    <Ext href={BFV_TRAINER_URL}>Trainerausbildung des BFV</Ext>{" "}
                    und die <Ext href={BFV_TRAINER_C_URL}>C-Lizenz</Ext>
                  </>
                ),
              },
              {
                icon: LuRepeat,
                content: (
                  <>
                    <Ext href={DFB_TRAININGSPHILOSOPHIE_URL}>
                      Trainingsphilosophie Deutschland
                    </Ext>{" "}
                    des DFB: Freude, Intensität, Wiederholung
                  </>
                ),
              },
              {
                icon: LuActivity,
                content: (
                  <>
                    <Ext href={DFB_SPIELFORMEN_URL}>
                      Spielformen für das Kinder- und Jugendtraining
                    </Ext>{" "}
                    (DFB)
                  </>
                ),
              },
              {
                icon: GiSoccerBall,
                content: (
                  <>
                    <Ext href={DFB_KINDERFUSSBALL_URL}>
                      Kinderfußball: Irrtümer und Fakten
                    </Ext>{" "}
                    (DFB)
                  </>
                ),
              },
            ]}
          />
        </Section>

        <p className="border-t border-nord-line pt-6 font-mono text-meta uppercase tracking-[0.16em] text-nord-muted">
          Stand · Dezember 2026
        </p>
      </div>
    </>
  );
}
