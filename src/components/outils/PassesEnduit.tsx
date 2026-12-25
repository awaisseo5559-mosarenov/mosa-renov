"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Curseur } from "@/components/Reglages";

const etapes = [
  ["Le mur gratté", "On enlève tout ce qui ne tient pas. Le mur paraît pire qu’avant, et c’est bon signe : on voit enfin sur quoi on travaille."],
  ["Rebouché", "Un enduit épais remplit les trous, en deux fois s’ils sont profonds. Il se rétracte en séchant, alors on le laisse un peu bombé."],
  ["Dégrossi", "Une passe large, au grand couteau, d’un bord à l’autre. Elle remplit les creux que l’on ne voyait pas."],
  ["Lissé", "Une peau d’un millimètre à peine. C’est elle que votre main sentira, pas le plâtre."],
  ["Poncé", "La lampe est posée contre le mur. Chaque ombre est une bosse, et l’on ponce jusqu’à ce qu’il n’y en ait plus."],
  ["Imprimé, prêt à peindre", "L’impression bloque la surface : elle boira la peinture partout de la même façon. Le mur est prêt."],
] as const;
const creux = "M0 168L40 166L66 170L84 214L104 222L122 180L160 162L210 168L250 160L268 190L290 240L318 246L334 196L352 164L400 170L452 158L470 178L490 182L506 160L560 168L590 162L606 200L622 204L636 166L680 168";

/** Le mur en coupe, très agrandi. Chaque passe remplit ce que la précédente a laissé. */
export default function PassesEnduit() {
  const [n, setN] = useState(1);
  const [titre, texte] = etapes[n], ombre = [1, 0.62, 0.34, 0.14, 0, 0][n];
  return (
    <Banc dit={`Étape ${n + 1} sur 6 : ${titre}. ${texte}`} titre={titre} texte={texte} message={`Murs à lisser, jusqu’à l’étape « ${titre.toLowerCase()} ».`}
      vue={<>
        <defs><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.03" numOctaves="3" seed="5" /><feDiffuseLighting surfaceScale="9" lightingColor="#fff"><feDistantLight azimuth="200" elevation="48" /></feDiffuseLighting></filter></defs>
        <text x="16" y="28" className="g">Vu en coupe, agrandi vingt fois</text>
        <clipPath id="coupe"><rect y="40" width="680" height="240" /></clipPath>
        <g clipPath="url(#coupe)">
          <rect className="va" y={n >= 5 ? 142 : 150} width="680" height="140" fill="#3f7f6c" opacity={n >= 5 ? 1 : 0} />
          <rect className="va" y={n >= 4 ? 150 : n >= 3 ? 147 : 156} width="680" height="140" fill="#fbfaf5" opacity={n >= 3 ? 1 : 0} />
          <path className="va" d="M0 158C80 155 120 160 200 156S330 161 420 156S600 160 680 157V290H0Z" fill="#e9e2d2" opacity={n >= 2 ? 1 : 0} />
          <g className="va" opacity={n >= 1 ? 1 : 0} fill="#d8c9a8"><path d="M66 170Q94 158 122 180L104 222L84 214Z" /><path d="M250 160Q300 152 352 164L334 196L318 246L290 240L268 190Z" /><path d="M590 162Q612 154 636 166L622 204L606 200Z" /></g>
          <path d={`${creux}V290H0Z`} fill="#b9a68a" /><path d={creux} fill="none" stroke="#6d5a41" strokeWidth="2.5" strokeLinejoin="round" />
          {[60, 180, 420, 540, 640].map((x, i) => <circle key={x} cx={x} cy={252 + (i % 2) * 12} r={3 + (i % 3)} fill="#a08c6e" />)}
        </g>
        <text x="16" y="318" className="g">Vu de face, lampe posée contre le mur</text>
        <rect y="330" width="680" height="130" fill={n >= 5 ? "#dfe8e2" : "#ece7da"} /><rect className="va" y="330" width="680" height="130" filter="url(#grain)" style={{ mixBlendMode: "multiply", opacity: ombre }} />
      </>}>
      <Curseur nom="Avancer dans le chantier" valeur={n} min={0} max={5} affiche={`${n + 1} sur 6`} changer={setN} />
    </Banc>
  );
}
