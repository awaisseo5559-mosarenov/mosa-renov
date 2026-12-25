"use client";

import { useEffect, useRef, useState } from "react";
import { planning } from "@/content/accueil";
import { animationsActives } from "@/lib/anim";

const { semaines, taches, notes } = planning;

/** Le planning se remplit au fil de la lecture, et le curseur permet de revenir sur une semaine. */
export default function Planning() {
  const [semaine, setSemaine] = useState(semaines);
  const cadre = useRef<HTMLDivElement>(null);
  const main = useRef(false);

  useEffect(() => {
    if (!animationsActives()) return;
    let image = 0;
    const calculer = () => {
      image = 0;
      if (main.current) return;
      const r = cadre.current!.getBoundingClientRect();
      const course = r.height - innerHeight;
      const t = course > 60 ? -r.top / course : (innerHeight * 0.85 - r.top) / (innerHeight * 0.7);
      setSemaine(Math.min(semaines, Math.max(0.4, t * 1.08 * semaines)));
    };
    const demander = () => { if (!image) image = requestAnimationFrame(calculer); };
    const reprendre = () => { main.current = false; };
    calculer();
    addEventListener("scroll", demander, { passive: true });
    addEventListener("wheel", reprendre, { passive: true });
    addEventListener("touchmove", reprendre, { passive: true });
    return () => {
      cancelAnimationFrame(image);
      removeEventListener("scroll", demander);
      removeEventListener("wheel", reprendre);
      removeEventListener("touchmove", reprendre);
    };
  }, []);

  const note = notes.findLastIndex((n) => semaine >= n.semaine - 1);
  const pct = (s: number) => `${(s / semaines) * 100}%`;

  return (
    <div className="planning-course" ref={cadre}>
      <div className="planning-fixe">
        <div className="planning-tete">
          <h2>{planning.titre}</h2>
          <p>{planning.texte}</p>
        </div>
        <div className="gantt">
          <div className="gantt-echelle" aria-hidden="true">
            {Array.from({ length: semaines }, (_, i) => <span key={i} className={semaine > i ? "passe" : undefined}>{i + 1}</span>)}
          </div>
          <ul>
            {taches.map((t) => {
              const fait = Math.min(1, Math.max(0, (semaine - t.debut) / (t.fin - t.debut)));
              return (
                <li key={t.nom} className={fait > 0 && fait < 1 ? "encours" : undefined}>
                  <span className="gantt-nom">{t.nom}</span>
                  <span className="sr">de la semaine {Math.floor(t.debut) + 1} à la semaine {Math.ceil(t.fin)}</span>
                  <span className="gantt-piste" aria-hidden="true">
                    <span className="gantt-barre" style={{ left: pct(t.debut), width: pct(t.fin - t.debut) }}>
                      <span style={{ transform: `scaleX(${fait})` }} />
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="gantt-curseur" style={{ "--c": semaine / semaines } as React.CSSProperties} aria-hidden="true" />
          <input
            className="gantt-controle"
            type="range" min={0.5} max={semaines} step={0.1} value={semaine}
            aria-label="Parcourir le planning" aria-valuetext={`Semaine ${Math.ceil(semaine)}`}
            onChange={(e) => { main.current = true; setSemaine(Number(e.target.value)); }}
          />
        </div>
        <ol className="planning-notes">
          {notes.map((n, i) => (
            <li key={n.titre} className={i === note ? "actif" : undefined}>
              <span className="planning-semaine">Semaine {n.semaine}</span>
              <h3>{n.titre}</h3>
              <p>{n.texte}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
