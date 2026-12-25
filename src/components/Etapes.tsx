"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { animationsActives } from "@/lib/anim";

export type EtapeNommee = { court: string; titre: string; texte: string; liensNommes: { chemin: string; nom: string }[] };

/** Section qui reste en place : le défilement ou les boutons font avancer le dessin, une étape à la fois. */
export default function Etapes({ etapes, nom, className = "", children }: { etapes: EtapeNommee[]; nom: string; className?: string; children: (etape: number) => React.ReactNode }) {
  const n = etapes.length;
  const [etape, setEtape] = useState(n - 1);
  const course = useRef<HTMLDivElement>(null);
  const choix = useRef<HTMLElement>(null);

  useEffect(() => {
    let image = 0;
    const calculer = () => {
      image = 0;
      const r = course.current!.getBoundingClientRect();
      const reste = r.height - innerHeight;
      if (reste > 50) setEtape(Math.min(n - 1, Math.max(0, Math.floor((-r.top / reste) * n))));
    };
    const demander = () => { if (!image) image = requestAnimationFrame(calculer); };
    demander();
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
    scrollTo({ top: r.top + scrollY + ((r.height - innerHeight) * (i + 0.5)) / n, behavior: animationsActives() ? "smooth" : "auto" });
  }, [n]);

  useEffect(() => {
    const rang = choix.current!;
    const b = rang.children[etape] as HTMLElement;
    rang.scrollTo({ left: b.offsetLeft - (rang.clientWidth - b.offsetWidth) / 2, behavior: animationsActives() ? "smooth" : "auto" });
  }, [etape]);

  return (
    <div className={`coupe-course etapes-course ${className}`} ref={course} style={{ "--pieces": n } as React.CSSProperties}>
      <div className="coupe-corps">
        <div className="etapes-vue">{children(etape)}</div>
        <nav className="coupe-choix" aria-label={nom} ref={choix}>
          {etapes.map((e, i) => <button key={e.court} type="button" aria-current={i === etape ? "true" : undefined} onClick={() => aller(i)}>{e.court}</button>)}
        </nav>
        <ol className="coupe-liste">
          {etapes.map((e, i) => (
            <li key={e.court} className={i === etape ? "actif" : undefined}>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
              {e.liensNommes.length > 0 && <ul className="liens">{e.liensNommes.map((x) => <li key={x.chemin}><Link href={x.chemin}>{x.nom}</Link></li>)}</ul>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
