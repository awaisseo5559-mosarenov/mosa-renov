"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const poses = [{ id: "pattes", nom: "Pattes coulissantes" }, { id: "cloue", nom: "Cloué partout" }] as const;

export default function DilatationZinc() {
  const [L, setL] = useState(6), [t, setT] = useState(55), [p, setP] = useState<(typeof poses)[number]["id"]>("pattes");
  const d = 0.022 * L * (t - 10), libre = p === "pattes", px = 52, x0 = 340 - (L * px) / 2, zoom = 3.2, dx = Math.max(-40, Math.min(40, d * zoom)) / 2;
  const bloque = !libre && Math.abs(d) > 2;
  const titre = libre ? `${d >= 0 ? "+" : "−"} ${fr(Math.abs(d), 1)} mm, sans dommage` : bloque ? (d > 0 ? "Le zinc gondole" : "La soudure casse") : "Pour l’instant, ça tient";
  const texte = libre ? `La feuille de ${L} m glisse dans ses pattes. Seule une bande au milieu reste fixe, et le zinc ${d >= 0 ? "s’allonge" : "se rétracte"} des deux côtés.` : bloque ? (d > 0 ? `Il voudrait s’allonger de ${fr(d, 1)} mm et ne peut pas : il ondule, puis se fend au bout de quelques étés.` : `Il voudrait se raccourcir de ${fr(-d, 1)} mm. Bloqué, il tire sur les soudures, qui fissurent : la fuite arrive par un joint.`) : "L’écart avec la température de pose est faible. Mais le même toit verra bientôt un été et un hiver.";
  const n = Math.max(3, Math.round(L * 1.4)), w = L * px;
  const onde = bloque && d > 0 ? Array.from({ length: n * 2 }, (_, i) => `Q${Math.round(x0 + (w * (i + 0.5)) / (n * 2))} ${i % 2 ? 222 : 178} ${Math.round(x0 + (w * (i + 1)) / (n * 2))} 200`).join("") : `L${x0 + w} 200`;
  return (
    <Banc dit={`Feuille de zinc de ${L} mètres à ${t} degrés : variation de ${fr(d, 1)} millimètres.`} titre={titre} texte={texte} message={`Toiture zinc, feuilles d’environ ${L} m à vérifier ou refaire.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill={t > 35 ? "#f6ecd9" : t < 0 ? "#dde7ef" : "#e9eef0"} className="va" />
        <rect x={x0 - 30} y="216" width={w + 60} height="30" fill="#c9a77a" />{Array.from({ length: Math.round(L) * 2 }, (_, i) => <path key={i} d={`M${x0 - 30 + i * 26} 216v30`} stroke="#a9855a" strokeWidth="1.5" />)}<text className="g" x={x0 - 30} y="272">Volige en bois</text>
        {libre ? <rect x={x0 - dx} y="192" width={w + 2 * dx} height="16" fill="#9aa4ab" stroke="#6b757d" className="va" />
          : <path d={`M${x0} 200${onde}`} fill="none" stroke="#9aa4ab" strokeWidth="14" className="va" />}
        {!libre && bloque && d < 0 && <path d={`M${x0 + w / 2 - 6} 186l10 10l-8 8l10 12`} fill="none" stroke="#c2452d" strokeWidth="3" />}
        {libre ? Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (w * i) / n, mil = Math.abs(i - n / 2) < 0.6; return <g key={i}><rect x={x - 5} y="206" width="10" height="12" fill={mil ? "#1c3f94" : "#3f8f6b"} />{!mil && <path className="va" d={`M${x} 184v-14`} stroke="#3f8f6b" strokeWidth="2" style={{ transform: `translateX(${Math.round(((i - n / 2) / (n / 2)) * dx)}px)` }} />}</g>; })
          : Array.from({ length: n + 1 }, (_, i) => <circle key={i} cx={x0 + (w * i) / n} cy="200" r="4" fill="#0f1b2d" />)}
        <g transform="translate(40 70)"><text className="t" x="0" y="0">{d >= 0 ? "+" : "−"}{fr(Math.abs(d), 1)} mm</text><text className="g" x="2" y="26">sur {L} m, entre 10 °C à la pose et {t} °C</text></g>
        <g transform="translate(40 340)">{libre ? <><rect width="12" height="12" fill="#1c3f94" /><text x="20" y="11">Pattes fixes, au milieu</text><rect y="26" width="12" height="12" fill="#3f8f6b" /><text x="20" y="37">Pattes coulissantes</text></> : <><circle cx="6" cy="6" r="5" fill="#0f1b2d" /><text x="20" y="11">Clous, tout du long</text></>}<text className="g" y="76">Déplacement très agrandi pour être visible</text></g>
      </>}>
      <Curseur nom="Longueur de la feuille" valeur={L} min={2} max={10} pas={0.5} affiche={`${fr(L, 1)} m`} changer={setL} />
      <Curseur nom="Le zinc est à" valeur={t} min={-15} max={70} affiche={`${t} °C`} changer={setT} />
      <Choix legende="La fixation" options={poses} valeur={p} choisir={setP} />
    </Banc>
  );
}
