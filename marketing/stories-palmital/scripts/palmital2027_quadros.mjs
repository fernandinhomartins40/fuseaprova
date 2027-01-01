// Mosaicos de conferência: node scripts/palmital2027_quadros.mjs <velho|novo> <n quadros> j01 j02 ...  → tmp/jan/<id>.jpg
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const [modo, n, ...ids] = process.argv.slice(2); fs.mkdirSync('tmp/jan', { recursive: true });
const serveUrl = modo === 'novo' ? await bundle({ entryPoint: path.resolve('src/palmital-2027/index.tsx'), publicDir: path.resolve('tmp/public-2027'), outDir: path.resolve('tmp/bundle-2027') }) : path.resolve('tmp/bundle-2027');
if (!ids.length) process.exit(0);
const chromiumOptions = { gl: 'angle' }; const nav = await Promise.all([0, 1, 2, 3].map(() => openBrowser('chrome', { chromiumOptions })));
const fila = []; const comps = {};
for (const id of ids) { const c = await selectComposition({ serveUrl, id, puppeteerInstance: nav[0], chromiumOptions }); comps[id] = c; const qs = n.includes(',') ? n.split(',').map(Number) : Array.from({ length: +n }, (_, i) => Math.round(((i + 0.5) * c.durationInFrames) / +n)); c.arqs = qs.map((q) => `tmp/jan/${id}-${q}.jpg`); qs.forEach((q, i) => fila.push([c, q, c.arqs[i]])); }
await Promise.all(nav.map(async (b) => { for (let x; (x = fila.shift()); ) for (let t = 0; t < 3; t++) try { await renderStill({ composition: x[0], serveUrl, frame: x[1], output: x[2], imageFormat: 'jpeg', jpegQuality: 85, scale: 0.3, puppeteerInstance: b, chromiumOptions, timeoutInMilliseconds: 90000 }); break; } catch (e) { if (t === 2) throw e; } }));
for (const id of ids) { execFileSync('python', ['-c', `
import sys
from PIL import Image,ImageDraw
fs=sys.argv[2:];ims=[Image.open(f) for f in fs];w,h=ims[0].size;n=min(10,len(ims));r=-(-len(ims)//n)
W=Image.new('RGB',(n*(w+6),r*(h+6)),'white')
for i,m in enumerate(ims):
    ImageDraw.Draw(m).text((6,4),fs[i].split('-')[-1][:-4],fill='red');W.paste(m,((i%n)*(w+6),(i//n)*(h+6)))
W.save(sys.argv[1],quality=85)`, `tmp/jan/${id}.jpg`, ...comps[id].arqs]); console.log(id, (comps[id].durationInFrames / 30).toFixed(1) + 's'); comps[id].arqs.forEach((a) => fs.unlinkSync(a)); }
for (const b of nav) await b.close({ silent: true }); process.exit(0);
