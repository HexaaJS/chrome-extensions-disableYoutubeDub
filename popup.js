// Popup script for YouTube Original Audio extension

document.addEventListener('DOMContentLoaded', () => {
  const enableToggle = document.getElementById('enableToggle');
  const statusDiv = document.getElementById('status');

  // Load saved state
  chrome.storage.sync.get(['enabled'], (result) => {
    const isEnabled = result.enabled !== false; // Default to true
    enableToggle.checked = isEnabled;
    updateStatus(isEnabled);
  });

  // Handle toggle changes
  enableToggle.addEventListener('change', () => {
    const isEnabled = enableToggle.checked;
    chrome.storage.sync.set({ enabled: isEnabled });
    updateStatus(isEnabled);
    
    // Notify content script
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.url?.includes('youtube.com')) {
        chrome.tabs.sendMessage(tabs[0].id, { 
          action: 'toggleEnabled', 
          enabled: isEnabled 
        }).catch(() => {
          // Tab might not have content script loaded yet
        });
      }
    });
  });

  function updateStatus(isEnabled) {
    if (isEnabled) {
      statusDiv.className = 'status active';
      statusDiv.textContent = '✓ Protection active';
    } else {
      statusDiv.className = 'status inactive';
      statusDiv.textContent = '✗ Protection disabled';
    }
  }
});