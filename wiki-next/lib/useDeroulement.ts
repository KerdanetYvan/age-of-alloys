import { useLayoutEffect } from "react";
import type { RefObject } from "react";

// Opening animation of a dropdown list, shared by the version selector and the header menus:
// the list first unrolls downward at a reduced width (`largeurDepart`), then widens to its full width.
// Its edge on the side where it is anchored (CSS `left` or `right`) does not move.
export function useDeroulement(
  ref: RefObject<HTMLElement | null>,
  actif: boolean,
  largeurDepart: (liste: HTMLElement) => number,
) {
  useLayoutEffect(() => {
    const liste = ref.current;
    if (!actif || !liste) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const largeurPleine = liste.offsetWidth;
    const hauteurPleine = liste.offsetHeight;
    const largeur = Math.min(largeurPleine, largeurDepart(liste));

    liste.style.overflow = "hidden";
    const animation = liste.animate(
      [
        { width: `${largeur}px`, height: "0px" },
        { width: `${largeur}px`, height: `${hauteurPleine}px`, offset: 0.5 },
        { width: `${largeurPleine}px`, height: `${hauteurPleine}px` },
      ],
      { duration: 250, easing: "ease-out" },
    );
    // Overflow is visible again afterwards so that tooltips are not clipped.
    animation.onfinish = () => {
      liste.style.overflow = "";
    };
    return () => {
      // Done by hand and not in an `oncancel` handler: that event arrives late, and when React
      // runs the effect twice (development) it would remove the clipping of the second run.
      animation.onfinish = null;
      animation.cancel();
      liste.style.overflow = "";
    };
    // `largeurDepart` is a new function at every render and must not restart the animation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, actif]);
}
