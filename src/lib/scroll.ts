/** Moves keyboard focus to a section, which Next leaves to us. */
export function focusSection(id: string) {
  document.getElementById(id)?.focus({ preventScroll: true });
}

/** Call when following a link that may point at the page it is on. */
export function showOnPage(href: string) {
  const { href: address, pathname, hash } = new URL(href, window.location.href);
  if (pathname !== window.location.pathname) return;
  // Next scrolls when the address changes, but ignores the one already shown.
  if (address === window.location.href) {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }
  focusSection(hash.slice(1) || "main");
}
