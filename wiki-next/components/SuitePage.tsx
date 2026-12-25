import JaugeDeChaleur from "./JaugeDeChaleur";
import Tuile from "./Tuile";

// Closing block of a page: a centered title, the heat gauge and one tile to the next page.
export default function SuitePage({ titre, tuile }: { titre: string, tuile: { titre: string, description: string, icone: string, href: string } }) {
  return (
    <section className="flex flex-col items-center gap-5">
      <h2 className="text-center font-titre text-[32px] font-bold leading-9 sm:text-[40px] sm:leading-11">{titre}</h2>
      <JaugeDeChaleur />
      <div className="flex w-full max-w-137 pt-5">
        <Tuile {...tuile} />
      </div>
    </section>
  );
}
