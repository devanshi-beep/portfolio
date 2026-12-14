/**
 * Smoothly scrolls to a section by DOM id while respecting
 * the user's `prefers-reduced-motion` accessibility preference.
 * @param {string} targetId - The id of the target element without '#'.
 */
function getScrollBehavior() {
  if (typeof window === 'undefined') return 'auto';
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

export function scrollToSection(targetId) {
  const element = document.getElementById(targetId);
  if (!element) return;

  element.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
}

/**
 * Smoothly scrolls back to the top of the viewport.
 */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
}
