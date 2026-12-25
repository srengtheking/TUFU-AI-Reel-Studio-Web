import Connect from './pages/Connect.jsx'
import DataDeletion from './pages/DataDeletion.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'

const NAME = 'TUFU AI Reel Studio'

export const routes = {
  '/': { Page: Home, title: `${NAME}: make short videos in Khmer and English`, description: 'A free video studio for your own Windows PC. Make, translate and caption short videos in Khmer and English, then post them to your own TikTok, Facebook Page or YouTube channel.' },
  '/terms': { Page: Terms, title: `Terms of Service | ${NAME}`, description: `The rules for using ${NAME} and this website.` },
  '/privacy': { Page: Privacy, title: `Privacy Policy | ${NAME}`, description: `What data ${NAME} uses, where it is kept, who receives it and how to delete it.` },
  '/data-deletion': { Page: DataDeletion, title: `Delete my data | ${NAME}`, description: `How to disconnect TikTok, Facebook and YouTube and delete all ${NAME} data.` },
  '/connect': { Page: Connect, title: `Finish connecting | ${NAME}`, description: `Finish connecting your account to ${NAME}.`, hidden: true },
  '/404': { Page: NotFound, title: `Page not found | ${NAME}`, description: 'This page does not exist.', hidden: true },
}

export const find = (path) => routes[path.replace(/\/$/, '') || '/'] || routes['/404']
