// Where each programme's course list comes from, shown under "Curriculum" on the programme page.
// Keyed "<university id>/<bachelor id>", the same ids as app/data/universities.ts.
//
// checkedOn is the day the course names on our page were compared with these official
// sources. A programme with courses but no entry here shows "source not yet documented"
// instead of a link: check-universities.ts lists them. Details of each check are in
// university-data-log.md.

export type CurriculumSource = {
  url: string;
  label: string;      // text of the link: the page title, or "<site> (PDF)"
};

export type BachelorSource = {
  sources: CurriculumSource[];  // one or more official pages that together list the courses
  checkedOn: string;            // "D Month YYYY"
};

export const bachelorSources: Record<string, BachelorSource> = {
  "aalto/international-business": {
    sources: [
      { url: "https://www.aalto.fi/en/programmes/bachelors-programme-in-international-business/curriculum-2026-2028", label: "Curriculum 2026–2028 | Aalto University" },
    ],
    checkedOn: "26 November 2026",
  },
  "aalto/science-and-technology": {
    sources: [
      { url: "https://www.aalto.fi/en/programmes/aalto-bachelors-programme-in-science-and-technology/curriculum-2026-2028", label: "Curriculum 2026–2028 | Aalto University" },
    ],
    checkedOn: "26 November 2026",
  },
  "aarhus/computer-science": {
    sources: [
      { url: "https://bachelor.au.dk/datalogi", label: "Bacheloruddannelsen i Datalogi | Aarhus Universitet (studiets opbygning)" },
    ],
    checkedOn: "13 December 2026",
  },
  "aarhus/economics-business-administration": {
    sources: [
      { url: "https://bachelor.au.dk/en/economics-and-business-administration", label: "Bachelor's degree programme in Economics and Business Administration" },
    ],
    checkedOn: "13 December 2026",
  },
  "amsterdam/actuarial-science": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/actuarial-science/study-programme", label: "Study programme - Bachelor's Actuarial Science - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/ancient-studies": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/ancient-studies/study-programme", label: "Study programme - Bachelor's Ancient Studies (joint degree) - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/archaeology": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/archaeology/study-programme", label: "Study programme - Bachelor's Archaeology (joint degree) - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/business-administration": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/business-administration/study-programme", label: "Study programme - Bachelor's Business Administration - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/business-analytics": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/business-analytics/study-programme", label: "Study programme - Bachelor's Business Analytics - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/communication-science": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/communication-science/study-programme", label: "Study programme - Bachelor's Global Communication Science (Communication Science) - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/computational-social-science": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/computational-social-science/study-programme", label: "Study programme - Bachelor's Computational Social Science - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/cultural-anthropology-and-development-sociology": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/cultural-anthropology-and-development-sociology/study-programme", label: "Study programme - Bachelor's Cultural Anthropology and Development Sociology - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/econometrics-and-data-science": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/econometrics-and-data-science/study-programme", label: "Study programme - Bachelor's Econometrics and Data Science - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/english-language-and-culture": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/english-language-and-culture/study-programme", label: "Study programme - Bachelor's English Language and Culture - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/european-studies": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/european-studies/study-programme", label: "Study programme - Bachelor's European Studies - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/global-arts-culture-and-politics": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/global-arts-culture-and-politics/study-programme", label: "Study programme - Bachelor's Global Arts, Culture and Politics (Cultural Studies) - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/human-geography-and-planning": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/human-geography-and-planning/study-programme", label: "Study programme - Bachelor's Human Geography and Planning - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/linguistics": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/linguistics/study-programme", label: "Study programme - Bachelor's Linguistics - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/literary-and-cultural-analysis": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/literary-and-cultural-analysis/study-programme", label: "Study programme - Bachelor's Literary and Cultural Analysis (Literary Studies) - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/media-and-culture": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/media-and-culture/study-programme", label: "Study programme - Bachelor's Media and Culture - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/media-and-information": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/media-and-information/study-programme", label: "Study programme - Bachelor's Media and Information - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/politics-psychology-law-and-economics": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/politics-psychology-law-and-economics/studieprogramma", label: "Studieprogramma - Bachelor Politics, Psychology, Law and Economics - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/psychology": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/psychology/study-programme", label: "Study programme - Bachelor's Psychology - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/sign-language-linguistics": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/sign-language-linguistics/study-programme", label: "Study programme - Bachelor's Sign Language Linguistics (Linguistics) - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/sociology": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/sociology/study-programme", label: "Study programme - Bachelor's Sociology - University of Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/arabische-taal-en-cultuur": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/arabische-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Bachelor Arabische taal en cultuur - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/beta-gamma": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/beta-gamma/studieprogramma", label: "Studieprogramma - Bachelor Bèta-gamma (Natural and Social Sciences) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/biologie": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/biologie/studieprogramma", label: "Studieprogramma - Bachelor Biologie - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/biomedische-wetenschappen": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/biomedische-wetenschappen/studieprogramma", label: "Studieprogramma - Bachelor Biomedische wetenschappen - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/cognition-language-and-communication": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/cognition-language-and-communication/studieprogramma", label: "Studieprogramma - Bachelor Cognition, Language and Communication - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/duitslandstudies": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/duitslandstudies/studieprogramma", label: "Studieprogramma - Bachelor Duitslandstudies (Duitse taal en cultuur) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/filosofie": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/filosofie/studieprogramma", label: "Studieprogramma - Bachelor Filosofie - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/fiscaal-recht": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/fiscaal-recht/studieprogramma", label: "Studieprogramma - Bachelor Fiscaal Recht - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/fiscale-economie": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/fiscale-economie/studieprogramma", label: "Studieprogramma - Bachelor Fiscale Economie - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/franse-taal-en-cultuur": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/franse-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Bachelor Franse taal en cultuur - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/future-planet-studies": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/future-planet-studies/studieprogramma", label: "Studieprogramma - Bachelor Future Planet Studies - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/geneeskunde": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/geneeskunde/studieprogramma", label: "Studieprogramma - Bachelor Geneeskunde - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/geschiedenis": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/geschiedenis/studieprogramma", label: "Studieprogramma - Bachelor Geschiedenis - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/griekse-en-latijnse-taal-en-cultuur": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/griekse-en-latijnse-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Bachelor Griekse en Latijnse taal en cultuur (joint degree) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/hebreeuwse-taal-en-cultuur": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/hebreeuwse-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Bachelor Hebreeuwse taal en cultuur - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/informatiekunde": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/informatiekunde/studieprogramma", label: "Studieprogramma - Bachelor Information Science (Informatiekunde) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/interdisciplinaire-sociale-wetenschap": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/interdisciplinaire-sociale-wetenschap/studieprogramma", label: "Studieprogramma - Bachelor Interdisciplinaire sociale wetenschap - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/italie-studies": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/italie-studies/studieprogramma", label: "Studieprogramma - Bachelor Italië studies (Italiaanse taal en cultuur) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/kunstgeschiedenis": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/kunstgeschiedenis/studieprogramma", label: "Studieprogramma - Bachelor Kunstgeschiedenis - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/kunstmatige-intelligentie": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/kunstmatige-intelligentie/studieprogramma", label: "Studieprogramma - Bachelor Artificial Intelligence (Kunstmatige intelligentie) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/medische-informatiekunde": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/medische-informatiekunde/studieprogramma", label: "Studieprogramma - Bachelor Medische informatiekunde - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/muziekwetenschap": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/muziekwetenschap/studieprogramma", label: "Studieprogramma - Bachelor Muziekwetenschap - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/natuur--en-sterrenkunde": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/natuur--en-sterrenkunde/studieprogramma", label: "Studieprogramma - Bachelor Natuur- en Sterrenkunde (joint degree) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/nederlandse-taal-en-cultuur": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/nederlandse-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Bachelor Nederlandse taal en cultuur - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/nieuwgriekse-taal-en-cultuur": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/nieuwgriekse-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Bachelor Nieuwgriekse taal en cultuur - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/onderwijswetenschappen": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/onderwijswetenschappen/studieprogramma", label: "Studieprogramma - Bachelor Onderwijswetenschappen - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/pedagogische-wetenschappen": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/pedagogische-wetenschappen/studieprogramma", label: "Studieprogramma - Bachelor Pedagogische wetenschappen - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/psychobiologie": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/psychobiologie/studieprogramma", label: "Studieprogramma - Bachelor Psychobiologie - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/rechtsgeleerdheid": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/rechtsgeleerdheid/studieprogramma", label: "Studieprogramma - Bachelor Rechtsgeleerdheid - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/religiewetenschappen": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/religiewetenschappen/studieprogramma", label: "Studieprogramma - Bachelor Religiewetenschappen - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/scandinavie-studies": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/scandinavie-studies/studieprogramma", label: "Studieprogramma - Bachelor Scandinavië studies (Scandinavische talen en culturen) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/scheikunde": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/scheikunde/studieprogramma", label: "Studieprogramma - Bachelor Scheikunde (joint degree) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/science-technology-and-innovation": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/science-technology-and-innovation/studieprogramma", label: "Studieprogramma - Bachelor Science, Technology and Innovation - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/slavische-talen-en-culturen": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/slavische-talen-en-culturen/studieprogramma", label: "Studieprogramma - Bachelor Slavische talen en culturen - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/spaanse-en-latijns-amerikaanse-studies": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/spaanse-en-latijns-amerikaanse-studies/studieprogramma", label: "Studieprogramma - Bachelor Spaanse en Latijns-Amerikaanse studies (Spaanse taal en cultuur) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/theaterwetenschap": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/theaterwetenschap/studieprogramma", label: "Studieprogramma - Bachelor Theaterwetenschap - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/universitaire-pabo-van-amsterdam": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/universitaire-pabo-van-amsterdam/studieprogramma", label: "Studieprogramma - Bachelor Universitaire Pabo van Amsterdam (Pedagogische wetenschappen) - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/wiskunde": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/wiskunde/studieprogramma", label: "Studieprogramma - Bachelor Wiskunde - Universiteit van Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "amsterdam/computer-science": {
    sources: [
      { url: "https://www.uva.nl/bachelor/bacheloropleidingen/informatica/studieprogramma", label: "Studieprogramma - Bachelor Informatica - Universiteit van Amsterdam" },
    ],
    checkedOn: "1 December 2026",
  },
  "amsterdam/economics-business-economics": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/economics--business-economics/study-programme", label: "The study programme - Bachelor's Economics and Business Economics - University of Amsterdam" },
    ],
    checkedOn: "1 December 2026",
  },
  "amsterdam/political-science": {
    sources: [
      { url: "https://www.uva.nl/en/bachelors/bachelorsprogrammes/political-science/study-programme", label: "Study programme - Bachelor's Political Science - University of Amsterdam" },
    ],
    checkedOn: "1 December 2026",
  },
  "barcelona/economics": {
    sources: [
      { url: "https://www.ub.edu/guiaacademica/?codEnsenyament=TG1115&curs=2026&idioma=ESP", label: "Universitat de Barcelona, Guía académica 2026/2027, Grado en Economía" },
    ],
    checkedOn: "6 December 2026",
  },
  "barcelona/medicine": {
    sources: [
      { url: "https://www.ub.edu/guiaacademica/?codEnsenyament=TG1046&curs=2026&idioma=ESP", label: "Universitat de Barcelona, Guía académica 2026/2027, Grado en Medicina (plan 2009)" },
    ],
    checkedOn: "6 December 2026",
  },
  "basel/business-and-economics": {
    sources: [
      { url: "https://wwz.unibas.ch/fileadmin/user_upload/wwz/01_Studiendekanat/01_Publikationen/01_01_Wegleitungen/2025_Wegleitung_WWZ_Bachelorstudium.pdf", label: "wwz.unibas.ch (PDF)" },
    ],
    checkedOn: "11 December 2026",
  },
  "bath/computer-science": {
    sources: [
      { url: "https://www.bath.ac.uk/courses/undergraduate-2027/computer-science/bsc-computer-science/", label: "Computer Science BSc (Hons)" },
    ],
    checkedOn: "26 November 2026",
  },
  "bath/economics": {
    sources: [
      { url: "https://www.bath.ac.uk/courses/undergraduate-2027/economics/bsc-economics/", label: "Economics BSc (Hons)" },
    ],
    checkedOn: "26 November 2026",
  },
  "bern/economics": {
    sources: [
      { url: "https://www.vwi.unibe.ch/e195368/e757672/e757678/e1529659/UNI_VWL_Broschuere_RZ_04_ger.pdf", label: "vwi.unibe.ch (PDF)" },
    ],
    checkedOn: "11 December 2026",
  },
  "birmingham/computer-science": {
    sources: [
      { url: "https://www.birmingham.ac.uk/study/undergraduate/subjects/computer-science-courses/computer-science-bsc", label: "Computer Science BSc - University of Birmingham Skip to main content" },
    ],
    checkedOn: "19 December 2026",
  },
  "birmingham/economics": {
    sources: [
      { url: "https://www.birmingham.ac.uk/study/undergraduate/subjects/economics-courses/economics-bsc", label: "Economics BSc - University of Birmingham (module information, 2027/28 entry)" },
    ],
    checkedOn: "26 November 2026",
  },
  "bocconi/economics": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/economics/study-plan", label: "Study Plan | Bocconi University" },
    ],
    checkedOn: "8 December 2026",
  },
  "bocconi/finance": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/finance/study-plan", label: "Study Plan | Bocconi University" },
    ],
    checkedOn: "8 December 2026",
  },
  "bocconi/international-politics-government": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/international-politics-and-government/study-plan", label: "Study Plan | Bocconi University" },
    ],
    checkedOn: "8 December 2026",
  },
  "bocconi/management": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/management/study-plan", label: "Study Plan | Bocconi University" },
    ],
    checkedOn: "8 December 2026",
  },
  "bocconi/management-computer-science": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/management-and-computer-science/study-plan", label: "Study Plan | Bocconi University" },
    ],
    checkedOn: "8 December 2026",
  },
  "bochum/it-security": {
    sources: [
      { url: "https://informatik.rub.de/wp-content/uploads/2026/03/MHB-BSc-ITS-SoSe-26.pdf", label: "Ruhr-Universität Bochum, Modulhandbuch B.Sc. IT-Sicherheit, SoSe 2026" },
    ],
    checkedOn: "6 December 2026",
  },
  "bologna/engineering-energy": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaEnergetica/insegnamenti/piano/2026/6678/B13/000/2026", label: "Insegnamenti: piano didattico - A.A. 2026/2027 — Ingegneria energetica - Laurea - Bologna" },
    ],
    checkedOn: "8 December 2026",
  },
  "bologna/law": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/Giurisprudenza-Bologna/il-corso/all-e-regolamento-parte-normativa-26-27.pdf", label: "corsi.unibo.it (PDF)" },
    ],
    checkedOn: "8 December 2026",
  },
  "bonn/economics": {
    sources: [
      { url: "https://www.econ.uni-bonn.de/de/studium/studienangebot/wirtschaftswissenschaften/modulhandbuecher/31b_modulhandbuch-bsc-vwl_wiwi-po2024_sose2026_2.pdf/@@download/file/31b_Modulhandbuch%20BSc%20VWL_Wiwi%20PO2024_SoSe2026_2.pdf", label: "econ.uni-bonn.de (PDF)" },
    ],
    checkedOn: "5 December 2026",
  },
  "bristol/economics": {
    sources: [
      { url: "https://www.bris.ac.uk/unit-programme-catalogue/RouteStructureCohort.jsa?ayrCode=27/28&byCohort=Y&programmeCode=9ECON001U", label: "University of Bristol programme catalogue, BSc Economics, 2027/28 cohort (year 1)" },
      { url: "https://www.bris.ac.uk/unit-programme-catalogue/RouteStructureCohort.jsa?byCohort=Y&cohort=Y&routeLevelCode=2&ayrCode=27%2F28&modeOfStudyCode=Full%20Time&programmeCode=9ECON001U", label: "Same catalogue, year 2" },
    ],
    checkedOn: "26 November 2026",
  },
  "cambridge/computer-science": {
    sources: [
      { url: "https://www.undergraduate.study.cam.ac.uk/courses/computer-science-ba-hons-meng", label: "Computer Science, BA (Hons) and MEng | Undergraduate Study" },
    ],
    checkedOn: "26 November 2026",
  },
  "cambridge/economics": {
    sources: [
      { url: "https://www.undergraduate.study.cam.ac.uk/courses/economics-ba-hons", label: "Economics, BA (Hons) | Undergraduate Study" },
    ],
    checkedOn: "16 December 2026",
  },
  "cardiff/computer-science": {
    sources: [
      { url: "https://www.cardiff.ac.uk/study/undergraduate/courses/course/computer-science-bsc", label: "Computer Science (BSc) - Study - Cardiff University" },
    ],
    checkedOn: "26 November 2026",
  },
  "cardiff/economics": {
    sources: [
      { url: "https://www.cardiff.ac.uk/study/undergraduate/courses/course/economics-bsc", label: "Economics (BSc) - Study - Cardiff University" },
    ],
    checkedOn: "26 November 2026",
  },
  "cbs/international-business": {
    sources: [
      { url: "https://studieordninger.cbs.dk/2026/ba/1355", label: "Programme regulations BSc in International Business, 2026" },
    ],
    checkedOn: "13 December 2026",
  },
  "ceu/culture-politics-society": {
    sources: [
      { url: "https://www.ceu.edu/academics/degrees/ba-culture-politics-society", label: "The BA in Culture, Politics and Society Degree at CEU" },
    ],
    checkedOn: "13 December 2026",
  },
  "ceu/philosophy-politics-economics": {
    sources: [
      { url: "https://www.ceu.edu/academics/degrees/ba-philosophy-politics-economics", label: "Study BA in Philosophy, Politics and Economics at CEU" },
    ],
    checkedOn: "13 December 2026",
  },
  "chalmers/computer-science-engineering": {
    sources: [
      { url: "https://www.chalmers.se/utbildning/dina-studier/hitta-kurs-och-programplaner/programplaner/TKDAT/", label: "Gå till innehållet" },
    ],
    checkedOn: "16 December 2026",
  },
  "charles-prague/economics-finance-management": {
    sources: [
      { url: "https://fsv.cuni.cz/en/admissions/bachelors-degrees/bachelor-economics-and-finance-bef/details", label: "Detailed information | Fakulta sociálních věd UK" },
    ],
    checkedOn: "26 November 2026",
  },
  "charles-prague/liberal-arts-humanities": {
    sources: [
      { url: "https://humanities.fhs.cuni.cz/SHVENG-44.html", label: "Study Plan in Detail - Liberal Arts and Humanities, Faculty of Humanities, Charles University" },
    ],
    checkedOn: "26 November 2026",
  },
  "cologne/business-administration": {
    sources: [
      { url: "https://wiso.uni-koeln.de/sites/fakultaet/dokumente/downloads/Modulhandbuecher/Bachelor_MHB_aktuelles_Studienjahr/b_mhb_po2021_bwl.pdf", label: "wiso.uni-koeln.de (PDF)" },
    ],
    checkedOn: "6 December 2026",
  },
  "complutense/law": {
    sources: [
      { url: "https://biblioteca.ucm.es/estudios/2025-26/grado-derecho2020-plan", label: "Biblioteca Complutense" },
    ],
    checkedOn: "6 December 2026",
  },
  "complutense/political-science": {
    sources: [
      { url: "https://www.ucm.es/estudios/grado-cienciaspoliticas-plan", label: "Universidad Complutense de Madrid" },
    ],
    checkedOn: "6 December 2026",
  },
  "copenhagen/computer-science": {
    sources: [
      { url: "https://www.ku.dk/studier/bachelor/datalogi", label: "Bachelor i datalogi" },
    ],
    checkedOn: "13 December 2026",
  },
  "copenhagen/economics": {
    sources: [
      { url: "https://www.ku.dk/studier/bachelor/oekonomi", label: "Bachelor i økonomi - uddannelser på Københavns Universitet" },
    ],
    checkedOn: "13 December 2026",
  },
  "copenhagen/political-science": {
    sources: [
      { url: "https://www.ku.dk/studier/bachelor/statskundskab", label: "Bachelor i statskundskab - uddannelser på Københavns Universitet" },
    ],
    checkedOn: "13 December 2026",
  },
  "dtu/general-engineering": {
    sources: [
      { url: "https://student.dtu.dk/en/programme-specifications/bachelor-of-science-in-engineering/general-engineering/current-study-plan", label: "Study plan 2026 - General Engineering" },
    ],
    checkedOn: "13 December 2026",
  },
  "dtu/software-technology": {
    sources: [
      { url: "https://student.dtu.dk/studieordninger/bachelor/softwareteknologi/studieplan", label: "Studieplan for Softwareteknologi" },
    ],
    checkedOn: "13 December 2026",
  },
  "durham/economics": {
    sources: [
      { url: "https://www.durham.ac.uk/business/courses/economics-l100/", label: "Economics L100 - Durham University" },
    ],
    checkedOn: "19 December 2026",
  },
  "ecole-polytechnique/bachelor-of-science": {
    sources: [
      { url: "https://synapses.polytechnique.fr/catalogue/2026-2027/parcours/76/BS-S1-bachelor-of-sciences-semestre-1", label: "BX-S1 - Bachelor of Sciences - Semestre 1 | Catalogue 2026-2027 | SynapseS" },
    ],
    checkedOn: "7 December 2026",
  },
  "edinburgh/computer-science": {
    sources: [
      { url: "https://www.drps.ed.ac.uk/26-27/dpt/utcmpsi.htm", label: "DPT: Computer Science (BSc Hons) (UTCMPSI)" },
    ],
    checkedOn: "16 December 2026",
  },
  "ens-lyon/cpes-science-society-economics": {
    sources: [
      { url: "https://www.ens-lyon.fr/sites/default/files/2024-12/Fiche-parcours-CPES-Parc-ENS-2025.pdf", label: "ens-lyon.fr (PDF)" },
    ],
    checkedOn: "8 December 2026",
  },
  "ens-lyon/cpes-science-society-sciences": {
    sources: [
      { url: "https://www.ens-lyon.fr/sites/default/files/2024-12/Fiche-parcours-CPES-Parc-ENS-2025.pdf", label: "ens-lyon.fr (PDF)" },
    ],
    checkedOn: "7 December 2026",
  },
  "epfl/computer-science": {
    sources: [
      { url: "https://edu.epfl.ch/studyplan/fr/propedeutique/informatique/", label: "Propédeutique & MAN - Informatique - EPFL" },
      { url: "https://edu.epfl.ch/studyplan/en/bachelor/computer-science/", label: "Bachelor Cycle - Computer Science - EPFL" },
    ],
    checkedOn: "12 December 2026",
  },
  "epfl/mechanical-engineering": {
    sources: [
      { url: "https://edu.epfl.ch/studyplan/fr/bachelor/genie-mecanique/", label: "Cycle Bachelor - Génie mécanique - EPFL" },
      { url: "https://edu.epfl.ch/studyplan/fr/propedeutique/genie-mecanique/", label: "Propédeutique & MAN - Génie mécanique - EPFL" },
    ],
    checkedOn: "11 December 2026",
  },
  "erasmus/ibeb": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/international-bachelor-economics-and-business-economics/programme-overview", label: "Programme overview Bachelor International Bachelor Economics and Business Economics | Erasmus University Ro..." },
    ],
    checkedOn: "1 December 2026",
  },
  "erasmus/international-business-administration": {
    sources: [
      { url: "https://www.rsm.nl/fileadmin/Service_departments/Examination_board/BScIBA_-TER_2026-2027__established_25_August_2026_.pdf", label: "RSM Teaching and Examination Regulations BSc IBA 2026-2027, Annex 1" },
    ],
    checkedOn: "5 December 2026",
  },
  "eth-zurich/computer-science": {
    sources: [
      { url: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/sucheLehrangebot.view?lerneinheitscode=&deptId=5&famname=&unterbereichAbschnittId=&seite=0&lerneinheitstitel=&rufname=&kpRange=0,999&lehrsprache=&bereichAbschnittId=&semkez=2026W&studiengangAbschnittId=&studiengangTyp=BSC&ansicht=1&lang=de&katalogdaten=&wahlinfo=", label: "Vorlesungsverzeichnis ETH Zürich, Herbstsemester 2026" },
      { url: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/sucheLehrangebot.view?lerneinheitscode=&deptId=5&famname=&unterbereichAbschnittId=&seite=0&lerneinheitstitel=&rufname=&kpRange=0,999&lehrsprache=&bereichAbschnittId=&semkez=2026S&studiengangAbschnittId=&studiengangTyp=BSC&ansicht=1&lang=de&katalogdaten=&wahlinfo=", label: "Vorlesungsverzeichnis ETH Zürich, Frühjahrssemester 2026" },
      { url: "https://inf.ethz.ch/studies/bachelor.html", label: "Bachelor's Programme – Department of Computer Science | ETH Zurich" },
    ],
    checkedOn: "14 December 2026",
  },
  "eth-zurich/mathematics": {
    sources: [
      { url: "https://ethz.ch/content/dam/ethz/main/education/bachelor/mathematik-angewandte-mathematik/files/math_bsc_guide_2024_de.pdf", label: "ethz.ch (PDF)" },
    ],
    checkedOn: "11 December 2026",
  },
  "exeter/computer-science": {
    sources: [
      { url: "https://www.exeter.ac.uk/undergraduate-degrees/bsc-computer-science/", label: "BSc Computer Science | BCS Accredited Degree | University of Exeter" },
    ],
    checkedOn: "26 November 2026",
  },
  "exeter/economics": {
    sources: [
      { url: "https://www.exeter.ac.uk/undergraduate-degrees/bsc-economics/", label: "BSc Economics | Triple-Accredited Business School | University of Exeter" },
    ],
    checkedOn: "26 November 2026",
  },
  "fau-erlangen/molecular-medicine": {
    sources: [
      { url: "https://www.doc.zuv.fau.de//L1/PO/Med/Molekulare_Medizin/konsolidierte_Fassungen/BSc_Molekulare_Medizin-MSc_Molecular_Medicine_PO_MolMed_20230822_idF_20250711.pdf", label: "FAU Prüfungsordnung B.Sc. Molekulare Medizin, consolidated version of 11 July 2025 (Anlage 1)" },
    ],
    checkedOn: "6 December 2026",
  },
  "freiburg/liberal-arts-and-sciences": {
    sources: [
      { url: "https://uni-freiburg.de/ucf/wp-content/uploads/sites/22/Module-Handbook-LAS-StuPO-2020-12-2024.pdf", label: "uni-freiburg.de (PDF)" },
    ],
    checkedOn: "5 December 2026",
  },
  "fu-berlin/psychology": {
    sources: [
      { url: "https://www.ewi-psy.fu-berlin.de/verwaltung-service/studienangelegenheiten/pruefungsbuero/studienbuero_psy/download/Studienordnung-E.pdf", label: "ewi-psy.fu-berlin.de (PDF)" },
    ],
    checkedOn: "5 December 2026",
  },
  "geneva/international-relations": {
    sources: [
      { url: "https://www.unige.ch/gsi/application/files/3917/5679/6808/Guide_partie_1_annee_25_26_def.pdf", label: "unige.ch (PDF)" },
    ],
    checkedOn: "11 December 2026",
  },
  "ghent/business-economics": {
    sources: [
      { url: "https://www.ugent.be/eb/nl/student/curriculuminfo/curriculum/curriculumsamenstellen/hw/structuur-hw.htm", label: "Structuur van de opleiding Handelswetenschappen — Faculteit Economie en Bedrijfskunde — Universiteit Gent" },
    ],
    checkedOn: "11 December 2026",
  },
  "glasgow/economics": {
    sources: [
      { url: "https://www.gla.ac.uk/undergraduate/degrees/economics/", label: "University of Glasgow - Undergraduate study - 2027 Degree programmes A‑Z - Economics" },
    ],
    checkedOn: "19 December 2026",
  },
  "goettingen/economics": {
    sources: [
      { url: "https://www.uni-goettingen.de/de/document/download/294b9879dc07eba913a4de59fc11ddf5.pdf/BA%20VWL%20Mono_neues%20Konzept%20zum%20WiSe%202026%2027_20260129.pdf", label: "uni-goettingen.de (PDF)" },
    ],
    checkedOn: "5 December 2026",
  },
  "gothenburg/business-economics": {
    sources: [
      { url: "https://www.gu.se/studera/hitta-utbildning/ekonomie-kandidatprogrammet-kurser-och-valmojligheter", label: "Ekonomie kandidatprogrammet: Kurser och valmöjligheter | Göteborgs universitet" },
    ],
    checkedOn: "16 December 2026",
  },
  "groningen/economics-business-economics": {
    sources: [
      { url: "https://www.rug.nl/bachelors/economics-and-business-economics/#programme", label: "Economie en Bedrijfseconomie | Bacheloropleidingen | Rijksuniversiteit Groningen" },
    ],
    checkedOn: "1 December 2026",
  },
  "groningen/international-business": {
    sources: [
      { url: "https://www.rug.nl/bachelors/international-business/#programme", label: "International Business | Bacheloropleidingen | Rijksuniversiteit Groningen" },
    ],
    checkedOn: "1 December 2026",
  },
  "groningen/international-relations-international-organization": {
    sources: [
      { url: "https://www.rug.nl/bachelors/international-relations-and-international-organization/#programme", label: "Internationale Betrekkingen en Internationale Organisatie | Bacheloropleidingen | Rijksuniversiteit Groningen" },
    ],
    checkedOn: "1 December 2026",
  },
  "groningen/medicine": {
    sources: [
      { url: "https://www.rug.nl/umcg/education/geneeskunde/bachelor/g2020-programma-bachelor-geneeskunde-2026-2027.pdf", label: "rug.nl (PDF)" },
    ],
    checkedOn: "1 December 2026",
  },
  "hamburg/business-administration": {
    sources: [
      { url: "https://www.bwl.uni-hamburg.de/studium/bachelor-studiengaenge/bachelor-of-science-bwl/informationen-bachelor-reform-2627-aktualisiert.pdf", label: "bwl.uni-hamburg.de (PDF)" },
    ],
    checkedOn: "5 December 2026",
  },
  "heidelberg/molecular-biotechnology": {
    sources: [
      { url: "https://backend.uni-heidelberg.de/de/dokumente/studien-und-pruefungsordnung-molekulare-biotechnologie-ba-2025-02-04/download", label: "backend.uni-heidelberg.de (PDF)" },
    ],
    checkedOn: "5 December 2026",
  },
  "helsinki/computer-science": {
    sources: [
      { url: "https://www.helsinki.fi/en/degree-programmes/science-bachelors-programme/studying", label: "Studying | Science | Bachelor's programme | University of Helsinki" },
    ],
    checkedOn: "26 November 2026",
  },
  "helsinki/liberal-arts-sciences": {
    sources: [
      { url: "https://www.helsinki.fi/en/degree-programmes/liberal-arts-and-sciences-bachelors-programme/studying/structure-programme", label: "Structure of the programme | Liberal Arts and Sciences | University of Helsinki" },
    ],
    checkedOn: "26 November 2026",
  },
  "ie-university/business-administration": {
    sources: [
      { url: "https://www.ie.edu/university/studies/academic-programs/bachelor-business-administration/the-program/", label: "Study Plan - Bachelor in Business Administration | IE University" },
    ],
    checkedOn: "7 December 2026",
  },
  "ie-university/computer-science-ai": {
    sources: [
      { url: "https://www.ie.edu/university/studies/academic-programs/bachelor-computer-science-artificial-intelligence/the-program/", label: "Study Plan - Bachelor in Computer Science & AI | IE University" },
    ],
    checkedOn: "7 December 2026",
  },
  "ie-university/international-relations": {
    sources: [
      { url: "https://www.ie.edu/university/studies/academic-programs/bachelor-international-relations/the-program/", label: "Study Plan - Bachelor in International Relations | IE University" },
    ],
    checkedOn: "7 December 2026",
  },
  "imperial/computing": {
    sources: [
      { url: "https://www.imperial.ac.uk/study/courses/undergraduate/computing-beng/", label: "Computing BEng | Study | Imperial College London (2027 entry: module names)" },
      { url: "https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/computing/2627/G400-BEng-Computing-2026-27.pdf", label: "Programme Specification G400 BEng Computing 2026-27 (module credits)" },
    ],
    checkedOn: "19 December 2026",
  },
  "kings-college-london/law": {
    sources: [
      { url: "https://www.kcl.ac.uk/study/undergraduate/courses/law-llb/teaching-modules", label: "Teaching & Modules - Law LLB | King's College London (2027 entry)" },
    ],
    checkedOn: "16 December 2026",
  },
  "kit-karlsruhe/computer-science": {
    sources: [
      { url: "https://www.informatik.kit.edu/downloads/studium/SPO22_Informatik_Uebersicht_Studienplanung.pdf", label: "informatik.kit.edu (PDF)" },
    ],
    checkedOn: "6 December 2026",
  },
  "kth/computer-science": {
    sources: [
      { url: "https://www.kth.se/student/kurser/program/CDATE/20262/arskurs1", label: "KTH utbildningsplan CDATE, kull HT2026, årskurs 1" },
      { url: "https://www.kth.se/student/kurser/program/CDATE/20262/arskurs2", label: "KTH utbildningsplan CDATE, kull HT2026, årskurs 2" },
      { url: "https://www.kth.se/student/kurser/program/CDATE/20262/arskurs3", label: "KTH utbildningsplan CDATE, kull HT2026, årskurs 3" },
    ],
    checkedOn: "14 December 2026",
  },
  "kth/engineering-physics": {
    sources: [
      { url: "https://www.kth.se/student/kurser/program/CTFYS/20262/arskurs1", label: "KTH utbildningsplan CTFYS, kull HT2026, årskurs 1" },
      { url: "https://www.kth.se/student/kurser/program/CTFYS/20262/arskurs2", label: "KTH utbildningsplan CTFYS, kull HT2026, årskurs 2" },
      { url: "https://www.kth.se/student/kurser/program/CTFYS/20262/arskurs3", label: "KTH utbildningsplan CTFYS, kull HT2026, årskurs 3" },
    ],
    checkedOn: "14 December 2026",
  },
  "kth/industrial-engineering": {
    sources: [
      { url: "https://www.kth.se/student/kurser/program/CINEK/20262/arskurs1", label: "KTH utbildningsplan CINEK, kull HT2026, årskurs 1" },
      { url: "https://www.kth.se/student/kurser/program/CINEK/20262/arskurs2", label: "KTH utbildningsplan CINEK, kull HT2026, årskurs 2" },
      { url: "https://www.kth.se/student/kurser/program/CINEK/20262/arskurs3", label: "KTH utbildningsplan CINEK, kull HT2026, årskurs 3" },
    ],
    checkedOn: "14 December 2026",
  },
  "ku-leuven/economics": {
    sources: [
      { url: "https://onderwijsaanbod.kuleuven.be/opleidingen/n/SC_51016746.htm", label: "Bachelor in de economische wetenschappen (Leuven) - Studieprogramma" },
    ],
    checkedOn: "11 December 2026",
  },
  "ku-leuven/engineering": {
    sources: [
      { url: "https://onderwijsaanbod.kuleuven.be/opleidingen/e/SC_57861104.htm", label: "Bachelor in de ingenieurswetenschappen (programma voor studenten gestart in 2024-2025 of later) (Leuven) - ..." },
    ],
    checkedOn: "11 December 2026",
  },
  "lancaster/computer-science": {
    sources: [
      { url: "https://www.lancaster.ac.uk/study/undergraduate/courses/computer-science-bsc-hons-g400/2027/", label: "-->" },
    ],
    checkedOn: "26 November 2026",
  },
  "lancaster/economics": {
    sources: [
      { url: "https://www.lancaster.ac.uk/study/undergraduate/courses/economics-bsc-hons-l100/2027/", label: "-->" },
    ],
    checkedOn: "26 November 2026",
  },
  "leeds/computer-science": {
    sources: [
      { url: "https://catalogue.leeds.ac.uk/Programme/202627?code=BSCS-R", label: "Undergraduate module Catalogue : Module and Programme Catalogue" },
    ],
    checkedOn: "19 December 2026",
  },
  "leeds/economics": {
    sources: [
      { url: "https://courses.leeds.ac.uk/f836/economics-bsc", label: "Economics BSc | University of Leeds" },
    ],
    checkedOn: "19 December 2026",
  },
  "leiden/international-relations": {
    sources: [
      { url: "https://studiegids.universiteitleiden.nl/studies/BA-POWE-IRO?tab=study-structure&year=2261", label: "Leiden University prospectus 2026-2027, International Relations and Organisations" },
    ],
    checkedOn: "9 December 2026",
  },
  "lisbon/economics": {
    sources: [
      { url: "https://www.iseg.ulisboa.pt/en/study/undergraduate/economics", label: "Economics - ISEG" },
    ],
    checkedOn: "9 December 2026",
  },
  "liverpool/computer-science": {
    sources: [
      { url: "https://www.liverpool.ac.uk/courses/computer-science-bsc-hons", label: "Computer Science BSc (Hons) | Courses | University of Liverpool" },
    ],
    checkedOn: "26 November 2026",
  },
  "liverpool/economics": {
    sources: [
      { url: "https://www.liverpool.ac.uk/courses/economics-bsc-hons", label: "Economics BSc (Hons) | Courses | University of Liverpool" },
    ],
    checkedOn: "26 November 2026",
  },
  "lmu-munich/economics": {
    sources: [
      { url: "https://www.lmu.de/de/studium/studienangebot/alle-studienfaecher-und-studiengaenge/volkswirtschaftslehre-bachelor-hauptfach-3027.html", label: "Volkswirtschaftslehre (Bachelor/Hauptfach) 3027 - LMU München" },
    ],
    checkedOn: "5 December 2026",
  },
  "lmu-munich/law": {
    sources: [
      { url: "https://www.lmu.de/de/studium/studienangebot/alle-studienfaecher-und-studiengaenge/rechtswissenschaft-erste-juristische-pruefung-hauptfach-5427.html", label: "Rechtswissenschaft (Erste Juristische Prüfung) | LMU München" },
    ],
    checkedOn: "5 December 2026",
  },
  "lmu-munich/medicine": {
    sources: [
      { url: "https://www.lmu.de/de/studium/studienangebot/alle-studienfaecher-und-studiengaenge/medizin-1.-studienabschnitt-staatsexamen-hauptfach-5392.html", label: "Medizin 1. Studienabschnitt (Staatsexamen/Hauptfach) 5 … - LMU München" },
    ],
    checkedOn: "5 December 2026",
  },
  "loughborough/computer-science": {
    sources: [
      { url: "https://www.lboro.ac.uk/study/undergraduate/courses/computer-science-bsc/", label: "Computer Science BSc | Undergraduate study | Loughborough University" },
    ],
    checkedOn: "26 November 2026",
  },
  "loughborough/economics": {
    sources: [
      { url: "https://www.lboro.ac.uk/study/undergraduate/courses/economics/", label: "Economics BSc | Undergraduate study | Loughborough University" },
    ],
    checkedOn: "26 November 2026",
  },
  "lse/economics": {
    sources: [
      { url: "https://www.lse.ac.uk/resources/calendar2026-2027/programmeRegulations/undergraduate/2026/BScEconomics.htm", label: "LSE Calendar 2026/27, programme regulations BSc Economics" },
    ],
    checkedOn: "16 December 2026",
  },
  "lse/international-relations": {
    sources: [
      { url: "https://www.lse.ac.uk/resources/calendar2026-2027/programmeRegulations/undergraduate/2026/BScInternationalRelations.htm", label: "LSE Calendar 2026/27, programme regulations BSc International Relations" },
    ],
    checkedOn: "16 December 2026",
  },
  "lund/economy-society": {
    sources: [
      { url: "https://www.lunduniversity.lu.se/study/economy-and-society-bachelors-programme-EGESO/programme-structure", label: "Programme structure | Economy and Society - Bachelor's Programme | Lund University" },
    ],
    checkedOn: "14 December 2026",
  },
  "lund/international-business": {
    sources: [
      { url: "https://www.lunduniversity.lu.se/study/international-business-bachelors-programme-EGIBU/programme-structure", label: "Programme structure | International Business - Bachelor's Programme | Lund University" },
    ],
    checkedOn: "14 December 2026",
  },
  "luxembourg/computer-science": {
    sources: [
      { url: "https://www.uni.lu/fstm-en/study-programs/bachelor-in-computer-science/programme/", label: "Bachelor in Computer Science: Courses | University of Luxembourg" },
    ],
    checkedOn: "26 November 2026",
  },
  "maastricht/arts-and-culture": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50021087", label: "Maastricht University course catalogue 2026-2027, Bachelor Arts and Culture" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/biomedical-sciences": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017304", label: "Maastricht University course catalogue 2026-2027, Bachelor Biomedical Sciences" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/brain-science": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/52637834", label: "Maastricht University course catalogue 2026-2027, Bachelor Brain Science" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/business-analytics": {
    sources: [
      { url: "https://sbeosp.maastrichtuniversity.nl/ay2026-2027/sc2507.htm", label: "Bachelor Business Analytics 2026-2027 | SBE Outline Study Programme" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/business-engineering": {
    sources: [
      { url: "https://sbeosp.maastrichtuniversity.nl/ay2026-2027/sc9551.htm", label: "Bachelor Business Engineering 2026-2027 | SBE Outline Study Programme" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/circular-engineering": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/9502", label: "Maastricht University course catalogue 2026-2027, Bachelor Circular Engineering" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/computer-science": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/52451738", label: "Maastricht University course catalogue 2026-2027, Bachelor Computer Science" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/data-science-and-artificial-intelligence": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017317", label: "Maastricht University course catalogue 2026-2027, Bachelor Data Science and Artificial Intelligence" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/digital-society": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/51794388", label: "Maastricht University course catalogue 2026-2027, Bachelor Digital Society" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/european-public-health": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017305", label: "Maastricht University course catalogue 2026-2027, Bachelor European Public Health" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/european-studies": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017259", label: "Maastricht University course catalogue 2026-2027, Bachelor European Studies" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/global-studies": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/51874877", label: "Maastricht University course catalogue 2026-2027, Bachelor Global Studies" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/health-sciences": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017303", label: "Maastricht University course catalogue 2026-2027, Bachelor Health Sciences" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/maastricht-science-programme": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50543116", label: "Maastricht University course catalogue 2026-2027, Bachelor Maastricht Science Programme" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/medicine": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017346", label: "Maastricht University course catalogue 2026-2027, Bachelor Medicine" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/rechtsgeleerdheid": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017321", label: "Maastricht University course catalogue 2026-2027, Bachelor Rechtsgeleerdheid" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/regenerative-medicine-and-technology": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/52571334", label: "Maastricht University course catalogue 2026-2027, Bachelor Regenerative Medicine and Technology" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/sustainable-bioscience": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/53064593", label: "Maastricht University course catalogue 2026-2027, Bachelor Sustainable Bioscience" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/university-college-maastricht": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017334", label: "Maastricht University course catalogue 2026-2027, Bachelor University College Maastricht" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/urban-sustainability-studies": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/8571", label: "Maastricht University course catalogue 2026-2027, Bachelor Urban Sustainability Studies (year one)" },
    ],
    checkedOn: "10 December 2026",
  },
  "maastricht/econometrics-operations-research": {
    sources: [
      { url: "https://www.maastrichtuniversity.nl/education/bachelor/programmes/econometrics-operations-research/courses-and-curriculum", label: "Econometrics & Operations Research: courses and curriculum | Maastricht University" },
    ],
    checkedOn: "1 December 2026",
  },
  "maastricht/economics-business-and-economics": {
    sources: [
      { url: "https://sbeosp.maastrichtuniversity.nl/ay2026-2027/sc2501_s1.htm", label: "Bachelor Economics and Business Economics | Specialisation Economics 2026-2027" },
    ],
    checkedOn: "1 December 2026",
  },
  "maastricht/european-law-school": {
    sources: [
      { url: "https://courserepository.maastrichtuniversity.nl/p/program/EN/50017324", label: "Maastricht University course catalogue 2026-2027, Bachelor European Law School" },
    ],
    checkedOn: "1 December 2026",
  },
  "maastricht/international-business": {
    sources: [
      { url: "https://www.maastrichtuniversity.nl/education/bachelor/programmes/international-business/courses-and-curriculum", label: "International Business - Come study at Maastricht University! - Maastricht University" },
      { url: "https://www.maastrichtuniversity.nl/education/bachelor/programmes/economics-and-business-economics/courses-and-curriculum", label: "Economics and Business Economics - Come study at Maastricht University! - Maastricht University" },
    ],
    checkedOn: "1 December 2026",
  },
  "maastricht/psychology": {
    sources: [
      { url: "https://www.maastrichtuniversity.nl/file/fpn-eer-2026-2027-bapsyennlcurriculum20242026-2027paedefpdf", label: "maastrichtuniversity.nl (PDF)" },
    ],
    checkedOn: "1 December 2026",
  },
  "mainz/communication-studies": {
    sources: [
      { url: "https://cms.zdv.uni-mainz.de/ifp-studium/wp-content/uploads/sites/906/2025/09/Modulhandbuch-BA-Publizistik-2023-Kernfach_18.06.2024.pdf", label: "cms.zdv.uni-mainz.de (PDF)" },
    ],
    checkedOn: "6 December 2026",
  },
  "manchester/computer-science": {
    sources: [
      { url: "https://www.manchester.ac.uk/study/undergraduate/courses/2027/00560/bsc-computer-science/course-details/", label: "BSc Computer Science - course details (2027 entry) | The University of Manchester" },
    ],
    checkedOn: "19 December 2026",
  },
  "muenster/business-administration": {
    sources: [
      { url: "https://www.wiwi.uni-muenster.de/fakultaet/de/studium/studiengaenge/bachelor/bwl/studium", label: "Aufbau des Studiums | Wirtschaftswissenschaftliche Fakultät" },
    ],
    checkedOn: "6 December 2026",
  },
  "newcastle/computer-science": {
    sources: [
      { url: "https://www.ncl.ac.uk/undergraduate/degrees/g400/", label: "Computer Science BSc | Undergraduate | Newcastle University Computer Science | Undergraduate | Newcastle Un..." },
    ],
    checkedOn: "26 November 2026",
  },
  "newcastle/economics": {
    sources: [
      { url: "https://www.ncl.ac.uk/undergraduate/degrees/l100/", label: "Economics BSc Honours | Undergraduate | Newcastle University Economics | Undergraduate | Newcastle Universi..." },
    ],
    checkedOn: "26 November 2026",
  },
  "nottingham/computer-science": {
    sources: [
      { url: "https://www.nottingham.ac.uk/studywithus/ugstudy/courses/UG/Computer-Science-BSc-Hons.html", label: "Computer Science BSc (Hons) | University of Nottingham" },
    ],
    checkedOn: "24 December 2026",
  },
  "nottingham/economics": {
    sources: [
      { url: "https://www.nottingham.ac.uk/studywithus/ugstudy/courses/UG/Economics-BSc-Hons.html", label: "Economics BSc (Hons) | University of Nottingham" },
    ],
    checkedOn: "24 December 2026",
  },
  "nova-lisbon/economics": {
    sources: [
      { url: "https://www.novasbe.unl.pt/en/programs/bachelors/economics/program", label: "Bachelor's in Economics - Program | Nova SBE" },
    ],
    checkedOn: "10 December 2026",
  },
  "nova-lisbon/management": {
    sources: [
      { url: "https://www.novasbe.unl.pt/en/programs/bachelors/management/program", label: "Program - Bachelor in Management | Nova SBE" },
    ],
    checkedOn: "10 December 2026",
  },
  "oslo/economics": {
    sources: [
      { url: "https://www.uio.no/studier/program/samfunnsokonomi/oppbygging/", label: "Oppbygging og gjennomføring – Samfunnsøkonomi (bachelor) – Universitetet i Oslo" },
    ],
    checkedOn: "16 December 2026",
  },
  "oxford/engineering-science": {
    sources: [
      { url: "https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/engineering-science", label: "Engineering Science | Oxford University" },
    ],
    checkedOn: "16 December 2026",
  },
  "oxford/ppe": {
    sources: [
      { url: "https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/philosophy-politics-and-economics", label: "Philosophy, Politics and Economics | Oxford University" },
    ],
    checkedOn: "16 December 2026",
  },
  "padua/information-engineering": {
    sources: [
      { url: "https://apply.unipd.it/courses/course/182-information-engineering", label: "Information Engineering - University of Padua" },
      { url: "https://degrees.dei.unipd.it/information-engineering/", label: "Information Engineering - Department of Information Engineering, University of Padua (course list by year)" },
    ],
    checkedOn: "9 December 2026",
  },
  "padua/psychological-science": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11964", label: "Università di Padova course catalogue 2026/27: Psychological Science" },
      { url: "https://apply.unipd.it/courses/course/27-psychological-science", label: "Psychological Science - University of Padua" },
    ],
    checkedOn: "10 December 2026",
  },
  "pantheon-sorbonne/economics-international-track": {
    sources: [
      { url: "https://www.pantheonsorbonne.fr/sites/default/files/2026-03/Fiche%20licence%20Economie%202026%202027.pdf", label: "pantheonsorbonne.fr (PDF)" },
    ],
    checkedOn: "8 December 2026",
  },
  "pantheon-sorbonne/law": {
    sources: [
      { url: "https://www.pantheonsorbonne.fr/sites/default/files/2026-10/Fiche%20licence%20Droit%202027%202028.pdf", label: "pantheonsorbonne.fr (PDF)" },
    ],
    checkedOn: "8 December 2026",
  },
  "paris-saclay/mathematics-computer-science": {
    sources: [
      { url: "https://www.universite-paris-saclay.fr/formation/licence/informatique/l1-portail-mathematiques-informatique-mi", label: "L1 Portail Mathématiques, Informatique (MI) | Université Paris-Saclay (programme)" },
    ],
    checkedOn: "7 December 2026",
  },
  "polimi/computer-science-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=531&ac_ins=0&k_indir=IT1&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Manifesti degli Studi" },
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=531&ac_ins=0&k_indir=I3I&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Manifesti degli Studi" },
    ],
    checkedOn: "8 December 2026",
  },
  "polimi/design": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=19&k_corso_la=1020&ac_ins=0&k_indir=P1&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Design del prodotto industriale" },
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/extra/RegolamentoPublic.do?jaf_currentWFID=main&EVN_DEFAULT=evento&aa=2026&k_corso_la=1020&lang=IT", label: "Regolamento didattico 2026/27, Design del prodotto industriale" },
    ],
    checkedOn: "8 December 2026",
  },
  "polimi/aerospace-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=514&ac_ins=0&k_indir=AER&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Aerospaziale" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-aerospaziale", label: "Ingegneria Aerospaziale - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/biomedical-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=516&ac_ins=0&k_indir=BIO&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Biomedica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-biomedica", label: "Ingegneria Biomedica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/chemical-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=517&ac_ins=0&k_indir=N1L&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Chimica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-chimica", label: "Ingegneria Chimica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/civil-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=1&k_corso_la=507&ac_ins=0&k_indir=OAI&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Civile" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-civile", label: "Ingegneria Civile - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/materials-nanotechnology-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=518&ac_ins=0&k_indir=U1L&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria dei Materiali e delle Nanotecnologie" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-dei-materiali-e-delle-nanotecnologie", label: "Ingegneria dei Materiali e delle Nanotecnologie - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/industrial-production-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=521&ac_ins=0&k_indir=PGG&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria della Produzione Industriale" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-della-produzione-industriale", label: "Ingegneria della Produzione Industriale - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/automation-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=519&ac_ins=0&k_indir=A1A&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria dell'Automazione" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-dellautomazione", label: "Ingegneria dell'Automazione - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/electrical-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=522&ac_ins=0&k_indir=R1O&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Elettrica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-elettrica", label: "Ingegneria Elettrica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/electronic-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=523&ac_ins=0&k_indir=E1A&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Elettronica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-elettronica", label: "Ingegneria Elettronica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/energy-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=524&ac_ins=0&k_indir=ENN&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Energetica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-energetica", label: "Ingegneria Energetica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/physics-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=526&ac_ins=0&k_indir=F1A&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Fisica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-fisica", label: "Ingegneria Fisica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/management-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=530&ac_ins=0&k_indir=PND&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Gestionale" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-gestionale", label: "Ingegneria Gestionale - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/mathematical-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=532&ac_ins=0&k_indir=MTM&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Matematica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-matematica", label: "Ingegneria Matematica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/mechanical-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=534&ac_ins=0&k_indir=MEC&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Meccanica" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-meccanica", label: "Ingegneria Meccanica - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/environmental-land-planning-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=1&k_corso_la=508&ac_ins=0&k_indir=M1A&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria per l'Ambiente e il Territorio" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-per-lambiente-e-il-territorio", label: "Ingegneria per l'Ambiente e il Territorio - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/building-construction-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=222&k_corso_la=1030&ac_ins=0&k_indir=IE1&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Edile e delle Costruzioni" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-edile-e-delle-costruzioni", label: "Ingegneria Edile e delle Costruzioni - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/building-engineering-architecture": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=222&k_corso_la=1033&ac_ins=0&k_indir=EQ2&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Ingegneria Edile-Architettura" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/ingegneria-edile-architettura", label: "Ingegneria Edile-Architettura - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/architectural-design": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=222&k_corso_la=1031&ac_ins=0&k_indir=MIA&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Progettazione dell'Architettura" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/progettazione-dellarchitettura", label: "Progettazione dell'Architettura - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/urban-planning": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=222&k_corso_la=1032&ac_ins=0&k_indir=CAP&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Urbanistica: Città Ambiente Paesaggio" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/urbanistica-citta-ambiente-paesaggio", label: "Urbanistica: Città Ambiente Paesaggio - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/interior-design": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=19&k_corso_la=1019&ac_ins=0&k_indir=I1&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Design degli Interni" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/design-degli-interni", label: "Design degli Interni - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/communication-design": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=19&k_corso_la=1021&ac_ins=0&k_indir=C1&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Design della Comunicazione" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/design-della-comunicazione", label: "Design della Comunicazione - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/fashion-design": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=19&k_corso_la=1022&ac_ins=0&k_indir=M1&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Design della Moda" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/design-della-moda", label: "Design della Moda - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/interaction-design": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=19&k_corso_la=1014&ac_ins=0&k_indir=IDE&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Interaction Design" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/interaction-design", label: "Interaction Design - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/engineering-science": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=571&ac_ins=0&k_indir=ENS&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Engineering Science" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/engineering-science", label: "Engineering Science - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/industrial-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=572&ac_ins=0&k_indir=IND&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Industrial Engineering" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/industrial-engineering", label: "Industrial Engineering - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polimi/process-engineering": {
    sources: [
      { url: "https://onlineservices.polimi.it/manifesti/manifesti/controller/ManifestoPublic.do?evn_default=EVENTO&aa=2026&k_cf=225&k_corso_la=573&ac_ins=0&k_indir=PRS&lang=IT&tipoCorso=ALL_TIPO_CORSO&semestre=ALL_SEMESTRI", label: "Politecnico di Milano, Manifesto degli studi 2026/27, Process Engineering" },
      { url: "https://www.polimi.it/formazione/corsi-di-laurea/dettaglio-corso/process-engineering", label: "Process Engineering - Corso di laurea, Politecnico di Milano" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/computer-engineering": {
    sources: [
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/computer-engineering/programme-curriculum", label: "Programme curriculum | Politecnico di Torino" },
    ],
    checkedOn: "9 December 2026",
  },
  "polito/mechanical-engineering": {
    sources: [
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/mechanical-engineering/programme-curriculum", label: "Programme curriculum | Politecnico di Torino" },
    ],
    checkedOn: "12 December 2026",
  },
  "pompeu-fabra/global-studies": {
    sources: [
      { url: "https://www.upf.edu/en/web/grau-obert/estudis-globals", label: "Global Studies - Open Bachelor's Degree Programme (UPF), first-year subjects" },
    ],
    checkedOn: "7 December 2026",
  },
  "porto/economics": {
    sources: [
      { url: "https://programmes.fep.up.pt/bachelors/economics/", label: "Bachelor in Economics | FEP" },
    ],
    checkedOn: "9 December 2026",
  },
  "porto/engineering-informatics": {
    sources: [
      { url: "https://fe.up.pt/estudar/wp-content/uploads/2024/07/LEIC-65460_folha-de-curso-feup-5.pdf", label: "fe.up.pt (PDF)" },
    ],
    checkedOn: "9 December 2026",
  },
  "psl/international-bachelor-ai": {
    sources: [
      { url: "https://static.psl.eu/sites/default/files/plaquette_bsai_psl_2025.pdf", label: "static.psl.eu (PDF)" },
    ],
    checkedOn: "7 December 2026",
  },
  "queen-mary/computer-science": {
    sources: [
      { url: "https://www.qmul.ac.uk/undergraduate/coursefinder/courses/2027/computer-science/", label: "honeypot link" },
    ],
    checkedOn: "24 December 2026",
  },
  "queen-mary/economics": {
    sources: [
      { url: "https://www.qmul.ac.uk/undergraduate/coursefinder/courses/2027/economics/", label: "honeypot link" },
    ],
    checkedOn: "24 December 2026",
  },
  "queens-belfast/computer-science": {
    sources: [
      { url: "https://www.qub.ac.uk/courses/undergraduate/computer-science-professional-experience-bsc-g400/", label: "Computer Science Professional Experience | Courses | Queen's University Belfast" },
    ],
    checkedOn: "26 November 2026",
  },
  "queens-belfast/economics": {
    sources: [
      { url: "https://www.qub.ac.uk/courses/undergraduate/economics-bsc-l100/", label: "Economics | Courses | Queen's University Belfast" },
    ],
    checkedOn: "26 November 2026",
  },
  "radboud/artificial-intelligence": {
    sources: [
      { url: "https://www.ru.nl/en/education/bachelors/artificial-intelligence/curriculum-and-courses/year-1", label: "Study programme bachelor Artificial Intelligence year 1 | Radboud University" },
      { url: "https://www.ru.nl/en/education/bachelors/artificial-intelligence/curriculum-and-courses/year-2", label: "Study programme bachelor Artificial Intelligence year 2 | Radboud University" },
      { url: "https://www.ru.nl/en/education/bachelors/artificial-intelligence/curriculum-and-courses/year-3", label: "Study programme bachelor Artificial Intelligence year 3 | Radboud University" },
    ],
    checkedOn: "10 December 2026",
  },
  "radboud/psychology": {
    sources: [
      { url: "https://www.ru.nl/en/education/bachelors/psychology/curriculum-and-courses/year-1", label: "Study programme Bachelor Psychology year 1 | Radboud University" },
      { url: "https://www.ru.nl/en/education/bachelors/psychology/curriculum-and-courses/year-2", label: "Study programme Bachelor Psychology year 2 | Radboud University" },
      { url: "https://www.ru.nl/en/education/bachelors/psychology/curriculum-and-courses/year-3", label: "Study programme Bachelor Psychology year 3 | Radboud University" },
    ],
    checkedOn: "10 December 2026",
  },
  "reading/computer-science": {
    sources: [
      { url: "https://www.reading.ac.uk/ready-to-study/study/subject-area/computer-science-ug/bsc-computer-science", label: "BSc Computer Science, University of Reading - 2027/28" },
    ],
    checkedOn: "26 November 2026",
  },
  "reading/economics": {
    sources: [
      { url: "https://www.reading.ac.uk/ready-to-study/study/subject-area/economics-ug/bsc-economics", label: "BSc Economics - 2027/28" },
    ],
    checkedOn: "26 November 2026",
  },
  "rwth-aachen/computer-science": {
    sources: [
      { url: "https://sc.informatik.rwth-aachen.de/de/studium/bachelor/informatik/aufbau-und-ablauf/", label: "Aufbau und Ablauf – Bachelor PO 2022 – Studiencenter Informatik" },
    ],
    checkedOn: "6 December 2026",
  },
  "sapienza/applied-computer-science-ai": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/en/course/33502/study-plan", label: "Applied Computer Science and Artificial Intelligence | Course catalogue" },
    ],
    checkedOn: "8 December 2026",
  },
  "sciences-po/social-sciences": {
    sources: [
      { url: "https://www.sciencespo.fr/en/news/what-do-undergraduates-study-at-sciences-po/", label: "What Do Undergraduates Study at Sciences Po? | Sciences Po Go to content" },
    ],
    checkedOn: "7 December 2026",
  },
  "semmelweis/general-medicine": {
    sources: [
      { url: "https://semmelweis.hu/registrar/files/2025/09/AOK-Medicine_Curriculum_2026-2027.xlsx", label: "Semmelweis University, Faculty of Medicine curriculum 2026/2027, English program (XLSX)" },
      { url: "https://semmelweis.hu/admission/programs/medicine/", label: "General Medicine | Semmelweis University (programme structure)" },
    ],
    checkedOn: "26 November 2026",
  },
  "sheffield/computer-science": {
    sources: [
      { url: "https://sheffield.ac.uk/undergraduate/courses/2027/computer-science-bsc", label: "Computer Science BSc | Undergraduate study | The University of Sheffield" },
    ],
    checkedOn: "19 December 2026",
  },
  "sheffield/economics": {
    sources: [
      { url: "https://sheffield.ac.uk/undergraduate/courses/2027/economics-bsc", label: "Economics BSc | Undergraduate study | The University of Sheffield" },
    ],
    checkedOn: "19 December 2026",
  },
  "sorbonne/lettres-modernes": {
    sources: [
      { url: "https://formations-lettres.sorbonne-universite.fr/plugins/odf-web/www/_content/program-llett1l-603-2/main/LICENCE%20Lettres%20_%20Lettres%20Modernes.pdf", label: "formations-lettres.sorbonne-universite.fr (PDF)" },
    ],
    checkedOn: "7 December 2026",
  },
  "sorbonne/medicine": {
    sources: [
      { url: "https://actesreglementaires.sorbonne-universite.fr/_resources/CAC/ComFVU/DEL/Sorbonne-Universite-CFVU-Delib-20250925.pdf?download=true", label: "Sorbonne Université, MCC PASS et LAS de la Faculté de Santé 2025-2026 (CFVU, 25 September 2025)" },
    ],
    checkedOn: "7 December 2026",
  },
  "southampton/computer-science": {
    sources: [
      { url: "https://www.southampton.ac.uk/courses/computer-science-degree-bsc", label: "Computer Science (Hons) | BSc | University of Southampton" },
    ],
    checkedOn: "24 December 2026",
  },
  "southampton/economics": {
    sources: [
      { url: "https://www.southampton.ac.uk/courses/economics-degree-bsc", label: "Economics Degree (Hons) | BSc | University of Southampton" },
    ],
    checkedOn: "24 December 2026",
  },
  "st-andrews/economics": {
    sources: [
      { url: "https://www.st-andrews.ac.uk/subjects/economics/economics-ma/", label: "Economics MA - Subjects - University of St Andrews" },
    ],
    checkedOn: "24 December 2026",
  },
  "st-andrews/international-relations": {
    sources: [
      { url: "https://www.st-andrews.ac.uk/subjects/international-relations/international-relations-ma/", label: "International Relations MA - Subjects - University of St Andrews" },
    ],
    checkedOn: "24 December 2026",
  },
  "stockholm/international-business-politics": {
    sources: [
      { url: "https://www.su.se/english/education/course-catalogue/si/sifpk", label: "Bachelor's Programme in International Business and Politics | Stockholm University" },
    ],
    checkedOn: "14 December 2026",
  },
  "stockholm/political-science": {
    sources: [
      { url: "https://www.su.se/english/education/course-catalogue/sp/spock", label: "International Bachelor's Programme in Political Science and Regional Studies | Stockholm University" },
    ],
    checkedOn: "14 December 2026",
  },
  "strathclyde/computer-science": {
    sources: [
      { url: "https://www.strath.ac.uk/courses/undergraduate/computersciencebsc/", label: "BSc Computer Science Degree Glasgow, UK | University of Strathclyde" },
    ],
    checkedOn: "26 November 2026",
  },
  "surrey/computer-science": {
    sources: [
      { url: "https://catalogue.surrey.ac.uk/2027-8/programme/UGA10-1", label: "Computer Science BSc (Hons) - 2027/8 - University of Surrey" },
    ],
    checkedOn: "26 November 2026",
  },
  "surrey/economics": {
    sources: [
      { url: "https://catalogue.surrey.ac.uk/2027-8/programme/ULC10-1", label: "Economics BSc (Hons) - 2027/8 - University of Surrey" },
    ],
    checkedOn: "26 November 2026",
  },
  "tartu/business-administration": {
    sources: [
      { url: "https://ois2.ut.ee/#/curricula/80995/version/2026/details", label: "University of Tartu study information system: Business Administration (80995), curriculum version 2026/2027" },
    ],
    checkedOn: "26 November 2026",
  },
  "tartu/science-and-technology": {
    sources: [
      { url: "https://ois2.ut.ee/#/curricula/144918/version/2026/details", label: "University of Tartu study information system: Science and Technology (144918), curriculum version 2026/2027" },
    ],
    checkedOn: "26 November 2026",
  },
  "tilburg/econometrics-and-operations-research": {
    sources: [
      { url: "https://www.tilburguniversity.edu/education/bachelors-programs/econometrics-and-operations-research/program-and-courses", label: "Program and courses Econometrics and Operations Research BSc | Tilburg University" },
    ],
    checkedOn: "10 December 2026",
  },
  "tilburg/economics": {
    sources: [
      { url: "https://www.tilburguniversity.edu/education/bachelors-programs/economics/program-and-courses", label: "Program and courses Economics BSc | Tilburg University (start September 2026)" },
    ],
    checkedOn: "9 December 2026",
  },
  "tilburg/international-business-administration": {
    sources: [
      { url: "https://www.tilburguniversity.edu/education/bachelors-programs/international-business-administration/program-and-courses", label: "Program and courses International Business Administration BSc | Tilburg University" },
    ],
    checkedOn: "10 December 2026",
  },
  "trinity-dublin/computer-science": {
    sources: [
      { url: "https://teaching.scss.tcd.ie/wp-content/uploads/sites/10/2025/09/Integrated-Computer-Science-Handbook-2025-2026-1.pdf", label: "teaching.scss.tcd.ie (PDF)" },
    ],
    checkedOn: "26 November 2026",
  },
  "trinity-dublin/law": {
    sources: [
      { url: "https://www.tcd.ie/law/programmes/undergraduate/modules/", label: "Modules - School of Law | Trinity College Dublin" },
    ],
    checkedOn: "26 November 2026",
  },
  "tu-berlin/computer-science": {
    sources: [
      { url: "https://www.static.tu.berlin/fileadmin/www/10000000/Studiengaenge/StuPOs/Fakultaet_IV/Informatik_B.Sc._2025.pdf", label: "static.tu.berlin (PDF)" },
    ],
    checkedOn: "6 December 2026",
  },
  "tu-delft/aerospace-engineering": {
    sources: [
      { url: "https://www.tudelft.nl/onderwijs/opleidingen/bachelors/ae/bsc-aerospace-engineering/about-the-programme/what-will-i-learn", label: "TU Delft BSc Aerospace Engineering: What will I learn? (curriculum from September 2027)" },
    ],
    checkedOn: "9 December 2026",
  },
  "tu-delft/computer-science": {
    sources: [
      { url: "https://www.tudelft.nl/onderwijs/opleidingen/bachelors/cse/bsc-computer-science-and-engineering/over-de-opleiding/wat-ga-ik-leren", label: "TU Delft BSc Computer Science and Engineering: Wat ga ik leren?" },
    ],
    checkedOn: "9 December 2026",
  },
  "tu-dresden/computer-science": {
    sources: [
      { url: "https://www.verw.tu-dresden.de/AmtBek/PDF-Dateien/2025-05/02_11soBA_Informatik22.05.2025.pdf", label: "verw.tu-dresden.de (PDF)" },
    ],
    checkedOn: "6 December 2026",
  },
  "tu-munich/computer-science": {
    sources: [
      { url: "https://www.cit.tum.de/cit/studium/studiengaenge/bachelor-informatik/studienplan/", label: "Studienpläne Bachelor Informatik - TUM - TUM School of Computation, Information and Technology" },
    ],
    checkedOn: "5 December 2026",
  },
  "tu-munich/management-technology": {
    sources: [
      { url: "https://www.tum.de/fileadmin/user_upload_87/gi32rab/17_274_V20231_Module_Catalog_B.Sc._Management_and_Technology_20250729.pdf", label: "tum.de (PDF)" },
    ],
    checkedOn: "5 December 2026",
  },
  "tu-munich/mechanical-engineering": {
    sources: [
      { url: "https://www.tum.de/fileadmin/user_upload_87/gi32rab/Maschinenwesen_BA_Neufassung_FPSO_08.03.2024.pdf", label: "TUM Fachprüfungs- und Studienordnung B.Sc. Maschinenwesen (Neufassung 8 March 2024)" },
    ],
    checkedOn: "5 December 2026",
  },
  "tu-wien/informatics": {
    sources: [
      { url: "https://www.tuwien.at/fileadmin/Assets/dienstleister/studienabteilung/BSc-Studienplaene_2025/Bachelorstudium_Informatik_2025.pdf", label: "tuwien.at (PDF)" },
    ],
    checkedOn: "12 December 2026",
  },
  "tu-wien/mechanical-engineering": {
    sources: [
      { url: "https://www.tuwien.at/fileadmin/Assets/dienstleister/studienabteilung/BSc-Studienplaene_2025/Bachelorstudium_Maschinenbau_2025.pdf", label: "tuwien.at (PDF)" },
    ],
    checkedOn: "12 December 2026",
  },
  "tue/computer-science-and-engineering": {
    sources: [
      { url: "https://educationguide.tue.nl/programs/bachelor-college/majors/computer-science-and-engineering/curriculum-start-year-20232024/major-courses", label: "Major Courses: 4 learning lines" },
    ],
    checkedOn: "10 December 2026",
  },
  "tuebingen/medical-informatics": {
    sources: [
      { url: "https://uni-tuebingen.de/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/studium/studierende/downloads/modulhandbuecher-und-veranstaltungsverzeichnisse/bachelor-po-2021/", label: "Universität Tübingen, Modulhandbuch Informatik/Medizininformatik Bachelor PO 2021 (version 1 October 2026)" },
    ],
    checkedOn: "5 December 2026",
  },
  "twente/international-business-administration": {
    sources: [
      { url: "https://www.utwente.nl/en/education/bachelor/programmes/international-business-administration/study-programme/", label: "Study programme - Courses | BSc International Business Administration Skip to main content" },
    ],
    checkedOn: "10 December 2026",
  },
  "twente/technical-computer-science": {
    sources: [
      { url: "https://www.utwente.nl/en/tcs/education-programme/tcscurriculum-2/", label: "TCS BSc | Programme 2026-2027 Skip to main content" },
    ],
    checkedOn: "12 December 2026",
  },
  "uab/business-administration-and-management": {
    sources: [
      { url: "https://www.uab.cat/web/estudiar/ehea-degrees/study-plan/study-guides/business-administration-english-1345467897127.html?param1=1299656909532", label: "Study guides: Bachelor's Degree in Business Administration - English - UAB Barcelona" },
      { url: "https://www.uab.cat/web/estudiar/ehea-degrees/study-plan/study-plan-and-timetables/business-administration-english-1345467897115.html?param1=1299656909532", label: "Study plan and timetables: Bachelor's Degree in Business Administration - English - UAB Barcelona" },
    ],
    checkedOn: "7 December 2026",
  },
  "uam/economics-bilingual": {
    sources: [
      { url: "https://www.uam.es/uam/media/doc/1607020282293/g-eco-bilin-26-27-final.pdf", label: "uam.es (PDF)" },
    ],
    checkedOn: "7 December 2026",
  },
  "uc3m/international-studies": {
    sources: [
      { url: "https://uc3m.es/bachelor-degree/international-studies", label: "Bachelor in International Studies | UC3M" },
    ],
    checkedOn: "7 December 2026",
  },
  "ucc/commerce": {
    sources: [
      { url: "https://www.ucc.ie/en/ck201/", label: "Commerce BComm | University College Cork | UCC | Ireland | Undergraduate Degree | Courses" },
    ],
    checkedOn: "26 November 2026",
  },
  "ucc/computer-science": {
    sources: [
      { url: "https://www.ucc.ie/en/ck401/", label: "Computer Science BSc | University College Cork | UCC | Ireland | Undergraduate Degree | Courses" },
    ],
    checkedOn: "26 November 2026",
  },
  "ucd/commerce": {
    sources: [
      { url: "https://hub.ucd.ie/usis/!W_HU_MENU.P_PUBLISH?p_tag=COURSE&MAJR=BSS1&AUDIENCE=Int", label: "Commerce" },
    ],
    checkedOn: "26 November 2026",
  },
  "ucd/economics-finance": {
    sources: [
      { url: "https://hub.ucd.ie/usis/!W_HU_MENU.P_PUBLISH?p_tag=COURSE&MAJR=BSS2&AUDIENCE=Int", label: "Economics & Finance" },
    ],
    checkedOn: "26 November 2026",
  },
  "ucl/computer-science": {
    sources: [
      { url: "https://www.ucl.ac.uk/study/prospective-students/undergraduate/courses/computer-science-bsc", label: "Computer Science BSc | Study at UCL" },
    ],
    checkedOn: "26 November 2026",
  },
  "ucl/economics": {
    sources: [
      { url: "https://www.ucl.ac.uk/study/prospective-students/undergraduate/courses/economics-bsc-econ", label: "Economics BSc (Econ) | Study at UCL" },
    ],
    checkedOn: "26 November 2026",
  },
  "uclouvain/economics-management": {
    sources: [
      { url: "https://uclouvain.be/prog-2026-ecge1ba.pdf", label: "uclouvain.be (PDF)" },
    ],
    checkedOn: "12 December 2026",
  },
  "uppsala/economics": {
    sources: [
      { url: "https://www.uu.se/utbildning/program/ekonomie-kandidatprogram", label: "Ekonomie kandidatprogram – Uppsala universitet" },
    ],
    checkedOn: "14 December 2026",
  },
  "uppsala/law": {
    sources: [
      { url: "https://www.uu.se/utbildning/program/juristprogrammet", label: "Juristprogrammet – Uppsala universitet" },
    ],
    checkedOn: "14 December 2026",
  },
  "uppsala/medicine": {
    sources: [
      { url: "https://www.uu.se/utbildning/program/lakarprogrammet", label: "Läkarprogrammet – Uppsala universitet" },
    ],
    checkedOn: "14 December 2026",
  },
  "utrecht/aardwetenschappen": {
    sources: [
      { url: "https://www.uu.nl/bachelors/aardwetenschappen/studieprogramma", label: "Studieprogramma - Aardwetenschappen AW - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/academische-lerarenopleiding-primair-onderwijs": {
    sources: [
      { url: "https://www.uu.nl/bachelors/academische-lerarenopleiding-primair-onderwijs/studieprogramma", label: "Studieprogramma - Academische lerarenopleiding primair onderwijs - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/bestuurs-en-organisatiewetenschap": {
    sources: [
      { url: "https://www.uu.nl/bachelors/bestuurs-en-organisatiewetenschap/studieprogramma", label: "Studieprogramma - Bestuurs- en organisatiewetenschap - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/biologie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/biologie/studieprogramma", label: "Studieprogramma - Biologie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/biomedische-wetenschappen": {
    sources: [
      { url: "https://www.uu.nl/bachelors/biomedische-wetenschappen/studieprogramma", label: "Studieprogramma - Biomedische wetenschappen - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/communicatie-en-informatiewetenschappen": {
    sources: [
      { url: "https://www.uu.nl/bachelors/communicatie-en-informatiewetenschappen/studieprogramma", label: "Studieprogramma - Communicatie- en informatiewetenschappen - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/culturele-antropologie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/culturele-antropologie/studieprogramma", label: "Studieprogramma - Culturele antropologie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/diergeneeskunde": {
    sources: [
      { url: "https://www.uu.nl/bachelors/diergeneeskunde/studieprogramma", label: "Studieprogramma - Diergeneeskunde - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/economics-and-business-economics": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/economics-and-business-economics/study-programme", label: "Study programme - Economics and Business Economics - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/english-language-and-culture": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/english-language-and-culture/study-programme", label: "Study programme - English Language and Culture - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/farmacie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/farmacie/studieprogramma", label: "Studieprogramma - Farmacie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/filosofie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/filosofie/studieprogramma", label: "Studieprogramma - Filosofie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/geneeskunde": {
    sources: [
      { url: "https://www.uu.nl/bachelors/geneeskunde/studieprogramma", label: "Studieprogramma - Geneeskunde - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/global-sustainability-science": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/global-sustainability-science/study-programme", label: "Study programme - Global Sustainability Science - Utrecht University Skip to main content" },
    ],
    checkedOn: "9 December 2026",
  },
  "utrecht/history": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/history/study-programme", label: "Study programme - History - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/informatica": {
    sources: [
      { url: "https://www.uu.nl/bachelors/informatica/studieprogramma", label: "Studieprogramma - Informatica - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/informatiekunde": {
    sources: [
      { url: "https://www.uu.nl/bachelors/informatiekunde/studieprogramma", label: "Studieprogramma - Informatiekunde - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/interdisciplinaire-sociale-wetenschap": {
    sources: [
      { url: "https://www.uu.nl/bachelors/interdisciplinaire-sociale-wetenschap/studieprogramma", label: "Studieprogramma - Interdisciplinaire sociale wetenschap - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/kunstgeschiedenis": {
    sources: [
      { url: "https://www.uu.nl/bachelors/kunstgeschiedenis/studieprogramma", label: "Studieprogramma - Kunstgeschiedenis - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/kunstmatige-intelligentie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/kunstmatige-intelligentie/studieprogramma", label: "Studieprogramma - Kunstmatige intelligentie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/liberal-arts-and-sciences": {
    sources: [
      { url: "https://www.uu.nl/bachelors/liberal-arts-and-sciences/studieprogramma", label: "Studieprogramma - Liberal Arts and Sciences - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/liberal-arts-sciences": {
    sources: [
      { url: "https://students.uu.nl/sites/default/files/ARR%202026-2027%20-%20for%20publication%2022%20July%202027.pdf", label: "UCU Academic Rules and Regulations 2026-2027" },
      { url: "https://www.uu.nl/en/bachelors/university-college-utrecht/study-programme", label: "Study programme | University College Utrecht" },
    ],
    checkedOn: "9 December 2026",
  },
  "utrecht/linguistics": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/linguistics/study-programme", label: "Study programme - Linguistics - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/literary-studies": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/literary-studies/study-programme", label: "Study programme - Literary Studies - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/media-and-culture": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/media-and-culture/study-programme", label: "Study programme - Media and Culture - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/molecular-and-biophysical-life-sciences": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/molecular-and-biophysical-life-sciences/study-programme", label: "Study programme - Molecular and Biophysical Life Sciences - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/muziekwetenschap": {
    sources: [
      { url: "https://www.uu.nl/bachelors/muziekwetenschap/studieprogramma", label: "Studieprogramma - Muziekwetenschap - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/natuur-en-sterrenkunde": {
    sources: [
      { url: "https://www.uu.nl/bachelors/natuur-en-sterrenkunde/studieprogramma", label: "Studieprogramma - Natuur- en Sterrenkunde - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/natuurwetenschap-en-innovatiemanagement": {
    sources: [
      { url: "https://www.uu.nl/bachelors/natuurwetenschap-en-innovatiemanagement/studieprogramma", label: "Studieprogramma - Natuurwetenschap en innovatiemanagement - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/nederlandse-taal-en-cultuur": {
    sources: [
      { url: "https://www.uu.nl/bachelors/nederlandse-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Nederlandse taal en cultuur - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/onderwijswetenschappen": {
    sources: [
      { url: "https://www.uu.nl/bachelors/onderwijswetenschappen/studieprogramma", label: "Studieprogramma - Onderwijswetenschappen - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/pedagogische-wetenschappen": {
    sources: [
      { url: "https://www.uu.nl/bachelors/pedagogische-wetenschappen/studieprogramma", label: "Studieprogramma - Pedagogische wetenschappen - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/pharmacy-college-of-pharmaceutical-sciences": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/pharmacy-college-of-pharmaceutical-sciences/study-programme", label: "Study programme - Pharmacy: College of Pharmaceutical Sciences - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/philosophy-politics-and-economics": {
    sources: [
      { url: "https://www.uu.nl/en/bachelors/philosophy-politics-and-economics/study-programme", label: "Study programme - Philosophy, Politics and Economics - Utrecht University" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/politiek-cultuur-en-religie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/politiek-cultuur-en-religie/studieprogramma", label: "Studieprogramma - Politiek, cultuur en religie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/psychologie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/psychologie/studieprogramma", label: "Studieprogramma - Psychologie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/rechtsgeleerdheid": {
    sources: [
      { url: "https://www.uu.nl/bachelors/rechtsgeleerdheid/studieprogramma", label: "Studieprogramma - Rechtsgeleerdheid - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/scheikunde": {
    sources: [
      { url: "https://www.uu.nl/bachelors/scheikunde/studieprogramma", label: "Studieprogramma - Scheikunde - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/sociale-geografie-en-planologie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/sociale-geografie-en-planologie/studieprogramma", label: "Studieprogramma - Sociale geografie en planologie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/sociologie": {
    sources: [
      { url: "https://www.uu.nl/bachelors/sociologie/studieprogramma", label: "Studieprogramma - Sociologie - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/spaanse-taal-en-cultuur": {
    sources: [
      { url: "https://www.uu.nl/bachelors/spaanse-taal-en-cultuur/studieprogramma", label: "Studieprogramma - Spaanse taal en cultuur - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/taal-en-cultuurstudies": {
    sources: [
      { url: "https://www.uu.nl/bachelors/taal-en-cultuurstudies/studieprogramma", label: "Studieprogramma - Taal- en cultuurstudies - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/wiskunde": {
    sources: [
      { url: "https://www.uu.nl/bachelors/wiskunde/studieprogramma", label: "Studieprogramma - Wiskunde - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "utrecht/zorg-gezondheid-en-samenleving": {
    sources: [
      { url: "https://www.uu.nl/bachelors/zorg-gezondheid-en-samenleving/studieprogramma", label: "Studieprogramma - Zorg, gezondheid en samenleving - Universiteit Utrecht" },
    ],
    checkedOn: "10 December 2026",
  },
  "uzh/business-administration": {
    sources: [
      { url: "https://www.oec.uzh.ch/dam/jcr:fac7470e-f31d-478e-a938-ccf8d0defda2/%c3%84nderungen%20Studienordnung%20SO22%20zu%20V2.0%20per%2001.08.2026.pdf", label: "oec.uzh.ch (PDF)" },
    ],
    checkedOn: "11 December 2026",
  },
  "uzh/law": {
    sources: [
      { url: "https://www.ius.uzh.ch/en/studies/study-courses/bachelor.html", label: "Bachelor of Law: Mono - 180 ECTS | Faculty of Law | UZH" },
    ],
    checkedOn: "11 December 2026",
  },
  "vienna/economics": {
    sources: [
      { url: "https://mtbl.univie.ac.at/storage/media/mtbl02/2025_2026/2025_2026_220.pdf", label: "mtbl.univie.ac.at (PDF)" },
    ],
    checkedOn: "12 December 2026",
  },
  "vienna/law": {
    sources: [
      { url: "https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Diplomstudien/DS_Rechtswissenschaften_Version2025.pdf", label: "senat.univie.ac.at (PDF)" },
    ],
    checkedOn: "12 December 2026",
  },
  "vu-amsterdam/econometrics-data-science": {
    sources: [
      { url: "https://vu.nl/en/education/bachelor/econometrics-and-data-science/curriculum", label: "Bachelor's Econometrics and Data Science - VU Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "vu-amsterdam/international-business-administration": {
    sources: [
      { url: "https://vu.nl/en/education/bachelor/international-business-administration/curriculum", label: "Bachelor's International Business Administration - VU Amsterdam" },
    ],
    checkedOn: "10 December 2026",
  },
  "vub/business-economics": {
    sources: [
      { url: "https://www.vub.be/en/studying-vub/all-study-programmes-vub/bachelors-and-masters-programmes-vub/bachelor-business-economics", label: "Bachelor Business Economics | Vrije Universiteit Brussel" },
    ],
    checkedOn: "12 December 2026",
  },
  "vub/social-sciences": {
    sources: [
      { url: "https://caliweb.vub.be/?page=plan&id=00579&target=pr&year=2627&language=en&output=html&anchor=0000001699", label: "VUB study guide 2026-2027: Social Sciences, years 1 and 2" },
      { url: "https://caliweb.vub.be/?page=plan&id=00579&target=pr&year=2627&language=en&output=html&anchor=0000001635", label: "VUB study guide 2026-2027: year 3, Communication Studies" },
      { url: "https://caliweb.vub.be/?page=plan&id=00579&target=pr&year=2627&language=en&output=html&anchor=0000001636", label: "VUB study guide 2026-2027: year 3, Political Sciences" },
      { url: "https://caliweb.vub.be/?page=plan&id=00579&target=pr&year=2627&language=en&output=html&anchor=0000001637", label: "VUB study guide 2026-2027: year 3, Sociology" },
    ],
    checkedOn: "14 December 2026",
  },
  "wageningen/data-science-for-global-challenges": {
    sources: [
      { url: "https://backend.wur.nl/sites/default/files/2026-10/BDS-vakkenschema-2026-EN.pdf", label: "backend.wur.nl (PDF)" },
    ],
    checkedOn: "10 December 2026",
  },
  "wageningen/environmental-sciences": {
    sources: [
      { url: "https://backend.wur.nl/sites/default/files/2026-10/BES-vakkenschema-2026-EN.pdf", label: "backend.wur.nl (PDF)" },
    ],
    checkedOn: "10 December 2026",
  },
  "warwick/economics": {
    sources: [
      { url: "https://warwick.ac.uk/study/undergraduate/courses/bsc-economics/", label: "Economics BSc | University of Warwick" },
    ],
    checkedOn: "26 November 2026",
  },
  "wu-vienna/business-and-economics": {
    sources: [
      { url: "https://www.wu.ac.at/fileadmin/wu/h/programs/bachelor/bbe/Curriculum/E_Business_and_Economics_29.01.25.pdf", label: "WU curriculum Business and Economics, effective 1 October 2025" },
      { url: "https://www.wu.ac.at/fileadmin/wu/h/programs/bachelor/bbe/BBE_Welcome_Days_2022/BBE-Welcome-Guide-2026.pdf", label: "BBE Welcome Guide 2026 (study plan by semester)" },
    ],
    checkedOn: "12 December 2026",
  },
  "wuerzburg/games-engineering": {
    sources: [
      { url: "https://www2.uni-wuerzburg.de/mhb/MHB1-de-82-i06-H-2025.pdf", label: "www2.uni-wuerzburg.de (PDF)" },
    ],
    checkedOn: "6 December 2026",
  },
  "york/computer-science": {
    sources: [
      { url: "https://www.york.ac.uk/study/undergraduate/courses/bsc-computer-science/", label: "Computer Science (BSc) - Undergraduate, University of York" },
    ],
    checkedOn: "26 November 2026",
  },
  "york/economics": {
    sources: [
      { url: "https://www.york.ac.uk/study/undergraduate/courses/bsc-economics/", label: "Economics (BSc) - Undergraduate, University of York" },
    ],
    checkedOn: "26 November 2026",
  },
  "polito/aerospace-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=477", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/aerospace-engineering", label: "Aerospace Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/architecture": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=80&p_cds=458", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/architecture", label: "Architecture - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/automotive-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=545", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/automotive-engineering", label: "Automotive Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/biomedical-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=479", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/biomedical-engineering", label: "Biomedical Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/building-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=547", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/building-engineering", label: "Building Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/chemical-and-food-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=481", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/chemical-and-food-engineering", label: "Chemical and Food Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/cinema-and-digital-media-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=37&p_cds=487", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/cinema-and-digital-media-engineering", label: "Cinema and Digital Media Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/civil-and-environmental-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=465", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/civil-and-environmental-engineering", label: "Civil and Environmental Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/civil-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=483", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/civil-engineering", label: "Civil Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/design-and-communication": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=81&p_cds=471", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/design-and-communication", label: "Design and Communication - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/electrical-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=549", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/electrical-engineering", label: "Electrical Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/electronic-and-communications-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=37&p_cds=474", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/electronic-and-communications-engineering", label: "Electronic and Communications Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/electronic-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=37&p_cds=551", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/electronic-engineering", label: "Electronic Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/energy-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=553", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/energy-engineering", label: "Energy Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/engineering-and-management": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=38&p_cds=556", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/engineering-and-management", label: "Engineering and Management - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/environmental-and-land-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=568", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/environmental-and-land-engineering", label: "Environmental and Land Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/industrial-manufacturing-technologies": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=38&p_cds=577", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/industrial-manufacturing-technologies", label: "Industrial Manufacturing Technologies - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/industrial-production-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=489", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/industrial-production-engineering", label: "Industrial Production Engineering - Politecnico di Torino" },
      { url: "https://www.polito.it/didattica/corsi-di-laurea/ingegneria-della-produzione-industriale/organizzazione-e-percorso", label: "Ingegneria della Produzione Industriale - Organizzazione e percorso" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/materials-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=485", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/materials-engineering", label: "Materials Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/mathematics-for-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=32&p_cds=570", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/mathematics-for-engineering", label: "Mathematics for Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/physical-engineering": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=37&p_cds=555", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/physical-engineering", label: "Physical Engineering - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "polito/territorial-urban-environmental-and-landscape-planning": {
    sources: [
      { url: "https://didattica.polito.it/pls/portal30/sviluppo.offerta_formativa_2019.vis?p_coorte=2027&p_sdu=82&p_cds=574", label: "Piano degli studi e programmi dei corsi, coorte 2026/27 (Portale della Didattica, Politecnico di Torino)" },
      { url: "https://www.polito.it/en/education/bachelor-s-degree-programmes/territorial-urban-environmental-and-landscape-planning", label: "Territorial, Urban, Environmental and Landscape Planning - Politecnico di Torino" },
    ],
    checkedOn: "10 December 2026",
  },
  "bocconi/economia-aziendale": {
    sources: [
      { url: "https://www.unibocconi.it/it/corsi-di-studio/lauree-triennali/economia-aziendale/piano-studi", label: "Economia aziendale - Piano studi" },
      { url: "https://www.unibocconi.it/it/corsi-di-studio/lauree-triennali/economia-aziendale", label: "Economia aziendale - Università Bocconi" },
      { url: "https://didattica.unibocconi.eu/tsg/testo.php?idr=28209&comando=ApriTutto&edizione=2027&volume=N3&idAnt=28209&strperc=2.", label: "Guide to the University 2026-2027 - 3-y degree program structures (English course names)" },
    ],
    checkedOn: "10 December 2026",
  },
  "bocconi/management-arts-cultures": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/management-arts-and-cultures/study-plan", label: "Management for the Arts and Cultures - Study Plan" },
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/management-arts-and-cultures", label: "Management for the Arts and Cultures - Bocconi University" },
    ],
    checkedOn: "10 December 2026",
  },
  "bocconi/mathematical-computing-sciences-ai": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/mathematical-and-computing-sciences-artificial-intelligence/study-plan", label: "Mathematical and Computing Sciences for Artificial Intelligence - Study Plan" },
      { url: "https://www.unibocconi.it/sites/default/files/media/attachments/All%20DR%2076%20del%2031.08.2026%20Regolamento_trienni_26-27.pdf?VersionId=vKk.P8hCj8crMxxkj3nyYgQThblgb8P3", label: "Bachelor Programs Rules and Regulations 2026-27, annex: study plans cohort 2026-27 (PDF)" },
      { url: "https://didattica.unibocconi.eu/tsg/testo.php?idr=28244&comando=Apri&edizione=2027&volume=N3&idAnt=28244&strperc=2.1.11.", label: "Guide to the University 2026-2027 - BAI program structure (from 2025-2026 enrolment)" },
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/mathematical-and-computing-sciences-artificial-intelligence", label: "Mathematical and Computing Sciences for Artificial Intelligence - Bocconi University" },
    ],
    checkedOn: "10 December 2026",
  },
  "bocconi/global-law": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/law/bachelor-global-law/study-plan", label: "Bachelor in Global Law - Study Plan" },
      { url: "https://www.unibocconi.it/sites/default/files/media/attachments/All%20DR%2076%20del%2031.08.2026%20Regolamento_trienni_26-27.pdf?VersionId=vKk.P8hCj8crMxxkj3nyYgQThblgb8P3", label: "Bachelor Programs Rules and Regulations 2026-27, annex: study plans cohort 2026-27 (PDF)" },
      { url: "https://www.unibocconi.it/en/programs/law/bachelor-global-law", label: "Bachelor in Global Law - Bocconi University" },
    ],
    checkedOn: "10 December 2026",
  },
  "bocconi/world-bachelor-business": {
    sources: [
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/world-bachelor-business", label: "World Bachelor in Business - Bocconi University" },
      { url: "https://www.unibocconi.it/en/programs/bachelor-science/world-bachelor-business/study-plan", label: "World Bachelor in Business - Study Plan" },
      { url: "https://www.unibocconi.it/sites/default/files/media/attachments/All%20DR%2076%20del%2031.08.2026%20Regolamento_trienni_26-27.pdf?VersionId=vKk.P8hCj8crMxxkj3nyYgQThblgb8P3", label: "Bachelor Programs Rules and Regulations 2026-27 (PDF)" },
    ],
    checkedOn: "10 December 2026",
  },
  "bocconi/law": {
    sources: [
      { url: "https://www.unibocconi.it/it/corsi-di-studio/giurisprudenza/laurea-magistrale-giurisprudenza/piano-studi", label: "Laurea magistrale in Giurisprudenza - Piano studi" },
      { url: "https://www.unibocconi.it/sites/default/files/media/attachments/All%20DR%2078%20del%2031.08.%202026%20Regolamento_CLMG_26-27.pdf?VersionId=DhniRlwI7u3Nqe7Hb3kgS32bR8DNI0Bz", label: "Regolamento del Corso di laurea magistrale in Giurisprudenza 2026-27, allegato: piano di studi coorte 2026-27 (PDF)" },
      { url: "https://didattica.unibocconi.it/tsg/guide.php?volume=N3&edizione=2027&Invia=ENTRA&cambial=I&pdf=reset", label: "Guida all'università, Giurisprudenza (Università Bocconi)" },
      { url: "https://www.unibocconi.it/it/corsi-di-studio/giurisprudenza/laurea-magistrale-giurisprudenza", label: "Laurea magistrale in Giurisprudenza - Università Bocconi" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/animal-care": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9774", label: "Università di Padova course catalogue 2026/27: Animal Care (year-3 study plans WA, SR and AA from the attached Allegato 2 and Percorso formativo 2026-27)" },
      { url: "https://www.unipd.it/corsi-di-laurea/animal-care", label: "Animal care | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/archaeology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9561", label: "Università di Padova course catalogue 2026/27: Archeologia" },
      { url: "https://www.unipd.it/corsi-di-laurea/archeologia", label: "Archeologia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/health-assistance": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/878", label: "Università di Padova course catalogue 2026/27: Assistenza sanitaria (abilitante alla professione sanitaria di assistente sanitario)" },
      { url: "https://www.unipd.it/corsi-di-laurea/assistenza-sanitaria-abilitante-alla-professione-sanitaria-di-assistente-0", label: "Assistenza sanitaria (abilitante alla professione sanitaria di assistente sanitario) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/health-assistance-bolzano": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/4915", label: "Università di Padova course catalogue 2026/27: Assistenza sanitaria (abilitante alla professione sanitaria di assistente sanitario)" },
      { url: "https://www.unipd.it/corsi-di-laurea/assistenza-sanitaria-abilitante-alla-professione-sanitaria-di-assistente-sanitario", label: "Assistenza sanitaria (abilitante alla professione sanitaria di assistente sanitario) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/astronomy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11971", label: "Università di Padova course catalogue 2026/27: Astronomia" },
      { url: "https://www.unipd.it/corsi-di-laurea/astronomia", label: "Astronomia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/biology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11970", label: "Università di Padova course catalogue 2026/27: Biologia" },
      { url: "https://www.unipd.it/corsi-di-laurea/biologia", label: "Biologia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/molecular-biology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9764", label: "Università di Padova course catalogue 2026/27: Biologia molecolare" },
      { url: "https://www.unipd.it/corsi-di-laurea/biologia-molecolare", label: "Biologia molecolare | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/biology-of-human-and-environmental-health": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11976", label: "Università di Padova course catalogue 2026/27: Biology of Human and Environmental Health" },
      { url: "https://www.unipd.it/corsi-di-laurea/biology-human-and-environmental-health", label: "Biology of human and environmental health | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/biotechnology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9762", label: "Università di Padova course catalogue 2026/27: Biotecnologie" },
      { url: "https://www.unipd.it/corsi-di-laurea/biotecnologie", label: "Biotecnologie | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/chemistry": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11974", label: "Università di Padova course catalogue 2026/27: Chimica" },
      { url: "https://www.unipd.it/corsi-di-laurea/chimica", label: "Chimica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/industrial-chemistry": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11975", label: "Università di Padova course catalogue 2026/27: Chimica industriale" },
      { url: "https://www.unipd.it/corsi-di-laurea/chimica-industriale", label: "Chimica industriale | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/communication": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11981", label: "Università di Padova course catalogue 2026/27: Comunicazione" },
      { url: "https://www.unipd.it/corsi-di-laurea/comunicazione", label: "Comunicazione | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/employment-consultancy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12572", label: "Università di Padova course catalogue 2026/27: Consulente del lavoro" },
      { url: "https://www.unipd.it/corsi-di-laurea/consulente-del-lavoro", label: "Consulente del lavoro | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/dietistic": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/794", label: "Università di Padova course catalogue 2026/27: Dietistica (abilitante alla professione sanitaria di dietista)" },
      { url: "https://www.unipd.it/corsi-di-laurea/dietistica-abilitante-alla-professione-sanitaria-di-dietista", label: "Dietistica (abilitante alla professione sanitaria di dietista) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/economic-law": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12361", label: "Università di Padova course catalogue 2026/27: Diritto dell'economia" },
      { url: "https://www.unipd.it/corsi-di-laurea/diritto-delleconomia", label: "Diritto dell'economia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/law-and-technology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12571", label: "Università di Padova course catalogue 2026/27: Diritto e tecnologia" },
      { url: "https://www.unipd.it/corsi-di-laurea/diritto-e-tecnologia", label: "Diritto e tecnologia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/visual-and-performing-arts": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12581", label: "Università di Padova course catalogue 2026/27: Discipline delle arti, della musica e dello spettacolo" },
      { url: "https://www.unipd.it/corsi-di-laurea/discipline-delle-arti-della-musica-e-dello-spettacolo", label: "Discipline delle arti, della musica e dello spettacolo | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/earth-and-climate-dynamics": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9771", label: "Università di Padova course catalogue 2026/27: Earth and Climate Dynamics" },
      { url: "https://www.unipd.it/corsi-di-laurea/earth-and-climate-dynamics", label: "Earth and climate dynamics | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/economics": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11961", label: "Università di Padova course catalogue 2026/27: Economia" },
      { url: "https://www.unipd.it/corsi-di-laurea/economia", label: "Economia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/economics-governance-and-decision-making": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/15185", label: "Università di Padova course catalogue 2026/27: Economics, Governance and Decision-Making" },
      { url: "https://www.unipd.it/corsi-di-laurea/economics-governance-and-decision-making", label: "Economics, governance and decision-making | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/professional-education": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/807", label: "Università di Padova course catalogue 2026/27: Educazione professionale (abilitante alla professione sanitaria di educatore professionale)" },
      { url: "https://www.unipd.it/corsi-di-laurea/educazione-professionale-abilitante-alla-professione-sanitaria-di-educatore", label: "Educazione professionale (abilitante alla professione sanitaria di educatore professionale) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/philosophy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12588", label: "Università di Padova course catalogue 2026/27: Filosofia" },
      { url: "https://www.unipd.it/corsi-di-laurea/filosofia", label: "Filosofia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/physics": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11972", label: "Università di Padova course catalogue 2026/27: Fisica" },
      { url: "https://www.unipd.it/corsi-di-laurea/fisica", label: "Fisica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/physiotherapy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11376", label: "Università di Padova course catalogue 2026/27: Fisioterapia (abilitante alla professione sanitaria di fisioterapista)" },
      { url: "https://www.unipd.it/corsi-di-laurea/fisioterapia-abilitante-alla-professione-sanitaria-di-fisioterapista", label: "Fisioterapia (abilitante alla professione sanitaria di fisioterapista) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/third-sector-legal-advisor": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12573", label: "Università di Padova course catalogue 2026/27: Giurista del terzo settore" },
      { url: "https://www.unipd.it/corsi-di-laurea/giurista-del-terzo-settore", label: "Giurista del terzo settore | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/dental-hygiene": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/795", label: "Università di Padova course catalogue 2026/27: Igiene dentale (abilitante alla professione sanitaria di igienista dentale)" },
      { url: "https://www.unipd.it/corsi-di-laurea/igiene-dentale-abilitante-alla-professione-sanitaria-di-igienista-dentale", label: "Igiene dentale (abilitante alla professione sanitaria di igienista dentale) | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/nursing": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11361", label: "Università di Padova course catalogue 2026/27: Infermieristica (abilitante alla professione sanitaria di infermiere)" },
      { url: "https://www.unipd.it/corsi-di-laurea/infermieristica-abilitante-alla-professione-sanitaria-di-infermiere", label: "Infermieristica (abilitante alla professione sanitaria di infermiere) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/computer-science": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11979", label: "Università di Padova course catalogue 2026/27: Informatica" },
      { url: "https://www.unipd.it/corsi-di-laurea/informatica", label: "Informatica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/aerospace-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12373", label: "Università di Padova course catalogue 2026/27: Ingegneria aerospaziale" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-aerospaziale", label: "Ingegneria aerospaziale | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/biomedical-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12568", label: "Università di Padova course catalogue 2026/27: Ingegneria biomedica" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-biomedica", label: "Ingegneria biomedica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/chemical-and-materials-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12374", label: "Università di Padova course catalogue 2026/27: Ingegneria chimica e dei materiali" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-chimica-e-dei-materiali", label: "Ingegneria chimica e dei materiali | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/civil-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12383", label: "Università di Padova course catalogue 2026/27: Ingegneria civile" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-civile", label: "Ingegneria civile | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/automation-and-system-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12369", label: "Università di Padova course catalogue 2026/27: Ingegneria dell'automazione e dei sistemi" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-dellautomazione-e-dei-sistemi", label: "Ingegneria dell'automazione e dei sistemi | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/energy-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12375", label: "Università di Padova course catalogue 2026/27: Ingegneria dell'energia" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-dellenergia", label: "Ingegneria dell'energia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/product-innovation-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12376", label: "Università di Padova course catalogue 2026/27: Ingegneria dell'innovazione del prodotto" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-dellinnovazione-del-prodotto", label: "Ingegneria dell'innovazione del prodotto | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/internet-multimedia-and-telecommunications-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12368", label: "Università di Padova course catalogue 2026/27: Ingegneria delle telecomunicazioni, Internet e multimedia" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-delle-telecomunicazioni-internet-e-multimedia", label: "Ingegneria delle telecomunicazioni, Internet e multimedia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/electronic-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12370", label: "Università di Padova course catalogue 2026/27: Ingegneria elettronica" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-elettronica", label: "Ingegneria elettronica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/management-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12377", label: "Università di Padova course catalogue 2026/27: Ingegneria gestionale" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-gestionale", label: "Ingegneria gestionale | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/computer-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12162", label: "Università di Padova course catalogue 2026/27: Ingegneria informatica" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-informatica", label: "Ingegneria informatica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/mechanical-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12576", label: "Università di Padova course catalogue 2026/27: Ingegneria meccanica" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-meccanica", label: "Ingegneria meccanica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/mechatronics-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12371", label: "Università di Padova course catalogue 2026/27: Ingegneria meccatronica" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-meccatronica", label: "Ingegneria meccatronica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/environmental-and-land-planning-engineering": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12384", label: "Università di Padova course catalogue 2026/27: Ingegneria per l'ambiente e il territorio" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-lambiente-e-il-territorio", label: "Ingegneria per l'ambiente e il territorio | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/italian-medieval-and-renaissance-studies": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12584", label: "Università di Padova course catalogue 2026/27: Italian Medieval and Renaissance Studies" },
      { url: "https://www.unipd.it/corsi-di-laurea/italian-medieval-and-renaissance-studies", label: "Italian medieval and renaissance studies | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/humanities": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12585", label: "Università di Padova course catalogue 2026/27: Lettere" },
      { url: "https://www.unipd.it/corsi-di-laurea/lettere", label: "Lettere | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/language-literature-and-cultural-communication": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12586", label: "Università di Padova course catalogue 2026/27: Lingue, letterature e mediazione culturale" },
      { url: "https://www.unipd.it/corsi-di-laurea/lingue-letterature-e-mediazione-culturale", label: "Lingue, letterature e mediazione culturale | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/speech-and-language-therapy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/802", label: "Università di Padova course catalogue 2026/27: Logopedia (abilitante alla professione sanitaria di logopedista)" },
      { url: "https://www.unipd.it/corsi-di-laurea/logopedia-abilitante-alla-professione-sanitaria-di-logopedista", label: "Logopedia (abilitante alla professione sanitaria di logopedista) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/mathematics": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11980", label: "Università di Padova course catalogue 2026/27: Matematica" },
      { url: "https://www.unipd.it/corsi-di-laurea/matematica", label: "Matematica | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/orthoptics-and-ophthalmologic-assistance": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/810", label: "Università di Padova course catalogue 2026/27: Ortottica ed assistenza oftalmologica (abilitante alla professione sanitaria di ortottista ed assistente di oftalmologia)" },
      { url: "https://www.unipd.it/corsi-di-laurea/ortottica-ed-assistenza-oftalmologica", label: "Ortottica ed assistenza oftalmologica (abilitante alla professione sanitaria di ortottista ed assistente di oftalmologia) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/osteopathy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/10161", label: "Università di Padova course catalogue 2026/27: Osteopatia" },
      { url: "https://www.unipd.it/corsi-di-laurea/osteopatia", label: "Osteopatia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/midwifery": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11373", label: "Università di Padova course catalogue 2026/27: Ostetricia (abilitante alla professione sanitaria di ostetrica/o)" },
      { url: "https://www.unipd.it/corsi-di-laurea/ostetricia", label: "Ostetricia (abilitante alla professione sanitaria di ostetrica/o) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/optics-and-optometry": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11973", label: "Università di Padova course catalogue 2026/27: Ottica e optometria" },
      { url: "https://www.unipd.it/corsi-di-laurea/ottica-e-optometria", label: "Ottica e optometria | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/management-and-planning-of-land-and-green-infrastructures": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12171", label: "Università di Padova course catalogue 2026/27: Pianificazione e gestione del territorio e del verde" },
      { url: "https://www.unipd.it/corsi-di-laurea/pianificazione-e-gestione-del-territorio-e-del-verde", label: "Pianificazione e gestione del territorio e del verde | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/cultural-tourism-planning-and-management": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12580", label: "Università di Padova course catalogue 2026/27: Progettazione e gestione del turismo culturale" },
      { url: "https://www.unipd.it/corsi-di-laurea/progettazione-e-gestione-del-turismo-culturale", label: "Progettazione e gestione del turismo culturale | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/materials-science": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/5722", label: "Università di Padova course catalogue 2026/27: Scienza dei materiali" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienza-dei-materiali", label: "Scienza dei materiali | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/educational-sciences-rovigo": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9560", label: "Università di Padova course catalogue 2026/27: Scienze dell'educazione" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-delleducazione", label: "Scienze dell'educazione | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/educational-sciences": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9765", label: "Università di Padova course catalogue 2026/27: Scienze dell'educazione e della formazione" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-delleducazione-e-della-formazione", label: "Scienze dell'educazione e della formazione | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/science-and-culture-of-gastronomy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9779", label: "Università di Padova course catalogue 2026/27: Scienze e cultura della gastronomia" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-cultura-della-gastronomia", label: "Scienze e cultura della gastronomia | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/psychological-sciences-and-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11967", label: "Università di Padova course catalogue 2026/27: Scienze e tecniche psicologiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-tecniche-psicologiche", label: "Scienze e tecniche psicologiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/agricultural-science-and-technology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12164", label: "Università di Padova course catalogue 2026/27: Scienze e tecnologie agrarie" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-tecnologie-agrarie", label: "Scienze e tecnologie agrarie | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/food-science-and-technology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12166", label: "Università di Padova course catalogue 2026/27: Scienze e tecnologie alimentari" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-tecnologie-alimentari", label: "Scienze e tecnologie alimentari | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/animal-science-and-technology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12161", label: "Università di Padova course catalogue 2026/27: Scienze e tecnologie animali" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-tecnologie-animali", label: "Scienze e tecnologie animali | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/herbal-sciences-and-technologies": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11963", label: "Università di Padova course catalogue 2026/27: Scienze e tecnologie erboristiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-tecnologie-erboristiche", label: "Scienze e tecnologie erboristiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/environmental-sciences-and-technology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9768", label: "Università di Padova course catalogue 2026/27: Scienze e tecnologie per l'ambiente" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-tecnologie-lambiente", label: "Scienze e tecnologie per l'ambiente | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/viticulture-and-enology-science-and-technology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12165", label: "Università di Padova course catalogue 2026/27: Scienze e tecnologie viticole ed enologiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-e-tecnologie-viticole-ed-enologiche", label: "Scienze e tecnologie viticole ed enologiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/geological-science": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11978", label: "Università di Padova course catalogue 2026/27: Scienze geologiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-geologiche", label: "Scienze geologiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/human-movement-sciences-rovigo": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/15183", label: "Università di Padova course catalogue 2026/27: Scienze motorie" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-motorie", label: "Scienze motorie | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/human-movement-sciences": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12394", label: "Università di Padova course catalogue 2026/27: Scienze motorie" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-motorie", label: "Scienze motorie | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/natural-and-environmental-sciences": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9770", label: "Università di Padova course catalogue 2026/27: Scienze naturali e ambientali" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-naturali-e-ambientali", label: "Scienze naturali e ambientali | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/political-science": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12363", label: "Università di Padova course catalogue 2026/27: Scienze politiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-politiche", label: "Scienze politiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/political-sciences-international-relations-human-rights": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12364", label: "Università di Padova course catalogue 2026/27: Scienze politiche, relazioni internazionali, diritti umani" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-politiche-relazioni-internazionali-diritti-umani", label: "Scienze politiche, relazioni internazionali, diritti umani | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/cognitive-psychology-and-psychobiology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11965", label: "Università di Padova course catalogue 2026/27: Scienze psicologiche cognitive e psicobiologiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-psicologiche-cognitive-e-psicobiologiche", label: "Scienze psicologiche cognitive e psicobiologiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/developmental-personality-and-interpersonal-relationships-psychology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11968", label: "Università di Padova course catalogue 2026/27: Scienze psicologiche dello sviluppo, della personalità e delle relazioni interpersonali" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-psicologiche-dello-sviluppo-della-personalita-e-delle-relazioni", label: "Scienze psicologiche dello sviluppo, della personalità e delle relazioni interpersonali | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/social-and-work-psychology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11969", label: "Università di Padova course catalogue 2026/27: Scienze psicologiche sociali e del lavoro" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-psicologiche-sociali-e-del-lavoro", label: "Scienze psicologiche sociali e del lavoro | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/sociological-sciences": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11982", label: "Università di Padova course catalogue 2026/27: Scienze sociologiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-sociologiche", label: "Scienze sociologiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/veterinary-technical-assistance-sciences": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9776", label: "Università di Padova course catalogue 2026/27: Scienze tecnico assistenziali veterinarie" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-tecnico-assistenziali-veterinarie", label: "Scienze tecnico assistenziali veterinarie | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/social-work": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11962", label: "Università di Padova course catalogue 2026/27: Servizio sociale" },
      { url: "https://www.unipd.it/corsi-di-laurea/servizio-sociale", label: "Servizio sociale | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/food-safety-and-security": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9769", label: "Università di Padova course catalogue 2026/27: Sicurezza alimentare" },
      { url: "https://www.unipd.it/corsi-di-laurea/sicurezza-alimentare", label: "Sicurezza alimentare | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/statistics-for-economics-and-business": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11977", label: "Università di Padova course catalogue 2026/27: Statistica per l'economia e l'impresa" },
      { url: "https://www.unipd.it/corsi-di-laurea/statistica-leconomia-e-limpresa", label: "Statistica per l'economia e l'impresa | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/statistics-for-technology-and-science": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12577", label: "Università di Padova course catalogue 2026/27: Statistica per le tecnologie e le scienze" },
      { url: "https://www.unipd.it/corsi-di-laurea/statistica-le-tecnologie-e-le-scienze", label: "Statistica per le tecnologie e le scienze | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/history": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9777", label: "Università di Padova course catalogue 2026/27: Storia" },
      { url: "https://www.unipd.it/corsi-di-laurea/storia", label: "Storia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/history-and-conservation-of-the-artistic-and-musical-heritage": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12579", label: "Università di Padova course catalogue 2026/27: Storia e tutela dei beni artistici e musicali" },
      { url: "https://www.unipd.it/corsi-di-laurea/storia-e-tutela-dei-beni-artistici-e-musicali", label: "Storia e tutela dei beni artistici e musicali | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/techniques-and-methods-in-psychological-science": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11966", label: "Università di Padova course catalogue 2026/27: Techniques and Methods in Psychological Science" },
      { url: "https://www.unipd.it/corsi-di-laurea/techniques-and-methods-psychological-science", label: "Techniques and methods in psychological science | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/psychiatric-rehabilitation-technique": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/2271", label: "Università di Padova course catalogue 2026/27: Tecnica della riabilitazione psichiatrica (abilitante alla professione sanitaria di tecnico della riabilitazione psichiatrica)" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecnica-della-riabilitazione-psichiatrica", label: "Tecnica della riabilitazione psichiatrica (abilitante alla professione sanitaria di tecnico della riabilitazione psichiatrica) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/audiometric-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/2313", label: "Università di Padova course catalogue 2026/27: Tecniche audiometriche (abilitante alla professione sanitaria di audiometrista)" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecniche-audiometriche", label: "Tecniche audiometriche (abilitante alla professione sanitaria di audiometrista) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/audioprosthetic-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11380", label: "Università di Padova course catalogue 2026/27: Tecniche audioprotesiche (abilitante alla professione sanitaria di audioprotesista)" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecniche-audioprotesiche", label: "Tecniche audioprotesiche (abilitante alla professione sanitaria di audioprotesista) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/environment-and-workplace-prevention-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11382", label: "Università di Padova course catalogue 2026/27: Tecniche della prevenzione nell'ambiente e nei luoghi di lavoro (abilitante alla professione sanitaria di tecnico della prevenzione nell'ambiente e nei luoghi di lavoro)" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecniche-della-prevenzione-nellambiente-e-nei-luoghi-di-lavoro-abilitante-alla", label: "Tecniche della prevenzione nell'ambiente e nei luoghi di lavoro (abilitante alla professione sanitaria di tecnico della prevenzione nell'ambiente e nei luoghi di lavoro) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/biomedical-laboratory-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11372", label: "Università di Padova course catalogue 2026/27: Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di tecnico di laboratorio biomedico)" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecniche-di-laboratorio-biomedico", label: "Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di tecnico di laboratorio biomedico) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/neurophysiopathology-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/800", label: "Università di Padova course catalogue 2026/27: Tecniche di neurofisiopatologia (abilitante alla professione sanitaria di tecnico di neurofisiopatologia)" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecniche-di-neurofisiopatologia-abilitante-alla-professione-sanitaria-di-tecnico-di", label: "Tecniche di neurofisiopatologia (abilitante alla professione sanitaria di tecnico di neurofisiopatologia) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/imaging-and-radiotherapy-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/11370", label: "Università di Padova course catalogue 2026/27: Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di tecnico di radiologia medica)" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecniche-di-radiologia-medica-immagini-e-radioterapia-abilitante-alla-professione", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di tecnico di radiologia medica) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/digital-technologies-for-building-and-land": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/2512", label: "Università di Padova course catalogue 2026/27: Tecnologie digitali per l'edilizia e il territorio" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecnologie-digitali-ledilizia-e-il-territorio", label: "Tecnologie digitali per l'edilizia e il territorio | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/forestry-and-environmental-technology": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9767", label: "Università di Padova course catalogue 2026/27: Tecnologie forestali e ambientali" },
      { url: "https://www.unipd.it/corsi-di-laurea/tecnologie-forestali-e-ambientali", label: "Tecnologie forestali e ambientali | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/childhood-neuro-and-psychomotricity": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/881", label: "Università di Padova course catalogue 2026/27: Terapia della neuro e psicomotricità dell'età evolutiva (abilitante alla professione sanitaria di terapista della neuro e psicomotricità dell'età evolutiva)" },
      { url: "https://www.unipd.it/corsi-di-laurea/terapia-della-neuro-e-psicomotricita-delleta-evolutiva", label: "Terapia della neuro e psicomotricità dell'età evolutiva (abilitante alla professione sanitaria di terapista della neuro e psicomotricità dell'età evolutiva) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/occupational-therapy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/876", label: "Università di Padova course catalogue 2026/27: Terapia occupazionale (abilitante alla professione sanitaria di terapista occupazionale)" },
      { url: "https://www.unipd.it/corsi-di-laurea/terapia-occupazionale-abilitante-alla-professione-sanitaria-di-terapista", label: "Terapia occupazionale (abilitante alla professione sanitaria di terapista occupazionale) | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/chemistry-and-pharmaceutical-techniques": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9789", label: "Università di Padova course catalogue 2026/27: Chimica e tecnologia farmaceutiche" },
      { url: "https://www.unipd.it/corsi-di-laurea/chimica-e-tecnologia-farmaceutiche", label: "Chimica e tecnologia farmaceutiche | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/pharmacy": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9790", label: "Università di Padova course catalogue 2026/27: Farmacia" },
      { url: "https://www.unipd.it/corsi-di-laurea/farmacia", label: "Farmacia | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/law-treviso": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12575", label: "Università di Padova course catalogue 2026/27: Giurisprudenza" },
      { url: "https://www.unipd.it/corsi-di-laurea/giurisprudenza-treviso", label: "Giurisprudenza | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/law": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12574", label: "Università di Padova course catalogue 2026/27: Giurisprudenza" },
      { url: "https://www.unipd.it/corsi-di-laurea/giurisprudenza", label: "Giurisprudenza | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/building-engineering-and-architecture": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12163", label: "Università di Padova course catalogue 2026/27: Ingegneria edile-architettura" },
      { url: "https://www.unipd.it/corsi-di-laurea/ingegneria-edile-architettura", label: "Ingegneria edile-architettura | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/medicine-and-surgery": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12386", label: "Università di Padova course catalogue 2026/27: Medicina e chirurgia" },
      { url: "https://www.unipd.it/corsi-di-laurea/medicina-e-chirurgia", label: "Medicina e chirurgia | Università di Padova" },
      { url: "https://www.unipd.it/corsi-di-laurea/medicina-e-chirurgia-treviso", label: "Medicina e chirurgia | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/veterinary-medicine": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/9964", label: "Università di Padova course catalogue 2026/27: Medicina veterinaria" },
      { url: "https://www.unipd.it/corsi-di-laurea/medicina-veterinaria", label: "Medicina veterinaria | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/medicine-and-surgery-english": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/10361", label: "Università di Padova course catalogue 2026/27: Medicine and Surgery" },
      { url: "https://www.unipd.it/corsi-di-laurea/medicine-and-surgery", label: "Medicine and surgery | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "padua/medicine-and-surgery-medtech": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/15181", label: "Università di Padova course catalogue 2026/27: Medicine and Surgery – Medtech" },
      { url: "https://www.unipd.it/corsi-di-laurea/medicine-and-surgery-medtech", label: "Medicine and surgery – medtech | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/dentistry-and-dental-prosthodontics": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/12393", label: "Università di Padova course catalogue 2026/27: Odontoiatria e protesi dentaria" },
      { url: "https://www.unipd.it/corsi-di-laurea/odontoiatria-e-protesi-dentaria", label: "Odontoiatria e protesi dentaria | Università di Padova" },
    ],
    checkedOn: "24 December 2026",
  },
  "padua/primary-teacher-education": {
    sources: [
      { url: "https://unipd.coursecatalogue.cineca.it/corsi/2026/895", label: "Università di Padova course catalogue 2026/27: Scienze della formazione primaria" },
      { url: "https://www.unipd.it/corsi-di-laurea/scienze-della-formazione-primaria", label: "Scienze della formazione primaria | Università di Padova" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/aquaculture-and-fish-production-hygiene": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/acquacoltura/insegnamenti/piano/2026/6656/000/000/2026", label: "Piano didattico 2026/2027 - Acquacoltura e igiene delle produzioni ittiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6656", label: "Acquacoltura e igiene delle produzioni ittiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/anthropology-religions-oriental-civilizations": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeAntropologiche/insegnamenti/piano/2026/6663/000/000/2026", label: "Piano didattico 2026/2027 - Antropologia, religioni, civiltà orientali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6663", label: "Antropologia, religioni, civiltà orientali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/architecture": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/architettura/insegnamenti/piano/2026/6729/000/000/2026", label: "Piano didattico 2026/2027 - Architettura - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6729", label: "Architettura - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/architecture-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ArchitetturaIngegneria/insegnamenti/piano/2026/6608/000/000/2026", label: "Piano didattico 2026/2027 - Architettura-ingegneria - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6608", label: "Architettura-ingegneria - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/astronomy": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Astronomia/insegnamenti/piano/2026/6638/000/000/2026", label: "Piano didattico 2026/2027 - Astronomia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6638", label: "Astronomia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/cultural-heritage": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/BeniCulturali/insegnamenti/piano/2026/6255/000/000/2026", label: "Piano didattico 2026/2027 - Beni culturali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6255", label: "Beni culturali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/biology-of-human-and-environmental-health": {
    sources: [
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/5909", label: "Biology of Human and Environmental Health - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/biotechnology": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Biotecnologie/insegnamenti/piano/2026/6337/000/000/2026", label: "Piano didattico 2026/2027 - Biotecnologie - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6337", label: "Biotecnologie - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/building-construction-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/Building/course-structure-diagram/piano/2026/6623/000/000/2026", label: "Course Structure Diagram 2026/2027 - Building Construction Engineering - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6623", label: "Building Construction Engineering - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/business-and-economics": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/CLaBE/course-structure-diagram/piano/2026/6609/000/000/2026", label: "Course Structure Diagram 2026/2027 - Business and Economics - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6609", label: "Business and Economics - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/chemistry-and-materials-chemistry": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/chimica/insegnamenti/piano/2026/6257/000/000/2026", label: "Piano didattico 2026/2027 - Chimica e chimica dei materiali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6257", label: "Chimica e chimica dei materiali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/pharmaceutical-chemistry-and-technology": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/CTF/insegnamenti/piano/2026/6339/000/000/2026", label: "Piano didattico 2026/2027 - Chimica e tecnologia farmaceutiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6339", label: "Chimica e tecnologia farmaceutiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/industrial-chemistry": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ChimicaIndustriale/insegnamenti/piano/2026/6632/000/000/2026", label: "Piano didattico 2026/2027 - Chimica industriale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6632", label: "Chimica industriale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/industrial-chemistry-and-technologies-of-materials": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ChimicaMateriali/insegnamenti/piano/2026/6267/000/000/2026", label: "Piano didattico 2026/2027 - Chimica industriale e tecnologie per i materiali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6267", label: "Chimica industriale e tecnologie per i materiali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/industrial-chemistry-for-environment-and-resources": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ChimicaAmbiente/insegnamenti/piano/2026/6259/000/000/2026", label: "Piano didattico 2026/2027 - Chimica industriale per l'ambiente e le risorse - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6259", label: "Chimica industriale per l'ambiente e le risorse - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/polymeric-composite": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/MaterialiCompositiPolimerici/insegnamenti/piano/2026/5941/000/000/2026", label: "Piano didattico 2026/2027 - Compositi polimerici - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/5941", label: "Compositi polimerici - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/conservation-and-restoration-of-cultural-heritage": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/ConservazioneRestauroBeniculturali/insegnamenti/piano/2026/8616/000/000/2026", label: "Piano didattico 2026/2027 - Conservazione e restauro dei beni culturali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8616", label: "Conservazione e restauro dei beni culturali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/employment-and-business-relations-consultant": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ConsulenteLavoroRelazioniAziendali/insegnamenti/piano/2026/6606/C14/000/2026", label: "Piano didattico 2026/2027 - Consulente del lavoro e delle relazioni aziendali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6606", label: "Consulente del lavoro e delle relazioni aziendali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/fashion-cultures-and-practices": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/CulturePraticheModa/insegnamenti/piano/2026/6636/000/000/2026", label: "Piano didattico 2026/2027 - Culture e pratiche della moda - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6636", label: "Culture e pratiche della moda - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/drama-art-and-music-studies": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/DAMS/insegnamenti/piano/2026/6637/000/000/2026", label: "Piano didattico 2026/2027 - Dams - discipline delle arti, della musica e dello spettacolo - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6637", label: "Dams - discipline delle arti, della musica e dello spettacolo - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/industrial-design": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/DesignProdottoIndustriale/insegnamenti/piano/2026/6658/000/000/2026", label: "Piano didattico 2026/2027 - Design del prodotto industriale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6658", label: "Design del prodotto industriale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/dietistic": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Dietistica/insegnamenti/piano/2026/8470/000/000/2026", label: "Piano didattico 2026/2027 - Dietistica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8470", label: "Dietistica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/business-administration": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/EconomiaAziendale/insegnamenti/piano/2026/6610/000/000/2026", label: "Piano didattico 2026/2027 - Economia aziendale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6610", label: "Economia aziendale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/business-economics": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/clei/insegnamenti/piano/2026/6611/B69/000/2026", label: "Piano didattico 2026/2027 - Economia dell'impresa - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6611", label: "Economia dell'impresa - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/economics-and-business": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/EconomiaCommercio/insegnamenti/piano/2026/6612/A59/000/2026", label: "Piano didattico 2026/2027 - Economia e commercio - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6612", label: "Economia e commercio - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/agri-food-economics-and-markets": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/EconomiaMarketingAgroIndustriale/insegnamenti/piano/2026/6625/000/000/2026", label: "Piano didattico 2026/2027 - Economia e mercati agro-alimentari - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6625", label: "Economia e mercati agro-alimentari - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/economics-markets-and-institutions": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/EconomiaMercatiIstituzioni/insegnamenti/piano/2026/6644/000/000/2026", label: "Piano didattico 2026/2027 - Economia, mercati e istituzioni - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6644", label: "Economia, mercati e istituzioni - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/economics-and-finance": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/EconomicsFinance/course-structure-diagram/piano/2026/6646/000/000/2026", label: "Course Structure Diagram 2026/2027 - Economics and Finance - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6646", label: "Economics and Finance - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/economics-of-tourism-and-cities": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/clet/insegnamenti/piano/2026/6645/000/000/2026", label: "Piano didattico 2026/2027 - Economics of Tourism and Cities - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6645", label: "Economics of Tourism and Cities - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/economics-politics-and-social-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/EconomicsPoliticsSocialSciences/course-structure-diagram/piano/2026/6647/000/000/2026", label: "Course Structure Diagram 2026/2027 - Economics, Politics and Social Sciences - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6647", label: "Economics, Politics and Social Sciences - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/professional-education": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/EducazioneProfessionale/insegnamenti/piano/2026/8477/000/000/2026", label: "Piano didattico 2026/2027 - Educazione professionale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8477", label: "Educazione professionale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/european-studies": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/EuropeanStudies/course-structure-diagram/piano/2026/6653/000/000/2026", label: "Course Structure Diagram 2026/2027 - European Studies - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6653", label: "European Studies - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/pharmacy-bologna": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/Farmacia-Bologna/insegnamenti/piano/2026/6340/000/000/2026", label: "Piano didattico 2026/2027 - Farmacia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6340", label: "Farmacia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/philosophy": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Filosofia/insegnamenti/piano/2026/6665/A85/000/2026", label: "Piano didattico 2026/2027 - Filosofia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6665", label: "Filosofia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/physics": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/fisica/insegnamenti/piano/2026/6639/000/000/2026", label: "Piano didattico 2026/2027 - Fisica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6639", label: "Fisica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/physiotherapy": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/fisioterapia/insegnamenti/piano/2026/8476/000/000/2026", label: "Piano didattico 2026/2027 - Fisioterapia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8476", label: "Fisioterapia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/genomics": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/Genomics/course-structure-diagram/piano/2026/6343/000/000/2026", label: "Course Structure Diagram 2026/2027 - Genomics - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6343", label: "Genomics - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/law-ravenna": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/Giurisprudenza-Ravenna/insegnamenti/piano/2026/6828/000/000/2026", label: "Piano didattico 2026/2027 - Giurisprudenza - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6828", label: "Giurisprudenza - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/legal-consultant-in-business-and-public-administration": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/GiuristaImpresa/insegnamenti/piano/2026/6607/B09/000/2026", label: "Piano didattico 2026/2027 - Giurista per le imprese e per la pubblica amministrazione - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6607", label: "Giurista per le imprese e per la pubblica amministrazione - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/dental-hygiene": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IgieneDentale/insegnamenti/piano/2026/8481/000/000/2026", label: "Piano didattico 2026/2027 - Igiene dentale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8481", label: "Igiene dentale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/nursing-bologna": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Infermieristica/insegnamenti/piano/2026/5907/000/000/2026", label: "Piano didattico 2026/2027 - Infermieristica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/5907", label: "Infermieristica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/nursing-faenza": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Infermieristica-Ravenna/insegnamenti/piano/2026/5908/000/000/2026", label: "Piano didattico 2026/2027 - Infermieristica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/5908", label: "Infermieristica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/nursing-rimini": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Infermieristica-Rimini/insegnamenti/piano/2026/8475/000/000/2026", label: "Piano didattico 2026/2027 - Infermieristica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8475", label: "Infermieristica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/computer-science": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/informatica/insegnamenti/piano/2026/6640/000/000/2026", label: "Piano didattico 2026/2027 - Informatica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6640", label: "Informatica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/information-science-for-management": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/InformaticaManagement/insegnamenti/piano/2026/6641/000/000/2026", label: "Piano didattico 2026/2027 - Informatica per il management - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6641", label: "Informatica per il management - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/aerospace-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaAerospaziale/insegnamenti/piano/2026/6676/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria aerospaziale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6676", label: "Ingegneria aerospaziale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/biomedical-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaBiomedica/insegnamenti/piano/2026/6669/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria biomedica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6669", label: "Ingegneria biomedica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/chemical-and-biochemical-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaChimicaBiochimica/insegnamenti/piano/2026/6674/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria chimica e biochimica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6674", label: "Ingegneria chimica e biochimica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/civil-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaCivile/insegnamenti/piano/2026/6667/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria civile - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6667", label: "Ingegneria civile - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/automation-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaAutomazione/insegnamenti/piano/2026/6671/739/000/2026", label: "Piano didattico 2026/2027 - Ingegneria dell'automazione - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6671", label: "Ingegneria dell'automazione - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/electrical-energy-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/elettrica/insegnamenti/piano/2026/6675/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria dell'energia elettrica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6675", label: "Ingegneria dell'energia elettrica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/computer-science-and-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaScienzeInformatiche/insegnamenti/piano/2026/6673/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria e scienze informatiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6673", label: "Ingegneria e scienze informatiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/electronics-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaElettronica/insegnamenti/piano/2026/6670/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria elettronica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6670", label: "Ingegneria elettronica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/electronics-and-telecommunications-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ElettronicaTelecomunicazioni/insegnamenti/piano/2026/6672/995/000/2026", label: "Piano didattico 2026/2027 - Ingegneria elettronica e telecomunicazioni - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6672", label: "Ingegneria elettronica e telecomunicazioni - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/engineering-management": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaGestionale/insegnamenti/piano/2026/6679/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria gestionale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6679", label: "Ingegneria gestionale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/computer-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaInformatica/insegnamenti/piano/2026/6668/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria informatica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6668", label: "Ingegneria informatica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/mechanical-engineering-forli": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaMeccanicaForli/insegnamenti/piano/2026/6677/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria meccanica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6677", label: "Ingegneria meccanica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/mechanical-engineering-bologna": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriaMeccanica-Bologna/insegnamenti/piano/2026/6680/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria meccanica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6680", label: "Ingegneria meccanica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/environmental-engineering": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/IngegneriAmbienTerritorio/insegnamenti/piano/2026/6666/000/000/2026", label: "Piano didattico 2026/2027 - Ingegneria per l'ambiente e il territorio - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6666", label: "Ingegneria per l'ambiente e il territorio - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/international-studies": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/InternationalStudies/course-structure-diagram/piano/2026/6650/000/000/2026", label: "Course Structure Diagram 2026/2027 - International Studies - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6650", label: "International Studies - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/humanities": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/lettere/insegnamenti/piano/2026/6601/906/000/2026", label: "Piano didattico 2026/2027 - Lettere - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6601", label: "Lettere - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/foreign-languages-and-literature": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/LingueLetteratureStraniere/insegnamenti/piano/2026/6602/000/000/2026", label: "Piano didattico 2026/2027 - Lingue e letterature straniere - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6602", label: "Lingue e letterature straniere - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/languages-markets-cultures-asia-mediterranean-africa": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/LingueMercatiCultureAsia/insegnamenti/piano/2026/6603/C91/000/2026", label: "Piano didattico 2026/2027 - Lingue, mercati e culture dell'Asia e dell'Africa mediterranea - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6603", label: "Lingue, mercati e culture dell'Asia e dell'Africa mediterranea - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/languages-technologies-and-intercultural-communication": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/LingueTecnologieComunicazioneInterculturale/insegnamenti/piano/2026/6344/C59/000/2026", label: "Piano didattico 2026/2027 - Lingue, tecnologie e comunicazione interculturale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6344", label: "Lingue, tecnologie e comunicazione interculturale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/speech-and-language-therapy": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Logopedia/insegnamenti/piano/2026/9080/000/000/2026", label: "Piano didattico 2026/2027 - Logopedia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/9080", label: "Logopedia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/management-and-economics": {
    sources: [
      { url: "https://corsi.unibo.it/1cycle/Management/course-structure-diagram/piano/2026/6614/000/000/2026", label: "Course Structure Diagram 2026/2027 - Management and Economics - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6614", label: "Management and Economics - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/management-and-marketing": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ManagementMarketing/insegnamenti/piano/2026/6613/000/000/2026", label: "Piano didattico 2026/2027 - Management e marketing - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6613", label: "Management e marketing - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/mathematics": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/matematica/insegnamenti/piano/2026/6649/000/000/2026", label: "Piano didattico 2026/2027 - Matematica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6649", label: "Matematica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/mechatronics": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/meccatronica/insegnamenti/piano/2026/6009/C27/000/2026", label: "Piano didattico 2026/2027 - Meccatronica - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6009", label: "Meccatronica - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/medicine-and-surgery-ravenna": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/MedicinaChirurgia-Ravenna/insegnamenti/piano/2026/6731/000/000/2026", label: "Piano didattico 2026/2027 - Medicina e chirurgia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6731", label: "Medicina e chirurgia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/medicine-and-surgery-forli": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/MedicinaChirurgia-Forli/insegnamenti/piano/2026/6732/000/000/2026", label: "Piano didattico 2026/2027 - Medicina e chirurgia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6732", label: "Medicina e chirurgia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/medicine-and-surgery-bologna": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/MedicinaChirurgia/insegnamenti/piano/2026/6733/000/000/2026", label: "Piano didattico 2026/2027 - Medicina e chirurgia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6733", label: "Medicina e chirurgia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/veterinary-medicine": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/MedicinaVeterinaria/insegnamenti/piano/2026/6735/000/000/2026", label: "Piano didattico 2026/2027 - Medicina veterinaria - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6735", label: "Medicina veterinaria - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/medicine-and-surgery-english": {
    sources: [
      { url: "https://corsi.unibo.it/singlecycle/MedicineAndSurgery/course-structure-diagram/piano/2026/6264/000/000/2026", label: "Course Structure Diagram 2026/2027 - Medicine and Surgery - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6264", label: "Medicine and Surgery - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/chemical-methodologies-for-products-and-processes": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/MetodologieChimicheProdottiProcessi/insegnamenti/piano/2026/6006/000/000/2026", label: "Piano didattico 2026/2027 - Metodologie chimiche per prodotti e processi - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6006", label: "Metodologie chimiche per prodotti e processi - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/school-of-dentistry": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/Odontoiatria/insegnamenti/piano/2026/6738/000/000/2026", label: "Piano didattico 2026/2027 - Odontoiatria e protesi dentaria - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6738", label: "Odontoiatria e protesi dentaria - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/midwifery": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ostetricia/insegnamenti/piano/2026/6064/000/000/2026", label: "Piano didattico 2026/2027 - Ostetricia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6064", label: "Ostetricia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/pharmacy-rimini": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/Pharmacy-Rimini/insegnamenti/piano/2026/6342/000/000/2026", label: "Piano didattico 2026/2027 - Pharmacy - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6342", label: "Pharmacy - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/podiatry": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Podologia/insegnamenti/piano/2026/8479/000/000/2026", label: "Piano didattico 2026/2027 - Podologia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8479", label: "Podologia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/animal-production": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ProduzioniAnimali/insegnamenti/piano/2026/6655/000/000/2026", label: "Piano didattico 2026/2027 - Produzioni animali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6655", label: "Produzioni animali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/materials-science": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzaMateriali/insegnamenti/piano/2026/6830/000/000/2026", label: "Piano didattico 2026/2027 - Scienza dei materiali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6830", label: "Scienza dei materiali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/environmental-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeAmbientali/insegnamenti/piano/2026/6642/000/000/2026", label: "Piano didattico 2026/2027 - Scienze ambientali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6642", label: "Scienze ambientali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/biological-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeBiologiche/insegnamenti/piano/2026/6605/000/000/2026", label: "Piano didattico 2026/2027 - Scienze biologiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6605", label: "Scienze biologiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/education-sciences-social-cultural-community-rimini": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeEducazioneSocialiCulturaliRimini/insegnamenti/piano/2026/6271/000/000/2026", label: "Piano didattico 2026/2027 - Scienze dell'educazione nei contesti sociali, culturali e di comunità - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6271", label: "Scienze dell'educazione nei contesti sociali, culturali e di comunità - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/education-sciences-social-cultural-community-bologna": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeEducazioneSocialiCulturaliBologna/insegnamenti/piano/2026/6272/000/000/2026", label: "Piano didattico 2026/2027 - Scienze dell'educazione nei contesti sociali, culturali e di comunità - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6272", label: "Scienze dell'educazione nei contesti sociali, culturali e di comunità - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/educational-sciences-for-early-childhood-services": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeEducazioneInfanzia/insegnamenti/piano/2026/6270/000/000/2026", label: "Piano didattico 2026/2027 - Scienze dell'educazione per i servizi dell'infanzia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6270", label: "Scienze dell'educazione per i servizi dell'infanzia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/communication-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeComunicazione/insegnamenti/piano/2026/6620/000/000/2026", label: "Piano didattico 2026/2027 - Scienze della comunicazione - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6620", label: "Scienze della comunicazione - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/primary-teacher-education": {
    sources: [
      { url: "https://corsi.unibo.it/magistralecu/ScienzeFormazionePrimaria/insegnamenti/piano/2026/5711/000/000/2026", label: "Piano didattico 2026/2027 - Scienze della formazione primaria - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/5711", label: "Scienze della formazione primaria - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/exercise-and-sport-sciences-bologna": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeMotorieSportive/insegnamenti/piano/2026/6621/D25/000/2026", label: "Piano didattico 2026/2027 - Scienze delle attività motorie e sportive - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6621", label: "Scienze delle attività motorie e sportive - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "24 December 2026",
  },
  "bologna/exercise-and-sport-sciences-rimini": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeMotorieSportive-Rimini/insegnamenti/piano/2026/6622/D26/000/2026", label: "Piano didattico 2026/2027 - Scienze delle attività motorie e sportive - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6622", label: "Scienze delle attività motorie e sportive - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/sciences-and-culture-of-gastronomy": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeCulturaGastronomia/insegnamenti/piano/2026/6681/000/000/2026", label: "Piano didattico 2026/2027 - Scienze e cultura della gastronomia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6681", label: "Scienze e cultura della gastronomia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/psychological-sciences-and-techniques": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeTecnichePsicologiche/insegnamenti/piano/2026/6624/000/000/2026", label: "Piano didattico 2026/2027 - Scienze e tecniche psicologiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6624", label: "Scienze e tecniche psicologiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/sciences-and-technologies-for-green-and-landscape": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/verdepaesaggio/insegnamenti/piano/2026/6628/C12/000/2026", label: "Piano didattico 2026/2027 - Scienze e tecnologie per il verde e il paesaggio - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6628", label: "Scienze e tecnologie per il verde e il paesaggio - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "24 December 2026",
  },
  "bologna/herbal-and-toxicological-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeErboristicheTossicologiche/insegnamenti/piano/2026/6260/D56/000/2026", label: "Piano didattico 2026/2027 - Scienze erboristiche e tossicologiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6260", label: "Scienze erboristiche e tossicologiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/geological-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeGeologiche/insegnamenti/piano/2026/6345/000/000/2026", label: "Piano didattico 2026/2027 - Scienze geologiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6345", label: "Scienze geologiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/international-relations-and-diplomatic-affairs": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeInternazionaliDiplomatiche/insegnamenti/piano/2026/6651/000/000/2026", label: "Piano didattico 2026/2027 - Scienze internazionali e diplomatiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6651", label: "Scienze internazionali e diplomatiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/natural-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeNaturali/insegnamenti/piano/2026/6643/000/000/2026", label: "Piano didattico 2026/2027 - Scienze naturali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6643", label: "Scienze naturali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/political-social-and-international-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzePoliticheSocialiInternazionali/insegnamenti/piano/2026/6652/538/000/2026", label: "Piano didattico 2026/2027 - Scienze politiche, sociali e internazionali - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6652", label: "Scienze politiche, sociali e internazionali - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/statistical-sciences": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeStatistiche/insegnamenti/piano/2026/6661/721/000/2026", label: "Piano didattico 2026/2027 - Scienze statistiche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6661", label: "Scienze statistiche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/social-work": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ServizioSociale/insegnamenti/piano/2026/6657/000/000/2026", label: "Piano didattico 2026/2027 - Servizio sociale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6657", label: "Servizio sociale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/sociology": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/SociologiaForli/insegnamenti/piano/2026/6659/000/000/2026", label: "Piano didattico 2026/2027 - Sociologia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6659", label: "Sociologia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/statistics-finance-and-insurance": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/StatisticaFinanzaAssicurazioni/insegnamenti/piano/2026/6660/000/000/2026", label: "Piano didattico 2026/2027 - Statistica, finanza e assicurazioni - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6660", label: "Statistica, finanza e assicurazioni - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/history": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/storia/insegnamenti/piano/2026/6664/000/000/2026", label: "Piano didattico 2026/2027 - Storia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6664", label: "Storia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/international-development-and-cooperation": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/SviluppoCooperazioneInternazionale/insegnamenti/piano/2026/6654/000/000/2026", label: "Piano didattico 2026/2027 - Sviluppo e cooperazione internazionale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6654", label: "Sviluppo e cooperazione internazionale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/environment-and-workplace-prevention-techniques": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/PrevenzioneAmbienteLavoro/insegnamenti/piano/2026/8487/000/000/2026", label: "Piano didattico 2026/2027 - Tecniche della prevenzione nell'ambiente e nei luoghi di lavoro - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8487", label: "Tecniche della prevenzione nell'ambiente e nei luoghi di lavoro - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/biomedical-laboratory-techniques": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/tlb-bologna/insegnamenti/piano/2026/8484/000/000/2026", label: "Piano didattico 2026/2027 - Tecniche di laboratorio biomedico - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8484", label: "Tecniche di laboratorio biomedico - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/neurophysiopathology-techniques": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/Neurofisiopatologia/insegnamenti/piano/2026/8482/000/000/2026", label: "Piano didattico 2026/2027 - Tecniche di neurofisiopatologia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/8482", label: "Tecniche di neurofisiopatologia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/imaging-and-radiotherapy-techniques": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/TecnicheRadiologiaMedica/insegnamenti/piano/2026/6063/000/000/2026", label: "Piano didattico 2026/2027 - Tecniche di radiologia medica, per immagini e radioterapia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6063", label: "Tecniche di radiologia medica, per immagini e radioterapia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/orthopaedics-techniques": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/TecnicheOrtopediche/insegnamenti/piano/2026/5915/000/000/2026", label: "Piano didattico 2026/2027 - Tecniche ortopediche - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/5915", label: "Tecniche ortopediche - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/techniques-for-construction-and-land": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/TecnicheEdiliziaTerritorio/insegnamenti/piano/2026/6115/000/000/2026", label: "Piano didattico 2026/2027 - Tecniche per l'edilizia e il territorio - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6115", label: "Tecniche per l'edilizia e il territorio - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/agricultural-technology": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/TecnologieAgrarie/insegnamenti/piano/2026/6627/000/000/2026", label: "Piano didattico 2026/2027 - Tecnologie agrarie - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6627", label: "Tecnologie agrarie - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "24 December 2026",
  },
  "bologna/food-technology": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/TecnologieAlimentari/insegnamenti/piano/2026/6629/000/000/2026", label: "Piano didattico 2026/2027 - Tecnologie alimentari - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6629", label: "Tecnologie alimentari - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/computer-systems-technologies": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/TecnologieSistemiInformatici/insegnamenti/piano/2026/6007/C28/000/2026", label: "Piano didattico 2026/2027 - Tecnologie dei sistemi informatici - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6007", label: "Tecnologie dei sistemi informatici - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/land-and-agro-forestry-technologies": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ScienzeTerritorioAmbiente/insegnamenti/piano/2026/6626/000/000/2026", label: "Piano didattico 2026/2027 - Tecnologie per il territorio e l'ambiente agro-forestale - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6626", label: "Tecnologie per il territorio e l'ambiente agro-forestale - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/veterinary-medicine-english": {
    sources: [
      { url: "https://corsi.unibo.it/singlecycle/VeterinaryMedicine/course-structure-diagram/piano/2026/6197/000/000/2026", label: "Course Structure Diagram 2026/2027 - Veterinary Medicine - University of Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6197", label: "Veterinary Medicine - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "bologna/viticulture-and-enology": {
    sources: [
      { url: "https://corsi.unibo.it/laurea/ViticolturaEnologia/insegnamenti/piano/2026/6630/000/000/2026", label: "Piano didattico 2026/2027 - Viticoltura ed enologia - Università di Bologna" },
      { url: "https://www.unibo.it/it/studiare/lauree-e-lauree-magistrali-a-ciclo-unico/corso/2026/6630", label: "Viticoltura ed enologia - A.A. 2026/2027 - Università di Bologna" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/technical-professions-for-construction-and-land": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34179/study-plan", label: "Professioni tecniche per l'edilizia e il territorio – corso professionalizzante - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34179", label: "Technical professions for construction and land - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/project-management-in-building-construction": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33428/study-plan", label: "Gestione del Processo Edilizio - Project Management - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33428", label: "Project Management in Building Construction - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/design": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33426/study-plan", label: "Design - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33426", label: "Design - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/architectural-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33427/study-plan", label: "Scienze dell'architettura - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33427", label: "Architectural Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/international-economic-and-financial-relations": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33617/study-plan", label: "Relazioni Economiche e Finanziarie Internazionali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33617", label: "International Economic and Financial Relations - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/business-administration-and-management": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34175/study-plan", label: "Economia aziendale e Management - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34175", label: "Business Administration and Management - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/economics-and-finance": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34177/study-plan", label: "Economia e finanza - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34177", label: "Economics and Finance - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/economics-of-innovation-rieti": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34173/study-plan", label: "Economia dell'innovazione (sede di Rieti) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34173", label: "Economics of Innovation (Campus Rieti) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/economics-distance-learning": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34176/study-plan", label: "Economia - erogato in modalità integralmente a distanza - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34176", label: "Economics - delivered entirely via distance learning - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/management-and-corporate-law-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34174/study-plan", label: "Management e diritto d'impresa (sede di Latina) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34174", label: "Management and Corporate Law (Campus Latina) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/geographical-sciences-and-technologies-for-environment-and-health": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33527/study-plan", label: "Scienze e tecnologie geografiche per l'ambiente e la salute - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33527", label: "Geographical Sciences and technologies for environment and health - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/sustainable-tourism-science": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33536/study-plan", label: "Scienze del turismo sostenibile - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33536", label: "Sustainable tourism science - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/computer-science": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33503/study-plan", label: "Informatica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33503", label: "Computer Science - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/computer-science-distance-learning": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33504/study-plan", label: "Informatica - erogato in modalità prevalentemente a distanza - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33504", label: "Computer Science - delivered predominantly via distance learning - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/philosophy-and-artificial-intelligence": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33526/study-plan", label: "Filosofia e Intelligenza Artificiale - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33526", label: "Philosophy and Artificial Intelligence - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/information-engineering-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33498/study-plan", label: "Ingegneria dell'Informazione (sede di Latina) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33498", label: "Information Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/bioinformatics": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33455/study-plan", label: "Bioinformatics - Bioinformatica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33455", label: "Bioinformatics - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/electronics-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33499/study-plan", label: "Ingegneria Elettronica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33499", label: "Electronics Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/computer-and-control-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33501/study-plan", label: "Ingegneria Informatica e Automatica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33501", label: "Computer and Control Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/management-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33500/study-plan", label: "Ingegneria Gestionale - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33500", label: "Management Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/telecommunication-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33497/study-plan", label: "Ingegneria delle Telecomunicazioni - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33497", label: "Telecommunication Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/environmental-engineering-for-sustainable-development-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33472/study-plan", label: "Ingegneria dell'Ambiente per lo Sviluppo Sostenibile - Environmental Engineering for Sustainable Development (sede di Latina) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33472", label: "Environmental Engineering for Sustainable Development (Latina Campus) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/civil-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33471/study-plan", label: "Ingegneria Civile - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33471", label: "Civil Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/environmental-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33473/study-plan", label: "Ingegneria per l'Ambiente e il Territorio - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33473", label: "Environmental Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/sustainable-building-engineering-rieti": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33482/study-plan", label: "Sustainable Building Engineering - Ingegneria per l'Edilizia Sostenibile (sede di Rieti) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33482", label: "Sustainable Building Engineering (Rieti Campus) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/technological-digital-innovation-engineering-built-environment-rieti": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33481/study-plan", label: "Ingegneria dell’Innovazione Tecnologica e Digitale per l’Ambiente Costruito (sede di Rieti) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33481", label: "Technological and Digital Innovation Engineering applied to the Built Environment (Campus Rieti) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/clinical-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33476/study-plan", label: "Ingegneria Clinica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33476", label: "Clinical Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/energy-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33478/study-plan", label: "Ingegneria Energetica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33478", label: "Energy Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/chemical-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33475/study-plan", label: "Ingegneria Chimica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33475", label: "Chemical Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/mechanical-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33479/study-plan", label: "Ingegneria Meccanica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33479", label: "Mechanical Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/aerospace-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33474/study-plan", label: "Ingegneria Aerospaziale - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33474", label: "Aerospace engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/mechanical-engineering-for-the-green-transition-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33480/study-plan", label: "Ingegneria Meccanica per la Transizione Verde (sede di Latina) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33480", label: "Mechanical Engineering for the Green Transition - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/electrical-engineering": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33477/study-plan", label: "Ingegneria dell'Energia Elettrica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33477", label: "Electrical Engineering - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/global-humanities": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33537/study-plan", label: "Global Humanities - Studi umanistici globali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33537", label: "Global Humanities - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/modern-humanities": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33531/study-plan", label: "Lettere moderne - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33531", label: "Modern humanities - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/classics-italian-taught": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33530/study-plan", label: "Lettere classiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33530", label: "Classics - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/classics": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33528/study-plan", label: "Classics - Civiltà e Letterature Classiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33528", label: "Classics - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/literature-music-performing-arts": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33529/study-plan", label: "Letteratura Musica Spettacolo - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33529", label: "Literature Music Performing Arts - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/philosophy": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33525/study-plan", label: "Filosofia - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33525", label: "Philosophy - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/history-anthropology-religions": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33538/study-plan", label: "Storia, Antropologia, Religioni - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33538", label: "History, Anthropology, Religions - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/intercultural-and-linguistic-mediation": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33535/study-plan", label: "Mediazione linguistica e interculturale - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33535", label: "Intercultural and Linguistic Mediation - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/oriental-languages-and-civilizations": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33534/study-plan", label: "Lingue e civiltà orientali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33534", label: "Oriental languages and civilizations - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/communication-and-interpretation-in-italian-sign-language-lis-and-list": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33532/study-plan", label: "Comunicazione e Interpretariato in Lingua dei segni italiana (LIS e LISt) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33532", label: "Communication and Interpretation in Italian Sign Language (LIS and LISt) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/languages-cultures-literature-translation": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33533/study-plan", label: "Lingue, Culture, Letterature, Traduzione - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33533", label: "Languages, Cultures, Literature, Translation - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/food-and-industrial-biotechnology": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33585/study-plan", label: "Biotecnologie Agro-Alimentari e Industriali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33585", label: "Food and Industrial Biotechnology - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/gastronomic-and-wellness-sciences-cultures-and-politics": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33565/study-plan", label: "Scienze, culture e politiche gastronomiche per il benessere - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33565", label: "Gastronomic and wellness sciences, cultures and politics - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/archaeological-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33521/study-plan", label: "Scienze Archeologiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33521", label: "Archaeological Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/fashion-studies": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33524/study-plan", label: "Scienze della moda e del costume - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33524", label: "Fashion studies - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/studies-in-art-history": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33522/study-plan", label: "Studi storico-artistici - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33522", label: "Studies in Art History - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/theater-film-and-media": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33523/study-plan", label: "Teatro, Cinema, Media - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33523", label: "Theater, Film and Media - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/environmental-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33589/study-plan", label: "Scienze Ambientali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33589", label: "Environmental Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/geological-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33591/study-plan", label: "Scienze geologiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33591", label: "Geological Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/natural-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33590/study-plan", label: "Scienze Naturali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33590", label: "Natural Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/technologies-for-conservation-and-restoration-of-cultural-heritage": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33594/study-plan", label: "Tecnologie per la Conservazione e il Restauro dei Beni Culturali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33594", label: "Technologies for Conservation and Restoration of Cultural Heritage - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/chemical-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33587/study-plan", label: "Scienze Chimiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33587", label: "Chemical Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/biology": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33586/study-plan", label: "Scienze Biologiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33586", label: "Biology - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/biotechnologies": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33456/study-plan", label: "Biotecnologie - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33456", label: "Biotechnologies - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/applied-pharmaceutical-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33458/study-plan", label: "Scienze Farmaceutiche Applicate - erogato in modalità mista - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33458", label: "Applied Pharmaceutical Sciences - delivered in blended mode - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/molecular-biology-medicinal-chemistry-computer-science-pharmaceutical-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33457/study-plan", label: "Molecular Biology, Medicinal Chemistry and Computer Science for Pharmaceutical Applications - Biologia molecolare, Chimica farmaceutica e Informatica per applicazioni farmaceutiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33457", label: "Molecular Biology, Medicinal Chemistry and Computer Science for Pharmaceutical Applications - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/education-and-training-science": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33568/study-plan", label: "Scienze dell'educazione e della formazione - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33568", label: "Education and Training Science - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/social-work": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33572/study-plan", label: "Servizio Sociale - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33572", label: "Social Work - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/sciences-and-techniques-of-social-work": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33620/study-plan", label: "Scienze e tecniche del servizio sociale - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33620", label: "Sciences and techniques of social work - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/corporate-and-public-administration-communication": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33615/study-plan", label: "Comunicazione pubblica e d'impresa - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33615", label: "Corporate and Public Administration Communication - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/communication-technologies-and-digital-culture": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33616/study-plan", label: "Comunicazione, tecnologie e culture digitali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33616", label: "Communication, technologies and digital culture - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/environment-and-workplace-prevention-techniques": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30003/study-plan", label: "Tecniche della prevenzione nell'ambiente e nei luoghi di lavoro (abilitante alla professione sanitaria di Tecnico della prevenzione nell'ambiente e nei luoghi di lavoro) - Corso di laurea B - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/34184/study-plan", label: "Tecniche della prevenzione nell’ambiente e nei luoghi di lavoro (abilitante alla professione sanitaria di Tecnico della prevenzione nell'ambiente e nei luoghi di lavoro) - Corso di laurea A - Roma Azienda Policlinico Umberto I - ASL Roma 1 - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29886/study-plan", label: "Tecniche della prevenzione nell’ambiente e nei luoghi di lavoro (abilitante alla professione sanitaria di Tecnico della prevenzione nell'ambiente e nei luoghi di lavoro) - Corso di laurea C - ASL Frosinone - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30003", label: "Environment and Workplace Prevention Techniques - Course B - ASL Rieti - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/environment-and-workplace-prevention-techniques-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30024/study-plan", label: "Tecniche della prevenzione nell'ambiente e nei luoghi di lavoro (abilitante alla professione sanitaria di Tecnico della prevenzione nell'ambiente e nei luoghi di lavoro) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30024", label: "Environment and Workplace Prevention Techniques - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/health-assistance": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34178/study-plan", label: "Assistenza sanitaria (abilitante alla professione sanitaria di Assistente sanitario) - Roma Azienda Policlinico Umberto I - ASL Roma 1 - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34178", label: "Health Assistance - Roma Azienda Policlinico Umberto I - ASL Roma 1 - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/physiotherapy": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/31836/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea B - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29983/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea H - ASL Roma 4 - Bracciano (RM) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29873/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea I - Regione Molise–IRCCS Neuromed Pozzilli - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29871/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea D - Roma Azienda S.Camillo Forlanini - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29872/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea F - ASL Latina (distretto nord) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29874/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea M - Roma Azienda San Filippo Neri - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29981/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29982/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea E - ASL Roma 6 - Ariccia (RM) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29870/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Corso di laurea C - Roma Azienda S.Giovanni Addolorata - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/31836", label: "Physiotherapy - Course B - ASL Rieti - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/physiotherapy-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30017/study-plan", label: "Fisioterapia (abilitante alla professione sanitaria di Fisioterapista) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30017", label: "Physiotherapy - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/psychiatric-rehabilitation-technique-umberto-i": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29987/study-plan", label: "Tecnica della riabilitazione psichiatrica (abilitante alla professione sanitaria di Tecnico della riabilitazione psichiatrica) - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29987", label: "Psychiatric Rehabilitation Technique - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/psychiatric-rehabilitation-technique-asl-roma-1": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30019/study-plan", label: "Tecnica della riabilitazione psichiatrica (abilitante alla professione sanitaria di Tecnico della riabilitazione psichiatrica) - Roma ASL Roma 1 - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30019", label: "Psychiatric Rehabilitation Technique - Roma ASL Roma 1 - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/occupational-therapy-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30458/study-plan", label: "Terapia occupazionale (abilitante alla professione sanitaria di Terapista occupazionale) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30458", label: "Occupational therapy - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/occupational-therapy-a": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29989/study-plan", label: "Terapia occupazionale (abilitante alla professione sanitaria di Terapista occupazionale) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29989", label: "Occupational therapy - Course A - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/orthoptic-and-ophtalmologic-assistance": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29986/study-plan", label: "Ortottica ed assistenza oftalmologica (abilitante alla professione sanitaria di Ortottista ed assistente di oftalmologia) - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29986", label: "Orthoptic and ophtalmologic assistance - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/developmental-neuro-and-psychomotor-therapy": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29988/study-plan", label: "Terapia della neuro e psicomotricità dell’età evolutiva (abilitante alla professione sanitaria di Terapista della neuro e psicomotricità dell'età evolutiva) - Corso di laurea A -Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29875/study-plan", label: "Terapia della neuro e psicomotricità dell’età evolutiva (abilitante alla professione sanitaria di Terapista della neuro e psicomotricità dell'età evolutiva) - Corso di laurea B - Priverno (LT) ASL Latina (distretto nord) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29988", label: "Developmental Neuro and Psychomotor Therapy - Course A - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/speech-and-language-therapy": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30440/study-plan", label: "Logopedia (abilitante alla professione sanitaria di Logopedista) - Corso di laurea B - ASL Roma 6 - Ariccia (RM) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/32347/study-plan", label: "Logopedia (abilitante alla professione sanitaria di Logopedista) - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30439/study-plan", label: "Logopedia (abilitante alla professione sanitaria di Logopedista) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30440", label: "Speech and Language Therapy - Course B - ASL Roma 6 - Ariccia (RM) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/podiatry-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30018/study-plan", label: "Podologia (abilitante alla professione sanitaria di Podologo) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30018", label: "Podiatry - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/nursing": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29971/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea D - Roma Azienda Policlinico Umberto I/Aeronautica Militare - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29972/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea F - ASL Roma 4 - Civitavecchia (RM) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29970/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea C - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29864/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea Q - ASL Latina (distretto nord) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29865/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea R - ASL Latina-Terracina - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29866/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea T - Regione Molise ASL 2– Pentria Isernia - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29868/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea W - ASL Latina Formia – Gaeta - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29858/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea G - ASL Roma 5 - Colleferro (RM) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30870/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea P - Cassino/Pontecorvo - in collaborazione con l’Università degli studi di Cassino - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29862/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea O - Frosinone ASL Frosinone Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29861/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea M - Roma Azienda S. Camillo-Forlanini (S. Camillo) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29867/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea U - Regione Molise - IRCCS Neuromed Pozzilli - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29976/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea S - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29975/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea N - ASL Roma 4 - Bracciano (RM) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29973/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea H - ASL Roma 6 - Nettuno (RM) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29977/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea V - ASL Viterbo - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29974/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea I - Roma IFO - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29969/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29856/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea B – Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29860/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di laurea L - Roma Azienda S. Giovanni Addolorata - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/34351/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Corso di Laurea J - ASL Roma 1/Ospedale Santo Spirito - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29971", label: "Nursing - Course D - Roma Azienda Policlinico Umberto I/Aeronautica Militare - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/nursing-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30010/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/34235/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Roma ASL Roma 2/Ospedale Sandro Pertini - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30011/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Roma Centro Studi “San Giovanni di Dio” Ospedale San Pietro - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30015/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Roma Celio - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30013/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Roma ASL Roma 3 - Ostia - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30010", label: "Nursing - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/nursing-san-camillo": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30012/study-plan", label: "Infermieristica (abilitante alla professione sanitaria di Infermiere) - Roma S. Camillo - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30012", label: "Nursing - Roma S. Camillo - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/midwifery": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29980/study-plan", label: "Ostetricia (abilitante alla professione sanitaria di Ostetrica/o) - Corso di laurea C - ASL Viterbo - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29979/study-plan", label: "Ostetricia (abilitante alla professione sanitaria di Ostetrica/o) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29980", label: "Midwifery - Course C - ASL Viterbo - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/midwifery-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30016/study-plan", label: "Ostetricia (abilitante alla professione sanitaria di Ostetrica/o) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30016", label: "Midwifery - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/pediatric-nursing": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29978", label: "Infermieristica Pediatrica (abilitante alla professione sanitaria di Infermiere Pediatrico) - Roma Azienda Policlinico Umberto I - Sapienza catalogo corsi" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29978", label: "Pediatric nursing - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/nursing-english-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/28614/study-plan", label: "Nursing - Infermieristica (abilitante alla professione sanitaria di Infermiere) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/28614", label: "Nursing - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/dental-hygiene": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/31837/study-plan", label: "Igiene dentale (abilitante alla professione sanitaria di Igienista dentale) - Corso di laurea D - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29991/study-plan", label: "Igiene dentale (abilitante alla professione sanitaria di Igienista dentale) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29876/study-plan", label: "Igiene dentale (abilitante alla professione sanitaria di Igienista dentale) - Corso di laurea C - ASL Latina - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29992/study-plan", label: "Igiene dentale (abilitante alla professione sanitaria di Igienista dentale) - Corso di laurea B - Cassino (FR) - ASL Frosinone - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/31837", label: "Dental Hygiene - Course D - ASL Rieti - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/audiometric-techniques": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29993/study-plan", label: "Tecniche audiometriche (abilitante alla professione sanitaria di Audiometrista) - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29993", label: "Audiometric techniques - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/audioprothesic-techniques": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29994/study-plan", label: "Tecniche audioprotesiche (abilitante alla professione sanitaria di Audioprotesista) - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29994", label: "Audioprothesic Techniques - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/neurophysiopathology-techniques": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29999/study-plan", label: "Tecniche di neurofisiopatologia (abilitante alla professione sanitaria di Tecnico di neurofisiopatologia) - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29999", label: "Neurophysiopathology techniques - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/cardiocirculatory-and-cardiovascular-perfusion-techniques": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29996/study-plan", label: "Tecniche di fisiopatologia cardiocircolatoria e perfusione cardiovascolare (abilitante alla professione sanitaria di Tecnico di fisiopatologia cardiocircolatoria e perfusione cardiovascolare) - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29996", label: "Cardiocirculatory and Cardiovascular Perfusion techniques - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/biomedical-laboratory-techniques": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29879/study-plan", label: "Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di Tecnico di laboratorio biomedico) - Corso di laurea E - Regione Molise – IRCCS Neuromed Pozzilli - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29997/study-plan", label: "Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di Tecnico di laboratorio biomedico) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29877/study-plan", label: "Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di Tecnico di laboratorio biomedico) - Corso di laurea B - Roma Azienda S.Camillo Forlanini - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29878/study-plan", label: "Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di Tecnico di laboratorio biomedico) - Corso di laurea C - ASL Latina (distretto nord) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29998/study-plan", label: "Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di Tecnico di laboratorio biomedico) - Corso di laurea F - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29879", label: "Biomedical Laboratory techniques - Course E - Regione Molise – IRCCS Neuromed Pozzilli - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/biomedical-laboratory-techniques-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30020/study-plan", label: "Tecniche di laboratorio biomedico (abilitante alla professione sanitaria di Tecnico di laboratorio biomedico) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30020", label: "Biomedical Laboratory techniques - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/orthopaedics-techniques-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29884/study-plan", label: "Tecniche ortopediche (abilitante alla professione sanitaria di Tecnico ortopedico) - ASL Latina (distretto nord) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29884", label: "Orthopaedics techniques - ASL Latina (distretto nord) - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/orthopaedics-techniques-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30023/study-plan", label: "Tecniche ortopediche (abilitante alla professione sanitaria di Tecnico ortopedico) - Roma Azienda Ospedaliera Sant’Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30023", label: "Orthopaedics techniques - Roma Azienda Ospedaliera Sant’Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/imaging-and-radiotherapy-techniques": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/29881/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Corso di laurea D - ASL Latina (distretto nord) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29880/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Corso di laurea B - Roma Azienda S. Camillo Forlanini - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30871/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Corso di laurea E - Regione Molise – IRCCS Neuromed Pozzilli - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/29883/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Corso di laurea G - Roma Ospedale S. Spirito - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30000/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Corso di laurea A - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/30001/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Corso di laurea C - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/29881", label: "Imaging and Radiotherapy techniques - Course D - ASL Latina (distretto nord) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/imaging-and-radiotherapy-techniques-sora": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30022/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Sora (Frosinone) - ASL Frosinone - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30022", label: "Imaging and Radiotherapy techniques - Sora (Frosinone) - ASL Frosinone - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/imaging-and-radiotherapy-techniques-viterbo": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30021/study-plan", label: "Tecniche di radiologia medica, per immagini e radioterapia (abilitante alla professione sanitaria di Tecnico di radiologia medica) - Viterbo ASL Viterbo - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30021", label: "Imaging and Radiotherapy techniques - Viterbo ASL Viterbo - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/dietistic": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/31333/study-plan", label: "Dietistica (abilitante alla professione sanitaria di Dietista) - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/it/course/32348/study-plan", label: "Dietistica (abilitante alla professione sanitaria di Dietista) - ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/31333", label: "Dietistic - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/psychology-and-health": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33570/study-plan", label: "Psicologia e Salute - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33570", label: "Psychology and Health - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/psychology-and-social-processes": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33569/study-plan", label: "Psicologia e processi sociali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33569", label: "Psychology and social processes - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/psychological-sciences-and-techniques-distance-learning": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33571/study-plan", label: "Scienze e tecniche psicologiche – erogato in modalità prevalentemente a distanza - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33571", label: "Psychological Sciences and Techniques - delivered predominantly via distance learning - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/psychological-science-rieti": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34185/study-plan", label: "Scienze Psicologiche (sede di Rieti) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34185", label: "Psychological Science - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/law-and-economics-of-real-estate": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33467/study-plan", label: "Diritto ed economia della proprietà immobiliare - erogato in modalità mista - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33467", label: "Law and Economics of Real Estate - delivered in blended mode - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/law-and-public-administration": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33466/study-plan", label: "Diritto e amministrazione pubblica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33466", label: "Law and public administration - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/mathematics": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33592/study-plan", label: "Matematica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33592", label: "Mathematics - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/mathematical-sciences-for-artificial-intelligence": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33593/study-plan", label: "Scienze matematiche per l’intelligenza artificiale - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33593", label: "Mathematical Sciences for Artificial Intelligence - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/physics": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33588/study-plan", label: "Fisica - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33588", label: "Physics - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/international-cooperation-and-development": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33619/study-plan", label: "Cooperazione internazionale e sviluppo - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33619", label: "International cooperation and development - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/sociology": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33621/study-plan", label: "Sociologia - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33621", label: "Sociology - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/administrative-political-and-economic-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33614/study-plan", label: "Scienze amministrative, politiche ed economiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33614", label: "Administrative, Political and Economic Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/political-science-and-international-relations": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33618/study-plan", label: "Scienze politiche e relazioni internazionali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33618", label: "Political science and international relations - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/statistics-and-data-analytics": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/34182/study-plan", label: "Statistica e Data Analytics - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/34182", label: "Statistics and Data Analytics - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/statistics-finance-and-actuarial-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33506/study-plan", label: "Statistica, Finanza e Scienze attuariali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33506", label: "Statistics, Finance and Actuarial sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/statistics-economics-and-social-sciences": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33505/study-plan", label: "Statistica, Economia e Scienze Sociali - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33505", label: "Statistics, Economics, and Social Sciences - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/architecture": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33425/study-plan", label: "Architettura - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33425", label: "Architecture - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/building-engineering-and-architecture": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33470/study-plan", label: "Ingegneria edile-architettura - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33470", label: "Building engineering and architecture - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/industrial-pharmacy": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33449/study-plan", label: "Chimica e tecnologia farmaceutiche - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33449", label: "Industrial pharmacy - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/industrial-pharmacy-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33450/study-plan", label: "Chimica e tecnologia farmaceutiche (sede di Latina) - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33450", label: "Industrial pharmacy (Latina Campus) - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/pharmacy": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33451/study-plan", label: "Farmacia - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33451", label: "Pharmacy - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/primary-teacher-education": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/30040/study-plan", label: "Scienze della formazione primaria - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/30040", label: "Primary teacher education - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "sapienza/medicine-and-surgery-g-rieti": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/32925/study-plan", label: "Medicina e chirurgia \"G\" - Polo di Rieti – Rieti ASL Rieti - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/32925", label: "Medicine and Surgery \"G\" - Rieti Campus - ASL Rieti - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-ht": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33562/study-plan", label: "Medicina e chirurgia HT - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33562", label: "Medicine and Surgery HT - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-b": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33559/study-plan", label: "Medicina e chirurgia \"B\" - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33559", label: "Medicine and Surgery \"B\" - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-sant-andrea": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33567/study-plan", label: "Medicina e chirurgia - Roma Azienda Ospedaliera Sant'Andrea - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33567", label: "Medicine and Surgery - Roma Azienda Ospedaliera Sant'Andrea - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-c": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33560/study-plan", label: "Medicina e chirurgia \"C\" - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33560", label: "Medicine and Surgery \"C\" - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-d": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33561/study-plan", label: "Medicina e chirurgia \"D\" - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33561", label: "Medicine and Surgery \"D\" - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-a": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33452/study-plan", label: "Medicina e chirurgia \"A\" - Roma Azienda Policlinico Umberto I - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33452", label: "Medicine and Surgery \"A\" - Roma Azienda Policlinico Umberto I - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-f": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33454/study-plan", label: "Medicine and surgery - Medicina e chirurgia \"F\" - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33454", label: "Medicine and Surgery \"F\" - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/medicine-and-surgery-e-latina": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33453/study-plan", label: "Medicina e chirurgia \"E\" - Polo Pontino - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33453", label: "Medicine and Surgery \"E\" - Pontine Campus - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/dental-school": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33564/study-plan", label: "Odontoiatria e protesi dentaria - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33564", label: "Dental School - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/dentistry-and-dental-prosthodontics": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33563/study-plan", label: "Dentistry and Dental Prosthodontics - Odontoiatria e protesi dentaria - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33563", label: "Dentistry and Dental Prosthodontics - Sapienza course catalogue" },
    ],
    checkedOn: "24 December 2026",
  },
  "sapienza/law": {
    sources: [
      { url: "https://corsidilaurea.uniroma1.it/it/course/33465/study-plan", label: "Giurisprudenza - Percorso formativo 2026/2027 (Sapienza catalogo corsi)" },
      { url: "https://corsidilaurea.uniroma1.it/en/course/33465", label: "Law - Sapienza course catalogue" },
    ],
    checkedOn: "10 December 2026",
  },
  "erasmus/ibacs": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/international-bachelor-arts-and-culture-studies/programme-overview", label: "EUR - IBACS programme overview (course list per year and term)" },
      { url: "https://eur.osiris-student.nl/onderwijscatalogus/extern/cursus?taal=EN&cursuscode=CC1001&collegejaar=2026", label: "EUR Course Guide (OSIRIS) 2026-27 - course names and credits, one record per course code linked from the programme page" },
    ],
    checkedOn: "19 December 2026",
  },
  "erasmus/ibcom": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/international-bachelor-communication-and-media/programme-overview", label: "EUR - IBCoM programme overview (course list per year and term)" },
      { url: "https://eur.osiris-student.nl/onderwijscatalogus/extern/cursus?taal=EN&cursuscode=CM1015&collegejaar=2026", label: "EUR Course Guide (OSIRIS) 2026-27 - course names and credits, one record per course code linked from the programme page" },
    ],
    checkedOn: "19 December 2026",
  },
  "erasmus/ibeor": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/international-bachelor-econometrics-and-operations-research/programme-overview", label: "EUR - IBEOR programme overview, study schedule (indicative 2027-2028 curriculum)" },
    ],
    checkedOn: "19 December 2026",
  },
  "erasmus/international-bachelor-history": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/international-bachelor-history/programme-overview", label: "EUR - International Bachelor History programme overview (course list per year and term)" },
      { url: "https://eur.osiris-student.nl/onderwijscatalogus/extern/cursus?taal=EN&cursuscode=CH1101&collegejaar=2026", label: "EUR Course Guide (OSIRIS) 2026-27 - course names and credits, one record per course code linked from the programme page" },
    ],
    checkedOn: "19 December 2026",
  },
  "erasmus/international-bachelor-psychology": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/international-bachelor-psychology/programme-overview", label: "EUR - International Bachelor in Psychology programme overview (course list per period)" },
    ],
    checkedOn: "19 December 2026",
  },
  "erasmus/liberal-arts-and-sciences": {
    sources: [
      { url: "https://www.eur.nl/en/euc/media/2026-08-euc-course-catalogue-2026-2027-12-may-2026", label: "EUC Course Catalogue 2026-2027 (version 12 May 2026), PDF: programme of studies, curriculum overview, Academic Core and Capstone course entries" },
      { url: "https://www.eur.nl/en/euc/education/curriculum", label: "EUC - Curriculum overview" },
      { url: "https://www.eur.nl/en/bachelor/liberal-arts-and-sciences/programme-overview", label: "EUR - Liberal Arts and Sciences programme overview" },
    ],
    checkedOn: "19 December 2026",
  },
  "erasmus/management-of-international-social-challenges": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/management-international-social-challenges/programme-overview", label: "EUR - MISOC programme overview (courses per block with EC)" },
    ],
    checkedOn: "19 December 2026",
  },
  "erasmus/nanobiology": {
    sources: [
      { url: "https://studyguide.tudelft.nl/opleidingen/study-guide/educations/30401", label: "TU Delft Study Guide 2026-2027 – BSc Nanobiology (programme overview)" },
      { url: "https://filelist.tudelft.nl/TUDelft/Onderwijs/Opleidingen/Bachelor/Nanobiology/02._Opleiding/2026_NB_DEF_web_pag2.pdf", label: "TU Delft – Bachelor Nanobiology curriculum overview (PDF, Sept 2026)" },
      { url: "https://www.tudelft.nl/en/education/programmes/bachelors/nb/bsc-nanobiology/about-the-programme", label: "TU Delft – BSc Nanobiology, About the programme" },
      { url: "https://www.eur.nl/en/bachelor/nanobiology/programme-overview", label: "EUR - Nanobiology programme overview (joint degree with TU Delft)" },
    ],
    checkedOn: "24 December 2026",
  },
  "erasmus/double-bachelor-econometrics-and-economics": {
    sources: [
      { url: "https://www.eur.nl/en/bachelor/double-bachelor-bsc2-econometrics-and-economics/programme-overview", label: "EUR - Double bachelor BSc2 programme overview, study schedule (indicative 2027-2028 curriculum)" },
    ],
    checkedOn: "19 December 2026",
  },
};
