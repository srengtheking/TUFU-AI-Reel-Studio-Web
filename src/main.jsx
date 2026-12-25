import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { currentPath } from './link.js'
import { find } from './routes.js'

const path = currentPath(location.pathname)
const root = document.getElementById('root')
const app = <StrictMode><App path={path} /></StrictMode>

document.title = find(path).title
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
