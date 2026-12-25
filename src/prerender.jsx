// Build step: write the text of every page into its own file, so checkers can read it without JavaScript.
import { readFileSync, writeFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { routes } from './routes.js'

const shell = readFileSync('dist/index.html', 'utf8')
for (const [path, { title, description, hidden }] of Object.entries(routes)) {
  const head = `<meta name="description" content="${description}" />${hidden ? '<meta name="robots" content="noindex" /><meta name="referrer" content="no-referrer" />' : ''}`
  const page = shell
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => renderToString(<App path={path} />))
  writeFileSync(`dist/${path === '/' ? 'index' : path.slice(1)}.html`, page)
}
