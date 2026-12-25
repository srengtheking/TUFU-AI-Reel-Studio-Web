import { link } from "../link.js";

export default function Terms() {
  return (
    <main className="wrap">
      <article className="doc">
        <h1>Terms of Service</h1>
        <p className="date">Last updated: December 25, 2026</p>
        <p>
          These terms apply when you use the TUFU AI Reel Studio software (“the
          studio”) and this website. By using them, you agree to these terms. If
          you do not agree, do not use them.
        </p>
        <h2>1. What the studio is</h2>
        <p>
          The studio is free software that runs on your own computer. It helps
          you make, translate and caption videos. If you choose, it can post
          them to your own TikTok account, Facebook Page or YouTube channel.
          “We” means the maintainer of the TUFU AI Reel Studio project.
        </p>
        <h2>2. Who can use it</h2>
        <p>
          You must be old enough to use the platforms you connect, and old
          enough to accept these terms where you live. If you use the studio for
          a business or another person, you must have their permission.
        </p>
        <h2>3. Your content and your rights</h2>
        <ul>
          <li>
            You keep the rights you have in your content. We do not claim any
            rights in it.
          </li>
          <li>
            Use only video, music, pictures, voices and text that you own or
            have permission to use.
          </li>
          <li>
            Hiding text, adding a logo, or translating a video does not give you
            the right to use it.
          </li>
          <li>Get permission from a person before you copy their voice.</li>
          <li>You are responsible for everything you make and post.</li>
        </ul>
        <h2>4. What you must not do</h2>
        <ul>
          <li>
            Break the law or another person’s copyright, trademark or privacy.
          </li>
          <li>
            Pretend to be another person, or mislead people with AI-made video
            or sound.
          </li>
          <li>Make content that harasses, exploits or endangers people.</li>
          <li>
            Send spam or fake engagement, or try to get around the limits or
            rules of a platform.
          </li>
        </ul>
        <h2>5. Connected accounts and posting</h2>
        <p>
          You can connect an account through the official sign-in page of the
          platform. You allow the studio to do only what you accept there.
          Before you post, check the video, the text, the account and who can
          see it.
        </p>
        <p>
          AI-made content must be labelled when the platform requires it. If a
          post promotes a product or brand, you must say so with the platform’s
          setting.
        </p>
        <p>When you connect or post, the platform’s own rules also apply:</p>
        <ul>
          <li>
            <strong>TikTok:</strong>{" "}
            <a href="https://www.tiktok.com/legal/terms-of-service">
              Terms of Service
            </a>
            ,{" "}
            <a href="https://www.tiktok.com/community-guidelines">
              Community Guidelines
            </a>{" "}
            and{" "}
            <a href="https://www.tiktok.com/legal/music-usage-confirmation">
              Music Usage Confirmation
            </a>
          </li>
          <li>
            <strong>Facebook:</strong>{" "}
            <a href="https://www.facebook.com/legal/terms">Terms of Service</a>{" "}
            and{" "}
            <a href="https://transparency.meta.com/policies/community-standards/">
              Community Standards
            </a>
          </li>
          <li>
            <strong>YouTube:</strong>{" "}
            <a href="https://www.youtube.com/t/terms">Terms of Service</a>. By
            using the YouTube features, you agree to them.
          </li>
        </ul>
        <p>
          A platform can refuse, limit or remove a post, or change its service.
          We do not control this.
        </p>
        <h2>6. AI results</h2>
        <p>
          AI can make mistakes in facts, translation, voices and pictures. Check
          the result before you use it. Do not use it as legal, medical or
          financial advice.
        </p>
        <h2>7. Other services</h2>
        <p>
          Some optional features use services from other companies, with your
          own account or key. Their terms apply, and they may have limits or
          costs. You are responsible for your use of them.
        </p>
        <h2>8. Your computer</h2>
        <p>
          The studio has no login of its own. Anyone who can use your computer
          can use it. Lock your computer, keep your keys private, and keep a
          copy of important files.
        </p>
        <h2>9. No warranty</h2>
        <p>
          The studio and this website are provided “as is”, without any
          warranty, as far as the law allows. We do not promise that they will
          always work, have no errors, or bring views or income.
        </p>
        <h2>10. Limit of responsibility</h2>
        <p>
          As far as the law allows, we are not responsible for lost data, lost
          income, account limits, removed posts, or other indirect loss that
          comes from using the studio. Nothing in these terms removes rights
          that the law does not allow to be removed.
        </p>
        <h2>11. Stopping</h2>
        <p>
          You can stop at any time. Disconnect your accounts and delete the
          software and its data. See <a href={link("/data-deletion")}>Delete my data</a>
          .
        </p>
        <h2>12. Changes</h2>
        <p>
          We may update these terms. The date at the top shows the latest
          version. If you keep using the studio after a change, the new terms
          apply.
        </p>
        <h2>13. Contact</h2>
        <p>
          Questions about these terms:{" "}
          <a href="https://github.com/srengtheking/TUFU-AI-Reel-Studio/issues">
            open a message on GitHub
          </a>
          . Messages there are public, so do not include private information.
        </p>
      </article>
    </main>
  );
}
