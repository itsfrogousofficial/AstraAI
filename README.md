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

Connected to Vercel via GitHub. Pushes to `main` deploy automatically.
