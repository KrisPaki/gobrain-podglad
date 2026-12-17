/**
 * Static HTML prerender script for gobrain artifact.
 * Build order: vite build (client) → vite build --ssr (server) → this script.
 *
 * For each public route this script:
 *   1. Calls the SSR render() function to get full React-rendered HTML body.
 *   2. Injects route-specific <head> metadata (title, description, OG, canonical).
 *   3. Writes dist/public/<path>/index.html.
 *
 * Social bots, AI crawlers, and search engines that do not execute JS receive
 * real page content + correct metadata in the initial HTTP response.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_PUBLIC = path.resolve(__dirname, "dist/public");
const DIST_SERVER = path.resolve(__dirname, "dist/server");
const BASE = "https://gobrain.pl";
const OG_IMAGE = `${BASE}/opengraph.jpg`;

// ─── Browser globals required by React components during SSR ─────────────────

const matchMediaStub = () => ({
  matches: false,
  media: "",
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => true,
});

const domElementStub = () => ({
  style: new Proxy({}, { get: () => "", set: () => true }),
  classList: { add: () => {}, remove: () => {}, toggle: () => {}, contains: () => false, replace: () => {} },
  setAttribute: () => {},
  getAttribute: () => null,
  removeAttribute: () => {},
  appendChild: (c) => c,
  insertBefore: (c) => c,
  removeChild: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => true,
  dataset: {},
  children: [],
  childNodes: [],
  nodeType: 1,
  querySelectorAll: () => [],
  querySelector: () => null,
  closest: () => null,
  matches: () => false,
  getBoundingClientRect: () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0, toJSON: () => ({}) }),
  tagName: "DIV",
  nodeName: "DIV",
  innerHTML: "",
  textContent: "",
});

const windowStub = {
  matchMedia: matchMediaStub,
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => true,
  innerWidth: 1280,
  innerHeight: 768,
  outerWidth: 1280,
  outerHeight: 768,
  scrollY: 0,
  scrollX: 0,
  pageXOffset: 0,
  pageYOffset: 0,
  scroll: () => {},
  scrollTo: () => {},
  scrollBy: () => {},
  devicePixelRatio: 1,
  requestAnimationFrame: (cb) => setTimeout(cb, 16),
  cancelAnimationFrame: (id) => clearTimeout(id),
  requestIdleCallback: (cb) => setTimeout(() => cb({ timeRemaining: () => 50, didTimeout: false }), 0),
  cancelIdleCallback: (id) => clearTimeout(id),
  performance: { now: () => Date.now(), measure: () => {}, clearMeasures: () => {}, mark: () => {}, clearMarks: () => {}, getEntriesByName: () => [], getEntriesByType: () => [] },
  location: { pathname: "/", search: "", hash: "", origin: BASE, href: BASE, protocol: "https:", host: "gobrain.pl", hostname: "gobrain.pl", port: "" },
  history: { pushState: () => {}, replaceState: () => {}, back: () => {}, forward: () => {}, go: () => {}, state: null, length: 1 },
  navigator: { userAgent: "node-prerender", language: "pl", languages: ["pl", "en"], onLine: true, platform: "Win32" },
  getComputedStyle: () => new Proxy({}, { get: (_, prop) => prop === "getPropertyValue" ? () => "" : "" }),
  CSS: { supports: () => false },
  CustomEvent: class extends (global.Event ?? class { constructor(t) { this.type = t; } }) {
    constructor(type, opts = {}) { super(type); this.detail = opts.detail ?? null; }
  },
  clearTimeout: global.clearTimeout,
  setTimeout: global.setTimeout,
  clearInterval: global.clearInterval,
  setInterval: global.setInterval,
  fetch: global.fetch ?? (() => Promise.reject(new Error("fetch not available during SSR"))),
  structuredClone: global.structuredClone ?? ((v) => JSON.parse(JSON.stringify(v))),
  ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
  IntersectionObserver: class { constructor(cb, opts) { this._cb = cb; } observe() {} unobserve() {} disconnect() { } takeRecords() { return []; } },
  MutationObserver: class { observe() {} disconnect() {} takeRecords() { return []; } },
  URL: global.URL,
  URLSearchParams: global.URLSearchParams,
  AbortController: global.AbortController,
  AbortSignal: global.AbortSignal,
  Promise: global.Promise,
  console: global.console,
  queueMicrotask: global.queueMicrotask,
  crypto: global.crypto ?? { getRandomValues: (a) => a, randomUUID: () => Math.random().toString(36).slice(2) },
};
windowStub.window = windowStub;
windowStub.self = windowStub;
windowStub.top = windowStub;
windowStub.parent = windowStub;

const documentStub = {
  ...domElementStub(),
  createElement: (_tag) => domElementStub(),
  createElementNS: (_ns, _tag) => domElementStub(),
  createTextNode: (text) => ({ textContent: text, nodeValue: text, nodeType: 3 }),
  createComment: (text) => ({ data: text, nodeType: 8 }),
  createDocumentFragment: () => ({ ...domElementStub(), nodeType: 11 }),
  documentElement: { ...domElementStub(), tagName: "HTML", lang: "pl", dir: "ltr" },
  head: { ...domElementStub(), tagName: "HEAD", children: [] },
  body: { ...domElementStub(), tagName: "BODY" },
  querySelector: () => null,
  querySelectorAll: () => [],
  getElementById: () => null,
  getElementsByTagName: () => ({ length: 0, item: () => null, [Symbol.iterator]: function*() {} }),
  getElementsByClassName: () => ({ length: 0 }),
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => true,
  createEvent: () => ({ initEvent: () => {}, type: "" }),
  readyState: "complete",
  visibilityState: "visible",
  hidden: false,
  title: "",
  cookie: "",
  URL: BASE + "/",
  baseURI: BASE + "/",
  nodeType: 9,
};
windowStub.document = documentStub;
windowStub.__GOBRAIN_SSR = process.env.GB_WORDPRESS === "1";

function defineGlobal(name, value) {
  try {
    const desc = Object.getOwnPropertyDescriptor(global, name);
    if (desc && !desc.writable && !desc.set) {
      Object.defineProperty(global, name, { value, configurable: true, writable: true });
    } else {
      global[name] = value;
    }
  } catch (_) {
    try { Object.defineProperty(global, name, { value, configurable: true, writable: true }); } catch (__) { /* ignore */ }
  }
}

defineGlobal("window", windowStub);
defineGlobal("document", documentStub);
defineGlobal("navigator", windowStub.navigator);
defineGlobal("location", windowStub.location);
defineGlobal("history", windowStub.history);
defineGlobal("requestAnimationFrame", windowStub.requestAnimationFrame);
defineGlobal("cancelAnimationFrame", windowStub.cancelAnimationFrame);
defineGlobal("requestIdleCallback", windowStub.requestIdleCallback);
defineGlobal("cancelIdleCallback", windowStub.cancelIdleCallback);
defineGlobal("IntersectionObserver", windowStub.IntersectionObserver);
defineGlobal("ResizeObserver", windowStub.ResizeObserver);
defineGlobal("MutationObserver", windowStub.MutationObserver);
defineGlobal("matchMedia", windowStub.matchMedia);
defineGlobal("getComputedStyle", windowStub.getComputedStyle);
defineGlobal("CSS", windowStub.CSS);
defineGlobal("localStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {}, length: 0, key: () => null });
defineGlobal("sessionStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {}, length: 0, key: () => null });
defineGlobal("CustomEvent", windowStub.CustomEvent);
defineGlobal("screen", { width: 1280, height: 768, availWidth: 1280, availHeight: 768 });

// ─── Trasy do wygenerowania (docelowe adresy gobrain.pl) ────────────────────
const SITE_BASE = (process.env.BASE_PATH ?? "/").replace(/\/$/, "");
const { appPaths } = await import(path.join(__dirname, "prerender-paths.mjs"));

function inject(template, body, head) {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/g, "")
    .replace(/<link rel="canonical"[^>]*>/g, "")
    .replace(/<meta (property|name)="(og|twitter):[^>]*>/g, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
    .replace(/<!--[^>]*(Open Graph|Twitter|Structured)[^>]*-->/g, "");
  html = html.replace("</head>", `    ${head}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html.replace(/\n\s*\n\s*\n/g, "\n");
}

async function main() {
  const template = fs.readFileSync(path.join(DIST_PUBLIC, "index.html"), "utf8");
  const { render } = await import(path.join(DIST_SERVER, "entry-server.js"));
  let n = 0;
  for (const routePath of appPaths) {
    const loc = { ...global.window.location, pathname: SITE_BASE + routePath, href: BASE + routePath };
    global.window.location = loc; global.location = loc;
    const { html, head } = render(routePath);
    const out = inject(template, html, head);
    const dir = routePath === "/" ? DIST_PUBLIC : path.join(DIST_PUBLIC, routePath);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), out, "utf8");
    n++;
  }
  // GitHub Pages: nieznane adresy → strona 404 z tym samym wyglądem
  const nf = render("/__nie-ma-takiej-strony__");
  fs.writeFileSync(path.join(DIST_PUBLIC, "404.html"), inject(template, nf.html, nf.head), "utf8");
  // Mapa witryny: tylko adresy docelowe gobrain.pl (ze starymi ścieżkami), bez stron podglądu.
  const today = new Date().toISOString().slice(0, 10);
  const urls = appPaths.filter((p) => !["/propozycja-z-listy", "/propozycja-mix", "/do-decyzji"].includes(p))
    .map((p) => `  <url><loc>https://gobrain.pl${p === "/" ? "/" : p + "/"}</loc><lastmod>${today}</lastmod></url>`).join("\n");
  fs.writeFileSync(path.join(DIST_PUBLIC, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, "utf8");
  console.log(`Prerender: ${n} stron + 404.html + sitemap.xml`);
}
main().catch((err) => { console.error("Prerender failed:", err); process.exit(1); });
