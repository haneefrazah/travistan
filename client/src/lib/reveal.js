const REVEAL_SELECTOR = '[data-reveal]:not([data-reveal-done])';

let observer = null;
let domObserver = null;

function revealAll() {
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    el.setAttribute('data-reveal-done', '');
  });
}

function scan() {
  if (!observer) return;
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => observer.observe(el));
}

export function initReveal() {
  if (typeof IntersectionObserver === 'undefined') {
    revealAll();
    return;
  }
  if (observer) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-reveal-done', '');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );

  domObserver = new MutationObserver(scan);
  domObserver.observe(document.documentElement, { childList: true, subtree: true });

  scan();
  window.addEventListener('load', scan, { once: true });
}
