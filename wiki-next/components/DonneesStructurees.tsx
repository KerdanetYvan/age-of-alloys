// A block of structured data (JSON-LD) for the search engines. The "<" is escaped so that a text can never close the tag.
export default function DonneesStructurees({ donnees }: { donnees: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") }} />;
}
