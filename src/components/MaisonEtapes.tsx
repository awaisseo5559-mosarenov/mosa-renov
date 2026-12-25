"use client";

import Etapes, { type EtapeNommee } from "@/components/Etapes";

/* Coupe d'un pavillon. Sol à y = 440, murs de x = 150 à 490, faîtage en (320, 74). */
const Onde = ({ d }: { d: string }) => <path d={d} pathLength={60} />;
/** Les fuites : [étape qui les arrête, nom, part, position du texte, ancre, ondes] */
const FUITES: [number, string, string, number, number, "start" | "middle" | "end", string[]][] = [
  [1, "Toit", "25 à 30 %", 320, 12, "middle", ["M250 96q-9 -12 0 -24t0 -24", "M392 96q9 -12 0 -24t0 -24"]],
  [2, "Murs", "20 à 25 %", 92, 372, "end", ["M144 350q-12 -9 -24 0t-22 0", "M144 392q-12 -9 -24 0t-22 0"]],
  [3, "Fenêtres", "10 à 15 %", 92, 250, "end", ["M144 262q-12 -9 -24 0t-22 0"]],
  [3, "Air et fuites", "20 à 25 %", 548, 250, "start", ["M496 240q12 -9 24 0t22 0", "M496 280q12 -9 24 0t22 0"]],
  [4, "Plancher bas", "7 à 10 %", 548, 486, "start", ["M480 450q12 9 24 18t28 14"]],
];

const Dessin = ({ etape }: { etape: number }) => {
  const c = (n: number, depuis = "") => `couche ${depuis}${etape >= n ? " posee" : ""}`;
  return (
    <svg viewBox="-40 -22 720 572" role="img" aria-label={`Coupe d’une maison, étape ${etape + 1} sur 6`}>
      <path className="mais-terre" d="M-20 440H150V528H490V440H660V550H-20Z" />
      <path className="mais-trait" d="M-20 440H150M490 440H660" />
      {/* Volume intérieur, encore vide */}
      <path className="mais-vide" d="M164 204L320 92L476 204V432H164ZM164 440H476V514H164Z" />
      {/* Murs, planchers, fondations */}
      <path className="mais-mur" d="M150 196H164V514H476V196H490V528H150Z" />
      <path className="mais-mur" d="M164 312H476V320H164ZM164 432H476V440H164ZM164 200H476V208H164Z" />
      <path className="mais-cloison" d="M320 208V312" />
      {/* Ancienne couverture, puis la neuve */}
      <path className="mais-charpente" d="M120 212L320 68L520 212M164 200L320 88L476 200M320 88V200M242 144L320 200L398 144" />
      <path className="mais-vieux" d="M140 197L188 163M214 144L262 110M294 87L320 68L346 87M390 118L430 147M462 170L512 206" style={{ opacity: etape >= 1 ? 0 : 1 }} />
      <path className="mais-cheminee" d="M404 122V60H436V146Z" />
      <g className={c(1, "du-haut")}>
        <path className="mais-isolant" d="M176 200L320 97L464 200L476 200L320 84L164 200Z" />
        <path className="mais-toit" d="M112 216L320 66L528 216L520 222L320 78L120 222Z" />
        <path className="mais-gouttiere" d="M104 216a8 8 0 0 0 16 0M520 216a8 8 0 0 0 16 0M112 224V440" />
      </g>
      {/* Murs traités et isolés */}
      <g className={c(2)}>
        <path className="mais-isolant" d="M164 208H174V312H164ZM164 320H174V432H164ZM466 208H476V312H466ZM466 320H476V432H466Z" />
        <path className="mais-enduit" d="M142 214H150V440H142ZM490 214H498V440H490Z" />
        <path className="mais-poutre" d="M220 320H420V330H220Z" />
      </g>
      {/* Réseaux */}
      <g className={`${c(4)} mais-reseaux`}>
        <path className="mais-isolant" d="M164 440H476V450H164Z" />
        <path className="chaud" pathLength={100} d="M560 420H506V470H196V416M196 470V300M340 470V300M460 470V300" />
        <path className="froid" pathLength={100} d="M150 496H280V350M280 496V250" />
        <path className="fil" pathLength={100} d="M184 504V480M184 330H300V214M300 326H456" />
        <path className="air" pathLength={100} d="M250 208V184H368V208M320 184V128H352V96" />
      </g>
      <g className={c(5)}>
        <path fill="#f6dfba" d="M174 320H220V330H420V320H466V432H174Z" /><path fill="#dbe6dd" d="M174 208H318V312H174Z" /><path fill="#d8e3f4" d="M322 208H466V312H322Z" />
      </g>
      {/* Fenêtres */}
      <g className="mais-baie mais-baie--vieille" style={{ opacity: etape >= 3 ? 0 : 1 }}><path d="M212 232h44v54h-44zM384 232h44v54h-44zM204 346h48v50h-48zM388 342h56v90h-56zM234 232v54M406 232v54M228 346v50M416 342v90" /><path d="M214 240l12 10M390 270l10 -12M396 360l14 18" /></g>
      <g className={`${c(3)} mais-baie`}><path d="M212 232h44v54h-44zM384 232h44v54h-44zM204 346h48v50h-48zM388 342h56v90h-56z" /><path d="M234 232v54M406 232v54M228 346v50M416 342v90" /><path className="mais-appui" d="M206 288h56M378 288h56M198 398h60" /></g>
      <g className={c(4)}>
        <g className="mais-appareil"><rect x="552" y="398" width="66" height="42" /><circle cx="576" cy="419" r="14" /><path d="M600 408v22M608 408v22" /><rect x="186" y="284" width="26" height="20" /><rect x="330" y="284" width="26" height="20" /><rect x="448" y="284" width="20" height="20" /><rect x="186" y="410" width="20" height="20" /><rect x="216" y="462" width="30" height="50" rx="6" /><rect x="174" y="484" width="22" height="26" /></g>
      </g>
      {/* Intérieur */}
      <g className={`${c(5, "du-haut")} mais-meubles`}>
        <path fill="#c9924e" d="M164 428H476V432H164ZM164 308H476V312H164Z" />
        <path fill="#1c3f94" d="M262 396h64v32h-64z" /><path fill="#f8f9f8" d="M258 390h72v7h-72z" /><path fill="#ecd5b1" d="M262 342h64v22h-64z" />
        <path fill="#a9bfa9" d="M344 404h36v24h-36zM340 396h10v32h-10z" />
        <path fill="#c9924e" d="M368 270h7v38h-7zM436 290h5v18h-5z" /><path fill="#fff" d="M375 288h61v14h-61zM376 280h17v8h-17z" /><path fill="#8fabe3" d="M394 284h42v14h-42z" />
        <path fill="#fff" d="M238 284h74v7h-4q-2 15 -10 15h-46q-8 0 -10 -15h-4z" /><path fill="none" d="M304 284v-50h-20v5M276 240h16" />
        <path fill="none" d="M290 330v14M282 344h16M360 330v20M350 350h20" />
      </g>
      {/* La chaleur qui s'en va */}
      {FUITES.map(([fin, nom, part, x, y, ancre, ondes]) => (
        <g key={nom} className={`mais-fuite${etape >= fin ? " mais-fuite--finie" : ""}`}>
          {ondes.map((d) => <Onde key={d} d={d} />)}
          <text x={x} y={y} textAnchor={ancre}>{nom}<tspan x={x} dy="1.04em">{part}</tspan></text>
        </g>
      ))}
    </svg>
  );
};

export default function MaisonEtapes({ etapes }: { etapes: EtapeNommee[] }) {
  return <Etapes etapes={etapes} nom="Choisir une étape du chantier" className="mais">{(i) => <Dessin etape={i} />}</Etapes>;
}
