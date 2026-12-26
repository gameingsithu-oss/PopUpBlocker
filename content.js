function blockAnnoyingPopups() {
  chrome.storage.local.get(["isEnabled", "blockedCount"], (data) => {
    if (data.isEnabled === false) return;

    const keywords = ["reject all", "decline", "block", "no thanks", "not now", "dismiss"];
    const buttons = document.querySelectorAll("button, a, div[role='button']");
    let countAdded = 0;

    buttons.forEach((btn) => {
      if (btn.dataset.blockedByExtension) return;
      const text = btn.innerText ? btn.innerText.toLowerCase().trim() : "";
      
      if (keywords.includes(text)) {
        btn.dataset.blockedByExtension = "true";
        btn.click();
        countAdded++;
      }
    });

    if (countAdded > 0) {
      const newCount = (data.blockedCount || 0) + countAdded;
      chrome.storage.local.set({ blockedCount: newCount });
    }
  });
}

window.addEventListener("load", blockAnnoyingPopups);
setInterval(blockAnnoyingPopups, 2000);
