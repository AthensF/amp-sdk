/*
  script.js — Minimal, commented Amplitude setup

  How it works:
  1) Loads the Amplitude Browser SDK from the <script> tag in index.html
  2) Initialises the SDK with your API key
  3) Tracks: "page_loaded" (on load), "red_button_clicked" and "blue_button_clicked" (on button clicks)

  Replace the placeholder API key below with your own from Amplitude.
  Docs: https://www.docs.developers.amplitude.com/analytics/sdks/browser-2/quickstart/
*/

(function () {
  // 1) Read Amplitude API key from local config (./config.local.js)
  const AMPLITUDE_API_KEY = window.__AMPLITUDE_API_KEY || 'ENTER YOUR API KEY HERE'; // <<<TO DO ENTER API KEY HERE

  if (!AMPLITUDE_API_KEY) {
    console.error('[Amplitude Demo] Missing AMPLITUDE_API_KEY. Ensure config.local.js is present and loaded before script.js');
    return;
  }

  // 2) Basic defensive check to ensure the SDK loaded from the CDN
  if (typeof window.amplitude === 'undefined' || !window.amplitude.init) {
    console.error('[Amplitude Demo] Amplitude SDK did not load.\n' +
      'Check your internet connection or the CDN script in index.html.');
    return;
  }

  // 3) Initialise Amplitude
  //    You can pass userId as the 2nd parameter if you have one, but it's optional.
  //    The 3rd parameter is options; we keep it simple for this demo.
  try {
    window.amplitude.init(AMPLITUDE_API_KEY);
    console.log('[Amplitude Demo] Initialized Amplitude with your API key.');
  } catch (err) {
    console.error('[Amplitude Demo] Failed to initialize Amplitude:', err);
  }

  // 4) Track an event when the page loads
  try {
    window.amplitude.track('page_loaded', {
      ts: Date.now(),
      source: 'demo',
    });
    console.log('[Amplitude Demo] Tracked event: page_loaded');
  } catch (err) {
    console.error('[Amplitude Demo] Failed to track page_loaded:', err);
  }

  // 5) Hook up the red and blue buttons to send click events
  const redButton = document.getElementById('redButton');
  if (redButton) {
    redButton.addEventListener('click', () => {
      try {
        window.amplitude.track('red_button_clicked', {
          button_id: 'redButton',
          color: 'red',
          ts: Date.now(),
        });
        console.log('[Amplitude Demo] Tracked event: red_button_clicked');
      } catch (err) {
        console.error('[Amplitude Demo] Failed to track red_button_clicked:', err);
      }
    });
  } else {
    console.warn('[Amplitude Demo] #redButton not found in the DOM.');
  }

  const blueButton = document.getElementById('blueButton');
  if (blueButton) {
    blueButton.addEventListener('click', () => {
      try {
        window.amplitude.track('blue_button_clicked', {
          button_id: 'blueButton',
          color: 'blue',
          ts: Date.now(),
        });
        console.log('[Amplitude Demo] Tracked event: blue_button_clicked');
      } catch (err) {
        console.error('[Amplitude Demo] Failed to track blue_button_clicked:', err);
      }
    });
  } else {
    console.warn('[Amplitude Demo] #blueButton not found in the DOM.');
  }
})();
