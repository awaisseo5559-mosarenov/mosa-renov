"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix, Curseur } from "@/components/Reglages";

/** Les immeubles qu'on rencontre en Île-de-France, avec ce que leur âge implique avant travaux. */
export const batis = {
  ancien: { nom: "Immeuble d’avant 1850", plomb: true, amiante: true, toit: "pente" },
  haussmann: { nom: "Haussmannien", plomb: true, amiante: true, toit: "mansarde" },
  brique: { nom: "Brique, 1900 à 1939", plomb: true, amiante: true, toit: "pente" },
  beton: { nom: "Années 1950 à 1990", plomb: false, amiante: true, toit: "plat" },
  recent: { nom: "Après 1997", plomb: false, amiante: false, toit: "plat" },
  maison: { nom: "Maison", plomb: true, amiante: true, toit: "maison" },
} as const;
export type Bati = keyof typeof batis;

const travauxOpts = [
  { id: "porteur", nom: "Ouvrir un mur porteur" },
  { id: "fenetres", nom: "Changer les fenêtres" },
  { id: "eau", nom: "Déplacer cuisine ou salle de bain" },
] as const;
type Travail = (typeof travauxOpts)[number]["id"];
const ascOpts = [{ id: "oui", nom: "Avec ascenseur" }, { id: "non", nom: "Sans ascenseur" }] as const;

type Ligne = { nom: string; note: string; niveau: 0 | 1 | 2 };
const couleurs = ["#3f8f6b", "#c9924e", "#c2452d"];

/** Ce qu'il faut prévoir avant le chantier, selon l'immeuble, l'étage et les travaux. Tout vient des règles générales, rien n'est propre à une adresse. */
export default function VotreImmeuble({ lieu, types, defaut, protege }: { lieu: string; types: Bati[]; defaut: Bati; protege?: string }) {
  const [t, setT] = useState<Bati>(defaut), [e, setE] = useState(4), [a, setA] = useState<"oui" | "non">("non"), [x, setX] = useState<Travail[]>(["eau"]);
  const b = batis[t], maison = t === "maison", copro = !maison, ancien = b.plomb;
  const lignes: Ligne[] = [];
  if (copro) lignes.push({ nom: "Prévenir le syndic", note: "Dates, horaires, protections", niveau: 0 });
  if (x.includes("porteur")) lignes.push(copro ? { nom: "Vote en assemblée", note: "Article 25, étude jointe", niveau: 2 } : { nom: "Étude de structure", note: "Avant d’ouvrir, toujours", niveau: 1 });
  if (x.includes("fenetres")) lignes.push({ nom: "Déclaration en mairie", note: protege ? "Avis des Bâtiments de France" : copro ? "Et l’accord de la copropriété" : "Un mois d’instruction", niveau: protege ? 2 : 1 });
  if (x.includes("eau")) lignes.push({ nom: copro ? "Vérifier les colonnes" : "Vérifier les pentes", note: copro ? "Jusqu’à la descente commune" : "Évacuation jusqu’au réseau", niveau: 1 });
  if (b.amiante) lignes.push({ nom: "Repérage amiante", note: "Obligatoire, permis d’avant 1997", niveau: 1 });
  if (ancien) lignes.push({ nom: "Contrôle du plomb", note: "Peintures d’avant 1949", niveau: 1 });
  if (!maison && e >= 3 && a === "non") lignes.push({ nom: "Monte-meubles", note: "Et une autorisation de voirie", niveau: 1 });
  else if (!maison && a === "oui" && e >= 1) lignes.push({ nom: "Protéger l’ascenseur", note: "Gravats en sacs, jamais en vrac", niveau: 0 });
  if (maison) lignes.push({ nom: "Benne dans le jardin", note: "Ou sur la rue, avec autorisation", niveau: 0 });
  const vues = (lignes.length > 6 ? lignes.filter((l) => l.nom !== "Prévenir le syndic") : lignes).slice(0, 6), lourd = vues.filter((l) => l.niveau > 0).length;
  const titre = lourd === 0 ? "Rien de lourd à prévoir" : `${vues.length} point${vues.length > 1 ? "s" : ""} à préparer avant de commencer`;
  const texte = `${b.nom}${maison ? "" : `, ${e === 0 ? "rez-de-chaussée" : `${e}e étage`} ${a === "oui" ? "avec" : "sans"} ascenseur`} à ${lieu}. ${protege && x.includes("fenetres") ? `${protege} : la façade passe par l’architecte des Bâtiments de France, comptez deux mois. ` : ""}Nous préparons ces démarches avec vous, avant le premier coup de marteau.`;
  const niv = 7, h = 44, bas = 420, haut = bas - niv * h;
  const etage = (i: number) => bas - (i + 1) * h;
  return (
    <Banc dit={`${b.nom} à ${lieu}. ${titre}.`} titre={titre} texte={texte}
      message={`Projet à ${lieu} : ${b.nom.toLowerCase()}${maison ? "" : `, ${e === 0 ? "rez-de-chaussée" : `${e}e étage`}, ${a === "oui" ? "avec" : "sans"} ascenseur`}. Travaux : ${x.map((v) => travauxOpts.find((o) => o.id === v)!.nom.toLowerCase()).join(", ") || "rénovation intérieure"}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" />
        {maison ? <g className="va">
          <path d="M50 300L140 220L230 300Z" fill="#c2452d" opacity="0.85" />
          <rect x="60" y="300" width="160" height="120" fill="#f8f9f8" stroke="#33475c" strokeWidth="2" />
          {[78, 172].map((wx) => <rect key={wx} x={wx} y="320" width="30" height="36" fill="#6db2d8" opacity="0.7" />)}
          <rect x="125" y="364" width="30" height="56" fill="#1c3f94" opacity="0.8" />
          <rect x="30" y="420" width="220" height="6" fill="#3f8f6b" />
        </g> : <g>
          {b.toit === "mansarde" && <path d={`M40 ${haut}L58 ${haut - 34}H222L240 ${haut}Z`} fill="#5d6b78" />}
          {b.toit === "pente" && <path d={`M40 ${haut}L140 ${haut - 44}L240 ${haut}Z`} fill="#c2452d" opacity="0.8" />}
          {b.toit === "plat" && <rect x="36" y={haut - 8} width="208" height="8" fill="#5d6b78" />}
          {Array.from({ length: niv }, (_, i) => <g key={i}>
            <rect x="40" y={etage(i)} width="200" height={h} fill={i === e ? "#c9924e" : b.toit === "plat" ? "#dfe3e4" : "#efe6d6"} stroke="#33475c" strokeWidth="1.5" className="va" />
            {[58, 104, 150].map((wx) => <rect key={wx} x={wx} y={etage(i) + 10} width="24" height="26" fill={i === e ? "#f8f9f8" : "#6db2d8"} opacity="0.75" />)}
            <text className="g f" x="32" y={etage(i) + 28}>{i}</text>
          </g>)}
          <rect x="200" y={haut} width="30" height={niv * h} fill={a === "oui" ? "#1c3f94" : "none"} opacity="0.85" stroke={a === "oui" ? "none" : "#9aa3ab"} strokeDasharray="5 5" className="va" />
          {a === "oui" && <text className="c b" x="215" y={bas - 12} style={{ fontSize: 12 }}>asc.</text>}
          <rect x="20" y={bas} width="240" height="6" fill="#33475c" />
        </g>}
        <text className="g" x="290" y="58">Avant le chantier</text>
        {vues.map((l, i) => <g key={l.nom} className="va">
          <circle cx="300" cy={92 + i * 58} r="8" fill={couleurs[l.niveau]} />
          <text x="318" y={98 + i * 58}>{l.nom}</text>
          <text className="g" x="318" y={120 + i * 58}>{l.note}</text>
        </g>)}
      </>}>
      <Choix legende="Votre immeuble" options={types.map((id) => ({ id, nom: batis[id].nom }))} valeur={t} choisir={setT} />
      {!maison && <Curseur nom="Votre étage" valeur={e} min={0} max={6} affiche={e === 0 ? "Rez-de-chaussée" : `${e}e`} changer={setE} />}
      {!maison && <Choix legende="L’accès" options={ascOpts} valeur={a} choisir={setA} />}
      <Cases legende="Vos travaux" options={travauxOpts} valeurs={x} changer={setX} />
    </Banc>
  );
}
