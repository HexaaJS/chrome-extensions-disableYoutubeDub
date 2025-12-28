// YouTube Original Audio - Injected Script
(function() {
  let hasSwitch = false;
  let lastVideoId = '';

  function getVideoId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('v') || '';
  }

  function forceOriginalAudio() {
    const player = document.getElementById('movie_player');
    if (!player) return;
    
    if (typeof player.getAvailableAudioTracks !== 'function') return;

    const videoId = getVideoId();
    
    // Reset si nouvelle vidéo
    if (videoId !== lastVideoId) {
      hasSwitch = false;
      lastVideoId = videoId;
    }

    // Déjà switché pour cette vidéo
    if (hasSwitch) return;

    const tracks = player.getAvailableAudioTracks();
    if (!tracks || tracks.length <= 1) return;

    const originalTrack = tracks.find(track => 
      track.id && track.id.includes('cmlnaW5hbA')
    );

    if (originalTrack) {
      player.setAudioTrack(originalTrack);
      hasSwitch = true;
      console.log('[YT-Original-Audio] ✓ Switched to original audio');
    }
  }

  function init() {
    let lastUrl = location.href;
    new MutationObserver(() => {
      if (location.href !== lastUrl) {
        lastUrl = location.href;
        hasSwitch = false;
        setTimeout(forceOriginalAudio, 1500);
        setTimeout(forceOriginalAudio, 3000);
      }
    }).observe(document.body, { childList: true, subtree: true });

    setInterval(forceOriginalAudio, 2000);
    setTimeout(forceOriginalAudio, 1000);
    
    console.log('[YT-Original-Audio] Extension loaded');
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }
})();