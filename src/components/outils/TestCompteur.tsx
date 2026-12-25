"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Choix, Curseur, fr } from "@/components/Reglages";

const vannes = [
  { id: "wc", nom: "L’arrivée des WC", titre: "C’est la chasse d’eau", texte: "Le joint au fond du réservoir laisse passer l’eau sans bruit. Mettez une goutte de colorant dans le réservoir : si la cuvette se teinte, vous avez la preuve. Une petite réparation suffit." },
  { id: "eau", nom: "Le chauffe-eau", titre: "Côté eau chaude", texte: "Le groupe de sécurité, ou un tuyau d’eau chaude dans le sol. Passez la main sur le carrelage : une zone tiède est un bon indice." },
  { id: "gen", nom: "La vanne générale", titre: "Dans les murs ou le sol", texte: "Les appareils sont hors de cause. C’est un tuyau caché. Nous écoutons le réseau avant d’ouvrir quoi que ce soit." },
  { id: "non", nom: "Rien ne l’arrête", titre: "Avant la vanne", texte: "La fuite est entre le compteur et chez vous : sous le jardin, dans la cour ou dans une gaine. Fermez au compteur et prévenez le service des eaux." },
] as const;

export default function TestCompteur() {
  const [l, setL] = useState(40), [v, setV] = useState<(typeof vannes)[number]["id"]>("wc");
  const s = vannes.find((x) => x.id === v)!, an = (l / 8) * 24 * 365 / 1000, sec = l === 0, idx = vannes.findIndex((x) => x.id === v);
  const bains = Math.round((an * 1000) / 150);
  const X = [470, 330, 236, 96][idx], Y = [300, 208, 352, 404][idx];
  return (
    <Banc dit={sec ? "Le compteur n’a pas bougé." : `${l} litres perdus en une nuit. ${s.titre}.`} titre={sec ? "Il n’a pas bougé" : s.titre} texte={sec ? "Pas de fuite sous pression. Si vous avez quand même une tache, cherchez du côté des évacuations, de la douche ou de la façade." : <>{s.texte} À ce rythme, {fr(an, an < 10 ? 1 : 0)} m³ partent en un an, soit {fr(bains, 0)} baignoires.</>}
      message={sec ? "Recherche de fuite : le compteur ne tourne pas la nuit." : `Recherche de fuite : ${l} litres perdus en une nuit, le compteur s’arrête avec « ${s.nom.toLowerCase()} ».`}
      vue={<>
        <path d="M0 420H680V460H0Z" fill="#d8c9ab" /><path d="M190 420V130L400 40L610 130V420Z" fill="#f6f3ec" stroke="#1c3f94" strokeWidth="3" /><path d="M190 420H610M400 260V420M190 260H610" stroke="#1c3f94" strokeWidth="2.5" />
        <path d="M60 408H236V230H470V300M330 230V196M236 352H300" fill="none" stroke="#8fa0ad" strokeWidth="9" /><path d="M60 408H236V230H470V300M330 230V196M236 352H300" fill="none" stroke="#4f8fc0" strokeWidth="5" />{!sec && <path d="M60 408H236V230H470" fill="none" stroke="#d6ebf8" strokeWidth="2.5" strokeDasharray="8 14" style={{ animation: `courant ${Math.max(0.5, 3 - l / 90)}s linear infinite` }} />}
        <rect x="308" y="126" width="44" height="72" rx="20" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" /><path d="M316 160H344" stroke="#c9924e" strokeWidth="4" />
        <path d="M450 296H494V330H450ZM444 340Q444 372 472 376V412H488V376Q512 366 508 340Z" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" strokeLinejoin="round" /><path d="M300 344H360V372Q330 384 300 372Z" fill="#fff" stroke="#1c3f94" strokeWidth="2.5" />
        <g transform="translate(94 330)"><circle r="62" fill="#fff" stroke="#1c3f94" strokeWidth="4" /><rect x="-42" y="-30" width="84" height="26" fill="#0f1b2d" /><text className="c b" y="-11" style={{ fontSize: 17, letterSpacing: 2 }}>{String(318 + Math.floor(l / 10)).padStart(5, "0")}</text><path d="M0 20L-11 14V30L11 14V30Z" fill="#c2452d" style={{ transformOrigin: "0 22px", transformBox: "view-box", animation: sec ? "none" : `roue ${Math.max(0.4, 4 - l / 60)}s linear infinite` }} /></g><path d="M94 392V408" stroke="#1c3f94" strokeWidth="4" />
        {!sec && <g key={v} style={{ animation: "paraitre 0.4s both" }}><circle cx={X} cy={Y} r="30" fill="#c2452d" opacity="0.18" /><circle cx={X} cy={Y} r="18" fill="none" stroke="#c2452d" strokeWidth="4" />{[0, 1, 2].map((i) => <path key={i} d={`M${X + 4 + i * 7} ${Y + 20}q-5 10 0 13q5 -3 0 -13Z`} fill="#4f8fc0" style={{ animation: `goutte-tombe 1.1s ${i * 0.36}s ease-in infinite` }} />)}</g>}
      </>}>
      <Curseur nom="Écart entre le soir et le matin" valeur={l} min={0} max={200} pas={5} affiche={l ? `${l} litres` : "Aucun"} changer={setL} />
      <Choix legende="Le compteur s’arrête quand je ferme" options={vannes} valeur={v} choisir={setV} />
    </Banc>
  );
}
