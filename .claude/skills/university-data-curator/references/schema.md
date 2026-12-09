# Schema dati Unimate — università, bachelor, corsi, fonti

## Il catalogo: `app/data/universities.ts`

È l'unica fonte del catalogo: pagine e chatbot leggono questo file (vedi il commento in testa a `utils/universities.ts`).

```typescript
type Course = {
  name: string;       // nome ufficiale come lo scrive l'università, nella lingua originale
  nameEn?: string;    // traduzione inglese breve, solo se il nome ufficiale non è in inglese
  credits?: string;   // es. "6 ECTS", solo se scritto sulla fonte
  year?: 1 | 2 | 3 | 4 | 5;  // solo se scritto sulla fonte
};

type Bachelor = {
  id: string;          // "nudo", senza prefisso università, es. "international-business"
  name: string;
  duration: string;    // es. "3 years"
  language: string;
  description: string;
  courses: Course[];   // il piano per intero, tutti gli anni, come sulla fonte
};

type University = {
  id: string;           // slug univoco, es. "maastricht"
  name: string;
  city: string;
  country: string;
  flag: string;         // emoji bandiera
  tuition: string;      // vedi "Formato di tuition e livingCost"
  livingCost: string;   // vedi "Formato di tuition e livingCost"
  teaching: string;     // stile didattico, es. "Problem-Based Learning (PBL)"
  languages: string[];  // ARRAY nel TS (non stringa)
  strengths: string[];  // ARRAY nel TS (non stringa)
  description: string;
  cityVibe?: string;
  website: string;
  ranking?: string;     // es. "Top 250 QS (#239, 2026)", sempre con fonte e anno della classifica
  bachelors: Bachelor[];
};
```

## Formato di `tuition` e `livingCost`

Le stringhe sono lette da `utils/universityCosts.ts`, che ne ricava i numeri per pagina università, confronto e quiz. Le regole del codice:

- **Cifra UE per prima, anno accademico subito dopo**: `"€2,771/year, 2027-28"`. Il codice legge solo il **primo segmento**, cioè quello prima di `;` o di ` / ` (slash con spazi), come tariffa UE. La tariffa per non-UE va dopo: `"~€26/semester, 2026-27 (EU, if you finish on time) / ~€753/semester (non-EU)"`.
- **Per semestre** si scrive `/semester`: per confrontare le tasse il codice raddoppia la cifra (due semestri per anno).
- **Gratis**: `"Free for EU/EEA students, 2027-28"`. Il codice considera gratuito un segmento solo se contiene "free" (o "gratis", "gratuit") **e nessun importo**. Una cifra nel primo segmento vince sempre su "free".
- **Range**: `"€1,015–€1,241/year, 2026-27 (EU, depends on the programme)"`. Per ordinare e filtrare il codice usa il valore più alto, così una tassa su reddito come `"€0–€17,000"` non sembra gratuita.
- **Valuta**: quella in cui l'ateneo fa pagare (`£`, `CHF`, ...). **Mai convertire**: il codice non somma importi in valute diverse e non mostra stime.
- **Decimali** con virgola o punto vanno bene (`"€189,80"` è 189,80).
- `livingCost`: `"€900–€1,500/month"` o `"€1,462/month (Netherlands average)"`. Dal budget ufficiale dell'ateneo; se non esiste, la fonte nazionale ufficiale. Se il numero è ricavato (valuta, settimanale → mensile, totale meno tasse) servono `figures` e `note` in `costSources.ts`.
- Se un numero non si ricava dalla stringa, la pagina mostra "—": mai una stima.

## Fonti e date: tre file, letti direttamente dalle pagine

### `app/data/bachelorSources.ts` (chiave `"<university id>/<bachelor id>"`)
```typescript
type CurriculumSource = { url: string; label: string };   // label: titolo della pagina o "<sito> (PDF)"
type BachelorSource = {
  sources: CurriculumSource[];  // una o più pagine ufficiali che insieme elencano i corsi
  checkedOn: string;            // "D Month YYYY": giorno del confronto nome per nome
};
```
Un bachelor con corsi ma senza voce qui mostra "source not yet documented" (lo segnala `check-universities.ts`).

### `app/data/costSources.ts` (chiave: id università)
```typescript
type CostSource = {
  url: string;
  label: string;
  checkedOn: string;    // "D Month YYYY"
  figures?: string[];   // i numeri come li scrive la fonte, se il nostro è ricavato
  note?: string;        // come è ricavato il nostro numero (mostrato al lettore)
};
type UniversityCostSources = { tuition?: CostSource[]; livingCost?: CostSource[] };
```
Con `figures`, `scripts/uni-check/check.py` cerca quei numeri sulla fonte invece dei nostri.

### `app/data/universityMeta.ts` (chiave: id università)
```typescript
type UniversityMeta = {
  applicationDeadline: string;             // "D Month YYYY" se confermata, altrimenti es. "Expected June 2027"
  applicationDeadlineMonth: number | null; // 1–12, null = a scorrimento / senza data fissa
  scholarships: boolean;                   // true solo se verificata una borsa aperta a candidati UE
  requirements: string[];                  // validi per qualsiasi diploma
  applicationLink?: string;
  applicationPlatform?: string;            // piattaforma centrale, se c'è (Studielink, UCAS, ...)
  diplomaLink: string;                     // pagina ufficiale dei requisiti per paese del diploma
  checkedOn: string;                       // "D Month YYYY"
};
```

## Copia su Supabase (popolata da `seed.ts`, NON scriverci a mano)

Nessuna pagina la legge più, ma va tenuta allineata con il seed (`npm run audit:db` mostra le differenze).

- `universities`: stesse colonne in snake_case (`living_cost`, `city_vibe`, ...), `languages`/`strengths` diventano stringhe unite da `", "`
- `bachelors`: `id` diventa `"<university_id>__<bachelor_id>"`, con `university_id` come FK
- `courses`: `id` diventa `"<bachelor_id>__c<indice>"` (0, 1, 2, ...), `bachelor_id` è la FK verso il bachelor (con prefisso)

Le due differenze da non sbagliare mai:
1. `languages` e `strengths` sono **array** nel TS, **stringhe unite da virgola** nel DB. Si scrive sempre la forma TS: il join lo fa `seed.ts`.
2. L'`id` dei bachelor è **nudo** nel TS (`"international-business"`) e **prefissato** nel DB (`"maastricht__international-business"`). Si scrive sempre la forma nuda.

## Esempio di record (solo forma: i contenuti sono illustrativi, non copiarli nel catalogo)

```typescript
{
  id: "maastricht",
  name: "Maastricht University",
  city: "Maastricht",
  country: "Netherlands",
  flag: "🇳🇱",
  tuition: "€2,771/year, 2027-28",
  livingCost: "€900–€1,500/month",
  teaching: "Problem-Based Learning (PBL)",
  languages: ["English", "Dutch"],
  strengths: ["Business & Economics", "Law", "Health Sciences", "Psychology"],
  description: "Teaches mainly through Problem-Based Learning: students work on cases in small tutorial groups.",
  website: "https://www.maastrichtuniversity.nl",
  ranking: "Top 250 QS (#239, 2026)",
  bachelors: [
    {
      id: "international-business",
      name: "International Business",
      duration: "3 years",
      language: "English",
      description: "Three-year programme taught in English with Problem-Based Learning.",
      courses: [
        { name: "Management of Organisations & Marketing", credits: "6 ECTS", year: 1 },
        { name: "Quantitative Methods 1", credits: "6 ECTS", year: 1 },
      ],
    },
  ],
}
```

Le descrizioni seguono la regola della skill: solo fatti con fonte, niente superlativi ("one of the most competitive", "la più prestigiosa").

## Note pratiche per la ricerca

- **Tasse**: la pagina ufficiale "tuition fees" o il regolamento tasse dell'ateneo (per l'Olanda, anche le Enrolment Provisions dell'anno). Se l'ateneo distingue UE/SEE e non-UE, la cifra UE va per prima e quella non-UE dopo ` / `.
- **Costo della vita**: il budget ufficiale dell'ateneo (pagine international office o housing); se non esiste, il portale nazionale ufficiale (Study in NL, DAAD, Campus France, ...), con `figures` e `note` quando il numero è ricavato.
- **Piani di studio**: il piano completo, tutti gli anni, dalla pagina ufficiale del curriculum, dal regolamento o dalla guida dello studente dell'anno in corso o del prossimo. `check.py curricula` confronta i nomi con le pagine in `bachelorSources.ts`.
- **Siti con verifiche anti-bot** (Cloudflare, Anubis, CAPTCHA): non si aggirano. Si cerca un altro documento ufficiale o si lascia la voce da controllare.
