"use client";

import Link from "next/link";
import { useState } from "react";
import paris from "@/content/paris.json";

const ord = (n: number) => (n === 1 ? "er" : "e");

export default function Carte({ notes }: { notes: string[] }) {
  const [n, setN] = useState(15);
  const a = paris.a[n - 1];
  return (
    <div className="carte">
      <svg viewBox={`-6 -6 ${paris.w + 12} ${paris.h + 12}`} aria-label="Carte des arrondissements de Paris" role="group">
        {paris.a.map((x) => (
          <Link key={x.n} href={`/zones-intervention/paris/paris-${x.n}/`} aria-label={`Paris ${x.n}, ${x.nom} : rénovation`} className={x.n === n ? "actif" : undefined} onPointerEnter={() => setN(x.n)} onFocus={() => setN(x.n)}>
            <path d={x.d} />
            <text x={x.cx} y={x.cy} dy="0.35em" aria-hidden="true">{x.n}</text>
          </Link>
        ))}
      </svg>
      <div className="plaque-cadre">
        <div className="plaque" key={n}>
          <span>{n}<sup>{ord(n)}</sup> Arr<sup>t</sup></span>
          <strong>{a.nom}</strong>
        </div>
        <p key={`note-${n}`}>{notes[n - 1]}</p>
        <Link className="lien" key={`lien-${n}`} href={`/zones-intervention/paris/paris-${n}/`}>{`Rénover dans le ${n}${ord(n)}`}</Link>
      </div>
    </div>
  );
}
