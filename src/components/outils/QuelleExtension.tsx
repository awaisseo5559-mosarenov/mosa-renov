"use client";

import { useState } from "react";
import Banc from "@/components/Banc";
import { Cases, Choix } from "@/components/Reglages";

const jardins = [{ id: "grand", nom: "Un grand jardin" }, { id: "petit", nom: "Un petit jardin" }, { id: "aucun", nom: "Presque pas de jardin" }] as const;
const greniers = [{ id: "haut", nom: "Hauts, charpente libre" }, { id: "fermettes", nom: "Hauts, en fermettes" }, { id: "bas", nom: "Bas ou inexistants" }] as const;
const extras = [{ id: "garage", nom: "Un garage accolé" }, { id: "lumiere", nom: "Je rêve de lumière" }] as const;
type Zone = "combles" | "garage" | "sol" | "veranda" | "etage";

export default function QuelleExtension() {
  const [j, setJ] = useState<(typeof jardins)[number]["id"]>("petit"), [c, setC] = useState<(typeof greniers)[number]["id"]>("bas"), [x, setX] = useState<("garage" | "lumiere")[]>(["garage"]);
  const g = x.includes("garage"), l = x.includes("lumiere");
  const ordre: Zone[] = [c !== "bas" ? "combles" : null, g ? "garage" : null, j !== "aucun" ? (l ? "veranda" : "sol") : null, j !== "grand" ? "etage" : null].filter(Boolean) as Zone[];
  const z = ordre[0] ?? "etage";
  const noms: Record<Zone, string> = { combles: "Aménager les combles", garage: "Transformer le garage", sol: "Construire au sol", veranda: "Une véranda", etage: "Surélever" };
  const textes: Record<Zone, string> = {
    combles: c === "fermettes" ? "Vos combles sont hauts : c’est la surface la moins chère à gagner. Les fermettes demanderont un calcul d’ingénieur pour libérer l’espace." : "Vos combles sont hauts et la charpente est libre : c’est la surface la moins chère à gagner, sans toucher au jardin.",
    garage: "Les murs, le toit et la dalle sont déjà là. Un bureau ou une chambre de plain-pied, en quelques semaines.",
    sol: j === "grand" ? "Votre jardin le permet : une extension en bois ou en parpaing prolonge le séjour ou la cuisine." : "Le jardin est petit : une extension au sol reste possible, mais pensez aussi à surélever.",
    veranda: "Une pièce de lumière sur le jardin. Choisissez bien l’orientation et le toit.",
    etage: "Le jardin est trop précieux pour en prendre un mètre : on monte d’un étage, après une étude de structure.",
  };
  const on = (k: Zone) => (k === z ? "#c9924e" : ordre.includes(k) ? "#c9924e55" : "transparent"), tr = (k: Zone) => (ordre.includes(k) ? "#1c3f94" : "#9aa3ab");
  const sol = 380, jw = j === "grand" ? 250 : j === "petit" ? 140 : 40;
  return (
    <Banc dit={`Maison avec ${jardins.find((o) => o.id === j)!.nom.toLowerCase()}, combles ${greniers.find((o) => o.id === c)!.nom.toLowerCase()}. Piste conseillée : ${noms[z]}.`} titre={noms[z]} texte={`${textes[z]}${ordre.length > 1 ? ` Autres pistes : ${ordre.slice(1).map((k) => noms[k].toLowerCase()).join(", ")}.` : ""}`} message={`Extension : ${jardins.find((o) => o.id === j)!.nom.toLowerCase()}, combles ${greniers.find((o) => o.id === c)!.nom.toLowerCase()}${g ? ", garage accolé" : ""}. Piste : ${noms[z].toLowerCase()}.`}
      vue={<>
        <rect x="0" y="0" width="680" height="460" fill="#e7eef1" /><rect x="0" y={sol} width="680" height="80" fill="#a9bf8f" />
        <rect x={660 - jw} y={sol} width={jw} height="14" fill="#8fae73" className="va" />
        <rect x="250" y="80" width="200" height="80" fill={on("etage")} stroke={tr("etage")} strokeWidth="2" strokeDasharray="8 6" className="va" />
        <rect x="250" y="160" width="200" height={sol - 160} fill="#efe6d4" stroke="#33475c" strokeWidth="2" />
        <path d="M236 168L350 90L464 168Z" fill={c === "bas" ? "#a9512f" : on("combles")} stroke="#5a2a17" strokeWidth="3" className="va" />
        {c === "fermettes" && <path d="M268 166L310 130L330 166L350 104L370 166L390 130L432 166" fill="none" stroke="#6d431d" strokeWidth="3" />}
        {c === "bas" && <path d="M250 160L350 140L450 160" fill="none" stroke="#5a2a17" strokeWidth="3" />}
        {g && <rect x="130" y="270" width="120" height={sol - 270} fill={on("garage")} stroke={tr("garage")} strokeWidth="2" className="va" />}
        {g && Array.from({ length: 4 }, (_, i) => <path key={i} d={`M146 ${296 + i * 18}h88`} stroke="#9aa3ab" strokeWidth="3" />)}
        {j !== "aucun" && <rect x="450" y="250" width={Math.min(150, jw - 40)} height={sol - 250} fill={ordre.includes("veranda") ? on("veranda") : on("sol")} stroke={ordre.includes("veranda") || ordre.includes("sol") ? "#1c3f94" : "#9aa3ab"} strokeWidth="2" strokeDasharray={l ? "4 4" : "8 6"} className="va" />}
        {[300, 380].map((x2) => <rect key={x2} x={x2} y="210" width="40" height="50" fill="#1c3f94" opacity="0.8" />)}<rect x="330" y="300" width="40" height="80" fill="#33475c" />
        <text className="c" x="350" y="62">Surélévation</text><text className="c" x="350" y="196" style={{ fill: c === "bas" ? "#8a9199" : "#0f1b2d" }}>Combles</text>
        {g && <text className="c" x="190" y="258">Garage</text>}{j !== "aucun" && <text className="c" x={450 + Math.min(150, jw - 40) / 2} y="238">{l ? "Véranda" : "Extension"}</text>}
        <text className="g" x="24" y="440">Le cadre doré montre la piste la plus simple.</text>
      </>}>
      <Choix legende="Le terrain" options={jardins} valeur={j} choisir={setJ} />
      <Choix legende="Les combles" options={greniers} valeur={c} choisir={setC} />
      <Cases legende="Votre maison" options={extras} valeurs={x} changer={setX} />
    </Banc>
  );
}
