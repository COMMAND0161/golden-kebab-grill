const TYPES={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',mp4:'video/mp4',webm:'video/webm'};
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
async function b64text(url){
  let r=await fetch(url+'.b64');
  if(r.ok) return await r.text();
  let out='';
  for(let i=1;i<20;i++){
    r=await fetch(url+'.b64.part'+String(i).padStart(2,'0'));
    if(!r.ok) break;
    out+=await r.text();
  }
  return out||null;
}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin) return;
  const m=u.pathname.match(/\/assets\/[^/]+\.(jpg|jpeg|png|webp|gif|svg|mp4|webm)$/i);
  if(!m) return;
  e.respondWith((async()=>{
    const t=await b64text(u.pathname);
    if(!t) return fetch(e.request);
    const bin=atob(t.replace(/\s/g,''));
    const bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    return new Response(bytes,{headers:{'Content-Type':TYPES[m[1].toLowerCase()]||'application/octet-stream','Cache-Control':'public, max-age=86400'}});
  })());
});
