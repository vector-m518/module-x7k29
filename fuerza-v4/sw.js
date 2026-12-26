'use strict';
// Service worker propio de la V4: solo /module-x7k29/fuerza-v4/ (la página).
// No usa el prefijo "module-x7k29-v" de la app raíz y solo borra cachés suyas antiguas ("fuerza-v4-").
const NAME='fuerza-v4-test-07';
const SCOPE=self.registration.scope;
const PAGE=new URL('index.html',SCOPE).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(async c=>{await c.add(PAGE)}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fuerza-v4-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url),href=u.origin+u.pathname;
 if(href===PAGE||href===SCOPE){
  // Página: primero la red (para recibir cambios), y la copia guardada si no hay conexión.
  e.respondWith((async()=>{const c=await caches.open(NAME);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok&&!r.redirected)await c.put(PAGE,r.clone());return r}catch{return (await c.match(PAGE))||Response.error()}})());
 }
});
