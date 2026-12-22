// Server component: URL_DEV_DOC is read on the server only. Empty or missing => no card.
export default function TeaserDeveloppeurs() {
  const urlDoc = process.env.URL_DEV_DOC?.trim();
  if (!urlDoc) return null;

  return (
    <section className="flex flex-col gap-6 sm:flex-row sm:items-center overflow-hidden rounded-[14px] border-3 border-contour bg-chaleur-5 px-7 py-6 text-contour shadow-autocollant">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em]">
          TU CRÉES UN ADDON ?
        </span>
        <h2 className="font-titre text-[28px] font-bold leading-8 sm:text-[40px] sm:leading-11">
          L&apos;API d&apos;Age of Alloys a sa propre documentation
        </h2>
        <p>
          Une app dédiée, versionnée avec l&apos;API, pour ajouter tes métaux,
          tes alliages et tes recettes.
        </p>
      </div>
      <a
        href={urlDoc}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 rounded-xs border border-contour bg-contour px-5.5 py-3 text-[17px] font-semibold leading-[27px] text-fond"
      >
        Documentation développeurs →
      </a>
    </section>
  );
}
