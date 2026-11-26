// content.js
const marker = new Mark(document.body);
const originals = new WeakMap();

function snapshot() {
  document.querySelectorAll('h1 a').forEach(el => {
    if (!originals.has(el)) originals.set(el, el.innerHTML);
  });
}

function restore() {
  originals.forEach((html, el) => {
    if (el.innerHTML !== html) el.innerHTML = html;
  });
}

function highlight(terms, cs) {
  restore();
  marker.unmark({
    done() {
      if (terms.length) {
        marker.mark(terms, {
          separateWordSearch: false,
          diacritics: false,
          caseSensitive: cs
        });
      }
    }
  });
}

function refresh() {
  snapshot();
  chrome.storage.sync.get(
    { enabled: true, caseSensitive: false, words: [] },
    ({ enabled, caseSensitive, words }) =>
      highlight(enabled ? words.map(w => w.text) : [], caseSensitive)
  );
}

;(function() {
  const p = history.pushState, r = history.replaceState;
  const fire = () => window.dispatchEvent(new Event('locationchange'));
  history.pushState = function() { p.apply(this, arguments); fire(); };
  history.replaceState = function() { r.apply(this, arguments); fire(); };
  window.addEventListener('popstate', fire);
  window.addEventListener('locationchange', refresh);
})();

chrome.runtime.onMessage.addListener(msg => {
  if (msg.type === 'UPDATE_WORDS') refresh();
});

refresh();
