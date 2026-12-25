import { link } from "../link.js";

export default function Privacy() {
  return (
    <main className="wrap">
      <article className="doc">
        <h1>Privacy Policy</h1>
        <p className="date">Last updated: December 25, 2026</p>
        <div className="box">
          <p>
            <strong>In short:</strong> the studio runs on your own computer.
            Your videos, connected accounts and settings are kept there. We do
            not have a server that receives them, and we do not sell data or
            show ads.
          </p>
        </div>
        <p>
          This policy covers the TUFU AI Reel Studio software (“the studio”) and
          this website. “We” means the maintainer of the TUFU AI Reel Studio
          project.
        </p>
        <h2>1. Data from accounts you connect</h2>
        <p>
          Connecting an account is optional. You sign in on the platform’s own
          page, so the studio never sees your password. After you agree, the
          studio receives this data:
        </p>
        <div className="table">
          <table>
            <thead>
              <tr>
                <th>Platform</th>
                <th>Data</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>TikTok</strong>
                </td>
                <td>
                  Account ID, display name, profile picture address, access
                  tokens, your posting options (such as who can see a post and
                  the longest video allowed), and the status of your posts
                </td>
                <td>
                  To show which account is connected, show the correct options,
                  and upload or post the video you approve
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Facebook</strong>
                </td>
                <td>
                  ID, name, picture address and access token of the Pages you
                  choose, your tasks on those Pages, and the status of your
                  posts
                </td>
                <td>To let you choose a Page and post the Reel you approve</td>
              </tr>
              <tr>
                <td>
                  <strong>YouTube</strong>
                </td>
                <td>
                  Channel ID, name, picture address, access tokens, and the
                  status and view numbers of your videos. Comments, only if you
                  turn on the reply helper
                </td>
                <td>
                  To show which channel is connected, upload the video you
                  approve, and show its results
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We do not use this data for ads, to build profiles of people, or to
          train AI models. We do not sell it.
        </p>
        <h2>2. Data you add</h2>
        <p>
          The studio keeps your videos, pictures, sound, scripts, captions,
          projects, settings and service keys on your computer.
        </p>
        <h2>3. Where data is kept and how it is protected</h2>
        <p>
          All of this data is kept in the studio’s data folder on your computer.
          Access tokens and service keys that you save in the studio are
          encrypted. The studio opens only on the computer it runs on. We cannot
          see your data.
        </p>
        <h2>4. When data leaves your computer</h2>
        <p>
          Data is sent directly from your computer to another service only when
          you use a feature that needs it:
        </p>
        <ul>
          <li>
            <strong>Posting:</strong> the video, title, text and options go to
            TikTok, Facebook or YouTube.
          </li>
          <li>
            <strong>AI writing and translation:</strong> your topic, script or
            the words of a video go to Google Gemini, if you add your own key.
            On its free plan, Google may use this content to improve its
            products. Pictures that the studio finds online may also be sent to
            be checked.
          </li>
          <li>
            <strong>Online voices:</strong> the text to be spoken goes to
            Microsoft’s speech service.
          </li>
          <li>
            <strong>Stock pictures and video:</strong> search words go to
            services such as Openverse, Wikimedia Commons, Pexels or Pixabay.
          </li>
          <li>
            <strong>Video links:</strong> when you import a link, the website of
            that link is contacted.
          </li>
          <li>
            <strong>Telegram:</strong> if you set up a bot, approval messages
            and previews go to your Telegram chat.
          </li>
          <li>
            <strong>Other AI services:</strong> if you turn on another online AI
            service, it receives the text or pictures needed for that task.
          </li>
        </ul>
        <p>
          Each service handles this data under its own privacy policy:{" "}
          <a href="https://www.tiktok.com/legal/privacy-policy">TikTok</a>,{" "}
          <a href="https://www.facebook.com/privacy/policy/">Meta</a>,{" "}
          <a href="https://policies.google.com/privacy">Google</a>,{" "}
          <a href="https://privacy.microsoft.com/privacystatement">Microsoft</a>
          , <a href="https://telegram.org/privacy">Telegram</a>.
        </p>
        <h2>5. YouTube and Google data</h2>
        <p>
          The studio uses YouTube API Services. Its use and transfer of
          information received from Google APIs follows the{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. You can remove access at any
          time in your{" "}
          <a href="https://myaccount.google.com/permissions">
            Google security settings
          </a>
          .
        </p>
        <h2>6. How long data is kept</h2>
        <p>
          Data stays on your computer until you delete it. When you disconnect
          an account, the studio deletes its access tokens and account details
          from your computer. Your videos and your posting history stay until
          you delete them.
        </p>
        <h2 id="delete">7. Delete your data and your choices</h2>
        <p>
          You can see, change and delete your data in the studio. You can also
          remove the studio’s access in your TikTok, Facebook or Google
          settings. Follow the steps on{" "}
          <a href={link("/data-deletion")}>Delete my data</a>. We hold no copy, so there
          is nothing for us to delete on a server.
        </p>
        <p>
          Depending on where you live, you may have legal rights to see, correct
          or delete personal data. Contact us if you have a question about them.
        </p>
        <h2>8. This website</h2>
        <p>
          This website has no accounts, no ads, no tracking and no cookies set
          by us. It is hosted by GitHub Pages or Vercel. They may process
          technical data, such as your IP address, browser and the page address,
          to deliver and protect the site. See the privacy policies of{" "}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</a>{" "}
          and <a href="https://vercel.com/legal/privacy-policy">Vercel</a>.
        </p>
        <p>
          After you sign in on TikTok or Facebook, you may return to our{" "}
          <em>Finish connecting</em> page. Its address contains a short-lived
          code. The page shows it so that you can copy it into the studio on
          your computer. The page does not save it or send it to us, but it can
          appear in the host’s technical logs. The code cannot be used without the
          app’s secret key, which is never on this website.
        </p>
        <h2>9. Children</h2>
        <p>
          The studio is not made for children under 13, or under the age that a
          connected platform requires. We do not knowingly collect children’s
          data.
        </p>
        <h2>10. Changes</h2>
        <p>
          We may update this policy. The date at the top shows the latest
          version.
        </p>
        <h2>11. Contact</h2>
        <p>
          Questions about privacy:{" "}
          <a href="https://github.com/srengtheking/TUFU-AI-Reel-Studio/issues">
            open a message on GitHub
          </a>
          . Messages there are public, so do not include private information,
          passwords or keys.
        </p>
      </article>
    </main>
  );
}
