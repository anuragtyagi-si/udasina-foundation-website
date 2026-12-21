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
// Third-party hosts are added only for what the built pages actually load.
const read=p=>readFile(p,'utf8').catch(()=>'');
const [anantaHtml,contactHtml,homeHtml]=await Promise.all(['dist/ananta/index.html','dist/contact/index.html','dist/index.html'].map(read));
const video=anantaHtml.includes('data-video='); // privacy-enhanced click-to-load iframe, live builds only
const captcha=[contactHtml,anantaHtml].some(h=>h.includes('h-captcha'));
const analytics=homeHtml.includes('static.cloudflareinsights.com');
const HCAPTCHA='https://hcaptcha.com https://*.hcaptcha.com';
const add={'script-src':[...hashes],'style-src':[],'connect-src':[],'frame-src':[]};
if(captcha){for(const d of Object.keys(add)) add[d].push(HCAPTCHA);add['script-src'].push('https://web3forms.com');}
if(analytics){add['script-src'].push('https://static.cloudflareinsights.com');add['connect-src'].push('https://cloudflareinsights.com');}
if(video) add['frame-src'].push('https://www.youtube-nocookie.com');
let headers=await readFile('public/_headers','utf8');
for(const [directive,extra] of Object.entries(add)){
 if(!extra.length) continue; // nothing to add: leave the strict default untouched (no stray spaces)
 const pattern=new RegExp(`${directive} ([^;]*)`);
 if(!pattern.test(headers)) throw new Error(`CSP directive ${directive} missing from public/_headers`);
 headers=headers.replace(pattern,(_,value)=>`${directive} ${[...value.split(' ').filter(v=>v&&v!=="'none'"),...extra].join(' ')}`);
}
// hCaptcha sets inline style attributes on its container; allow attributes only, and only on builds that load it.
if(captcha) headers=headers.replace(/(style-src [^;]*;)/,"$1 style-src-attr 'unsafe-inline';");
// Preview form with no backend: the provider host is not allowed at all and no form may post anywhere.
if(!contactHtml.includes('api.web3forms.com')) headers=headers.replace("connect-src 'self' https://api.web3forms.com","connect-src 'self'").replace('form-action https://api.web3forms.com',"form-action 'none'");
await writeFile('dist/_headers',headers);
console.log(`Cloudflare security headers generated with ${hashes.size} CSP hashes; ${captcha?"no unsafe-inline in script-src or style-src; style-src-attr 'unsafe-inline' for hCaptcha":'no unsafe-inline'}; hCaptcha ${captcha?'allowed':'off'}; analytics ${analytics?'allowed':'off'}.`);
await copyFile('dist/sitemap-index.xml','dist/sitemap.xml');
