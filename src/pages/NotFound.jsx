import { link } from "../link.js";

export default function NotFound() {
  return (
    <main className="wrap">
      <article className="doc">
        <h1>Page not found</h1>
        <p>
          This page does not exist. <a href={link("/")}>Go to the home page</a>.
        </p>
      </article>
    </main>
  );
}
