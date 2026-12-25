import { link } from "../link.js";

export default function Home() {
  return (
    <main>
      <div className="wrap hero">
        <h1>Make short videos in Khmer and English</h1>
        <p>
          TUFU AI Reel Studio is a free video studio that runs on your own
          Windows PC. Write a script, add a voice and captions, and post the
          finished video to your own TikTok, Facebook Page or YouTube channel.
        </p>
        <div className="actions">
          <a
            className="button"
            href="https://github.com/srengtheking/TUFU-AI-Reel-Studio"
          >
            Get it on GitHub
          </a>
          <a className="button quiet" href="#posting">
            How posting works
          </a>
        </div>
        <div className="shot">
          <img
            src={link("/dashboard.webp")}
            width="1440"
            height="840"
            alt="The studio dashboard, with finished videos, videos waiting for approval, and a form to create a new reel"
          />
        </div>
      </div>
      <section className="band">
        <div className="wrap">
          <h2>What you can make</h2>
          <dl>
            <div>
              <dt>Reels from a topic</dt>
              <dd>
                Type an idea. The studio drafts a script, finds pictures, adds a
                voice and captions, and makes an MP4 video.
              </dd>
            </div>
            <div>
              <dt>Clips from a long video</dt>
              <dd>
                Find good moments in your own long video, trim them and reshape
                them for a phone screen.
              </dd>
            </div>
            <div>
              <dt>Khmer translation</dt>
              <dd>
                Translate a video you own or have permission to use, with Khmer
                voices and captions.
              </dd>
            </div>
            <div>
              <dt>Khmer captions</dt>
              <dd>
                Khmer letters are joined and wrapped correctly. You can edit
                every line.
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <section id="posting">
        <div className="wrap">
          <h2>You decide what gets posted</h2>
          <p>
            Connecting an account is optional. The studio uses the official
            sign-in page and the official posting service of each platform. It
            never asks for your TikTok, Facebook or Google password.
          </p>
          <ol className="steps">
            <li>
              <strong>Connect.</strong> Sign in on TikTok, Facebook or Google
              and choose what to allow.
            </li>
            <li>
              <strong>Prepare.</strong> Watch the video and write the title and
              text. On TikTok, you choose who can see it and whether people may
              comment, duet or stitch.
            </li>
            <li>
              <strong>Approve.</strong> Approve the post, or send it to TikTok
              as a draft and finish it in the TikTok app.
            </li>
            <li>
              <strong>Disconnect.</strong> Remove the account at any time. Its
              saved access is deleted from your PC.
            </li>
          </ol>
          <div className="shot">
            <img
              src={link("/approval.webp")}
              width="1192"
              height="370"
              loading="lazy"
              alt="The publishing queue, with one post waiting for approval and the buttons Approve, Cancel and Delete"
            />
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>What each permission is for</h2>
          <p>
            The studio asks only for what it needs to post your video and show
            you the result.
          </p>
          <dl>
            <div>
              <dt>TikTok</dt>
              <dd>
                See your basic profile, so you know which account is connected.
                Upload a video as a draft. Post a video that you approved.
              </dd>
            </div>
            <div>
              <dt>Facebook Pages</dt>
              <dd>
                Show the Pages you manage, read basic Page information, and post
                a Reel to the Page you choose. It does not post to personal
                profiles.
              </dd>
            </div>
            <div>
              <dt>YouTube</dt>
              <dd>See your channel and upload a video that you approved.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2>Your videos stay on your PC</h2>
          <p>
            There is no TUFU server that stores your videos or accounts. A video
            leaves your PC only when you post it. Some optional features send
            text to an online service. The <a href={link("/privacy")}>Privacy Policy</a>{" "}
            lists each one.
          </p>
        </div>
      </section>
    </main>
  );
}
