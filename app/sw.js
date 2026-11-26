// Juntu's service worker (JO1 J-DV-6): lets Chrome offer "Install app" and lets Juntu open offline after one visit.
// Plain JS, copied as is into dist/ and dist-onefile/; registered with a relative scope (src/platform/sw-register.ts),
// so it works under the GitHub Pages sub-path. Never registered in the Android app.
// - The page (a navigation inside the scope): network first, so a new deploy is picked up on the next start; the kept
//   copy when the network fails, answers an error (404, 5xx) or has not answered within PAGE_WAIT_MS (a weak link).
//   The answer goes to the page at once; its copy is stored in the background (JO1 review 3). JO1 review 2: only the
//   app's own page (isPage) falls back to the kept copy; a navigation to another file in the scope (the deploy's
//   THIRD-PARTY-NOTICES.txt, README.txt, an sfx pack's License.txt) gets the network's answer, or its error, as is.
// - JO1 review 2: at the install, in the background (the install never waits for it or fails for it), every shipped
//   sound effect named in sfx/files.json (the list the build writes from the catalog the app ships) is kept, so adding
//   an effect never added before works offline after the first visit. Previews of effects (Range requests) still need
//   the network.
// - Same-origin static files inside the scope (icons, manifest, scripts, styles, fonts, wasm, the shipped sound
//   effects): the kept copy at once, refreshed from the network in the background.
// - Everything else goes to the network untouched: cross-origin requests (Google sign-in, Drive, YouTube,
//   incompetech.com), POSTs, Range requests, videos. This worker keeps files in Cache Storage only.
// JO1 review 3: one cache per scope path, so two deploy paths on one origin (x.github.io/juntu/ and another) never
// share or drop each other's copy: juntu-shell-v1:/juntu/
const SHELL = 'juntu-shell-v1';
const cacheName = () => `${SHELL}:${new URL(self.registration.scope).pathname}`;
/** how long the page's network answer is waited for when a kept copy exists */
const PAGE_WAIT_MS = 4000;
const STATIC = /\.(?:js|mjs|css|png|jpe?g|svg|ico|webmanifest|woff2?|wasm|m4a)$/i;

/** 'html' (network first), 'static' (kept copy, refreshed) or null (not handled) */
function juntuRoute(req, scope) {
  if (req.method !== 'GET' || req.headers.has('range')) return null;
  const url = new URL(req.url);
  const at = new URL(scope);
  if (url.origin !== at.origin || !url.pathname.startsWith(at.pathname)) return null;
  if (req.mode === 'navigate') return 'html';
  if (url.pathname.endsWith('/sw.js')) return null;
  return STATIC.test(url.pathname) ? 'static' : null;
}

/** the static files a page names (src= and href=), same-origin and inside the scope */
function juntuRefs(html, scope) {
  const at = new URL(scope);
  const out = new Set();
  for (const m of html.matchAll(/\s(?:src|href)="([^"<>{}$]+)"/g)) {
    let u;
    try {
      u = new URL(m[1], scope);
    } catch {
      continue;
    }
    if (u.origin === at.origin && u.pathname.startsWith(at.pathname) && STATIC.test(u.pathname)) out.add(u.origin + u.pathname);
    if (out.size >= 40) break;
  }
  return [...out];
}

const scopeUrl = () => self.registration.scope;
// the page is kept under one key, the scope's URL (whatever query it was opened with)
const isPage = (url) => {
  const u = new URL(url);
  const at = new URL(scopeUrl());
  return u.origin === at.origin && (u.pathname === at.pathname || u.pathname === `${at.pathname}index.html`);
};

async function keepShell() {
  const cache = await caches.open(cacheName());
  const res = await fetch(scopeUrl(), { cache: 'no-cache' });
  if (!res.ok || res.redirected) return;
  const html = await res.clone().text();
  await cache.put(scopeUrl(), res);
  await Promise.all(
    juntuRefs(html, scopeUrl()).map((u) =>
      fetch(u)
        .then((r) => (r.ok && r.status === 200 ? cache.put(u, r) : undefined))
        .catch(() => undefined),
    ),
  );
}

/** the shipped effects named in a sfx/files.json body ({ files: ["<pack>/<file>.m4a"] }): same-origin, under the
 *  scope's sfx/ folder, .m4a only; anything else is left out */
function juntuEffects(list, scope) {
  const at = new URL(scope);
  const dir = `${at.pathname}sfx/`;
  const files = list && Array.isArray(list.files) ? list.files : [];
  const out = new Set();
  for (const f of files) {
    // "<pack>/<file>.m4a": one folder, plain names (no "..", no scheme, no query)
    if (typeof f !== 'string' || out.size >= 2000 || !/^[A-Za-z0-9_-]+\/[A-Za-z0-9_ .()-]+\.m4a$/.test(f) || f.includes('..')) continue;
    let u;
    try {
      u = new URL(`sfx/${f}`, scope);
    } catch {
      continue;
    }
    if (u.origin === at.origin && u.pathname.startsWith(dir) && !u.search && /\.m4a$/i.test(u.pathname)) out.add(u.origin + u.pathname);
  }
  return [...out];
}

async function keepEffects() {
  const cache = await caches.open(cacheName());
  const list = await fetch(new URL('sfx/files.json', scopeUrl()).href, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  const files = juntuEffects(list, scopeUrl());
  // a few at a time; one already kept is not fetched again; a missing file or a failed fetch is skipped
  for (let i = 0; i < files.length; i += 6) {
    await Promise.all(
      files.slice(i, i + 6).map(async (u) => {
        if (await cache.match(u).catch(() => undefined)) return;
        const r = await fetch(u).catch(() => null);
        if (r && r.ok && r.status === 200 && !/text\/html/i.test(r.headers.get('content-type') ?? '')) await cache.put(u, r).catch(() => undefined);
      }),
    );
  }
}
// once per run of this worker; a run cut short is picked up by the next start (the next page load)
let effectsRun = null;
const keepEffectsOnce = () => (effectsRun ??= keepEffects().catch(() => undefined));

self.addEventListener('install', (e) => {
  e.waitUntil(
    keepShell()
      .catch(() => undefined)
      .then(() => self.skipWaiting()),
  );
  // the effects in the background: not part of the install's outcome
  void keepEffectsOnce();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      // only this scope's older caches (juntu-shell-vN:<this path>); another path's caches are left alone
      .then((keys) => {
        const mine = `:${new URL(scopeUrl()).pathname}`;
        return Promise.all(keys.filter((k) => k.startsWith('juntu-shell-') && k.endsWith(mine) && k !== cacheName()).map((k) => caches.delete(k)));
      })
      .then(() => self.clients.claim()),
  );
});

async function page(e) {
  const req = e.request;
  const later = (p) => {
    try {
      e.waitUntil(p);
    } catch {
      /* the event has ended */
    }
  };
  // JO1 review 2: only the app's own page stands in for itself; another file's answer (or error) is passed on as is
  const mine = isPage(req.url);
  const keptPage = () => (mine ? caches.open(cacheName()).then((c) => c.match(scopeUrl())).catch(() => undefined) : Promise.resolve(undefined));
  // the effects' keeping goes on (or is picked up again) while the app's page loads
  if (mine) later(keepEffectsOnce());
  // no-cache: the browser's HTTP cache may answer only after the server said the page is unchanged
  const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then((res) => {
    // a good page is kept in the background: the start never waits for storing a multi-MB page
    if (res.ok && !res.redirected && isPage(req.url) && /text\/html/i.test(res.headers.get('content-type') ?? '')) {
      const copy = res.clone();
      later(caches.open(cacheName()).then((c) => c.put(scopeUrl(), copy)).catch(() => undefined));
    }
    return res;
  });
  // keeps the worker alive for a late answer too (it still refreshes the kept copy)
  later(net.catch(() => undefined));
  let timer;
  const slow = new Promise((r) => (timer = setTimeout(() => r(null), PAGE_WAIT_MS)));
  try {
    let res = await Promise.race([net, slow]);
    if (res === null) {
      // a weak link: the kept page if there is one, else the network is waited for
      const k = await keptPage();
      if (k) return k;
      res = await net;
    }
    // a redirected answer cannot stand for a navigation: let the browser make that request itself
    if (res.redirected) return fetch(req);
    // a 404 or 5xx (a broken deploy, a Pages outage) must not hide the kept page
    if (!res.ok) return (await keptPage()) ?? res;
    return res;
  } catch (err) {
    const k = await keptPage();
    if (k) return k;
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function kept(e) {
  const cache = await caches.open(cacheName());
  const hit = await cache.match(e.request);
  const fresh = fetch(e.request).then((res) => {
    // only whole, same-origin files; never a page standing in for a missing file
    if (res.ok && res.status === 200 && res.type === 'basic' && !/text\/html/i.test(res.headers.get('content-type') ?? '')) {
      const copy = res.clone();
      const put = cache.put(e.request, copy).catch(() => undefined);
      try {
        e.waitUntil(put);
      } catch {
        /* the event has ended; the put goes on */
      }
    }
    return res;
  });
  if (hit) {
    e.waitUntil(fresh.catch(() => undefined));
    return hit;
  }
  return fresh;
}

self.addEventListener('fetch', (e) => {
  const route = juntuRoute(e.request, scopeUrl());
  if (route === 'html') e.respondWith(page(e));
  else if (route === 'static') e.respondWith(kept(e));
});
