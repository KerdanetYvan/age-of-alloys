import ListeRecettes from "./ListeRecettes";
import PageWiki from "./PageWiki";
import TitrePage from "./TitrePage";
import { getGroupesRecettes } from "@/lib/recettes";

export default function PageRecettes({ version }: { version: string }) {
  const cartes = getGroupesRecettes(version);

  return (
    <PageWiki courant="recettes" version={version} espace="large">
      <div className="flex flex-col gap-10">
        <TitrePage
          titre="Recettes"
          texte="Toutes les recettes du mod au même endroit : ce qu'il faut pour fabriquer un objet, où le faire et ce qu'on obtient. Clique sur une carte pour la voir en détail."
        />
        {cartes.length === 0 ? (
          <p className="rounded-xl bg-encart-info-fond px-5.5 py-4">
            La v{version} n&apos;a pas encore de recettes : elles arrivent avec la v0.2.0.
          </p>
        ) : (
          <ListeRecettes cartes={cartes} />
        )}
      </div>
    </PageWiki>
  );
}
