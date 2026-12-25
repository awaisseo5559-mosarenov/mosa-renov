"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Etape } from "@/content/appartement";
import { animationsActives } from "@/lib/anim";

type Nommee = Etape & { liensNommes: { chemin: string; nom: string }[] };
type Piece = { nom: string; x: number; y: number; s: number };
type Moteur = NonNullable<ReturnType<typeof import("@/lib/maquette").creerMaquette>>;

/** Sans animation, chaque étape s'arrête à l'instant le plus parlant : le jaune et le bleu y sont visibles. */
const ARRET = [0, 0.58, 1.58, 3, 4, 5];
/** Où s'arrêter dans l'étape quand on la choisit au bouton. */
const REPERE = [0.1, 0.12, 0.3, 0.72, 0.72, 0.8];

const surface = (s: number) => `${s}`.replace(".", ",");

/**
 * L'appartement en maquette : la section reste en place, le défilement fait avancer le chantier.
 * Le moteur 3D n'est chargé qu'à l'approche. Sans WebGL2 ou sans script, une image prend sa place.
 * Animations coupées : on passe d'une étape à l'autre sans mouvement de caméra.
 */
export default function Maquette({ etapes, pieces }: { etapes: Nommee[]; pieces: { avant: Piece[]; apres: Piece[] } }) {
  const n = etapes.length;
  const [etape, setEtape] = useState(0);
  const [prete, setPrete] = useState(false);
  const course = useRef<HTMLDivElement>(null);
  const toile = useRef<HTMLCanvasElement>(null);
  const choix = useRef<HTMLElement>(null);
  const noms = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let moteur: Moteur | null = null;
    let image = 0, fini = false, t = -1, cible = 0, avant = 0, derniere = -1;
    const anim = animationsActives();
    const cv = toile.current!;
    const etiquettes = [...noms.current!.children] as HTMLElement[];
    const points = [...pieces.avant.map((p) => ({ ...p, apres: false })), ...pieces.apres.map((p) => ({ ...p, apres: true }))];

    const mesurer = () => {
      const r = course.current!.getBoundingClientRect();
      const reste = r.height - innerHeight;
      const q = reste > 50 ? Math.min(1, Math.max(0, -r.top / reste)) * n : 0;
      const i = Math.min(n - 1, Math.floor(q));
      if (i !== derniere) { derniere = i; setEtape(i); }
      // Le chantier avance pendant qu'on lit le texte de l'étape, puis marque un arrêt.
      const f = Math.min(1, q - i);
      const apres = i < n - 1 ? (Math.max(0, f - 0.8) / 0.2) * 0.45 : 0;
      cible = !anim ? ARRET[i] : i === 0 ? Math.max(0, (f - 0.5) / 0.5) * 0.45 : i - 0.55 + Math.min(1, f / 0.65) * 0.55 + apres;
      demander();
    };
    const rendu = (ms: number) => {
      image = 0;
      if (!moteur) return;
      const dt = Math.min(60, ms - avant || 16);
      avant = ms;
      t = t < 0 || !anim ? cible : t + (cible - t) * (1 - Math.exp(-dt / 130));
      if (Math.abs(cible - t) < 0.0015) t = cible;
      moteur.dessiner(t, !anim);
      points.forEach((p, k) => {
        const [x, y] = moteur!.situer(p.x, p.y, p.apres ? 0.95 : 0.1);
        const v = p.apres ? (t - 4.8) / 0.2 : 1 - (t - 0.15) / 0.25;
        const s = etiquettes[k].style;
        s.transform = `translate(${(x * cv.clientWidth).toFixed(1)}px, ${(y * cv.clientHeight).toFixed(1)}px) translate(-50%, -50%)`;
        s.opacity = String(Math.min(1, Math.max(0, v)));
      });
      if (t !== cible) demander();
    };
    const demander = () => { if (!image && !fini && moteur) image = requestAnimationFrame(rendu); };
    const tailler = () => {
      const { clientWidth: l, clientHeight: h } = cv;
      if (!moteur || !l || !h) return;
      const k = Math.min(2, Math.max(1.5, devicePixelRatio), Math.sqrt(3.4e6 / (l * h)));
      moteur.dimensionner(Math.round(l * k), Math.round(h * k));
      demander();
    };

    const ro = new ResizeObserver(tailler);
    const approche = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      approche.disconnect();
      const [{ creerMaquette }, { boites }] = await Promise.all([import("@/lib/maquette"), import("@/content/maquette")]);
      if (fini) return;
      moteur = creerMaquette(cv, boites);
      if (!moteur) return;
      ro.observe(cv);
      tailler();
      mesurer();
      setPrete(true);
    }, { rootMargin: "900px 0px" });
    approche.observe(course.current!);

    mesurer();
    addEventListener("scroll", mesurer, { passive: true });
    addEventListener("resize", mesurer);
    return () => {
      fini = true;
      cancelAnimationFrame(image);
      approche.disconnect();
      ro.disconnect();
      removeEventListener("scroll", mesurer);
      removeEventListener("resize", mesurer);
    };
  }, [n, pieces]);

  const aller = useCallback((i: number) => {
    const r = course.current!.getBoundingClientRect();
    scrollTo({ top: r.top + scrollY + ((r.height - innerHeight) * (i + REPERE[i])) / n, behavior: animationsActives() ? "smooth" : "auto" });
  }, [n]);

  useEffect(() => {
    const rang = choix.current!;
    const b = rang.children[etape] as HTMLElement;
    rang.scrollTo({ left: b.offsetLeft - (rang.clientWidth - b.offsetWidth) / 2, behavior: animationsActives() ? "smooth" : "auto" });
  }, [etape]);

  return (
    <div className="coupe-course maquette-course" ref={course} style={{ "--pieces": n } as React.CSSProperties}>
      <div className="coupe-corps">
        <div className={`maquette-vue${prete ? " maquette-vue--prete" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/maquette-appartement.webp" width={1500} height={1200} loading="lazy" alt="Maquette d’un trois-pièces parisien de 70 m² après travaux : cuisine ouverte sur le séjour, deux chambres, une salle de bain et une salle d’eau" />
          <canvas ref={toile} aria-hidden="true" />
          <div className="maquette-noms" ref={noms} aria-hidden="true">
            {[...pieces.avant, ...pieces.apres].map((p, i) => <span key={i}>{`${p.nom} ${surface(p.s)} m²`}</span>)}
          </div>
        </div>
        <nav className="coupe-choix" aria-label="Choisir une étape" ref={choix}>
          {etapes.map((e, i) => (
            <button key={e.court} type="button" aria-current={i === etape ? "true" : undefined} onClick={() => aller(i)}>{e.court}</button>
          ))}
        </nav>
        <ol className="coupe-liste">
          {etapes.map((e, i) => (
            <li key={e.court} className={i === etape ? "actif" : undefined}>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
              <ul className="liens">{e.liensNommes.map((x) => <li key={x.chemin}><Link href={x.chemin}>{x.nom}</Link></li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
