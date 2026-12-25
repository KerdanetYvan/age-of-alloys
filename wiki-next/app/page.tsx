import Accueil from "@/components/Accueil";
import { getLatestPublished } from "@/lib/donnees";

// "/" shows the latest published version, not the one in development.
export default function Page() {
  return <Accueil version={getLatestPublished()} />;
}
