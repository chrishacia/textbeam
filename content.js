function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function removeHighlights() {
  document.querySelectorAll('span.highlight-extension').forEach(span => {
    const p = span.parentNode;
    if (!p) return;
    p.replaceChild(document.createTextNode(span.textContent), span);
    p.normalize();
  });
}

function applyHighlights(words, caseSensitive) {
  if (!words.length) return;
  const pattern = words.map(escapeRegex).join('|');
  const flags = caseSensitive ? 'g' : 'gi';
  const regex = new RegExp(`(${pattern})`, flags);

  const walker = document.createTreeWalker(
    document.body, NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        const tag = node.parentNode?.nodeName;
        if (!tag || /^(SCRIPT|STYLE|TEXTAREA|INPUT|NOSCRIPT)$/.test(tag))
          return NodeFilter.FILTER_REJECT;
        return regex.test(node.nodeValue)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_REJECT;
      }
    }
  );

  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);
  nodes.forEach(textNode => {
    const frag = document.createDocumentFragment();
    textNode.nodeValue.split(regex).forEach(part => {
      if (regex.test(part)) {
        const span = document.createElement('span');
        span.className = 'highlight-extension';
        span.textContent = part;
        frag.appendChild(span);
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    });
    textNode.parentNode.replaceChild(frag, textNode);
  });
}

chrome.runtime.onMessage.addListener(msg => {
  if (msg.type === 'UPDATE_WORDS') {
    removeHighlights();
    if (msg.enabled) {
      applyHighlights(msg.words, msg.caseSensitive);
    }
  }
});

// initial load
chrome.storage.sync.get({
  enabled: true,
  caseSensitive: false,
  words: []
}, ({ enabled, caseSensitive, words }) => {
  removeHighlights();
  if (enabled) applyHighlights(words, caseSensitive);
});
