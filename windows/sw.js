'use strict';
// Windows-specific PWA shell. No analytics, payment, or cross-origin requests are cached.
const CACHE='sanhaeng2-windows-bbcd1c321c2c';
const ROOT=new URL('../',self.location.href);
const SCOPE=new URL('./',self.location.href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([SCOPE.href,new URL('manifest.webmanifest',SCOPE).href,new URL('about/icon.png',ROOT).href]))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sanhaeng2-windows-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 const navigation=request.mode==='navigate'&&url.pathname.startsWith(SCOPE.pathname);
 const asset=/\.(?:js|mjs|css|png|jpg|jpeg|webp|svg|woff2?|webmanifest)$/i.test(url.pathname);
 if(!navigation&&!asset)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{
   const response=await fetch(request);if(response.ok&&response.type==='basic')await cache.put(request,response.clone());return response;
 }catch(error){const cached=await cache.match(request);if(cached)return cached;throw error;}})());
});
