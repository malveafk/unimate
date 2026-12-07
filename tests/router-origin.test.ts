// Where the student comes from is not where they want to study (December 2026).
//
// The chat opens with "Where are you from and what would you like to study?",
// so first messages often name two places. The router treated every place as a
// destination: "I'm from Spain. Which German universities are cheapest?" sent
// Spain's records to the model and none of Germany's. No network: the router is
// a pure function over the catalogue files.

import { test } from "node:test";
import assert from "node:assert/strict";
import { routeConversation, type ChatTurn } from "../utils/knowledge/router";

const user = (content: string): ChatTurn => ({ role: "user", content });
const assistant = (content: string): ChatTurn => ({ role: "assistant", content });
const route = (...texts: string[]) => routeConversation(texts.flatMap((t, i) => (i ? [assistant("..."), user(t)] : [user(t)])));

test("the reported message goes to Germany, not to Spain", () => {
  const r = route("I'm from Spain. Which German universities in your catalogue are cheapest for engineering, and what will I pay per month to live there?");
  assert.deepEqual(r.countries, ["Germany"]);
});

test("origin and destination in one sentence: only the destination is routed", () => {
  assert.deepEqual(route("I'm from Italy and I want to study in the Netherlands").countries, ["Netherlands"]);
  assert.deepEqual(route("Vengo dall'Italia e vorrei studiare in Olanda").countries, ["Netherlands"]);
  assert.deepEqual(route("Do universities in Germany accept students from Italy?").countries, ["Germany"]);
});

test("a city of origin does not bring its country along", () => {
  const r = route("I live in Milan and want to study in Vienna");
  assert.deepEqual(r.cities, ["Vienna"]);
  assert.deepEqual(r.countries, ["Austria"]);
});

test("the origin does not take one of the three country slots", () => {
  const r = route("Compare the Netherlands, Germany and Austria. I'm from Italy.");
  assert.deepEqual([...r.countries].sort(), ["Austria", "Germany", "Netherlands"]);
});

test("the origin named first, the destination in a later message", () => {
  assert.deepEqual(route("I'm from Spain", "I'd like to look at German universities").countries, ["Germany"]);
});

test("with no destination, the place the student is in is still routed", () => {
  assert.deepEqual(route("I'm from Spain").countries, ["Spain"]);
  const r = route("I live in Amsterdam, can I get huurtoeslag?");
  assert.deepEqual(r.cities, ["Amsterdam"]);
  assert.deepEqual(r.countries, ["Netherlands"]);
});

test("a country that is both origin and destination stays", () => {
  const r = route("I'm from Spain and I want to study in Spain or Portugal");
  assert.deepEqual([...r.countries].sort(), ["Portugal", "Spain"]);
  assert.deepEqual(route("I'm from Italy", "What about staying in Italy?").countries, ["Italy"]);
});

test("an adjective routes only next to a noun that makes it a destination", () => {
  assert.deepEqual(route("Sono di Milano, quali università tedesche costano meno?").countries, ["Germany"]);
  assert.deepEqual(route("Which Dutch cities are cheapest?").countries, ["Netherlands"]);
  assert.deepEqual(route("I am Italian, are there courses in German?").countries, []);
  assert.deepEqual(route("Are there universities that teach in English?").countries, []);
});

test("'from' that is not about the student's origin changes nothing", () => {
  assert.deepEqual(route("Apart from Spain, is Portugal cheap?").countries.sort(), ["Portugal", "Spain"]);
});

test("an origin inside the window does not hide a destination named before it", () => {
  const turns: ChatTurn[] = [user("I want to study in Maastricht")];
  for (const t of ["And the deadline?", "Full degree", "EU", "What documents do I need?", "How long does it take?", "I'm from Spain by the way", "Can I work while I study?"]) {
    turns.push(assistant("..."), user(t));
  }
  const r = routeConversation(turns);
  assert.deepEqual(r.cities, ["Maastricht"]);
  assert.deepEqual(r.countries, ["Netherlands"]);
});
