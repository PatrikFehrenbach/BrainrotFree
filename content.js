const VIDEO_SELECTORS = [
  'article:has([data-testid="videoPlayer"])',
  'article:has([data-testid="videoComponent"])',
  'article:has(video)',
].join(", ");

let debounceTimer;
let observer;

function hideVideoPosts() {
  document.querySelectorAll(VIDEO_SELECTORS).forEach((tweet) => {
    tweet.style.display = "none";
  });
}

function showVideoPosts() {
  document.querySelectorAll(VIDEO_SELECTORS).forEach((tweet) => {
    tweet.style.removeProperty("display");
  });
}

function startObserver() {
  if (observer) return;
  observer = new MutationObserver(() => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(hideVideoPosts, 100);
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

function stopObserver() {
  if (!observer) return;
  clearTimeout(debounceTimer);
  observer.disconnect();
  observer = null;
}

function setEnabled(enabled) {
  if (enabled) {
    document.body.classList.add("cleanx-enabled");
    hideVideoPosts();
    startObserver();
  } else {
    stopObserver();
    showVideoPosts();
    document.body.classList.remove("cleanx-enabled");
  }
}

chrome.storage.local.get({ enabled: true }, (data) => {
  setEnabled(data.enabled);
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) {
    setEnabled(changes.enabled.newValue);
  }
});
