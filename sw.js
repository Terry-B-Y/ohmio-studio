// OhMio Studio service worker: shows the notifications the computer sends (Web Push) and opens the chat
// when one is tapped. No offline caching: the app's data comes from Firestore's own cache.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))

self.addEventListener('push', e => {
  let d = {}
  try { d = e.data ? e.data.json() : {} } catch { d = { body: e.data ? e.data.text() : '' } }
  const url = new URL(`./#${d.url || '/claude'}`, self.registration.scope).href
  e.waitUntil(self.registration.showNotification(d.title || 'OhMio Studio', {
    body: d.body || '', icon: './icon-192.png', badge: './icon-192.png', data: { url },
    tag: d.tag || undefined,
  }))
})

self.addEventListener('notificationclick', e => {
  e.notification.close()
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (const w of wins) {
      if (w.url.startsWith(self.registration.scope)) {
        await w.focus()
        if ('navigate' in w) await w.navigate(url).catch(() => {})
        return
      }
    }
    await self.clients.openWindow(url)
  })())
})
