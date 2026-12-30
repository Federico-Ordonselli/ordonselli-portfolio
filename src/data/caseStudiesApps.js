// Approfondimenti IT/EN aggiunti il 21 dicembre 2026: app e siti.
// Fonti: overview dei singoli progetti (dicembre 2026) e README dei repository.
// `t` = testo bilingue; `fact`, `block` e `shot` evitano di ripetere la stessa struttura.
export const t = (it, en) => ({ it, en });
export const fact = (label, value) => ({ label, value });
export const block = (title, text) => ({ title, text });
export const shot = (src, width, height, alt, caption) => ({ src: `/projects/${src}.webp`, width, height, alt, caption });

const privateCode = t('Il codice è in un repository privato.', 'The code is in a private repository.');

export const appCaseStudies = [
  {
    slug: 'attestia',
    title: 'Attestia',
    eyebrow: t('FULL STACK · .NET 10 + ANGULAR + SQL SERVER', 'FULL STACK · .NET 10 + ANGULAR + SQL SERVER'),
    headline: t('Chi ha un attestato in scadenza, e quando.', 'Whose certificate is about to expire, and when.'),
    intro: t(
      'Attestia è un registro della formazione obbligatoria per un’azienda: raccoglie i corsi completati (sicurezza, privacy, antincendio), calcola la scadenza di ogni attestato e mostra all’ufficio HR chi è scaduto o sta per scadere. Ogni dipendente consulta solo il proprio storico.',
      'Attestia is a register of mandatory training for a company: it collects completed courses (safety, privacy, fire prevention), works out when each certificate expires and shows HR who has expired or is about to. Each employee can only see their own history.',
    ),
    facts: [
      fact(t('Applicazioni', 'Applications'), t('Back-office HR in Angular · portale dipendenti in ASP classic · API', 'HR back office in Angular · employee portal in classic ASP · API')),
      fact(t('Stack', 'Stack'), t('.NET 10 · Dapper · SQL Server 2022 · Angular 22 · Keycloak (SAML 2.0) · Docker', '.NET 10 · Dapper · SQL Server 2022 · Angular 22 · Keycloak (SAML 2.0) · Docker')),
      fact(t('Test', 'Tests'), t('209 xUnit su SQL Server reale · 25 Vitest · 4 e2e Playwright con login SAML e controlli axe', '209 xUnit on a real SQL Server · 25 Vitest · 4 Playwright e2e with SAML login and axe checks')),
      fact(t('Stato', 'Status'), t('Completo su Linux con CI verde · installazione IIS da collaudare su Windows', 'Complete on Linux with green CI · IIS installation still to be tested on Windows')),
    ],
    problem: t(
      'La formazione obbligatoria scade, e spesso se ne tiene traccia in un foglio di calcolo. Serve sapere chi deve rinnovare cosa, partendo anche dai dati esportati dalla piattaforma dei corsi, senza che un dipendente possa vedere quelli degli altri.',
      'Mandatory training expires, and it is often tracked in a spreadsheet. You need to know who has to renew what, also starting from data exported by the course platform, without employees being able to see each other’s records.',
    ),
    solution: t(
      'Un’API .NET parla con SQL Server solo tramite stored procedure. Il back-office Angular usa un client generato dal contratto OpenAPI. Il portale dei dipendenti è in ASP classic, per simulare un sistema aziendale già esistente. Un unico login SAML vale per entrambi.',
      'A .NET API talks to SQL Server only through stored procedures. The Angular back office uses a client generated from the OpenAPI contract. The employee portal is in classic ASP, to simulate a system the company already has. A single SAML login covers both.',
    ),
    features: [
      block(t('Riepilogo per reparto', 'Summary by department'), t('Attestati validi, in scadenza, scaduti e obbligatori mancanti, con il passaggio diretto alle scadenze del reparto.', 'Valid, expiring, expired and missing mandatory certificates, with a direct link to each department’s deadlines.')),
      block(t('Import XML in due passi', 'Two-step XML import'), t('Prima un’anteprima riga per riga con i motivi degli scarti, poi la conferma. Lo stesso file non si importa due volte.', 'First a row-by-row preview with the reasons for each rejection, then confirmation. The same file can’t be imported twice.')),
      block(t('Tre ruoli', 'Three roles'), t('Il dipendente vede i propri dati, l’HR tutto il registro, l’amministratore gestisce anche i corsi.', 'Employees see their own data, HR sees the whole register, admins also manage the courses.')),
      block(t('Storico completo', 'Full history'), t('I rinnovi non cancellano gli attestati precedenti e ogni modifica resta registrata in una tabella temporale.', 'Renewals don’t erase earlier certificates, and every change is kept in a temporal table.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('attestia/summary', 1360, 900, t('Riepilogo per reparto: 58 dipendenti, 217 attestati validi, 8 in scadenza, 20 scaduti e 10 obbligatori mancanti.', 'Summary by department: 58 employees, 217 valid certificates, 8 expiring, 20 expired and 10 missing mandatory ones.'), t('Riepilogo per reparto', 'Summary by department')),
      shot('attestia/employee', 1360, 900, t('Scheda di una dipendente fittizia con sei attestati, uno scaduto, uno in scadenza e uno superato da un rinnovo.', 'Record of a fictional employee with six certificates: one expired, one expiring and one superseded by a renewal.'), t('Storico di un dipendente', 'An employee’s history')),
      shot('attestia/import', 1360, 900, t('Anteprima di un import XML: una riga valida e una scartata perché la matricola non esiste.', 'Preview of an XML import: one valid row and one rejected because the employee number doesn’t exist.'), t('Anteprima dell’import XML', 'XML import preview')),
      shot('attestia/deadlines', 1360, 1337, t('Elenco delle scadenze entro 90 giorni con filtri per reparto, stato di ogni attestato ed esportazione XML.', 'List of deadlines within 90 days with department filters, each certificate’s status and an XML export.'), t('Scadenze', 'Deadlines')),
    ],
    screenshotNote: t('Schermate del back-office con dati di esempio: persone ed email sono inventate.', 'Back-office screenshots with sample data: people and email addresses are made up.'),
    decisions: [
      block(t('Un login, tre tecnologie', 'One login, three technologies'), t('ASP classic non sa validare SAML. Lo fa l’API, che poi emette un cookie firmato con HMAC-SHA256 che il portale verifica a sua volta.', 'Classic ASP can’t validate SAML. The API does it, then issues a cookie signed with HMAC-SHA256 that the portal verifies in turn.')),
      block(t('La stessa regola in due linguaggi', 'The same rule in two languages'), t('Lo stato di un attestato si calcola in T-SQL e in C#. Un test esegue gli stessi casi su entrambi, così non possono divergere.', 'A certificate’s status is computed in both T-SQL and C#. A test runs the same cases on both, so they can’t drift apart.')),
      block(t('Permessi minimi nel database', 'Minimal database permissions'), t('L’API può solo eseguire stored procedure, il portale una soltanto. Nessuno dei due legge direttamente le tabelle.', 'The API can only execute stored procedures, the portal just one of them. Neither reads the tables directly.')),
    ],
    limits: t(
      'È un progetto dimostrativo con dati fittizi, non un servizio in uso. Il portale ASP classic e l’installazione su IIS sono scritti e controllati staticamente, ma non ancora eseguiti su Windows. Non ci sono notifiche email né gestione dell’anagrafica dipendenti.',
      'It is a demonstration project with fictional data, not a service in use. The classic ASP portal and the IIS installation are written and statically checked, but have not yet been run on Windows. There are no email notifications and no employee management.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/attestia' },
  },
  {
    slug: 'livepoll',
    title: 'LivePoll',
    eyebrow: t('FULL STACK · ADONISJS + MONGODB + SOCKET.IO', 'FULL STACK · ADONISJS + MONGODB + SOCKET.IO'),
    headline: t('Il voto arriva su tutti gli schermi.', 'Every vote reaches every screen.'),
    intro: t(
      'LivePoll è un’app di sondaggi in tempo reale: crei una domanda, condividi il link e i risultati si aggiornano dal vivo su ogni schermo aperto. È volutamente piccola, per curare bene due cose: i voti simultanei e la riconnessione.',
      'LivePoll is a real-time polling app: you create a question, share the link and the results update live on every open screen. It is deliberately small, so two things could be done properly: simultaneous votes and reconnection.',
    ),
    facts: [
      fact(t('Applicazioni', 'Applications'), t('Pagina di voto pubblica · dashboard di chi crea · API', 'Public voting page · creator dashboard · API')),
      fact(t('Stack', 'Stack'), t('TypeScript · AdonisJS 6 · MongoDB 8 · Socket.io · React 19 · Redux Toolkit', 'TypeScript · AdonisJS 6 · MongoDB 8 · Socket.io · React 19 · Redux Toolkit')),
      fact(t('Test', 'Tests'), t('74 Japa su MongoDB reale · 57 Vitest · 7 e2e Playwright con axe', '74 Japa on a real MongoDB · 57 Vitest · 7 Playwright e2e with axe')),
      fact(t('Stato', 'Status'), t('Completo in locale e con Docker Compose · CI verde · non pubblicato online', 'Complete locally and with Docker Compose · green CI · not deployed online')),
    ],
    problem: t(
      'Se molte persone votano nello stesso istante, un contatore scritto in modo ingenuo perde voti o li conta due volte. E se la connessione cade, lo schermo resta fermo su numeri vecchi senza dirlo.',
      'When many people vote at the same moment, a naively written counter loses votes or counts them twice. And if the connection drops, the screen stays on old numbers without saying so.',
    ),
    solution: t(
      'Il voto è una normale richiesta HTTP, con validazione e codici di errore chiari. Solo dopo il salvataggio l’API avvisa via Socket.io chi sta guardando quel sondaggio. Tipi, limiti e nomi degli eventi stanno in un pacchetto condiviso tra API e sito.',
      'A vote is a normal HTTP request, with validation and clear error codes. Only after it is saved does the API notify everyone watching that poll over Socket.io. Types, limits and event names live in a package shared by the API and the site.',
    ),
    features: [
      block(t('Voto senza account', 'Voting without an account'), t('Chi ha il link vota una volta. Se il sondaggio lo permette, può spostare il voto.', 'Anyone with the link votes once. If the poll allows it, they can move their vote.')),
      block(t('Risultati dal vivo', 'Live results'), t('Conteggi, percentuali e numero di persone che stanno guardando si aggiornano senza ricaricare.', 'Counts, percentages and the number of people watching update without a reload.')),
      block(t('Chiusura immediata', 'Immediate closing'), t('Chi ha creato il sondaggio lo chiude dalla dashboard e tutti gli schermi passano in sola lettura.', 'The creator closes the poll from the dashboard and every screen switches to read-only.')),
      block(t('Accessibile', 'Accessible'), t('Si vota da tastiera, i risultati vengono annunciati agli screen reader e i contrasti sono verificati con axe.', 'You can vote by keyboard, results are announced to screen readers and contrast is checked with axe.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('livepoll/poll', 768, 748, t('Sondaggio “Where should the team offsite be?” aperto, con il voto su Berlin e i risultati di 24 voti.', 'The open poll “Where should the team offsite be?”, with a vote for Berlin and the results of 24 votes.'), t('Voto e risultati', 'Vote and results')),
      shot('livepoll/dashboard', 768, 258, t('Dashboard con un sondaggio aperto, 24 voti e i pulsanti per vederlo, copiarne il link e chiuderlo.', 'Dashboard with an open poll, 24 votes and buttons to view it, copy its link and close it.'), t('Dashboard di chi crea', 'Creator dashboard')),
    ],
    screenshotNote: t('Schermate dell’app in locale con dati di esempio. L’interfaccia è in inglese.', 'Screenshots of the app running locally with sample data.'),
    decisions: [
      block(t('Il doppio voto lo ferma il database', 'The database stops double votes'), t('Un indice unico su sondaggio e votante rifiuta il secondo voto anche se le due richieste arrivano insieme. I contatori cambiano solo con incrementi atomici.', 'A unique index on poll and voter rejects the second vote even if both requests arrive together. Counters only change through atomic increments.')),
      block(t('HTTP per scrivere, socket per leggere', 'HTTP to write, sockets to read'), t('Le regole restano in un punto solo e il canale in tempo reale serve solo ad avvisare.', 'The rules stay in one place, and the real-time channel is only there to notify.')),
      block(t('Il socket vive in Redux', 'The socket lives in Redux'), t('Un middleware entra nella stanza del sondaggio e, dopo una riconnessione, rientra e rilegge i dati. I componenti non lo toccano.', 'A middleware joins the poll’s room and, after a reconnection, rejoins it and re-reads the data. Components never touch it.')),
    ],
    limits: t(
      'Il voto anonimo si basa su un cookie: da un altro browser si può votare di nuovo. Stanze e limiti di richieste sono in memoria, quindi funziona con una sola istanza dell’API. Non c’è una demo online.',
      'Anonymous voting relies on a cookie: from another browser you can vote again. Rooms and rate limits are kept in memory, so it works with a single API instance. There is no online demo.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/livepoll' },
  },
  {
    slug: 'manabikai',
    title: 'Manabikai',
    eyebrow: t('SITO CLIENTE · ASTRO + SANITY', 'CLIENT SITE · ASTRO + SANITY'),
    headline: t('Un sito che la cliente aggiorna da sola.', 'A site the client updates on her own.'),
    intro: t(
      'Sito per Irene Mosca, pedagogista che offre tutoring, orientamento e percorsi sul metodo di studio. Presenta i servizi, porta al primo colloquio gratuito e si aggiorna da un pannello in italiano.',
      'A site for Irene Mosca, an educational consultant offering tutoring, guidance and study-method programmes. It presents her services, leads to a free first meeting and is updated from a dashboard in Italian.',
    ),
    facts: [
      fact(t('Cliente', 'Client'), t('Irene Mosca, pedagogista', 'Irene Mosca, educational consultant')),
      fact(t('Stack', 'Stack'), t('Astro 5 · Sanity · GROQ · Vercel', 'Astro 5 · Sanity · GROQ · Vercel')),
      fact(t('Contenuti', 'Content'), t('Testi, orari, foto e recapiti modificabili dalla cliente', 'Copy, opening hours, photos and contact details editable by the client')),
      fact(t('Stato', 'Status'), t('Online e indicizzato da novembre 2026 · dominio definitivo in arrivo', 'Live and indexed since November 2026 · final domain to come')),
    ],
    problem: t(
      'La cliente doveva spiegare un lavoro fatto di percorsi diversi, a studenti, adulti e famiglie, e far capire la differenza tra ripetizioni e tutoring. Il sito doveva restare facile da modificare senza chiamare uno sviluppatore.',
      'The client had to explain work made up of different programmes, for students, adults and families, and show how tutoring differs from private lessons. The site had to stay easy to edit without calling a developer.',
    ),
    solution: t(
      'Pagine statiche in Astro, con i testi letti da Sanity al momento della pubblicazione. Il pannello è dentro il sito, ha una scheda per ogni pagina e si apre con una guida “Come si usa”.',
      'Static Astro pages, with copy read from Sanity at build time. The dashboard is part of the site, has one record per page and opens with a “How to use it” guide.',
    ),
    features: [
      block(t('Servizi spiegati con calma', 'Services explained clearly'), t('Ogni ambito si apre e mostra i dettagli, così la pagina resta leggibile.', 'Each area opens to show its details, so the page stays readable.')),
      block(t('Contatto diretto', 'Direct contact'), t('Modulo che arriva via email e pulsante WhatsApp con un messaggio già scritto.', 'A form delivered by email and a WhatsApp button with a pre-written message.')),
      block(t('Pannello con guida', 'Dashboard with a guide'), t('La cliente cambia testi, orari per periodo e foto, scegliendo anche il ritaglio.', 'The client changes copy, seasonal opening hours and photos, and chooses how they are cropped.')),
      block(t('Strumenti e progetti', 'Tools and projects'), t('Pagine per i progetti svolti, i link utili e i questionari da compilare.', 'Pages for past projects, useful links and questionnaires to fill in.')),
    ],
    screenshots: [
      shot('manabikai/home', 1440, 900, t('Homepage del sito di Irene Mosca: titolo, presentazione, foto e pulsanti per prenotare un colloquio gratuito.', 'The homepage of Irene Mosca’s site: headline, introduction, photo and buttons to book a free meeting.'), t('Homepage', 'Homepage')),
      shot('manabikai/mobile', 720, 1558, t('La homepage su telefono.', 'The homepage on a phone.'), t('Da telefono', 'On a phone')),
      shot('manabikai/services', 1440, 900, t('Pagina dei servizi con la voce Consulenza pedagogica aperta e le altre richiuse.', 'The services page with Educational consulting open and the other items closed.'), t('Servizi', 'Services')),
    ],
    screenshotNote: t('Schermate del 21 dicembre 2026 dal sito online.', 'Screenshots taken on 21 December 2026 from the live site.'),
    decisions: [
      block(t('Tre proposte sullo stesso sito', 'Three proposals on the same site'), t('La cliente ha confrontato tre design con i suoi contenuti veri. Abbiamo poi unito le parti che funzionavano meglio.', 'The client compared three designs using her real content. We then combined the parts that worked best.')),
      block(t('Statico, quindi leggero', 'Static, so light'), t('Le pagine sono pronte prima che qualcuno le apra e i font sono ospitati sul sito.', 'Pages are ready before anyone opens them, and fonts are hosted on the site.')),
      block(t('Una scheda per pagina', 'One record per page'), t('Nel pannello la cliente ritrova le stesse pagine che vede online, senza doversi orientare tra contenuti astratti.', 'In the dashboard the client finds the same pages she sees online, instead of abstract content types.')),
    ],
    limits: t(
      'Essendo un sito statico, una modifica richiede una nuova pubblicazione per andare online. Non ci sono blog, area riservata né prenotazione con calendario. Il modulo si appoggia a un servizio esterno, FormSubmit.',
      'As the site is static, a change needs a new build to go live. There is no blog, private area or calendar booking. The form relies on an external service, FormSubmit.',
    ),
    links: { demo: 'https://irenemoscapedagogista.vercel.app' },
    demoLabel: t('Visita il sito', 'Visit the site'),
    demoNote: privateCode,
  },
  {
    slug: 'ordonselli-info',
    title: 'ordonselli.info',
    eyebrow: t('PORTFOLIO · NEXT.JS + REACT', 'PORTFOLIO · NEXT.JS + REACT'),
    headline: t('Il sito che stai guardando.', 'The site you are looking at.'),
    intro: t(
      'Questo portfolio raccoglie i miei progetti, le competenze e le certificazioni, in italiano e in inglese. Ogni progetto ha la sua pagina con schermate reali, scelte tecniche e limiti.',
      'This portfolio brings together my projects, skills and certifications, in Italian and English. Each project has its own page with real screenshots, technical decisions and limits.',
    ),
    facts: [
      fact(t('Contenuti', 'Content'), t('Progetti, competenze, servizi e certificazioni', 'Projects, skills, services and certifications')),
      fact(t('Stack', 'Stack'), t('Next.js 16 · React 19 · JavaScript · CSS scritto a mano · Vercel', 'Next.js 16 · React 19 · JavaScript · hand-written CSS · Vercel')),
      fact(t('Test', 'Tests'), t('Playwright su desktop e telefono', 'Playwright on desktop and mobile')),
      fact(t('Stato', 'Status'), t('Online dal 2026 e aggiornato con i progetti', 'Live since 2026 and updated with the projects')),
    ],
    problem: t(
      'La prima versione era una pagina unica costruita nel browser: i motori di ricerca vedevano solo l’inglese e i progetti avevano poche righe ciascuno. Serviva un sito leggibile da chi cerca uno sviluppatore e da chi vuole entrare nei dettagli.',
      'The first version was a single page built in the browser: search engines only saw English and each project had a few lines. It needed to work both for people looking for a developer and for those who want the details.',
    ),
    solution: t(
      'Il sito è passato da Vite a Next.js, che prepara ogni pagina sul server. L’italiano sta su / e l’inglese su /en. I testi sono in file di dati separati dai componenti: per aggiungere un progetto si scrivono i contenuti e si caricano le immagini.',
      'The site moved from Vite to Next.js, which prepares each page on the server. Italian lives on / and English on /en. Copy sits in data files separate from the components: adding a project means writing its content and uploading images.',
    ),
    features: [
      block(t('Una pagina per progetto', 'A page for each project'), t('Obiettivo, funzionamento, schermate, scelte e limiti, sempre nello stesso ordine.', 'Goal, how it works, screens, decisions and limits, always in the same order.')),
      block(t('Demo di interfacce', 'Interface demo'), t('Tre stili da provare in homepage, con un’anteprima per schermi piccoli.', 'Three styles to try on the homepage, with a small-screen preview.')),
      block(t('Due lingue vere', 'Two real languages'), t('Indirizzi, titoli e descrizioni distinti, collegati tra loro per i motori di ricerca.', 'Separate addresses, titles and descriptions, linked together for search engines.')),
      block(t('Certificazioni consultabili', 'Certificates you can open'), t('Anteprima della prima pagina e PDF completo senza lasciare il sito.', 'A first-page preview and the full PDF without leaving the site.')),
    ],
    screenshots: [
      shot('ordonselli-info/home', 1440, 900, t('Homepage di ordonselli.info con il titolo “Il tuo prossimo progetto, fatto bene” e la demo di interfacce.', 'The ordonselli.info homepage with its Italian headline and the interface demo.'), t('Homepage', 'Homepage')),
      shot('ordonselli-info/mobile', 720, 1558, t('La homepage di ordonselli.info su telefono.', 'The ordonselli.info homepage on a phone.'), t('Da telefono', 'On a phone')),
      shot('ordonselli-info/projects', 1440, 900, t('Pagina dei progetti con le schede e le anteprime.', 'The projects page with cards and previews.'), t('Tutti i progetti', 'All projects')),
    ],
    screenshotNote: t('Schermate del 21 dicembre 2026 dalla versione italiana.', 'Screenshots taken on 21 December 2026 from the Italian version.'),
    decisions: [
      block(t('Script autorizzati uno a uno', 'Scripts authorised one by one'), t('Ogni risposta contiene un codice monouso: il browser esegue solo gli script che lo riportano.', 'Every response carries a one-time code: the browser only runs scripts that include it.')),
      block(t('Nessuna libreria per le lingue', 'No language library'), t('Ogni testo ha le due versioni una accanto all’altra. Con due lingue è più semplice da controllare.', 'Each piece of text has its two versions side by side. With two languages this is easier to check.')),
      block(t('I vecchi link funzionano ancora', 'Old links still work'), t('Gli indirizzi della prima versione e quelli dei progetti rinominati portano alla pagina giusta.', 'Addresses from the first version and those of renamed projects lead to the right page.')),
    ],
    limits: t(
      'I contenuti si modificano nel codice, non da un pannello. Le pagine vengono preparate a ogni richiesta, perché il codice di sicurezza cambia ogni volta: costa qualcosa in più rispetto a un sito statico.',
      'Content is edited in the code, not from a dashboard. Pages are prepared on every request, because the security code changes each time: this costs a little more than a static site.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/ordonselli-portfolio' },
  },
];
