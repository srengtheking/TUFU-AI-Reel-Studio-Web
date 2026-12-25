const base = import.meta.env.BASE_URL

export const link = (path) => base + path.slice(1)

// '/folder/terms/' or '/folder/terms.html' -> '/terms'
export const currentPath = (pathname) => '/' + pathname.slice(base.length).replace(/\/$|(index)?\.html$/, '')
