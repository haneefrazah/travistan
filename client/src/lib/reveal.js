const REVEAL_SELECTOR = '[data-reveal]:not([data-reveal-done])';

let observer = null;
let domObserver = null;
let scanQueued = false;

function revealAll() {
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    el.setAttribute('data-reveal-done', '');
  });
}

function scan() {
  scanQueued = false;
  if (!observer) return;
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => observer.observe(el));
}

// The mutation observer watches the whole subtree, so the initial React render
// fires it hundreds of times. Collapsing a burst into one scan per frame keeps
// that from turning into a long main-thread task.
function queueScan() {
  if (scanQueued) return;
  scanQueued = true;
  requestAnimationFrame(scan);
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

  domObserver = new MutationObserver(queueScan);
  domObserver.observe(document.documentElement, { childList: true, subtree: true });

  scan();
  window.addEventListener('load', scan, { once: true });
}
