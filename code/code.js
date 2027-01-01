'use strict';

/** Pairing entry point on the public website: navigates to the PC's local companion. */

const form = document.getElementById('codeForm');
const hint = document.getElementById('hint');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const code = document.getElementById('pairCode').value.trim().toUpperCase();
  const address = document.getElementById('pcAddress').value.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (!/^[A-Z2-9]{8}$/.test(code)) {
    hint.textContent = 'Enter the 8-character code shown in AstraAI → Device Connect.';
    return;
  }
  if (!/^[\w.-]+(:\d{2,5})?$/.test(address)) {
    hint.textContent = `Enter your PC's home-network address (e.g. 192.168.1.134:18766), or open http://<PC address>/?code=${code} directly on this device.`;
    return;
  }
  window.location.href = `http://${address}/?code=${encodeURIComponent(code)}`;
});
