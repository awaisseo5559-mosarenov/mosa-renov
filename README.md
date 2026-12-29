# Mosa Renov

Site Next.js (Node 20 ou plus).

```bash
npm install
npm run dev
```

| À modifier | Fichier |
| --- | --- |
| Téléphone, e-mail, adresse, SIRET, assurance | `src/content/site.ts` |
| Textes de l'accueil | `src/content/accueil.ts` |
| Arborescence, menus, liens internes, sitemap | `src/content/arborescence.ts` |
| Domaine public et envoi des devis | `.env.local`, modèle dans `.env.example` |

Une page de l'arborescence reste en `noindex` et hors du sitemap tant qu'elle n'a pas `pret: true`.
Le site est visible des moteurs en production. `NEXT_PUBLIC_INDEXATION=non` met tout en `noindex`.

Sources : contours des arrondissements, opendata.paris.fr (ODbL). Photos d'illustration, Unsplash :
1505409628601-edc9af17fda6, 1606591354685-c4549562f441, 1693985120993-e9b203ce7631, 1576446470246-499c738d1c8e,
1706622710966-331f0d5127e5, 1761053133165-0f3acdaf1770, 1523413555809-0fb1d4da238d, 1768321913857-431dc5fe553a,
1517581177682-a085bb7ffb15, 1659930087003-2d64e33181f7, 1709405170559-32ea2e900a36, 1609885447210-5901f870df67,
1613849925362-38fb4c16ff36.
