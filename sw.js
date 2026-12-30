const C='simpulbaja-v1',F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "lib/jspdf.umd.min.js", "lib/jspdf.plugin.autotable.min.js", "lib/xlsx.bundle.js", "lib/index.umd.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.startsWith('simpulbaja-')).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request))));
