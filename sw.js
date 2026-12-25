/* Each publication has a self-contained, project-scoped asset cache. */
const prefix = 'starwhale-adventure-'
const version = prefix + '8e41398021c5c0'
const base = self.registration.scope
const path = (x) => new URL(x, base).href
const home = path('index.html')
const files = ["index.html","a/45a6fd4d96044b.webp","a/6258dfe904d26a.webp","a/dd8de6fd1cb446.webp","a/play-1b66ba8ad99aab.js","a/b5c280f7c75d66.woff2","a/75de4c12977a04.mp3","a/49a21edde318ff.webp","a/810a36f0895719.webp","a/9e4f07d2a37902.mp3","a/c0436d1e620267.webp","a/c2b691b993e1fd.webp","a/5009201061db7f.webp","a/f2d30237fd8c4e.webp","a/aa2fa812bb8b75.webp","a/eb4bbc645cb4f4.webp","a/a79b0fc87692b5.webp","a/507bf7470f25d7.webp","a/2934acdea9dab2.webp","a/aaa883ccf1dd89.webp","a/a461683c4a120f.webp","a/6712ce31c39f92.webp","a/a6606f9b9aff4a.webp","a/723352048ad5ee.webp","a/c4c6db241b2bd2.webp","a/21e831d4934e14.webp","a/baed7e6af8a083.webp","a/9c4f8947c5127a.webp","a/7e27c23ee50cf6.webp","a/3fcd3b859dfd12.webp","a/3c3a02fb2cb49f.webp","a/5e9238ba4472c9.webp","a/afa77d7a5cd148.webp","a/3dbf43b9315f89.webp","a/bac168886eb027.webp","a/2df2c8e0c817df.webp","a/d344a82056e8da.webp","a/2b05ba6e1ba77b.webp","a/9412430ff270de.webp","a/2f9cf407093f79.mp3","a/bf29a7c81643c1.mp3","a/e5aabee320d889.mp3","a/740a3b47123c11.mp3","a/09e27eceedb4bb.mp3","a/13c4635bdb85f4.mp3","a/dfb44fbb90f46a.mp3","a/43d82a6d3ac58e.mp3","a/308ab11a97e3b8.mp3","a/4ecd9d8a9dc476.mp3","a/f82b4c8a81b273.mp3","a/30105f54cc7567.mp3","a/aa1faca477dbf0.mp3","a/0d09b59075b456.mp3","a/85a2bd958f70c5.mp3","a/c193959631a4e6.mp3","a/ba5bc72daf4089.mp3","a/48cbacc798335a.mp3","a/dd4e90a1d0879a.mp3","a/c213e94d2baddc.mp3","a/aab1469cce40b8.mp3","a/122d9dcf179b79.mp3","a/c1b0308ba92dc8.mp3","a/b4d7f6fd1b6036.mp3","a/c30077ee90bb54.mp3","a/c19e8066053d5e.mp3","a/6c3c560a08f169.mp3","a/3214deb61e4146.mp3","a/64002d0c48d215.mp3","a/b0b92342494c3d.mp3","a/d88ce44a8de8c6.mp3","a/a317499f46a118.woff2","star-192.png","star-512.png","manifest.webmanifest"].map(path)
const includes = new Set(files)
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const store = await caches.open(version)
      let at = 0
      const next = async () => {
        while (at < files.length) {
          const url = files[at++]
          const response = await fetch(url, { cache: url === home ? 'reload' : 'default' })
          if (!response.ok) throw Error('Asset unavailable')
          await store.put(url, response)
        }
      }
      await Promise.all([next(), next(), next()])
      await self.skipWaiting()
    })()
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(prefix) && name !== version) await caches.delete(name)
      await self.clients.claim()
    })()
  )
})
self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || req.headers.get('Range')) return
  const clean = req.url.split('?')[0]
  const url = clean === base ? home : clean
  if (!includes.has(url)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(version)
      if (url === home) {
        try {
          const res = await fetch(req, { cache: 'no-cache' })
          if (res.ok) return res
        } catch {}
      }
      return (await cache.match(url)) || fetch(req)
    })()
  )
})
