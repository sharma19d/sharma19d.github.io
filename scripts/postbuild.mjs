// GitHub Pages serves 404.html for any unknown path: a copy of the app lets deep links
// (/projects, /advisories…) load and route on the client. Windows "Zone.Identifier" side files
// are dropped from the output.
import { copyFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'

copyFileSync('dist/index.html', 'dist/404.html')
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (name.endsWith(':Zone.Identifier')) rmSync(p)
  }
}
walk('dist')
