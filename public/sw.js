const CACHE_NAME = 'designthethought-pwa-v2';

const STATIC_ASSETS = [
  '/manifest.json',
  '/offline.html',
  '/favicon.ico',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  '/icons/icon-192x192-maskable.png',
  '/icons/icon-512x512-maskable.png',
  '/icons/apple-touch-icon.png',
];

const RSC_HEADERS = [
  'rsc',
  'next-router-prefetch',
  'next-router-segment-prefetch',
  'next-router-state-tree',
];

function isRscOrPrefetchRequest(request, url) {
  if (url.searchParams.has('_rsc')) {
    return true;
  }

  for (const headerName of RSC_HEADERS) {
    if (request.headers.get(headerName) !== null) {
      return true;
    }
  }

  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/x-component')) {
    return true;
  }

  return false;
}

function isCacheableStaticAsset(pathname) {
  return (
    pathname.startsWith('/_next/static/') ||
    pathname.startsWith('/icons/') ||
    pathname.startsWith('/images/') ||
    pathname === '/offline.html' ||
    pathname === '/manifest.json' ||
    pathname === '/favicon.ico'
  );
}

// Install Event - Pre-cache safe static assets only (never HTML routes)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate Event - Delete all older caches (including designthethought-pwa-v1) & claim clients
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch Event
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Skip non-GET requests and non-HTTP(S) schemes
  if (request.method !== 'GET' || !request.url.startsWith('http')) {
    return;
  }

  const url = new URL(request.url);

  // Never intercept cross-origin requests or API routes
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // Never intercept or cache Next.js App Router RSC / Flight / segment prefetch requests
  if (isRscOrPrefetchRequest(request, url)) {
    return;
  }

  // Network-only for HTML document navigations with offline fallback page (never cache HTML)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(async () => {
        const offlinePage = await caches.match('/offline.html');
        return (
          offlinePage ||
          new Response('You are currently offline.', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          })
        );
      })
    );
    return;
  }

  // Restrict caching strictly to allowlisted static assets
  if (!isCacheableStaticAsset(url.pathname)) {
    return;
  }

  const isImmutableNextAsset = url.pathname.startsWith('/_next/static/immutable/');

  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        if (!isImmutableNextAsset) {
          fetch(request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.ok && networkResponse.status === 200) {
                const contentType = networkResponse.headers.get('content-type') || '';
                if (!contentType.includes('text/html') && !contentType.includes('text/x-component')) {
                  caches.open(CACHE_NAME).then((cache) => {
                    cache.put(request, networkResponse);
                  });
                }
              }
            })
            .catch(() => {
              /* ignore background refresh failure while serving cached static asset */
            });
        }
        return cachedResponse;
      }

      return fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok && networkResponse.status === 200) {
            const contentType = networkResponse.headers.get('content-type') || '';
            if (!contentType.includes('text/html') && !contentType.includes('text/x-component')) {
              const responseClone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseClone);
              });
            }
          }
          return networkResponse;
        })
        .catch(() => Response.error());
    })
  );
});
