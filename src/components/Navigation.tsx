"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Page } from "@/content/arborescence";

type Entree = { nom: string; chemin: string; colonnes: (Page & { sous: Page[] })[] };

export default function Navigation({ menu }: { menu: Entree[] }) {
  const [ouvert, setOuvert] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const bascule = useRef<HTMLButtonElement>(null);
  const chemin = usePathname();

  const fermer = () => { setOuvert(null); setMobile(false); };

  useEffect(() => {
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(null);
      setMobile((m) => { if (m) bascule.current?.focus(); return false; });
    };
    const dehors = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node) && !bascule.current?.contains(e.target as Node)) setOuvert(null);
    };
    addEventListener("keydown", touche);
    addEventListener("pointerdown", dehors);
    return () => { removeEventListener("keydown", touche); removeEventListener("pointerdown", dehors); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-ouvert", mobile);
    return () => document.documentElement.classList.remove("menu-ouvert");
  }, [mobile]);

  return (
    <>
      <button ref={bascule} type="button" className="bascule" aria-expanded={mobile} aria-controls="navigation" onClick={() => setMobile(!mobile)}>
        {mobile ? "Fermer" : "Menu"}
      </button>
      <nav
        ref={nav}
        id="navigation"
        className={`nav${mobile ? " nav--ouverte" : ""}`}
        aria-label="Navigation principale"
        onPointerLeave={(e) => e.pointerType === "mouse" && setOuvert(null)}
        onClick={(e) => (e.target as HTMLElement).closest("a") && fermer()}
      >
        <ul>
          {menu.map((m, i) => (
            <li key={m.chemin} className={ouvert === i ? "ouvert" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && innerWidth >= 1100 && setOuvert(m.colonnes.length ? i : null)}>
              <Link href={m.chemin} aria-current={chemin === m.chemin ? "page" : undefined}>{m.nom}</Link>
              {m.colonnes.length > 0 && (
                <>
                  <button type="button" className="deplier" aria-expanded={ouvert === i} aria-label={`${m.nom} : voir les pages`} onClick={() => setOuvert(ouvert === i ? null : i)}>
                    <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5" /></svg>
                  </button>
                  <div className="volet">
                    <ul>
                      {m.colonnes.map((c) => (
                        <li key={c.chemin}>
                          <Link href={c.chemin}>{c.nom}</Link>
                          {c.sous.length > 0 && (
                            <ul>{c.sous.map((s) => <li key={s.chemin}><Link href={s.chemin}>{s.nom}</Link></li>)}</ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
