import Article from "@/components/Article";
import { metaPage } from "@/components/Blocs";
import GarderRefaire from "@/components/outils/GarderRefaire";
import { moulures as a } from "@/content/conseils";

export const metadata = metaPage({ titre: a.meta[0], description: a.meta[1] }, a.chemin, a.date);

export default function Page() {
  return <Article a={a} outil={<GarderRefaire />} />;
}
