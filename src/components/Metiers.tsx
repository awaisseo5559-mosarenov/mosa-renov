"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Metier = { chemin: string; nom: string; image: string; alt: string; texte: string; sous: { chemin: string; nom: string }[] };

export default function Metiers({ liste }: { liste: Metier[] }) {
  const [actif, setActif] = useState(0);
  // La photo ne change que lorsque la suivante est chargée : jamais de cadre vide.
  const [chargees, setChargees] = useState<number[]>([]);
  const [montree, setMontree] = useState(0);
  const [proche, setProche] = useState(false);
  if (montree !== actif && chargees.includes(actif)) setMontree(actif);
  const ul = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const lignes = [...ul.current!.children];
    const io = new IntersectionObserver(
      (vus) => vus.forEach((v) => v.isIntersecting && setActif(lignes.indexOf(v.target))),
      { rootMargin: "-42% 0px -57% 0px" },
    );
    lignes.forEach((l) => io.observe(l));
    // Un écran et demi avant la section, toutes les photos commencent à charger.
    const avance = new IntersectionObserver(([v]) => { if (v.isIntersecting) { setProche(true); avance.disconnect(); } }, { rootMargin: "150% 0px" });
    avance.observe(ul.current!);
    return () => { io.disconnect(); avance.disconnect(); };
  }, []);

  return (
    <div className="metiers-corps">
      <div className="metiers-images" aria-hidden="true">
        {liste.map((m, i) => (
          <Image key={m.image} src={`/images/${m.image}.webp`} alt="" fill sizes="(min-width: 900px) 38vw, 1px" loading={proche ? "eager" : "lazy"} onLoad={() => setChargees((c) => (c.includes(i) ? c : [...c, i]))} className={i === montree ? "actif" : undefined} />
        ))}
      </div>
      <ul className="metiers-liste" ref={ul}>
        {liste.map((m, i) => (
          <li key={m.chemin} className={i === actif ? "actif" : undefined} onPointerEnter={() => setActif(i)} onFocus={() => setActif(i)}>
            <h3><Link href={m.chemin}>{m.nom}</Link></h3>
            <div className="metier-detail">
              <Image className="metier-vignette" src={`/images/${m.image}.webp`} alt={m.alt} width={700} height={467} sizes="(min-width: 900px) 1px, 92vw" loading="lazy" />
              <p>{m.texte}</p>
              <ul className="liens">{m.sous.map((s) => <li key={s.chemin}><Link href={s.chemin}>{s.nom}</Link></li>)}</ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
