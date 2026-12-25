"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Lieu } from "@/content/accueil";
import { animationsActives } from "@/lib/anim";
import Immeuble from "./Immeuble";

type Nomme = Lieu & { liensNommes: { chemin: string; nom: string }[] };

/**
 * La section reste en place pendant que l'on fait défiler : chaque pièce se présente à son
 * tour, la caméra s'en approche et elle garde ses couleurs. Un clic mène droit à une pièce.
 */
export default function Coupe({ lieux }: { lieux: Nomme[] }) {
  const n = lieux.length;
  const [etape, setEtape] = useState(-1);
  const course = useRef<HTMLDivElement>(null);
  const choix = useRef<HTMLElement>(null);

  useEffect(() => {
    let image = 0;
    const calculer = () => {
      image = 0;
      const r = course.current!.getBoundingClientRect();
      const reste = r.height - innerHeight;
      if (reste < 50) return;
      // À l’approche de la section, l’immeuble est vu en entier.
      if (r.top > innerHeight * 0.3) return setEtape(-1);
      // Une étape de plus que de pièces : à la fin, la caméra recule sur l'ensemble peint.
      setEtape(Math.min(n, Math.max(0, Math.floor((-r.top / reste) * (n + 0.8)))));
    };
    const demander = () => { if (!image) image = requestAnimationFrame(calculer); };
    calculer();
    addEventListener("scroll", demander, { passive: true });
    addEventListener("resize", demander);
    return () => {
      cancelAnimationFrame(image);
      removeEventListener("scroll", demander);
      removeEventListener("resize", demander);
    };
  }, [n]);

  const aller = useCallback((i: number) => {
    const r = course.current!.getBoundingClientRect();
    const reste = r.height - innerHeight;
    scrollTo({ top: r.top + scrollY + (reste * (i + 0.5)) / (n + 0.8), behavior: animationsActives() ? "smooth" : "auto" });
  }, [n]);

  const ouvert = Math.min(Math.max(etape, 0), n - 1);

  // Sur téléphone, le choix actif reste visible dans la rangée.
  useEffect(() => {
    const rang = choix.current!;
    const b = rang.children[ouvert] as HTMLElement;
    rang.scrollTo({ left: b.offsetLeft - (rang.clientWidth - b.offsetWidth) / 2, behavior: animationsActives() ? "smooth" : "auto" });
  }, [ouvert]);

  const ensemble = etape < 0 || etape >= n;
  const [cx, cy, z] = ensemble ? [600, 490, 1] : lieux[etape].vue;
  const transform = `translate(${(600 - cx * z).toFixed(1)}px, ${(490 - cy * z).toFixed(1)}px) scale(${z})`;

  return (
    <div className="coupe-course" ref={course} style={{ "--pieces": n } as React.CSSProperties}>
      <div className="coupe-corps">
        <div className="coupe-dessin">
          <svg viewBox="0 0 1200 980" role="img" aria-label="Coupe d’un immeuble parisien et d’une maison de banlieue, pièce par pièce">
            <g className="camera" style={{ transform }}>
              <Immeuble
                actif={ensemble ? null : lieux[etape].id}
                peints={lieux.slice(0, Math.max(etape, 0)).map((l) => l.id)}
                choisir={(id) => aller(lieux.findIndex((l) => l.id === id))}
              />
            </g>
          </svg>
        </div>
        <nav className="coupe-choix" aria-label="Choisir une pièce" ref={choix}>
          {lieux.map((l, i) => (
            <button key={l.id} type="button" aria-current={i === ouvert ? "true" : undefined} onClick={() => aller(i)}>{l.court}</button>
          ))}
        </nav>
        <ol className="coupe-liste">
          {lieux.map((l, i) => (
            <li key={l.id} className={i === ouvert ? "actif" : undefined}>
              <h3><Link href={l.chemin}>{l.titre}</Link></h3>
              <p>{l.texte}</p>
              <ul className="liens">
                {l.liensNommes.map((x) => <li key={x.chemin}><Link href={x.chemin}>{x.nom}</Link></li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
