"use strict";
// Use the legacy script URL, but never touch another GitHub Pages app's caches.
const scope = new URL(self.registration.scope);
const prefix = "tychen-daily-journal-pwa:" + scope.origin + scope.pathname + ":";
const VERSION = "v0.51-flat1";
const CACHE = prefix + VERSION;
const files = [
  "app.js",
  "art-letters-jelly.webp",
  "art-letters-fabric.webp",
  "art-letters-collage.webp",
  "art-letters-round-tone0.webp",
  "art-letters-round-tone1.webp",
  "art-letters-round-tone2.webp",
  "art-letters-round-tone3.webp",
  "art-letters-slant-tone0.webp",
  "art-letters-slant-tone1.webp",
  "art-letters-slant-tone2.webp",
  "art-letters-slant-tone3.webp",
  "art-letters-pencil-tone0.webp",
  "art-letters-pencil-tone1.webp",
  "art-letters-pencil-tone2.webp",
  "art-letters-pencil-tone3.webp",
  "art-tapes-short.webp",
  "art-tapes-thin.webp",
  "apple-touch-icon.png",
  "art-bird-washi-v6.webp",
  "art-cover-tit-v37.webp",
  "art-classic-cut-mini.webp",
  "art-classic-cut-season.webp",
  "art-classic-cut-stickers.webp",
  "art-collage-numbers.webp",
  "art-crayon-numbers.webp",
  "art-more-digits.webp",
  "art-date-symbols.webp",
  "art-letterpress-numbers.webp",
  "art-mini.png",
  "art-packs-birds.webp",
  "art-packs-cats.webp",
  "art-packs-daily.webp",
  "art-packs-dogs.webp",
  "art-packs-fest.webp",
  "art-packs-food.webp",
  "art-packs-marks.webp",
  "art-packs-mood.webp",
  "art-packs-party.webp",
  "art-packs-plants.webp",
  "art-packs-round.webp",
  "art-packs-travel.webp",
  "art-packs-weather.webp",
  "art-pikmin-game-trio-v19-0.svg",
  "art-pikmin-game-trio-v19-1.svg",
  "art-pikmin-game-trio-v19-2.svg",
  "art-pikmin-game-v19-0.svg",
  "art-pikmin-game-v19-1.svg",
  "art-pikmin-game-v19-2.svg",
  "art-pikmin-new-drawings-v18.svg",
  "art-pikmin-new-trio-v18.svg",
  "art-pikmin-pencil-v17.svg",
  "art-pikmin-stickers-v15.svg",
  "art-pikmin-stickers-v16.svg",
  "art-pikmin-stickers.svg",
  "art-pikmin-trio-pencil-v17.svg",
  "art-pikmin-trio-v15.svg",
  "art-pikmin-trio-v16.svg",
  "art-pikmin-trio.svg",
  "art-punch-expressions-washi.webp",
  "art-punch-moments.webp",
  "art-punch-orange-ball.webp",
  "art-punch-reference.webp",
  "art-punch-v8.webp",
  "art-punchi.webp",
  "art-season.png",
  "art-stickers.png",
  "art-sweet-potato-expressions.webp",
  "art-tape.png",
  "art-washi-collection.webp",
  "art-craft-paper-stickers.webp",
  "art-craft-paper-tapes.webp",
  "art-handwritten-stamps.webp",
  "art-handwritten-daily.webp",
  "art-stamp-ink-classics.webp",
  "art-stamp-round-moods.webp",
  "calendar-google.js",
  "diary-backup.js",
  "diary-name.js",
  "extras.js",
  "firebase-incremental.js",
  "font-JasonHandwriting-OFL.txt",
  "font-Noto-LICENSE.txt",
  "font-OFL.txt",
  "font-WenKaiTC-LICENSE.txt",
  "font-doll-core.woff2",
  "font-doll-extra.woff2",
  "font-flow-core.woff2",
  "font-flow-extra.woff2",
  "font-hand.woff2",
  "font-kai-ext.woff2",
  "font-kai-main.woff2",
  "font-ming-tc.woff",
  "geometry.js",
  "icon-192.png",
  "icon-512.png",
  "icons-apple-touch-icon.png",
  "icons-icon-192.png",
  "icons-icon-512.png",
  "icons-icon-maskable-512.png",
  "index.html",
  "install.html",
  "journal.js",
  "legacy-manifest.json",
  "legacy.html",
  "manifest.json",
  "pwa.js",
  "sticker-packs.js",
  "style.css",
  "taiwan-holidays.js",
  "tape-style.js"
];
const urls = new Set(files.map(x => new URL(x,scope).href));
const navigations = new Set(["index.html","legacy.html","install.html"].map(x=>new URL(x,scope).href));
function allowed(request) {
  if (request.method!=="GET") return null;
  const u=new URL(request.url);
  if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return null;
  u.search="";u.hash="";
  if(u.href===scope.href)return new URL("index.html",scope).href;
  if(request.mode==="navigate") return navigations.has(u.href)?u.href:null;
  return urls.has(u.href)?u.href:null;
}
self.addEventListener("install", event => event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{
    const list=[...urls];
    for(let i=0;i<list.length;i+=5) await Promise.all(list.slice(i,i+5).map(u=>cache.add(new Request(u,{cache:"reload"}))));
    await self.skipWaiting();
  }catch(e){await caches.delete(CACHE);throw e;}
})()));
self.addEventListener("activate", event => event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==CACHE).map(n=>caches.delete(n)));
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  const canonical=allowed(event.request);
  if(!canonical)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE), hit=await cache.match(canonical);
    // Keep versioned HTML and assets together; the browser checks sw.js for new versions.
    return hit||fetch(event.request);
  })());
});
