
const CACHE = "nexus-mobilekit-checks"; // Имя кэша, можно менять при обновлении версии

const CORE = [
    "./",
    "index.html",
    "catalog.html",
    "product.html",
    "cart.html",
    "checkout.html",
    "coming-soon.html",
    "contacts.html",
    "team.html",

    "css/style.css",
    "css/mobilekit-nexus.css",
    "mobilekit-assets/css/style.css",
    "mobilekit-assets/js/base.js",
    "mobilekit-assets/js/lib/bootstrap.min.js",
    "mobilekit-assets/js/plugins/splide/splide.min.js",
    "mobilekit-assets/js/plugins/progressbar-js/progressbar.min.js",
    "js/app.js",

    "components/header.html",
    "components/footer.html",

    "manifest.json",

    "assets/icon-192.svg",
    "assets/icon-512.svg"
];

// Установка Service Worker и кэширование основных файлов
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE).then((cache) => {
            return cache.addAll(CORE);
        })
    );
});

// Активация новой версии и удаление старого кэша
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys
                    .filter((key) => key !== CACHE)
                    .map((key) => caches.delete(key))
            );
        })
    );
});

// Обработка сетевых запросов
self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(
        caches.match(event.request).then((cached) => {

            // Если файл есть в кэше, возвращаем его
            if (cached) {
                return cached;
            }

            // Если файла нет в кэше, загружаем его из сети
            return fetch(event.request)
                .then((response) => {
                    const copy = response.clone();

                    // Кэшируем только ресурсы с текущего домена
                    if (
                        new URL(event.request.url).origin === location.origin
                    ) {
                        caches.open(CACHE).then((cache) => {
                            cache.put(event.request, copy);
                        });
                    }

                    return response;
                })
                .catch(() => {
                    // При отсутствии сети возвращаем главную страницу
                    return caches.match("index.html");
                });

        })
    );
});
