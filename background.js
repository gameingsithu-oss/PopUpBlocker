chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ isEnabled: true, blockedCount: 0 });
  updateNotificationSetting(true);
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.isEnabled) {
    updateNotificationSetting(changes.isEnabled.newValue);
  }
});

function updateNotificationSetting(enableBlock) {
  if (chrome.contentSettings && chrome.contentSettings.notifications) {
    chrome.contentSettings.notifications.set({
      primaryPattern: '<all_urls>',
      setting: enableBlock ? 'block' : 'ask'
    });
  }
}
