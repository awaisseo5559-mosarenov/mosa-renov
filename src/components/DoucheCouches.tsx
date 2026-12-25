"use client";

import Etapes, { type EtapeNommee } from "./Etapes";

/** Angle de douche vu en axonométrie. x court le long du mur du fond, y vient vers nous, z monte. En centimètres. */
const L = 160, P = 100, H = 215;
type P3 = [number, number, number];
const ecran = ([x, y, z]: P3) => `${((x + y) * 0.866).toFixed(1)},${((y - x) * 0.5 - z).toFixed(1)}`;
const chemin = (...p: P3[]) => `M${p.map(ecran).join("L")}`;
const face = (...p: P3[]) => `${chemin(...p)}Z`;
const fond = (x0: number, x1: number, z0: number, z1: number, y = 0) => face([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
const droite = (y0: number, y1: number, z0: number, z1: number, x = L) => face([x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]);
const sol = (x0: number, x1: number, y0: number, y1: number, z = 0) => face([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);

/** Chaque couche s'arrête un peu avant la suivante : on les voit toutes, comme sur une coupe de manuel. */
const COUPE = { plaque: 33, bac: 46, etanche: 66, carreaux: 99 };
const BONDE: P3 = [122, 52, 0];
const suite = (a: number, b: number, pas: number) => Array.from({ length: Math.ceil((b - a) / pas) }, (_, i) => [a + i * pas, Math.min(b, a + (i + 1) * pas)] as const);

const VERTS = ["#1d6450", "#27745e", "#15533f", "#33836c", "#206a55", "#2c7c66"];
const vert = (i: number, j: number) => VERTS[Math.abs((i * 7 + j * 13 + ((i * j) % 5)) % VERTS.length)];
const PIERRES = ["#e9e4d8", "#e2dccd", "#efebe1", "#dcd5c4"];

/** Un seul tracé par teinte : même dessin, vingt fois moins d'éléments dans la page. */
const parTeinte = (carreaux: { d: string; c: string }[]) => {
  const traces = new Map<string, string>();
  for (const { d, c } of carreaux) traces.set(c, (traces.get(c) ?? "") + d);
  return [...traces];
};
const faienceFond = parTeinte(suite(0, H, 8.6).flatMap(([z0, z1], j) => {
  const decale = j % 2 ? 12.2 : 0;
  return suite(COUPE.carreaux - decale, L, 24.4).map(([x0, x1], i) => ({ d: fond(Math.max(COUPE.carreaux, x0), x1, z0, z1), c: vert(i, j) }));
}));
const faienceDroite = parTeinte(suite(0, H, 8.6).flatMap(([z0, z1], j) => suite(j % 2 ? -12.2 : 0, P, 24.4).map(([y0, y1], i) => ({ d: droite(Math.max(0, y0), y1, z0, z1), c: vert(i + 4, j) }))));
const dalles = parTeinte(suite(COUPE.carreaux, L, 10.2).flatMap(([x0, x1], i) => suite(0, P, 10).map(([y0, y1], j) => ({ d: sol(x0, x1, y0, y1, 4), c: PIERRES[(i * 3 + j * 5) % 4] }))));

/** Texte couché dans le plan du mur du fond. */
const Mot = ({ x, children }: { x: number; children: string }) => {
  const [sx, sy] = ecran([x, 0, H + 5]).split(",");
  return <text transform={`matrix(.866 -.5 0 1 ${sx} ${sy})`}>{children}</text>;
};

function Dessin({ etape }: { etape: number }) {
  const c = (k: number, sens = "") => `couche ${sens}${etape >= k ? " posee" : ""}${etape === k ? " en-cours" : ""}`;
  const pente = (x0: number) => [[x0, 0], [x0, P], [L, 0], [L, P], [(x0 + L) / 2, 0], [(x0 + L) / 2, P], [L, P / 2]] as const;
  return (
    <svg viewBox="-12 -322 252 418" role="img" aria-label="Angle de douche dessiné couche par couche : ossature, réseaux, plaques hydrofuges et receveur, étanchéité, carrelage, robinetterie et paroi">
      {/* Plancher et ossature */}
      <g className="support">
        <path d={face([0, P, -14], [L, P, -14], [L, P, 0], [0, P, 0])} fill="#c8ced1" />
        <path d={face([0, 0, -14], [0, P, -14], [0, P, 0], [0, 0, 0])} fill="#b4bcc1" />
        <path d={sol(0, L, 0, P)} fill="#e3e5e3" />
        {suite(0, P, 12.5).slice(1).map(([y]) => <path key={y} className="fin" d={chemin([0, y, 0], [L, y, 0])} />)}
        {suite(0, L, 26).map(([x]) => <path key={x} fill="#d9dee1" d={fond(x, x + 5, 0, H)} />)}
        <path fill="#d9dee1" d={`${fond(0, L, 0, 5)}${fond(0, L, H - 5, H)}${fond(0, L, 104, 108)}`} />
        {suite(2, P, 31).map(([y]) => <path key={y} fill="#c6cdd1" d={droite(y, y + 5, 0, H)} />)}
        <path fill="#c6cdd1" d={`${droite(0, P, 0, 5)}${droite(0, P, H - 5, H)}`} />
        <Mot x={3}>Ossature</Mot>
      </g>

      {/* Réseaux */}
      <g className={c(1)}>
        <path className="tuyau evac" d={chemin([BONDE[0], BONDE[1], 2], [60, BONDE[1], 1], [0, BONDE[1], 0])} />
        <path className="tuyau evac-clair" d={chemin([BONDE[0], BONDE[1], 2], [60, BONDE[1], 1], [0, BONDE[1], 0])} />
        <path className="tuyau froid" d={chemin([0, 0, 30], [132, 0, 30], [132, 0, 112])} />
        <path className="tuyau chaud" d={chemin([0, 0, 40], [122, 0, 40], [122, 0, 112])} />
        <path className="tuyau cuivre" d={chemin([127, 0, 112], [127, 0, 198])} />
        <path d={fond(117, 137, 105, 119)} fill="#f0c48d" />
      </g>

      {/* Plaques hydrofuges, puis receveur en pente */}
      <g className={c(2, "du-fond")}>
        <path d={fond(COUPE.plaque, L, 0, H)} fill="#cfe1d8" />
        <path className="fin" d={`${chemin([93, 0, 0], [93, 0, H])}${chemin([COUPE.plaque, 0, 120], [93, 0, 120])}`} />
        <Mot x={COUPE.plaque + 2}>Plaques</Mot>
      </g>
      <g className={c(2, "de-droite")}><path d={droite(0, P, 0, H)} fill="#b9d1c5" /></g>
      <g className={c(2, "du-haut")}>
        <path d={face([COUPE.bac, P, 0], [L, P, 0], [L, P, 4], [COUPE.bac, P, 4])} fill="#aab4ba" />
        <path d={face([COUPE.bac, 0, 0], [COUPE.bac, P, 0], [COUPE.bac, P, 4], [COUPE.bac, 0, 4])} fill="#98a3aa" />
        <path d={sol(COUPE.bac, L, 0, P, 4)} fill="#f4f5f3" />
        {pente(COUPE.bac).map(([x, y], i) => <path key={i} className="fin" d={chemin([x, y, 4], [BONDE[0], BONDE[1], 3])} />)}
      </g>

      {/* Étanchéité et bandes d'angle */}
      <g className={c(3, "du-fond")}>
        <path d={fond(COUPE.etanche, L, 4, H)} fill="#5c83d4" />
        <path d={`${fond(L - 9, L, 4, H)}${fond(COUPE.etanche, L, 4, 13)}`} fill="#f0c48d" stroke="none" />
        <Mot x={COUPE.etanche + 1}>Étanchéité</Mot>
      </g>
      <g className={c(3, "de-droite")}>
        <path d={droite(0, P, 4, H)} fill="#4a71c4" />
        <path d={`${droite(0, 9, 4, H)}${droite(0, P, 4, 13)}`} fill="#e3b273" stroke="none" />
      </g>
      <g className={c(3, "du-haut")}>
        <path d={sol(COUPE.etanche, L, 0, P, 4)} fill="#6d92df" />
        <path d={`${sol(COUPE.etanche, L, 0, 9, 4)}${sol(L - 9, L, 0, P, 4)}`} fill="#f0c48d" stroke="none" />
        <path d={sol(BONDE[0] - 15, BONDE[0] + 15, BONDE[1] - 15, BONDE[1] + 15, 4)} fill="#f0c48d" />
      </g>

      {/* Carrelage */}
      <g className={`${c(4)} carreaux`}>
        {faienceFond.map(([c, d]) => <path key={c} d={d} fill={c} />)}
        <Mot x={COUPE.carreaux + 2}>Carrelage</Mot>
      </g>
      <g className={`${c(4)} carreaux`}>
        {faienceDroite.map(([c, d]) => <path key={c} d={d} fill={c} />)}
        <path d={droite(0, P, 0, H)} fill="#0f1b2d" opacity="0.16" stroke="none" />
      </g>
      <g className={`${c(4)} dalles`}>{dalles.map(([c, d]) => <path key={c} d={d} fill={c} />)}</g>
      <path className={c(2)} d={sol(BONDE[0] - 5, BONDE[0] + 5, BONDE[1] - 5, BONDE[1] + 5, 4)} fill="#0f1b2d" />

      {/* Robinetterie, paroi et eau */}
      <g className={c(5)}>
        <path className="laiton" d={chemin([127, 0, 112], [127, 0, 198], [127, 34, 198], [127, 34, 194])} />
        <path className="laiton mince" d={chemin([118, 0, 112], [136, 0, 112])} />
        <ellipse className="pomme" cx={(127 + 34) * 0.866} cy={(34 - 127) * 0.5 - 193} rx="17" ry="8" />
        <g className="eau">{Array.from({ length: 13 }, (_, i) => { const x = 114 + (i * 26) / 12, y = 34 + ((i * 7) % 5) * 4 - 8; return <path key={i} style={{ animationDelay: `${-i * 0.13}s` }} d={chemin([x, y, 186], [x, y, 5])} />; })}</g>
        <path className="vitre" d={fond(96, L, 4, 196, P - 2)} />
        <path className="reflet" d={face([104, P - 2, 4], [114, P - 2, 4], [150, P - 2, 196], [140, P - 2, 196])} />
      </g>
    </svg>
  );
}

export default function DoucheCouches({ etapes }: { etapes: EtapeNommee[] }) {
  return <Etapes etapes={etapes} nom="Choisir une couche" className="douche">{(i) => <Dessin etape={i} />}</Etapes>;
}
