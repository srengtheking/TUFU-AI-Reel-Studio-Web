export default function DataDeletion() {
  return (
    <main className="wrap">
      <article className="doc">
        <h1>Delete my data</h1>
        <p className="date">Last updated: December 25, 2026</p>
        <p>
          Your data is on your own computer, not on a TUFU server. You can
          delete it yourself at any time. You do not need to wait for us.
        </p>
        <h2>1. Disconnect an account in the studio</h2>
        <ol>
          <li>Open the studio on your computer.</li>
          <li>
            Open <strong>Connected accounts</strong>.
          </li>
          <li>
            Find the TikTok, Facebook or YouTube account and click{" "}
            <strong>Disconnect</strong>.
          </li>
        </ol>
        <p>
          Its access tokens, ID, name and picture address are deleted from your
          computer immediately.
        </p>
        <h2>2. Remove access on the platform</h2>
        <p>Do this too, so that the permission ends on the platform’s side.</p>
        <h3>Facebook</h3>
        <p>
          Open <strong>Settings &amp; privacy</strong>, then{" "}
          <strong>Settings</strong>, then <strong>Business integrations</strong>{" "}
          or <strong>Apps and websites</strong>. Choose TUFU AI Reel Studio and
          remove it.
        </p>
        <h3>TikTok</h3>
        <p>
          In the TikTok app, open <strong>Settings and privacy</strong>, then{" "}
          <strong>Security &amp; permissions</strong>, then{" "}
          <strong>Apps and services permissions</strong>. Choose TUFU AI Reel
          Studio and remove access.
        </p>
        <h3>YouTube</h3>
        <p>
          Open your{" "}
          <a href="https://myaccount.google.com/permissions">
            Google account connections
          </a>
          . Choose TUFU AI Reel Studio and remove access.
        </p>
        <h2>3. Delete everything</h2>
        <p>
          To delete all projects, videos, settings and keys, stop the studio and
          delete its <strong>data</strong> folder. This cannot be undone, so
          copy any videos you want to keep first.
        </p>
        <h2>Posts you already published</h2>
        <p>
          Deleting your data here does not remove posts from TikTok, Facebook or
          YouTube. Delete those posts on the platform.
        </p>
        <h2>Need help?</h2>
        <p>
          <a href="https://github.com/srengtheking/TUFU-AI-Reel-Studio/issues">
            Open a message on GitHub
          </a>
          . Messages there are public, so do not include private information.
        </p>
      </article>
    </main>
  );
}
