/**
 * Appear-on-scroll: adds .is-visible to every [data-appear] element the first
 * time it scrolls into view. Styles live in src/styles/global.css.
 * BaseLayout loads this on every page; elements added later can be registered
 * with window.__appear?.(el).
 */
const SELECTOR = '[data-appear]';

function run() {
  // Tell the CSS fallback in global.css that the script is running.
  document.documentElement.classList.add('appear-ready');
  const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
  );
  els.forEach((el) => io.observe(el));
  (window as unknown as { __appear?: (el: Element) => void }).__appear = (el) => io.observe(el);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
else run();
