// The chatbot keeps knowing where the student is going (audit, December 2026).
//
// The router decides which knowledge-base records are sent to the model. It
// only looked at the last six user messages, so a student who named a city
// once and then asked seven follow-ups got an assistant that had forgotten the
// city. No network: the router is a pure function over the catalogue files.

import { test } from "node:test";
import assert from "node:assert/strict";
import { routeConversation, type ChatTurn } from "../utils/knowledge/router";

const user = (content: string): ChatTurn => ({ role: "user", content });
const assistant = (content: string): ChatTurn => ({ role: "assistant", content });

// Follow-ups that name no place and no university.
const FOLLOW_UPS = [
  "And the deadline?",
  "Is that enough to live on?",
  "Full degree",
  "EU",
  "What documents do I need?",
  "How long does it take?",
  "Can I work while I study?",
  "Is there a grant I can ask for?",
];

function conversation(first: string, followUps: string[]): ChatTurn[] {
  const turns: ChatTurn[] = [user(first)];
  for (const text of followUps) turns.push(assistant("..."), user(text));
  return turns;
}

test("the place is found while it is inside the six-message window", () => {
  const route = routeConversation(conversation("I want to study in Maastricht", FOLLOW_UPS.slice(0, 4)));
  assert.ok(route.cities.includes("Maastricht"));
  assert.ok(route.countries.includes("Netherlands"));
});

test("the place survives more follow-ups than the window holds", () => {
  // 1 opening message + 8 follow-ups: the opening message is 9 user messages back.
  const route = routeConversation(conversation("I want to study in Maastricht", FOLLOW_UPS));
  assert.ok(route.cities.includes("Maastricht"), `cities were ${JSON.stringify(route.cities)}`);
  assert.ok(route.countries.includes("Netherlands"), `countries were ${JSON.stringify(route.countries)}`);
});

test("a university named long ago still brings its city and country", () => {
  const route = routeConversation(conversation("Tell me about Bocconi", FOLLOW_UPS));
  assert.ok(route.universityIds.length > 0, "no university in the route");
  assert.ok(route.countries.includes("Italy"), `countries were ${JSON.stringify(route.countries)}`);
});

test("a newer place still replaces an old one: the conversation can move on", () => {
  const turns = conversation("I want to study in Maastricht", FOLLOW_UPS);
  turns.push(assistant("..."), user("What about Vienna instead?"));
  for (const text of FOLLOW_UPS.slice(0, 3)) turns.push(assistant("..."), user(text));
  const route = routeConversation(turns);
  assert.ok(route.cities.includes("Vienna"), `cities were ${JSON.stringify(route.cities)}`);
  // Vienna is inside the window, so the fallback must not reach back to Maastricht.
  assert.ok(!route.cities.includes("Maastricht"), "the old city came back");
});

test("when several old messages name a place, the most recent one wins", () => {
  const turns: ChatTurn[] = [user("I was thinking about Berlin"), assistant("..."), user("Actually Lisbon looks better")];
  for (const text of FOLLOW_UPS) turns.push(assistant("..."), user(text));
  const route = routeConversation(turns);
  assert.ok(route.cities.includes("Lisbon"), `cities were ${JSON.stringify(route.cities)}`);
  assert.ok(!route.cities.includes("Berlin"), "an older place was preferred to the newer one");
});

test("a conversation that never names a place still routes to nothing", () => {
  const route = routeConversation(conversation("Hi, can you help me?", FOLLOW_UPS));
  assert.deepEqual(route.cities, []);
  assert.deepEqual(route.countries, []);
  assert.deepEqual(route.universityIds, []);
});

test("what the assistant says does not set the place", () => {
  const turns: ChatTurn[] = [user("Hi"), assistant("Many students like Amsterdam or Berlin."), user("What do you suggest?")];
  const route = routeConversation(turns);
  assert.deepEqual(route.cities, []);
});
