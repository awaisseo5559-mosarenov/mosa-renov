"use client";

import { useEffect, useRef, useState } from "react";
import { animationsActives } from "@/lib/anim";

const PHOTO = "/images/cuisine-ilot-paris";
const CIRCUITS = [["tout", "Tout allumer"], ["credence", "Crédence seule"], ["nuit", "Éteindre"]] as const;
type Circuit = (typeof CIRCUITS)[number][0];

/** La cuisine et ses circuits d'éclairage. À l'arrivée, la lumière s'éteint puis revient, crédence d'abord. */
export default function CuisineLumiere({ alt, srcSet, sizes }: { alt: string; srcSet: string; sizes: string }) {
  const [circuit, setCircuit] = useState<Circuit>("tout");
  const [pret, setPret] = useState(false);
  const cadre = useRef<HTMLDivElement>(null);
  const touche = useRef(false);

  useEffect(() => {
    let fini = false;
    const attente = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
    (async () => {
      const images = [...cadre.current!.querySelectorAll("img")];
      await Promise.all(images.map((i) => i.decode())).catch(() => {});
      if (fini) return;
      setPret(true);
      if (!animationsActives()) return;
      for (const [ms, c] of [[700, "nuit"], [1100, "credence"], [1300, "tout"]] as const) {
        await attente(ms);
        if (fini || touche.current) return;
        setCircuit(c);
      }
    })();
    return () => { fini = true; };
  }, []);

  return (
    <div className={`ouverture-photo lumiere lumiere--${circuit}`} ref={cadre}>
      {/* eslint-disable @next/next/no-img-element */}
      <img src={`${PHOTO}-m.webp`} srcSet={srcSet} sizes={sizes} width={2400} height={1600} alt={alt} fetchPriority="high" />
      <img className="l-credence" src="/images/cuisine-ilot-credence.webp" width={1600} height={1066} alt="" fetchPriority="low" />
      <img className="l-nuit" src="/images/cuisine-ilot-nuit.webp" width={1600} height={1066} alt="" fetchPriority="low" />
      {/* eslint-enable @next/next/no-img-element */}
      <div className="lumiere-choix" role="group" aria-label="Éclairage de la cuisine" hidden={!pret}>
        {CIRCUITS.map(([id, nom]) => (
          <button key={id} type="button" aria-pressed={circuit === id} onClick={() => { touche.current = true; setCircuit(id); }}>{nom}</button>
        ))}
      </div>
    </div>
  );
}
