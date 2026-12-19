'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "651e2d1d4e904c323ecc292bab3f1d04",
"version.json": "009c9e65172e010890f7f65fde438006",
"index.html": "b71d7d110ddc2b4342d655fce732c1b1",
"/": "b71d7d110ddc2b4342d655fce732c1b1",
"main.dart.js": "04d3328100b40c0ad32317bf536ef0b4",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"favicon.png": "1e475c0394696e810b95655369af6c84",
"icons/Icon-192.png": "1e475c0394696e810b95655369af6c84",
"icons/Icon-maskable-192.png": "8f64a51f97f5bdf20ade917566d0943a",
"icons/Icon-maskable-512.png": "b0ffc892be391a05d9e10af48ccf8a97",
"icons/Icon-512.png": "0c78a51f56fb40f1e9486696815b1d63",
"manifest.json": "e7b23422081696c52f5687976ce113cc",
"assets/NOTICES": "4c6433d3930668dd5e295144d62a7710",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "aba15c6ab2701a9234e3fbe1a913c8ba",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "80593f2c57b3e046bdadab4c746dd9b0",
"assets/fonts/MaterialIcons-Regular.otf": "c0ad29d56cfe3890223c02da3c6e0448",
"assets/assets/jira_logo.svg": "66d49bde516b50fc82257a9be411d1b2",
"assets/assets/figma_logo.svg": "09d9770bcc58cf7df961f7f5dc323b51",
"assets/assets/you_placeholder.png": "b342862cded554fd1a23225191d46c81",
"assets/assets/github_logo.svg": "c7f4f8cd4e1d67c295179575eab41e59",
"assets/assets/xcode_logo.svg": "7333bec1d029d4a1f504aa9725d18ca1",
"assets/assets/vs_code_logo.svg": "22a4f46ec506bfc4d5d318b02198921c",
"assets/assets/github.svg": "75245d3ecd6275ffbe955902f0ce2eaf",
"assets/assets/web_app_logo.svg": "7525798455fb998e755dc9b721b796e4",
"assets/assets/skills_lottie.json": "188fa29840f968c9bd40ed7f50cc6055",
"assets/assets/android_studio_logo.svg": "f45824a5ae74092cba63532b26c45518",
"assets/assets/instagram.svg": "e877317d8af90c12137d35b3ee58d0cf",
"assets/assets/apple_logo.svg": "6be4fb582341ec0c5a75b707161246f1",
"assets/assets/website.svg": "547b77cb9af16dcd677a3e35954cc5ef",
"assets/assets/trello_logo.svg": "0c55235e96f8ebe925d8cc24f333538c",
"assets/assets/flutter_logo.svg": "f2e3fb32c6ba7935f07f050f1782afd6",
"assets/assets/email.svg": "04d093120a3c0c64d02f910e69e29044",
"assets/assets/app_icons/dignity_transportation.webp": "1e8717e117e5680f6617c6ff46177fd8",
"assets/assets/app_icons/forecaddie.webp": "5b812ad95cb46d5e3772921328101610",
"assets/assets/app_icons/plateaway.png": "bc8a4f65fb9bf959d90c989ba4119c1b",
"assets/assets/app_icons/instrucko.webp": "2c4d6af94abb5112682367c42a20f46e",
"assets/assets/app_icons/foretees.webp": "b0e9337828fe31108cd9cd5970df735d",
"assets/assets/app_icons/find_a_pro.webp": "2187347fae48075e961afdc233e48b52",
"assets/assets/send.svg": "1f6048f799346c0aa535ffc58e3f36ee",
"assets/assets/app_store.svg": "09f05055c35f7b7e080df05f43947f65",
"assets/assets/whatsApp.svg": "3b6c99cc2444f3efc06be8a56e7ef315",
"assets/assets/android_logo.svg": "ce7300bdf8dcfc0c1bfaa453021e5349",
"assets/assets/background_animation.json": "84ff5a36485fab211c6265eb36858196",
"assets/assets/adobe_xd_logo.svg": "940cad71d6f2ee228975efa29e9eda77",
"assets/assets/postman_logo.svg": "2d8a14354da83b38092418e214ba8c5e",
"assets/assets/play_store.svg": "7cdfff25b8e3388fdac17bb1d6ccdfb9",
"assets/assets/linkedIn.svg": "28e2ef01a93e5e50042781dbd5548c04",
"assets/assets/firebase_logo.svg": "36353394f2fe8848562fb0f4943d089d",
"assets/assets/cursor_logo.svg": "083e9948ca718b51fcb310cc1d6d2e17",
"assets/assets/bitbucket_logo.svg": "e1e24f89acde06f7d1ccd158ea169e6a",
"assets/assets/display_picture.jpg": "428e2f6455a9a587ee7d0ee94bc238a3",
"assets/assets/dart_logo.svg": "98a80c34cfe3631fbf0fbb82345ca1e0",
"assets/assets/hello_animation.json": "0780096a9ff1ff3132160d002a6cefaf",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
