import { typo } from "@/lib/typo";
import type { Bref, Budget } from "@/components/Blocs";
import type { Contenu, Deroule, Entete, Illustre, Reperes } from "@/components/Service";
import { B, EAU, P, PLACO, R, SOLS, Z } from "@/content/liens";

export const chemin = B + "pose-wc-suspendu/";

export const meta: Contenu["meta"] = {
  titre: "Pose de WC suspendu à Paris : bâti-support, hauteur | Mosa Renov",
  description:
    "Pose de WC suspendu à Paris et en Île-de-France : bâti-support Geberit ou Grohe, mur porteur ou placo, hauteur d’assise. Trouvez le bon bâti. Devis gratuit.",
};

export const entree = typo<Contenu["entree"]>({
  court: "WC suspendu",
  titre: "Pose de WC suspendu",
  texte: "Le sol se lave d’un geste, le réservoir disparaît, la chasse se fait oublier. Tout repose sur un cadre en acier que l’on ne verra jamais.",
  ancre: "#bati",
  lien: "Quel bâti pour votre mur ?",
  photo: "wc-suspendu-bois-gris",
  alt: "WC suspendu blanc à côté d’une baignoire et d’un meuble vasque suspendu, murs gris et lames de bois",
});

export const bref: Bref = typo({
  texte:
    "La pose d’un WC suspendu demande un à trois jours, habillage compris. Un bâti-support en acier est fixé au mur ou au sol, il porte la cuvette et cache le réservoir. S’il est fixé correctement, l’ensemble est prévu pour supporter 400 kg. Seule vraie question : de quoi est fait votre mur ?",
  reperes: [
    ["Durée", "Un à trois jours, carrelage de l’habillage compris"],
    ["Charge admise", "400 kg pour les bâtis conformes à la norme"],
    ["Épaisseur", "Quinze à vingt centimètres pris sur la pièce"],
    ["Budget", "Les bonnes marques existent en plusieurs gammes"],
  ],
});

export const bati: Entete = typo({
  titre: "Quel bâti-support pour votre mur ?",
  texte: "Indiquez le mur, la profondeur de la pièce et la hauteur qui vous convient. La coupe montre le bon montage et la place qui reste devant.",
  note: "Dessin à l’échelle avec une cuvette de 53 cm. Avec une cuvette compacte de 48 cm, on regagne cinq centimètres.",
});

export const details: Illustre = typo({
  titre: "Les détails qui font un beau WC",
  texte: "C’est la plus petite pièce de la maison et celle où l’on regarde le mur de plus près.",
  photo: "meuble-vasque-suspendu",
  alt: "Meuble vasque suspendu en bois clair avec deux vasques noires sur un mur bleu gris",
  liste: [
    { nom: "La plaque de commande", texte: "C’est la seule partie visible du mécanisme. Elle sert aussi de trappe : tout l’entretien du réservoir passe par là." },
    { nom: "La tablette", texte: "L’habillage s’arrête à un mètre vingt environ. En pierre, en bois verni ou carrelée, elle reçoit une plante et un livre.", chemin: SOLS + "carrelage/", lien: "Le carrelage" },
    { nom: "La cuvette sans bride", texte: "Il n’y a plus de rebord où le calcaire se cache. Le rinçage est plus franc et le ménage plus court." },
    { nom: "Le lave-mains", texte: "On profite du bâti pour faire passer l’eau. Un petit lave-mains tient dans vingt-cinq centimètres de profondeur.", chemin: B + "renovation-salle-d-eau-wc/", lien: "Rénover les WC" },
    { nom: "Le silence", texte: "Une bande souple entre le bâti et le mur, et une laine minérale dans l’habillage. La chambre d’à côté n’entend plus rien.", chemin: PLACO + "isolation-phonique/", lien: "L’isolation phonique" },
  ],
});

export const pour: Reperes = typo({
  titre: "Les inconvénients, dits franchement",
  texte: "Un WC suspendu n’est pas toujours le bon choix. Voici ce que l’on nous demande le plus souvent.",
  liste: [
    { nom: "Il ne fait pas gagner de profondeur", valeur: "Presque jamais", texte: "Le bâti prend la place de l’ancien réservoir. L’impression d’espace vient du sol dégagé, pas des centimètres." },
    { nom: "Et si le réservoir fuit ?", valeur: "Par la plaque", texte: "On accède au mécanisme en retirant la plaque, sans casser. Sur les grandes marques, les pièces se trouvent encore des années après." },
    { nom: "La cuvette peut-elle tomber ?", valeur: "Non, bien fixée", texte: "Les problèmes viennent d’un bâti vissé dans une cloison creuse sans renfort. D’où le choix du modèle autoportant, qui s’appuie sur le sol." },
    { nom: "Il faut toucher aux murs et au sol", valeur: "Oui", texte: "L’ancien WC laisse des trous et une marque au sol. On prévoit quelques carreaux ou l’on refait la pièce, qui est petite." },
  ],
});

export const deroule: Deroule = typo({
  titre: "Installer un WC suspendu, étape par étape",
  texte: "Le montage va vite. Le réglage de la hauteur et de l’aplomb demande plus de soin que de force.",
  etapes: [
    { nom: "Déposer l’ancien WC", duree: "Deux heures", texte: "Eau coupée, cuvette démontée, évacuation bouchée provisoirement. On contrôle l’état du tuyau et sa pente.", chemin: EAU + "plomberie-renovation/", lien: "La plomberie" },
    { nom: "Fixer le bâti", duree: "Une demi-journée", texte: "Au mur et au sol s’il est porteur, au sol seulement sinon. La hauteur se règle avec vous, assis sur un gabarit." },
    { nom: "Raccorder", duree: "Deux heures", texte: "Arrivée d’eau, évacuation, joint souple contre le bruit. On remplit et l’on vide plusieurs fois avant de refermer." },
    { nom: "Habiller", duree: "Une journée", texte: "Plaques pour pièces humides, vissées sur le cadre. Puis peinture ou carrelage, avec la trappe de la plaque déjà en place.", chemin: PLACO + "cloison-placo/", lien: "Le placo" },
    { nom: "Accrocher la cuvette", duree: "Une heure", texte: "Après séchage complet de la colle et des joints. Un cordon de silicone, la plaque, l’abattant, et c’est fini." },
  ],
});

export const budget: Budget = typo({
  titre: "Un WC suspendu, quel que soit le budget",
  texte: "Le bâti doit être bon, le reste se choisit librement. Voici notre façon de répartir.",
  postes: [
    { nom: "Le bâti-support", note: "La pièce que l’on ne change pas. Geberit et Grohe proposent des packs complets, souvent en promotion.", chemin: P + "pose-wc-suspendu/" },
    { nom: "L’emplacement", note: "Garder l’évacuation où elle est. Déplacer un WC d’un mètre coûte plus que le WC lui-même." },
    { nom: "L’habillage", note: "Du placo peint avec une tablette en bois. Le carrelage peut se limiter au mur du fond.", chemin: PLACO },
    { nom: "La cuvette", note: "Les modèles sans bride d’entrée de gamme sont déjà très bien. Le prix monte surtout avec le dessin." },
    { nom: "Grouper", note: "Si la salle de bain se refait aussi, le plombier et le carreleur ne viennent qu’une fois.", chemin: B },
    { nom: "Votre matériel", note: "Vous avez déjà acheté le pack ? Nous vérifions qu’il convient à votre mur, puis nous le posons." },
  ],
});

export const faq: Contenu["faq"] = typo({
  titre: "Vos questions sur le WC suspendu",
  liste: [
    { q: "Peut-on poser un WC suspendu sur un mur en placo ?", r: "Oui, avec un bâti autoportant. Il se fixe solidement au sol par de larges pieds, et la cloison ne porte rien. Le sol doit être résistant : une dalle béton, ou un plancher bois renforcé." },
    { q: "Quelle hauteur pour un WC suspendu ?", r: "Entre 40 et 43 cm du sol fini pour la plupart des gens, abattant compris. Autour de 46 à 48 cm, on s’assoit et l’on se relève plus facilement. C’est l’un des grands avantages du suspendu : on choisit." },
    { q: "Geberit, Grohe ou une autre marque ?", r: "Les deux tiennent leurs promesses et leurs pièces se trouvent partout. Regardez surtout la conformité à la norme, la garantie et la disponibilité des mécanismes. Une marque inconnue devient un souci le jour où il faut un joint." },
    { q: "Quels sont les inconvénients d’un WC suspendu ?", r: "Une pose plus longue qu’un WC classique, un habillage à créer, et des travaux au mur et au sol. En échange, le sol est libre, la hauteur est choisie et le réservoir est caché." },
    { q: "Combien de temps faut-il pour l’installer ?", r: "Une journée pour le bâti et l’habillage, puis le temps de séchage. Avec du carrelage, comptez deux à trois jours. Dans un logement avec un seul WC, on s’organise pour que vous en ayez un chaque soir." },
    { q: "Peut-on remplacer un WC posé au sol sans refaire la pièce ?", r: "Oui, si l’évacuation sort dans le mur. Si elle sort dans le sol, il faut un coude et un habillage un peu plus épais. La trace de l’ancien pied reste visible, d’où l’intérêt de garder quelques carreaux.", chemin: B + "renovation-salle-d-eau-wc/", lien: "Rénover les WC" },
    { q: "Combien coûte la pose d’un WC suspendu ?", r: "Le bâti et la cuvette comptent pour une moitié, l’habillage et la plomberie pour l’autre. Donnez-nous votre budget et une photo du mur : nous vous disons ce qui est possible, et le prix se discute.", chemin: P + "pose-wc-suspendu/", lien: "Ce qui fait bouger le prix" },
  ],
});

export const suite: Contenu["suite"] = { titre: "Dans la même pièce", texte: "Les pages qui complètent la pose d’un WC suspendu, et les arrondissements que nous couvrons." };
export const cheminsVoisins = [
  B + "renovation-salle-d-eau-wc/", B + "salle-de-bain-cle-en-main/", B + "remplacement-baignoire-par-douche/", EAU + "plomberie-renovation/", PLACO + "cloison-placo/", B, P + "pose-wc-suspendu/", R + "renovation-appartement-paris/renovation-appartement-ancien/",
  Z + "paris-2/", Z + "paris-9/", Z + "paris-14/", Z + "paris-17/",
];
