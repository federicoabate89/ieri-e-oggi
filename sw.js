// tiene la pagina sul telefono: la prima volta la salva, poi la apre anche senza rete. Le carte antiche (carta-….bin) le salva la pagina stessa.
// Quando all'indirizzo c'è una versione nuova, il telefono la prende da solo e la mostra alla riapertura.
const V='pagina-9498dff538',F=['./','manifest.webmanifest','icona-192.png','icona-512.png','pagina-88839149c3.bin'];
// il «?v=» serve a non farsi dare una copia vecchia, tenuta in memoria per strada
const prendi=async(c,u)=>{const r=await fetch(u+'?v='+V,{cache:'reload'});if(!r.ok)throw Error(u);await c.put(u,r)};
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(u=>prendi(c,u)))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pagina-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/carta-'))return;
  e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(a=>a||fetch(r)))});
