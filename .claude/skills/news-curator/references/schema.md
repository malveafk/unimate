# Schema di `app/data/news.ts`

Riferimento per la skill `news-curator`. Leggilo prima di scrivere o modificare articoli.

## Struttura del file

In quest'ordine:

1. `newsTags` e `newsCountries` (`as const`): le liste che alimentano i filtri della pagina.
2. I tipi `NewsTag` e `NewsCountry`, derivati da quelle liste, e il tipo `NewsItem`.
3. `news: NewsItem[]`: l'array degli articoli.

## Il tipo

`tag` e `country` sono **union types** derivati dalle liste dei filtri, non semplici `string`:

```ts
export type NewsTag = Exclude<(typeof newsTags)[number], "All">;
export type NewsCountry = Exclude<(typeof newsCountries)[number]["code"], "all">;

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  date: string;         // data di pubblicazione, non cambia mai
  updated?: string;     // data dell'ultima revisione (REFRESH), stesso formato di date
  country: NewsCountry; // un code di newsCountries diverso da "all"
  flag: string;
  tag: NewsTag;         // un valore di newsTags diverso da "All"
  university?: string;
  link?: string;
  image: string;
};
```

Un `tag` o un `country` non dichiarato è un **errore di compilazione** (`npx tsc --noEmit` fallisce), non una sparizione silenziosa dai filtri.

## Campo per campo

### `id` (obbligatorio)
Stringa con un numero intero, es. `"16"`. **Non** uno slug.
- È l'URL dell'articolo: `/news/16`.
- Un articolo nuovo prende il massimo degli id esistenti + 1, ovunque finisca nell'array.
- **Mai riassegnare** gli id esistenti, nemmeno riordinando l'array, e mai riusare l'id di un articolo rimosso.

### `title` (obbligatorio)
Inglese. Soggetto in testa (paese, ateneo o programma), poi il fatto. Senza punto finale. Esempi buoni dal file:
- `"Netherlands: statutory tuition rises to €2,771 for 2027-2028, with no first-year discount"`
- `"France: Parcoursup opens on 17 December, with 2027 wishes due by 11 March"`
- `"Germany: BAföG reform still in Parliament, housing allowance set to rise to €440"`

### `summary` (obbligatorio)
Inglese, 2-4 frasi, **40-70 parole**. È l'intero corpo dell'articolo: la pagina `/news/[id]` non ha altro testo. Contiene i dati operativi (importi, scadenze, requisiti, a chi si applica), scritti con parole tue. **Ogni frase deve reggersi sulla fonte**: niente superlativi, confronti o tendenze che la fonte non dice.

### `date` (obbligatorio)
Formato inglese `D Month YYYY`, senza zero iniziale e senza virgole:

```
"9 December 2026"  ✅
"28 April 2025"    ✅
"09/12/2026"       ❌
"December 9, 2026" ❌
```

È il giorno di pubblicazione: in ADD è oggi, in REFRESH **non si tocca**. È solo visualizzata, non ordinata: **non determina l'ordine** (vedi sotto).

### `updated` (opzionale)
Giorno dell'**ultima revisione**, stesso formato di `date`. In REFRESH si aggiorna questo, mai `date`. Un articolo nuovo non ce l'ha. Le pagine `/news` e `/news/[id]` mostrano "Updated on X" sotto la data. Il REFRESH periodico sceglie gli articoli con `updated` più vecchio (o `date`, se `updated` manca).

### `country` (obbligatorio)
Uguale a un `code` di `newsCountries` (il filtro confronta `n.country === selectedCountry`). Per le notizie a livello UE (Erasmus+, direttive) si usa `"Europe"`.

### `flag` (obbligatorio)
Emoji della bandiera, la stessa usata per quel `country` in `newsCountries` (`"Europe"` → bandiera UE).

### `tag` (obbligatorio)
Uno dei valori di `newsTags`:

| Tag | Quando usarlo |
|---|---|
| `Admissions` | Scadenze, requisiti, procedure di ammissione, numero chiuso |
| `Tuition` | Tasse universitarie, loro variazioni ed esenzioni |
| `Scholarships` | Borse di università o enti |
| `Grants` | Sussidi e aiuti pubblici (BAföG, SU, APL/CAF, DUO) |
| `Housing` | Alloggi, affitti, lotterie, liste d'attesa |
| `Updates` | Programmi nuovi o chiusi, cambi di lingua, Erasmus+ |
| `Trends` | Dati e tendenze sulla mobilità studentesca, con fonte |

`"All"` esiste solo come opzione del filtro: **mai** come `tag` di un articolo. Riusa sempre un tag esistente; per uno nuovo aggiungilo **prima** a `newsTags`.

### `university` (opzionale)
Solo se la notizia riguarda un ateneo specifico. Se l'ateneo è in `app/data/universities.ts`, usa **la stessa stringa del campo `name`** di quel record. Si omette per notizie nazionali o europee.

### `link` (opzionale, ma da compilare sempre)
URL della fonte primaria usata. Nessuna pagina lo mostra ancora, ma serve per la tracciabilità.

### `image` (obbligatorio)
URL Unsplash nel formato già usato nel file:

```
https://images.unsplash.com/photo-<ID>?w=900&auto=format&fit=crop&q=80
```

Parametri invariati. **Non inventare un `photo-<ID>`**: un'immagine rotta è peggio di una generica. Riusa l'URL di un articolo dello stesso paese o tema già presente nel file.

## Ordine dell'array

Nessun file ordina l'array. `app/news/page.tsx` fa:

```ts
const filtered = news.filter(...);
const lead = filtered[0];               // notizia in evidenza, grande
const secondary = filtered.slice(1, 4); // le tre sotto
```

Quindi:
- **la posizione 0 è la notizia in evidenza**;
- un articolo nuovo va **in cima**;
- un articolo rivisto in modo sostanziale può salire in cima, una correzione minore lo lascia dov'è;
- conviene variare i paesi nelle prime 4 posizioni (è il blocco visibile).

## Le liste dei filtri

In **cima** al file, marcate `as const` (è ciò che permette di derivare `NewsTag` e `NewsCountry`):

```ts
export const newsTags = ["All", "Admissions", "Grants", "Housing", "Scholarships", "Updates", "Trends", "Tuition"] as const;

export const newsCountries = [
  { code: "all", name: "All", flag: "🌍" },
  { code: "Europe", name: "Europe-wide", flag: "🇪🇺" },
  { code: "Netherlands", name: "Netherlands", flag: "🇳🇱" },
  // ...
] as const;
```

Paesi presenti: Europe (livello UE), Netherlands, Germany, France, Spain, Portugal, Italy, Denmark, Sweden.

Per un paese nuovo aggiungi **prima** una riga a `newsCountries` (`code` e `name` uguali al `country` dell'articolo, stessa emoji del campo `flag`), poi usalo. `"all"` e `"All"` restano in testa. **Non togliere `as const`**: senza, i tipi tornano `string` e il controllo sparisce.

## Esempio di record (id 13, com'è online)

```ts
{
  id: "13",
  title: "Netherlands: statutory tuition rises to €2,771 for 2027-2028, with no first-year discount",
  summary: "The Dutch statutory tuition fee rises to €2,771 for 2027-2028, up from €2,694. It applies to EU/EEA students enrolling in a first bachelor's who don't already hold an equivalent Dutch degree. The first-year half-price scheme (halvering collegegeld) no longer exists: it ended with the 2024-2025 academic year, so first-year students pay the full rate. Non-EU students pay higher institutional fees set by each university.",
  date: "12 November 2026",
  updated: "9 December 2026",
  country: "Netherlands",
  flag: "🇳🇱",
  tag: "Tuition",
  link: "https://www.rijksoverheid.nl/onderwerpen/hoger-onderwijs/vraag-en-antwoord/recht-op-halvering-collegegeld",
  image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=900&auto=format&fit=crop&q=80",
},
```

(`university` omesso: la notizia è nazionale.)

## Checklist prima di pubblicare

- [ ] **Pertinenza**: la notizia interessa a uno studente all'estero in Europa
- [ ] **Verifica**: ogni fatto ha una fonte letta ora, primaria quando possibile; nessun dato dalla memoria
- [ ] **Testo**: riletto frase per frase contro la fonte, niente superlativi o confronti senza fonte, inglese corretto
- [ ] Articolo nuovo in cima, `id` = max + 1, nessun id esistente cambiato
- [ ] `tag` in `newsTags` (non `"All"`), `country` in `newsCountries`, `flag` coerente
- [ ] `date` in formato `D Month YYYY`; in REFRESH `date` invariata e `updated` impostato
- [ ] `image` riusato da un articolo esistente, con i parametri standard
- [ ] `summary` in inglese, 40-70 parole, con cifre e scadenze
- [ ] `link` compilato con la fonte primaria
- [ ] `npx tsc --noEmit` a 0 errori
- [ ] Voce in `news-log.md`, comprese le notizie scartate
- [ ] **Nessun seed lanciato**: le news non passano da Supabase
