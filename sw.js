'use strict';
const CACHE='brainos-shell-v3';
const scope=self.registration.scope;
const sdk='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
const css='https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css';
const shell=new URL('index.html',scope).href;
const required=[shell,new URL('manifest.webmanifest',scope).href,new URL('favicon.svg',scope).href,new URL('icon-192.png',scope).href,new URL('icon-512.png',scope).href,sdk];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(required.filter(x=>x!==sdk));try{const r=await fetch(sdk,{mode:'cors'});if(r.ok)await c.put(sdk,r)}catch{}try{const r=await fetch(css,{mode:'cors'});if(r.ok)await c.put(css,r)}catch{}await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('brainos-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET')return;
const root=new URL(scope);
const isShell=u.origin===root.origin&&(u.pathname===root.pathname||u.pathname===new URL(shell).pathname);
const asset=u.origin===root.origin&&[new URL('manifest.webmanifest',scope).pathname,new URL('favicon.svg',scope).pathname,new URL('icon-192.png',scope).pathname,new URL('icon-512.png',scope).pathname].includes(u.pathname);
const cdn=u.href===sdk||u.href===css||(u.origin==='https://cdn.jsdelivr.net'&&u.pathname.startsWith('/gh/rastikerdar/vazirmatn@v33.003/'));
if(!(isShell||asset||cdn))return;
event.respondWith((async()=>{const c=await caches.open(CACHE),key=isShell?shell:r;const cached=await c.match(key,{ignoreSearch:asset});if(isShell){try{const res=await Promise.race([fetch(r),new Promise((_,reject)=>setTimeout(()=>reject(Error('timeout')),2500))]);if(res.ok&&(await res.clone().text()).includes('Brain OS — روز من')){await c.put(shell,res.clone());return res}}catch{}return cached||Response.error()}
if(cached)return cached;try{const res=await fetch(r);if(res.ok||res.type==='opaque')await c.put(r,res.clone());return res}catch{return Response.error()}})())});
