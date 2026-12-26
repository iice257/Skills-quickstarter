import { useEffect, useRef } from "react";

export function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Put the open card's link in the address bar, or clear it when that card closes. */
export function setCardLink(slug: string, open: boolean) {
  if (!open && window.location.hash !== `#${slug}`) return;
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", `${pathname}${search}${open ? `#${slug}` : ""}`);
}

/** Open and scroll to the card when the page is visited with its link. */
export function useCardLink(slug: string | undefined, expanded: boolean, toggle: () => void) {
  const arriving = useRef(false);
  const latest = useRef({ expanded, toggle });

  useEffect(() => {
    latest.current = { expanded, toggle };
    // Scroll once the card is open, since opening it moves everything around it.
    if (slug && expanded && arriving.current) scrollToCard(slug, arriving);
  });

  useEffect(() => {
    if (!slug) return;
    let live = true;

    function visit() {
      if (window.location.hash !== `#${slug}`) return;
      // Fonts change the page height, so wait for them too.
      void document.fonts.ready.then(() => {
        if (!live) return;
        arriving.current = true;
        if (latest.current.expanded) scrollToCard(slug!, arriving);
        else latest.current.toggle();
      });
    }

    visit();
    window.addEventListener("hashchange", visit);
    return () => {
      live = false;
      window.removeEventListener("hashchange", visit);
    };
  }, [slug]);
}

function scrollToCard(slug: string, arriving: { current: boolean }) {
  arriving.current = false;
  document.getElementById(slug)?.scrollIntoView({ behavior: "instant", block: "start" });
}
