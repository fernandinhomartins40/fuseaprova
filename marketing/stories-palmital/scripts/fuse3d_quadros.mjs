// Quadros de conferência: node scripts/fuse3d_quadros.mjs f1 10,40,80 [escala] → tmp/fuse3d/f1-<q>.jpg (e o mosaico tmp/fuse3d/f1.jpg)
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const [id, qs, escala = '0.4', pronto] = process.argv.slice(2);
const serveUrl = pronto ?? (await bundle({ entryPoint: path.resolve('src/fuse3d/videos.tsx'), publicDir: path.resolve('public-fuse3d'), outDir: path.resolve('tmp/fuse3d/bundle') }));
const chromiumOptions = { gl: 'angle' };
const puppeteerInstance = await openBrowser('chrome', { chromiumOptions });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance, chromiumOptions });
console.log(id, composition.durationInFrames, 'quadros');
const l = qs === 'todos' ? Array.from({ length: 28 }, (_, i) => Math.round(((i + 0.5) * composition.durationInFrames) / 28)) : qs.split(',').map(Number);
const arqs = l.map((q) => `tmp/fuse3d/${id}-${q}.jpg`); const fila = l.map((q, i) => [q, arqs[i]]);
await Promise.all([0, 1, 2].map(async () => { for (let x; (x = fila.shift()); ) await renderStill({ composition, serveUrl, frame: x[0], output: x[1], imageFormat: 'jpeg', jpegQuality: 88, scale: Number(escala), puppeteerInstance, chromiumOptions, timeoutInMilliseconds: 90000 }); }));
await puppeteerInstance.close({ silent: true });
execFileSync('python', ['-c', `
import sys
from PIL import Image,ImageDraw
fs=sys.argv[2:];ims=[Image.open(f) for f in fs];w,h=ims[0].size;n=min(7,len(ims));r=-(-len(ims)//n)
W=Image.new('RGB',(n*(w+6),r*(h+6)),'white')
for i,m in enumerate(ims):
    ImageDraw.Draw(m).text((6,4),fs[i].split('-')[-1][:-4],fill='red');W.paste(m,((i%n)*(w+6),(i//n)*(h+6)))
W.save(sys.argv[1],quality=88)`, `tmp/fuse3d/${id}.jpg`, ...arqs]);
process.exit(0);
