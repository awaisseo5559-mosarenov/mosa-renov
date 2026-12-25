import Article from "@/components/Article";
import { metaPage } from "@/components/Blocs";
import PetiteCuisine from "@/components/outils/PetiteCuisine";
import { petiteCuisine as a } from "@/content/conseils";

export const metadata = metaPage({ titre: a.meta[0], description: a.meta[1] }, a.chemin, a.date);

export default function Page() {
  return <Article a={a} outil={<PetiteCuisine />} />;
}
