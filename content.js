console.log('[YT-Original-Audio] Content script loaded!');

const script = document.createElement('script');
script.src = chrome.runtime.getURL('inject.js');
script.onload = function() {
  console.log('[YT-Original-Audio] Inject.js loaded!');
  this.remove();
};
script.onerror = function() {
  console.log('[YT-Original-Audio] ERROR loading inject.js');
};
(document.head || document.documentElement).appendChild(script);