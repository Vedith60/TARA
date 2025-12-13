// Service Worker for caching images
const CACHE_NAME = 'tara-computers-images-v1';
const IMAGE_CACHE_NAME = 'tara-computers-images';

// Cache image URLs
const imageUrls = [
  // Add image URLs that should be cached
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        // Cache essential files
        return cache.addAll([
          '/',
          '/index.html',
          '/products.html',
          '/product-detail.html',
          '/about.html',
          '/contact.html',
          '/styles.css',
          '/script.js',
          '/products.js'
        ]);
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
  // Handle image requests
  if (event.request.destination === 'image') {
    event.respondWith(
      caches.match(event.request)
        .then((response) => {
          // Return cached image if found
          if (response) {
            return response;
          }
          
          // Otherwise fetch from network and cache
          return fetch(event.request)
            .then((response) => {
              // Check if we received a valid response
              if (!response || response.status !== 200 || response.type !== 'basic') {
                return response;
              }
              
              // Clone the response to put in cache
              const responseToCache = response.clone();
              
              caches.open(IMAGE_CACHE_NAME)
                .then((cache) => {
                  cache.put(event.request, responseToCache);
                });
              
              return response;
            });
        })
    );
  }
  
  // Handle other requests
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      })
  );
});