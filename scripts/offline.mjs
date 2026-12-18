import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const assets = readdirSync('out/_next/static', {recursive:true})
  .filter(name => /\.(js|css|woff2?)$/.test(name))
  .map(name => '/_next/static/'+name);
const revision = (...paths) => paths.reduce((h,path) => h.update(readFileSync(path)),
  createHash('sha256')).digest('hex').slice(0,16);

writeFileSync('out/sw.js', [
  'const shell = "am-shell-'+revision('out/index.html','scripts/service-worker.js','scripts/offline.mjs')+'";',
  'const tools = "am-tools-'+revision('package-lock.json','scripts/workspace.mjs','public/compiler.js')+'";',
  'const assets = '+JSON.stringify(['/', ...assets, '/night.jpg','/totality.jpg','/profile.png'])+';',
  readFileSync('scripts/service-worker.js','utf8')
].join('\n'));
