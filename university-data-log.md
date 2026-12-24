# University data log

## 2026-12-24 — ADE in 42 corsi Sapienza, percorsi del III anno di Animal Care (PR #20)

- **ADE (attività didattiche elettive)**: confrontati tutti i 132 corsi Sapienza del sito con la pagina study-plan ufficiale 2026/27 (130 con URL). ADE compare nel piano di 42 e mancava in tutti e 42: aggiunta come `ADE` (nameEn "Elective learning activities"), `elective: true`.
  - 33 professioni sanitarie: 6 CFU (codice AAF1433); anno 3 dove il piano la mette solo lì; senza anno dove la ripete su più anni (Tecnica della riabilitazione psichiatrica ASL Roma 1, Terapia occupazionale Sant'Andrea, Podologia Sant'Andrea).
  - 9 tra Medicina (A, B, C, D, E-Latina, F, G-Rieti, Sant'Andrea) e Odontoiatria (2): 8 CFU (AAF1368), senza anno: il piano la elenca in più anni con lo stesso codice (eccetto Sant'Andrea, solo anno 6, ora con anno 6).
  - Le date di controllo non sono cambiate, tranne per i piani già ricontrollati per intero oggi: per gli altri è stata verificata solo la voce ADE.
- **Animal Care (Padova)**: aggiunti gli 11 corsi dei tre percorsi del III anno da 32 CFU ciascuno, uno a scelta (Wild and Zoo Animals; Animals in Scientific Research; Aquatic Animal), tutti `elective: true`, anno 3; "Experimental Design and Statistical Analysis in Animal Research" è in due percorsi ed è elencato una volta. Nomi confrontati con i dati del catalogo Cineca (12 su 12). Fonti: catalogo 2026/27, Allegato 2 e Percorso formativo 2026-27. La descrizione elenca i corsi di ogni percorso.

## 2026-12-24 — PR #20: segnalazioni "anno sopra 66 ECTS" verificate sulle fonti

Le 44 segnalazioni introdotte dalla PR (Bologna 3, Sapienza 32, Padova 9) controllate corso per corso sui piani ufficiali 2026/27 (Bologna: piano didattico immatricolati 2026-27; Sapienza: study-plan del catalogo corsi e Regolamento; Padova: catalogo Cineca e Allegato 2 del regolamento). Nessun credito contato due volte: tutti i totali rientrano in 180/300/360.
- **Corretti (6):**
  - sapienza/biotechnologies: "Microbiologia generale, biotecnologie microbiche ed elementi di microbiologia medica" (12 CFU tutto al I anno) diviso nei due moduli ufficiali I (6, anno 1) e II (6, anno 2).
  - sapienza/medicine-and-surgery-ht: aggiunto "Metodologia di base e analisi matematica" (8 CFU, anno 1), obbligatorio secondo il piano e mancante. Lasciati corretti i refusi della fonte ("Malatttie", "bionformatica").
  - padua/agricultural-science-and-technology, animal-care, science-and-culture-of-gastronomy: il tirocinio era al I anno perché il catalogo Cineca mette lì tutte le attività non didattiche come segnaposto; l'Allegato 2 non gli dà anno: ora senza anno.
  - padua/social-and-work-psychology: 7 corsi senza anno ora con l'anno dell'Allegato 2 (6 al II, Tirocinio pratico-valutativo al III).
- **Corretti come sono (38):** la distribuzione è quella ufficiale. Professioni sanitarie Sapienza: III anno con Tirocinio III da 24-25 CFU; Medicina e Odontoiatria Sapienza: corsi integrati su due anni elencati nel primo anno in cui partono (Odontoiatria IV anno 84-86); Psicologia Sapienza: UAFP 10 CFU sugli anni 2-3, al II; Bologna: II anno da 67-68 CFU; Padova: lingua e abilità informatiche al I anno, TPV e tirocini al V. Registrati in `CROSS_YEAR` di `check-universities.ts` con motivo e fonte.
- Esito: `check-universities` sul branch passa da 55 a 10 segnalazioni, le stesse di main. `checkedOn` dei 44 piani al 24/12/2026.
- Non fatto (fuori dal compito, da decidere): "ADE" (attività didattiche elettive, 6 CFU, III anno) manca in tutte le 15 professioni sanitarie Sapienza controllate; Farmacia Padova, "Farmacia dei servizi 1-4" (1 CFU l'una): catalogo al IV anno, Allegato 2 al II-III, lasciato com'è; Animal Care: i tre piani a scelta del III anno (32 CFU) non sono elencati.

## 2026-12-24 — Seguito del 19/12: Erasmus completato, PR #20 aggiornata

- **Erasmus, scadenze per programma** (ora compilate, via libera di Nicolò): ricontrollate il 24/12 su ogni pagina di candidatura. Fixus al 15/1/2027: IBEB (500 posti), IBA (650; Studielink entro il 15/1, modulo RSM entro il 31/1, fonte rsm.nl), International Bachelor in Psychology. IBCoM 15/3; MISOC 1/4; IBACS, History, IBEOR, BSc² 1/5; EUC 1/5 ("final deadline", ultimo giorno utile; il 15/1 è la scadenza regolare con decisione anticipata e priorità sugli alloggi, scritto nei requisiti). Nanobiology: niente numero chiuso, scadenza vuota perché le pagine EUR non concordano (matching entro 1/4, scheda 1/5). Requisiti Erasmus: "mathematics deficiency exam" corretto in "mathematics proficiency certificate" (pagina ammissione IBEB); voce ricontrollata per intero, `checkedOn` 24/12.
- **Erasmus Nanobiology**: piano dalla TU Delft Study Guide 2026-27 (joint degree, le pagine EUR rimandano lì), 44 voci; ricontrollo sul PDF curriculum: 38/44 identici, i 6 diversi sono scritti diversamente nel PDF ("Bachelor End Project" vs "Bachelor Thesis Project", "Quantum Mechanics for Nanobiology" diviso in 1 e 2 nella guida, ecc.): vale la guida, che è per corso. Anno 1 somma 68 EC perché elenca 4 laboratori da 4 EC di cui lo studente fa una coppia assegnata (non scelta): eccezione registrata in `check-universities.ts`. "Nanobiology Independent Research Project" senza crediti (la guida dice 0, il testo dice che li decide il relatore).
- **Erasmus IBEB**: Elective (anni 2 e 3), Minor / Exchange / Internship, Major Course e Major Seminar ora `elective: true`, come IBEOR, BSc² e la regola prevalente del catalogo (640 voci a scelta su 721 già segnate).
- **IBEOR**: pagina eur.nl invariata (anno 1 con "Analysis" due volte, nessun "Statistics"); schede OSIRIS 2027-28 non ancora pubblicate. Resta com'è, fedele alla fonte.
- **Imperial**: la Programme Specification 2027-28 non è ancora pubblicata (indice ufficiale fermo al 2026-27) e il catalogo moduli DoC non elenca Software Engineering Design e Computing Group Project: restano senza crediti.
- **PR #20 (atenei italiani)**: era in conflitto con main; fatto merge di main nel branch (conflitti di sola doppia aggiunta in bachelorSources.ts e nel log, tenuti entrambi i lati). tsc e lint passano. `check-universities` sul branch: 55 segnalazioni, 54 già presenti prima del merge e non citate nella PR: 44 sono anni sopra 66 ECTS nei piani italiani (Sapienza professioni sanitarie, Medicina A-F, Odontoiatria 84-86; Padova; 3 Bologna), probabilmente esami alternativi non segnati come a scelta. Da sistemare prima del merge.

## 2026-12-24 — Controllo giornaliero

Piani di studio (15 controllati): 8 confermati e datati 24 dicembre 2026.
- PASS automatico: nottingham/economics, nottingham/computer-science, queen-mary/economics, queen-mary/computer-science, southampton/economics, southampton/computer-science, st-andrews/economics, st-andrews/international-relations.
- birmingham/economics: letta nel browser la pagina del corso (entry 2027/28). Il piano è stato riorganizzato: i moduli nostri (Principles of Economics, The Global Economy, ecc.) non ci sono più. Ricostruito in 37 voci, senza crediti (la pagina non li mostra). In revisione: PR 29 (branch uni-check/2026-12-24-revisione).
- Già in revisione nella PR 27: ucl/economics, ucl/computer-science (403 da riga di comando), cambridge/computer-science (la pagina descrive i temi, non i nomi dei paper). Nessuna modifica qui.
- Non confermati: warwick/economics (la pagina si legge ma i moduli arrivano da courses.warwick.ac.uk, che risponde 503 anche nel browser) e bristol/economics (il catalogo risponde "content blocked" 403; non aggirato).
- Senza fonte: leipzig/psychology (invariato, vedi 19 dicembre).

Tasse e costo della vita (10 università, 20 voci): tutte NO-SOURCE, le stesse del 19 dicembre. Nessuna fonte aggiunta, nessuna cifra cambiata. Il giro riparte sulle stesse 10 perché senza fonte non c'è data da aggiornare: serve prima documentarle (PR 13, 15, 28 ancora aperte).

Scadenze: nessuna applicationDeadline passata (la prossima è il 15 gennaio 2027). Le voci "Expected" in universityMeta.ts non sono state ricontrollate una per una.

check-universities.ts: 10 segnalazioni, invariate rispetto a main. tsc: nessun errore fuori da .next.

## 2026-12-19 — Scadenze per programma, Maastricht, Erasmus, Imperial, script di copertura

### Schema
- Nuovi campi opzionali sul bachelor (`universities.ts`): `applicationDeadline` ("D Month YYYY", studenti UE/SEE), `limitedPlaces` (numerus fixus: true; verificato senza fixus: false) e `admissionSource` (pagina ufficiale + data). Regola unica in `utils/deadlines.ts`: prima la scadenza del programma, poi quella dell'università. La usano la guida alla candidatura (banner, countdown, barra in alto), la pagina del corso e le card dei corsi nella pagina dell'università; il chatbot riceve gli stessi dati. Lista università, countdown in home e confronto restano a livello di università (non hanno un programma in vista).
- `check-universities.ts`: segnala una `applicationDeadline` non in formato "D Month YYYY" e scadenza o numero chiuso senza `admissionSource`.
- Supabase: nessuna colonna nuova. Nessuna pagina legge le tabelle e il seed non scrive questi campi, quindi la copia non ne ha bisogno.

### Maastricht (26 bachelor, controllati il 19/12/2026)
- Fonte del numero chiuso: pagina UM "Vrije instroom, selectieve opleidingen en fixus" (maastrichtuniversity.nl/nl/study/admission-enrolment/applying-maastricht-university/vrije-instroom-selectieve-opleidingen-en). Fixus: Brain Science, European Law School (sorteggio), Geneeskunde, International Business, Psychologie. La richiesta parlava di tre (IB, Psychology, ELS): mancavano Brain Science e Geneeskunde.
- Scadenze UE/SEE dalle pagine admission-requirements di ogni corso (toelatingseisen per i tre in olandese):
  - 15 gennaio 2027: International Business, Psychology, European Law School, Brain Science, Medicine (Geneeskunde).
  - **15 marzo 2027: Economics and Business Economics** ("Ultimate deadline for all applicants"; il 15 gennaio è solo la scadenza anticipata dell'International Classroom Essay). La richiesta diceva 1° maggio: la pagina ufficiale dice 15 marzo.
  - 1 aprile 2027: University College Maastricht. 1 luglio 2027: Sustainable Bioscience, University College Venlo.
  - 1 maggio 2027: gli altri 15 (Arts and Culture, Biomedical Sciences, Business Analytics, Business Engineering, Circular Engineering, Computer Science, Data Science and AI, Digital Society, Econometrics and Operations Research, European Public Health, European Studies, Global Studies, Health Sciences, Maastricht Science Programme, Rechtsgeleerdheid, Regenerative Medicine and Technology, Urban Sustainability Studies).
- `universityMeta.ts` corretto: la riga sui fixus nominava solo 3 corsi e "Other programmes: 1 May" non era vero per EBE, UCM, UCV e Sustainable Bioscience.

### Imperial (VERIFY, imperial/computing)
- Fonti: pagina del corso (ingresso 2027) e Programme Specification G400 BEng Computing 2026-27.
- Aggiunto lo Year 2: 9 obbligatori (Algorithm Design and Analysis, Software Engineering Design, Models of Computation, Operating Systems, Networks and Communications, Probability and Statistics, Computing Practical 2, Computing Group Project, Machine Learning) e Symbolic Reasoning / Computational Techniques a scelta (uno dei due). Crediti dalla specifica 2026-27; Software Engineering Design e Computing Group Project non compaiono nella specifica 2026-27 (che ha Software Design and Evolution e Designing for Real People), quindi senza crediti.
- Corretto lo Year 3: Software Engineering Group Projects è a scelta, non obbligatorio (pagina e specifica concordano). I-Explore vale 5-7,5 ECTS: tolto il "5 ECTS" fisso.
- Forma: "Discrete Mathematics, Logic and Reasoning", "Graphs and Algorithms" (con "and", come sulla fonte). Tolto "One of Europe's strongest computer science degrees" dalla descrizione (non verificabile).

### Erasmus Rotterdam (ADD, 2 -> 11 bachelor)
- Lista di partenza: eur.nl/en/education/bachelor/overview (28 schede, 14 in inglese). Aggiunti 9: ibacs, ibcom, international-bachelor-history (nomi e crediti dalla guida OSIRIS 2026-27, eur.osiris-student.nl); ibeor e double-bachelor-econometrics-and-economics (BSc², 4 anni; piano indicativo 2027-28 della pagina eur.nl, senza crediti); international-bachelor-psychology (pagina eur.nl, senza crediti); management-of-international-social-challenges (pagina eur.nl, crediti sì, anno no); liberal-arts-and-sciences (EUC Course Catalogue 2026-27, versione 12 maggio 2026); nanobiology (joint degree con TU Delft, `courses: []`: le pagine EUR rimandano a TU Delft per il piano).
- Esclusi: ibeb e IBA (già presenti); Double bachelor Economics & Philosophy of Economics ed Econometrics & Philosophy of Econometrics (si aggiungono dopo il primo anno); Philosophy of a Specific Discipline (seconda laurea, servono 60 EC di un altro bachelor); RASL (5 anni con Codarts/WdKA, EUR non pubblica un piano proprio).
- Nomi: per History, IBACS e IBCoM la pagina eur.nl ha nomi vecchi (es. "Heuristic Skills and Sources" ora "Becoming a Historian"): usati quelli della guida 2026-27. Ricontrollo nome per nome sulle fonti vive: MISOC 23/23, IBEOR 26/26, Psychology 49/49 (controllo mio); IBCoM 23/23, History 21/21, BSc² 37/37 (controllo dell'agente).
- Dubbi: la tabella del primo anno IBEOR elenca "Analysis" due volte e non "Statistics" (inserito una volta sola, niente copiato dal BSc²); majors, track e corsi "X or Y" segnati `elective: true`, mentre ibeb non lo fa: da uniformare.
- Scadenze per programma NON compilate (richiesta: compilare solo Maastricht). Le date, verificate il 19/12 sulle pagine di candidatura, sono in una riga nuova dei requisiti Erasmus in `universityMeta.ts`: Psychology numerus fixus 15/1/2027; EUC 15/1 (finale 1/5); IBCoM 15/3; MISOC 1/4; IBACS, History, IBEOR, BSc² 1/5; Nanobiology matching entro 1/4. IBEB riconfermata (fixus, 500 posti, 15/1); la pagina IBA non è stata riletta, quindi `checkedOn` della voce resta al 13/11.

### Script
- `npm run audit:coverage` (scripts/audit/programme-coverage.mts): atenei con meno di N programmi (default 3), piani con un anno senza corsi, piani senza anno, programmi senza corsi. Solo report.

### Report di `npm run audit:coverage` (dopo queste modifiche; niente corretto)
- Catalogo: 124 atenei, 348 programmi.
- Atenei con meno di 3 programmi: **111 su 124** (49 con 1, 62 con 2). La soglia 3 oggi segnala quasi tutto il catalogo: è il riflesso della scelta di partenza (1-2 corsi di punta per ateneo), non un errore puntuale.
- Piani con un anno mancante: **58** (Imperial non c'è più). Tre gruppi: (a) Regno Unito, ultimo anno solo a scelta (Oxford PPE, UCL, LSE, Warwick, Bristol, Bath, Exeter, Liverpool, Cardiff, Queen Mary, Nottingham, St Andrews, Strathclyde, UCC, Edinburgh): probabilmente moduli opzionali non inseriti; (b) piani con solo il primo anno (Amsterdam European Studies e Media and Information, PSL, Paris-Saclay, Polytechnique, Pompeu Fabra Global Studies, Geneva IR, Utrecht Aardwetenschappen, Chalmers, Sorbonne e LMU Medicine); (c) buchi in mezzo (FU Berlin e Bern senza anni 1-2, DTU senza anno 1, Uppsala Medicine senza anni 2-4-6, Semmelweis senza anno 5). 9 di questi hanno già una descrizione che spiega il vuoto.
- Piani senza anno su nessun corso: 8 (4 Maastricht: Biomedical Sciences, Health Sciences, MSP, UCM; LMU Law; Helsinki LAS; Tartu x2).
- Programmi senza corsi: 12 (Maastricht UCV, Amsterdam LAS e Tandheelkunde, Erasmus Nanobiology, Humboldt Philosophy e Social Sciences, Lyon, Leiden Law, Geneva Computational Science & IR, Bern Medicine, UNIL Management ed Economics).

### Altre università con scadenze diverse tra programmi (solo lista, non compilate)
Ricavata dai testi dei requisiti già in `universityMeta.ts` (non ricontrollati oggi, tranne Erasmus):
- amsterdam: EBE e Political Science (inglese) 15/1; Computer Science e corsi in olandese 1/5.
- erasmus: IBEB, IBA e Psychology fixus 15/1; EUC 15/1 (finale 1/5); IBCoM 15/3; MISOC 1/4; gli altri 1/5.
- groningen: IB, IRIO e Medicine 15/1 (IB: Fit & Benchmark entro 1/2); EBE 1/5.
- tu-delft: CSE e Aerospace fixus 15/1 (da verificare gli altri programmi del catalogo).
- leiden: IRO 15/1; Rechtsgeleerdheid 1/5.
- utrecht: UCU 1/2 (early round 1/12); GSS 1/5.
- twente: TCS 30/4 più matching; IBA 1/5.
- radboud: Psychology fixus 15/1; AI 1/7 per UE (1/5 per la lotteria alloggi).
- humboldt-berlin: corsi a numero chiuso 15/7; liberi 31/8.
- lmu-munich: Medicine via hochschulstart 15/7 (31/5 per chi si è diplomato prima); Law 15/7.
- bern: Medicine 15/2, solo residenti svizzeri; Economics 30/4 (tardiva 31/8).
- vienna: Economics registrazione entro 4/5; Law nel periodo generale di ammissione (2026: fino al 5/9).
- charles-prague: BEF 28/2; Liberal Arts a ciclo continuo fino al 31/3.
- polimi: Computer Engineering TOL fino al 29/5; Product Design TOLD (date non pubblicate).
- Stessa data per tutti ma in più round (non per programma): ie-university, sciences-po, bocconi, ecole-polytechnique, ceu.

## 2026-12-19 — Controllo giornaliero (partito per il 18 dicembre, eseguito il 19)

Piani di studio (15 controllati): 8 confermati e datati.
- PASS automatico: manchester/computer-science, durham/economics, glasgow/economics, leeds/computer-science, sheffield/economics, sheffield/computer-science.
- Nomi corretti nella forma ufficiale e datati 19 dicembre 2026: birmingham/computer-science ("Data Structure & Algorithms", come scrive la pagina del corso), leeds/economics ("Academic, Professional and Research Skills for Studies in Economics", dal catalogo courses.leeds.ac.uk).
- Gia' in revisione nella PR 27: ucl/economics, ucl/computer-science, cambridge/computer-science (la pagina di Cambridge descrive i temi, non i nomi dei paper: nessuna modifica qui).
- NEEDS-BROWSER non confermati (403/429 da riga di comando, non riprovati nel browser in questo giro): warwick/economics, bristol/economics. birmingham/economics: la pagina non mostra i moduli senza JavaScript (8 voci su 10 non trovate), da aprire nel browser.
- Senza fonte: leipzig/psychology. Il Studienfuehrer ufficiale (uni-leipzig.de, Stand 12.01.23) conferma solo Biologische Psychologie come area; "Einfuehrung in die Psychologie" non compare in nessun documento ufficiale letto, il Studienverlaufsplan di lw.uni-leipzig.de risponde 404. Da risolvere: trovare il Studienverlaufsplan o il Modulhandbuch, altrimenti togliere "Einfuehrung in die Psychologie".

Tasse e costo della vita (10 universita', 20 voci, tutte senza fonte). Nessuna fonte aggiunta su main.
- humboldt-berlin tuition: il PDF ufficiale "Semesterbeitraege und -gebuehren Wintersemester 2026/27" (hu-berlin.de) ora si legge e indica 381,80 EUR (50,00 + 12,00 + 85,00 + 234,80 Deutschlandsemesterticket e solidarieta'), non i nostri ~355 (era il totale 2025/26). Correzione proposta in revisione (branch uni-check/2026-12-19-revisione). Il "234,80" citato il 14 dicembre era solo il biglietto, non il totale.
- tu-wien tuition: tuwien.at conferma 726,72 EUR a semestre per i non-UE e 363,36 EUR oltre la durata regolare piu' due semestri; l'importo dell'ÖH-Beitrag non e' sulla pagina letta, quindi il "~753" resta non documentato (la fonte univie del 16 dicembre da' 26,20 + 726,72 = 752,92, da riusare dopo conferma).
- leipzig, tilburg, ie-university, lisbon, wu-vienna, copenhagen, dtu, aarhus e il costo della vita di tutte: invariati, nessuna fonte trovata. Tilburg risponde con pagina vuota da riga di comando.

Scadenze: non controllate una per una in questo giro.

## 2026-12-16 — Controllo giornaliero

Piani di studio (15 controllati): 11 confermati e datati 16 dicembre 2026.
- PASS automatico: chalmers/computer-science-engineering, gothenburg/business-economics, oslo/economics, cambridge/economics, imperial/computing, edinburgh/computer-science.
- Confermati nel browser integrato: oxford/ppe e oxford/engineering-science (ox.ac.uk risponde 403 da riga di comando, nel browser si legge), lse/economics e lse/international-relations (Calendar 2026/27: le voci segnalate sono nostre sintesi di LSE100 e dei corsi a scelta, tutti presenti), kings-college-london/law (anni 2 e 3 sono dietro il menu "Year", 2027 entry).
- In revisione (branch uni-check/2026-12-16-revisione): ucl/economics (nomi abbreviati al posto dei titoli ufficiali), ucl/computer-science (la pagina 2027 ora elenca i moduli obbligatori di anno 2 e 3), cambridge/computer-science (in anno 2 la pagina elenca anche "Language Design" e scrive "Human Interaction design").
- Senza fonte: leipzig/psychology.

Tasse e costo della vita (10 università del giro, 20 voci). Aggiunte su main le fonti di 5 tasse che coincidono:
- ku-leuven: kuleuven.be, Tarieven 2026-2027, 1.181,40 EUR per 60 crediti.
- ghent: ugent.be, studiegeld bacheloropleiding 2026-2027, 1.181,40 EUR per 60 crediti.
- uclouvain: uclouvain.be, minerval 2026-2027, 1.194 EUR pieno e 0 EUR borsisti.
- vienna: studieren.univie.ac.at, 26,20 EUR (UE nei tempi) e 752,92 EUR (non-UE) a semestre.
- basel: unibas.ch, CHF 850 a semestre. La conversione "(~€905)" nella nostra stringa va contro la regola "mai convertire": rimozione proposta nella revisione.
Restano senza fonte: il costo della vita delle 10 università del giro e le tasse di humboldt-berlin, leipzig, ie-university, lisbon, tilburg (motivi nelle sezioni del 12-14 dicembre; PR 13 e 15 ancora aperte).

Scadenze: nessuna applicationDeadline passata; la prossima data confermata è il 6 gennaio 2027.

check-universities.ts: 10 segnalazioni, le stesse di origin/main di oggi. tsc: nessun errore fuori da .next. audit:catalogue: 0 errori.

## 2026-12-14 — Controllo giornaliero

Piani di studio (15 controllati): 11 confermati e datati 14 dicembre 2026.
- PASS automatico: lund/international-business, lund/economy-society, uppsala/economics.
- kth/computer-science, engineering-physics, industrial-engineering: i nomi sono nelle pagine kth.se in forma codificata (URL-encoded) che check.py non legge; decodificati e confrontati, tutti presenti.
- stockholm/international-business-politics, stockholm/political-science, uppsala/law, uppsala/medicine: coincidono; le voci segnalate sono nostre sintesi di blocchi che la pagina descrive (track regionale, Civilrätt termine 2 e 3, Stadium III dal termine 10 dopo il lavoro autonomo del termine 9).
- eth-zurich/computer-science: 18/18 con il Vorlesungsverzeichnis dei due semestri 2026 (fonti aggiornate).
Non confermati: twente/technical-computer-science e tu-wien/mechanical-engineering (correzioni ferme nella PR 24), leipzig/psychology (senza fonte). vub/social-sciences: piano trovato su caliweb.vub.be 2026-2027 e ricostruito (45 corsi) nella PR 26.

Tasse e costo della vita (10 università del giro): aggiunta su main la fonte di barcelona.tuition (Decreto 96/2026, 17,69 EUR a credito). Nella PR 26: tasse UZH, Ginevra, Berna (cifra per gli internazionali per prima, tolte le conversioni in euro) e costo della vita di UZH, ETH, Ginevra, Berna, Utrecht con fonte.

Restano senza fonte:
- humboldt-berlin (PDF dietro Anubis, non aggirato).
- leipzig: il sito uni-leipzig.de oggi risponde 404 sulle pagine tasse (in home un avviso sul ripristino dei sistemi). Un risultato di ricerca riporta 332,30 EUR per il WS 2026/27, uguale alla nostra cifra, ma la pagina non si è potuta aprire: riprovare.
- barcelona.livingCost, lisbon.livingCost: le pagine ufficiali lette danno solo voci singole, nessun totale.
- ie-university.livingCost: i PDF IE danno voci singole; la sola stanza in appartamento a Madrid è 600-1.100 EUR e la spesa 200-400, quindi il nostro "1.000-1.300" sembra basso. Da decidere.
- tilburg.tuition: la pagina dell'ateneo mostra 2.694 EUR (2026-27), la nostra cifra è 2.771 (2027-28): fonte non aggiunta.
- lisbon.tuition, ie-university.tuition, utrecht.tuition, tilburg.livingCost: già nelle PR 13 e 15.

Scadenze: nessuna applicationDeadline passata in universityMeta.ts.

check-universities.ts: 9 segnalazioni, invariate (anche sul ramo di revisione). tsc: nessun errore fuori da .next. audit:catalogue: 0 errori.

Pull request aperte in attesa: 11, 13, 15, 20, 24, 25, 26. Al 14 dicembre GitHub segnala conflitti sulla 13, la 15 e la 20; la 15 e la 24 ricostruiscono entrambe il piano di Twente (approvarne una sola per quella parte).

## 2026-12-13 — Controllo giornaliero

Piani di studio (15 controllati): 9 PASS con data aggiornata (ceu x2, copenhagen x3, dtu x2, aarhus/economics, cbs), più aarhus/computer-science confermato nel browser (bachelor.au.dk/datalogi: i 16 corsi e gli ECTS coincidono; il controllo da riga di comando non leggeva la tabella). In totale 10 confermati. Non confermati: twente/technical-computer-science e tu-wien/mechanical-engineering (correzioni ferme nella PR 24), eth-zurich/computer-science e vub/social-sciences (come il 12 dicembre), leipzig/psychology (senza fonte).

Tasse e costo della vita: nelle 10 università del giro (13 considerando radboud ed epfl) tutte le 20 voci erano senza fonte. Documentate e coincidenti:
- radboud.tuition: ru.nl tuition-fee-amounts (statutory 2.771, 2027-28) e schede Psychology (non-EEA 13.812) e Artificial Intelligence (17.701).
- radboud.livingCost: ru.nl costs-and-expenses, totale mensile EU/EEA 1.681-1.720 meno 231 di tasse incluse (dati Nibud 2024).
- epfl.tuition: epfl.ch tuition-fee-other-fees, CHF 730 o 2.190 a semestre.
- tue.tuition e tue.livingCost: tue.nl, statutory 2.771 e 10.000-12.000 l'anno.
- amsterdam.tuition: il link precedente (enrolment-provisions-uva-2027---2028pdf) rispondeva 404 sul sito; sostituito con uva.nl/asset/enrolment-provisions-2027-2028-en, stessa cifra 2.771.

In revisione (branch uni-check/2026-12-13-revisione): epfl.livingCost in CHF dalla pagina EPFL; check.py non leggeva il campo `figures`.

Da fare: humboldt-berlin (il PDF dei contributi è dietro Anubis, non aggirato; un risultato di ricerca indica un totale di 234,80 EUR per il WS 2026/27 contro i nostri ~355, non verificato); leipzig (tassa: pagina uni-leipzig in inglese 404, totale 332,30 non trovato); unil.livingCost usa la stessa cifra in euro di EPFL, senza fonte.

Scadenze: nessuna applicationDeadline passata in universityMeta.ts.

check-universities.ts: 9 segnalazioni, invariate. tsc: nessun errore fuori da .next. audit:catalogue: 0 errori.

## 2026-12-12 — Controllo giornaliero

Piani di studio (15 controllati): 8 PASS con data aggiornata al 12 dicembre 2026 (polito/mechanical-engineering, epfl/computer-science, vub/business-economics, uclouvain/economics-management, vienna/economics, vienna/law, tu-wien/informatics, wu-vienna/business-and-economics: i due nomi corretti ieri nella PR 23 ora coincidono con la fonte). 4 MISMATCH, 2 NEEDS-BROWSER, 1 NO-SOURCE.

- twente/technical-computer-science: pagina 2026-2027 letta nel browser integrato (tabella del curriculum). Anno 1 e anno 2 coincidono, ma l'anno 3 ha due moduli "Minor/Elective module" da 15 EC (1A e 1B), "Design Project Module" e "Research Project Module"; da noi un solo "Minor or Electives" da 15 EC, "Design Project" e "Research Project (bachelor's assignment)". Ricostruito nella PR di revisione (modifica grande).
- tu-wien/mechanical-engineering: il PDF del piano 2025 scrive un solo modulo "Numerische Methoden der Ingenieurwissenschaften" (5,0 ECTS); da noi "... 1 und 2". Nome corretto proposto nella PR di revisione; data non aggiornata sul main.
- vub/social-sciences: la pagina ufficiale non elenca corsi: dice solo "methods such as statistical analysis, interviewing and content analysis". I tre corsi dell'anno 2 (Statistical Analysis, Interviewing & Participant Observation, Content Analysis) non sono quindi nomi ufficiali verificabili, e "Interviewing & Participant Observation" non compare nemmeno come espressione. Nulla modificato, da decidere: trovare il programma ufficiale del corso (studiegids VUB) oppure togliere i tre nomi. Data non aggiornata.
- eth-zurich/computer-science: come ieri, la pagina inf.ethz.ch usa nomi inglesi e noi quelli tedeschi del Vorlesungsverzeichnis, pagina dinamica non verificata. Nulla modificato.
- ceu/philosophy-politics-economics e ceu/culture-politics-society (NEEDS-BROWSER): ceu.edu non risponde da riga di comando (HTTP 000). Non aperte nel browser in questo giro. Restano da controllare.
- leipzig/psychology (NO-SOURCE): invariato, Studienordnung ancora da trovare.

Tasse e costo della vita (10 università, 20 voci, stesse di ieri): documentate 2 voci di tasse.
- twente.tuition: https://www.utwente.nl/en/education/bachelor/tuition-fees/ (letta nel browser): "All bachelor's, except for University College Twente: EUR 2,694 per year (2026-2027), EUR 2,771 per year (2027-2028)". Coincide con la nostra cifra; aggiunta la fonte.
- vu-amsterdam.tuition: https://vu.nl/en/education/more-about/tuition-fee-rates-bachelor-s-programmes (letta nel browser): "Full-time, part-time or work-study degree EUR 2.771" per il 2027-2028. Coincide; aggiunta la fonte. Nella stessa pagina "B Philosophy, Politics and Economics EUR 5.310" è una tariffa diversa per quel corso (nei nostri dati VU non ha un bachelor con questo nome da confrontare: non verificato).
- twente.livingCost: la stessa pagina scrive che per Nibud la vita nei Paesi Bassi costa in media circa EUR 1,311 al mese (affitto EUR 561) e che Enschede è in genere più economica; il nostro "EUR 800-1,100/month" non ha una fonte e non coincide con quella cifra. Non modificato: da decidere (modifica grande).
- Restano NO-SOURCE: humboldt-berlin, leipzig, barcelona, ie-university, lisbon, utrecht, tilburg, tue (entrambe le voci) e le voci costo della vita di twente e vu-amsterdam. Le pagine tasse di Tilburg risponde 403 da riga di comando.

Scadenze: nessuna scadenza del 2026 ancora da aggiornare in universityMeta.ts; le voci "Expected" sono per il 2027.

check-universities.ts: 9 segnalazioni, invariate (2 voci sulle fonti: leipzig/psychology; tasse documentate 63 su 124, costo della vita 17 su 124 prima delle nuove voci). tsc: nessun errore fuori da .next.

## 2026-12-11 — Controllo giornaliero

Piani di studio (15 controllati): 10 PASS con data aggiornata all'11 dicembre 2026 (eth-zurich/mathematics, epfl/mechanical-engineering, uzh/business-administration, uzh/law, geneva/international-relations, bern/economics, basel/business-and-economics, ku-leuven/economics, ku-leuven/engineering, ghent/business-economics). 4 MISMATCH, 1 NO-SOURCE.

- polito/mechanical-engineering: la pagina ufficiale (programme-curriculum, 6 CFU, anno 2) chiama il corso "Methodologies for Inspection and quality control"; da noi "Inspection & Quality Control Methodologies". Nome corretto: proposto nella PR di revisione. Data non aggiornata sul main.
- epfl/computer-science: la pagina inglese edu.epfl.ch/studyplan/en/bachelor/computer-science/ scrive "Probability and statistics (for IC)" (MATH-232, 6 ECTS non verificati qui); da noi "Probabilités et statistique (pour IC)" con nameEn. Proposto nella PR di revisione.
- twente/technical-computer-science: la pagina 2026-2027 elenca per l'anno 3 due moduli "Minor/Elective module" da 15 EC (1A e 1B), "Design Project Module" (1A o 2A) e "Research Project Module" (1B o 2B); da noi un solo "Minor or Electives" nell'anno 3 e nomi diversi. Struttura da ricostruire: NON modificato, da decidere (modifica grande).
- eth-zurich/computer-science: la pagina inf.ethz.ch scrive i nomi in inglese (Parallel programming, Algorithms and probability, Probability and statistics, Data modeling and databases), noi usiamo i nomi tedeschi del Vorlesungsverzeichnis, che da riga di comando non restituisce i corsi (pagina dinamica). Non verificato, nulla modificato; "Data Modelling and Databases" potrebbe essere "Data Modeling and Databases".
- leipzig/psychology (NO-SOURCE): Studienordnung/modulhandbuch trovato in ricerca (lw.uni-leipzig.de, WS 2024/25) ma l'URL risponde 404 e non ho potuto confrontare i nomi. Resta senza fonte.

Tasse e costo della vita (10 università, 20 voci): tutte NO-SOURCE (humboldt-berlin, leipzig, barcelona, ie-university, lisbon, utrecht, tilburg, twente, tue, vu-amsterdam). Nessuna fonte aggiunta in questo giro. Nessuna cifra cambiata.

Scadenze: le voci "Expected" in universityMeta.ts sono tutte per il 2027, nessuna passata.

check-universities.ts: 9 segnalazioni, invariate. tsc: nessun errore fuori da .next.

## 2026-12-10 — Utrecht: 42 bachelor aggiunti (da 2 a 44)

Elenco ufficiale: il PDF "uu.tuition-fees-per-programme.2026-2027" (48 righe con exam type BA), perché la pagina uu.nl/bachelors/bacheloropleidingen chiede una verifica "Verify you are human" anche nel browser (non aggirata). Indirizzi delle pagine dalla sitemap uu.nl/sitemap.xml (pagine 1-10); schede e pagine studieprogramma/study-programme lette da riga di comando, senza verifiche.

Dei 48 bachelor del PDF, 5 non accettano più iscrizioni, come dicono le loro pagine: Franse, Duitse e Italiaanse taal en cultuur ("kun je ... studeren als onderdeel van Liberal Arts and Sciences en Taal- en cultuurstudies"), Celtic Languages and Culture ("From 1 May 2025, it will unfortunately no longer be possible to apply", ora parte di English Language and Culture) e Islam en Arabisch (confluito con Religiewetenschappen in Politiek, cultuur en religie). Non aggiunti. Crossing Borders è una traccia dentro i bachelor di lingua, non un programma; i "dubbele bachelor" (informatica-wiskunde ecc.) non sono programmi separati. University College Roosevelt (Middelburg) ha pagine su uu.nl ma non è nel PDF: non aggiunto. Zorg, gezondheid en samenleving non compare col suo nome nel PDF ma ha la scheda con iscrizioni aperte (BSc, 3 anni, Studielink): aggiunto; con ogni probabilità è la riga "Clinical Sciences" del PDF (non verificato: la tassa istituzionale del PDF non coincide con quella della scheda).

Una voce sola per i bachelor con traccia olandese e inglese dello stesso piano: History (Geschiedenis), Linguistics (Taalwetenschap), Literary Studies (Literatuurwetenschap), Media and Culture (Media en cultuur), Economics and Business Economics (Economie en bedrijfseconomie, "inhoudelijk hetzelfde"), Molecular and Biophysical Life Sciences. Rechtsgeleerdheid comprende l'Utrecht Law College (percorso honours, citato nella descrizione). Eccezione: Farmacie e Pharmacy: College of Pharmaceutical Sciences sono una sola riga nel PDF (CPS è "a three-year international track ... within the Pharmacy Bachelor's") ma hanno piani diversi, quindi due voci.

Aggiunti (corsi / di cui a scelta): aardwetenschappen 7/0, academische-lerarenopleiding-primair-onderwijs 50/6 (4 anni), bestuurs-en-organisatiewetenschap 17/1, biologie 65/53, biomedische-wetenschappen 51/41, communicatie-en-informatiewetenschappen 28/18, culturele-antropologie 28/18, diergeneeskunde 26/2, economics-and-business-economics 38/27, english-language-and-culture 37/27, farmacie 19/1, filosofie 26/16, geneeskunde 16/1, history 39/30, informatica 18/7, informatiekunde 24/13, interdisciplinaire-sociale-wetenschap 29/16, kunstgeschiedenis 19/10, kunstmatige-intelligentie 29/17, liberal-arts-and-sciences (LAS in olandese, non UCU) 8/3, linguistics 24/14, literary-studies 20/10, media-and-culture 28/18, molecular-and-biophysical-life-sciences 46/35, muziekwetenschap 20/10, natuur-en-sterrenkunde 31/20, natuurwetenschap-en-innovatiemanagement 27/10, nederlandse-taal-en-cultuur 29/19, onderwijswetenschappen 19/5, pedagogische-wetenschappen 28/9, pharmacy-college-of-pharmaceutical-sciences 22/13, philosophy-politics-and-economics 27/14, politiek-cultuur-en-religie 27/17, psychologie 38/29, rechtsgeleerdheid 31/13, scheikunde 35/24, sociale-geografie-en-planologie 41/28, sociologie 26/14, spaanse-taal-en-cultuur 24/6, taal-en-cultuurstudies 16/12, wiskunde 38/27, zorg-gezondheid-en-samenleving 21/1. Totale 1.192 corsi, 655 a scelta. Restano invariati liberal-arts-sciences (UCU) e global-sustainability-science.

Regole applicate:
- Nomi come sulla pagina, tolte le annotazioni che non fanno parte del nome ("(keuzevak)", "(elective)", "(inclusief practicum)", il prefisso "Blok N:"/"Study period N:"). Le pagine UU non danno un nome inglese ai corsi in olandese: le traduzioni in nameEn sono nostre.
- Crediti solo dove la pagina li scrive per quel corso (Diergeneeskunde: Keuzecursussen 15 ECTS e Keuzecursus 7.5 ECTS; ISW: Bachelorstage 7.5 ECTS; Sociale geografie: tre corsi del 3° anno da 5 EC). Anno solo sotto le intestazioni "Jaar N"/"Year N"; vuoto per i corsi che compaiono in più anni o in liste senza anno.
- A scelta solo se la pagina lo dice: marcatore "(keuzevak)"/"(elective)", sezioni "Keuzevakken", "Verplichte keuze", "Keuze uit 5 thema's"/"Choice of 5 themes", pacchetti o tracce tra cui scegliere, keuzeruimte/profileringsruimte. Casi da frase generale: Scheikunde ("In het tweede en derde jaar mag je zelf je vakken kiezen": a scelta i corsi del 2° e 3° anno tranne i due del blok 1 del 2° anno, gli unici due del blocco, e la Bachelorthesis); Kunstgeschiedenis (pacchetti del 2° anno: "voorkeursperiode ... van voor óf na 1850"); Academische lerarenopleiding (quattro corsi del 3° anno abbinati a coppie da "óf" nello schema).
- Nei bachelor di Geesteswetenschappen il "Keuze uit 5 thema's" del 2° anno è una voce unica (la pagina nomina i temi ma non i corsi); il corso obbligatorio del blok 1 del pacchetto di collegamento non è nominato da nessuna pagina, quindi manca.
- Tolti perché non sono corsi: iVTG (test di avanzamento) e Stepbackweken (Geneeskunde), Step-Back-Week (ZGS), le liste "Bijvoorbeeld" di Bestuurs- en organisatiewetenschap, i corsi che compaiono solo negli schemi "voorbeeld studiepaden" (Wiskunde).
- Refusi dell'università corretti: "Modeleren" -> "Modelleren" (Scheikunde), "niet lineaire" -> "niet-lineaire" e "financiele" -> "financiële" (Wiskunde), "Toepasssing" -> "Toepassing" (ISW), "Gezondheidzorg" -> "Gezondheidszorg", "zorg professionals" -> "zorgprofessionals" e "Social challenge" -> "Societal challenge" (ZGS), "migratie" -> "migration" nel nome inglese "Language, power and migration" (Linguistics), "geschiedeis" -> "geschiedenis" (Taal- en cultuurstudies). Lasciati come scritti "Datascience en biologie" ed "Electrodynamica" (grafie olandesi in uso).
- Descrizioni in inglese, solo fatti delle schede; tolti i "nr. 1 topopleiding" e simili.

Piani parziali per scelta dell'università (da sapere):
- Aardwetenschappen: la pagina elenca solo i corsi del 1° anno; 2° e 3° anno solo come temi.
- Liberal Arts and Sciences: "laten we alleen de verplichte vakken zien".
- Psychologie: "een opsomming van enkele vakken".
- Taal- en cultuurstudies: ogni anno è "slechts een voorbeeld".
- Geneeskunde: nuovo curriculum, 2° e 3° anno in costruzione; Biomedische wetenschappen: nuovo curriculum atteso a settembre 2027 (scritto nella descrizione).

Ancora da controllare (non segnati come a scelta perché la pagina non lo dice):
- Biologie: "Bachelor onderzoekscriptie" e "Bachelor onderzoekstage" (non è detto se sono alternative), "Modeling Life", "Tackling Interdisciplinary Challenges".
- Wiskunde: "Grafentheorie en combinatoriek" senza marcatore tra corsi a scelta.
- Pedagogische wetenschappen: "Stage in de pedagogische praktijk".
- Politiek, cultuur en religie: due corsi nel blok 3 del pacchetto Politiek en religie.
- Spaanse taal en cultuur: i pacchetti transatlantici A/B del 2° anno si alternano per anno; nel 3° anno si scelgono due corsi dell'altro pacchetto.
- Molecular and Biophysical Life Sciences: "Future medicines" (periodo 1) e "Future Medicines" (periodo 3) trattati come un solo corso.

## 2026-12-10 — Atenei italiani: tutti i corsi di laurea (branch uni/italia-corsi, PR)

Regole usate per tutti: solo corsi che accettano iscritti al primo anno; nome ufficiale (inglese se l'ateneo ne ha uno, altrimenti italiano con traduzione in nameEn); solo insegnamenti obbligatori, gruppi a scelta esclusi e dichiarati nella descrizione; anni che dipendono dal percorso omessi e dichiarati; fonte e data 10/12/2026 su ogni corso.

### Aggiunte
- **polimi** (26): manifesto degli studi 2026/27 (onlineservices.polimi.it, letto nel browser per il WAF) + pagine corso polimi.it. Esclusa MEDTEC School (laurea di Humanitas, senza manifesto Polimi). Interaction Design, Engineering Science, Industrial Engineering e Process Engineering sono nuovi: solo anno 1. Biomedica, Produzione industriale, Energetica, Fisica e Meccanica: anni 1-2 (l'anno 3 dipende dal piano di studi). Rinominato il corso esistente "Computer Engineering" in "Engineering of Computing Systems (BSc)", nome inglese ufficiale di Ingegneria Informatica.
- **polito** (22): piano coorte 2026/27 dal Portale della Didattica (p_coorte=2027); le pagine polito.it mostrano già il 2027/28 "provvisorio", non usato. Esclusi due interateneo con iscrizione presso il partner (Design sostenibile per il sistema alimentare con Parma, Food Tech con UNISG). Dove si sceglie lo stesso insegnamento in italiano o in inglese (15 casi) è elencata la versione italiana. Gestionale esiste in L-8 e L-9: elencato L-8. 30 nomi inglesi tradotti da me, 5 refusi inglesi corretti.
- **bocconi** (6): Economia aziendale, Management for the Arts and Cultures (piani 2027/28 mostrati ai candidati), BAI, Global Law (BA), Law a ciclo unico (piano 2027/28 = coorte 2026/27 salvo il seminario rinominato "Critical thinking and AI"), World Bachelor in Business senza elenco corsi (nessun piano pubblicato per chi entra ora). Scelto il 2027/28 perché i 5 corsi Bocconi già online usano quell'anno.
- **padua** (104): catalogo di Ateneo unipd.coursecatalogue.cineca.it, coorte 2026 (didattica.unipd.it irraggiungibile). Corsi con piano uguale su più sedi uniti in una voce; omonimi distinti dalla sede nel nome (Treviso, Bolzano, Rovigo, Venice).
- **bologna** (116): piani didattici 2026/27 dalle pagine corso unibo.it; con più curricula elencato il primo, gli altri nominati nella descrizione. Omonimi distinti dalla sede. Biologia della salute umana e ambientale (interateneo con Padova) senza corsi: "Il Piano didattico non è disponibile". 363 nomi inglesi tradotti da noi (nessun nome inglese ufficiale).
- **sapienza** (131): catalogo corsidilaurea.uniroma1.it, percorso formativo 2026/2027. Le 77 sedi delle professioni sanitarie con piano identico unite in una voce che elenca le sedi (182 voci -> 131); restano separate le sedi con piano diverso (di solito Sant'Andrea). Esclusi 4 codici a ciclo unico senza piano né accesso (sostituiti da codici attivi, inclusi). Infermieristica pediatrica senza corsi (piano "in aggiornamento"). Corretto "oral cable" -> "oral cavity" nel nome inglese ufficiale. 713 nomi inglesi tradotti da noi.

### Verifiche
- Campioni ricontrollati da me sulla fonte viva: Polito 4 corsi (85 insegnamenti, 0 differenze), Bocconi 5 (124, i 4 nomi completi dei moduli di Giurisprudenza trovati nella Guida, aggiunta come fonte), Padova 4 (90, 0 differenze sui nomi italiani), Bologna 4 (70, 0 differenze), Sapienza 4 (101, 0 differenze).
- **padua/psychological-science** corretto: 100 posti (non 55) e piano coorte 2026 con CFU; tolto "Introduction to Statistical Methods in Psychology", non più nel piano.

### Da controllare a mano
- **padua**: in 9 corsi un anno supera i 60 CFU (es. Scienze e cultura della gastronomia, anno 1 = 84, con il tirocinio da 15 CFU messo al primo anno) e in Osteopatia (189) e Neuropsicomotricità (183) gli obbligatori superano i 180 CFU: sono i numeri del catalogo ufficiale, lasciati come sono.
- **bocconi/economia-aziendale**: potrebbe essere la versione italiana di "management" (Bocconi le raggruppa come "Management - Economia aziendale"); tenuta separata perché ha direttore, pagina e corsi diversi dal 2° anno. Nicolò ha deciso il 10/12 di tenerla separata.
- **bologna/law** e **bologna/engineering-energy**: secondo il piano 2026 sono superati (Law: alcuni obbligatori sono a scelta tra due; Engineering Energy: esami uniti in corsi integrati). Nicolò ha deciso il 10/12 di lasciarli così per ora.

## 2026-12-10 — Amsterdam (UvA): 39 bachelor in olandese aggiunti

Completa l'elenco di uva.nl/bachelor/bacheloropleidingen (64 bachelor): con questi la UvA ha 64 bachelor sul sito, tutti quelli ufficiali. Non aggiunte come voci separate le tracce olandesi dei bachelor bilingui già presenti con la traccia inglese (Psychologie, Communicatiewetenschap, Sociologie, ecc.).

Fonti: per ogni bachelor la scheda olandese (Diploma, Studielast "180 EC, 36 maanden" o "240 EC, 48 maanden" per la Pabo, Voertaal, Locatie) e la pagina "studieprogramma" con le tabelle per anno. Insegnamenti a scelta: stessa regola delle pagine inglesi (marcati "elective" o "specialisation" dalla UvA).

Nomi: ufficiali come li scrive la UvA (olandese, ma anche tedesco, francese, spagnolo, italiano nei bachelor di lingua); la traduzione inglese in nameEn è nostra, perché la studiegids UvA non ha pagine in inglese per questi corsi (verificato: le pagine /en/courses dei corsi in olandese danno 404). "Lieux de mémoire" lasciato senza traduzione. Refusi dell'università corretti: "Poject" -> "Project" (Bèta-gamma), "Immuniologie" -> "Immunologie" (Biomedische wetenschappen), "Minoriäten" -> "Minoritäten" (Duitslandstudies), "Evironments" -> "Environments" (Future Planet Studies), "Algortimen" -> "Algoritmen" (Kunstmatige intelligentie), "Gebondenkeuze" -> "Gebonden keuze" (Theaterwetenschap). Una riga senza nome (Interdisciplinaire sociale wetenschap) è stata tolta.

Arabische taal en cultuur e Hebreeuwse taal en cultuur hanno due major (Arabische studies / Joodse studies en Hebreeuws, e Middle Eastern Studies): elencato solo il primo, l'altro è citato nella descrizione. Tandheelkunde (ACTA): senza piano, la pagina UvA non ha la tabella.

Lingua: "Dutch" o, per i bachelor di lingua (Voertaal "Nederlands, Taal van opleiding"), "Dutch and the language studied". Descrizioni in inglese scritte dalla scheda ufficiale.

## 2026-12-10 — Amsterdam (UvA): 22 bachelor in inglese aggiunti

Elenco ufficiale: uva.nl/bachelor/bacheloropleidingen (64 bachelor; ne avevamo 3) e uva.nl/en/bachelors/bachelorsprogrammes (36 pagine in inglese). Questa PR aggiunge i 22 bachelor insegnati in inglese; i circa 39 insegnati in olandese seguiranno in una PR a parte (la studiegids UvA non ha i nomi inglesi dei loro corsi, vanno tradotti in nameEn).

Fonti: per ogni bachelor la scheda inglese (lingua, sede, titolo, "180 EC, 36 months") e la pagina "study programme" con le tabelle per anno. PPLE: pagina "studieprogramma" del sito olandese (il sito inglese non ha la tabella; i nomi dei corsi sono gli stessi, in inglese). La UvA marca ogni corso come "Compulsory course", "Elective" o "Specialisation": segnati come a scelta "Elective" e "Specialisation", tranne "Specialisation + Thesis" (Business Administration), che fanno tutti. Human Geography and Planning: i corsi sotto le righe "Specialisation - ...:" sono segnati a scelta e le righe-etichetta sono tolte.

Aggiunti: actuarial-science, liberal-arts-and-sciences (Amsterdam University College, senza piano: il programma è su auc.nl), ancient-studies, archaeology, business-administration, business-analytics, communication-science (Global Communication Science), computational-social-science, cultural-anthropology-and-development-sociology, econometrics-and-data-science, english-language-and-culture, european-studies e media-and-information (solo il primo anno comune: la pagina dice che i corsi delle specializzazioni del 2° e 3° anno sono nella studiegids), global-arts-culture-and-politics, human-geography-and-planning, linguistics, literary-and-cultural-analysis, media-and-culture, politics-psychology-law-and-economics, psychology (traccia inglese), sign-language-linguistics, sociology.

Ancora segnalato: PPLE anno 3 (132 ECTS). La pagina dice "Jaar 2 en 3: majors" ma marca tutti i corsi come obbligatori e non dice a quale major appartiene ciascuno; non segnati.

## 2026-12-10 — Maastricht: 21 bachelor aggiunti (richiesta di Nicolò: completare i corsi di laurea)

Fonte dell'elenco: maastrichtuniversity.nl/education/bachelor/programmes (26 bachelor; ne avevamo 5). Per ogni programma: lingua, sede, titolo e durata dalla scheda ufficiale; piano dal catalogo corsi 2026-2027 (courserepository.maastrichtuniversity.nl, letto nel browser) o, per Business Analytics e Business Engineering, dall'Outline Study Programme SBE 2026-2027 (sbeosp.maastrichtuniversity.nl).

Aggiunti: arts-and-culture, biomedical-sciences, brain-science, business-analytics, business-engineering, circular-engineering, computer-science, data-science-and-artificial-intelligence, digital-society, european-public-health, european-studies, global-studies, health-sciences (in olandese), maastricht-science-programme, medicine (in olandese), rechtsgeleerdheid (in olandese), regenerative-medicine-and-technology, sustainable-bioscience (Venlo), university-college-maastricht, university-college-venlo (Venlo, senza piano), urban-sustainability-studies (Heerlen).

Regole applicate:
- Corsi: tutti quelli che il catalogo elenca sotto First/Second/Third year courses e sotto le elettive con anno dichiarato; esclusi i minor (offerti da altre facoltà). Anno solo se il catalogo lo indica (Biomedical Sciences, Health Sciences, MSP e UCM sono organizzati per competenze o a curriculum aperto: anno vuoto).
- Crediti: come nel catalogo; dove il catalogo scrive 0 ECTS (componenti valutate altrove, es. Mentor Programme, quasi tutta Medicine) il credito è lasciato vuoto. Business Analytics e Business Engineering: crediti dalle regole scritte nella stessa pagina (corsi 6,5 e skills 4 ECTS; corsi, skills e progetti 5 ECTS; Thesis Research Project 20 ECTS).
- Nomi in olandese (Medicine, Rechtsgeleerdheid, alcuni di Health Sciences) con traduzione in nameEn; per Medicine le traduzioni seguono i nomi della traccia inglese dello stesso catalogo dove esistono.
- Refusi dell'università corretti: "policital" -> "political" (European Studies), "Implemention" -> "Implementation" (Health Sciences).
- Arts and Culture: il catalogo elenca anche le versioni in olandese di tre corsi (Onderzoeks- en Schrijfvaardigheden I/II, Onderzoeksvoorstel Schrijven, Bachelor Scriptie); lasciate come sono.
- Durata: "three-year" dalla scheda per la maggior parte; Circular Engineering, Computer Science, Urban Sustainability Studies, Sustainable Bioscience ("six semesters") e UCM ("three years") dalla pagina del curriculum; Data Science and AI dalla struttura del catalogo (corsi del 1°, 2° e 3° anno); MSP e UCV dai 180 ECTS dell'EER 2025-2026 di UCM/MSP/UCV (a 60 ECTS l'anno). Questi ultimi tre sono ricavati, non scritti.
- University College Venlo: il catalogo corsi pubblicato è del 2025-2026, quindi niente piano.

Corsi a scelta (decisione di Nicolò, 10/12): nuovo campo `elective: true` sul corso, mostrato sulla pagina con un'icona e una legenda; check-universities conta per anno solo i corsi obbligatori. Segnati come a scelta solo quelli che la fonte dichiara tali: gruppi "Electives"/"Elective courses" del catalogo (Arts and Culture, Brain Science, Computer Science, Data Science and AI, Digital Society, Urban Sustainability Studies), le concentrazioni del 3° anno (Circular Engineering, Sustainable Bioscience; esclusa "Ethical and Philosophical Reflections", presente in tutte e quattro le concentrazioni di Circular Engineering), il 2° anno di Circular Engineering ("You'll create your own curriculum with electives and skills training", progetti esclusi), le "Elective courses" di MSP e le concentrazioni di UCM ("choosing from almost 200 different courses within 3 concentrations"), le righe "Elective" di Business Analytics e Business Engineering.

Ancora segnalati (la fonte non dice quali sono a scelta, quindi non segnati): Arts and Culture anno 1 (67 ECTS: il catalogo elenca versione inglese e olandese dello stesso corso di scrittura), Regenerative Medicine and Technology anno 2 (67: "Design Project: Clinical Track" e "Technological Track"), Rechtsgeleerdheid anno 3 (173: gruppo "Semester 6 onderdelen" senza indicazione di scelta).

## 2026-12-10 — Controllo giornaliero (curricula 15, costi 10 atenei)

### Piani di studio (15 controllati)
- **Confermati in automatico (3)**: twente/international-business-administration, vu-amsterdam/econometrics-data-science, vu-amsterdam/international-business-administration.
- **Confermati a mano (9)**, data portata al 10/12:
  - tue/computer-science-and-engineering: la pagina "Major Courses" scrive "Software Engineering Course + CBL Project" (2IRR30, anno 3): corretto il nostro "... and CBL Project" (solo forma).
  - wageningen/environmental-sciences e wageningen/data-science-for-global-challenges: i PDF "vakkenschema" abbreviano i nomi, quindi i tre nomi mancanti sono stati verificati sul catalogo corsi WUR 2026-2027 (wur.osiris-student.nl). Corretti nella forma: "Introduction Environmental Technology" (ETE10806) e "Introduction Geo-information Science" (GRS10306, in entrambi i bachelor), prima "Introduction to ...". Confermati come sono: "Mathematics Applied: Introduction" (MAT14803) / "Statistics 1" (MAT15303), "Data Structures for Life Sciences" (INF23306), "Introduction to Epidemiology and Public Health" (HNH24806).
  - radboud/artificial-intelligence: Radboud scrive "Calculus l" e "Calculus ll" (L minuscola al posto di I, refuso dell'università); noi "Calculus I/II". Le voci del 3° anno (24 EC restricted electives, 24 EC free choice electives, Bachelor thesis 12 EC) sono confermate dalla pagina "year 3", aggiunta come terza fonte.
  - radboud/psychology: le tre voci "mancanti" sono etichette di struttura confermate dalle pagine anno 2 ("Domain choice", 6 EC, con i tre corsi) e anno 3 ("Domain course (2 out of 3)", 12 EC; "Applied Research Methods: <dominio>", 4 EC).
  - tilburg/international-business-administration e tilburg/econometrics-and-operations-research: pagine lette nel browser (403 da riga di comando), curriculum "start September 2026-2027": 30 voci su 30 e 26 su 26 con gli stessi ECTS. Corretto nella forma "Compulsory Elective" -> "Compulsory elective" (EOR).
  - nova-lisbon/economics e nova-lisbon/management: oggi il sito si apre nel browser (ieri blocco Incapsula). Tutte le nostre voci (11 e 12) sono nei piani. Corretti nella forma, come li scrive la pagina Management: "Human Behavior and Decision Making" (prima "Human Behaviour & Decision Making"; la pagina Economics scrive "Human Bheavior", refuso) e "Law for Economics and Business" (prima "&"). Nota: il nostro piano Nova elenca solo una parte dei corsi (primo anno e alcuni del secondo).
- **Correzione proposta in pull request (modifica grande)**:
  - twente/technical-computer-science: la pagina "Education Programme 2026-2027" ha tre "Minor/Elective module" da 15 EC (anno 2, quartile 2B; anno 3, quartili 1A e 1B) e "Research Project Module" (15 EC). Noi abbiamo un solo modulo minor/elective al 3° anno, quindi il 3° anno somma 45 EC invece di 60, e il nome "Research Project (bachelor's assignment)" non è sulla fonte.
- **Già in pull request**: polito/mechanical-engineering (PR #13, non ancora approvata).
- **Bloccato**: leipzig/psychology, ancora senza fonte: il sito di Leipzig è in modalità ridotta dopo il "Datenschutzvorfall" e le pagine dei corsi danno 404.

### Tasse e costo della vita
Lo script ha preso humboldt-berlin, leipzig, barcelona, ie-university, lisbon, nova-lisbon, tu-delft, leiden, utrecht, tilburg (20 voci senza fonte). Lisbona e IE sono già nella PR #13.

**Tasse documentate (coincidono, fonte aggiunta):**
- tu-delft: "Tuition Fee & Finances": statutory rate 2027/2028 € 2.771.
- leiden: "Tuition fee" bachelor: "The statutory tuition fee of the academic year 2027-2028 for first-year bachelor students is: €2,771".
- nova-lisbon: pagina "Fees" del bachelor in Economics: 697 € per studenti portoghesi e UE, 7500 € per gli internazionali. Attenzione: la pagina scrive ancora "tuition fees for 2025/2026"; il nostro "2026-27" per i 697 € si regge sul tetto nazionale confermato per il 2026/2027 dalla pagina U.Porto (vedi 9/12). Lasciato com'è, segnalato nell'etichetta della fonte.

**Da correggere, in pull request (modifiche grandi):**
- utrecht tuition: la cifra UE (€2,771, 2027-28) coincide con la pagina "Tuition fees" e con il "Regulations for Enrolment and Tuition Fees 2027-2028", ma la nostra fascia non-UE "€12,068–€28,416" non compare. L'articolo 23 del regolamento dà per i bachelor €15.100 (arts/humanities/social sciences), €18.700 (science/biomedical), €21.600 (UCU), €17.900 (PPE), €29.400 (Veterinary Medicine, Medicine, Pharmacy). Proposta: "€2,771/year, 2027-28 (EU) / €15,100–€29,400/year (non-EU)".
- tilburg livingCost: la pagina "Tuition fees and monthly cost of living" dà "between € 1,000 and € 1,200 per month"; noi €900–€1,200. Proposta: €1,000–€1,200/month.

**Non fatti / bloccati:**
- tilburg tuition: la pagina tasse di Tilburg pubblica solo il 2026-2027 (€2,694); il nostro €2,771 per il 2027-28 è la tariffa nazionale (confermata da TU Delft, Leiden, Utrecht) ma Tilburg non la scrive ancora. Lasciata senza fonte.
- tu-delft livingCost: TU Delft indica €14.200 di "Living costs" per il permesso di soggiorno dei non-UE (2026/2027), non un budget per studente; non usato. Livingcost di leiden, utrecht, nova-lisbon, lisbon: non fatti oggi.
- barcelona tuition, humboldt-berlin (Anubis) e leipzig: come nei giorni scorsi.

### Scadenze
Nessuna scadenza confermata in universityMeta.ts è passata; le voci "Expected" non riverificate oggi.

### Controlli
`check-universities.ts`: 5 segnalazioni, le stesse dei giorni precedenti (tasse documentate: 61 su 124). `tsc --noEmit`: nessun errore.

## 2026-12-09 — Controllo giornaliero (curricula 15, costi 10 atenei)

### Piani di studio (15 controllati)
- **Confermati in automatico (5)**: polito/computer-engineering, lisbon/economics, porto/engineering-informatics, tu-delft/aerospace-engineering, utrecht/global-sustainability-science.
- **Confermati a mano (6)**, data portata al 9/12, nessun dato cambiato:
  - padua/information-engineering: la pagina apply.unipd.it non elenca "English for STEM" al 1° anno e scrive "Electric Circuit". La pagina del Dipartimento di Ingegneria dell'Informazione (degrees.dei.unipd.it/information-engineering) elenca per anno "English for STEM" (1° anno) ed "Electric circuits" (2° anno): coincide con noi. Aggiunta come seconda fonte. Nota: il DEI chiama "Control theory" il corso che apply.unipd.it e noi chiamiamo "Control systems"; lasciato com'è. Il catalogo didattica.unipd.it non risponde (né da riga di comando né dal browser).
  - tu-delft/computer-science: "In jaar 2 en 3 mag je 5 vakken kiezen" conferma la nostra voce "Electives (five courses across years 2 and 3)".
  - utrecht/liberal-arts-sciences: le due voci "mancanti" sono etichette di struttura, confermate dalla pagina Study programme ("general academic skills courses that help develop writing, presentation and methodological skills") e dall'ARR 2026-2027 (corsi di metodologia per i domini del major).
  - porto/economics: pagina FEP letta nel browser (da riga di comando HTTP 000): 27 voci su 27 con gli stessi ECTS; le tre elettive del 3° anno (12 + 12 + 6) = i nostri 30.
  - leiden/international-relations: prospectus 2026-2027 letto nel browser (tabelle a scomparsa): 25 voci su 25 con gli stessi EC.
  - tilburg/economics: pagina letta nel browser (403 da riga di comando): curriculum "start September 2026-2027", 26 voci su 26 con gli stessi ECTS ("Skills: Communicating Societal Problems with Data" = la nostra voce senza il prefisso di categoria).
- **Correzione proposta in pull request (modifica grande)**:
  - polito/mechanical-engineering: il Politecnico scrive "Methodologies for Inspection and quality control" (01VUGYI, 2° anno, 6 ECTS); noi "Inspection & Quality Control Methodologies". Le altre 18 voci coincidono.
- **Bloccati**:
  - nova-lisbon/economics e nova-lisbon/management: novasbe.unl.pt risponde con un blocco anti-bot (Incapsula) anche nel browser. Non aggirato; restano al 26/11.
  - leipzig/psychology: ancora senza fonte (sito in emergenza nei giorni scorsi), non riprovato oggi.

### Tasse e costo della vita
Lo script ha preso humboldt-berlin, leipzig, barcelona, ie-university, paris-saclay, ens-lyon, bologna, sapienza, lisbon, porto (20 voci, tutte senza fonte).

**Tasse documentate (coincidono, fonte aggiunta):**
- bologna: pagina "Tasse ed esenzioni" a.a. 2026/27 (quota fissa 157,04 €) e PDF "Importo massimo di contributo onnicomprensivo A.A. 2026/2027" (primo ciclo 2.040,00 €; Genomics 2.805,00 €).
- sapienza: "Importi ordinari dei contributi di iscrizione" (gruppo 1 €2.821, gruppo 2 €2.924) e "Infostud: Immatricolazione" (Isee fino a 24.000 €: solo tassa regionale 140 € + bollo 16 €).
- porto: up.pt "Funcionamento e Propinas" (2026/2027: 697,00 € per studenti nazionali/UE) e Notícias U.Porto del 30/12/2025 (internazionali "entre os 3.500 euros e os 16.500 euros", fissata da ogni facoltà). La pagina FEP conferma 3.500 € per Economics.
- paris-saclay: Service Public, "Frais d'inscription pour l'année 2026-2027" (178 €; CVEC 105 €), come per Sorbonne e Lyon.
- ens-lyon: pagina ENS "Inscription et réinscription au CPES Sciences et Société", sezione "Droits d'inscription 2026": "178 euros" per i tre anni; CVEC obbligatoria (105 € da Service Public).

**Tasse da correggere, in pull request (modifiche grandi):**
- lisbon: noi "~€4,500/year (non-EU)". ISEG (pagina del corso Economics e "Tuition Fees Academic Year 2026/2027"): €697 UE, **€7,500** per gli studenti internazionali in tutti e tre gli anni; i €4,500 valgono solo per gli studenti del 3° anno entrati prima. Proposta: "€697/year, 2026-27 (EU) / €7,500/year (non-EU)".
- ie-university: noi "€26,500–€29,000/year, 2026-27 (rises about 3% each year)". La pagina "Tuition Fees by Program" ora mostra solo il 2027-2028: BBA 29,880 €, International Relations e Computer Science and AI 27,300 €; dice "adjusted annually" senza percentuale. I nostri 26,500/29,000 coincidono oggi solo con le tariffe semestrali del Visiting Student Program (13,250/14,500 € × 2). Proposta: "€27,300–€29,880/year, 2027-28".

**Non fatti / bloccati:**
- costo della vita di tutti e 10: non fatto oggi.
- barcelona tuition: come nei giorni scorsi, nessuna pagina UB con la cifra annua.
- humboldt-berlin (Anubis) e leipzig: non riprovati.

### Scadenze
Nessuna scadenza confermata in universityMeta.ts è passata; le 16 voci "Expected" non riverificate oggi.

### Controlli
`check-universities.ts`: 5 segnalazioni, le stesse dei giorni precedenti (tasse documentate: 58 su 124). `tsc --noEmit`: nessun errore.

## 2026-12-08 — Controllo giornaliero (curricula 15, costi 10 atenei)

### Piani di studio (15 controllati)
- **Confermati in automatico (9)**: ens-lyon/cpes-science-society-economics, bocconi/management, bocconi/finance, bocconi/economics, bocconi/management-computer-science, bocconi/international-politics-government, bologna/engineering-energy, sapienza/applied-computer-science-ai, padua/psychological-science.
- **Confermati a mano (5)**, data portata all'8/12, nessun dato cambiato:
  - pantheon-sorbonne/economics-international-track: Fiche licence Economie 2026-2027, International Track, S4 UE 5: la Sorbonne scrive "Writting in English: Economic Dissertation and Data" (refuso dell'università); noi "Writing in English: ...", anno 2. Le altre 36 voci coincidono.
  - pantheon-sorbonne/law: Fiche licence Droit 2027-2028, S6 UE 1 "Projet personnel au choix : Projet de recherche juridique (...) - Stage - Mobilité internationale - Activités bénévoles": la nostra voce è la stessa scelta scritta come elenco.
  - bologna/law: regolamento 2026/27, terzo anno, gruppo 3 "Un insegnamento a scelta tra" Diritto del lavoro digitale, Diritto del rapporto di lavoro, Labour Law, 8 CFU ciascuno: coincide con la nostra voce unica.
  - polimi/computer-science-engineering: il manifesto risponde 202 da riga di comando; nel browser (sezioni IT1 e I3I, a.a. 2026/27) 21 voci su 21 con gli stessi CFU.
  - polimi/design: manifesto 2026/27 (1° e 2° anno) e regolamento 2026/27 (3° anno: Laboratorio di sintesi finale 12, Laboratorio di sviluppo esecutivo del prodotto 6, Critica del design 6, Strategia, economia e gestione del progetto 6, Prova finale 3) letti nel browser: 19 voci su 19 con gli stessi CFU.
- **leipzig/psychology**: ancora senza fonte. Il sito è ancora in emergenza (avviso IT-Krisenstab del 4/12; termine prorogato all'8/12); la pagina del corso dà 404.

### Tasse e costo della vita
Le pull request #3 e #5 sono state approvate, quindi lo script è passato ad altri atenei: humboldt-berlin, leipzig, barcelona, complutense, ie-university, uc3m, uab, uam, sorbonne, lyon (20 voci, tutte senza fonte).

**Tasse documentate (coincidono, fonte aggiunta):**
- complutense: "Precios de Grado, curso 2026/2027" (ucm.es): €16,92 / €19,43 / €20,68 a credito secondo il livello; su 60 crediti €1.015,20–€1.240,80 = i nostri €1,015–€1,241.
- uc3m: "Precios de matrícula en titulaciones de Grado del curso 2026/27": 1.015,20 € / 1.165,80 € / 1.240,80 € per 60 crediti in prima iscrizione (a cui si somma la tassa amministrativa).
- uam: PDF "Precios por crédito para estudios de grado" (creato aprile 2026, collegato dalla pagina "Precios públicos"): stessi prezzi a credito (16,92 / 19,43 / 20,68). Il PDF non scrive l'anno accademico; coincide con le tabelle 2026/27 di UCM e UC3M (stesso decreto della Comunidad de Madrid).
- uab: pagina "Preus dels estudis" (graus, con i documenti del curs 2026-2027): "El preu del crèdit és de 17,69 €"; × 60 = €1.061,40 = i nostri €1,061.
- sorbonne e lyon: Service Public, "Frais d'inscription pour l'année 2026-2027": licence 178 € (taux normal), CVEC rentrée 2026-2027 105 €.

**Costo della vita: non coincide, correzioni proposte in pull request (modifiche grandi):**
- uc3m: pagina UC3M "Social cost life": "between €600 and €1,200 a month (housing and living expenses)". I nostri €800–€1,100 non compaiono. Proposta: €600–€1,200/month.
- uam: pagina UAM "Alojamiento" (Oficina internacional): "entre 800 € y 1.200 € en opciones más ajustadas, y entre 1.200 € y 1.600 € o superiores". Proposta: €800–€1,600/month.

**Bloccati / da fare:**
- complutense livingCost: la pagina spagnola "Coste de la vida" dà solo le singole voci (piso 900–1.200, habitación 300–500, comida 250–400, abono joven 20 €), senza totale; quella inglese "Cost of Living" dà "about €900-1,300" ma riporta l'abbonamento mensile a €54,6, cioè prezzi vecchi. Non usata; i nostri €800–€1,100 restano senza fonte.
- barcelona tuition: come il 7/12, nessuna pagina UB leggibile con la cifra annua (probabilmente gli stessi 17,69 €/credito del decreto catalano, non verificato sulla UB).
- barcelona, uab, ie-university, sorbonne, lyon livingCost e ie-university tuition: non fatti oggi.
- humboldt-berlin: hu-berlin.de dietro Anubis, non aggirato. leipzig: sito in emergenza.

### Scadenze
Nessuna scadenza confermata in universityMeta.ts è passata; le voci "Expected" non riverificate oggi.

### Controlli
`check-universities.ts`: 5 segnalazioni, le stesse dei giorni precedenti. `tsc --noEmit`: nessun errore.

### Nota sullo script
Il commento in testa a `costSources.ts` dice che check.py cerca i numeri di `figures` al posto dei nostri, ma check.py non legge `figures`: confronta sempre le cifre del nostro testo. Per le voci derivate (prezzo a credito × 60, somme) lo script darà MISMATCH anche se il dato è giusto.

## 2026-12-07 — Controllo giornaliero (curricula 15, costi 10 atenei + UPF)

### Piani di studio (15 controllati)
- **Confermati in automatico (6)**: uam/economics-bilingual, sorbonne/lettres-modernes, sorbonne/medicine, ecole-polytechnique/bachelor-of-science, psl/international-bachelor-ai, ens-lyon/cpes-science-society-sciences.
- **Confermati a mano (8)**, data portata al 7/12 (erano fermi al 26/11, giorno in cui sono state collegate le fonti):
  - ie-university/business-administration: la pagina "The program" carica la tabella via JavaScript; letta nel browser: 36 righe, nomi e crediti coincidono. I nostri "Specialization Electives" 36 ECTS sono le due righe della fonte (30 + 6).
  - ie-university/international-relations: tutte le voci presenti con anno e crediti; "Research Methods for Final Project" (3 ECTS, anno 4) c'è ma senza PDF; "IR Skills I and II" (6) unisce le due righe da 3. La pagina scrive "Languages NI/NIII/NIV/NV" (refuso dell'università): noi "Languages I", ecc.
  - ie-university/computer-science-ai: 38 voci su 38 con lo stesso nome e anno. Unica differenza: la pagina dà a "Reinforcement Learning" 21 ECTS, noi 6. Con 21 il 2° semestre del 3° anno farebbe 45 ECTS e il totale non tornerebbe ai 240 dichiarati sulla stessa pagina: lo tratto come refuso dell'università e non cambio il dato. Da ricontrollare quando IE aggiorna la pagina.
  - pompeu-fabra/global-studies: la pagina risponde 403 da riga di comando; nel browser tutte e 10 le materie del primo anno ci sono.
  - uc3m/international-studies: 33 voci su 33; corretto il nome di una: la UC3M scrive "Security, peace and conflicts resolution", noi avevamo "Security, Peace and Conflict Resolution" → ora "Security, Peace and Conflicts Resolution" (stesse maiuscole del resto del piano).
  - uab/business-administration-and-management: la voce "Electives (optional 18 ECTS work placement)" 48 ECTS è confermata dalla pagina "Study plan and timetables" (tabella crediti: 4° anno 48 optional + 12 TFG; "Internship (18 credits)" tra le optional). Aggiunta come seconda fonte.
  - sciences-po/social-sciences: l'intervista alla Dean (9/10/2025) descrive le cinque discipline del primo anno, i due major dal 2026-27 con gli stessi gruppi, il Civic Learning Programme con due tirocini e il Capstone Project, il terzo anno all'estero: le 4 voci "mancanti" sono nostre etichette di struttura.
  - paris-saclay/mathematics-computer-science: l'elenco dei corsi si carica a parte (program-courses-ajax); letto nel browser: 9 UE su 9 con gli stessi ECTS (5.5, 6, 6, 5, 6, 6, 5.5, 5.5, 4).
- **leipzig/psychology**: ancora senza fonte. Sito ancora in emergenza (avviso IT-Krisenstab del 4/12; termine prorogato all'8/12); la pagina del corso dà 404.

### Tasse e costo della vita
Lo script ha ripescato ancora gli stessi 10 atenei tedeschi (humboldt-berlin, goettingen, cologne, rwth-aachen, kit-karlsruhe, muenster, leipzig, mainz, wuerzburg, bochum): le correzioni sono nelle pull request #3 e #5, non ancora approvate, quindi non rifatte. Lo script non ha un'opzione per saltarli: finché #3 e #5 restano aperte ogni giorno ripescherà questi. Lavorato a mano sui successivi senza fonte:
- **pompeu-fabra tuition** (modifica grande, in pull request): la pagina ufficiale "Tuition fees" della UPF dà per il primo anno 2026-2027 €1,202.32 (UE; Global Studies e Open Bachelor's Degree), con la nota "(*) Includes the charges for handling the registration and transcription, publications and academic forms and student insurance". La nostra cifra principale €1,061 (+ ~€141) non compare su nessuna pagina 2026-27 (la pagina del corso che la scomponeva ora rimanda all'elenco dei corsi). Proposta: "€1,202/year, 2026-27 (EU, including registration fees and student insurance)".
- **barcelona tuition**: la UB conferma che i prezzi 2026-27 li fissa il Decret 96/2026 del 16 giugno, ma nessuna pagina UB leggibile riporta la cifra annua né lo sconto "up to 80%": lasciata senza fonte, da controllare.
- pompeu-fabra livingCost, complutense, ie-university, uc3m: non fatti oggi.

### Scadenze
Nessuna scadenza in universityMeta.ts è passata senza essere già scritta come tale (Utrecht UCU early round 1/12 e la finestra 1/12-31/3 sono già formulate al passato/come periodo). Le voci "Expected" non riverificate oggi.

### Controlli
`check-universities.ts`: 5 segnalazioni, le stesse dei giorni precedenti. `tsc --noEmit`: un solo errore, app/layout.tsx non trova `@vercel/analytics/next`: il pacchetto è in package.json (commit 788e78b) ma non è installato nella node_modules condivisa della cartella principale. Non dipende dai dati; non ho lanciato npm install per non toccare la cartella delle altre sessioni.

## 2026-12-06 — Controllo giornaliero (curricula 15, costi 10 atenei)

### Piani di studio (15 controllati)
- **Confermati in automatico (5)**: tu-dresden/computer-science, mainz/communication-studies, tu-berlin/computer-science, wuerzburg/games-engineering, bochum/it-security.
- **Confermati a mano (9)**, data portata al 6/12, nessun dato cambiato. Le voci "mancanti" dello script sono etichette di struttura nostre o a capo diversi:
  - cologne/business-administration: Modulhandbuch PO 2021, tabella: BM Corporate Development II, BM Finance II, BM Marketing II, BM Supply Chain Management II (6 LP, WP) ci sono tutti; la nostra voce "3 aus ..." è l'etichetta che li raggruppa.
  - rwth-aachen/computer-science: pagina Aufbau und Ablauf PO 2022: "Modul(e) aus dem Wahlpflicht-/Anwendungsbereich" presente nei semestri 3-5 (le due voci uguali sono i due slot).
  - fau-erlangen/molecular-medicine: PO consolidata 11/7/2025, Anlage 1: "Grundlagen der Physiologie des Menschen" e "Bioinformatik" sono i due sotto-moduli dello stesso modulo (nella tabella vanno a capo): la nostra voce li unisce.
  - kit-karlsruhe/computer-science: SPO 2022, panoramica: "Höhere Mathematik 1 und 2" (SS/WS) e "Analysis 1 & 2" sono entrambe in tabella, come alternative.
  - muenster/business-administration: pagina Aufbau des Studiums: "Einführung in die VWL (3 ECTS) & Mikroökonomie (6 ECTS)" presente; Schlüsselqualifikationen presenti; il "Praktikum" e l'etica sono dal Modulhandbuch collegato, non riletto oggi.
  - complutense/law e complutense/political-science: la guida elenca le optativas una per una; la nostra voce "Asignaturas optativas" è l'etichetta unica.
  - barcelona/medicine: Guía académica UB 2026/27 aperta nel browser (elenco caricato via JavaScript): 45 voci su 46 trovate con lo stesso nome; l'unica differenza è "Biología Celular y del Desarrollo", che la UB scrive "Bilogía Celular y del Desarrollo" (refuso dell'università, già corretto da noi nel nome).
  - barcelona/economics: Guía académica UB 2026/27 nel browser: 31 voci su 31 trovate.
- **leipzig/psychology**: ancora senza fonte. Il sito è ancora in emergenza (avviso "IT-Krisenstab vom 4. Dezember 2026" in home).

### Tasse e costo della vita (10 atenei, 20 voci, tutte senza fonte)
Lo script ha ripescato gli stessi 10 atenei del 5/12 e 1/12 (goettingen, cologne, mainz, kit-karlsruhe, muenster, rwth-aachen, wuerzburg, bochum, leipzig, humboldt-berlin): le correzioni sono già nelle pull request #3 e #5, non ancora approvate. Oggi non rifatto il lavoro, nessuna voce nuova.

### Scadenze
Nessuna scadenza in universityMeta.ts è passata; le voci "Expected" non sono state riverificate oggi.

### Controlli
`check-universities.ts`: 5 segnalazioni, le stesse del 1/12 e 5/12. `tsc --noEmit`: nessun errore.

## 2026-12-05 — Controllo giornaliero (curricula 15, costi 10 atenei)

### Piani di studio (15 controllati)
- **Confermati in automatico (9)**: lmu-munich/medicine, lmu-munich/economics, tu-munich/computer-science, tu-munich/mechanical-engineering, tu-munich/management-technology, hamburg/business-administration, fu-berlin/psychology, bonn/economics, goettingen/economics.
- **Confermati a mano (5)**, data portata al 5/12, nessun dato cambiato:
  - erasmus/international-business-administration: TER 2026-2027, Annex 1 (la tabella è un'immagine: pagina resa a immagine e letta a vista). 31 voci su 31 con i crediti, comprese le tre che lo script non trova nel testo (Foundations of international marketing 4, Quantitative research methods 10, Advanced research skills 3); "Track module 1/2" (5+5, "Choose from 3 tracks") e lo spazio a scelta di 30 EC restano etichette di struttura nostre, coerenti con la tabella.
  - lmu-munich/law: la pagina LMU descrive il percorso in prosa, non in elenco: Grundkurse in Zivilrecht, Öffentliches Recht e Strafrecht, i quattro Grundlagenfächer, la Zwischenprüfung in tre parti, le Übungen für Fortgeschrittene, lo Schwerpunktbereich con la Juristische Universitätsprüfung, la "fremdsprachige rechtswissenschaftliche Veranstaltung oder rechtswissenschaftlich ausgerichteter Sprachkurs" e la "dreimonatige praktische Studienzeit" ci sono tutti; le nostre 9 voci "mancanti" sono le stesse cose scritte come titoli.
  - heidelberg/molecular-biotechnology: SPO 2025, Anlage 1: moduli 18-20 "Schwerpunkt Bioinformatik / Biophysikalische Chemie / Wirkstoffforschung", WP 12 LP ciascuno, uno a scelta: coincide con la nostra etichetta unica.
  - tuebingen/medical-informatics: la fonte documentata è la pagina che elenca il Modulhandbuch; il PDF ha un link firmato che scade, per questo lo script non lo legge. Aperto oggi dalla pagina (stessa versione 01.10.2026): tabella "Studienverlauf" di Medizininformatik, 25 voci su 25 con LP. Il modulo MDZINFM3610 si chiama solo "übK" (6 LP); la nostra forma estesa "Überfachliche berufliche Kompetenzen (übK)" usa una delle due dizioni del manuale (l'altra è "überfachliche berufsfeldorientierte Kompetenzen"): lasciata.
  - freiburg/liberal-arts-and-sciences: Module Handbook LAS (StuPO 2020, versione 12/2024): introduzioni "in three of the Majors", i quattro Major con i nostri nomi, "Senior Profile" in ciascun Major: le tre voci non trovate sono etichette di struttura nostre.
- **leipzig/psychology**: ancora senza fonte. Il sito è ancora in emergenza (avviso "Die Rektorin informiert aus dem IT-Krisenstab vom 4. Dezember 2026"); le pagine di studio danno 404.

### Tasse e costo della vita (10 atenei, 20 voci, tutte senza fonte)
Lo script ha ripescato gli stessi atenei del 1/12 perché la pull request #3 non è ancora stata approvata: goettingen, cologne, mainz, kit-karlsruhe, muenster e rwth-aachen (costo della vita) hanno già la correzione lì e oggi non sono stati rifatti. Nuovi rispetto al 1/12: wuerzburg e bochum.

**Non coincidono, correzioni proposte in pull request (modifiche grandi):**
- wuerzburg tuition: la pagina "Semesterbeitrag" della Studierendenkanzlei (DE ed EN, stato 01.06.2026) dà €182.10 in totale dal WiSe 2026/27: €110.10 di Semesterticket + €72.00 di Studierendenwerk. I nostri €110.10 erano il solo biglietto.
- wuerzburg livingCost: pagina "Costs and Financing" per gli iscritti ai corsi di laurea (stato 03.11.2026): "monthly costs of about €1000" (nostri €850–€1,150).
- bochum tuition: pagina "Re-registration and social contribution": WiSe 2026/2027 = 380 euro (AKAFÖ 130 + AStA 23.20 + Semesterticket 226.80). I nostri €340 non compaiono.
- uclouvain, scadenza: la pagina "Application deadlines" ora riporta le date 2027: 13 settembre 2027 per i cittadini UE con diploma estero (era "Expected mid-September 2027").

**Bloccati:**
- bochum livingCost: nessun budget per gli iscritti a un corso di laurea. L'Infoblatt 2026/27 dell'International Office (studenti di scambio) elenca: alloggio 255–420 in studentato o 350–650 in privato, canone radio-TV 18, cibo 200, spese accademiche 40, personali 150, assicurazione sanitaria 144: la somma dà circa €810–€1,200 al mese. Non usato perché è per studenti di scambio (stessa scelta fatta per Friburgo il 1/12); se Nicolò lo ritiene accettabile, va inserito con `figures` e `note`.
- humboldt-berlin (tasse e costo della vita): hu-berlin.de ancora dietro Anubis; non aggirato.
- leipzig (tasse e costo della vita): sito in emergenza, pagine 404.
- rwth-aachen tuition: nessuna pagina ufficiale con il totale (la RWTH rimanda a RWTHonline). Unico elemento nuovo: l'avviso ufficiale 2026/078 del 2/6/2026 fissa la quota Deutschlandticket a €226.80 dal WiSe 2026/27, il che conferma che la tabella AStA con €208.80 non è aggiornata. I nostri ~€320 restano senza fonte.

### Scadenze
Nessuna scadenza in universityMeta.ts è passata (la più vicina è il 6 gennaio 2027). UCLouvain: data 2027 pubblicata, vedi sopra. VUB: le pagine di ammissione non riportano ancora le date 2027; invariata.

### Controlli
`check-universities.ts`: 5 segnalazioni, le stesse del 1/12. `tsc --noEmit`: nessun errore.

## 2026-12-01 — Controllo giornaliero (curricula 15, costi 10 atenei)

### Piani di studio (15 controllati)
- **Confermati in automatico (7)**: maastricht/economics-business-and-economics, amsterdam/economics-business-economics, amsterdam/political-science, amsterdam/computer-science, erasmus/ibeb, groningen/economics-business-economics, groningen/international-business.
- **Confermati a mano (6)**, data portata al 1/12:
  - maastricht/european-law-school: catalogo UM 2026-2027 aperto nel browser (la pagina carica l'elenco via JavaScript): 17 voci su 17, crediti inclusi.
  - groningen/international-relations-international-organization: pagina programma rug.nl nel browser, anno 3 "Choice between four Faculty-Wide IMPACT course (10 EC)": coincide con la nostra etichetta.
  - groningen/medicine: PDF programma G2020 2026-2027, tabella 2.1: OvZ 1.1-1.6, 2.1-2.6, 3.1-3.5 coincidono con le nostre etichette raggruppate.
  - maastricht/ international-business (otto major elencati), psychology (tre specializzazioni nel regolamento), econometrics-operations-research ("Select two courses from" con gli stessi quattro corsi): mancavano solo le nostre etichette di struttura.
- **erasmus/international-business-administration**: non ricontrollato oggi (la tabella del TER è un'immagine); resta al 26/11, stesso documento.
- **leipzig/psychology**: ancora senza fonte. Motivo nuovo: l'Università di Lipsia ha i servizi digitali offline da circa quattro settimane dopo un attacco informatico (avvisi "IT-Krisenstab" del 27/11 sul sito); le pagine di studio danno 404. Da riprovare a ripristino avvenuto.

### Tasse e costo della vita (10 atenei, 20 voci, tutte senza fonte)
**Coincidono, fonte aggiunta (modifica piccola, su main):**
- freiburg tuition €190 + €1,500 non-UE (pagina Semesterbeitrag und Studiengebühren; il WiSe 2026/27 ha prefisso 20262 sulla stessa pagina).
- fau-erlangen tuition €82 (pagina "Re-registering for winter semester 2026/2027").

**Non coincidono, correzioni proposte in pull request (modifiche grandi):**
- goettingen tuition: la pagina Semesterbeiträge dà €484.18 per il WiSe 2026/2027 (Einschreibung und Rückmeldung); i nostri ~€157 sono la cifra per chi è in congedo (Beurlaubte), cioè la sola quota Studierendenwerk.
- goettingen livingCost: pagina "The cost of living in Göttingen": "at least 800 to 1,000 € a month" (nostri €850–€1,150).
- cologne tuition: tabella dello Studierendensekretariat, WiSe 2026/27 = €355.65 (nostri €304.25).
- cologne livingCost: pagina "Costs & Financing": "appr. EUR 1,200.00" al mese (nostri €950–€1,250).
- mainz tuition: pagina "Financial matters" JGU, WiSe 2026/27, campus di Mainz €366.90 (nostri €343.80).
- mainz livingCost: pagina per studenti internazionali degree-seeking: "1000 up to 1200 Euro per month" (nostri €950–€1,250).
- kit-karlsruhe tuition: €80 + €92 + €12 = €184 (pagine Charges and Fees e General and Tuition Fees, "at the moment", senza semestre indicato); i nostri ~€164 sono la somma vecchia con €70 e €82. €1,500 non-UE confermato.
- kit-karlsruhe livingCost: pagina Studienstart "Financing & part-time job": €800–€900 al mese, tasse incluse (nostri €900–€1,200).
- muenster tuition: la pagina ora mostra solo il SoSe 2027: €370.86 (nostri €369.50, il WiSe 2026/27 che non è più visibile).
- muenster livingCost: pagina International Office "Cost and funding": "around € 1000 each month" (nostri €900–€1,200).
- rwth-aachen livingCost: pagina "Costs": "at least 1,100 euros per month" (nostri €900–€1,200).
- fau-erlangen tuition (aggiunta): dal semestre estivo 2027 i nuovi iscritti non-UE pagano €1,000–€6,000 a semestre secondo il corso (pagina "Tuition fees for students from non-EU states").

**Bloccati:**
- humboldt-berlin (tasse e costo della vita): hu-berlin.de ancora dietro Anubis; non aggirato.
- leipzig (tasse e costo della vita): sito in emergenza dopo l'attacco informatico, pagine 404.
- rwth-aachen tuition: la RWTH indica l'importo solo in RWTHonline. La tabella dell'AStA per il WS26/27 dà €358.34 ma con il Deutschlandsemesterticket a €208.80, mentre dal WiSe 2026/27 il biglietto costa €226.80 (così nelle tabelle ufficiali di Colonia, Göttingen e Münster lette oggi): la tabella AStA sembra non aggiornata. L'avviso ufficiale RWTH 2026/078 (PDF) non è stato letto: il link apre un download. I nostri ~€320 non risultano da nessuna fonte; da rivedere.
- freiburg livingCost: trovata solo la pagina per studenti di scambio (Global Exchange); nessun budget per gli iscritti a un corso di laurea.
- fau-erlangen livingCost: l'unico budget dell'International Office è la lettera per il 2025/2026 (€992–€1,250); non usata perché dell'anno precedente.

### Scadenze
Nessuna scadenza in universityMeta.ts è passata. VUB: le date 2027 annunciate "da metà novembre" non sono ancora sulle pagine di ammissione; invariata.

### Controlli
`check-universities.ts`: 5 segnalazioni, tutte già presenti (Monaco LMU/TUM sul costo della vita, anni accademici italiani, crediti fau-erlangen/molecular-medicine, bochum/it-security, complutense/political-science). `tsc --noEmit`: nessun errore.

## 2026-11-26 — Controllo giornaliero (curricula 15, costi 10 atenei)

### Piani di studio (15 controllati)
- **Confermati in automatico (7)**: wu-vienna/business-and-economics, cbs/international-business, maastricht/economics-business-and-economics, amsterdam/economics-business-economics, amsterdam/computer-science, erasmus/ibeb, groningen/economics-business-economics.
- **erasmus/international-business-administration**: confermato a mano, 31 voci su 31 con crediti. La tabella "Annex 1: Curriculum BSc IBA 2026-2027" del TER 2026-2027 è un'immagine (lo script leggeva solo i programmi vecchi dell'Annex 2): letta a vista. Track module 1/2 ed elective space sono etichette di struttura nostre, coerenti con la tabella.
- **leiden/international-relations**: confermato nel browser sulla studiegids 2026-2027 (25/25, crediti inclusi); la pagina carica l'elenco via JavaScript.
- **amsterdam/political-science**: "Research Project II: Practising Research Skills" → "Practicing", come scrivono la pagina del programma e il catalogo UvA 2026-2027 (codice 73220027FY, 6 ECTS). Maiuscole lasciate secondo la convenzione del sito.
- **maastricht/** international-business, psychology, econometrics-operations-research, european-law-school: segnalati dallo script solo per etichette di struttura scritte da noi ("Major Courses (one of eight majors)", "Specialisation: ...", "Two of: ...") o per pagina JavaScript (ELS); tutti già verificati a mano oggi nel controllo delle fonti, data già al 26/11.
- **leipzig/psychology**: ancora senza fonte. Riprovate oggi le pagine ufficiali (Studienordnung e Modulbeschreibung WiSe 2024-25, Prüfungsordnung, Modulanrechnung, pagine dell'istituto): 404 o nessuna risposta.

### Tasse e costo della vita (10 atenei, 20 voci, tutte senza fonte)
**Coincidono, fonte aggiunta (modifica piccola, su main):**
- maastricht tuition €2,771 2027-28 (pagina Tuition fees UM).
- amsterdam tuition €2,771: dal regolamento Enrolment Provisions 2027-2028, art. 15. Nota: la tabella sulla pagina web "Tuition fees" della UvA, intitolata 2027-2028, mostra ancora €2,694 (la cifra 2026-27); il regolamento è il documento vincolante.
- amsterdam livingCost €900–€1,500 (pagina tuition fee del bachelor EBE: "between €900 and €1,500 per month").
- erasmus tuition €2,771 (pagina Tuition fee 2027-2028 EUR).
- lmu-munich tuition €97 (pagina Rückmeldung WiSe 2026/27: il semester ticket è sospeso, si paga solo il Grundbeitrag).
- heidelberg tuition €189.80 + €1,500 non-UE (pagine Beiträge & Gebühren e Studiengebühren für Internationale Studierende).

**Non coincidono, correzioni proposte in pull request (modifiche grandi):**
- hamburg tuition: €384 era il SoSe 2026; WiSe 2026/27 = €402 (pagina Semesterbeitrag UHH, DE ed EN).
- bonn tuition: €248.07 è solo la quota della Studierendenschaft; la pagina Kosten della Uni Bonn dà €363.07 per il WiSe 2026/27 (include €115 per lo Studierendenwerk).
- tuebingen tuition: WiSe 2026/27 = €194.80; €197.80 era il SoSe 2026 (tabella Semesterbeiträge). €1,500 non-UE confermato.
- fu-berlin tuition: €376.80 sia WiSe 2026/27 sia SoSe 2027; "€358.80 in summer" non compare.
- maastricht livingCost: la pagina UM riporta la tabella Nibud 2024 (nazionale, non solo Maastricht): somma €1,462/mese, contro i nostri €900–€1,100.
- erasmus livingCost: pagina EUR "Costs of living": €1,000–€1,800/mese (nostri €950–€1,200).
- lmu-munich livingCost: pagina LMU "Living costs": circa €1,500/mese (nostri €1,300–€2,000).
- hamburg livingCost: pagina UHH "Fees and funding": alloggio €400–700 + spese €500–700 = €900–€1,400 (nostri €1,100–€1,500).
- heidelberg livingCost: pagina "Financing your studies": minimo €992/mese (nostri €950–€1,250).
- bonn livingCost: pagina internazionale Uni Bonn: circa €1,000/mese (nostri €950–€1,250).

**Bloccati:**
- humboldt-berlin (tasse e costo della vita): il sito hu-berlin.de è protetto da Anubis; non aggirato. Da cercare un documento ufficiale su altro dominio o riprovare.
- tuebingen e fu-berlin livingCost: nessun budget ufficiale attuale trovato (Tübingen cita la Sozialerhebung 2017; FU solo affitti e il vecchio minimo visto di €934). Restano "fonte non documentata".

### Scadenze
Nessuna scadenza in universityMeta.ts è passata. Le più vicine "Expected" (Tartu 15 aprile, Padova e Sapienza aprile 2027) non hanno ancora una data 2027 pubblicata esplicitamente: invariate.

### Controlli
`check-universities.ts`: 4 segnalazioni, tutte su dati non toccati oggi (anni accademici italiani; crediti fau-erlangen/molecular-medicine, bochum/it-security, complutense/political-science). `tsc --noEmit`: nessun errore.

## 2026-11-26 — Fonte e data visibili per ogni piano di studi

### Cosa cambia sul sito
- Nuovo file `app/data/bachelorSources.ts`: per ogni bachelor, una o più pagine ufficiali e il giorno in cui la lista dei corsi è stata confrontata con quelle pagine.
- La pagina del bachelor mostra sotto "Curriculum": "Compared with the official source on <data>: <link>".
- Se la fonte non è ancora documentata, la pagina lo dice ("Official source for this course list not yet documented..."). Se il piano è vuoto, spiega che non è stato possibile verificarlo.
- File statico (come `universityMeta.ts`): nessuna modifica al database, nessun seed necessario.
- `check-universities.ts`, sezione 6: segnala le fonti riferite a bachelor inesistenti, le date in formato sbagliato e gli URL non https; elenca i bachelor con corsi ma senza fonte.

### Metodo
1. Raccolti i 1.049 URL di pagine ufficiali consultate nelle sessioni di novembre (trascrizioni + questo log); 911 attribuiti a un ateneo per dominio, scaricati oggi.
2. Per ogni bachelor, una pagina è accettata come fonte se contiene almeno l'80% dei nomi dei nostri corsi. Nel conteggio sono esclusi i nomi generici (Elective, Thesis, Statistics...); si possono unire fino a 3 pagine dello stesso ateneo.
3. Esito: 139 abbinati automaticamente. Ricontrollati a occhio gli URL (Bocconi Management puntava alla pagina di un altro corso con gli stessi esami: corretto). 7 casi accettati a mano perché i "mancanti" erano etichette di struttura scritte da noi (es. "Civilrätt (termin 2)").
4. I restanti controllati uno per uno, aprendo le pagine nel browser quando il sito blocca le richieste da riga di comando o carica l'elenco via JavaScript (KTH, Tilburg, siti UK).
5. La data mostrata è quella del confronto: 26 novembre 2026 per i controlli di oggi; 25 novembre per CBS, Leiden, Erasmus IBA e WU, verificati a mano ieri.

### Correzioni trovate durante il controllo
- **birmingham/economics**: il primo anno 2027/28 è stato rifatto. I nostri 6 moduli erano la versione precedente; sostituiti con gli 8 attuali (Applied Economics and Statistics, Contemporary Economic Challenges A/B, Principles of Economics, Professional and Academic Skills Development for Economists A/B, The Global Economy, modulo di matematica in base al voto d'ingresso). Aggiunti gli opzionali di anno 2 e 3. Descrizione aggiornata.
- **ucl/computer-science**: i 4 corsi del secondo anno ("Computer Science Mathematics & Theory 1", "Intelligent Data Systems", "Computing Systems", "Software Engineering Team Project") non compaiono né sulla pagina del corso né nel catalogo moduli UCL: tolti. Restano i 4 del primo anno, confermati. Descrizione allineata al testo ufficiale.
- **utrecht/liberal-arts-sciences**: "Research in Context" compare per nome solo nel regolamento 2024-25; quello 2026-27 riporta solo il codice. Sostituito con "General academic skills courses", come scrive la pagina ufficiale. Tesi (15 crediti) e requisito di metodologia confermati dal regolamento 2026-27.
- **kings-college-london/law**: tutti e 9 confermati (ingresso 2027); "Jurisprudence and Legal Theory" scritto come l'ufficiale; aggiunti crediti di anno 2-3 e moduli opzionali.
- **lse/economics** e **lse/international-relations**: confermati sul Calendar 2026/27. Titoli con "and" come l'ufficiale; aggiunta la LSE100; a IR aggiunte le scelte di anno 1 e 2.
- **oxford/ppe**: "Mathematical and Statistical Techniques used in Economics" (era "for Economics").
- **oxford/engineering-science**: "Major Research Project" → "Major project"; aggiunti i corsi opzionali di anno 3, i 6 corsi specialistici di anno 4 e il lavoro pratico di anno 2 e 3.
- Confermati senza modifiche ai nomi: Cardiff x2, UCL Economics, Warwick Economics, Bristol Economics (catalogo 2027/28, crediti inclusi), KTH x3 (utbildningsplan HT2026, 64 corsi su 64), Tilburg x3.

### Secondo giro (stesso giorno): i 40 rimanenti
Esito: **206 bachelor su 207 hanno una fonte documentata**. Resta solo leipzig/psychology: il sito della facoltà è stato ristrutturato e pagine, PDF e orario dei corsi danno 404 o non rispondono (26/11).

Metodo aggiunto: un secondo confronto che ignora spazi e a capo, perché molti PDF a tabella spezzano i nomi su più righe (Göttingen, FAU, TUM, ENS Lyon, Wageningen). I siti che caricano l'elenco via JavaScript o bloccano le richieste da riga di comando sono stati letti nel browser. Non sono state aggirate verifiche anti-bot: med.fau.de e la pagina del piano UB (Cloudflare) sono state evitate, usando altri documenti ufficiali.

**Correzioni sostanziali (curriculum cambiato o nomi inesistenti):**
- **tu-delft/aerospace-engineering**: TU Delft ha rinnovato il bachelor per chi inizia a settembre 2027. La pagina ufficiale avverte che il nuovo curriculum è ancora in definizione. Ricostruito: 28 voci, anni 1-3. La descrizione dice che è il curriculum dal 2027. Il nostro elenco precedente era il curriculum vecchio, confermato dal Course list 2024-2025.
- **tu-delft/computer-science**: ricostruito dalla pagina "Wat ga ik leren?". Esempi: "CSE Project" → "Collaborative Development Project"; "Automata, Computability and Complexity" → "Theoretical Foundations of Computer Science"; nuovi Introduction to AI, Operating Systems, Computer Security, Software Design and Engineering, HCI and AI-Assisted Prototyping; Computer Graphics ora è un elettivo.
- **maastricht/european-law-school**: il terzo anno nel catalogo 2026-2027 è "Bachelor European Law School electives", "Bachelor internship European Law School", "Final Legal Challenge European Law School". Non più Moot Court Training e Bachelor's Essay. Anni 1-2 confermati con i crediti (60 + 60).
- **maastricht/econometrics-operations-research**: curriculum cambiato. Via Philosophy of Science, Finance, Responsible Econometrics, Economics of Uncertainty and Information. Dentro Orientation, Reflections on Academic Discourse, "Information, Markets, and Organisations", e anno 3 con study abroad, software, due corsi avanzati a scelta, elettivo e tesi.
- **stockholm/international-business-politics**: semestre 1 = Principles of Marketing / Accounting / Management / Finance. Semestre 3 = World Economic History, Economic Thought in World History, Business and Financial Crises, Globalization and International Political Economy (mancavano 2 corsi).
- **stockholm/political-science**: ricostruito dalla pagina SPOCK (Political theory in English, Approaches to Politics, The Study of Democracy, percorso regionale nell'anno 2, metodi qualitativi e quantitativi, tesi).
- **semmelweis/general-medicine**: ricostruito dal curriculum ufficiale 2026/2027 (XLSX del registrar), primi tre anni con crediti (17 → 45 voci). Esempi: "Macroscopic Anatomy I" → "Macroscopic Anatomy and Embryology I", "Hungarian Medical Terminology I" → "Medical Hungarian I", "Medical Sociology — Health Care" → "Medical Sociology".
- **helsinki/liberal-arts-sciences**: i corsi comuni hanno codici e nomi ufficiali diversi (LAS-001: Orientation, LAS-101: Introduction to Liberal Arts and Sciences, KK-ENLAS: Academic and Professional Communication, LAS-211: Interdisciplinary project, LAS-291/295/299). Anno tolto: la pagina non lo indica.
- **aarhus/computer-science**: da 2 corsi al piano completo (16 voci, nomi danesi + inglese, crediti) dalla pagina "studiets opbygning".
- **tartu** x2: nomi ufficiali dei moduli da ÕIS (curriculum 80995 e 144918, versione 2026/2027). Anno tolto ai moduli (il curriculum non lo indica), così sparisce anche la segnalazione "anno 3 = 84 ECTS". L'indirizzo si chiama "Bioengineering and Robotics".

**Nomi corretti senza cambiare il piano:** bocconi/international-politics-government (formato "Law (Module I - Comparative Public Law)"), ie-university/business-administration ("Strategies in Disruptive World"), pompeu-fabra/global-studies ("Economics and International Finance"), sorbonne/medicine ("Biochimie, Chimie (Bioénergétique, Métabolisme)"; fonte: MCC PASS 2025-2026, delibera CFVU del 25/09/2025, perché il PDF della facoltà ora dà 404).

**Confermati:**
- con l'abbinamento a pagine ufficiali: ETH CS (titoli nel VVZ primavera 2027), EPFL GM (plan d'études FR), Polimi Design (regolamento 2026/27), Göttingen, FAU (PO aggiornata all'11/07/2025), TUM ME (FPSO 2024), ENS Lyon x2, Charles, Wageningen x2, Bochum (MHB SoSe 2026, 26/26), Tübingen (MHB 1/10/2026);
- verificati nel browser: IE x3, Nova x2, Barcelona x2 (guida 2026/27: Medicina 45/46, Economia 31/31), Paris-Saclay, Luxembourg (35/35), Liverpool x2, LMU Law.
- Refusi dell'ufficiale non riprodotti: Nova "Human Bheavior...", UB "Bilogía Celular...".

**Da fare:** leipzig/psychology (riprovare quando il sito torna raggiungibile). **Seed:** le correzioni ai corsi sono solo in `universities.ts`; finché non si lancia il seed, le pagine mostrano la fonte nuova ma l'elenco dei corsi vecchio (letto da Supabase).

## 2026-11-25 — ADD WU Wien, Copenhagen Business School, Radboud + VERIFY Leiden, Erasmus, Groningen, Lund, CEU

### Aggiunte
- **wu-vienna** (WU Vienna University of Economics and Business), bachelor: Business and Economics (BBE, in inglese).
  - Corsi dal curriculum in vigore dal 1.10.2025 (wu.ac.at/fileadmin/wu/h/programs/bachelor/bbe/Curriculum/E_Business_and_Economics_29.01.25.pdf); anni dalla tabella "Your BBE Study Plan" della BBE Welcome Guide 2026.
  - Selezione 2027/28: 240 posti, iscrizione 1 marzo-24 maggio 2027, Online Self-Assessment entro il 2 giugno, esame il 7 luglio 2027 (pagina "Selection Procedure BBE").
  - Tasse: quota ÖH €26.20/semestre, tassa €363.36 (€726.72 extra-UE), esenzione UE per la durata prevista + 2 semestri (pagina "Tuition Fees / Students' Union (ÖH) Dues").
  - Ranking lasciato vuoto: WU non è nella classifica QS generale, solo in quelle di materia e dei master.
- **cbs** (Copenhagen Business School), bachelor: BSc in International Business.
  - Corsi dal regolamento 2026 (studieordninger.cbs.dk/2026/ba/1355), valido per chi si iscrive da settembre 2026: 180 ECTS semestre per semestre.
  - Gratuito per UE/SEE e Svizzera; extra-UE €6,500 a semestre; tassa di domanda €150 per extra-UE.
  - Scadenza 15 marzo, 12:00; requisiti specifici English B (6.0), Mathematics B, History/Social Studies/International Economics B, più English A (pagina "Application and admission - bachelor").
  - Costo della vita uguale a quello dell'Università di Copenaghen (stessa città). Ranking lasciato vuoto (non verificato).
- **radboud** (Radboud University, Nimega), bachelor: Artificial Intelligence e Psychology (in inglese).
  - Corsi dalla "provisional overview" per il prossimo anno accademico, pagine curriculum-and-courses/year-1..3 su ru.nl.
  - In AI la pagina scrive "Calculus l" e "Personal & Professional Development l" con la "l" minuscola: trascritti come "I" (numerale romano).
  - Tassa legale 2027-28 €2,771 (pagina "Tuition fee amounts"); extra-UE €17,701 AI ed €13,812 Psychology ("still subject to change").
  - Costo della vita €1,450-€1,490/mese: tabella "Student budget and expenses" (UE/SEE) meno la riga tasse.
  - QS 2027: =283 (TopUniversities e NL Times).
  - Scadenze: Psychology numerus fixus 15 gennaio 2027; AI 1 luglio 2027 per UE/SEE (1 maggio per la lotteria alloggi), 1 aprile per extra-UE.
- Tutti e tre hanno anche la voce in `universityMeta.ts` (checkedOn 25 November 2026). Aggiunti alle righe paese del chatbot.

### Verifiche (programmi in inglese)
- **leiden/international-relations** — **ricostruito**, 18 → 25 voci.
  - La pagina "Programme structure" del sito Leiden è vecchia; il piano ufficiale è nel nuovo catalogo 2026-2027 (studiegids.universiteitleiden.nl, BA-POWE-IRO, tab Opleidingsstructuur).
  - Primo anno: 4 corsi ora includono Academic Skills 1-4 e hanno un altro nome; "International Organisations" è diventato "Introduction to International Organisations".
  - Secondo anno: 12 corsi reali contro i nostri 6. "Global Justice" e "Academic Skills Workgroups" non esistono come corsi; "International Security" si chiama "Global Security".
  - Terzo anno: Bachelor Seminar 10 EC, Bachelor Project 20 EC, elective space 30 EC. Crediti: 60 per anno.
- **erasmus/ibeb**:
  - Elenco 2027-28 sulla pagina "Programme overview": "Accounting & Finance" e "Organisational & Public Economics" scritti come l'ufficiale.
  - Aggiunti Elective (anno 2), Minor / Exchange / Internship ed Elective (anno 3). 23 → 26.
- **erasmus/international-business-administration**:
  - Annex 1 del TER BSc IBA 2026-2027 (rsm.nl).
  - Corretti i crediti per la coorte 2026: Mathematics 3 EC (non 2), Probability and Statistics 3 EC (non 4); "BSc Project" → "Bachelor Project".
  - Aggiunti i due moduli di track (5+5) e lo spazio elettivo di 30 EC dell'anno 3. 32 → 35.
- **groningen**:
  - EBE: 12 corsi su 12 confermati; corretti "Consumers&Firms" e "Finance & Investments".
  - IB: 30 su 30 confermati, aggiunto il minor di 30 EC.
  - IRIO: 17 su 17 confermati, aggiunti Minor (30) e corso IMPACT a scelta (10). Fonte: pagine programme su rug.nl.
- **lund**:
  - International Business: 22 su 22 confermati (lunduniversity.lu.se, EGIBU, programme structure); aggiunto il semestre 5 a scelta (30).
  - Economy and Society (EGESO): 16 su 16 confermati, corretta la punteggiatura di 4 titoli; aggiunti i 2 elettivi dell'anno 2 e il semestre 5 a scelta.
  - Nota: l'ufficiale premette la materia al titolo ("International Business: Financial Accounting"); teniamo il titolo del corso senza prefisso.
- **ceu** (pagine dei corsi di laurea su ceu.edu):
  - PPE: i titoli ufficiali usano "and" e non "&"; aggiunte le voci dell'anno 2.
  - CPS: mancavano Introduction to Academic Writing for CPS, Genres of Writing ed Experiential Learning Seminar, e tutta la tesi dell'anno 3. 13 → 19.
  - Durata (3 anni titolo austriaco, 4 doppio titolo) e retta (€8,000) confermate.
- **vienna**, **tu-wien**: quota ÖH aggiornata da ~€25 a ~€26/semestre, extra-UE ~€753 (ÖH €26.20 dal WS 2026/27: WU, Uni Graz, JKU Linz). Aggiornato anche il chatbot.

### Da controllare a mano
- **Seed non eseguito**: su Supabase la colonna `courses.name_en` non esiste ancora (controllato il 25/11). Prima va lanciato `supabase/courses_name_en.sql` nell'SQL Editor, poi il seed.
- **leiden**: la pagina "Programme structure" del sito pubblico era rimasta al piano vecchio; le stesse pagine degli altri programmi di Leiden potrebbero essere superate allo stesso modo. Fonte da usare: il catalogo studiegids 2026-2027.
- **radboud** e **cbs**: ranking QS non inserito per CBS; tasse extra-UE Radboud "subject to change".
- Restano le segnalazioni già note (FAU, Bochum, Tartu, Complutense falso positivo, etichetta tasse Italia).

## 2026-11-14 (2) — Nomi ufficiali degli esami + traduzione inglese; "What you need to apply" per tutti i candidati

Richiesta di Nicolò: la veridicità prima di tutto. Ogni esame porta il nome **esattamente come lo scrive l'università** (lingua originale) e, sotto, una breve traduzione inglese. Se non trovo il nome ufficiale, l'esame si toglie: meglio un piano vuoto che un nome sbagliato.

### Modello dati e sito
- `Course.nameEn` (nuovo, opzionale): traduzione inglese, solo quando il nome ufficiale non è in inglese. Nel DB è la colonna `courses.name_en`: **prima del seed va lanciato una volta `supabase/courses_name_en.sql`** nel SQL Editor di Supabase (il seed si ferma con un messaggio se la colonna manca).
- Pagina del bachelor: traduzione in piccolo sotto il nome. /compare: idem. Apply: traduzione al passaggio del mouse sui corsi dell'anno 1.
- `universityMeta.ts`: righe dei requisiti riscritte per **qualsiasi** candidato internazionale (non più tarate sul diploma italiano); nuovi campi `diplomaLink` (pagina ufficiale con i requisiti per paese del diploma) e `checkedOn` (giorno del controllo), mostrati in /universities, Apply e /compare.
- Correzioni requisiti: Lussemburgo (serve l'equivalenza del ministero; i candidati UE possono fare domanda prima e ricevere un'ammissione condizionata); Portogallo: il concorso nazionale ora è gestito da IES (iesuperior.pt/en/acesso/), non più DGES, anche nel chatbot; UK → UCAS, Trinity → CAO; link rotti TU/e e Bath sostituiti.

### Programmi con nomi ufficiali (fonte = piano di studi ufficiale dell'anno indicato)
- **Germania**: bonn (Modulhandbuch BSc VWL PO 2024), goettingen (BA VWL, nuovo concetto WiSe 2026/27), cologne (MHB BSc BWL PO 2021), hamburg (BSc BWL, riforma 2026/27), fau-erlangen (PO Molekulare Medizin idF 11.07.2025 + MHB), tu-dresden (StO BA Informatik 22.05.2025), bochum (MHB BSc ITS SoSe 26), tum (Studienplan Informatik; Maschinenwesen FPSO 08.03.2024; M&T già inglese), tu-berlin (StuPO Informatik B.Sc. 2025), kit (SPO 2022, tolto un modulo non verificabile), rwth (**ricostruito**, 25 voci, dalla presentazione ufficiale WS 2025/26), fu-berlin psicologia, heidelberg, lmu x3 (giurisprudenza ricostruita dalla pagina LMU, tolto "Key Qualifications"), muenster (corretto "Strategy Science" in "Corporate Strategy & Sustainability", +Track), tuebingen, mainz (**ricostruito**, mancava Politische Kommunikation), wuerzburg.
- **Austria**: tu-wien x2 (Studienpläne 2025), vienna law (Curriculum 2025, +Schwerpunkt), vienna economics (**ricostruito**, Curriculum BA VWL Version 2026).
- **Paesi Bassi**: amsterdam CS (nomi olandesi da uva.nl/informatica), groningen medicine (G2020, 2026-27).
- **Spagna**: complutense derecho (plan 2020, guía 2025-26) e ciencias políticas (+optativas), uam bilingue (guide 2026-27), barcelona economia (TG1115 2026-27), barcelona medicina (**ricostruita**, 6 anni / 360 ECTS, TG1046; corretto il refuso "Bilogía").
- **Francia**: pantheon droit (fiche 2027-28) ed economia track inglese (nomi inglesi ufficiali corretti, +10 voci), sorbonne lettres modernes e PASS (MCC 2025-26), ens-lyon x2, paris-saclay L1 MI, sciences-po (ridotto alle sole componenti verificabili; major corretto in "Political Science - Political Humanities").
- **Italia**: bologna giurisprudenza (regolamento 2026/27) ed energetica (piano 2026/27), polimi ingegneria civile (manifesto 2026/27) e design (regolamento 2026/27; tolto "Interdisciplinary Workshop", non presente).
- **Svizzera**: eth matematica e informatica, epfl IN e GM (plan d'études 2026-27), basel (Wegleitung 2025), geneva BARI (guide 2025/26; tolta la tesi non verificata), **uzh BWL** (Studienordnung SO22 V2.0, in vigore dal 1.8.2026, A4.3-A4.4: coincide voce per voce), **uzh law** (**ricostruito** dalla tabella ufficiale ius.uzh.ch/en/studies/study-courses/bachelor.html: 60 + 120 = 180 ECTS, con semestri), bern economics (resta solo la Bachelorarbeit: la brochure ufficiale non elenca i moduli).
- **Belgio**: ku-leuven economia e ingegneria (onderwijsaanbod 2026), ghent handelswetenschappen (structuur 2026-27), uclouvain (prog-2026-ecge1ba).
- **Danimarca**: copenhagen x3 (studier.ku.dk, undervisning og opbygning), dtu softwareteknologi (studieplan), aarhus datalogi.
- **Svezia**: kth x3 (**ricostruiti**, utbildningsplan HT2026 åk 1-3), uppsala juristprogrammet / ekonomie kandidat / läkarprogrammet (pagine programma uu.se; medicina a livello di Stadium perché il dettaglio è solo nella studieplan), **chalmers** Datateknik (programplan TKDAT 2026/2027, anno 1: stessi 8 corsi), **gothenburg** (**ricostruito** per semestre dalla pagina "Ekonomie kandidatprogrammet: termin 1-6", aggiornata 18.6.2026; il vecchio blocco generico "Business Administration 30 ECTS" sostituito dai 6 corsi reali; "Handelsrätt" 12 hp, non "International Commercial Law").
- **Norvegia**: **oslo** samfunnsøkonomi (uio.no, oppbygging: 11 obbligatori + 2 elettivi ECON, 40-gruppe, fritt emne).
- **Portogallo**: porto L.EIC (plano de estudos 2026).

### Tolti perché non verificabili (piano lasciato vuoto o ridotto)
- **humboldt-berlin** filosofia e scienze sociali: 17 nomi solo in inglese, il regolamento ufficiale (AMB 42/2024) è dietro un controllo anti-bot che non aggiro. Corsi tolti, descrizione invariata.
- **leipzig** psicologia: il sito è stato ristrutturato e tutte le pagine/PDF del corso danno 404. Restano 4 moduli col nome ufficiale confermato (Einführung in die Psychologie, Methoden der Psychologie I, Biologische Psychologie, Bachelorarbeit 10 LP); tolti gli altri 7 e i crediti in conflitto tra fonti.
- **unil** management ed economics: elenchi segnaposto tolti (hecnet.unil.ch irraggiungibile).
- Già vuoti, restano vuoti: leiden law (il sito risponde "Access Blocked"), lyon, bern medicine, geneva BASCRI.

### Da controllare a mano
- **fau-erlangen/molecular-medicine** (anno 1 = 67,5 ECTS) e **bochum/it-security** (anno 3 = 68 ECTS): probabilmente moduli che coprono due semestri, non verificato.
- **complutense/political-science** anno 4 = 72 ECTS: falso positivo, le Prácticas (12, facoltative) rientrano nei 54 ECTS di optativas, come scritto sotto il nome.
- **tartu** x2: come nel giro precedente.
- Programmi già in inglese: controllato a campione solo Paris 1 (aveva errori); gli altri ~125 vanno confrontati con il piano ufficiale.
- Fonte e data per singolo bachelor non sono ancora visibili sul sito (per ora solo in questo log).
- **Seed non eseguito.**

## 2026-11-14 — Testo dei programmi contro dati dei corsi (VERIFY mirato)

Origine: confronto tra la `description` di ogni bachelor e i suoi `courses[]`. Lo stesso fatto (crediti, anno) è scritto in due posti indipendenti, e /compare e la pagina Apply li mostrano uno sotto l'altro.

### Verifiche
- **UK, 19 programmi — unità dei crediti.** Il testo usava i crediti britannici ("each worth 30 credits"), la lista corsi gli ECTS ("15 ECTS"): conversioni giuste, ma due numeri diversi per lo stesso fatto. Ora il testo è in ECTS, con la cifra UK tra parentesi alla prima occorrenza (es. "15 ECTS (30 UK credits)"). Lista corsi invariata. Programmi: ucl/economics, kings-college-london/law, warwick/economics (CATS), manchester, leeds, sheffield, queen-mary, liverpool, newcastle, cardiff e reading/computer-science (liverpool, newcastle e cardiff anche economics), bristol, durham, birmingham, surrey/economics, queens-belfast/computer-science.
- **imperial/computing**: il testo diceva "eight core lecture modules of 5 ECTS each". Sono **sette** moduli: sei da 5 ECTS più *Discrete Mathematics, Logic and Reasoning* da **10 ECTS**, oltre a Computing Practical 1 (20), per un totale di 60. Corretto il testo e aggiunti i 10 ECTS al corso, che ne era privo. Fonte: Programme Specification G400 BEng Computing 2026-27, imperial.ac.uk/media/imperial-college/study/programme-specifications/computing/2627/G400-BEng-Computing-2026-27.pdf (p. 8).
- **gothenburg/business-economics**: il testo ("30 credits each of business administration and economics, plus 15 of statistics and 15 of commercial law") è **corretto**. Sbagliata invece la collocazione per anno nei dati (anno 1 = 69 ECTS). Economics in Practice spostato all'anno 2 (semestre 3). Statistics diviso in 1a (8, anno 1) e 1b (7, anno 2). Commercial Law diviso in Introduction (3, anno 1) e International Commercial Law (12, anno 2). Ora anno 1 = 59 + 1 di corso introduttivo, anno 2 (sem. 3) = 30. Fonti: syllabus S1EKA valido da HT2026, studentportal.gu.se/sites/default/files/2025-09/S1EKA%20H26-%20%28engelska%29.pdf; piano per semestre su studentportal.gu.se/en/programme/bachelors-programme-in-business-and-economics.
- **uc3m/international-studies**: i 54 ECTS di elettivi erano tutti all'anno 3 (anno 3 = 102, anno 4 = 18). Divisi secondo il piano attuale: 12 ECTS all'anno 3 (sem. 2) e 42 all'anno 4 (24 + 18). Testo invariato, era già corretto. Fonte: uc3m.es/bachelor-degree/international-studies (piano modificato 2023, rivisto 2025).
- **heidelberg/molecular-biotechnology**: mancava il modulo di Schwerpunkt del sesto semestre (12 LP, uno a scelta tra Bioinformatica, Chimica biofisica, Ricerca sui farmaci), già citato nel testo: aggiunto, anno 3 = 60. L'anno 1 a 72 ECTS **non è un errore**: tre moduli (Chimica organica, Biologia speciale I, Competenze trasversali I) si svolgono nei semestri 2-3 e sono elencati all'anno di inizio. Registrato come eccezione documentata in `check-universities.ts`. Fonte: Studien- und Prüfungsordnung B.Sc. Molekulare Biotechnologie vom 04.02.2025, Anlage 1, backend.uni-heidelberg.de/de/dokumente/studien-und-pruefungsordnung-molekulare-biotechnologie-ba-2025-02-04/download.
- **trinity-dublin/computer-science**: segnalato come "crediti UK", è un falso positivo. In Irlanda i crediti sono già ECTS: nessuna modifica.

### Controllo automatico
`check-universities.ts` ha una nuova sezione 5, "Programme text vs course data". Segnala: crediti UK nel testo senza ECTS; un anno sopra 66 ECTS (solo se tutti i corsi dell'anno hanno i crediti); corsi oltre la durata; ranking "Top N" con posizione oltre N; mese di scadenza incoerente con la data. Provato sui dati di prima delle correzioni: trovava 25 casi; dopo, ne restano 4 (sotto). Limite: non legge i conteggi scritti a parole ("eight modules"), quindi il caso Imperial non l'avrebbe trovato da solo.

### Da controllare a mano
- **tartu/business-administration** e **tartu/science-and-technology**: totale 180 ECTS corretto, ma anno 3 = 84 ECTS (elettivi, corsi opzionali ed esame finale tutti all'anno 3). La sequenza per anno è solo nel Study Information System (ois2.ut.ee/#/curricula/80995/details), che è un'applicazione web non leggibile da qui: dati lasciati com'erano.
- **gothenburg/business-economics**: il testo diceva "ending the first year with a business simulation". Nel piano HT2026 non c'è un corso con questo nome: frase tolta (vedi voce 2026-11-14 (2)).
- **fau-erlangen/molecular-medicine** (anno 1 = 67,5 ECTS) e **bochum/it-security** (anno 3 = 68 ECTS): trovati dal nuovo controllo, non verificati in questo giro.
- **Seed Supabase non eseguito**: le modifiche sono solo in `app/data/universities.ts`.

## 2026-11-13 (2) — Corsi verificati per gli ultimi 40 atenei, costi della vita, quiz e chatbot

### Corsi e programmi (fase 2)
Ricostruiti dai piani ufficiali (fonti puntuali nel file di lavoro SOURCES.md): TU Wien (Informatik e Maschinenbau 2025), TU Dresden (SO 2025), Complutense (Derecho Plan 2020, Ciencias Políticas Plan 2023), Padova, Bonn (PO 2024), Amburgo (nuova PO da ottobre 2026), UAB (piano 1632), FAU (PO 2023), Twente (2026-27), Tubinga (MHB 2026), ISEG Lisbona (piano 2025-26), Friburgo (LAS), tutti e 5 i programmi di Maastricht (OSP 2026-27, ELS 2024-25, Psicologia curriculum 2024), Porto (L.EIC e FEP), Gottinga (nuovo VWL 2026-27), Colonia (PO 2021), Charles (BEF e LAH), UC3M, Sciences Po, Tartu, Lussemburgo, Bochum, Tilburg (3 programmi 2026-27), Würzburg (MHB 2025), IE (3 programmi), Magonza (PO 2023).

Errori trovati, non solo dettagli:
- **Programmi inesistenti o chiusi:** Maastricht *Fiscal Economics* non accetta iscritti dal 2023 -> rimosso. Charles *Economics, Finance and Management* non esiste -> è *Economics and Finance (BEF)*. Maastricht "Economics, Business and Economics" -> *Economics and Business Economics*.
- **Piani inventati sostituiti:** IE (tutti e 3), Tilburg (tutti e 3), Maastricht (tutti), TU Wien (tutti i corsi a 6 ECTS, tesi 12 invece di 10), Porto (corsi da 7,5 ECTS inesistenti), Colonia, Tubinga, Würzburg e Bochum (voci generiche tipo "Mathematics foundations"), Sciences Po ("9 campus", "anni 2-3 a Parigi": in realtà 7 campus e terzo anno all'estero).
- **Lingua sbagliata:** FEP Porto e ISEG Lisbona hanno un Economics **in inglese** (30 posti) -> aggiornati; Bonn Economia si può seguire in tedesco **o** inglese; Maastricht Fiscal Economics era misto.
- **Ammissione:** Bonn Economia è ad **accesso libero** (non 15 luglio): iscrizione online giugno-30 settembre, tedesco B2 + inglese B2.
- **Tasse:** Charles 5.000-7.000 €/anno per i corsi in inglese (prima mostrava "Free tuition"); Tartu 4.200-6.000 €; Strathclyde etichettata 2027-28.
- **Affermazioni rimosse perché non verificabili o false:** UAB "seconda in Spagna" (in QS 2027 è terza dopo UB e Complutense), IE "elite"/"82% non spagnoli", Tilburg "top 100 Economics", Bochum "leader europeo", Complutense "a due passi dal Parlamento", Bonn "capitale fino al 1999" (lo era fino al 1990, sede del governo fino al 1999).
- **Non verificabili oggi:** Lione 2 (pagine corsi dietro login: elenco corsi tolto, descrizione con la struttura verificata), Lipsia (sito offline per attacco informatico: dati lasciati com'erano), Pompeu Fabra (download bloccati: primo anno coerente con il piano ufficiale).

### Costo della vita (fase 3)
Dalle stime ufficiali: Copenaghen 1.280-1.800 €, Dublino 1.735-2.445 € (prima 1.200-1.600, sottostimato), Cork 1.130-1.550 €, Stoccolma e KTH 960-1.090 € (prima 1.100-1.500), Helsinki 900-1.250 €, Aalto 800-1.300 €; Oslo confermato.

### Quiz e chatbot (fase 4)
- **Quiz** (`app/quiz/page.tsx`): i tratti scritti a mano coprivano 30 atenei, gli altri 91 prendevano 0 e non venivano mai consigliati. Ora materie, quota di corsi in inglese, fasce di costo, posizione QS e capitale sono calcolati dai dati per tutti i 121; i tratti d'opinione già scritti (stile di studio, vita in città) restano.
- **Chatbot** (`app/api/chat/route.ts`): corretti i fatti per paese (Olanda €2,771 e non ~€2,300; Francia €178 + €105; BAföG non "dopo 3 mesi" ma di norma dopo 5 anni di residenza; Belgio, Irlanda, Germania con cifre reali) e aggiunti Italia, Svizzera, Austria, Portogallo e Regno Unito.

### Da fare a mano
- **Seed Supabase non eseguito**: va lanciato da Nicolò (il sito legge i corsi da Supabase; finché non si lancia, online restano i dati vecchi). Il seed ora cancella le righe non più nel file (es. Fiscal Economics).
- Deploy su Vercel per quiz, chatbot, pagina Apply e requisiti.

## 2026-11-13 — "What you need to apply" rifatto per tutti i 121 atenei (ingresso 2027-28)

Prima: `universityMeta.ts` copriva 30 atenei su 121, con scadenze tutte del 2026 (già passate, la pagina Apply mostrava "-227d left") e requisiti generici, alcuni sbagliati (Lyon puntava a Lyon 1, Polimi "for English-taught programmes"). Gli altri 91 atenei non mostravano la sezione.

Ora: 121/121, scritti per chi ha il **Diploma di Esame di Stato italiano** (cittadino UE), dalle pagine ufficiali degli atenei e delle piattaforme nazionali, verificate il 12-13/11/2026. Ogni link di candidatura risponde (controllo HTTP; Parcoursup, CEU e Aalto bloccano i client automatici ma le pagine esistono).
- **Regola sulle date:** "D Month YYYY" solo se confermata per il 2027 (o fissata per legge, come il 15 luglio tedesco); altrimenti "Expected <mese> 2027" con il calendario 2026 spiegato nei requisiti (Spagna, Portogallo, Italia esclusa Bocconi/Polimi, VUB, UCLouvain, Tartu, Lussemburgo, TU Wien, RWTH). Il conto alla rovescia compare solo per le date confermate e mai negativo.
- **Borse:** "Available" solo dove ho verificato una borsa aperta a studenti UE (Bocconi, IE). Sciences Po corretto: la Émile Boutmy è solo per non-UE; gli studenti UE pagano una retta in base al reddito.
- **Scoperte rilevanti per gli utenti:** Medicina a Berna è chiusa a chi non ha residenza svizzera; all'Università di Copenaghen tutti i bachelor sono in danese; in Portogallo un cittadino UE entra dal concorso nazionale DGES anche a NOVA (non dalla procedura internazionale); in Norvegia la scadenza del 1° marzo vale solo per categorie speciali (per chi ha diploma estero: 15 aprile); da quest'anno Polito usa solo test CISIA in presenza; Padova Psychological Science ha 55 posti; Lipsia ha il sito offline dopo un attacco informatico (fine ottobre 2026), link alla homepage.
- **Pagina Apply** (`app/universities/[id]/apply/page.tsx`), stessa interfaccia, contenuti non più generici: il passo "Language proof" mostra i requisiti di lingua dell'ateneo invece di IELTS 6.0/TOEFL 80 fissi; "Submit" nomina la piattaforma reale (UCAS, CAO, Studielink, Parcoursup, optagelse.dk...) invece di "Create a Studielink account" per tutti; lettera motivazionale e CV non più "REQUIRED" ovunque; tolti i riferimenti olandesi (BRP) dai passi finali. Nuovo campo opzionale `applicationPlatform` nei meta.
- **Tipo `Course.year`** esteso a 6: i corsi di Medicina al 6° anno (LMU, Semmelweis) facevano fallire `tsc`.

### Fonti principali per paese
- Regno Unito/Irlanda: pagine "international qualifications/Italy" di ogni ateneo; UCAS (13/1/2027 18:00; Oxbridge 15/10/2026); CAO (1/2/2027 17:00).
- Olanda: Studielink (numerus fixus 15/1/2027; altri 1/5/2027) e pagine d'ammissione di ogni corso.
- Germania: pagine studio di ogni ateneo; hochschulstart DoSV; uni-assist VPD (TU Berlin, FU, LMU dal SoSe 2027, Würzburg, Lipsia). Colonia: candidatura diretta UE (non uni-assist).
- Svizzera: swissuniversities (diploma italiano: 70/100 e materie), ETH (1/12/2026-31/3/2027, tedesco C1), EPFL (30/4/2027, Liceo Scientifico 80/100 e 8 in matematica e fisica, francese B2), UZH/UNIGE/UNIL (30/4, 28/2 con visto), Basilea (1/2-30/4/2027), Berna (30/4; medicina solo con status svizzero).
- Austria: Uni Wien Aufnahmeverfahren VWL (1/3-4/5/2027, 353 posti); TU Wien Informatik (2026: 1/4-4/5, 670 posti, C1); CEU (round 2/2, 15/4, 15/7/2027).
- Francia: Parcoursup 2027 (voeux 18/1-11/3, conferma 1/4); Sciences Po procedura internazionale (1/3/2027); Polytechnique Bachelor (round 6/1 e 8/2/2027); PSL IBSAI.
- Italia: Bocconi (sessioni Winter 25/11/2026-26/1/2027, Spring 8-27/4/2027); Polimi TOL 2027; Sapienza/Padova/Polito bandi 2027-28 non ancora pubblicati; Unibo libero accesso con TOLC.
- Spagna: UNEDasiss; preiscrizione Catalogna (2026: 2-26/6); UCM, UAM (note di taglio 2026-27), UC3M; IE (round 15/1 e 5/3/2027).
- Portogallo: DGES (equipollenza + prove d'ingresso; 1ª fase 2026 a fine luglio); NOVA SBE National Call.
- Nordici: optagelse.dk (15/3/2027 12:00), universityadmissions.se (15/1/2027 internazionale; 15/4/2027 nazionale), Samordna opptak (15/4/2027), Studyinfo (Helsinki 5-19/1/2027 gruppo SAT; Aalto 7-22/1/2027).
- Belgio: KU Leuven (UE fino al 22/9/2027; starttoets ingegneria 1/7 o 21/8/2027), UGent (1/6), VUB, UCLouvain (equivalenza FWB, francese B2).
- Altri: Charles (FSV 28/2/2027; FHS 31/3/2027), Semmelweis (31/5/2027), Tartu (DreamApply, 15/4), Lussemburgo (apertura 1/2/2027).

## 2026-11-12 (3° giro) — Verifica corso per corso, atenei non-UK fino a QS #168 [completato il 13/11, vedi sopra]

Fonti puntuali per ogni ateneo in scratchpad SOURCES.md (sezioni "FASE B"). Sintesi:
- **Ricostruiti da piani di studio ufficiali**: eth-zurich, epfl, tu-munich, bocconi (offerta 2027-28 ristrutturata: Management, Finance, Economics, Management and Computer Science, IPG), ecole-polytechnique, tu-delft, ku-leuven, amsterdam, lmu-munich, lund, sorbonne, trinity-dublin, kth, heidelberg, polimi, uppsala, copenhagen, fu-berlin, uzh, ucd, dtu, kit-karlsruhe, sapienza, utrecht, leiden, bologna, helsinki, aalto, aarhus, vienna, erasmus, basel, ghent, tue, tu-berlin, wageningen, groningen, stockholm.
- **Corsi inesistenti sostituiti**: Sapienza (Management and Computer Science = LUISS; Civil Engineering for Risk Mitigation = Politecnico) -> Applied Computer Science and AI; Lund, Stockholm, Aarhus, UCD, Ghent, Helsinki: sostituiti con i programmi reali (in inglese dove esistono).
- **Lingua corretta**: UvA Computer Science (olandese), Polimi (italiano), Bologna Ing. Energetica (italiano), Copenhagen CS (danese).
- **Errori fattuali corretti**: Aalto "#1 in Finlandia" (falso in QS 2027), Ghent "più alta in Belgio" (falso), Uppsala Medicina 6 anni/360 crediti (non 5.5), LMU Medicina/Giurisprudenza senza ECTS inventati, Vienna descrizione tasse contraddittoria, ranking QS 2026 superati rimossi da varie descrizioni.
- **Costi vita da fonte ufficiale**: Zurigo, Losanna, Monaco, Amsterdam, Delft, Lovanio, Lund, Palaiseau/Orsay. Etichette tasse nordiche allineate a 2027-28 (gratuità UE per legge).
- **Codice**: seed.ts ora elimina corsi/bachelor non più nel file (94 righe orfane erano online); utils/universities.ts ordina i corsi per indice; university-coords.ts +34 coordinate mancanti (mappa).

### Da controllare a mano
- Corsi vuoti o parziali: leiden (Law), geneva (BASCRI), bern, humboldt-berlin (sito con anti-bot), rwth-aachen (PO 2022 non trovata), aarhus (Datalogi).
- Non ancora verificati corso per corso: tu-dresden, tu-wien, complutense, padua, bonn, hamburg, uab, fau-erlangen, twente, tuebingen, lisbon, freiburg, maastricht, porto, goettingen, pompeu-fabra, cologne, charles-prague, uc3m, sciences-po, tartu, muenster, luxembourg, bochum, tilburg, wuerzburg, ie-university, mainz, leipzig, lyon.

## 2026-11-12 (2° giro) — Copertura top-100 QS Europa + verifica del catalogo [completato il 13/11]

Richiesta di Nicolò: prima del lancio di lunedì, avere almeno le **prime 100 università europee** e rendere perfetti tutti i dettagli (corsi, nomi, crediti). Interpretazione dichiarata: prime 100 europee del **QS World University Rankings 2027** (la stessa fonte del campo `ranking`); "perfetto" = ogni dato verificato su fonte ufficiale **oppure** omesso, mai stimato.

### Fase A — 31 atenei aggiunti (90 -> 121)
Delle prime 100 europee QS 2027 ne mancavano 32. Esclusa **Lomonosov** (Mosca): per uno studente UE oggi non è un'opzione reale. **IP Paris** considerata coperta dal record École Polytechnique.
- **Regno Unito (19):** Birmingham, Leeds, Sheffield, Nottingham, Queen Mary, Southampton, St Andrews, Bath, Exeter, Liverpool, Newcastle, York, Lancaster, Queen's Belfast, Cardiff, Reading, Loughborough, Strathclyde, Surrey.
- **Francia (4):** Université PSL (bachelor in AI interamente in inglese), Paris-Saclay, ENS de Lyon (unico accesso diretto: CPES Sciences et Société), Paris 1 Panthéon-Sorbonne (con l'**International Track in inglese** dell'economia).
- **Altri (8):** VU Amsterdam, Politecnico di Torino, Autónoma de Madrid, Central European University, UCLouvain, Oslo, Chalmers, Göteborg.
- Regola di inclusione: almeno un bachelor a iscrizione diretta. Oslo, UCLouvain e Paris-Saclay, scartati mesi fa per assenza di bachelor in inglese, entrano ora con la lingua reale dichiarata.
- 54 bachelor, 695 corsi, 406 con crediti ufficiali. Fonti per ogni ateneo nel file di lavoro (tasse, piani di studio, costo della vita).

### Criteri adottati e da conoscere
- **Costo della vita UK:** ogni ateneo usa basi diverse (Leeds 52 settimane, St Andrews 38 con alloggio catered, Sheffield nessun totale). Per tutti i nuovi atenei UK fuori Londra uso il requisito ufficiale UKVI **£1.203/mese** (domande dal 30/11/2026); Londra e Glasgow seguono la regola "stessa città". I record UK preesistenti restano su stime d'ateneo eterogenee: **decisione da prendere** (normalizzare o no).
- **Crediti UK convertiti in ECTS** (2 crediti UK = 1 ECTS, QAA). Bath dichiara già ECTS; LSE convertita dalla struttura dichiarata (12 unità in 3 anni = 60 ECTS/anno).
- **Francia:** gli ECTS sono per UE (gruppi di corsi), non per corso -> omessi per struttura, non per buco.
- **Valute:** SEK e NOK convertite al cambio di riferimento BCE dell'11/11/2026 (il parser non riconosce le corone e le leggerebbe come euro).

### Fase B — verifica del catalogo esistente (in corso)
- **Ranking:** 66 campi riallineati a QS 2027 con formato unico "Top N QS (#posizione, 2027)"; 7 atenei ne erano privi. Bocconi: "Top 10 in Europe for Business" (senza fonte) -> **#10 al mondo Business & Management** (QS by Subject 2026, verificato). Semmelweis aggiornato al 2026. Sciences Po: "Top 5 for Social Sciences" (senza fonte) -> #354 generale.
- **Pulizia automatica:** 77 righe segnaposto rimosse ("Elective 1", "Electives", "Optional Modules"...), 59 crediti "CP"/"EC" -> "ECTS".
- **12 atenei UK preesistenti ricostruiti** da pagine ufficiali 2027: tasse al 2027-28 (+£10.050 home), moduli reali con crediti, via 71 crediti "n/a" e **due parole italiane** ("opzionale" a Edinburgh, "fino a 2" a Warwick). Errori trovati: Oxford PPE aveva corsi del 2°-3° anno messi al 1°; Oxford Engineering è un MEng di 4 anni (non "3-4"); UCL Economia ridisegnata per il 2027 (il 3° anno è tutto opzionale); costo della vita aggiornato alle stime ufficiali 2027-28 di Oxford (£1.475-2.175), Cambridge (£1.330), Edinburgh (£1.546). Aggiunto Computer Science a Cambridge.
- **Record "lyon"**: era intestato a "Université de Lyon", una federazione che non rilascia lauree, mentre il bachelor era di Lyon 2. Corretto in **Université Lumière Lyon 2** (QS 1001-1200).

### Stato
121 atenei, 212 bachelor, 2.791 corsi (74% con crediti). Etichette: 2026-27: 77 | 2027-28: 43. Restano da riverificare corso per corso **75 atenei preesistenti non britannici**.

## 2026-11-12 — ADD Cork, Bruxelles, NOVA + VERIFY: chiusi i due flag di Spagna e Italia

Catalogo da **87 a 90**. Primo giro condotto con il metodo nuovo: lo script `check-universities.ts` ha deciso dove spendere la ricerca esterna, invece di sceglierlo io. I due flag aperti sono stati entrambi risolti, e lungo la strada e' saltato fuori un errore che il sistema delle etichette **non poteva** intercettare.

### Lo script ha funzionato come previsto
Prima esecuzione del giro: due flag, Spagna (le tre catalane a 2025-26) e Italia (bologna a 2025-26 piu' i tre pubblici dietro a Bocconi). Tutta la ricerca esterna di questo giro e' andata li'. Nessun tempo speso a rileggere record gia' a posto.

Dopo le correzioni: **zero record a 2025-26**, flag Spagna chiuso. Resta il solo flag Italia, che il giro precedente aveva gia' qualificato come rumore di calendario (tre atenei pubblici confrontati con una privata che pubblica in anticipo). Comportamento corretto.

### Verifiche
- **barcelona, uab, pompeu-fabra** — etichetta **2025-26 -> 2026-27**, cifre invariate. Il **Decret 96/2026** del 16 giugno mantiene il prezzo del credito a **17,69 €** anche per il 2026-2027, quindi 60 crediti restano €1.061. Confermato sulla pagina prezzi ufficiale della UB, che cita il decreto per nome. Era una verifica dovuta da due giri.
- **bologna** — etichetta **2025-26 -> 2026-27**, cifre invariate. Verificate entrambe sulle tabelle ufficiali 2026/2027: la quota fissa che **tutti** pagano a prescindere dall'ISEE e anche in caso di esonero totale e' **157,04 €** (tassa regionale €140 + bollo €16 + assicurazione €1,04), e il tetto del contributo per i corsi di primo ciclo e' **2.040,00 €**, con alcuni corsi maggiorati fino a €2.805 (Genomics) e €2.550 (i tre linguistici).
- **ucd** e **trinity-dublin** — contribution **€2.500 -> €2.350**. Vedi sotto: non e' una rietichettatura, e' una correzione.

### L'errore che le etichette non potevano trovare
Il **Budget 2027 irlandese**, presentato il 6 ottobre, ha ridotto la student contribution di €150 **in modo permanente**, da €2.500 a €2.350. Il punto delicato e' **a quale anno si applica**, e qui le fonti sembravano contraddirsi:

| Fonte | Cosa dice |
|---|---|
| Citizens Information (servizio statale, pagina aggiornata 15 ott 2026) | €2.350; chi ha gia' pagato per il **2026-2027** riceve un rimborso di €150 dal proprio ateneo |
| UCD, pagina student contribution (aggiornata 6 ott 2026) | ancora €2.500, con un avviso: "we are aware of the change... updates will be published as soon as full details are available" |
| UCC, schedule EU undergraduate **2026/27** | due colonne affiancate: **Pre-Budget 2027 €2.500 / Post-Budget 2027 €2.350** |

La terza riga chiude la questione: e' un ateneo che pubblica entrambe le cifre **sullo stesso anno 2026/27**. Quindi la contribution effettiva per il 2026-27 e' €2.350, e i due record irlandesi in catalogo erano sbagliati.

**Perche' questo caso e' istruttivo.** Le etichette d'anno intercettano la *deriva* — un record fermo a un anno vecchio. Qui l'etichetta diceva 2026-27 e l'anno **era** giusto: a cambiare era la cifra *dentro* l'anno gia' etichettato, per una decisione di bilancio presa a ottobre. Nessun controllo interno poteva vederlo, perche' i tre record irlandesi sarebbero stati sbagliati **tutti insieme e allo stesso modo**, quindi coerenti fra loro. Serve una fonte esterna, e serve sapere **quale** fonte ha autorita' sulla grandezza: la contribution la fissa lo Stato, gli atenei la incassano, quindi le pagine degli atenei possono restare indietro e non fanno fede. Da aggiungere allo scanning: **dopo la legge di bilancio di un paese, riverificare i suoi record anche se l'etichetta e' dell'anno giusto.**

- **Levy UCD confermato**: €254 per il 2026/27, dalla pagina UCD. Lasciato invariato. UCD applica anche un contributo AMLÉ di €5 per il 2026-2027 che il record non conta: scarto di €5 noto e volutamente non inseguito, per non aumentare la superficie d'errore su una cifra irrilevante per una decisione.

### Aggiunte
- **ucc** (University College Cork, 🇮🇪) — 2 bachelor: Commerce (BComm, 4 anni) e Computer Science (BSc, 4 anni), curricula del primo anno dalle pagine ufficiali di corso. Tuition **€2.350 + €210 capitation**; non-UE €16.300–€56.100. Living **€1.200–€1.600/mese**. Ranking **#220 QS (2027)**. Porta l'Irlanda da 2 a 3 atenei e, soprattutto, e' il terzo record sulla stessa base di calcolo degli altri due: contribution + fee d'ateneo, confrontabili a colpo d'occhio.
- **vub** (Vrije Universiteit Brussel, 🇧🇪) — 2 bachelor in inglese: Business Economics (Solvay) e Social Sciences (in co-titolo con Ghent). Tuition **€1.181/anno**, living **€1.000–€1.300/mese** dalla tabella costi di VUB. Ranking **#295 QS (2027)**. Sblocca il Belgio, fermo a 2 da quando UCLouvain, ULB e Anversa erano state scartate per assenza di bachelor interamente in inglese: VUB ne ha tre.
- **nova-lisbon** (NOVA University Lisbon, 🇵🇹) — 2 bachelor Nova SBE: Economics e Management, con **English Track** in cui tutte le lezioni dei tre anni sono in inglese. Tuition **€697 (UE) / €7.500 (non-UE)**, quest'ultima dalla pagina fees di Nova SBE. Ranking **#337 QS (2027)**.

### Due dati ricavati per struttura, non dalla pagina del singolo ateneo
Dichiarati qui perche' sono inferenze, non letture dirette, e vanno sapute:
- **VUB €1.181**: letto dalla tabella EEA 2026-2027 di VUB (fisso €305,40 + €14,60/ECTS × 60). E' la tariffa del **decreto fiammingo**, non un prezzo d'ateneo — ed e' infatti identica a quella gia' in catalogo per KU Leuven e Ghent, e a quella pubblicata da Anversa. Tre riscontri indipendenti sulla stessa cifra.
- **NOVA €697**: e' il tetto nazionale portoghese, confermato da un **despacho ufficiale di NOVA FCT per il 2026/2027** ("propina anual de licenciatura 697,00 €, estudantes nacionais ou de estados membros da União Europeia"). Nova SBE non pubblica la propina UE sulla propria pagina fees, che riporta solo la tariffa internazionale. Stessa logica usata per gli undici olandesi sullo statutory nazionale.

### Non applicato di proposito: Fiandre 2027-28
VUB pubblica **gia'** la tabella EEA **2027-2028**: fisso €317,70 + €15,20/ECTS = **€1.229,70** per 60 crediti. Varrebbe per tutti e tre i belgi, visto che e' tariffa di decreto. **Non l'ho applicata**, perche' nessun secondo ateneo fiammingo l'ha ancora pubblicata e un solo riscontro non basta per muovere tre record: la migrazione olandese dei €2.771 si appoggiava alla pubblicazione del governo, non a un ateneo. La cifra e' verificata e pronta: appena UGent o KU Leuven pubblicano, i tre record belgi si spostano insieme a 2027-28.

### Verifica
`tsc --noEmit` pulito. 90 atenei, 157 bachelor, zero id duplicati, **90/90** con tuition e living derivabili. Nessuna citta' con costo di vita divergente (nova-lisbon allineato a lisbon, stessa citta'). Distribuzione etichette: **2026-27: 78 | 2027-28: 12**.

### Da controllare a mano
- **Fiandre 2027-28**: vedi sopra, migrazione pronta in attesa di una seconda fonte istituzionale.
- **Irlanda 2027-28**: con il taglio dichiarato permanente, €2.350 dovrebbe reggere, ma nessun ateneo ha ancora pubblicato lo schedule 2027-28 aggiornato — UCC ne pubblica uno che riporta ancora €2.500, compilato prima di ottobre.
- **Living cost di Cork**: €1.200–€1.600 viene dalla tabella UCC (house share + spese), e risulta **identico a Dublino**. Puo' essere corretto, ma e' controintuitivo e merita un riscontro su una seconda fonte.
- **Trinity, totale levy**: invariato, non pubblicato come cifra unica.
- **Berlino e Losanna**: livello assoluto da riancorare, invariato.
- **Francia**: ancora nessun candidato con bachelor interamente in inglese e tariffa annuale pubblicata.
- **Profondita**: 39 atenei su 90 con un solo bachelor. I tre aggiunti oggi ne hanno due ciascuno, quindi il rapporto migliora senza che il numero assoluto cambi.

## 2026-11-11 (2° giro) — Opzione C: etichetta dell'anno accademico su tutti i record

Implementata l'opzione C decisa da Nicolo': ogni stringa `tuition` dichiara ora l'anno accademico a cui si riferisce la cifra, e la deriva diventa rilevabile da uno script invece di dipendere dall'attenzione di chi fa il giro. Catalogo fermo a **87**.

### Scoperta che ha cambiato l'implementazione
Prima di toccare i record ho letto il commit `3786734 "University costs in simple English"` (Lorenzo, 27 settembre): aveva tradotto le 87 stringhe in inglese semplice **e aggiornato la skill**, fissando una convenzione precisa — note brevi fra parentesi, *niente dettagli tecnici come prezzo a credito o nomi di tasse locali*. Nel farlo aveva rimosso i riferimenti d'anno che alcune stringhe contenevano (es. `fu-berlin` aveva "WS 2026/27").

Due conseguenze:
1. **La mia modifica del giro precedente violava quella convenzione.** Avevo scritto `student centre levy` e `Free Fees Initiative` su ucd e trinity-dublin: nomi di tasse e di schemi locali, esplicitamente esclusi. Riscritte nello stile di Lorenzo (`+ €254 student fees`, `+ ~€205 student fees`), mantenendo la sostanza della correzione, cioe' la stessa base di calcolo per i due atenei irlandesi.
2. **Gli anni erano stati rimossi perche' nulla li documentava.** Rimetterli senza aggiornare la skill avrebbe significato farli rimuovere di nuovo al prossimo riordino. Quindi l'opzione C include l'aggiornamento di `SKILL.md` e `references/schema.md`.

### Formato scelto
`", 2026-27"` subito dopo la cifra UE, dentro il **primo segmento** (quello che `universityCosts.ts` legge). Esempi: `"€2,771/year, 2027-28"`, `"Free for EU students, 2026-27"`, `"€1,061/year, 2025-26 (EU; up to 80% off...)"`.

Due vincoli hanno determinato la forma:
- **Trattino corto per l'anno, lungo per gli intervalli di prezzo.** `2026-27` usa `-`, un range come `€157–€2,040` usa `–`. Il parser riconosce come intervallo solo il trattino lungo, quindi i due non si confondono mai.
- **Anno nel primo segmento, non in coda alla stringa.** Su `aalto` ("Free (EU/EEA) / €12,000/year (non-EU)") una regola "dopo il primo /year" avrebbe etichettato la cifra **non-UE**. Inserendo a fine primo segmento si ottiene `"Free (EU/EEA), 2026-27 / €12,000/year (non-EU)"`.

### Un bug che l'opzione C avrebbe introdotto, trovato prima di applicarla
Aggiungere l'anno alle 7 stringhe `"Free for EU students"` avrebbe **rotto il parser**. La guardia che distingue "gratis" da "zero euro" si basava sull'assenza di cifre nel segmento (`!/\d/.test(segment)`), introdotta il 10 agosto per il caso irlandese "Free Fees Initiative". Con l'anno in coda il segmento contiene `2026` e `27`: la guardia non sarebbe scattata e Copenhagen, DTU, Aarhus, KTH, Lund, Stockholm e Uppsala avrebbero derivato **€2.026 invece di €0**.

Corretto in `utils/universityCosts.ts`: la guardia ora cerca una cifra **legata a una valuta** (`[€£$]\s?\d`, `CHF\s?\d`, `\d\s?(?:EUR|GBP|CHF|USD)`) invece di una cifra qualsiasi. Piu' robusta anche in generale: distingue un prezzo da un numero che non e' un prezzo.

### Verifica: le etichette non hanno cambiato un solo numero
Snapshot dei valori derivati (tuition, living, total per tutti gli 87 atenei) prima e dopo. Il diff contiene **esattamente e solo** le 12 migrazioni volute — 11 olandesi e Bocconi. Gli altri 75 record sono numericamente identici. I 7 "free" restano a `EUR:0-0`.

### Migrazioni applicate al 2027-28
- **Paesi Bassi (11 atenei)**: €2.694 -> **€2.771** (statutory nazionale 2027-28, indicizzazione +2,85%, pubblicata dal governo a novembre). maastricht, amsterdam, erasmus, groningen, tu-delft, leiden, utrecht, tilburg, twente, tue, wageningen.
- **bocconi**: €17.000 -> **€17.700** (retta piena 2027-28).

Restano al **2026-27** i 71 record i cui dati sono stati verificati per quell'anno, e al **2025-26** quattro record le cui fonti erano esplicitamente di quell'anno: bologna (tabella "A.A. 2025/2026") e le tre catalane (il prezzo unico di €17,69 a credito e' stato introdotto "dal 2025-2026"). **Non le ho etichettate 2026-27**: sarebbe stato asserire una verifica che non ho fatto. Lo script le segnala, ed e' il comportamento corretto.

### Nuovo: `check-universities.ts`
Script committato nel repo, eseguibile con `npx tsx check-universities.ts`, che raccoglie i quattro controlli diventati routine e li rende ripetibili senza di me. Esce con codice 1 se segnala qualcosa, quindi puo' essere usato come gate pre-commit.

1. **Integrita**: id duplicati, atenei senza bachelor, costi non derivabili.
2. **Stessa citta, stesso costo di vita**: il controllo del 24 agosto.
3. **Deriva dell'anno accademico**: distribuzione delle etichette e, soprattutto, atenei **indietro rispetto ai pari del proprio paese** — il caso azionabile, perche' le tasse sono fissate per paese o regione.
4. **Scostamento tasse per paese**: stampa i gruppi con rapporto oltre 3x per ispezione a occhio.

Esito alla prima esecuzione: `2025-26: 4 | 2026-27: 71 | 2027-28: 12`, con due flag — Spagna (le tre catalane indietro rispetto a Madrid) e Italia (bologna indietro, e i tre pubblici indietro rispetto a Bocconi). Entrambi corretti e azionabili.

Nota sul rumore: il flag italiano confronta tre atenei pubblici con una privata che pubblica in anticipo, quindi segnala un ritardo che e' di calendario, non di manutenzione. E' segnale utile ma va letto, non applicato meccanicamente.

### Perche' questo cambia il modo di lavorare
Finora ogni errore trovato in questa sessione — bologna, sapienza, polimi, complutense, barcelona, trinity, padua — e' stato trovato confrontando il catalogo con se stesso, e **dipendeva dal fatto che io scegliessi di guardare**. Con le etichette e lo script, la deriva si denuncia da sola: il primo passo di ogni giro VERIFY diventa eseguire lo script, e la ricerca esterna si spende solo sui flag.

### Da controllare a mano
- **Tre catalane e bologna (2025-26)**: verificare se le cifre valgono ancora per il 2026-27 e aggiornare l'etichetta. Sono i flag che lo script segnala oggi.
- **Irlanda 2027-28**: dipende dal Budget 2027, non ancora pubblicato.
- **Trinity, totale levy**: non pubblicato come cifra unica per i triennali; `~€205` e' la somma delle componenti pubblicate (sport €137, spazi €34, commencements da €33,75), con il commencements variabile fino a €135.
- **Berlino e Losanna**: coerenti tra loro, livello assoluto da riancorare a fonti ufficiali.
- **Francia**: ancora senza candidati con bachelor interamente in inglese e tariffa annuale pubblicata.
- **Profondita**: 39 atenei su 87 con un solo bachelor, invariato.

## 2026-11-11 — VERIFY: deriva dell'anno accademico, normalizzazione Irlanda

Primo giro dopo una pausa di quasi tre mesi (24 agosto - 11 novembre). La pausa ha cambiato la priorità: i controlli di coerenza interna, diventati routine, sono risultati **tutti puliti**, mentre è emerso un problema di natura diversa e piu' importante — il catalogo e' ancorato a un anno accademico che sta diventando quello sbagliato per chi lo consulta. Catalogo fermo a **87**, nessuna aggiunta.

### Scansione di coerenza: nessuna anomalia
- **Stessa citta, stesso costo di vita**: nessuna divergenza (il controllo introdotto il 24 agosto tiene).
- **Gruppi nazionali**: gli scostamenti rilevati (Germania 164-768, Spagna 1061-29000, Francia 178-15900, Italia 2040-17000) sono tutti **spiegati** — variazione per Land, differenza pubblico/privato (IE, Bocconi, Sciences Po, Ecole Polytechnique). Nessun nuovo caso sospetto.
- **Integrita**: 87 record, zero duplicati, zero atenei senza bachelor, 87/87 con tuition e living derivabili.

### Il file e' stato tradotto in inglese da terzi, il parser ha tenuto
Tutte le 87 stringhe `tuition` sono passate dall'italiano all'inglese dopo il mio ultimo giro (`/anno` -> `/year`, `Gratuita per studenti UE` -> `Free for EU students`, e i decimali dalla virgola al punto: `€189,80` -> `€189.80`). **Zero regressioni** in `utils/universityCosts`: 87/87 valori ancora derivabili, moltiplicatore semestrale corretto (Heidelberg €189.80/semester -> €380/anno, quindi anche il decimale col punto e' gestito), rilevamento "free" corretto, e Bocconi continua a derivare €17.000 e non €0 grazie alla guardia sulle cifre.

E' una conferma della scelta di progetto fatta il 10 agosto: il modulo si aggancia alla **struttura** della stringa (cifre, trattini, separatori) piu' a parole chiave bilingui, non alla prosa italiana. Un parser costruito sulle parole italiane si sarebbe rotto su tutti e 87 i record.

### Verifiche
- **ucd** e **trinity-dublin** — tuition **normalizzate sulla stessa base**. Prima: UCD `~€2,750/year` (contribution + levy sommati), Trinity `€2,500/year` (sola contribution). Entrambi gli atenei sono soggetti **allo stesso schema nazionale irlandese**, con contribution identica di €2.500: la differenza nel file non era reale, era una differenza di *cosa veniva conteggiato*. Stessa famiglia di difetto gia' corretta su pompeu-fabra rispetto a uab e barcelona. Ora entrambi dichiarano €2.500 come cifra di riferimento, con il levy specifico di ateneo indicato a parte: UCD `+€254 student centre levy` (cifra pubblicata da UCD, che riporta anche il combinato €2.754), Trinity `+student levies from ~€205`. **Flag ucd chiuso**, era aperto da quattro giri.
- **trinity-dublin, nota sull'incertezza**: il totale dei levy di Trinity **non e' pubblicato** come cifra unica per i triennali. Le componenti lo sono (sport €137, spazi €34, commencements da €33,75), e ~€205 e' la loro somma minima; il commencements varia fino a €135 secondo titolo e durata. Per questo la stringa dice "from ~€205" e non una cifra secca. La fonte consultata forniva €212,75 dichiarando esplicitamente che era un **proprio calcolo** e non un dato ufficiale: non l'ho ripreso come tale.

### Il problema vero: deriva dell'anno accademico
Chi guarda il sito **oggi** (novembre 2026) si iscrive per l'autunno **2027**, quindi paghera' le tasse **2027-28**. Tutto il catalogo e' invece verificato sul **2026-27**. Ho controllato se i dati del nuovo anno sono disponibili, e il quadro e' **misto**:

| Ateneo / gruppo | 2027-28 | Valore |
|---|---|---|
| Paesi Bassi (11 atenei, statutory nazionale) | **pubblicato** | **€2.771** (da €2.694, indicizzazione +2,85%; il governo la pubblica ogni novembre) |
| Bocconi | **pubblicato** | **€17.700** (da €17.000); waiver Bocconi4Access a €14.160 / €10.620 / €7.080 / €3.540 |
| UCD / Irlanda | **non pubblicato** | dipende dal Budget 2027, non ancora uscito |

Fonti: pagine collegegeld di UvA, Leiden, Radboud (2027-28); unibocconi.it tasse-e-contributi (2027-28, pagina segnata "in aggiornamento"); ucd.ie/students/fees (UCD dichiara di essere al corrente di una modifica nel Budget 2027 senza indicarne l'importo).

**Non ho applicato nessuno di questi aggiornamenti**, e la ragione e' metodologica: aggiornare solo i gruppi che hanno pubblicato creerebbe un catalogo che mescola 2026-27 e 2027-28 **senza che si veda**. E' esattamente la classe di difetto che ha prodotto gli errori su Barcelona, Trinity e Complutense — non la staleness in se, ma la staleness invisibile. Un utente che confronta Maastricht (2027-28) con Sapienza (2026-27) confronterebbe anni diversi senza saperlo.

E' una decisione di politica del catalogo, non una singola correzione, quindi va presa da Nicolo'. Le tre opzioni e la raccomandazione sono nel messaggio di consegna del giro.

### Da controllare a mano
- **Decisione sull'anno accademico di riferimento** (vedi sopra): e' il punto che blocca gli aggiornamenti tasse dei prossimi giri. I dati 2027-28 di Paesi Bassi e Bocconi sono **gia' verificati e pronti** da applicare appena la politica e' decisa.
- **Irlanda 2027-28**: riverificare dopo la pubblicazione del Budget 2027.
- **Berlino e Losanna**: valori coerenti tra loro, ma livello assoluto da riancorare a fonti ufficiali (DAAD/Studentenwerk; un dato in CHF per la Svizzera).
- **Francia**: ancora senza candidati con bachelor interamente in inglese e tariffa annuale pubblicata.
- **Profondita del catalogo**: 39 atenei su 87 hanno un solo bachelor, invariato. Resta la direzione piu' promettente in alternativa a nuove aggiunte.

## 2026-08-24 (2° giro) — ADD Wageningen + VERIFY: costo di vita per città

Catalogo da **86 a 87**. La scansione sistematica è stata estesa a un campo mai controllato prima — il `livingCost` — con un criterio nuovo: **atenei nella stessa città devono avere lo stesso costo di vita**, perché quello dipende dalla città e non da quale ateneo si frequenta. Ha prodotto due incoerenze.

### Verifiche
- **humboldt-berlin** — `livingCost` allineato da `€900–€1,200/mese` a **`€950–€1,250/mese`**. I tre atenei berlinesi in catalogo riportavano due valori diversi: fu-berlin e tu-berlin a €950–€1.250, humboldt a €900–€1.200. Un utente che confrontava Humboldt e TU Berlin vedeva una differenza di €50 al mese che nella realtà non esiste. Entrambi i valori cadono dentro la forbice delle fonti per Berlino (media studenti €870–€1.370), quindi **il difetto era la divergenza, non il livello**: ho applicato la modifica minima, allineando al valore già presente su due record su tre.
- **epfl** — `livingCost` allineato da `€1,500–€1,900/mese` a **`€1,600–€2,000/mese`**, lo stesso valore di unil. Entrambi gli atenei sono a Losanna. Le fonti indicano per Losanna una fascia alta (CHF 1.600–2.500 al mese), quindi ho allineato al valore superiore dei due.
- **Controllo completo**: dopo le due correzioni, **nessuna città in catalogo ha più atenei con costo di vita divergente**.

### Aggiunte
- **wageningen** (Wageningen University & Research, 🇳🇱) — 2 bachelor in inglese: Environmental Sciences e Data Science for Global Challenges (quest'ultimo di recente attivazione). Tuition **€2.694/anno (UE/SEE)** / €18.300 non-UE; living €1.000–€1.200/mese; ranking **Top 200 QS (#154, 2027)** e **#1 al mondo per Agriculture & Forestry** (QS by Subject 2026). Otto dei suoi bachelor sono in inglese, quota insolitamente alta per un ateneo olandese. Fonti: wur.nl/en/education/bachelor/study-expenses-bachelors/tuition-fees-and-study-finances, wur.nl/en/education/bachelor/programmes.

  **Nota sul dato di tuition**: una prima fonte riportava €18.300 anche per gli studenti UE. Era sbagliata — confondeva la tariffa istituzionale non-UE con lo statutory. Il sospetto è nato dal confronto interno: gli altri dieci atenei olandesi hanno tutti €2.694, ed è una cifra fissata a livello nazionale, quindi un'olandese fuori scala era implausibile. Verificato sulla pagina ufficiale: **€2.694**. È lo stesso meccanismo di controllo che ha già intercettato Complutense, Barcelona e Trinity, applicato qui **prima** di inserire il dato anziché dopo.

  Curricula: Wageningen pubblica il dettaglio dei corsi nel proprio study handbook e non sulla pagina aperta del programma, quindi le voci sono per area tematica e non per singolo insegnamento — stesso criterio già usato per Ghent, Bristol, Durham e Manchester.

### Nota di metodo
Il controllo "stessa città, stesso costo di vita" è un criterio strutturale come quello sulle tariffe regionali: non richiede fonti esterne per **individuare** l'anomalia, solo per risolverla. Vale la pena aggiungerlo stabilmente alla scansione di ogni giro VERIFY, insieme al raggruppamento per paese sulle tasse.

### Osservazione dalla scansione, non ancora affrontata
**39 atenei su 87 hanno un solo bachelor** — quasi la metà del catalogo. Non è un errore, ma è il limite di profondità più evidente rimasto: chi confronta due atenei con un solo corso ciascuno ha poco su cui decidere. Sono in gran parte i 18 tedeschi aggiunti in blocco e i 9 britannici. Potrebbe valere più di nuove aggiunte.

### Da controllare a mano
- **Berlino e Losanna**: i valori sono ora coerenti, ma il livello assoluto andrebbe riancorato a fonti ufficiali (DAAD/Studentenwerk per la Germania; un dato in CHF per la Svizzera, dove i costi in EUR sono comunque una conversione).
- **Francia**: ancora senza candidati validi.
- **ucd**: levy €254 da riverificare dopo il Budget 2026.

## 2026-08-24 — VERIFY: Bocconi, il minimo €0

Chiuso il flag aperto nel giro precedente. **Nessuna delle due ipotesi di partenza era esatta.** Lo €0 non era un dato stimato per analogia (ipotesi b), ma non è nemmeno una fascia contributiva a zero (ipotesi a): **Bocconi non ha fasce contributive ISEE**. Applica una retta piena e vi sottrae riduzioni percentuali.

### Verifiche
- **bocconi** — tuition **precisata** da `€0–€17,000/anno (basato sul reddito ISEE)` a **`€0–€17,000/anno (retta piena €17.000, non suddivisa in fasce ISEE; Bocconi4Access la riduce del 20, 40, 60 o 80% oppure la azzera, in base a ISEE sotto €30.000 e a selezione)`**. Gli estremi numerici **non cambiano** — cambia il meccanismo che descrivono, che era rappresentato in modo sbagliato.

  Cosa dice la fonte ufficiale:
  - La **retta piena è €17.000** per il primo anno di triennale e Giurisprudenza 2026-27. È l'importo che paga chi non ottiene alcuna agevolazione: **non esiste un minimo di fascia più basso**.
  - Le agevolazioni **Bocconi4Access to Education** operano come *tuition waiver* percentuali: **20%, 40%, 60%, 80%** o esonero totale (100%), condizionati a **ISEE sotto €30.000** e assegnati per selezione. Lo €0 è quindi l'esito del waiver pieno, non una fascia.
  - Le **fasce ISU 2026-27 sono state pubblicate** (1ª fino a €13.443,97 · 2ª fino a €17.925,29 · 3ª fino a €26.887,93), ma servono a determinare il diritto a borse e benefici, **non un prezzo per fascia**.

  Fonti: unibocconi.it/it/entrare-bocconi/corsi-di-laurea-triennale-e-giurisprudenza/tasse-e-contributi, .../agevolazioni/fascia-isu-bocconi-di-appartenenza-aa-2026-27, .../agevolazioni/100-full-tuition-waivers-aa-2026-27.

### Perché la distinzione conta
Nei quattro pubblici italiani lo zero **non esiste**: tassa regionale e bollo restano sempre dovuti, e il pavimento (€156–€208) è automatico per chiunque rientri nella No Tax Area. In Bocconi vale l'opposto: lo zero **esiste ma non è automatico**, mentre il valore di riferimento per chi non ottiene nulla è l'intera retta da €17.000. Scrivere "basato sul reddito ISEE" accanto a un `€0` suggeriva un pavimento della stessa natura dei pubblici; ora il campo dice che si tratta di riduzioni percentuali su una retta piena.

Nessun effetto collaterale: filtro prezzo e tag usano il **massimo** della forbice, quindi Bocconi resta in fascia alta e non riceve il tag "Zero tuition" (verificato).

### Nota sulla scadenza del flag
Il flag precedente rimandava a "giugno–luglio 2026, quando la Regione Lombardia delibera le fasce". **Quella scadenza era già passata** al momento della verifica (24 agosto 2026) ed è stata ricontrollata: le fasce ISU sono effettivamente uscite. Il controllo ha però mostrato che l'attesa era mal posta — non esistono importi per fascia da recuperare. **Flag chiuso**, non rimandato. Le cifre 2027-28 saranno pubblicate entro fine ottobre 2026.

### Da controllare a mano
- **Francia**: ancora senza candidati validi (Paris-Saclay ed ESSEC scartate). Vincolo strutturale.
- **ucd**: levy €254 da riverificare dopo il Budget 2026.

## 2026-08-20 (2° giro) — VERIFY: scansione sistematica per gruppi nazionali

Primo giro con il **controllo incrociato reso sistematico**, come proposto alla fine del giro precedente: raggruppare gli atenei per paese, derivare la cifra di tuition con `utils/universityCosts` e cercare gli scostamenti dentro gruppi che dovrebbero essere omogenei per decreto. Ha prodotto subito un risultato. Catalogo fermo a **86**, nessuna aggiunta.

### Esito della scansione
Gruppi **coerenti**, nessuna anomalia:
- **Paesi Bassi (10)** — tutti esattamente €2.694, statutory nazionale. Zero deriva.
- **Regno Unito (12)** — tutti con international in prima posizione, £31.000–£70.554: spread ampio ma atteso, le fee britanniche variano per corso.
- **Svezia (4)** — tutti gratuiti per studenti UE.
- **Svizzera (7)** — CHF 1.000–1.700, variazione cantonale legittima.
- **Spagna (6)** — tre catalane a €1.061, due madrilene a €1.241, IE privata a €29.000: coerente per regione, com'è corretto che sia.
- **Germania (21)** — €194–€768 l'anno. Spread ampio ma **non è un'anomalia**: il Semesterbeitrag è fissato da ogni ateneo e include Semesterticket diversi. Nessuna azione.

### Verifiche
- **padua** — tuition **corretta** da `€0–€2,900/anno (basato sul reddito ISEE)` a **`€208–€2,990/anno (basato su ISEE: No Tax Area fino a €30.000, restano tassa regionale €192 e bollo €16; massimo €2.990 per i corsi scientifici, €2.790 per gli umanistici)`**. Il **minimo di €0 era sbagliato**: anche in No Tax Area restano dovuti la tassa regionale per il diritto allo studio e l'imposta di bollo. L'anomalia è emersa proprio dalla scansione — Padova era l'unico ateneo pubblico italiano con pavimento a zero, mentre bologna, sapienza e polimi avevano già ~€156. Da segnalare anche che la No Tax Area di Padova arriva a **€30.000 di ISEE**, la più alta tra gli atenei in catalogo. Fonte: unipd.it/contribuzione-studentesca (bando contribuzione ed esoneri 2026/27).

### Stato del gruppo italiano
Ora tutti e quattro i pubblici hanno un pavimento reale e regionalmente differenziato — il che è un buon segno, perché significa che i dati riflettono le singole delibere e non una stima ripetuta: **bologna** €157–€2.040 (Emilia-Romagna) · **sapienza** €156–€2.924 (Lazio) · **polimi** €157–€3.943 (Lombardia) · **padua** €208–€2.990 (Veneto, tassa regionale più alta). **bocconi** €0–€17.000 resta l'unica privata.

### Nota di metodo
La scansione per gruppi ha impiegato una frazione del tempo di una verifica ateneo-per-ateneo e ha isolato l'unico caso anomalo su 86 record. Conviene renderla il primo passo di ogni giro VERIFY: prima si passa il setaccio ai gruppi, poi si spende la ricerca esterna solo sugli scostamenti che emergono. Con Padova salgono a **sei** gli atenei con tuition corretta (bologna, sapienza, polimi, complutense, barcelona, trinity, padua — sette contando la riformulazione di pompeu-fabra).

### Da controllare a mano
- **bocconi**: il minimo di €0 non è verificato. Essendo privata, uno zero è plausibile solo come esito di borsa totale, non come fascia contributiva: andrebbe distinto. Il tetto di €17.000 è invece già confermato su fonte ufficiale.
- **Francia**: resta senza candidati validi (Paris-Saclay ed ESSEC scartate). Vincolo strutturale, i triennali pubblici sono in francese.
- **ucd**: verificare il levy di €254 dopo il Budget 2026, per allinearlo alla base di Trinity.

## 2026-08-10 (7° giro) — VERIFY: incoerenze interne (Catalogna e Irlanda)

Giro **senza aggiunte**: nessun candidato francese ha superato il filtro "almeno un bachelor interamente in inglese", e nel frattempo il confronto interno al catalogo ha fatto emergere due incoerenze più utili da chiudere. Catalogo fermo a **86**.

### Verifiche
- **barcelona** — tuition **corretta** da `€1,050–€2,500/anno (in base al grado)` a **`€1,061/anno (UE, €17,69 a credito, prezzo unico catalano dal 2025-2026; sconti fino all'80% per fascia di reddito)`**. **Questa correzione smentisce una mia conferma precedente**: nel 4° giro avevo giudicato il campo coerente ipotizzando che il tetto di €2.500 riflettesse i coefficienti di sperimentalità per tipo di grado. Quei coefficienti **sono stati aboliti**: dal 2025-2026 la Catalogna applica un prezzo unico di €17,69 a credito a tutti i gradi delle sette università pubbliche. Il tetto non esiste più. Fonti: studyincatalonia.gencat.cat/en/plan-your-studies/fees, govern.cat (nota stampa sul decreto prezzi unici).
- **pompeu-fabra** — tuition **riformulata** da `€1,202/anno (UE, €17,69 a credito)` a **`€1,061/anno di tasse (UE, €17,69 a credito) più ~€141 di spese amministrative, totale ~€1,202`**. La cifra non era sbagliata, ma **non era comparabile**: includeva le spese amministrative mentre UAB e Barcelona riportavano le sole tasse. Affiancate nel confronto sembravano tre tariffe diverse per la stessa tariffa regionale. Ora tutte e tre derivano €1.061 e l'informazione sulle spese resta leggibile.
- **trinity-dublin** — tuition **corretta** da `~€3,000/anno` a **`€2,500/anno (EU, dopo la riduzione permanente di €500 del Budget 2026)`**. Segnalata dallo stesso metodo: Trinity e UCD seguono il medesimo schema nazionale irlandese (Free Fees Initiative), ma il file dava €3.000 contro i €2.500 di UCD. Il Budget 2026 ha reso permanente una riduzione di €500 sulla Student Contribution. Fonte: tcd.ie/academicregistry/fees-and-payments/budget.
- **epfl** — tuition **confermata**, nessuna modifica. La struttura nel file (CHF 1.460/anno per chi risiedeva in Svizzera al diploma, CHF 4.380/anno per chi si trasferisce per studiare, dall'autunno 2025) corrisponde: la triplicazione da CHF 730 a CHF 2.190 a semestre è confermata, e la distinzione è per residenza al diploma, non per cittadinanza. Fonte: epfl.ch/education/studies/en/rules-and-procedures/study-taxes.
- **Gruppo olandese (10 atenei)** — **confermato per consistenza**: maastricht, amsterdam, erasmus, groningen, tu-delft, leiden, utrecht, tilburg, twente, tue riportano tutti €2.694/anno, allineati allo statutory nazionale già verificato. Nessuna deriva.

### Nota di metodo
Le tre correzioni di questo giro non sono nate da una ricerca esterna ma dal **confronto interno al catalogo**: atenei soggetti alla stessa tariffa regionale o nazionale che mostravano cifre diverse. È lo stesso segnale che aveva portato a Complutense nel giro precedente, e sta diventando il controllo più produttivo — più delle verifiche una-per-una. Vale la pena renderlo sistematico: raggruppare per paese o regione e cercare gli scostamenti.

### Da controllare a mano
- **Francia**: nessun candidato utile trovato finora. Paris-Saclay ed ESSEC scartate nei giri precedenti; da valutare Université Côte d'Azur e American University of Paris, ma il vincolo resta strutturale (i triennali pubblici francesi sono in francese).
- **ucd**: verificare se il levy di €254 sia ancora attuale dopo il Budget 2026, per allinearlo alla stessa base di Trinity.

## 2026-08-20 — ADD Priorità 2 (Spagna) + VERIFY

Catalogo da **84 a 86**. Spagna 4→6. **Nessuna aggiunta francese**: nessuno dei candidati ha superato il filtro (vedi sotto).

### Aggiunte
- **uc3m** (Universidad Carlos III de Madrid, 🇪🇸 Getafe/Leganés) — bachelor: **International Studies, 240 ECTS, interamente in inglese**. Offre in inglese anche Economics, Aerospace Engineering e Data Science: raro per una pubblica spagnola. Tuition **€1.015–€1.241/anno** (UE, €16,92–€20,68 a credito secondo la fascia di sperimentalità — tabella ufficiale 2026/27); living €800–€1.100/mese; ranking **Top 350 QS (#314, 2026)**. Il dettaglio dei corsi è pubblicato solo dentro il documento ufficiale del piano di studi, quindi la lista è per area e non per singolo insegnamento. Fonti: uc3m.es/grado/admision/solicitud/matricula/precios-matricula, uc3m.es/bachelor-degree/international-studies.
- **uab** (Universitat Autònoma de Barcelona, 🇪🇸 Bellaterra) — bachelor: **Business Administration and Management, interamente in inglese**. UAB ha tre triennali full-English (Business Administration, Primary Education e, da quest'anno, Economics). Tuition €1.061/anno (UE, €17,69 a credito, tariffa pubblica catalana come UPF); living €900–€1.200/mese; ranking **Top 200 QS (#172, 2026)**, seconda in Spagna. **Dieci insegnamenti del 1° anno verificati** con i crediti sul piano di studi ufficiale. Fonti: uab.cat/web/study/undergraduate/undergraduate-offer/bachelor-s-degrees-in-english, uab.cat (piano di studi Business Administration).

### Francia: due candidati scartati
Applicando lo stesso filtro usato per Oslo e per gli atenei belgi:
- **Université Paris-Saclay** — scartata. La pagina ufficiale di ammissione ai triennali **non documenta alcun bachelor interamente in inglese**; l'inglese compare solo a livello magistrale. Stesso limite strutturale già visto altrove.
- **ESSEC Business School** — scartata per qualità del dato, non per la lingua (il Global BBA ha effettivamente un English Track). ESSEC pubblica solo il **costo totale sui 4 anni** (€50.900–€91.200) e varia per campus (Cergy, Singapore, Rabat): non è riducibile a una cifra annuale affidabile senza fare aritmetica su valori che mescolano sedi dentro e fuori dall'Europa. Ricandidabile se pubblicheranno il dettaglio annuale.

### Verifiche
- **complutense** — tuition **corretta** da `€2,400–€2,900/anno (prima immatricolazione)` a **`€1,015–€1,241/anno (UE, €16,92–€20,68 a credito secondo il grado di sperimentalità, prima immatricolazione)`**. Il valore precedente era **circa il doppio del reale**. La Comunidad de Madrid fissa i prezzi pubblici per decreto uguali per tutti i suoi atenei: la tabella UCM riporta €20,68 (livello 1), €19,43 (livello 2) e €16,92 (livello 3) a credito, cioè €1.240,80 / €1.165,80 / €1.015,20 l'anno su 60 crediti — identici a UC3M. Il sospetto è nato proprio dal confronto tra i due atenei della stessa regione. Fonte: ucm.es/informacion/precios-de-grado.
- **lisbon**: tuition **confermata** — €697/anno per la generalità dei corsi di licenciatura 2025/26. Nessuna modifica. Fonte: ulisboa.pt (deliberazione propinas 2025/26).
- **porto**: tuition **confermata** — €697/anno (più €2 di assicurazione scolastica) per studenti nazionali ed equiparati UE. Nessuna modifica. Fonte: up.pt/portal/pt/estudar/licenciaturas-e-mestrados-integrados/funcionamento-e-propinas.
- **sorbonne**: tuition **confermata** — €178 di droits nationaux in licence più €105 di CVEC = €283, coerente con il valore nel file. Nessuna modifica. Fonte: service-public.gouv.fr.
- **lyon**: tuition **confermata** — stessi €178 + €105 CVEC. Nessuna modifica. **Nota**: dal 2026/27 la Francia inasprisce le esenzioni per i non-UE (licence a €2.895), ma il campo riguarda gli studenti UE e resta valido.

### Nota: il pattern degli errori sulle tasse
Con Complutense salgono a **quattro** gli atenei trovati con la tuition sbagliata dello stesso tipo — bologna, sapienza, polimi e ora complutense. In tutti i casi il dato originale sembrava basato su "quanto paga uno studente tipo" invece che sul tariffario ufficiale, e sbagliava di un fattore 2–6. **Regola pratica per i giri futuri**: per gli atenei pubblici di Spagna e Italia partire sempre dal tariffario ufficiale (prezzo a credito per la Spagna, tabella ISEE per l'Italia) e non da stime aggregate.

### Da controllare a mano
- **barcelona**: da riverificare con lo stesso metodo. Il file riporta `€1,050–€2,500/anno`; il minimo è coerente con la tariffa catalana (€17,69/credito ≈ €1.061), ma il tetto di €2.500 andrebbe confrontato con il tariffario ufficiale UB, visto quanto emerso su Complutense.
- **Priorità 2, Francia**: serve un candidato francese con bachelor in inglese *e* tariffa annuale pubblicata. Da valutare Université Côte d'Azur e American University of Paris.

## 2026-08-10 (5° giro) — VERIFY: tabelle ufficiali Sapienza e Politecnico di Milano

Chiusi i due flag aperti nel giro precedente. Entrambi i campi erano sbagliati **sul minimo**, con lo stesso schema già trovato su Bologna: la No Tax Area azzera il contributo e resta solo la tassa regionale più il bollo, circa €156, ma nel file era registrato un minimo molto più alto.

### Verifiche
- **polimi** — tuition **corretta** da `€900–€3,900/anno (basato sul reddito ISEE)` a **`€157–€3,943/anno (basato su ISEE: €157,04 fino a €22.000, massimo €3.943,04 oltre €30.000)`**. Il tetto precedente (€3.900) era sostanzialmente giusto; **il minimo era sovrastimato di quasi sei volte**. Fonte: polimi.it/en/prospective-students/how-much-does-it-cost/laurea-laurea-magistrale-and-single-cycle-programmes.
- **sapienza** — tuition **corretta** da `€300–€1,500/anno (basato su ISEE/residenza)` a **`€156–€2,924/anno (basato su ISEE: esonero totale sotto €24.000, restano tassa regionale €140 e bollo €16, massimo in base al gruppo di corso)`**. Qui **erano sbagliati entrambi gli estremi**: il minimo (esonero totale sotto €24.000 di ISEE, restano solo €140 + €16 = €156) e soprattutto il massimo, perché gli importi ordinari sono €2.821 per il Gruppo 1 (Economia, Giurisprudenza, Lettere, Scienze politiche) e €2.924 per il Gruppo 2 (Architettura, Ingegneria, Scienze) — quasi il doppio del €1.500 registrato. Fonti: uniroma1.it/it/content/importi-ordinari-dei-contributi-di-iscrizione, uniroma1.it/it/pagina/contributi-e-agevolazioni (No Tax Area estesa a €24.000).
- **luxembourg** — `ranking` **aggiunto**: `"Top 400 QS (#381, 2026)"`. Era rimasto vuoto per due giri perché non avevo trovato una posizione verificabile; il dato è ora confermato su fonte primaria. Fonti: uni.lu/en/about/profile/rankings-accreditations/qs-world-university, topuniversities.com. **Flag chiuso.**

### Nota di metodo
Il regolamento PDF di Sapienza (art. 41) non è risultato estraibile né via fetch né in locale (manca poppler sulla macchina), quindi le fasce ISEE intermedie non sono state ricostruite: la stringa riporta gli estremi verificati e rimanda all'ISEE per il calcolo, senza inventare le fasce di mezzo.

### Stato dei tre atenei italiani a contributo ISEE
Ora coerenti tra loro, tutti con minimo da No Tax Area: **bologna** €157–€2.040 · **sapienza** €156–€2.924 · **polimi** €157–€3.943. Restano da controllare con lo stesso criterio gli altri atenei italiani con contribuzione ISEE (**bocconi**, privata, e le eventuali future aggiunte).

## 2026-08-10 (4° giro) — ADD Priorità 2 + VERIFY

Catalogo da **81 a 84**. Belgio 1→2, Spagna 3→4, Francia 3→4.

### Nota metodologica: la Priorità 2 va rivista
Il piano prevedeva 4 atenei belgi (Ghent, UCLouvain, ULB, Antwerp) per correggere il paese più scoperto. La ricerca lo ha smentito: **in Belgio i bachelor non si tengono in inglese**. Per decreto fiammingo i corsi triennali di Gent sono tutti in olandese (l'unico in inglese, Social Sciences, si iscrive alla VUB); UCLouvain e ULB sono francofoni, con l'inglese quasi solo a livello magistrale. Stesso problema già incontrato con Oslo. Poiché la skill indica come ambito i "programmi in inglese per studenti internazionali", ho **ridotto il Belgio a 1 aggiunta** (la più forte) e spostato le altre due su Spagna e Francia, dove l'offerta in inglese esiste davvero.

### Aggiunte
- **ghent** (Ghent University, 🇧🇪 Gent) — bachelor: Business Economics (in **olandese**). Tuition SEE €1,181/anno (€305,40 fissi + €14,60 a credito su 60 crediti); living €800–€850/mese. Ranking **Top 200 QS (#162, 2026)**, prima università del Belgio. La descrizione dichiara esplicitamente il vincolo linguistico. Curriculum solo tematico: il dettaglio dei corsi è pubblicato unicamente nella guida in olandese. Fonti: ugent.be/student/en/administration/tuition, ugent.be/en/programmes, studiekiezer.ugent.be.
- **pompeu-fabra** (Universitat Pompeu Fabra, 🇪🇸 Barcellona) — bachelor: **Global Studies, 240 ECTS, in inglese** nei primi due anni. Tuition €1,202/anno (UE, €17,69 a credito, tariffa pubblica catalana); living €900–€1,200/mese. Ranking **Top 300 QS (#265, 2026)**. Dieci corsi del 1° anno verificati sulla pagina della Facoltà di Humanities. Rara combinazione di bachelor in inglese a prezzo pubblico. Fonti: upf.edu/en/web/graus/grau-en-estudis-globals, upf.edu/en/web/humanitats.
- **ecole-polytechnique** (École Polytechnique, 🇫🇷 Palaiseau) — bachelor: **Bachelor of Science, interamente in inglese**, con doppia specializzazione (Matematica + Fisica / Informatica / Economia). Tuition €15,900/anno (UE/SEE) — molto sopra la media pubblica francese, ma con borse diffuse; living €800–€1,000/mese (stima ufficiale: €800/mese in campus, ~€12.000/anno). Ranking **Top 50 QS (#41, 2026)** come Institut Polytechnique de Paris. Fonti: programmes.polytechnique.edu/en/bachelor (tuition fees, living costs, structure).

### Verifiche
- **barcelona**: tuition **confermata**. La tariffa pubblica catalana è €17,69 a credito (≈ €1.061/anno su 60 crediti), coerente con il minimo `€1,050` già presente; la variazione per coefficiente di grado giustifica il tetto. Nessuna modifica. Fonte: studyincatalonia.gencat.cat.
- **vienna**: tuition UE **confermata** — €25,20 di ÖH-Beitrag a semestre (semestre estivo 2026), nessuna tassa entro la durata standard + 2 semestri. Il valore `~€25/semestre` nel file è corretto. Fonte: studieren.univie.ac.at/en/tuition-fee.
- **ku-leuven**: **confermata indirettamente**. La tariffa SEE di Gent (€305,40 + €14,60/credito = €1.181,40) coincide con il valore `€1,181/anno` già presente per KU Leuven: è la tariffa fiamminga comune. Nessuna modifica.
- **polimi**: **non verificabile in questo giro**. Le fonti ufficiali raggiunte riportano solo soglie di rateizzazione e tassa regionale, non il tetto del contributo onnicomprensivo. Campo lasciato invariato — vedi sotto.
- **sapienza**: **discrepanza rilevata, campo non modificato**. Il file riporta `€300–€1,500/anno`, ma uniroma1.it indica una No Tax Area fino a €24.000 di ISEE con esonero totale dal contributo, restando dovuti solo tassa regionale €140 + bollo €16 = **€156**. Il minimo reale sarebbe quindi ~€156, non €300. Manca però conferma sul tetto massimo, quindi non ho toccato il campo — stesso criterio prudenziale usato per Bologna prima di trovare la tabella ufficiale.

### Da controllare a mano
- **Belgio/Francia/Spagna**: la Priorità 2 originale (14 atenei) va ricalibrata escludendo gli atenei belgi senza offerta triennale in inglese (UCLouvain, ULB, Antwerp) e privilegiando Spagna e Francia.

## 2026-08-10 (3° giro) — ADD Priorità 1 completata: Regno Unito

Chiusa la Priorità 1. **UK da 8 a 12; catalogo da 77 a 81.** Tutte e quattro seguono la convenzione UK adottata nel giro precedente: tariffa **International in prima posizione**, Home come secondo segmento.

### Aggiunte
- **manchester** (University of Manchester, 🇬🇧) — bachelor: Computer Science (BSc). International £19,500–£36,500 in base al corso; living £900–£1,100/mese, tra i più bassi del gruppo UK. Ranking **Top 50 QS (#40, 2027)**. Fonti: manchester.ac.uk/study/international/finance-and-scholarships/fees, manchester.ac.uk (comunicato QS 2027).
- **bristol** (University of Bristol, 🇬🇧) — bachelor: Economics (BSc). International **£25,500–£49,700** — cifra presa dalla tabella ufficiale per gli immatricolati 2026/27, dopo che le ricerche generiche restituivano solo stime in dollari australiani da aggregatori. Living £1,100–£1,500/mese (terza città più cara d'Inghilterra per studenti). Ranking **Top 100 QS (#57, 2027)**. Fonte: bristol.ac.uk/students/support/finances/tuition-fees/ug/overseas/26-27/2026-starters.
- **durham** (Durham University, 🇬🇧) — bachelor: Economics (BA). International £28,500–£31,000; living £1,046/mese. Ranking **Top 100 QS (#85, 2027)**, +9 posizioni. Sistema dei college come Oxbridge. Fonti: durham.ac.uk/study/undergraduate/fees-and-funding/tuition-fees, durham.ac.uk (comunicato QS 2027).
- **glasgow** (University of Glasgow, 🇬🇧) — bachelor: Economics (MA Hons, **4 anni**, struttura scozzese). International £22,700–£62,700 in base al corso; living £900–£1,100/mese. Ranking **Top 100 QS (#80, 2027)**. Economics 1A e 1B verificati sul catalogo corsi. Come per Edinburgh, il secondo segmento resta descrittivo: **nessuna cifra verificata** per la fee scozzese/RUK, quindi non inventata. Fonti: gla.ac.uk/undergraduate/fees/intlfees, gla.ac.uk/coursecatalogue.

### Note sui curricula
Per questi quattro atenei le liste dei moduli del primo anno **non sono pubblicate integralmente** sulle pagine aperte (Manchester rimanda al portale interno; Bristol pubblica la struttura per tema; Durham non nomina i moduli obbligatori). Ho inserito solo ciò che è verificabile — per Glasgow i nomi reali (Economics 1A/1B), altrove voci tematiche — **senza inventare nomi di moduli**. Da arricchire in un giro VERIFY futuro se servisse maggiore dettaglio.

### Stato Priorità 1
Completata: 9 atenei su 9 della lista (Cambridge, Imperial, Edinburgh, King's, Warwick, Manchester, Bristol, Durham, Glasgow). Il Regno Unito passa dal **4%** al **15%** del catalogo. Prossimo passo previsto: Priorità 2 (Belgio, Francia, Spagna).

## 2026-08-10 (2° giro) — ADD Priorità 1: Regno Unito

Giro mirato sul buco più grave del catalogo: il Regno Unito era fermo a 3 atenei (Oxford, UCL, LSE) pur essendo una delle destinazioni più cercate. **UK da 3 a 8; catalogo da 72 a 77.**

### Aggiunte
- **cambridge** (University of Cambridge, 🇬🇧) — bachelor: Economics (Economics Tripos). Tuition Home £9,790; international £25,734–£70,554 (+ college fee a parte). Living £1,568/mese (stima ufficiale Cambridge SU). Ranking **Top 10 QS (#6, 2027)**. I 5 paper di Part I verificati sulla pagina della Faculty of Economics. Fonti: undergraduate.study.cam.ac.uk (tuition fees 2026-27), econ.cam.ac.uk/apply/undergraduate/course-structure.
- **imperial** (Imperial College London, 🇬🇧) — bachelor: Computing (BEng). Tuition Home £9,790 (confermata ufficialmente per il 2026-27); international £35,100–£42,000. Living £1,300–£1,800/mese. Ranking **Top 5 QS (#2, 2027)** — 1ª nel Regno Unito e in Europa per il terzo anno di fila. Primo anno: 60 ECTS, di cui il blocco Computing Practical 1 (20 ECTS) con le sue 4 componenti verificate; **gli 8 moduli teorici non sono nominati sulla pagina ufficiale**, quindi inseriti come voce aggregata invece di inventarne i nomi. Fonti: imperial.ac.uk/students/fees-and-funding, imperial.ac.uk/computing/current-students/computing-first-year.
- **edinburgh** (University of Edinburgh, 🇬🇧) — bachelor: Computer Science (BSc Hons, **4 anni**, struttura scozzese). Tuition international £26,500–£37,500. Living £1,579/mese. Ranking **Top 50 QS (#35, 2027)**. Primo anno verificato (Informatics 1 + Mathematics 1 + outside courses). Fonti: study.ed.ac.uk, dcs.ed.ac.uk/teaching/FirstYearCourses.
- **kings-college-london** (King's College London, 🇬🇧) — bachelor: Law (LLB). Tuition Home £9,790; international £24,000–£35,000. Living £1,300–£1,800/mese. Ranking **Top 50 QS (#37, 2027)**, 6ª nel Regno Unito. I 5 moduli obbligatori del 1° anno verificati con i crediti sulla pagina ufficiale del corso. Fonti: kcl.ac.uk/study/undergraduate/courses/law-llb/teaching-modules.
- **warwick** (University of Warwick, 🇬🇧 Coventry) — bachelor: Economics (BSc). Tuition Home £9,790; international £26,840–£36,130 in base al corso. Living £1,100–£1,600/mese (campus fuori città, nettamente più economico di Londra). Ranking **Top 100 QS (#68, 2027)**, +6 posizioni. Fonti: warwick.ac.uk/study/undergraduate/courses/bsc-economics, QS 2027.

### Verifiche
- **oxford** e **ucl**: corretta una **imprecisione sostanziale** nel campo tuition. Entrambi riportavano `£9,790/anno (UK/EU con status Home)`, ma **dalla Brexit gli studenti UE non hanno più lo status Home**: pagano la tariffa international. L'etichetta è stata corretta e, con l'intervento successivo (vedi sotto), la tariffa international è passata in prima posizione. È un dato che riguarda direttamente il pubblico di Unimate, che rischiava di sottostimare di 3–6 volte il costo reale.
- **oxford**: ranking aggiornato da `#4, 2026` a **`#4, 2027`** (posizione invariata, edizione aggiornata). Fonte: QS 2027.
- **ucl**: ranking aggiornato da `#8, 2026` a **`#8, 2027`** (idem). Fonte: QS 2027.
- **VERIFY: riordinate stringhe tuition UK (8 atenei)** — international ora in prima posizione per coerenza col filtro prezzo. Motivazione: post-Brexit gli studenti UE pagano tariffa international, non Home. Atenei: `oxford`, `ucl`, `lse`, `cambridge`, `imperial`, `edinburgh`, `kings-college-london`, `warwick`. **Nessuna fee è stata eliminata**: la tariffa Home resta come secondo segmento, etichettata "solo con status UK". `utils/universityCosts.ts` legge il primo segmento (separatore ` / `), quindi ora deriva la cifra international. Effetto verificato sul filtro prezzo: prima 7 atenei su 8 cadevano nella fascia **€3k–€10k** (per via dei £9.790 Home), ora tutti e 8 sono correttamente in **€10k+**. Modificato solo il campo `tuition`, nessun altro campo toccato. **Flag chiuso.**

### Da controllare a mano
- **luxembourg**: manca ancora il `ranking`.

## 2026-08-10 — ADD + VERIFY (giro routine)

Catalogo da **69 a 72** atenei; due paesi nuovi (Lussemburgo, Ungheria) aggiunti anche all'array `countries`.

### Aggiunte
- **tue** (Eindhoven University of Technology, 🇳🇱 Eindhoven) — bachelor: Computer Science and Engineering. **Tutto il catalogo bachelor è in inglese**, nessun olandese richiesto. Tuition €2,694/anno (statutory NL); living €830–€1,000/mese (stima ufficiale TU/e: €10.000–€12.000/anno); ranking Top 200 QS (#152, 2027). Nel cuore della Brainport region (ASML, Philips, NXP). Fonti: tue.nl/en/education, educationguide.tue.nl, topuniversities.com.
- **luxembourg** (University of Luxembourg, 🇱🇺 Esch-sur-Alzette) — **NUOVO PAESE**. Bachelor: Computer Science, interamente in inglese, 180 ECTS, semestre di mobilità obbligatorio, B2 inglese richiesto. Tuition €400/sem per i primi 2 semestri, poi €200/sem; living €700–€1,500/mese. Corsi del semestre 1 verificati (6 × 5 ECTS). **Ranking omesso**: non ho trovato una posizione QS verificabile in questo giro. Fonti: uni.lu/fstm-en/study-programs/bachelor-in-computer-science, mastersportal (costi di vita).
- **semmelweis** (Semmelweis University, 🇭🇺 Budapest) — **NUOVO PAESE**. Bachelor: General Medicine (MD), 6 anni, in inglese. Rotta molto battuta dagli studenti italiani che non superano il test di medicina. Tuition €22.000/anno (o €12.000 a semestre in due rate) + €75 di application fee — **confermata sulla pagina ufficiale di ammissione**, non su aggregatori (che riportavano cifre incoerenti, es. USD 10.450/sem). Living €500–€800/mese, tra i più bassi UE. Ranking QS per materia: Medicine #251–300 (2025). Fonti: semmelweis.hu/admission, study-in-hungary.com.

### Verifiche
- **ie-university**: tuition **aggiornata** da `€29,000–€34,000/anno` a **`€26,500–€29,000/anno (aumenta del 2,9% ogni anno)`**. Cifre ufficiali ie.edu: €14.500/semestre per il BBA (€29.000/anno), €13.250/semestre per gli altri bachelor (€26.500/anno), con incremento annuo fisso del 2,9% legato al CPI. Il valore precedente era sovrastimato. Fonte: ie.edu/university/admission/payment-methods.
- **lse**: tuition international **aggiornata** da `£39,900/anno` a **`£28,000–£35,700/anno (in base al corso)`** — LSE applica fasce per programma (es. BSc Accounting and Finance £35.700, BSc Actuarial Science £30.700). Home fee £9,790 confermata invariata. Ranking **aggiornato** da `Top 60 QS (#56, 2026)` a **`Top 100 QS (#62, 2027)`**. Fonti: info.lse.ac.uk (Table of Fees 2026-27), topuniversities.com.
- **bologna**: ranking **aggiornato** da `Top 150 QS (#138, 2026)` a **`Top 150 QS (#123, 2027)`** (3ª in Italia). Fonte: QS World University Rankings 2027.
- **bologna** — tuition **aggiornata** da `€900–€3,100/anno (basato sul reddito ISEE)` a **`€157–€2,040/anno (fino a €2,805 per pochi corsi a importo maggiorato; basato su ISEE, No Tax Area sotto €27.000)`**. Entrambi i valori precedenti erano imprecisi: sia il `€900–€3.100` presente nel file, sia il `€1.000–€4.080` segnalato dall'aggregatore. Il tetto di €4.080 **esiste solo per corsi a ciclo unico** (es. Odontoiatria) o per alcuni master, **mai per una laurea triennale standard**. Il documento ufficiale conferma **€2.040 come tetto standard per i corsi di primo ciclo**, con eccezioni fino a €2.805 per pochi programmi (es. Genomics), e la No Tax Area che azzera il contributo sotto €27.000 di ISEE (resta la sola imposta di bollo/tassa regionale, ~€157). Fonte: tabella ufficiale *"Importo massimo di contributo onnicomprensivo A.A. 2025/2026"* — https://www.unibo.it/en/attachments/tasse/Tabellaimportimassimi2526.pdf. **Flag chiuso.**
- **copenhagen**: tuition confermata **invariata** (gratuita per studenti UE/SEE in tutte le università pubbliche danesi). Ranking **aggiornato** da `Top 100 QS` a **`Top 100 QS (#90, 2027)`**. Fonti: ku.dk, topuniversities.com.
- **sciences-po**: tuition confermata **invariata** — €0–€14.900/anno per studenti SEE anche per l'a.a. 2026-2027, calcolata sul reddito familiare (€0 sotto ~€42.000, massimo da €285.000 in su). La nazionalità non incide. Fonte: sciencespo.fr/students/en/fees-funding/tuition-fees.

### Da controllare a mano
- **luxembourg**: manca il `ranking`. Se serve, va cercata la posizione QS/THE su fonte primaria.

## 2026-08-08 — ADD (Germania + Svizzera, da incrocio EduRank top 100)

Giro ADD mirato: incrociata la top 100 università europee di EduRank (edurank.org/geo/eu/, agg. marzo 2026) con `universities.ts`. Delle 100, ne mancavano 64. Aggiunte in questo giro le **18 tedesche** e le **5 svizzere** mancanti (23 atenei, da 46 a 69 totali). Nessun VERIFY questo giro.

### Aggiunte — Germania (18)
Tutte inserite nel blocco `// GERMANY`. Tasse semestrali verificate una per una su fonte ufficiale (le università pubbliche tedesche non hanno tuition: si paga solo il Semesterbeitrag, che include quasi ovunque il Deutschland-Semesterticket).

- **heidelberg** (Heidelberg University) — €189,80/sem + **€1.500/sem per non-UE/SEE** (regola Baden-Württemberg). QS #80. Bachelor: Molecular Biotechnology (tedesco). Fonti: uni-heidelberg.de/beitraege-gebuehren, uni-heidelberg.de tuition-fees-for-international-students.
- **hamburg** (University of Hamburg) — €384/sem (estivo), ~€400 invernale. QS #218. Bachelor: BWL (tedesco). Fonti: uni-hamburg.de/campuscenter semesterbeitrag, bwl.uni-hamburg.de.
- **tuebingen** (University of Tübingen) — €194,80–197,80/sem + €1.500/sem non-UE/SEE. QS #215. Bachelor: Medizininformatik (tedesco). Fonti: uni-tuebingen.de/semesterbeitraege, uni-tuebingen.de verzeichnis-der-studiengaenge.
- **fu-berlin** (Freie Universität Berlin) — €376,80/sem (WS 26/27), €358,80 estivo. QS #88. Bachelor: Psychologie B.Sc. (tedesco). Fonti: fu-berlin.de/studium/gebuehren, ewi-psy.fu-berlin.de.
- **bonn** (University of Bonn) — €248,07/sem (WS 26/27). QS #209. Bachelor: VWL/Economics (tedesco) — **lista moduli 1° anno verificata**. Fonti: uni-bonn.de/costs, econ.uni-bonn.de/study-structure.
- **goettingen** (University of Göttingen) — ~€157/sem ⚠️ vedi "da controllare". QS #261. Bachelor: VWL B.Sc. (riformato dal WS 26/27). Fonti: uni-goettingen.de/semesterbeiträge, uni-goettingen.de/594370.
- **freiburg** (University of Freiburg) — €190/sem + €1.500/sem non-UE/SEE. QS #201. Bachelor: **Liberal Arts and Sciences — 4 anni, 240 ECTS, interamente in INGLESE** (University College Freiburg): rarissimo nel pubblico tedesco, ottimo candidato da mettere in evidenza sul sito. Fonti: uni-freiburg.de/semesterbeitrag-studiengebuehren, uni-freiburg.de/ucf/las/curriculum.
- **cologne** (University of Cologne) — €304,25/sem. QS #269. Bachelor: BWL (tedesco). Fonti: studsek.uni-koeln.de/semesterbeitrag, wiso.uni-koeln.de programme-structure.
- **rwth-aachen** (RWTH Aachen) — ~€320/sem. QS #105. Bachelor: Informatik B.Sc. — **lista moduli completa con CP e semestre, la meglio documentata del giro**. Fonti: asta.rwth-aachen.de, sc.informatik.rwth-aachen.de/aufbau-und-ablauf.
- **fau-erlangen** (FAU Erlangen-Nürnberg) — €82/sem (contributo Studierendenwerk dal WS 26/27), ticket a parte. QS #230. Bachelor: Molekulare Medizin (moduli GOP con ECTS verificati). Fonti: werkswelt.de/studentenwerkbeitrag, med.fau.de/molmed-b.
- **tu-dresden** (TU Dresden) — €361/sem (WS 26/27). Ranking omesso (posizione QS 2026 non verificata). Bachelor: Informatik B.Sc. — **tabella moduli con LP e semestre verificata**. NB: Maschinenbau a Dresda è **Diplom da 10 semestri / 300 ECTS**, non un bachelor → scartato apposta. Fonti: stura.tu-dresden.de/semesterbeitrag, tu-dresden.de bachelor-informatik.
- **kit-karlsruhe** (KIT) — ~€164/sem (10,50 + 70 admin + 77,70 Studierendenwerk + 5,99 AStA) + €1.500/sem non-UE/SEE. QS #98. Bachelor: Informatik B.Sc. (aree modulari con CP). Fonti: asta-kit.de/beitragsordnung, sle.kit.edu/bachelor-informatics.
- **muenster** (University of Münster) — €369,50/sem (WS 26/27). Ranking omesso. Bachelor: BWL — **lista moduli completa con ECTS**. Fonti: uni-muenster.de/studium/kosten, wiwi.uni-muenster.de bachelor/bwl/studium.
- **leipzig** (Leipzig University) — €332,30/sem (WS 26/27). Ranking omesso. Bachelor: Psychologie B.Sc. (moduli 1° semestre con LP verificati). Fonti: uni-leipzig.de/rueckmeldung-und-semesterbeitrag, lw.uni-leipzig.de.
- **mainz** (JGU Mainz) — €343,80/sem (dal WS 25/26). Ranking omesso. Bachelor: Publizistik B.A. Fonti: campus-mainz.net semesterbeitrag, studium.uni-mainz.de.
- **tu-berlin** (TU Berlin) — €379,06/sem (WS 26/27), scomposizione verificata. Ranking omesso. Bachelor: Informatik B.Sc. Fonti: tu.berlin/studierendensekretariat/semester-fees, tu.berlin computer-science-b-sc.
- **wuerzburg** (University of Würzburg) — €110,10/sem (WS 26/27), tra i più economici. Ranking omesso. Bachelor: **Games Engineering** — uno dei pochissimi bachelor dedicati ai videogiochi nel pubblico tedesco, buon gancio per il target 4UNI. Fonti: uni-wuerzburg.de Merkblatt Rückmeldung WS26/27, uni-wuerzburg.de/studium/angebot/faecher/games-engineering.
- **bochum** (Ruhr University Bochum) — €340/sem. Ranking omesso. Bachelor: **IT-Sicherheit/Informationstechnik** (Horst-Görtz-Institut, leader europeo in cybersecurity; accesso zulassungsfrei). Fonti: international.ruhr-uni-bochum.de/costs, studienangebot.ruhr-uni-bochum.de.

### Aggiunte — Svizzera (5)
Inserite nel blocco `// SWITZERLAND` (dopo ETH ed EPFL). In Svizzera le tasse sono reali e in diversi casi differenziate per residenza al momento del diploma — verificate una per una.

- **uzh** (University of Zurich) — CHF 779/sem residenti (720 tuition + 59 quote obbligatorie), **CHF 1.279/sem internazionali** (supplemento CHF 500 al bachelor). QS #100. Bachelor: BWL, Rechtswissenschaft. Fonti: uzh.ch/studies/application/fees, swissuniversities.ch.
- **geneva** (University of Geneva) — **CHF 500/sem, stessa cifra per tutti** (65 fisse + 435 tuition): tra le più basse in Svizzera. QS #155. Bachelor: BARI (relations internationales, corsi 1° anno verificati) + BASCRI (90 ECTS computational + 90 IR). Fonti: unige.ch/immatriculations/informations/taxes, unige.ch/gsi plan-d'études.
- **bern** (University of Bern) — CHF 850/sem residenti, **~CHF 2.550/sem internazionali dall'autunno 2026** (supplemento CHF 1.700; regime transitorio a CHF 200 per chi era già iscritto prima). Cambio importante, segnalato anche nella description. QS #184. Bachelor: Medicine, VWL. Fonti: unibe.ch fees, swissuniversities.ch.
- **basel** (University of Basel) — **CHF 850/sem uguale per svizzeri e stranieri**; il Canton Basilea-Campagna ha respinto (dic. 2025) l'aumento per studenti internazionali. Miglior rapporto qualità/prezzo svizzero del gruppo. QS #158. Bachelor: Business and Economics. Fonti: unibas.ch Tuition-Fees, wwz.unibas.ch, bzbasel.ch (dic. 2025).
- **unil** (University of Lausanne) — CHF 580/sem per tutti. QS #212. Bachelor: **BSc Management e BSc Economics di HEC Lausanne, entrambi bilingui francese/inglese** — ogni corso del 1° e 2° anno è tenuto in entrambe le lingue e si può scegliere lezione per lezione, esami inclusi. Forte argomento di vendita per studenti italiani. Fonti: unil.ch/immat FAQ, unil.ch/hec bachelor, unil.ch/news (bilinguismo HEC).

### Da controllare a mano
- **goettingen — tuition**: le fonti danno €127/sem dal WS 24/25 con aumenti programmati (€157 dal SS 2026, poi fino a €197 nel 2030), ma non è chiaro se questa cifra sia il **totale** o solo la quota Studentenwerk senza Semesterticket (sarebbe anomalo: gli altri atenei tedeschi con ticket stanno sui €250–380). Ho scritto "~€157/semestre" in via prudenziale. La pagina ufficiale "Höhe der Semesterbeiträge" non era raggiungibile in fetch. **Da riverificare.**
- **fau-erlangen — tasse non-UE dal 2027**: la stampa locale (nn.de) riporta che la Baviera introdurrà tasse per studenti extra-UE alla FAU dal 2027, "fino a €6.000/semestre". **Non confermato da fonte ufficiale** → non inserito come dato, solo accennato in modo cauto nella description. Da verificare su fau.de quando escono le cifre definitive. Se confermato, riguarda anche **lmu-munich** e **tu-munich** già presenti nel file, che oggi riportano solo le tasse admin.
- **livingCost tedeschi**: sono stime per fascia di città (Monaco/Amburgo €1.100–1.500; Berlino/Colonia/Francoforte €950–1.250; città medio-piccole e Est più basse), estrapolate da fonti aggregate sul costo della vita studentesco in Germania, non da pagine ufficiali dei singoli atenei. Ragionevoli ma non verificate ateneo per ateneo.
- **Ranking mancanti**: posizione QS 2026 non verificata (quindi campo `ranking` omesso, come da regola) per **tu-dresden, muenster, leipzig, mainz, tu-berlin, wuerzburg, bochum**. Da completare in un prossimo giro.
- **Numero di bachelor**: la maggior parte dei nuovi atenei ha **1 solo bachelor** (UZH, Ginevra, Berna e UNIL ne hanno 2). Scelta deliberata: ho inserito solo i programmi di cui sono riuscito a documentare il curriculum su fonte ufficiale, invece di riempire con corsi non verificati. Da espandere nei prossimi giri.
### Seed e bugfix
- **Seed Supabase ESEGUITO** (con ok esplicito di Nicolò): `npx tsx --env-file=.env.local seed.ts`, zero errori. DB ora a **69 università, 132 bachelor, 1922 corsi**.
- ⚠️ **Bug trovato e corretto in `utils/universities.ts`**: `getUniversities()` leggeva le tabelle con `select("*")` senza paginazione. PostgREST tronca a 1000 righe, e con l'aggiunta di questo giro i corsi sono passati da ~1.100 a 1.922 → le università in fondo all'elenco (tutte le nuove) risultavano **senza curriculum** sul sito, in silenzio. Aggiunto un helper `selectAll()` che pagina con `.range()` a blocchi da 1000. Verificato: RWTH Aachen ora mostra i 20 moduli, Maastricht i suoi 22. Era un bug **latente già prima** di questo giro (chiunque fosse oltre la riga 1000 perdeva i corsi), solo che ora sarebbe stato molto più visibile. Type-check pulito, nessun errore in console.

### Restano da aggiungere (dalla top 100 EduRank)
41 atenei ancora mancanti dopo questo giro: **UK 20** (Cambridge, Edimburgo, Imperial, Manchester, KCL, Glasgow, Bristol, Leeds, Birmingham, Southampton, Nottingham, Sheffield, Warwick, Newcastle, Liverpool, Queen Mary, York, Cardiff, Exeter, Durham), **Italia 5** (Statale Milano, Torino, Pisa, Federico II, Firenze), **Nordici 5** (Oslo, Karolinska, Göteborg, Bergen, NTNU), **NL 3** (Radboud, VU Amsterdam, Wageningen), **BE 3** (Gent, Liegi, UCLouvain), **ES 2** (Autonoma Barcellona, Valencia), **altre 3** (Atene, Varsavia, Mosca — quest'ultima probabilmente da escludere). Pierre & Marie Curie (#61) e Lyon 1 (#100) sono di fatto già coperte da `sorbonne` e `lyon`.

## 2026-08-07 — ADD + VERIFY (giro routine)

### Aggiunte
- **padua** (University of Padua, 🇮🇹 Padova) — 2 bachelor in inglese: Psychological Science, Information Engineering. Tuition €0–€2,900/anno (ISEE-based); living cost €700–€1,000/mese; ranking Top 250 QS (#233, 2026). Corsi 1° anno verificati (apply.unipd.it: Psychological Science, Information Engineering). Fonti: apply.unipd.it/courses, topuniversities.com.
- **aalto** (Aalto University, 🇫🇮 Espoo) — 2 bachelor in inglese: International Business, Science and Technology. Gratis per EU/EEA, €12,000/anno non-EU; living cost €800–€1,200/mese; ranking Top 150 QS (#126, 2027, #1 in Finlandia). Corsi 1° anno IB verificati (curriculum ufficiale 2024–2026); Science & Technology su base math/programming/physics. NB: da autunno 2026 l'IB si sposta dal campus di Mikkeli a Otaniemi (Espoo). Fonti: aalto.fi, topuniversities.com.
- **tartu** (University of Tartu, 🇪🇪 Tartu) — **NUOVO PAESE: Estonia** (aggiunta anche all'array `countries`). 2 bachelor in inglese: Business Administration, Science and Technology. Tuition €3,800/anno (i bachelor in inglese sono a pagamento anche per EU/EEA, nessun waiver); living cost €500–€800/mese (tra i più bassi UE); ranking Top 400 QS (#362, 2026). Nomi corsi 1° anno ricostruiti dai topic ufficiali del curriculum (ECTS per-corso solo nel Study Information System, non nella pagina pubblica). Fonti: ut.ee/en/curriculum, topuniversities.com.

### Verifiche
- **bocconi**: tuition confermata, invariata — €0–€17,000/anno (max €17,000 anche per a.a. 2026-27). Fonte: unibocconi.it / bit.unibocconi.it.
- **ku-leuven**: tuition confermata, invariata — €1,181/anno (EEA, 60 crediti, 2025-2026). Fonte: kuleuven.be/english/education/student/fees.
- **oxford**: Home fee aggiornata da **£9,535 → £9,790/anno** (2026 entry, tetto nazionale UK 2026/27). Range international invariato. Fonte: ox.ac.uk/admissions/undergraduate/fees-and-funding/course-fees.
- **ucl**: Home fee aggiornata da **£9,535 → £9,790/anno** (stesso tetto nazionale UK 2026/27). Range international invariato. Fonte: gov.uk / ox.ac.uk (tetto nazionale).
- **VERIFY - ETH Zurich tuition group 1** — confermato **CHF 730/sem invariato**; la segnalazione di un possibile aumento a CHF 804 NON è confermata dalla fonte ufficiale (Group 1 = CHF 730/sem, Group 2 = CHF 2.190/sem, entrambi invariati). Campo `tuition` del record eth-zurich già corretto, nessuna modifica a universities.ts. Fonte: ethz.ch/students/en/studies/financial/tuition-fees.html (agg. 19.11.2025). **Flag chiuso.**

## 2026-08-07

### Verifiche
- **VERIFY - Utrecht tuition update** — **utrecht** (Utrecht University): campo `tuition` aggiornato per l'a.a. 2026-2027. Vecchio valore: `"€2,314/anno (EU) / €12,068–€28,416/anno (non-EU)"` → nuovo valore: `"€2,694/anno (EU) / €12,068–€28,416/anno (non-EU)"`. La parte EU/EEA passa da €2.314 a €2.694 (statutory fee nazionale 2026-2027); la parte non-EU (institutional fee) resta invariata come range €12.068–€28.416 perché varia per singolo programma. Chiude la voce "da controllare a mano" del giro precedente. Fonte: students.uu.nl/en/practical-matters/financial-matters/tuition-fees.

## 2026-07-19

### Aggiunte
- **tilburg** (Tilburg University, 🇳🇱 Tilburg) — 3 bachelor in inglese: Economics, International Business Administration, Econometrics and Operations Research. Tuition statutory EU €2,694/anno; living cost €900–€1,200/mese; ranking Top 350 QS (#347, 2026), forte in Economics & Econometrics (#76 QS by Subject 2026). Corsi 1° anno verificati (Economics/EOR via bachelorsportal + topuniversities, IBA via pagine programma). Fonti: tilburguniversity.edu/education/bachelors-programs, topuniversities.com/universities/tilburg-university.
- **twente** (University of Twente, 🇳🇱 Enschede) — 2 bachelor in inglese: Technical Computer Science, International Business Administration. Modello TOM (moduli da 15 EC). Tuition statutory EU €2,694/anno; living cost €800–€1,100/mese (Enschede economica); ranking Top 250 QS (#223, 2027). Corsi 1° anno TCS ben documentati (utwente.nl/en/education/bachelor/programmes/technical-computer-science). Fonti: utwente.nl, topuniversities.com/universities/university-twente.
- **ucd** (University College Dublin, 🇮🇪 Dublin) — 2 bachelor: Commerce (BComm), Economics (BSc). Tutto in inglese. Tuition: student contribution ~€2,750/anno (€2,500 + levy €254, EU con Free Fees) / €26,000–€34,000/anno (non-EU); living cost €1,200–€1,600/mese (Dublino cara); ranking Top 100 QS (#100, 2027 — nuovo ingresso in top 100). Corsi 1° anno verificati (ucd.ie/economics, ucd.ie/quinn). Fonti: ucd.ie/students/fees, ucd.ie/newsandopinion (QS 2027).

### Verifiche
- **Tasse NL (nazionale)**: il collegegeld statutario 2026-2027 sale da €2,601 a **€2,694/anno** per studenti UE/SEE (confermato rijksoverheid.nl + DUO). Aggiornato il campo `tuition` di tutte le università olandesi che riportavano "€2,601/anno": **maastricht, amsterdam, erasmus, groningen, tu-delft, leiden** (6 atenei). Le due nuove aggiunte (tilburg, twente) usano già €2,694.
- **utrecht**: NON modificata. Riportava già un valore diverso ("€2,314/anno (EU) / €12,068–€28,416/anno (non-EU)") che non corrisponde allo statutory: potrebbe essere una tariffa speciale/agevolata o un dato datato — vedi sotto.

### Da controllare a mano
- **utrecht**: la tuition EU (€2,314/anno) è inferiore allo statutory nazionale (€2,694). Verificare sulla pagina ufficiale students.uu.nl se è una riduzione primo anno / tariffa specifica o un dato da aggiornare.
- **Seed Supabase NON eseguito**: lo script `seed.ts` è stato bloccato in questa sessione (scrittura su DB remoto condiviso, deploy ancora da chiarire). Le modifiche sono solo in `app/data/universities.ts`. Per pubblicarle su Supabase lanciare manualmente: `npx tsx seed.ts` (con `.env.local` caricato). L'upsert è idempotente.
- **Nota NL 2027-2028**: alcune fonti (dub.uu.nl) indicano un ulteriore aumento del collegegeld a ~€2,771 per il 2027-2028 — da rivedere il prossimo anno accademico.
