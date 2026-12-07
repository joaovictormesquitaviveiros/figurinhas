// Faz o app abrir sem internet. A internet vem sempre primeiro, para as novidades aparecerem.
const CAIXA = "figurinhas-v3";
const BASICOS = ["./", "index.html", "estilo.css", "pro.css", "editorial.css", "telas.css", "desenho.js", "temas.js", "foto.js", "soltos.js",
  "salvos.js", "sugerir.js", "extras.js", "app.js", "pro.js", "telas.js", "montagens.js", "manifest.webmanifest", "icones/icone-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const caixa = await caches.open(CAIXA);
    await caixa.addAll(BASICOS);
    const css = await (await caixa.match("estilo.css")).text();
    const fontes = [...css.matchAll(/url\(["']?(fontes\/[^"')]+)/g)].map((m) => m[1]);
    await Promise.allSettled([...new Set(fontes)].map((f) => caixa.add(f)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const nome of await caches.keys()) if (nome.startsWith("figurinhas-") && nome !== CAIXA) await caches.delete(nome);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const pedido = e.request;
  if (pedido.method !== "GET" || !pedido.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const caixa = await caches.open(CAIXA);
    const guardado = await caixa.match(pedido, { ignoreSearch: true });
    if (guardado && pedido.url.includes("/fontes/")) return guardado; // fontes não mudam
    try {
      const novo = await fetch(pedido);
      if (novo.ok) caixa.put(pedido, novo.clone());
      return novo;
    } catch {
      return guardado || Response.error();
    }
  })());
});
