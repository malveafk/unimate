// The university map builds a whole HTML page as a string (an iframe srcDoc)
// with the catalogue inside an inline script. Two things must hold whatever
// text the catalogue contains: no value can end that script early, and no value
// reaches the popup as HTML. The catalogue is our own file, so this is a second
// line of defence; the test keeps it from being removed by accident.

import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import * as mapModule from "../app/components/UniversityMap";

type MapProps = { universities: { id: string; name: string; city: string; country: string; flag: string; tuition: string; strengths: string[] }[] };
type Rendered = { props: { srcDoc: string; sandbox?: string } };
// The component is a plain function that returns one <iframe>: call it directly.
const UniversityMap = (mapModule as unknown as { default: (props: MapProps) => Rendered }).default;

const HOSTILE = {
  id: "maastricht", // a real id, so the map has coordinates for it
  name: 'Evil </script><img src=x onerror="window.pwned=1"> & Co',
  city: "O'Town",
  country: "<i>Nowhere</i>",
  flag: "<b>F</b>",
  tuition: "<u>free</u>",
  strengths: ["<s>law</s>"],
};

function render(universities: MapProps["universities"]) {
  const html = UniversityMap({ universities }).props.srcDoc;
  const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return { html, inline };
}

/** Runs the page script with a fake Leaflet and returns the popup HTML it built. */
function popups(script: string): string[] {
  const built: string[] = [];
  const chain: unknown = new Proxy(function () {}, {
    get: (_target, key) => (key === "bindPopup" ? (content: string) => (built.push(content), chain) : chain),
    apply: () => chain,
  });
  vm.runInNewContext(script, { L: new Proxy({}, { get: () => chain }) });
  return built;
}

test("a value containing </script> cannot close the page script", () => {
  const { inline } = render([HOSTILE]);
  // If the value had closed the script, the scan would find the script cut short
  // (or a second one) and running it would throw a syntax error.
  assert.equal(inline.length, 1);
  assert.doesNotThrow(() => popups(inline[0]));
});

test("catalogue text reaches the popup escaped, never as markup", () => {
  const { inline } = render([HOSTILE]);
  const [popup] = popups(inline[0]);
  assert.ok(popup, "no popup was built");
  for (const tag of ["<img", "<i>", "<b>", "<u>", "<s>", "onerror=\""]) {
    assert.ok(!popup.includes(tag), `raw ${tag} in the popup: ${popup}`);
  }
  assert.ok(popup.includes("&lt;img"), "the name was dropped instead of escaped");
  assert.ok(popup.includes("O&#39;Town"));
  assert.ok(popup.includes("&amp; Co"));
});

test("ordinary names are shown unchanged", () => {
  const { inline } = render([{ ...HOSTILE, name: "Maastricht University", city: "Maastricht", country: "Netherlands", flag: "NL", tuition: "€2,771/year", strengths: ["Law"] }]);
  const [popup] = popups(inline[0]);
  assert.ok(popup.includes("Maastricht University"));
  assert.ok(popup.includes("€2,771/year"));
});

test("Leaflet is loaded with Subresource Integrity", () => {
  const { html } = render([HOSTILE]);
  const external = [...html.matchAll(/<(?:script|link)[^>]*(?:src|href)="https:\/\/[^"]+"[^>]*>/g)].map((m) => m[0]);
  assert.equal(external.length, 2, "expected exactly the Leaflet stylesheet and script");
  for (const tag of external) {
    assert.match(tag, /integrity="sha(256|384|512)-[A-Za-z0-9+/=]+"/, `no integrity on ${tag}`);
    assert.match(tag, /crossorigin/, `no crossorigin on ${tag}`);
  }
});
