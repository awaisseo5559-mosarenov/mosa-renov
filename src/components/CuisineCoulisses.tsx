"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animationsActives } from "@/lib/anim";

export type Vue = { id: "meubles" | "eau" | "elec" | "air"; court: string; titre: string; texte: string; liensNommes: { chemin: string; nom: string }[] };

/** Élévation d'un mur de cuisine de 3,80 m. x de gauche à droite, z depuis le sol, en centimètres. */
const H = 250, W = 380;
const R = ({ x, z, l, h, c }: { x: number; z: number; l: number; h: number; c?: string }) => <rect x={x} y={H - z - h} width={l} height={h} className={c} />;
const trace = (...p: [number, number][]) => `M${p.map(([x, z]) => `${x} ${H - z}`).join("L")}`;
const HAUTS = [[60, 60], [120, 80], [200, 60], [320, 60]];
const BAS = [[120, 80], [320, 60]];
const PRISES = [75, 106, 215, 245, 337, 365];

const Prise = ({ x, z }: { x: number; z: number }) => <g className="prise"><rect x={x - 4.2} y={H - z - 4.2} width="8.4" height="8.4" /><circle cx={x} cy={H - z} r="2.5" /></g>;
const Calibre = ({ x, z, children }: { x: number; z: number; children: string }) => <text className="calibre" x={x} y={H - z}>{children}</text>;

const Derriere = () => (
  <>
    <R x={0} z={0} l={W} h={H} c="cc-mur" />
    {/* Gabarit des meubles, pour se repérer */}
    <g className="cc-gabarit">
      <R x={0} z={8} l={60} h={207} />
      {HAUTS.map(([x, l]) => <R key={x} x={x} z={146} l={l} h={69} />)}
      {[[60, 60], [120, 80], [200, 60], [260, 60], [320, 60]].map(([x, l]) => <R key={x} x={x} z={8} l={l} h={79} />)}
      <R x={260} z={152} l={60} h={12} />
    </g>
    <g className="cc-renfort"><R x={60} z={196} l={200} h={14} /><R x={320} z={196} l={60} h={14} /></g>
    <g className="cc-eau">
      <path className="evac" d={trace([10, 0], [10, H])} />
      <path className="evac mince" d={trace([160, 52], [160, 34], [100, 30], [10, 22])} />
      <path className="evac mince" d={trace([84, 44], [84, 29])} />
      <path className="froid" d={trace([22, 0], [22, 60], [150, 60], [150, 72])} />
      <path className="froid" d={trace([96, 60], [96, 48])} />
      <path className="chaud" d={trace([29, 0], [29, 66], [170, 66], [170, 72])} />
      <circle cx="150" cy={H - 74} r="3.4" className="vanne-f" /><circle cx="170" cy={H - 74} r="3.4" className="vanne-c" />
    </g>
    <g className="cc-elec">
      <path d={trace([W, 238], [40, 238], [40, 120])} />
      {PRISES.map((x) => <path key={x} d={trace([x, 238], [x, 103])} />)}
      <path d={trace([66, 238], [66, 34])} /><path d={trace([272, 238], [272, 34])} />
      <path className="gros" d={trace([W, 244], [308, 244], [308, 34])} />
      <path d={trace([290, 238], [290, 190])} />
      {PRISES.map((x) => <Prise key={x} x={x} z={103} />)}
      <Prise x={40} z={120} /><Prise x={66} z={34} /><Prise x={272} z={34} /><Prise x={308} z={34} /><Prise x={290} z={188} />
      <Calibre x={46} z={118}>16 A</Calibre><Calibre x={72} z={32}>20 A</Calibre><Calibre x={263} z={22}>20 A</Calibre><Calibre x={302} z={22}>32 A</Calibre>
    </g>
    <g className="cc-air">
      <R x={340} z={222} l={26} h={14} /><path className="grille" d={`${trace([343, 226], [363, 226])}${trace([343, 229], [363, 229])}${trace([343, 232], [363, 232])}`} />
      <path className="gaine" d={trace([353, 236], [353, H])} />
      <path className="filet" d="M262 92C262 74 270 66 284 62M318 92C318 74 310 66 296 62" />
      <path className="fleche" d="M290 148V112M284 119L290 111L296 119M274 152V122M269 128L274 121L279 128M306 152V122M301 128L306 121L311 128" />
      <path className="fleche" d="M222 30C262 14 300 16 336 22M328 17L337 22L328 27" />
    </g>
  </>
);

const Devant = () => (
  <>
    <R x={0} z={0} l={W} h={H} c="cf-mur" />
    <g className="cf-credence">
      <R x={60} z={91} l={320} h={55} />
      {Array.from({ length: 7 }, (_, j) => <path key={j} d={trace([60, 91 + j * 7.9], [380, 91 + j * 7.9])} />)}
      {Array.from({ length: 7 }, (_, j) => Array.from({ length: 21 }, (_, i) => { const x = 60 + i * 16 + (j % 2 ? 8 : 0); return x < 380 && <path key={`${j}-${i}`} d={trace([x, 91 + j * 7.9], [x, Math.min(146, 98.9 + j * 7.9)])} />; }))}
    </g>
    <g className="cf-haut">{HAUTS.map(([x, l]) => <g key={x}><R x={x} z={146} l={l} h={69} />{l === 80 && <path d={trace([x + 40, 146], [x + 40, 215])} />}<path className="poignee" d={trace([x + (l === 80 ? 34 : l - 7), 152], [x + (l === 80 ? 34 : l - 7), 164])} />{l === 80 && <path className="poignee" d={trace([x + 46, 152], [x + 46, 164])} />}</g>)}</g>
    <g className="cf-bas">
      <R x={0} z={8} l={60} h={207} /><path d={trace([0, 78], [60, 78])} /><path className="poignee" d={`${trace([52, 84], [52, 112])}${trace([52, 52], [52, 72])}`} />
      {BAS.map(([x, l]) => <g key={x}><R x={x} z={8} l={l} h={79} />{l === 80 && <path d={trace([x + 40, 8], [x + 40, 87])} />}<path className="poignee" d={trace([x + (l === 80 ? 34 : 8), 62], [x + (l === 80 ? 34 : 8), 78])} />{l === 80 && <path className="poignee" d={trace([x + 46, 62], [x + 46, 78])} />}</g>)}
      <R x={60} z={8} l={60} h={79} /><path className="poignee" d={trace([72, 80], [108, 80])} />
      {[[8, 30], [38, 27], [65, 22]].map(([z, h]) => <g key={z}><R x={200} z={z} l={60} h={h} /><path className="poignee" d={trace([216, z + h - 6], [244, z + h - 6])} /></g>)}
    </g>
    <R x={260} z={8} l={60} h={79} c="cf-noir" /><R x={266} z={16} l={48} h={44} c="cf-vitre" /><path className="cf-acier" d={trace([268, 67], [312, 67])} />
    <R x={60} z={87} l={320} h={4} c="cf-plan" /><R x={264} z={91} l={52} h={1.5} c="cf-noir" />
    <R x={260} z={152} l={60} h={10} c="cf-inox" /><R x={276} z={162} l={28} h={53} c="cf-inox" />
    <path className="cf-robinet" d={`M160 ${H - 91}V${H - 118}a10 10 0 0 1 20 0v5`} />
    {PRISES.map((x) => <Prise key={x} x={x} z={103} />)}
    <g className="cf-vie"><path d={`M218 ${H - 91}h26l-4 -11h-18z`} /><path d={`M226 ${H - 102}q-8 -14 -2 -22M232 ${H - 102}q0 -18 4 -26M236 ${H - 102}q8 -8 10 -18`} /><rect x="348" y={H - 112} width="9" height="21" /><rect x="84" y={H - 108} width="12" height="17" rx="1" /></g>
    <R x={0} z={0} l={W} h={8} c="cf-plinthe" />
    <path className="cf-led" d={trace([62, 145], [258, 145])} /><path className="cf-led" d={trace([322, 145], [378, 145])} />
  </>
);

/** Un mur de cuisine que l'on traverse : le trait sépare ce qu'on voit de ce qui se cache derrière. */
export default function CuisineCoulisses({ vues }: { vues: Vue[] }) {
  const [p, setP] = useState(0);
  const [vue, setVue] = useState(0);
  const [glisse, setGlisse] = useState(false);
  const cadre = useRef<HTMLDivElement>(null);

  // À l'arrivée, le trait avance jusqu'au milieu pour montrer qu'il se déplace.
  useEffect(() => {
    const voir = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      voir.disconnect();
      setTimeout(() => setP((x) => (x === 0 ? 54 : x)), animationsActives() ? 350 : 0);
    }, { threshold: 0.55 });
    voir.observe(cadre.current!);
    return () => voir.disconnect();
  }, []);

  const choisir = (i: number) => { setVue(i); setGlisse(false); setP(vues[i].id === "meubles" ? 0 : 100); };
  const v = vues[vue];

  return (
    <div className="coulisses">
      <div className={`coulisses-cadre montre-${v.id}${glisse ? " glisse" : ""}`} style={{ "--p": p } as React.CSSProperties} ref={cadre}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Mur de cuisine vu de face. Derrière les meubles : arrivées d’eau, évacuation en pente, circuits électriques, ventilation et renforts de cloison"><Derriere /></svg>
        <svg viewBox={`0 0 ${W} ${H}`} className="coulisses-devant" aria-hidden="true"><Devant /></svg>
        <span className="coulisses-trait" aria-hidden="true" />
        <input type="range" min={0} max={100} value={p} aria-label="Déplacer le trait pour voir derrière les meubles" onPointerDown={() => setGlisse(true)} onPointerUp={() => setGlisse(false)} onChange={(e) => setP(+e.target.value)} />
      </div>
      <div className="coulisses-texte">
        <div className="coupe-choix" role="group" aria-label="Choisir ce qu’on regarde">
          {vues.map((x, i) => <button key={x.id} type="button" aria-current={i === vue ? "true" : undefined} onClick={() => choisir(i)}>{x.court}</button>)}
        </div>
        <ol className="coulisses-liste">
          {vues.map((x, i) => (
            <li key={x.id} className={i === vue ? "actif" : undefined}>
              <h3>{x.titre}</h3>
              <p>{x.texte}</p>
              <ul className="liens">{x.liensNommes.map((l) => <li key={l.chemin}><Link href={l.chemin}>{l.nom}</Link></li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
