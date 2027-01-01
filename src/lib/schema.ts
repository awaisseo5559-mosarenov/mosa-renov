import { absolu, site } from "@/content/site";
import { coupe, faq, meta, metiers } from "@/content/accueil";
import { page, parents, type Page } from "@/content/arborescence";

const ID = {
  entreprise: absolu("/#entreprise"),
  site: absolu("/#site"),
  accueil: absolu("/#page"),
};

const departements = [
  "Paris", "Hauts-de-Seine", "Seine-Saint-Denis", "Val-de-Marne",
  "Seine-et-Marne", "Yvelines", "Essonne", "Val-d’Oise",
];

const zone = departements.map((name) => ({ "@type": "AdministrativeArea", name, containedInPlace: { "@type": "AdministrativeArea", name: "Île-de-France" } }));

/** N'émet que des informations réelles : un champ vide dans site.ts n'apparaît pas. */
function entreprise() {
  return {
    "@type": "GeneralContractor",
    "@id": ID.entreprise,
    name: site.nom,
    url: absolu("/"),
    logo: absolu("/logo.png"),
    image: absolu("/images/salle-a-manger-haussmannienne.webp"),
    description: meta.description,
    areaServed: zone,
    knowsLanguage: "fr",
    ...(site.telephone && { telephone: site.telephone }),
    ...(site.email && { email: site.email }),
    ...(site.adresse && {
      address: {
        "@type": "PostalAddress",
        streetAddress: site.adresse.rue,
        postalCode: site.adresse.codePostal,
        addressLocality: site.adresse.ville,
        addressCountry: "FR",
      },
    }),
    ...(site.siret && { identifier: { "@type": "PropertyValue", propertyID: "SIRET", value: site.siret } }),
    ...(site.profils.length && { sameAs: site.profils }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Travaux de rénovation",
      itemListElement: [...coupe.lieux, ...metiers.liste].map(({ chemin, texte }) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: page(chemin).nom,
          description: texte,
          url: absolu(chemin),
          provider: { "@id": ID.entreprise },
        },
      })),
    },
  };
}

const siteWeb = () => ({
  "@type": "WebSite",
  "@id": ID.site,
  url: absolu("/"),
  name: site.nom,
  inLanguage: "fr-FR",
  publisher: { "@id": ID.entreprise },
});

export const grapheAccueil = () => ({
  "@context": "https://schema.org",
  "@graph": [
    entreprise(),
    siteWeb(),
    {
      "@type": "WebPage",
      "@id": ID.accueil,
      url: absolu("/"),
      name: meta.titre,
      description: meta.description,
      inLanguage: "fr-FR",
      isPartOf: { "@id": ID.site },
      about: { "@id": ID.entreprise },
      primaryImageOfPage: { "@type": "ImageObject", url: absolu("/images/salle-a-manger-haussmannienne.webp") },
    },
    {
      "@type": "FAQPage",
      "@id": absolu("/#questions"),
      isPartOf: { "@id": ID.accueil },
      mainEntity: faq.liste.map(({ q, r }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: r },
      })),
    },
  ],
});

const ariane = (p: Page) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ chemin: "/", nom: "Accueil" }, ...parents(p.chemin), p].map((x, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: x.nom,
    item: absolu(x.chemin),
  })),
});

export const graphePage = (p: Page) => ({ "@context": "https://schema.org", ...ariane(p) });

const auteur = () => ({ "@type": "GeneralContractor", "@id": ID.entreprise, name: site.nom, url: absolu("/"), logo: absolu("/logo.png"), image: absolu("/images/salle-a-manger-haussmannienne.webp"), ...(site.telephone && { telephone: site.telephone }) });

/** Page de contact : rattachée à l'entreprise. */
export const grapheContact = (p: Page, c: { titre: string; description: string }) => {
  const url = absolu(p.chemin);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...auteur(), areaServed: zone, ...(site.email && { email: site.email }), contactPoint: { "@type": "ContactPoint", contactType: "customer service", url, availableLanguage: "fr", ...(site.telephone && { telephone: site.telephone }) } },
      siteWeb(),
      { "@type": "ContactPage", "@id": `${url}#page`, url, name: c.titre, description: c.description, inLanguage: "fr-FR", isPartOf: { "@id": ID.site }, about: { "@id": ID.entreprise }, breadcrumb: { "@id": `${url}#ariane` } },
      { ...ariane(p), "@id": `${url}#ariane` },
    ],
  };
};

/** Page de photos : chaque image est décrite et rattachée à l'entreprise. */
export const grapheGalerie = (p: Page, c: { titre: string; description: string }, images: { url: string; texte: string }[]) => {
  const url = absolu(p.chemin);
  return {
    "@context": "https://schema.org",
    "@graph": [
      auteur(),
      siteWeb(),
      { "@type": ["CollectionPage", "ImageGallery"], "@id": `${url}#page`, url, name: c.titre, description: c.description, inLanguage: "fr-FR", isPartOf: { "@id": ID.site }, about: { "@id": ID.entreprise }, breadcrumb: { "@id": `${url}#ariane` }, image: images.map((i) => ({ "@type": "ImageObject", contentUrl: absolu(i.url), caption: i.texte, creator: { "@id": ID.entreprise } })) },
      { ...ariane(p), "@id": `${url}#ariane` },
    ],
  };
};

type ContenuArticle = { titre: string; description: string; image: string; date: string; faq: { q: string; r: string }[] };

/** Un conseil : article signé par l'entreprise, avec sa date et ses questions. */
export const grapheArticle = (p: Page, c: ContenuArticle) => {
  const url = absolu(p.chemin);
  return {
    "@context": "https://schema.org",
    "@graph": [
      auteur(),
      siteWeb(),
      {
        "@type": "Article", "@id": `${url}#article`, headline: c.titre, description: c.description, image: absolu(c.image), datePublished: c.date, dateModified: c.date, inLanguage: "fr-FR",
        author: { "@id": ID.entreprise }, publisher: { "@id": ID.entreprise }, isPartOf: { "@id": ID.site }, mainEntityOfPage: url,
      },
      { ...ariane(p), "@id": `${url}#ariane` },
      { "@type": "FAQPage", "@id": `${url}#questions`, mainEntity: c.faq.map(({ q, r }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
    ],
  };
};

type ContenuService = { titre: string; description: string; image: string; faq: { q: string; r: string }[]; sousServices: Page[] };

/** Page de service : le service, son fil d'Ariane et ses questions, rattachés à l'entreprise décrite sur l'accueil. */
export const grapheService = (p: Page, c: ContenuService) => {
  const url = absolu(p.chemin);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "GeneralContractor", "@id": ID.entreprise, name: site.nom, url: absolu("/"), image: absolu("/images/salle-a-manger-haussmannienne.webp"), ...(site.telephone && { telephone: site.telephone }) },
      siteWeb(),
      {
        "@type": "WebPage", "@id": `${url}#page`, url, name: c.titre, description: c.description, inLanguage: "fr-FR",
        isPartOf: { "@id": ID.site }, about: { "@id": `${url}#service` }, breadcrumb: { "@id": `${url}#ariane` },
        primaryImageOfPage: { "@type": "ImageObject", url: absolu(c.image) },
      },
      {
        "@type": "Service", "@id": `${url}#service`, name: p.nom, serviceType: p.nom, description: c.description, url,
        provider: { "@id": ID.entreprise },
        areaServed: zone,
        hasOfferCatalog: {
          "@type": "OfferCatalog", name: p.nom,
          itemListElement: c.sousServices.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.nom, url: absolu(x.chemin) } })),
        },
      },
      { ...ariane(p), "@id": `${url}#ariane` },
      {
        "@type": "FAQPage", "@id": `${url}#questions`, isPartOf: { "@id": `${url}#page` },
        mainEntity: c.faq.map(({ q, r }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })),
      },
    ],
  };
};

type ContenuGuide = { titre: string; description: string; faq: { q: string; r: string }[]; guides: Page[] };

/** Page de prix : un guide publié par l'entreprise, la liste des guides détaillés et les questions. */
export const grapheGuide = (p: Page, c: ContenuGuide) => {
  const url = absolu(p.chemin);
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "GeneralContractor", "@id": ID.entreprise, name: site.nom, url: absolu("/"), image: absolu("/images/salle-a-manger-haussmannienne.webp"), ...(site.telephone && { telephone: site.telephone }) },
      siteWeb(),
      {
        "@type": "CollectionPage", "@id": `${url}#page`, url, name: c.titre, description: c.description, inLanguage: "fr-FR",
        isPartOf: { "@id": ID.site }, publisher: { "@id": ID.entreprise }, breadcrumb: { "@id": `${url}#ariane` },
        mainEntity: { "@type": "ItemList", itemListElement: c.guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.nom, url: absolu(g.chemin) })) },
      },
      { ...ariane(p), "@id": `${url}#ariane` },
      {
        "@type": "FAQPage", "@id": `${url}#questions`, isPartOf: { "@id": `${url}#page` },
        mainEntity: c.faq.map(({ q, r }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })),
      },
    ],
  };
};
