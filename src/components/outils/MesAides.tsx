"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix } from "@/components/Reglages";

const qui = [{ id: "occupant", nom: "Propriétaire occupant" }, { id: "bailleur", nom: "Propriétaire bailleur" }, { id: "locataire", nom: "Locataire" }] as const;
const ages = [{ id: "neuf", nom: "Moins de 2 ans" }, { id: "moyen", nom: "2 à 15 ans" }, { id: "vieux", nom: "Plus de 15 ans" }] as const;
const dpes = [{ id: "ad", nom: "A à D" }, { id: "e", nom: "E" }, { id: "fg", nom: "F ou G" }, { id: "nsp", nom: "Je ne sais pas" }] as const;
const revenus = [{ id: "tm", nom: "Très modestes" }, { id: "m", nom: "Modestes" }, { id: "i", nom: "Intermédiaires" }, { id: "s", nom: "Supérieurs" }] as const;
const travauxOpts = [
  { id: "isoler", nom: "Isoler murs, toit ou sols" },
  { id: "fenetres", nom: "Changer les fenêtres" },
  { id: "pac", nom: "Pompe à chaleur" },
  { id: "adapter", nom: "Douche de plain-pied, WC adaptés" },
  { id: "deco", nom: "Cuisine, sols, peintures" },
] as const;
const ageOpts = [{ id: "70", nom: "Une personne de 70 ans ou plus vit ici" }] as const;
type Q = (typeof qui)[number]["id"]; type A = (typeof ages)[number]["id"]; type D = (typeof dpes)[number]["id"]; type R = (typeof revenus)[number]["id"];
type T = (typeof travauxOpts)[number]["id"];

/** 2 : possible, 1 : à vérifier, 0 : non. */
type Aide = { court: string; nom: string; note: string; s: 0 | 1 | 2 };
const couleurs = ["#b9c2c9", "#c9924e", "#3f8f6b"];

/**
 * Les aides à étudier selon le profil et les travaux. Règles générales de 2026, volontairement prudentes :
 * le verdict renvoie toujours vers France Rénov’, seul à pouvoir fixer les droits d’un foyer.
 */
export default function MesAides() {
  const [q, setQ] = useState<Q>("occupant"), [a, setA] = useState<A>("vieux"), [d, setD] = useState<D>("fg"), [r, setR] = useState<R>("m");
  const [x, setX] = useState<T[]>(["isoler", "fenetres"]), [s, setS] = useState<"70"[]>([]);
  const has = (t: T) => x.includes(t), energie = has("isoler") || has("fenetres") || has("pac"), autre = has("adapter") || has("deco") || x.length === 0;
  const proprio = q !== "locataire";

  const tva: Aide = a === "neuf" ? { court: "TVA", nom: "TVA à 20 %", note: "Logement de moins de deux ans", s: 0 }
    : energie && autre ? { court: "TVA", nom: "TVA à 5,5 % et 10 %", note: "Énergie à 5,5 %, le reste à 10 %", s: 2 }
    : energie ? { court: "TVA", nom: "TVA à 5,5 %", note: "Une mention sur le devis suffit", s: 2 }
    : { court: "TVA", nom: "TVA à 10 %", note: "Amélioration et entretien", s: 2 };
  const ampleur: Aide = { court: "MPR", nom: "MaPrimeRénov’ d’ampleur", ...(!proprio ? { note: "Réservée aux propriétaires", s: 0 }
    : a !== "vieux" ? { note: "Logement de plus de 15 ans", s: 0 }
    : d === "ad" ? { note: "Pour les classes E, F et G", s: 0 }
    : !has("isoler") && !has("fenetres") ? { note: "Deux postes d’isolation au moins", s: 0 }
    : d === "nsp" ? { note: "Un diagnostic énergie d’abord", s: 1 }
    : has("isoler") ? { note: "Deux classes gagnées, accompagné", s: 2 }
    : { note: "Il faudra isoler en plus", s: 1 }) } as Aide;
  const geste: Aide = { court: "MPR", nom: "MaPrimeRénov’ par geste", ...(!has("pac") ? { note: "En 2026, surtout le chauffage", s: 0 }
    : !proprio ? { note: "Réservée aux propriétaires", s: 0 }
    : r === "s" ? { note: "Fermée aux revenus supérieurs", s: 0 }
    : a !== "vieux" ? { note: "Logement de plus de 15 ans", s: 0 }
    : { note: "Pompe à chaleur, à vérifier", s: 1 }) } as Aide;
  const ptz: Aide = { court: "PTZ", nom: "Éco-prêt à taux zéro", ...(!energie ? { note: "Pour les travaux d’énergie", s: 0 }
    : !proprio ? { note: "Réservé aux propriétaires", s: 0 }
    : a === "neuf" ? { note: "Logement de plus de deux ans", s: 0 }
    : { note: "Sans condition de revenus", s: 2 }) } as Aide;
  const cee: Aide = { court: "CEE", nom: "Prime énergie (CEE)", ...(!energie ? { note: "Pour les travaux d’énergie", s: 0 }
    : { note: "À demander avant de signer", s: 2 }) } as Aide;
  const adapt: Aide = { court: "MPA", nom: "MaPrimeAdapt’", ...(!has("adapter") ? { note: "Pour adapter le logement", s: 0 }
    : r === "i" || r === "s" ? { note: "Revenus modestes seulement", s: 0 }
    : q === "bailleur" ? { note: "Selon votre locataire", s: 1 }
    : !s.length ? { note: "Avant 70 ans, sous conditions", s: 1 }
    : { note: "Avec un accompagnateur agréé", s: 2 }) } as Aide;

  const aides = [tva, ampleur, geste, ptz, cee, adapt];
  const oui = aides.filter((v) => v.s === 2).length, voir = aides.filter((v) => v.s === 1).length;
  const titre = oui + voir === 0 ? "Peu d’aides pour ce projet"
    : `${oui} aide${oui > 1 ? "s" : ""} possible${oui > 1 ? "s" : ""}${voir ? `, ${voir} à vérifier` : ""}`;
  const texte = `${energie ? "Les aides à l’énergie demandent une entreprise RGE pour chaque poste concerné, et la prime énergie se signe avant le devis. " : ""}Les règles de MaPrimeRénov’ ont beaucoup changé en 2026 : un rendez-vous gratuit avec France Rénov’ fixe ce qui vous revient vraiment.`;
  const pile = aides.filter((v) => v.s > 0);
  const nom = <V extends string>(l: readonly { id: V; nom: string }[], v: V) => l.find((o) => o.id === v)!.nom.toLowerCase();

  return (
    <Banc dit={`${titre}. ${aides.map((v) => `${v.nom} : ${v.note}`).join(". ")}.`} titre={titre} texte={texte}
      message={`Aides à étudier : ${aides.filter((v) => v.s > 0).map((v) => v.nom).join(", ") || "aucune"}. Profil : ${nom(qui, q)}, logement de ${nom(ages, a)}, DPE ${dpes.find((o) => o.id === d)!.nom}, revenus ${nom(revenus, r)}${s.length ? ", une personne de 70 ans ou plus" : ""}. Travaux : ${x.map((v) => nom(travauxOpts, v)).join(", ") || "à définir"}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#eef1f2" />
        <ellipse cx="135" cy="418" rx="96" ry="18" fill="#d5dde3" />
        {pile.map((v, i) => {
          const y = 392 - i * 40;
          return <g key={v.nom} className="va" style={{ transform: `translateY(${y - 392}px)` }}>
            <path d="M55 392v18a80 16 0 0 0 160 0v-18" fill={v.s === 2 ? "#a8723a" : "#eef1f2"} stroke={v.s === 2 ? "none" : "#c9924e"} strokeWidth="2" strokeDasharray={v.s === 2 ? undefined : "6 5"} />
            <ellipse cx="135" cy="392" rx="80" ry="16" fill={v.s === 2 ? "#c9924e" : "#eef1f2"} stroke={v.s === 2 ? "#a8723a" : "#c9924e"} strokeWidth="2" strokeDasharray={v.s === 2 ? undefined : "6 5"} />
            <text className={v.s === 2 ? "c b" : "c"} x="135" y="398" style={{ fontSize: 14, letterSpacing: "0.08em" }}>{v.court}</text>
          </g>;
        })}
        {!pile.length && <text className="c g" x="135" y="380">Rien à empiler</text>}
        <text className="g" x="290" y="58">Les aides à étudier</text>
        {aides.map((v, i) => <g key={v.nom} className="va" opacity={v.s ? 1 : 0.62}>
          <circle cx="300" cy={92 + i * 58} r="8" fill={couleurs[v.s]} />
          <text x="318" y={98 + i * 58}>{v.nom}</text>
          <text className="g" x="318" y={120 + i * 58}>{v.note}</text>
        </g>)}
      </>}>
      <Choix legende="Vous êtes" options={qui} valeur={q} choisir={setQ} />
      <Choix legende="Le logement a" options={ages} valeur={a} choisir={setA} />
      <Choix legende="Son diagnostic énergie (DPE)" options={dpes} valeur={d} choisir={setD} />
      <Choix legende="Les revenus du foyer, selon la grille de l’Anah" options={revenus} valeur={r} choisir={setR} />
      <Cases legende="Vos travaux" options={travauxOpts} valeurs={x} changer={setX} />
      <Cases legende="Chez vous" options={ageOpts} valeurs={s} changer={setS} />
    </Banc>
  );
}
