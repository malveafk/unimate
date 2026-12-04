// The housing map only listens to its own page (audit, December 2026: DOM XSS).
//
// public/housing-map.html is a static page shown in an iframe. Before the fix
// it accepted a postMessage from any website and wrote a city name from that
// message into the page as HTML, so any site that framed or opened the map
// could run script as 4UNI. This test runs the page's real inline script in a
// sandbox with a fake window, document and Leaflet, and sends it the messages
// an attacker would send. No browser, no network.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const html = fs.readFileSync(path.join(__dirname, "../public/housing-map.html"), "utf8");
// The one inline script: <script> tags with a src attribute load Leaflet.
const inlineScripts = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);

const OWN_ORIGIN = "https://www.4uni.online";
const PAYLOAD = '<img src=x onerror="alert(1)">';

type FakeElement = { tagName: string; textContent: string; innerHTMLWrites: string[] };

/** Loads the map script into a fresh fake page and returns the handles a test needs. */
function loadMap(origin = OWN_ORIGIN) {
  const icons: { html?: unknown }[] = [];
  const elements: FakeElement[] = [];
  const posted: { message: string; targetOrigin: string }[] = [];
  let onMessage: ((event: unknown) => void) | undefined;

  // Anything Leaflet returns can be called and chained without doing anything.
  const chain: unknown = new Proxy(function () {}, { get: () => chain, apply: () => chain });
  const L = new Proxy(
    {},
    { get: (_target, key) => (key === "divIcon" ? (options: { html?: unknown }) => (icons.push(options), chain) : chain) },
  );

  const parent = {
    postMessage: (message: string, targetOrigin: string) => posted.push({ message, targetOrigin }),
  };
  const window: Record<string, unknown> = {
    location: { origin },
    parent,
    addEventListener: (type: string, handler: (event: unknown) => void) => {
      if (type === "message") onMessage = handler;
    },
  };
  const document = {
    createElement: (tagName: string) => {
      const element: FakeElement & { innerHTML?: string } = {
        tagName,
        textContent: "",
        innerHTMLWrites: [],
      };
      Object.defineProperty(element, "innerHTML", {
        set: (value: string) => element.innerHTMLWrites.push(value),
        get: () => "",
      });
      elements.push(element);
      return element;
    },
  };

  const context = vm.createContext({ window, document, L, console, isFinite, JSON, requestAnimationFrame: () => 0 });
  for (const script of inlineScripts) vm.runInContext(script, context);
  assert.ok(onMessage, "the page registered no message listener");

  const send = (event: { origin: string; source: unknown; data: unknown }) => onMessage!(event);
  return { icons, elements, posted, parent, window, send };
}

const initMap = (cityName: unknown) =>
  JSON.stringify({
    type: "init-map",
    cities: [{ name: cityName, lat: 52.37, lng: 4.9, flag: "", country: "Netherlands" }],
    roommates: [],
    apts: [{ id: "a1", city: "Amsterdam", lat: 52.37, lng: 4.9 }],
    filter: "apartments",
  });

/** Every string that could end up being parsed as HTML: icon `html` strings and innerHTML writes. */
function htmlSinks(map: ReturnType<typeof loadMap>): string[] {
  return [
    ...map.icons.map((icon) => icon.html).filter((h): h is string => typeof h === "string"),
    ...map.elements.flatMap((element) => element.innerHTMLWrites),
  ];
}

test("the page has exactly one inline script to test", () => {
  assert.equal(inlineScripts.length, 1);
});

test("a message from another website is ignored", () => {
  const map = loadMap();
  map.send({ origin: "https://evil.example", source: map.parent, data: initMap(PAYLOAD) });
  assert.equal(map.icons.length, 0, "the map was drawn from a foreign message");
  assert.equal(map.elements.length, 0);
});

test("a message from our origin but not from the page that embeds the map is ignored", () => {
  const map = loadMap();
  const someOtherWindow = {};
  map.send({ origin: OWN_ORIGIN, source: someOtherWindow, data: initMap(PAYLOAD) });
  assert.equal(map.icons.length, 0);
});

test("opened as a top-level page by an attacker, the map ignores its opener", () => {
  // window.open("/housing-map.html") from evil.example: the map has no real
  // parent (window.parent is itself) and the sender is the opener.
  const map = loadMap();
  map.window.parent = map.window;
  map.send({ origin: "https://evil.example", source: {}, data: initMap(PAYLOAD) });
  assert.equal(map.icons.length, 0);
});

test("a page with an opaque origin accepts nothing", () => {
  // Sandboxed and data: documents report the origin "null" on both sides, which would compare equal.
  const map = loadMap("null");
  map.send({ origin: "null", source: map.parent, data: initMap(PAYLOAD) });
  assert.equal(map.icons.length, 0);
});

test("a genuine message draws the map, and a city name is written as text, never as HTML", () => {
  const map = loadMap();
  map.send({ origin: OWN_ORIGIN, source: map.parent, data: initMap(PAYLOAD) });

  assert.ok(map.icons.length > 0, "a genuine message drew nothing");
  const label = map.elements.find((element) => element.textContent === PAYLOAD);
  assert.ok(label, "the city name was not written with textContent");
  for (const sink of htmlSinks(map)) {
    assert.ok(!sink.includes("onerror"), `the payload reached an HTML sink: ${sink.slice(0, 80)}`);
    assert.ok(!sink.includes("<img"), `the payload reached an HTML sink: ${sink.slice(0, 80)}`);
  }
});

test("a genuine message with an ordinary city name still shows the name", () => {
  const map = loadMap();
  map.send({ origin: OWN_ORIGIN, source: map.parent, data: initMap("Amsterdam") });
  assert.ok(map.elements.some((element) => element.textContent === "Amsterdam"));
});

test("a malformed payload is skipped without throwing", () => {
  const map = loadMap();
  const broken = [
    "not json at all",
    JSON.stringify({ type: "init-map" }),
    JSON.stringify({ type: "init-map", cities: "nope", roommates: 5, apts: null, filter: {} }),
    JSON.stringify({ type: "init-map", cities: [null, 3, { name: { x: 1 }, lat: "a", lng: Number.NaN }], roommates: [], apts: [{ id: {}, lat: null, lng: null }], filter: "all" }),
  ];
  for (const data of broken) {
    assert.doesNotThrow(() => map.send({ origin: OWN_ORIGIN, source: map.parent, data }));
  }
  for (const sink of htmlSinks(map)) assert.ok(!sink.includes("[object Object]"));
});

test("the map only ever posts to its own origin, never to '*'", () => {
  const map = loadMap();
  map.send({ origin: OWN_ORIGIN, source: map.parent, data: initMap("Amsterdam") });
  assert.ok(map.posted.length > 0, "the map never told its parent it was ready");
  for (const { targetOrigin } of map.posted) assert.equal(targetOrigin, OWN_ORIGIN);
});
