'use strict';

/*
 * Astra AI website.
 * Account creation happens entirely in the browser. Nothing is uploaded:
 * the result is a downloadable account file that the desktop app imports.
 */

const DOWNLOAD_URL = 'https://github.com/itsfrogousofficial/AstraAI/releases/download/v4.26.27.1/AstraAI-Setup-4.26.27.1.exe';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const form = document.getElementById('accountForm');
const errorBox = document.getElementById('formError');
const createBtn = document.getElementById('createBtn');
const resultBox = document.getElementById('accountResult');
const downloadAccount = document.getElementById('downloadAccount');
const resultText = document.getElementById('resultText');

document.getElementById('downloadBtn').href = DOWNLOAD_URL;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

function showError(message) {
  errorBox.textContent = message;
}

function randomSaltHex() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  showError('');

  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;

  if (!emailRe.test(email)) { showError('Enter a valid email address.'); return; }
  if (password.length < 8) { showError('Password must be at least 8 characters.'); return; }
  if (password !== confirm) { showError('Passwords do not match.'); return; }
  if (typeof argon2 === 'undefined' || !argon2.hash) {
    showError('The local hashing library did not load. Please refresh the page.');
    return;
  }

  createBtn.disabled = true;
  createBtn.textContent = 'Hashing locally…';
  try {
    const salt = randomSaltHex();
    const hashed = await argon2.hash({
      pass: password,
      salt,
      time: 2,
      mem: 65536,
      hashLen: 32,
      parallelism: 1,
      type: argon2.ArgonType.Argon2id,
    });

    const accountFile = {
      format: 'astra-account',
      version: 1,
      product: 'Astra AI',
      model: 'Astra 1',
      email,
      password_hash: hashed.encoded,
      salt,
      created_at: new Date().toISOString(),
      note: 'Generated in the browser. Password was never uploaded.',
    };

    const blob = new Blob([JSON.stringify(accountFile, null, 2)], { type: 'application/json' });
    if (downloadAccount.dataset.url) URL.revokeObjectURL(downloadAccount.dataset.url);
    const url = URL.createObjectURL(blob);
    downloadAccount.dataset.url = url;
    downloadAccount.href = url;
    downloadAccount.download = 'astra-account.astraaccount';
    resultText.textContent = `Account file for ${email} is ready. Download it, then in Astra AI choose Log in → Import account file, and enter your password.`;
    resultBox.classList.remove('hidden');
    form.reset();
  } catch (error) {
    showError('Could not create the account file: ' + (error && error.message ? error.message : error));
  } finally {
    createBtn.disabled = false;
    createBtn.textContent = 'Generate account file';
  }
});
