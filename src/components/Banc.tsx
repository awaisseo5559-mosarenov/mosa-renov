"use client";

import Joindre from "@/components/Joindre";

/** Le cadre de tous les outils de métier : le dessin à gauche, les réglages et la réponse à droite. */
export default function Banc({ vue, titre, texte, message, children, classe = "", boite = "0 0 680 460", dit }: { vue: React.ReactNode; titre: string; texte: React.ReactNode; message: string; children: React.ReactNode; classe?: string; boite?: string; dit: string }) {
  return (
    <div className={`planbain banc ${classe}`}>
      <div className="planbain-vue"><svg viewBox={boite} role="img" aria-label={dit}>{vue}</svg></div>
      <form className="planbain-choix" onSubmit={(e) => e.preventDefault()}>
        {children}
        <div className="pb-verdict" aria-live="polite"><strong key={titre}>{titre}</strong><p>{texte}</p></div>
        <Joindre message={message} />
      </form>
    </div>
  );
}
