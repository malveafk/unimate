---
name: news-curator
description: Ricerca, verifica, scrive e pubblica le notizie della sezione News del sito 4UNI (app/data/news.ts, letto direttamente dalle pagine /news, /news/[id] e /hub, senza Supabase). Copre ciò che interessa a uno studente che studia o vuole studiare all'estero in Europa, da qualsiasi paese europeo — ammissioni e scadenze, tasse, borse e sussidi, alloggi, programmi in inglese, regole per studenti internazionali, Erasmus+. Le notizie vanno online direttamente su main, senza pull request né revisione di Nicolò, ma solo dopo tre controlli obbligatori (pertinenza, verifica sulla fonte, rilettura del testo). Usa SEMPRE questa skill quando Nicolò chiede di aggiungere, aggiornare, revisionare o ripulire le news, o di fare un giro di ricerca — anche con frasi brevi come "aggiungi news", "fai le news", "aggiorna le news", "revisiona le news", "giro news", "news uni". Senza istruzioni specifiche esegui ADD + REFRESH con i default della sezione "Se non ti viene detto altro".
---

# News Curator (4UNI)

Gemella di `university-data-curator`, ma per la sezione News: tiene `/news` viva e vera. Una news superata o sbagliata fa più danno di una news che manca.

Si usa sia su richiesta ("aggiungi 3 news sulle borse in Germania") sia come giro periodico senza istruzioni: in quel caso valgono i default di "Se non ti viene detto altro".

## Regola numero uno: pubblico direttamente, quindi niente al caso

Nicolò non rilegge le news prima della pubblicazione: vanno online su `main` (che è il sito pubblico) appena pronte. In cambio, **ogni notizia passa tre controlli in quest'ordine**, e chi non li passa non va online:

1. **Pertinenza.** Interessa davvero a uno studente che studia o vuole studiare all'estero in Europa? La domanda è pratica: "cambia una decisione, un costo o una scadenza per uno studente?". Notizie generiche, di colore o di settore (classifiche, finanziamenti alla ricerca, politica senza effetti sugli studenti) non passano.
2. **Verifica.** Ogni fatto del testo (cifre, date, chi ha diritto a cosa, lo stato di una legge) viene da una fonte trovata ora su internet, preferibilmente primaria. Niente cifre dalla memoria, niente "per sentito dire", niente assunzioni proprie. Un dato non verificabile si toglie; se la notizia senza quel dato non regge, si scarta.
3. **Testo.** Rileggi titolo e summary frase per frase e confrontali con la fonte. Togli superlativi, confronti e tendenze che la fonte non dice ("among the lowest in Spain", "a growing number", "often fill before the deadline"). Poi migliora chiarezza e inglese.

Tutto ciò che scarti va nel log con il motivo, così Nicolò può controllare quando vuole.

## Come funzionano i dati

Le news **non passano da Supabase** e non hanno seed: `app/data/news.ts` è direttamente ciò che il sito mostra. Lo leggono:
- `app/news/page.tsx`, la lista con i filtri paese/tag;
- `app/news/[id]/page.tsx`, il singolo articolo (`news.find(n => n.id === id)`);
- `app/hub/page.tsx`, il tab "Latest news".

Prima di scrivere leggi `references/schema.md`: tipo esatto, valori ammessi, formati di `date` e `image`, esempio di record.

## Le tre regole che rompono il sito in silenzio

1. **L'ordine dell'array è l'ordine di pubblicazione.** Nessun `.sort()`: `filtered[0]` è la notizia in evidenza, `slice(1,4)` le tre secondarie. Una notizia nuova va **in cima**.
2. **Gli `id` sono stringhe numeriche e non si riusano mai.** L'URL è `/news/<id>`: cambiare o riassegnare un id rompe i link già condivisi. Nuovo articolo = `max(id) + 1`.
3. **`tag` e `country` sono union types** derivati da `newsTags` e `newsCountries` (in cima al file, `as const`). Un valore non dichiarato fa fallire `tsc`: per un paese o un tag nuovo si estende **prima** l'array.

## Modalità ADD — notizie nuove

1. **Prima la ricerca generale, poi il sito.** Fai una ricerca ampia sulle novità recenti per studenti in Europa, paese per paese e a livello UE. Poi scegli le notizie più importanti. Solo alla fine guarda `news.ts`, per non ripubblicare una notizia già presente con altre parole.
2. **Pubblico**: studenti di tutta Europa, non solo italiani. Ci sono anche gli europei fuori dall'UE (Regno Unito, Svizzera, Ucraina, Balcani...): le regole per i "non-UE" li riguardano. Qualificano, per esempio:
   - scadenze e finestre di ammissione (Studielink, Parcoursup, UCAS, optagelse, universityadmissions...);
   - tasse universitarie e loro variazioni, esenzioni, tasse per non-UE;
   - borse e sussidi (BAföG, SU, APL/CAF, DUO, borse d'ateneo) e cambi nei requisiti;
   - bachelor in inglese nuovi, chiusi o a numero chiuso;
   - politiche nazionali o UE sugli studenti internazionali (numero chiuso, quote, Erasmus+, riconoscimento titoli);
   - alloggi nelle città universitarie (lotterie, residenze, regole sugli affitti).
3. **Fonti**, in ordine di preferenza:
   - siti ufficiali di università, ministeri e agenzie nazionali (DUO, DAAD, Campus France, service-public.gouv.fr, su.dk, universityadmissions.se...);
   - fonti UE (Commissione europea, agenzie nazionali Erasmus+, Eurydice);
   - testate affidabili del paese, solo per lo stato di una legge o per conferma, mai come unica fonte di una cifra;
   - **mai** aggregatori di consulenza o siti "top 10": se una notizia esiste solo lì, non si pubblica.
   - Se il sito ufficiale blocca la lettura automatica (403, Cloudflare, Anubis, CAPTCHA) **non si aggira**: si cerca un'altra fonte ufficiale (per la Francia service-public.gouv.fr riprende spesso le pagine dei ministeri), altrimenti il dato non si pubblica.
4. **Ancora valida oggi**: una scadenza già passata non è una notizia, è un errore. Una legge "in discussione" si scrive come tale, con lo stato verificato.
5. **Scrittura** secondo `references/schema.md`:
   - tutto in **inglese**;
   - `title` concreto, soggetto in testa (paese, ateneo o programma), niente clickbait, niente punto finale;
   - `summary` di 2-4 frasi, **40-70 parole**, con cifre, date e chi ha diritto a cosa: è l'unico corpo dell'articolo;
   - parole tue, mai frasi copiate dalla fonte;
   - `link` sempre, con la fonte primaria usata.
6. Inserisci in cima con id `max + 1`, `date` = giorno di pubblicazione, senza `updated`.
7. Paese o tag nuovo → aggiungilo prima a `newsCountries` / `newsTags` (per le notizie UE esiste il country `"Europe"`).
8. Registra tutto nel log, anche le notizie considerate e scartate.

## Modalità REFRESH — notizie già pubblicate

Le news invecchiano da sole: una notizia scritta bene può diventare falsa col tempo.

1. Valuta ogni articolo e **ricontrolla sulla fonte ogni frase**, non solo la cifra principale. I testi vecchi possono contenere affermazioni mai verificate: si tolgono.
   - **Scaduto**: scadenza o anno accademico passati. Se si ripete ogni anno, aggiornalo al ciclo corrente con le date nuove dal sito ufficiale (al futuro se non sono ancora arrivate). Se la data del ciclo nuovo non è pubblicata, **non dedurla dall'anno prima**: lascia l'articolo e annotalo nel log. Un evento irripetibile e superato va riscritto (es. "nuovi corsi" → "corsi disponibili oggi") o segnalato nel log come candidato alla rimozione.
   - **Superato dai fatti**: importo, requisito o regola cambiati. Correggi `summary` (e `title` se serve) con il dato nuovo e la fonte nel log.
   - **Ancora valido**: non toccarlo e non riformularlo.
2. **`date` non cambia mai**: è la pubblicazione originale. Imposta invece `updated` al giorno della revisione. Le pagine mostrano "Updated on X" sotto la data.
3. Un articolo rivisto in modo sostanziale (notizia nuova, ciclo nuovo) può salire in cima. Una correzione minore lascia l'articolo dov'è: non ripresentare in vetrina una notizia per una virgola.
4. **Non cancellare articoli di tua iniziativa**: l'id sparirebbe, e con lui un URL già condiviso.
5. Fonte non più raggiungibile e nessuna conferma altrove: lascia l'articolo e segnalalo nel log.

## Se non ti viene detto altro (giro periodico)

- **ADD**: fino a 4 notizie nuove, su almeno 2 paesi diversi, **solo quelle che superano i tre controlli**. Meglio 2 notizie solide che 4 di cui una debole: il numero non va raggiunto a ogni costo.
- **REFRESH**: i 5 articoli rivisti meno di recente, cioè con `updated` più vecchio (per chi non ha `updated` conta `date`). Ordinare per `date` non funziona: è la data di pubblicazione e resta ferma.
- Se l'ultimo giro è di pochi giorni prima, il REFRESH controlla soprattutto le scadenze e le leggi in corso: non rivedere articoli appena verificati.

## Pubblicazione: direttamente su `main`

1. **Worktree**: la cartella `/Users/malve/unimate` è condivisa con altre sessioni, quindi lì niente branch, stash o commit. Da quella cartella: `git fetch origin` e `git worktree add .claude/worktrees/news-AAAA-MM-GG -b news/AAAA-MM-GG origin/main`; nel worktree crea il link `node_modules` → `/Users/malve/unimate/node_modules` e copia `.env.local`.
2. **Controlli**:
   - `npx tsc --noEmit` deve dare 0 errori;
   - nessun id preesistente cambiato, id nuovi = max + 1;
   - summary tra 40 e 70 parole;
   - **non lanciare `seed.ts`**: tocca solo le università.
3. **Log**: voce del giorno in cima a `news-log.md`.
4. **Pubblica**:
   - `git commit` (solo `app/data/news.ts` e `news-log.md`), poi `git fetch origin` e `git merge origin/main`, senza riscrivere la storia;
   - di nuovo `npx tsc --noEmit`, poi `git push origin HEAD:main`.
   - Niente pull request, niente merge da approvare.
5. **Deploy**: controllalo con lo strumento Vercel (`list_deployments`, progetto `4uni`, team `4-uni`, `target: production`), **mai con curl in loop** sul sito, che fa scattare il checkpoint di Vercel sul nostro IP. Il sito non va messo in pausa senza richiesta.
6. **Pulizia**: `git worktree remove` sul worktree usato.
7. **Riepilogo a Nicolò** in italiano, senza emoji, in poche righe: cosa è andato online, cosa è stato corretto, cosa è stato scartato e perché.

## Log delle modifiche

Ogni giro aggiunge (non sovrascrive) una sezione in cima a `news-log.md`. È il modo in cui Nicolò controlla il lavoro senza leggere il diff. Struttura:

```markdown
## 2026-12-09

### Aggiunte
- **id 16** — "France: Parcoursup opens on 17 December, with 2027 wishes due by 11 March" (France, Admissions). Fonte: service-public.gouv.fr/particuliers/actualites/A17923

### Aggiornate (`updated` = 9 December 2026)
- **id 13** (NL tasse): tolto il dimezzamento al primo anno, abolito dal 2024-2025. Fonte: rijksoverheid.nl/…/recht-op-halvering-collegegeld

### Frasi tolte perché senza fonte
- id 8: "among the lowest in Spain".

### Considerate e non pubblicate
- Tasse UK-UE: negoziato ancora aperto, nessun accordo.

### Nuovi tag o paesi introdotti
- Aggiunto country "Europe" a newsCountries.
```

## Note aperte (segnalare, non risolvere da soli)

- Il campo `link` è nel tipo `NewsItem` ma **nessuna pagina lo mostra**. Va compilato lo stesso: se Nicolò chiede perché le fonti non si vedono sul sito, manca il rendering, non il dato.
- Su `/news` non c'è paginazione: oltre ~30 articoli conviene segnalarlo.

## Riferimenti

- `references/schema.md`: tipo TS, valori ammessi, formati di data e immagine, esempio di record, checklist finale.
