const elems = {
  masterToggle: document.getElementById('masterToggle'),
  masterLabel: document.getElementById('masterLabel'),
  wordInput:   document.getElementById('wordInput'),
  addButton:   document.getElementById('addButton'),
  caseToggle:  document.getElementById('caseToggle'),
  clearAll:    document.getElementById('clearAll'),
  wordList:    document.getElementById('wordList'),
};

function getState() {
  return new Promise(r => {
    chrome.storage.sync.get({
      enabled: true,
      caseSensitive: false,
      words: []
    }, r);
  });
}

function setState(data) {
  return new Promise(r => {
    chrome.storage.sync.set(data, r);
  });
}

function sendUpdate(state) {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    const id = tabs[0]?.id;
    if (!id) return;
    chrome.tabs.sendMessage(id, {
      type: 'UPDATE_WORDS',
      enabled: state.enabled,
      caseSensitive: state.caseSensitive,
      words: state.words.filter(w => w.on).map(w => w.text)
    }, () => {
      // swallow missing-end errors
    });
  });
}

async function render() {
  const { enabled, caseSensitive, words } = await getState();

  // Master toggle
  elems.masterLabel.textContent = enabled ? 'Disable' : 'Enable';
  elems.masterToggle.className = enabled
    ? 'btn btn-primary w-100 mb-2'
    : 'btn btn-outline-primary w-100 mb-2';

  elems.caseToggle.checked = caseSensitive;

  // Input
  const val = elems.wordInput.value.trim();
  const dup = words.some(w =>
    caseSensitive
      ? w.text === val
      : w.text.toLowerCase() === val.toLowerCase()
  );
  elems.addButton.disabled = !val || dup;

  // List
  elems.wordList.innerHTML = '';
  for (const w of words) {
    const li = document.createElement('li');
    li.className = 'list-group-item';

    // word + toggle
    const span = document.createElement('span');
    span.className = 'word-text';
    span.textContent = w.text;
    li.appendChild(span);

    const ctas = document.createElement('div');
    ctas.className = 'word-ctas';

    // on/off
    const tog = document.createElement('button');
    tog.innerText = w.on ? '🟢' : '⚪';
    tog.title = w.on ? 'Turn off' : 'Turn on';
    tog.onclick = async () => {
      w.on = !w.on;
      await setState({ enabled, caseSensitive, words });
      sendUpdate({ enabled, caseSensitive, words });
      render();
    };
    ctas.appendChild(tog);

    // remove
    const rem = document.createElement('button');
    rem.innerText = '🗑️';
    rem.title = 'Remove';
    rem.onclick = async () => {
      const nw = words.filter(x => x !== w);
      await setState({ enabled, caseSensitive, words: nw });
      sendUpdate({ enabled, caseSensitive, words: nw });
      render();
    };
    ctas.appendChild(rem);

    li.appendChild(ctas);
    elems.wordList.appendChild(li);
  }
}

elems.masterToggle.addEventListener('click', async () => {
  const s = await getState();
  s.enabled = !s.enabled;
  await setState(s);
  sendUpdate(s);
  render();
});

elems.clearAll.addEventListener('click', async () => {
  const s = await getState();
  s.words = [];
  await setState(s);
  sendUpdate(s);
  render();
});

elems.caseToggle.addEventListener('change', async () => {
  const s = await getState();
  s.caseSensitive = elems.caseToggle.checked;
  await setState(s);
  sendUpdate(s);
  render();
});

elems.wordInput.addEventListener('input', render);

elems.wordInput.addEventListener('keydown', async e => {
  if (e.key === 'Enter' && elems.wordInput.value.trim()) {
    e.preventDefault();
    const s = await getState();
    s.words.push({ text: elems.wordInput.value.trim(), on: true });
    elems.wordInput.value = '';
    await setState(s);
    sendUpdate(s);
    render();
    elems.wordInput.focus();
  }
});

elems.addButton.addEventListener('click', () =>
  elems.wordInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
);

// initial
document.addEventListener('DOMContentLoaded', async () => {
  const s = await getState();
  if (!s.words) s.words = [];
  if (s.enabled == null) s.enabled = true;
  if (s.caseSensitive == null) s.caseSensitive = false;
  await setState(s);
  sendUpdate(s);
  render();
  elems.wordInput.focus();
});
