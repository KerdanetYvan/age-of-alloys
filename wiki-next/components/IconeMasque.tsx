// A one-color icon drawn with the file as a mask: the color is a token (`couleur`, a Tailwind background class), so
// the icon follows the theme. The SVG files only give the shape.
export default function IconeMasque({ src, taille, couleur = "bg-texte", className = "" }: { src: string, taille: number, couleur?: string, className?: string }) {
  const masque = `url(${src}) center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${couleur} ${className}`}
      style={{ width: taille, height: taille, mask: masque, WebkitMask: masque }}
    />
  );
}
