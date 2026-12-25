import { find } from './routes.js'
import { link } from './link.js'
import './App.css'

const CONTACT = 'https://github.com/srengtheking/TUFU-AI-Reel-Studio/issues'
const LINKS = [
  ['/terms', 'Terms of Service'],
  ['/privacy', 'Privacy Policy'],
  ['/data-deletion', 'Delete my data'],
]

function App({ path }) {
  const { Page } = find(path)

  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href={link("/")}>
            <img src={link("/favicon.svg")} alt="" width="34" height="34" />
            TUFU AI Reel Studio
          </a>
          <nav aria-label="Main">
            {LINKS.map(([to, text]) => (
              <a key={to} href={link(to)} aria-current={to === path ? 'page' : undefined}>{text}</a>
            ))}
          </nav>
        </div>
      </header>
      <Page />
      <footer>
        <div className="wrap">
          <p>TUFU AI Reel Studio is an independent project. It is not made or endorsed by TikTok, Meta or Google.</p>
          <nav aria-label="Footer">
            {LINKS.map(([to, text]) => <a key={to} href={link(to)}>{text}</a>)}
            <a href={CONTACT}>Contact</a>
          </nav>
        </div>
      </footer>
    </>
  )
}

export default App
