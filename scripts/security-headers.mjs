import { readdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Hash executable inline scripts only; JSON-LD data blocks are not governed by script-src.
const hashes = new Set();
async function scan(dir) {
 for (const entry of await readdir(dir,{withFileTypes:true})) {
  const path=join(dir,entry.name);
  if(entry.isDirectory()) await scan(path);
  else if(path.endsWith('.html')) {
   const html=await readFile(path,'utf8');
   for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if(!/\bsrc=/.test(match[1]) && !/application\/ld\+json/i.test(match[1]) && match[2]) hashes.add(`'sha256-${createHash('sha256').update(match[2]).digest('base64')}'`);
   }
   if(/\sstyle=/.test(html)) throw new Error(`Inline style found in ${path}; move it to a stylesheet.`);
  }
 }
}
await scan('dist');
// Only a data-enabled live build allows the privacy-enhanced click-to-load iframe.
const live=(await readFile('dist/ananta/index.html','utf8')).includes('data-video=');
const source=(await readFile('public/_headers','utf8')).replace("frame-src https://hcaptcha.com",live?"frame-src https://www.youtube-nocookie.com https://hcaptcha.com":"frame-src https://hcaptcha.com");
await writeFile('dist/_headers',source.replace("script-src 'self'",`script-src 'self' ${[...hashes].join(' ')}`));
console.log(`Cloudflare security headers generated with ${hashes.size} CSP hashes; no unsafe-inline.`);
await copyFile('dist/sitemap-index.xml','dist/sitemap.xml');
