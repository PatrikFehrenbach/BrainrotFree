const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function updateStatus(enabled) {
  status.textContent = enabled ? "Blocking videos" : "Videos visible";
}

chrome.storage.local.get({ enabled: true }, (data) => {
  toggle.checked = data.enabled;
  updateStatus(data.enabled);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  chrome.storage.local.set({ enabled });
  updateStatus(enabled);
});
