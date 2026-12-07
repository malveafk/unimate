/**
 * Deterministic router: finds which countries, cities, universities and topics
 * a conversation is about, so the chat route injects only those parts of the
 * knowledge base.
 *
 * Why not embeddings: the knowledge base is keyed (country / city / topic) and
 * students almost always name the place or the university. Keyword matching on
 * names taken from the catalogue is predictable, free and testable; questions
 * that name nothing still get the always-present country index.
 */
import { universities, type University } from "@/app/data/universities";
import { slugify } from "./slug";

export type Topic = "bureaucracy" | "subsidies" | "city" | "universities";

export type Route = {
  countries: string[]; // country names as in the catalogue, most recent first
  cities: string[]; // catalogue `city` strings
  universityIds: string[];
  topics: Topic[]; // empty = no specific topic detected → include everything
};

const MAX_COUNTRIES = 3;
const MAX_CITIES = 4;
const MAX_UNIS = 4;
/**
 * How many recent user messages are scanned for places (latest weighs most).
 * Older ones are left out so a conversation can move on: after "what about
 * Vienna?" the Berlin records from twenty messages ago should stop coming along.
 * When this window names no place at all, routeConversation() looks further
 * back instead of forgetting where the student is going.
 */
const LOOKBACK = 6;

/** Lowercase, strip accents, collapse punctuation — so "Zürich" matches "zurich". */
export function normalize(s: string): string {
  return ` ${s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()} `;
}

// Other names students use for each catalogue country (Italian, local, and
// the main European languages). The catalogue name itself is always included.
// Nationality adjectives ("Italian", "tedesco") are deliberately left out:
// "I am Italian" or "courses in German" say nothing about the destination.
// They count only next to a noun that makes them one: see COUNTRY_ADJECTIVES.
const COUNTRY_ALIASES: Record<string, string[]> = {
  Netherlands: ["olanda", "paesi bassi", "nederland", "holland", "holanda", "pays bas", "niederlande"],
  Germany: ["germania", "deutschland", "alemania", "allemagne"],
  Spain: ["spagna", "espana", "espagne", "spanien"],
  France: ["francia", "frankreich"],
  Italy: ["italia", "italien", "italie"],
  Portugal: ["portogallo"],
  Switzerland: ["svizzera", "schweiz", "suisse", "suiza"],
  Belgium: ["belgio", "belgie", "belgique", "belgien", "belgica"],
  Austria: ["osterreich", "oesterreich", "autriche"],
  Denmark: ["danimarca", "danmark", "dinamarca", "danemark"],
  Sweden: ["svezia", "sverige", "suecia", "suede", "schweden"],
  Norway: ["norvegia", "norge", "noruega", "norvege", "norwegen"],
  "United Kingdom": ["uk", "regno unito", "gran bretagna", "inghilterra", "england", "scotland", "scozia", "wales", "galles", "northern ireland", "britain", "reino unido", "royaume uni"],
  Ireland: ["irlanda", "eire", "irland", "irlande"],
  Finland: ["finlandia", "suomi", "finnland", "finlande"],
  "Czech Republic": ["repubblica ceca", "cechia", "czechia", "cesko", "tschechien"],
  Luxembourg: ["lussemburgo", "luxemburg", "letzebuerg"],
  Hungary: ["ungheria", "magyarorszag", "hungria", "hongrie", "ungarn"],
  Estonia: ["eesti", "estland", "estonie"],
};

// "German universities", "università tedesche": the adjective names the
// destination only because of the noun beside it, so it is matched together
// with that noun (after it in English, before it in Italian) and never alone.
// English and Italian only: other languages still need the country's name.
const COUNTRY_ADJECTIVES: Record<string, { en: string[]; it: string[] }> = {
  Netherlands: { en: ["dutch"], it: ["olandese", "olandesi"] },
  Germany: { en: ["german"], it: ["tedesca", "tedesche", "tedesco", "tedeschi"] },
  Spain: { en: ["spanish"], it: ["spagnola", "spagnole", "spagnolo", "spagnoli"] },
  France: { en: ["french"], it: ["francese", "francesi"] },
  Italy: { en: ["italian"], it: ["italiana", "italiane", "italiano", "italiani"] },
  Portugal: { en: ["portuguese"], it: ["portoghese", "portoghesi"] },
  Switzerland: { en: ["swiss"], it: ["svizzera", "svizzere", "svizzero", "svizzeri"] },
  Belgium: { en: ["belgian"], it: ["belga", "belghe", "belgi"] },
  Austria: { en: ["austrian"], it: ["austriaca", "austriache", "austriaco", "austriaci"] },
  Denmark: { en: ["danish"], it: ["danese", "danesi"] },
  Sweden: { en: ["swedish"], it: ["svedese", "svedesi"] },
  Norway: { en: ["norwegian"], it: ["norvegese", "norvegesi"] },
  "United Kingdom": { en: ["british", "english", "scottish", "welsh"], it: ["britannica", "britanniche", "britannico", "britannici", "inglese", "inglesi", "scozzese", "scozzesi"] },
  Ireland: { en: ["irish"], it: ["irlandese", "irlandesi"] },
  Finland: { en: ["finnish"], it: ["finlandese", "finlandesi"] },
  "Czech Republic": { en: ["czech"], it: ["ceca", "ceche", "ceco", "cechi"] },
  Luxembourg: { en: ["luxembourgish"], it: ["lussemburghese", "lussemburghesi"] },
  Hungary: { en: ["hungarian"], it: ["ungherese", "ungheresi"] },
  Estonia: { en: ["estonian"], it: ["estone", "estoni"] },
};
const NOUNS_AFTER_ADJECTIVE = ["university", "universities", "uni", "unis", "city", "cities"];
const NOUNS_BEFORE_ADJECTIVE = ["universita", "ateneo", "atenei", "citta"];
function adjectivePhrases(country: string): string[] {
  const a = COUNTRY_ADJECTIVES[country];
  if (!a) return [];
  return [
    ...a.en.flatMap((adj) => NOUNS_AFTER_ADJECTIVE.map((noun) => `${adj} ${noun}`)),
    ...a.it.flatMap((adj) => NOUNS_BEFORE_ADJECTIVE.map((noun) => `${noun} ${adj}`)),
  ];
}

// Words that, right before a place, say where the student comes from or lives
// now ("I'm from Spain", "vivo a Milano"), not where they want to study. The
// chat opens by asking "Where are you from", so most first messages have one.
// Written against normalize()d text: lowercase, no accents, apostrophes as
// spaces ("I'm" is "i m", "dall'Italia" is "dall italia").
const ORIGIN_PHRASES = [
  // English
  "(?:i m|i am|im|we re|we are|i come|we come|coming|originally|moving|students?|citizens?|someone|old) from",
  "(?:i|we)(?: currently| now)? live in",
  "(?:i m|i am|im|we re|we are)(?: currently| now)? (?:living|based) in",
  "(?:born|grew up|raised) in",
  // Italian
  "(?:vengo|veniamo|provengo) (?:da|dal|dall|dalla|dai|dagli|dalle)",
  "sono (?:di|del|dell|della)",
  "(?:abito|vivo|abitiamo|viviamo) (?:a|ad|in|nel|nell|nella|nei|negli|nelle)",
  "(?:nato|nata|cresciuto|cresciuta) (?:a|ad|in|nel|nell|nella|nei|negli|nelle)",
  // Spanish
  "(?:soy|somos|vengo|venimos) del?",
  "(?:vivo|vivimos) en",
  // French
  "(?:je viens|nous venons|je suis originaire) (?:de|d|du|des)",
  "(?:j habite|je vis) (?:a|en|au|aux)",
  // German
  "(?:ich komme|wir kommen|ich bin) aus",
  "ich (?:wohne|lebe) in",
];
const ORIGIN_BEFORE = new RegExp(` (?:${ORIGIN_PHRASES.join("|")})(?: (?:the|il|lo|la|l|i|gli|le|el|los|las|der|den|dem))? $`);

// Other names for catalogue cities. Compound catalogue cities ("Leiden / The
// Hague") are also split on "/" automatically.
const CITY_ALIASES: Record<string, string[]> = {
  Munich: ["monaco di baviera", "munchen", "muenchen", "munique"],
  Cologne: ["colonia", "koln", "koeln"],
  Vienna: ["wien", "vienne", "viena"],
  Lisbon: ["lisbona", "lisboa", "lisbonne"],
  Paris: ["parigi", "paris"],
  London: ["londra", "londres"],
  Copenhagen: ["copenaghen", "kobenhavn", "copenhague"],
  Gothenburg: ["goteborg", "goeteborg"],
  Prague: ["praga", "praha", "prag"],
  Brussels: ["bruxelles", "brussel", "bruselas"],
  Ghent: ["gand", "gent", "gante"],
  Leuven: ["lovanio", "louvain"],
  Milan: ["milano", "milan", "mailand"],
  Rome: ["roma", "rom"],
  Padua: ["padova", "padoue"],
  Turin: ["torino", "turin"],
  Geneva: ["ginevra", "geneve", "genf", "ginebra"],
  Zurich: ["zurigo", "zuerich"],
  Basel: ["basilea", "bale"],
  Bern: ["berna", "berne"],
  Lausanne: ["losanna"],
  Edinburgh: ["edimburgo"],
  "Leiden / The Hague": ["l aia", "den haag", "la haya", "la haye", "the hague"],
  "Erlangen / Nuremberg": ["norimberga", "nurnberg", "nuernberg"],
  Barcelona: ["barcellona"],
  Stockholm: ["stoccolma", "estocolmo"],
  Dublin: ["dublino"],
  Freiburg: ["friburgo"],
  Hamburg: ["amburgo", "hambourg"],
  "Göttingen": ["gottinga", "goettingen"],
  "Würzburg": ["wuerzburg"],
  Aachen: ["aquisgrana", "aix la chapelle"],
  Dresden: ["dresda"],
  Leipzig: ["lipsia"],
  Mainz: ["magonza", "mayence"],
  Lyon: ["lione"],
  "Kongens Lyngby": ["lyngby"],
  "Esch-sur-Alzette": ["esch", "belval"],
  "Newcastle upon Tyne": ["newcastle"],
  "Louvain-la-Neuve": ["louvain la neuve"],
  "Tübingen": ["tubinga", "tuebingen"],
  Uppsala: ["upsala"],
};

// Short names students use for universities (matched as whole words).
const UNI_ALIASES: Record<string, string[]> = {};
const MANUAL_UNI_ALIASES: [RegExp, string[]][] = [
  [/^University of Amsterdam$/, ["uva"]],
  [/^Vrije Universiteit Amsterdam$/, ["vu amsterdam", "vrije universiteit"]],
  [/^LMU Munich$/, ["lmu"]],
  [/^TU Munich$/, ["tum", "tu munchen", "technische universitat munchen"]],
  [/^ETH Zurich$/, ["eth"]],
  [/^EPFL/, ["epfl", "polytechnique federale"]],
  [/^KU Leuven$/, ["ku leuven", "kul"]],
  [/^UCL/, ["ucl", "university college london"]],
  [/^LSE/, ["lse", "london school of economics"]],
  [/^KTH/, ["kth"]],
  [/Technical University of Denmark/, ["dtu"]],
  [/^Bocconi/, ["bocconi"]],
  [/^Politecnico di Milano$/, ["polimi", "politecnico milano"]],
  [/^Politecnico di Torino$/, ["polito", "politecnico torino"]],
  [/^Sapienza/, ["sapienza"]],
  [/^Sciences Po/, ["sciences po", "sciencespo"]],
  [/^IE University$/, ["ie university", "ie business school"]],
  [/^Universitat Pompeu Fabra$/, ["upf", "pompeu fabra"]],
  [/^Universidad Carlos III/, ["uc3m", "carlos iii"]],
  [/^Trinity College Dublin$/, ["trinity", "tcd"]],
  [/^University College Dublin$/, ["ucd"]],
  [/^University College Cork$/, ["ucc"]],
  [/^Imperial College/, ["imperial"]],
  [/^King's College London$/, ["kcl", "king s college"]],
  [/^TU Delft$/, ["tu delft", "delft university"]],
  [/^Eindhoven University of Technology/, ["tu eindhoven"]],
  [/^RWTH/, ["rwth"]],
  [/^Karlsruhe Institute of Technology/, ["kit karlsruhe"]],
  [/^Aalto/, ["aalto"]],
  [/^Central European University$/, ["ceu"]],
  [/^Semmelweis/, ["semmelweis"]],
  [/^Charles University$/, ["univerzita karlova", "charles university"]],
  [/^Erasmus University Rotterdam$/, ["erasmus rotterdam", "erasmus university"]],
  [/^Humboldt/, ["humboldt", "hu berlin"]],
  [/^Freie Universit/, ["fu berlin", "freie universitat"]],
  [/^TU Berlin$/, ["tu berlin"]],
  [/^Chalmers/, ["chalmers"]],
  [/^University of Warwick$/, ["warwick"]],
  [/^Durham University$/, ["durham university"]],
];
for (const u of universities) {
  const extra = MANUAL_UNI_ALIASES.filter(([re]) => re.test(u.name)).flatMap(([, a]) => a);
  UNI_ALIASES[u.id] = [u.name, ...extra];
}

const TOPIC_WORDS: Record<Topic, string[]> = {
  bureaucracy: [
    "visa", "visto", "permesso", "permit", "residence", "residenza", "soggiorno", "registr", "iscriz", "anagrafe",
    "bsn", "codice fiscale", "nie", "tax id", "steuer", "cpr", "personnummer", "nif", "pps", "insurance", "assicuraz",
    "ehic", "tessera sanitaria", "health", "sanit", "bank", "banca", "conto", "account", "documents", "documenti",
    "burocra", "bureaucra", "work", "lavor", "job", "hours", "ore", "minimum wage", "salario minimo", "stipendio minimo",
    "gemeente", "comune", "municipal", "anmeldung", "transport card", "abbonamento",
  ],
  subsidies: [
    "subsid", "sussid", "grant", "borsa", "borse", "scholarship", "loan", "prestito", "allowance", "toeslag", "duo",
    "bafog", "baf g", "caf", "crous", "susi", "csn", "lanekassen", "kela", "aiut", "aid", "financ", "finanz",
    "contribut", "rimbors", "refund", "discount", "sconto", "agevolaz", "esenzion", "exemption", "money", "soldi",
    "erasmus", "fund", "fondo", "benefit", "beihilfe", "wohngeld", "huurtoeslag", "zorgtoeslag", "apl", "beca",
  ],
  city: [
    "affitt", "rent", "room", "stanza", "camera", "studio", "flat", "appartament", "housing", "alloggi", "casa",
    "cost of living", "costo della vita", "costo vita", "living cost", "budget", "expens", "spes", "cheap", "econom",
    "expensive", "caro", "climate", "clima", "weather", "meteo", "social", "nightlife", "vita notturna", "language",
    "lingua", "parlare", "job", "lavor", "part time", "work", "wage", "paga", "transport", "trasport", "city", "citta",
  ],
  universities: [
    "universit", "uni ", "bachelor", "laurea", "triennal", "course", "corso", "corsi", "programme", "program",
    "deadline", "scadenz", "tuition", "tasse", "retta", "fee", "apply", "candidat", "application", "admission",
    "ammission", "requirement", "requisit", "ranking", "esame", "test", "studielink", "ucas", "parcoursup", "cao",
  ],
};

type Matcher = { key: string; patterns: string[] };

// City names that are also common words ("reading", "bath", Italian "porto")
// only count when written capitalised, and "York" not as part of "New York".
const CASE_SENSITIVE_CITIES: Record<string, RegExp> = {
  Reading: /\bReading\b/,
  Bath: /\bBath\b/,
  Porto: /\bPorto\b/,
  York: /(?<!New )\bYork\b/,
  Cork: /\bCork\b/,
};

const countryMatchers: Matcher[] = [...new Set(universities.map((u) => u.country))].map((c) => ({
  key: c,
  patterns: [c, ...(COUNTRY_ALIASES[c] ?? []), ...adjectivePhrases(c)].map(normalize),
}));

const cityMatchers: Matcher[] = [...new Set(universities.map((u) => u.city))].map((c) => ({
  key: c,
  patterns: [c, ...c.split("/").map((p) => p.trim()), ...(CITY_ALIASES[c] ?? [])].map(normalize).filter((p) => p.trim().length > 2),
}));

const uniMatchers: Matcher[] = universities.map((u) => ({
  key: u.id,
  patterns: UNI_ALIASES[u.id].map(normalize),
}));

const uniById = new Map<string, University>(universities.map((u) => [u.id, u]));
export const getUniversityById = (id: string) => uniById.get(id);
export const countryOfCity = new Map(universities.map((u) => [u.city, u.country]));

/** A place found in the conversation. `origin`: every time it was named, it was as where the student comes from. */
type Hit = { key: string; origin: boolean };

/** Where a place is named in one message: the last time as a possible destination, or else the last time as an origin. */
function locate(raw: string, text: string, m: Matcher): { at: number; origin: boolean } | null {
  let destination = -1;
  let origin = -1;
  const strict = CASE_SENSITIVE_CITIES[m.key];
  if (strict) {
    for (const hit of raw.matchAll(new RegExp(strict.source, "g"))) {
      if (ORIGIN_BEFORE.test(normalize(raw.slice(0, hit.index)))) origin = Math.max(origin, hit.index);
      else destination = Math.max(destination, hit.index);
    }
  } else {
    for (const p of m.patterns) {
      for (let i = text.indexOf(p); i >= 0; i = text.indexOf(p, i + 1)) {
        // text.slice(0, i + 1) ends with the space the pattern starts with.
        if (ORIGIN_BEFORE.test(text.slice(0, i + 1))) origin = Math.max(origin, i);
        else destination = Math.max(destination, i);
      }
    }
  }
  if (destination >= 0) return { at: destination, origin: false };
  return origin >= 0 ? { at: origin, origin: true } : null;
}

/**
 * Entities from the most recent message come first; within a message, the one
 * mentioned last wins ties ("compare Berlin and Munich… what about Munich?").
 */
function detect(texts: string[], matchers: Matcher[]): Hit[] {
  const found: Hit[] = [];
  for (const raw of texts) {
    const t = normalize(raw);
    const hits = matchers
      .map((m) => ({ key: m.key, where: locate(raw, t, m) }))
      .filter((h): h is { key: string; where: { at: number; origin: boolean } } => h.where !== null)
      .sort((a, b) => b.where.at - a.where.at);
    for (const h of hits) {
      const seen = found.find((f) => f.key === h.key);
      if (!seen) found.push({ key: h.key, origin: h.where.origin });
      else if (!h.where.origin) seen.origin = false;
    }
  }
  return found;
}

type Places = { universityIds: string[]; cities: Hit[]; countries: Hit[] };
const scan = (texts: string[]): Places => ({
  universityIds: detect(texts, uniMatchers).map((h) => h.key),
  cities: detect(texts, cityMatchers),
  countries: detect(texts, countryMatchers),
});
const namesAnything = (p: Places) => p.universityIds.length > 0 || p.cities.length > 0 || p.countries.length > 0;
const namesDestination = (p: Places) => p.universityIds.length > 0 || p.cities.some((h) => !h.origin) || p.countries.some((h) => !h.origin);

export type ChatTurn = { role: "user" | "assistant"; content: string };

export function routeConversation(messages: ChatTurn[], pinnedUniversityId?: string): Route {
  // Newest first.
  const allUserTexts = messages
    .filter((m) => m.role === "user")
    .reverse()
    .map((m) => m.content);
  const userTexts = allUserTexts.slice(0, LOOKBACK);

  let places = scan(userTexts);

  // The student named the place once and then asked follow-ups that never
  // repeat it ("and the deadline?", "is it enough to live on?", or a click on a
  // quick-option chip, which also counts as a user message). After LOOKBACK of
  // those the window above is empty, the knowledge base records were dropped
  // and the assistant asked "where do you want to go?" in the middle of a
  // conversation about Maastricht. So when the window names no destination,
  // fall back to the most recent earlier message that did; failing that, to
  // the most recent place named at all, even if only as where the student is from.
  if (!namesDestination(places)) {
    let originOnly = namesAnything(places) ? places : undefined;
    for (const text of allUserTexts.slice(LOOKBACK)) {
      const older = scan([text]);
      if (namesDestination(older)) {
        places = older;
        originOnly = undefined;
        break;
      }
      if (!originOnly && namesAnything(older)) originOnly = older;
    }
    if (originOnly) places = originOnly;
  }

  // "I'm from Spain and want to study in Germany": Spain is not where the
  // student is going. Once a destination is known, places named only as the
  // origin are left out, so their records neither take one of the few country
  // slots nor stand in for the destination. With no destination they stay:
  // "I live in Amsterdam, can I get huurtoeslag?" is about Amsterdam.
  const wanted = namesDestination(places) ? (h: Hit) => !h.origin : () => true;
  const universityIds = places.universityIds;
  const cities = places.cities.filter(wanted).map((h) => h.key);
  const countries = places.countries.filter(wanted).map((h) => h.key);

  if (pinnedUniversityId && uniById.has(pinnedUniversityId)) {
    const i = universityIds.indexOf(pinnedUniversityId);
    if (i >= 0) universityIds.splice(i, 1);
    universityIds.unshift(pinnedUniversityId);
  }

  // A university implies its city and country; a city implies its country.
  for (const id of universityIds.slice(0, MAX_UNIS)) {
    const u = uniById.get(id)!;
    if (!cities.includes(u.city)) cities.push(u.city);
  }
  for (const c of cities.slice(0, MAX_CITIES)) {
    const country = countryOfCity.get(c)!;
    if (!countries.includes(country)) countries.push(country);
  }

  // Topics only from the latest user message: earlier turns set the place,
  // the latest one sets what is being asked about it.
  const latest = normalize(userTexts[0] ?? "");
  const topics = (Object.keys(TOPIC_WORDS) as Topic[]).filter((t) => TOPIC_WORDS[t].some((w) => latest.includes(w)));

  return {
    countries: countries.slice(0, MAX_COUNTRIES),
    cities: cities.slice(0, MAX_CITIES),
    universityIds: universityIds.slice(0, MAX_UNIS),
    topics,
  };
}

export const countrySlug = slugify;
