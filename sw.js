const CACHE_NAME = 'rafiqy-cache-v1';
const OFFLINE_URL = './offline.html';

const urlsToCache = [
    './',
    './index.html',
    './offline.html',
    './css/style.css',
    './js/shared.js',
    'https://cdn.tailwindcss.com',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(urlsToCache);
        })
    );
});

self.addEventListener('fetch', event => {
    // دعم تصفح الصفحات بدون نت (عرض صفحة offline.html)
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request).catch(() => {
                return caches.match(OFFLINE_URL);
            })
        );
    } else {
        // استراتيجية Cache-First لباقي الملفات
        event.respondWith(
            caches.match(event.request).then(response => {
                return response || fetch(event.request);
            })
        );
    }
});