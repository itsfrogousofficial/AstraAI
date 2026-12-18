# Astra AI website

Static marketing/download site for **Astra AI** and its local model **Astra 1**.

- Main page: hero, download, three-step flow, and local account creation.
- Account creation happens entirely in the browser with Argon2id (`argon2.min.js`).
- Nothing is uploaded: the result is a downloadable `.astraaccount` file.
- The desktop app imports that file on first Log in and verifies the password locally.
- Download button points to a GitHub Release containing `AstraAI-Setup-001.exe`.

## Local preview

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then open http://127.0.0.1:4173.

## Deployment

Connected to Vercel via GitHub. Pushes to `master` deploy automatically.
Production URL: https://astra-ai-rust.vercel.app

## Platforms

- **Windows**: `AstraAI-Setup-001.exe` from the GitHub release.
- **Linux**: `astra-ai-desktop-2.0.0.tar.gz` from the same release.
- **Android**: the site is an installable PWA (`manifest.webmanifest` +
  `sw.js`); Chrome offers "Add to Home screen". Astra 1 cannot run inside an
  APK because inference needs the Python/PyTorch service, so Android does not
  provide local inference.
