import * as electricite from "./electricite";
import * as energie from "./energie";
import * as extension from "./extension";
import * as facade from "./facade";
import * as maconnerie from "./maconnerie";
import * as menuiserie from "./menuiserie";
import * as peinture from "./peinture";
import * as platrerie from "./platrerie";
import * as plomberie from "./plomberie";
import * as prixext from "./prixext";
import * as prix2 from "./prix2";
import * as sols from "./sols";
import * as toit from "./toit";
import * as entreprise from "./entreprise";
import * as devis2 from "./devis2";
import * as zdeps from "./zdeps";
import * as zhubs from "./zhubs";
import * as zparis1 from "./zparis1";
import * as zparis2 from "./zparis2";
import * as zvilles from "./zvilles";

/** Toutes les pages de métier écrites sous forme de fiche. */
export const fiches = [peinture, electricite, plomberie, sols, platrerie, maconnerie, menuiserie, energie, facade, toit, extension, prixext, prix2, zhubs, zparis1, zparis2, zdeps, zvilles, entreprise, devis2].flatMap((m) => Object.values(m));
