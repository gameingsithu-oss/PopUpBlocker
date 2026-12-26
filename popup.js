const toggleBtn = document.getElementById("toggleBtn");
const countDisplay = document.getElementById("countDisplay");

chrome.storage.local.get(["isEnabled", "blockedCount"], (data) => {
  const isEnabled = data.isEnabled !== false;
  updateButtonUI(isEnabled);
  countDisplay.innerText = data.blockedCount || 0;
});

toggleBtn.addEventListener("click", () => {
  chrome.storage.local.get(["isEnabled"], (data) => {
    const newState = !(data.isEnabled !== false);
    chrome.storage.local.set({ isEnabled: newState }, () => {
      updateButtonUI(newState);
    });
  });
});

function updateButtonUI(isEnabled) {
  if (isEnabled) {
    toggleBtn.innerText = "ON (Active)";
    toggleBtn.className = "toggle-btn on";
  } else {
    toggleBtn.innerText = "OFF (Paused)";
    toggleBtn.className = "toggle-btn off";
  }
}
