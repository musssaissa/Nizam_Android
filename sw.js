// Служебный файл: делает приложение устанавливаемым на Android. Ничего не кэширует.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
