// Where each university's tuition and living-cost figures come from, shown under
// those figures on the university page. Keyed by university id (app/data/universities.ts).
//
// checkedOn is the day the figures on our page were compared with the source.
// When our figure is not written as-is on the source (converted currency, a weekly
// budget turned into a monthly one, a table total minus tuition), `figures` lists
// the numbers exactly as the source writes them and `note` says how ours is derived:
// scripts/uni-check/check.py then looks for `figures` instead of our own numbers.
// A university without an entry shows "source not yet documented".

export type CostSource = {
  url: string;
  label: string;       // text of the link
  checkedOn: string;   // "D Month YYYY"
  figures?: string[];  // numbers as written on the source, when ours is derived from them
  note?: string;       // how our figure is derived, shown to the reader
};

export type UniversityCostSources = {
  tuition?: CostSource[];
  livingCost?: CostSource[];
};

export const costSources: Record<string, UniversityCostSources> = {
  amsterdam: {
    tuition: [{ url: "https://www.uva.nl/asset/enrolment-provisions-2027-2028-en", label: "UvA Enrolment Provisions 2027-2028 (statutory tuition fees)", checkedOn: "13 December 2026" }],
    livingCost: [{ url: "https://www.uva.nl/en/programmes/bachelors/economics--business-economics/tuition-fee/tuition-fee.html", label: "Tuition fee - Bachelor's Economics and Business Economics - University of Amsterdam (living expenses)", checkedOn: "26 November 2026" }],
  },
  barcelona: {
    tuition: [{ url: "https://www.ub.edu/acad/matricula/decreto.pdf", label: "Decreto 96/2026, precios públicos universitarios de Catalunya 2026-2027 (PDF, Universitat de Barcelona)", checkedOn: "14 December 2026", figures: ["17,69", "3,54"], note: "€17.69 per credit; ours is 60 credits a year (€1,061.40), before other charges. The lowest income tier pays €3.54 per credit (80% less)." }],
  },
  bath: {
    tuition: [{ url: "https://www.bath.ac.uk/corporate-information/tuition-fees-for-undergraduate-students-starting-in-2027/", label: "Tuition fees for undergraduate students starting in 2027", checkedOn: "26 November 2026" }],
  },
  bern: {
    tuition: [{ url: "https://www.unibe.ch/studies/organizational_matters/renewal_of_semester_registration/fees/index_eng.html", label: "Tuition and Semester Fees - University of Bern", checkedOn: "14 December 2026", figures: ["850", "1,700"], note: "Regular fee CHF 850; students whose school-leaving qualification was obtained while living outside Switzerland or Liechtenstein pay CHF 1,700 on top (CHF 2,550). A CHF 34 semester fee is charged separately." }],
    livingCost: [{ url: "https://www.unibe.ch/studies/mobility/incoming/general_information/financial_matters/index_eng.html", label: "Financial matters - University of Bern (estimated monthly living expenses)", checkedOn: "14 December 2026" }],
  },
  bocconi: {
    tuition: [{ url: "https://www.unibocconi.it/it/entrare-bocconi/corsi-di-laurea-triennale-e-giurisprudenza/tasse-e-contributi", label: "Tasse e Contributi - Università Bocconi", checkedOn: "26 November 2026" }],
  },
  bochum: {
    tuition: [{ url: "https://studium.ruhr-uni-bochum.de/en/re-registration-and-social-contribution", label: "Re-registration and social contribution - Ruhr-Universität Bochum (winter semester 2026/2027)", checkedOn: "5 December 2026" }],
  },
  bologna: {
    tuition: [
      { url: "https://www.unibo.it/it/studiare/iscrizioni-tasse-e-altre-procedure/lauree-e-lauree-magistrali/tasse-e-contributi", label: "Tasse ed esenzioni: importi e scadenze, a.a. 2026/27 - Università di Bologna", checkedOn: "9 December 2026", note: "Everyone pays the fixed part (€157.04); the variable part depends on the course and on family income (ISEE)." },
      { url: "https://www.unibo.it/en/attachments/Tabellaimportimassimi2627.pdf", label: "Importo massimo di contributo onnicomprensivo A.A. 2026/2027 - Università di Bologna (PDF)", checkedOn: "9 December 2026", figures: ["157,04", "2.040,00", "2.805,00"], note: "Maximum contribution for first-cycle courses €2,040 (€2,550 or €2,805 for a few listed courses), on top of the €157.04 fixed part." },
    ],
  },
  bonn: {
    tuition: [{ url: "https://www.uni-bonn.de/de/studium/bewerbung-zulassung-und-einschreibung/kosten", label: "Kosten - Universität Bonn (Beitragszusammensetzung Wintersemester 2026/2027)", checkedOn: "26 November 2026" }],
    livingCost: [{ url: "https://www.uni-bonn.de/en/studying/international-students/costs-and-financing-for-international-students/costs-and-financing", label: "Costs and financing for international students - University of Bonn", checkedOn: "26 November 2026" }],
  },
  bristol: {
    tuition: [{ url: "https://www.bristol.ac.uk/study/undergraduate/2027/economics/bsc-economics/", label: "BSc Economics | Study at Bristol", checkedOn: "26 November 2026" }],
  },
  cambridge: {
    livingCost: [{ url: "https://www.undergraduate.study.cam.ac.uk/fees-funding/living-costs", label: "Living costs | Undergraduate Study", checkedOn: "26 November 2026" }],
  },
  cbs: {
    tuition: [{ url: "https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission", label: "Application and admission - bachelor | CBS - Copenhagen Business School", checkedOn: "26 November 2026" }],
  },
  ceu: {
    tuition: [{ url: "https://www.ceu.edu/academics/degrees/ba-culture-politics-society", label: "The BA in Culture, Politics and Society Degree at CEU", checkedOn: "26 November 2026" }],
  },
  cologne: {
    tuition: [{ url: "https://studsek.uni-koeln.de/studium/rueckmeldung__semesterbeitrag/uebersicht_semesterbeitraege_seit_dem_sommersemester_2015/index_ger.html", label: "Übersicht Semesterbeiträge - Universität zu Köln (Wintersemester 2026/27)", checkedOn: "1 December 2026" }],
    livingCost: [{ url: "https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/costs-financing", label: "Costs & Financing - University of Cologne", checkedOn: "1 December 2026" }],
  },
  complutense: {
    tuition: [{ url: "https://www.ucm.es/informacion/precios-de-grado", label: "Precios de Grado, curso 2026/2027 - Universidad Complutense de Madrid", checkedOn: "8 December 2026", figures: ["16,92", "20,68"], note: "Price per credit in first enrolment: €16.92 to €20.68 depending on the programme's level; ours is 60 credits a year (€1,015.20 to €1,240.80), before secretariat fees." }],
  },
  durham: {
    tuition: [{ url: "https://www.durham.ac.uk/business/courses/economics-l100/", label: "Economics L100 - Durham University", checkedOn: "26 November 2026" }],
  },
  "ecole-polytechnique": {
    tuition: [{ url: "https://programmes.polytechnique.edu/bachelor/frais-et-financement/frais-de-scolarite", label: "Bachelor of Science - Frais de scolarité du Bachelor of Science", checkedOn: "26 November 2026" }],
  },
  edinburgh: {
    livingCost: [{ url: "https://study.ed.ac.uk/programmes/undergraduate/57-computer-science", label: "Computer Science BSc (Hons) - Undergraduate programmes | The University of Edinburgh", checkedOn: "26 November 2026" }],
  },
  "ens-lyon": {
    tuition: [
      { url: "https://www.ens-lyon.fr/formation/inscription-scolarite/inscription-et-reinscription-au-cpes-sciences-et-societe", label: "Inscription et réinscription au CPES Sciences et Société (droits d'inscription 2026) - ENS de Lyon", checkedOn: "9 December 2026" },
      { url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2865", label: "Frais d'inscription à l'université publique, année 2026-2027 | Service Public", checkedOn: "9 December 2026", note: "Student life contribution (CVEC) for 2026-2027: €105, due from every student before enrolment." },
    ],
  },
  epfl: {
    tuition: [
      { url: "https://www.epfl.ch/education/studies/tuition-fee-other-fees/", label: "Tuition fee and other fees - EPFL", checkedOn: "13 December 2026", figures: ["730", "2190"], note: "Tuition per semester (CHF 730, or CHF 2190 for students it is tripled for) times two semesters; other compulsory fees not included." },
    ],
    livingCost: [
      { url: "https://www.epfl.ch/education/studies/en/financing-study/cost-of-living/", label: "Financing your studies, cost of living - EPFL", checkedOn: "13 December 2026", figures: ["2’107", "29’000"], note: "From EPFL's monthly budget total (CHF 2,107, without tuition) to its advice to plan CHF 29,000 a year (about CHF 2,420 a month)." },
    ],
  },
  erasmus: {
    tuition: [{ url: "https://www.eur.nl/en/education/practical-matters/registration/tuition-fee/tuition-fee-2027-2028", label: "Tuition fee 2027-2028 - Erasmus University Rotterdam", checkedOn: "26 November 2026" }],
    livingCost: [{ url: "https://www.eur.nl/en/education/practical-matters/orientation-arrival/costs-living", label: "Costs of living - Erasmus University Rotterdam", checkedOn: "26 November 2026" }],
  },
  "eth-zurich": {
    tuition: [{ url: "https://ethz.ch/students/en/studies/financial/tuition-fees.html", label: "Tuition fees – Student portal | ETH Zurich", checkedOn: "26 November 2026" }],
    livingCost: [
      { url: "https://ethz.ch/content/dam/ethz/main/education/finanzielles/files-en/cost-of-living.pdf", label: "Study and living costs for international students - ETH Zurich (PDF)", checkedOn: "14 December 2026", figures: ["22100"], note: "Lower figure of our range: ETH's CHF 22,100 a year in living costs, divided by 12." },
      { url: "https://www.students.uzh.ch/en/studentlife/finances.html", label: "Finances and Insurances - UZH for Students", checkedOn: "14 December 2026", figures: ["2200"], note: "Upper figure of our range: UZH's minimum of CHF 2,200 a month, which includes CHF 250 for tuition and materials." },
    ],
  },
  "fau-erlangen": {
    tuition: [
      { url: "https://www.fau.eu/2026/07/news/study/re-registering/", label: "Re-registering for winter semester 2026/2027 - FAU (semester fee)", checkedOn: "1 December 2026" },
      { url: "https://www.fau.eu/studying/international-students/application-and-enrollment-for-international-applicants/tuition-fees-for-students-from-non-eu-states/", label: "Tuition fees for students from non-EU states - FAU", checkedOn: "1 December 2026" },
    ],
  },
  freiburg: {
    tuition: [{ url: "https://uni-freiburg.de/studium/im-studium/semesterbeitrag-studiengebuehren/", label: "Semesterbeitrag und Studiengebühren - Universität Freiburg", checkedOn: "1 December 2026" }],
  },
  "fu-berlin": {
    tuition: [{ url: "https://www.fu-berlin.de/studium/studieren/studienorganisation/gebuehren/index.html", label: "Gebühren und Beiträge - Freie Universität Berlin (WiSe 2026/27 and SoSe 2027)", checkedOn: "26 November 2026" }],
  },
  geneva: {
    tuition: [{ url: "https://www.unige.ch/immatriculations/informations/taxes", label: "Taxes semestrielles - Université de Genève", checkedOn: "14 December 2026" }],
    livingCost: [{ url: "https://vie-de-campus.unige.ch/campus-life/daily-life/living-geneva", label: "Living in Geneva - Vie de campus, UNIGE (monthly estimate)", checkedOn: "14 December 2026", note: "The university's estimate, including CHF 100 a month for tuition fees." }],
  },
  glasgow: {
    tuition: [{ url: "https://www.gla.ac.uk/undergraduate/fees/intlfees/", label: "University of Glasgow - Undergraduate study - Tuition fees and funding - International students", checkedOn: "26 November 2026" }],
  },
  goettingen: {
    tuition: [{ url: "https://uni-goettingen.de/de/semesterbeitr%c3%a4ge/16833.html", label: "Semesterbeiträge - Universität Göttingen (Wintersemester 2026/2027)", checkedOn: "1 December 2026" }],
    livingCost: [{ url: "https://www.uni-goettingen.de/en/the+cost+of+living+in+g%C3%B6ttingen/513581.html", label: "The cost of living in Göttingen - University of Göttingen", checkedOn: "1 December 2026" }],
  },
  groningen: {
    tuition: [{ url: "https://www.rug.nl/bachelors/medicine/#programme", label: "Geneeskunde | Bacheloropleidingen | Rijksuniversiteit Groningen", checkedOn: "26 November 2026" }],
  },
  hamburg: {
    tuition: [{ url: "https://www.uni-hamburg.de/campuscenter/studienorganisation/studienverlauf/beitraege-gebuehren/semesterbeitrag.html", label: "Semesterbeitrag - Universität Hamburg (Wintersemester 2026/27)", checkedOn: "26 November 2026" }],
    livingCost: [{ url: "https://www.uni-hamburg.de/en/studium/campus-leben/finanzen.html", label: "Fees and funding - University of Hamburg", checkedOn: "26 November 2026", figures: ["400", "700", "500"], note: "Housing (ca. EUR 400–700 per month) plus living expenses (ca. EUR 500–700 per month), as listed by the university." }],
  },
  heidelberg: {
    tuition: [
      { url: "https://www.uni-heidelberg.de/de/studium/studienorganisation/beitraege-gebuehren", label: "Beiträge & Gebühren - Universität Heidelberg (Semesterbeitrag)", checkedOn: "26 November 2026" },
      { url: "https://www.uni-heidelberg.de/de/studium/studienorganisation/beitraege-gebuehren/studiengebuehren-fuer-internationale-studierende", label: "Studiengebühren für Internationale Studierende - Universität Heidelberg", checkedOn: "26 November 2026" },
    ],
    livingCost: [{ url: "https://www.uni-heidelberg.de/en/study/international-studies/study-in-heidelberg/financing-your-studies", label: "Financing your studies - Heidelberg University", checkedOn: "26 November 2026", note: "Minimum stated by the university (\"min. EUR 992 per month\")." }],
  },
  "humboldt-berlin": {
    tuition: [{ url: "https://www.hu-berlin.de/fileadmin/Dokumentenpool/Studium/Sonstiges/Semesterbeitraege_und_gebuehren_2026_WiSe.pdf", label: "Semesterbeiträge und -gebühren Wintersemester 2026/27 (PDF, Humboldt-Universität zu Berlin)", checkedOn: "19 December 2026", figures: ["50,00", "12,00", "85,00", "234,80", "381,80"], note: "No tuition fees; the semester fee is €381.80 in total: €50.00 administration, €12.00 student body, €85.00 Studierendenwerk and €234.80 Deutschlandsemesterticket." }],
  },
  imperial: {
    tuition: [{ url: "https://www.imperial.ac.uk/study/courses/undergraduate/computing-beng/", label: "Computing BEng | Study | Imperial College London", checkedOn: "26 November 2026" }],
  },
  "kit-karlsruhe": {
    tuition: [
      { url: "https://www.sle.kit.edu/english/imstudium/703.php", label: "Charges and Fees - KIT", checkedOn: "1 December 2026", figures: ["80", "92", "12", "1,500"], note: "Administrative charge (EUR 80), Studierendenwerk (EUR 92) and Students' Union (EUR 12), as listed by KIT." },
      { url: "https://www.intl.kit.edu/istudies/3363.php", label: "General and Tuition Fees - KIT International Students Office", checkedOn: "1 December 2026" },
    ],
    livingCost: [{ url: "https://www.studienstart.kit.edu/english/financing-part-time-job.php", label: "Financing & part-time job - Starting your studies at KIT", checkedOn: "1 December 2026" }],
  },
  "lmu-munich": {
    tuition: [{ url: "https://www.lmu.de/de/workspace-fuer-studierende/1x1-des-studiums/rueckmeldung/index.html", label: "Rückmeldung zum Wintersemester 2026/27 - LMU München", checkedOn: "26 November 2026" }],
    livingCost: [{ url: "https://www.lmu.de/en/workspace-for-students/international-student-guide/living-costs/", label: "Living costs - LMU Munich", checkedOn: "26 November 2026" }],
  },
  leiden: {
    tuition: [{ url: "https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/tuition-fee", label: "Tuition fee - Leiden University (statutory fee, academic year 2027-2028)", checkedOn: "10 December 2026" }],
  },
  lyon: {
    tuition: [{ url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2865", label: "Frais d'inscription à l'université publique, année 2026-2027 | Service Public", checkedOn: "8 December 2026", note: "National licence fee and student life contribution (CVEC), the same at every French public university." }],
  },
  maastricht: {
    tuition: [{ url: "https://www.maastrichtuniversity.nl/study/admission-enrolment/tuition-fees", label: "Tuition fees - Maastricht University (EU/EEA statutory fee 2027/28)", checkedOn: "26 November 2026" }],
    livingCost: [{ url: "https://www.maastrichtuniversity.nl/study/student-life/cost-studying-financial-assistance", label: "Cost of studying & financial assistance - Maastricht University (Nibud 2024 table)", checkedOn: "26 November 2026", figures: ["561", "272", "53", "67", "238", "60", "156", "55"], note: "Sum of the monthly items in the Nibud 2024 national student survey table shown by the university (a Netherlands average, not Maastricht-specific)." }],
  },
  mainz: {
    tuition: [{ url: "https://www.studium.uni-mainz.de/en/during-your-studies/organizing-your-studies/financial-matters/", label: "Financial matters - JGU Mainz (semester fee, winter semester 2026/27)", checkedOn: "1 December 2026" }],
    livingCost: [{ url: "https://www.studium.uni-mainz.de/en/starting-your-studies/starting-your-studies-as-an-international-student/degree-seeking/", label: "Starting your studies as an international student - JGU Mainz", checkedOn: "1 December 2026" }],
  },
  manchester: {
    tuition: [{ url: "https://www.manchester.ac.uk/study/undergraduate/courses/2027/00560/bsc-computer-science/course-details/", label: "BSc Computer Science - course details (2027 entry) | The University of Manchester", checkedOn: "26 November 2026" }],
  },
  muenster: {
    tuition: [{ url: "https://www.uni-muenster.de/studium/en/kosten/semesterbeitrag.html", label: "Semester fee - University of Münster (summer semester 2027)", checkedOn: "1 December 2026" }],
    livingCost: [{ url: "https://www.uni-muenster.de/international/en/studierende/general-information/cost-and-funding.html", label: "Cost and funding - University of Münster International Office", checkedOn: "1 December 2026" }],
  },
  nottingham: {
    tuition: [{ url: "https://www.nottingham.ac.uk/fees/tuitionfees/202728/undergraduate.aspx", label: "Undergraduate courses 2027/28 - The University of Nottingham", checkedOn: "26 November 2026" }],
  },
  "nova-lisbon": {
    tuition: [{ url: "https://www.novasbe.unl.pt/en/programs/bachelors/economics/fees", label: "Fees - Bachelor's in Economics, Nova SBE (EU fee written for 2025/2026; international students €7,500 per year)", checkedOn: "10 December 2026" }],
  },
  padua: {
    tuition: [{ url: "https://www.unipd.it/contribuzione-studentesca", label: "unipd.it", checkedOn: "26 November 2026" }],
  },
  "pantheon-sorbonne": {
    tuition: [{ url: "https://formations.pantheonsorbonne.fr/fr/catalogue-des-formations/licence-L/licence-economie-KBTDQ2ZO.html", label: "Licence Economie - Université Paris 1 Panthéon-Sorbonne", checkedOn: "26 November 2026" }],
  },
  "paris-saclay": {
    tuition: [{ url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2865", label: "Frais d'inscription à l'université publique, année 2026-2027 | Service Public", checkedOn: "9 December 2026", figures: ["178", "105"], note: "National licence fee (€178) plus the student life contribution, CVEC (€105), the same at every French public university." }],
  },
  polimi: {
    tuition: [{ url: "https://www.polimi.it/en/prospective-students/how-much-does-it-cost/laurea-laurea-magistrale-and-single-cycle-programmes", label: "Laurea, Laurea Magistrale and Single-cycle programmes - polimi", checkedOn: "26 November 2026" }],
  },
  polito: {
    tuition: [{ url: "https://www.polito.it/sites/default/files/2026-10/ENG_Regolamento%20L%20imma%2025_26%20+%20LM_LS.pdf", label: "polito.it (PDF)", checkedOn: "26 November 2026" }],
  },
  "pompeu-fabra": {
    tuition: [{ url: "https://www.upf.edu/en/web/graus/preus", label: "Tuition fees - Bachelor's degrees (UPF), first year 2026-2027", checkedOn: "7 December 2026", figures: ["1,202.32"], note: "The UPF price for EU citizens, first year 2026-2027; it includes registration and transcript charges, publications and academic forms, and student insurance." }],
  },
  porto: {
    tuition: [
      { url: "https://www.up.pt/portal/pt/estudar/licenciaturas-e-mestrados-integrados/funcionamento-e-propinas/", label: "Funcionamento e Propinas - Universidade do Porto (ano letivo 2026/2027)", checkedOn: "9 December 2026", figures: ["697,00"], note: "Indicative annual fee for national and EU students, plus €2 school insurance." },
      { url: "https://noticias.up.pt/2025/12/30/u-porto-abre-mais-de-700-vagas-para-estudantes-internacionais-em-2026-2027/", label: "U.Porto abre mais de 700 vagas para estudantes internacionais em 2026/2027 - Notícias U.Porto", checkedOn: "9 December 2026", figures: ["3.500", "16.500"], note: "International students: each faculty sets the fee, between €3,500 and €16,500 a year (FEP Economics: €3,500)." },
    ],
  },
  psl: {
    tuition: [{ url: "https://psl.eu/en/education/international-bachelor-science-ai", label: "International Bachelor of Science in AI | PSL", checkedOn: "26 November 2026" }],
  },
  radboud: {
    tuition: [
      { url: "https://www.ru.nl/en/students/studying/tuition-fees/tuition-fee-amounts", label: "Tuition fee amounts | Radboud University (statutory fee 2027-2028)", checkedOn: "13 December 2026" },
      { url: "https://www.ru.nl/en/education/bachelors/psychology/tuition", label: "Tuition, Bachelor Psychology | Radboud University (2027-2028)", checkedOn: "13 December 2026" },
      { url: "https://www.ru.nl/en/education/bachelors/artificial-intelligence/tuition", label: "Tuition, Bachelor Artificial Intelligence | Radboud University (2027-2028)", checkedOn: "13 December 2026", note: "Non-EU range: Psychology (lowest) to Artificial Intelligence (highest) of our two programmes. Radboud says these fees are still subject to change." },
    ],
    livingCost: [
      { url: "https://www.ru.nl/en/education/studying-at-radboud-university/finances/costs-and-expenses", label: "Student budget and expenses | Radboud University", checkedOn: "13 December 2026", figures: ["1,681", "1,720", "231"], note: "Radboud monthly total for EU/EEA students (€1,681 to €1,720, Nibud 2024 data) minus the €231 tuition included in it." },
    ],
  },
  "rwth-aachen": {
    livingCost: [{ url: "https://www.rwth-aachen.de/cms/root/studium/vor-dem-studium/internationale-studieninteressierte/organisation-des-studienaufenthaltes/internationale-studierende/~bqmo/kosten/?lidx=1", label: "Costs - RWTH Aachen University", checkedOn: "1 December 2026", note: "Minimum stated by the university (\"at least 1,100 euros per month\")." }],
  },
  sapienza: {
    tuition: [
      { url: "https://www.uniroma1.it/it/content/importi-ordinari-dei-contributi-di-iscrizione", label: "Importi ordinari dei contributi di iscrizione - Sapienza Università di Roma", checkedOn: "9 December 2026", figures: ["2.821", "2.924"], note: "Full contribution €2,821 or €2,924 depending on the faculty group, reduced according to ISEE." },
      { url: "https://www.uniroma1.it/it/pagina/infostud-immatricolazione", label: "Infostud: Immatricolazione - Sapienza Università di Roma", checkedOn: "9 December 2026", figures: ["140", "16"], note: "With ISEE up to €24,000 you pay only the regional tax (€140) and stamp duty (€16): €156." },
    ],
  },
  "sciences-po": {
    tuition: [{ url: "https://www.sciencespo.fr/students/en/fees-funding/tuition-fees/", label: "Tuition fees for Academic year 2026-2027 | Sciences Po Students", checkedOn: "26 November 2026" }],
  },
  semmelweis: {
    tuition: [{ url: "https://semmelweis.hu/admission/2025/04/16/fees-and-costs-of-the-application-and-enrollment-procedure-5/", label: "semmelweis.hu", checkedOn: "26 November 2026" }],
  },
  sorbonne: {
    tuition: [{ url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2865", label: "Frais d'inscription à l'université publique, année 2026-2027 | Service Public", checkedOn: "8 December 2026", figures: ["178", "105"], note: "National licence fee (€178) plus the student life contribution, CVEC (€105), the same at every French public university." }],
  },
  "st-andrews": {
    tuition: [{ url: "https://www.st-andrews.ac.uk/subjects/economics/economics-ma/", label: "Economics MA - Subjects - University of St Andrews", checkedOn: "26 November 2026" }],
  },
  strathclyde: {
    tuition: [{ url: "https://www.strath.ac.uk/courses/undergraduate/computersciencebsc/", label: "BSc Computer Science Degree Glasgow, UK | University of Strathclyde", checkedOn: "26 November 2026" }],
  },
  surrey: {
    tuition: [{ url: "https://www.surrey.ac.uk/fees-and-funding/tuition-fees/undergraduate-2027-entry", label: "Undergraduate course fees 2027 entry | University of Surrey", checkedOn: "26 November 2026" }],
  },
  tartu: {
    tuition: [{ url: "https://ut.ee/en/curriculum/business-administration", label: "Business Administration | University of Tartu", checkedOn: "26 November 2026" }],
  },
  "tu-berlin": {
    tuition: [{ url: "https://www.tu.berlin/en/studierendensekretariat/topics-a-z/semester-fees", label: "Semester Fees - TU Berlin", checkedOn: "26 November 2026" }],
  },
  "tu-delft": {
    tuition: [{ url: "https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/tuition-fee-finances", label: "Tuition Fee & Finances - TU Delft (statutory rate 2027/2028)", checkedOn: "10 December 2026" }],
  },
  "tu-dresden": {
    tuition: [{ url: "https://www.stura.tu-dresden.de/semesterbeitrag", label: "Semesterbeitrag und Rückmeldung | StuRa", checkedOn: "26 November 2026" }],
  },
  "tu-munich": {
    livingCost: [{ url: "https://www.tum.de/en/studies/fees", label: "Study fees and costs - TUM", checkedOn: "26 November 2026" }],
  },
  tue: {
    tuition: [
      { url: "https://www.tue.nl/en/education/become-a-tue-student/tuition-fees-and-other-study-costs/tuition-fee", label: "Tuition fee - TU/e (statutory fee)", checkedOn: "13 December 2026" },
    ],
    livingCost: [
      { url: "https://www.tue.nl/en/education/become-a-tue-student/tuition-fees-and-other-study-costs/", label: "Tuition fees and other study costs - TU/e (living expenses)", checkedOn: "13 December 2026", figures: ["10,000", "12,000"], note: "TU/e minimum yearly budget (€10,000 to €12,000) divided by 12." },
    ],
  },
  tuebingen: {
    tuition: [
      { url: "https://uni-tuebingen.de/studium/studienorganisation/beitraege-und-gebuehren/semesterbeitraege/", label: "Semesterbeiträge - Universität Tübingen (Wintersemester 2026/2027)", checkedOn: "26 November 2026" },
      { url: "https://uni-tuebingen.de/studium/studienorganisation/beitraege-und-gebuehren/studiengebuehren/studiengebuehren-fuer-internationale-studierende/", label: "Studiengebühren für Internationale Studierende - Universität Tübingen", checkedOn: "26 November 2026" },
    ],
  },
  twente: {
    tuition: [{ url: "https://www.utwente.nl/en/education/bachelor/tuition-fees/", label: "Tuition fees bachelor's - University of Twente (statutory fee 2027-2028)", checkedOn: "12 December 2026" }],
  },
  uab: {
    tuition: [{ url: "https://www.uab.cat/web/estudiar/grau/matricula/preus-dels-estudis-1345662202708.html", label: "Preus dels estudis - Universitat Autònoma de Barcelona (graus, curs 2026-2027)", checkedOn: "8 December 2026", figures: ["17,69"], note: "€17.69 per credit; ours is 60 credits a year (€1,061.40), before other charges such as academic record management." }],
  },
  uam: {
    tuition: [{ url: "https://www.uam.es/uam/media/doc/1606853272016/precios-por-credito-en-grados.pdf", label: "Precios por crédito para estudios de grado - UAM (PDF, April 2026)", checkedOn: "8 December 2026", figures: ["16,92", "20,68"], note: "Price per credit in first enrolment: €16.92 to €20.68 depending on the programme's level; ours is 60 credits a year (€1,015.20 to €1,240.80)." }],
    livingCost: [{ url: "https://www.uam.es/uam/en/internacional/estudiantes/alojamiento", label: "Alojamiento - Universidad Autónoma de Madrid (gasto mensual de un estudiante)", checkedOn: "8 December 2026", note: "The UAM estimate: €800–€1,200 a month on a tight budget, €1,200–€1,600 or more depending on housing and lifestyle." }],
  },
  uc3m: {
    tuition: [{ url: "https://www.uc3m.es/grado/admision/solicitud/matricula/precios-matricula", label: "Precios de matrícula en titulaciones de Grado del curso 2026/27 - UC3M", checkedOn: "8 December 2026", figures: ["1.015,20", "1.240,80"], note: "Total for a 60-credit year in first enrolment, rounded; administrative fees are added on top." }],
    livingCost: [{ url: "https://www.uc3m.es/living-madrid/need-know/social-cost-life", label: "Social cost life - Living in Madrid | UC3M", checkedOn: "8 December 2026" }],
  },
  unil: {
    livingCost: [
      { url: "https://www.epfl.ch/education/studies/en/financing-study/cost-of-living/", label: "Cost of living in Lausanne - EPFL", checkedOn: "13 December 2026", figures: ["2’107", "29’000"], note: "EPFL's student budget for Lausanne, the same city: from its monthly total (CHF 2,107, without tuition) to CHF 29,000 a year (about CHF 2,420 a month)." },
    ],
  },
  "vu-amsterdam": {
    tuition: [{ url: "https://vu.nl/en/education/more-about/tuition-fee-rates-bachelor-s-programmes", label: "Tuition fee rates Bachelor's programmes - VU Amsterdam (statutory fee 2027-2028)", checkedOn: "12 December 2026" }],
  },
  vub: {
    tuition: [{ url: "https://www.vub.be/sites/default/files/2026-05/2025_Studiegeld_tarieven_EER_2627_ENG.pdf", label: "vub.be (PDF)", checkedOn: "26 November 2026" }],
  },
  wageningen: {
    tuition: [{ url: "https://www.wur.nl/en/education/bachelor/study-expenses-bachelors/tuition-fees-and-study-finances", label: "Tuition fees and study finances bachelor | WUR", checkedOn: "26 November 2026" }],
  },
  utrecht: {
    livingCost: [{ url: "https://www.uu.nl/en/education/welcome-to-utrecht/prepare-your-stay/cost-of-living", label: "Cost of living - Utrecht University", checkedOn: "14 December 2026", note: "Living expenses only, tuition not included." }],
  },
  uzh: {
    tuition: [{ url: "https://www.uzh.ch/en/studies/application/fees.html", label: "Fees and Contributions - University of Zurich", checkedOn: "14 December 2026", figures: ["720", "500", "59"], note: "Tuition CHF 720 plus CHF 59 compulsory contributions (CHF 779); foreign bachelor students pay a CHF 500 surcharge (CHF 1,279)." }],
    livingCost: [
      { url: "https://ethz.ch/content/dam/ethz/main/education/finanzielles/files-en/cost-of-living.pdf", label: "Study and living costs for international students - ETH Zurich (PDF)", checkedOn: "14 December 2026", figures: ["22100"], note: "Lower figure of our range: ETH's CHF 22,100 a year in living costs, divided by 12." },
      { url: "https://www.students.uzh.ch/en/studentlife/finances.html", label: "Finances and Insurances - UZH for Students", checkedOn: "14 December 2026", figures: ["2200"], note: "Upper figure of our range: UZH's minimum of CHF 2,200 a month, which includes CHF 250 for tuition and materials." },
    ],
  },
  wuerzburg: {
    tuition: [{ url: "https://www.uni-wuerzburg.de/en/studying-at-jmu/studienangelegenheiten/beitraegeundgebuehren/", label: "Semester fees - University of Würzburg (from winter semester 2026/27)", checkedOn: "5 December 2026" }],
    livingCost: [{ url: "https://www.uni-wuerzburg.de/en/international/studying-in-wuerzburg/degree-programmes/before-arrival/costs-and-financing/", label: "Costs and Financing - University of Würzburg (degree-seeking international students)", checkedOn: "5 December 2026" }],
  },
  "ku-leuven": {
    tuition: [{ url: "https://www.kuleuven.be/onderwijs/student/studiegelden/tarieven/tarieven26-27", label: "Tarieven 2026-2027 - KU Leuven", checkedOn: "16 December 2026" }],
  },
  ghent: {
    tuition: [{ url: "https://www.ugent.be/student/nl/administratie/studiegeld/studiegeldbacheloropleiding-schakel-envoorbereidingsprogramma.htm/ba-schak-voorb-2627.htm", label: "Studiegeld bacheloropleiding 2026-2027 - Universiteit Gent", checkedOn: "16 December 2026" }],
  },
  uclouvain: {
    tuition: [{ url: "https://www.uclouvain.be/fr/inscriptions/montant-droits-inscription", label: "Montant des droits d'inscription 2026-2027 - UCLouvain", checkedOn: "16 December 2026" }],
  },
  vienna: {
    tuition: [{ url: "https://studieren.univie.ac.at/studieren-und-lernen/finanzielles/studien-/oeh-beitrag/hoehe-des-studien-/oeh-beitrags", label: "Höhe des Studien-/ÖH-Beitrags - Universität Wien", checkedOn: "16 December 2026", figures: ["26,20", "752,92"], note: "Per semester: the students' union fee alone (EUR 26.20) for EU/EEA students within the free period, and the union fee plus tuition (EUR 752.92) for non-EU students, rounded." }],
  },
  basel: {
    tuition: [{ url: "https://www.unibas.ch/en/Studies/Before-My-Studies/Application-Admission/Tuition-Fees-.html", label: "Tuition Fees - University of Basel", checkedOn: "16 December 2026", figures: ["850"], note: "CHF 850 per semester, as published by the university." }],
  },
};
