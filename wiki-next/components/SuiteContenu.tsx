import JaugeDeChaleur from "./JaugeDeChaleur";
import Tuile from "./Tuile";

type TuileContenu = { titre: string, description: string, icone: string, href: string };

// Closing block of the content pages: "You may also like", with two tiles side by side.
export default function SuiteContenu({ tuiles }: { tuiles: TuileContenu[] }) {
  return (
    <section className="flex flex-col items-center gap-5">
      <h2 className="text-center font-titre text-[32px] font-bold leading-9 sm:text-[40px] sm:leading-11">
        Ce qui pourrait aussi vous intéresser
      </h2>
      <JaugeDeChaleur />
      <div className={`flex w-full flex-col gap-6 pt-5 md:flex-row ${tuiles.length === 1 ? "max-w-137 self-center" : ""}`}>
        {tuiles.map((tuile) => (
          <Tuile key={tuile.href} {...tuile} />
        ))}
      </div>
    </section>
  );
}
