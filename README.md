# TUFU AI Reel Studio website

React (JSX) and Vite, hosted on GitHub Pages: <https://srengtheking.github.io/TUFU-AI-Reel-Studio-Web/>. Every push to `main` publishes it. Vercel also works (`vercel.json`). The text of each page is in `src/pages/`.
The build also writes the finished text into each page, so the TikTok and Facebook checkers can read it without JavaScript.

| Setting | Page |
|---|---|
| Website URL | `/` |
| Terms of Service URL | `/terms` |
| Privacy Policy URL | `/privacy` |
| User data deletion URL (Facebook) | `/data-deletion` |
| Redirect URI (TikTok and Facebook) | `/connect` |

TikTok URL verification: put the signature file TikTok gives you in `public/`, then deploy again.

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

Never put app secrets, keys or tokens in this repository.
