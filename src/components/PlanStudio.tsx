"use client";

import { useEffect, useRef, useState } from "react";
import { animationsActives } from "@/lib/anim";

type Boite = [number, number, number, number];
type Vue = { id: string; bouton: string; titre: string; texte: string };
/** Le studio fait 500 cm sur 400. Chaque meuble : avant, jour, nuit. Une seule position = il n'existe que là. */
const MEUBLES: { nom: string; genre: string; ou: (Boite | null)[]; debout?: boolean }[] = [
  { nom: "Baignoire", genre: "eau", ou: [[6, 6, 70, 158], null, null], debout: true },
  { nom: "Douche", genre: "eau", ou: [null, [6, 6, 84, 118], [6, 6, 84, 118]] },
  { nom: "", genre: "wc", ou: [[168, 6, 40, 62], [164, 6, 38, 60], [164, 6, 38, 60]] },
  { nom: "", genre: "vasque", ou: [[92, 6, 56, 42], [98, 6, 54, 38], [98, 6, 54, 38]] },
  { nom: "Cuisine", genre: "feu", ou: [[6, 180, 218, 56], [220, 4, 270, 60], [220, 4, 270, 60]] },
  { nom: "Armoire", genre: "bois", ou: [[240, 4, 120, 58], [116, 340, 176, 56], [116, 340, 176, 56]] },
  { nom: "Canapé", genre: "tissu", ou: [null, [306, 272, 170, 80], [306, 272, 170, 80]] },
  { nom: "Lit", genre: "lit", ou: [[352, 206, 144, 190], [306, 352, 170, 44], [306, 192, 170, 204]] },
  { nom: "Table", genre: "bois", ou: [[262, 96, 80, 80], [316, 128, 120, 72], [224, 72, 110, 62]] },
];
const PIECE: Boite[] = [[230, 0, 270, 400], [0, 0, 0, 0]];
const SALLE_EAU = 2.1 * 1.3;
const aire = (b: Boite) => (b[2] * b[3]) / 10000;
const m2 = (n: number) => `${n.toFixed(1).replace(".", ",")} m²`;

/** Surface de la pièce à vivre, et sol libre une fois les meubles posés. */
function mesures(v: number) {
  const vivre = v === 0 ? aire(PIECE[0]) : 20 - SALLE_EAU;
  const dedans = MEUBLES.filter((m) => !["eau", "wc", "vasque"].includes(m.genre) && !(v === 0 && m.nom === "Cuisine") && !(v === 2 && m.nom === "Canapé"));
  return { vivre, libre: vivre - dedans.reduce((s, m) => s + (m.ou[v] ? aire(m.ou[v]!) : 0), 0) };
}

const place = ([x, y, l, h]: Boite) => ({ x: `${x}px`, y: `${y}px`, width: `${l}px`, height: `${h}px` }) as React.CSSProperties;

/** Le même studio en trois vues. Les meubles se déplacent, les surfaces se recalculent. */
export default function PlanStudio({ vues }: { vues: Vue[] }) {
  const [v, setV] = useState(0);
  const cadre = useRef<HTMLDivElement>(null);
  const touche = useRef(false);
  const choisir = (i: number) => { touche.current = true; setV(i); };

  useEffect(() => {
    if (!animationsActives()) return;
    let t = 0;
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      t = window.setTimeout(() => { if (!touche.current) setV(1); }, 1600);
    }, { threshold: 0.6 });
    o.observe(cadre.current!);
    return () => { o.disconnect(); clearTimeout(t); };
  }, []);

  const { vivre, libre } = mesures(v);
  const vue = vues[v];
  return (
    <div className="stu" ref={cadre}>
      <div className="stu-choix pastilles" role="radiogroup" aria-label="Choisir une vue du plan">
        {vues.map((x, i) => <label key={x.id}><input type="radio" name="stu-vue" checked={i === v} onChange={() => choisir(i)} /><span>{x.bouton}</span></label>)}
      </div>
      <svg viewBox="-46 -16 580 474" className={`stu-plan stu-plan--${vue.id}`} role="img" aria-label={`Plan du studio, ${vue.bouton.toLowerCase()} : pièce à vivre de ${m2(vivre)}, ${m2(libre)} de sol libre`}>
        <rect className="stu-sol" width="500" height="400" />
        <path className="stu-lames" d={Array.from({ length: 24 }, (_, i) => `M0 ${(i + 1) * 16}H500`).join("")} />
        <path className="stu-carreaux" d="M0 0H230V170H0Z" style={{ opacity: v === 0 ? 1 : 0 }} />
        <path className="stu-carreaux" d="M0 0H210V130H0Z" style={{ opacity: v === 0 ? 0 : 1 }} />
        <ellipse className="stu-lampe" cx="290" cy="300" rx="130" ry="120" />
        {MEUBLES.map((m, i) => {
          const b = m.ou[v] ?? m.ou.find(Boolean)!;
          const [x, y, l, h] = b;
          return (
            <g key={i} className={`stu-meuble stu-${m.genre}`} style={{ opacity: m.ou[v] ? 1 : 0 }}>
              <rect style={place(b)} rx={m.genre === "wc" ? 18 : 0} />
              {m.genre === "lit" && <rect className="stu-oreiller" style={{ ...place(v === 1 ? [x + 12, y + h - 8, l - 24, 0] : [x + 12, y + h - 48, l - 24, 34]), opacity: v === 1 ? 0 : 1 }} />}
              {m.genre === "vasque" && <ellipse style={{ transform: `translate(${x + l / 2}px, ${y + h / 2}px)` }} rx="17" ry="12" />}
              {m.genre === "feu" && <g style={{ transform: `translate(${x + l - 52}px, ${y + h / 2}px)` }}><circle cx="-12" r="10" /><circle cx="16" r="10" /><rect x="-90" y="-15" width="46" height="30" rx="5" /></g>}
              {m.nom && <text className={m.debout ? "debout" : undefined} style={{ transform: `translate(${x + (m.genre === "feu" ? 38 : l / 2)}px, ${y + (m.genre === "lit" && v !== 1 ? h * 0.42 : h / 2)}px)${m.debout ? " rotate(-90deg)" : ""}` }}>{m.nom}</text>}
            </g>
          );
        })}
        {/* Murs d'avant, murs d'après */}
        <path className="stu-cloison" style={{ opacity: v === 0 ? 1 : 0 }} d="M230 0V250M230 340V400M0 170H140M214 170H230M0 290H60M150 290H230" />
        <path className="stu-cloison" style={{ opacity: v === 0 ? 0 : 1 }} d="M210 0V130M0 130H118M204 130H210" />
        <path className="stu-coulisse" style={{ opacity: v === 0 ? 0 : 1 }} d="M40 139H124" />
        <path className="stu-mur" d="M18 404H-4V-4H504V404H106" />
        <path className="stu-fenetre" d="M504 70V330" />
        <path className="stu-porte" d="M18 404V316A88 88 0 0 1 106 404" />
        <g className="stu-cotes"><path d="M0 424H500M0 418V430M500 418V430M-26 0V400M-32 0H-20M-32 400H-20" /><text x="250" y="442">5,00 m</text><text transform="translate(-33 200) rotate(-90)">4,00 m</text></g>
      </svg>
      <div className="stu-texte" aria-live="polite">
        <h3 key={vue.titre}>{vue.titre}</h3>
        <p key={vue.id}>{vue.texte}</p>
        <dl>
          <div><dt>Pièce à vivre</dt><dd key={`v${vivre}`}>{m2(vivre)}</dd></div>
          <div><dt>Sol libre autour des meubles</dt><dd key={`l${libre}`}>{m2(libre)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
