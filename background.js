chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;

  chrome.storage.sync.get(
    {
      enabled: true,
      caseSensitive: false,
      words: [],
    },
    (state) => {
      const payload = {
        type: "UPDATE_WORDS",
        enabled: state.enabled,
        caseSensitive: state.caseSensitive,
        words: state.words.map((w) => w.text),
      };

      chrome.tabs.query({ url: "*://*/*" }, (tabs) => {
        for (const tab of tabs) {
          chrome.tabs.sendMessage(tab.id, payload, () => {
            // ignore errors (e.g. internal pages)
          });
        }
      });
    }
  );
});
