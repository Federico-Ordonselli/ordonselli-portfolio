// Approfondimenti IT/EN aggiunti il 21 dicembre 2026: app, siti, giochi e strumenti.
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
    slug: 'time-to-fight',
    title: 'Time to Fight',
    eyebrow: t('GIOCO · GODOT 4.7 + GDSCRIPT', 'GAME · GODOT 4.7 + GDSCRIPT'),
    headline: t('Un picchiaduro appesi alla parete.', 'A fighting game on a climbing wall.'),
    intro: t(
      'Time to Fight è un picchiaduro locale ambientato in una palestra d’arrampicata. Si combatte appesi agli appigli, gestendo stamina, corda e magnesite: chi consuma tutta la corda resta senza protezione e cade al primo colpo.',
      'Time to Fight is a local fighting game set in a climbing gym. You fight while hanging from holds, managing stamina, rope and chalk: use up all your rope and you have no protection left, so the first hit makes you fall.',
    ),
    facts: [
      fact(t('Giocatori', 'Players'), t('Da 1 a 4 in locale · CPU a tre livelli · allenamento', '1 to 4 locally · three CPU levels · training mode')),
      fact(t('Stack', 'Stack'), t('Godot 4.7 · GDScript · Blender e Python per modelli e suoni', 'Godot 4.7 · GDScript · Blender and Python for models and sounds')),
      fact(t('Test', 'Tests'), t('480 test automatici senza interfaccia grafica', '480 automated headless tests')),
      fact(t('Stato', 'Status'), t('Versione 1.5.0 giocabile · manca il playtest con altre persone', 'Version 1.5.0, playable · still needs playtesting with other people')),
    ],
    problem: t(
      'Volevo unire due cose: il ritmo di un picchiaduro e la fatica dell’arrampicata, dove ogni movimento costa. Serviva anche una base abbastanza precisa da rivedere una partita istante per istante e capire perché un colpo è andato a segno.',
      'I wanted to combine two things: the rhythm of a fighting game and the effort of climbing, where every move costs something. It also needed a base precise enough to replay a match instant by instant and see why a hit landed.',
    ),
    solution: t(
      'La simulazione è separata dalla grafica e usa solo numeri interi, 60 passi al secondo: gli stessi comandi danno sempre lo stesso risultato. Ogni partita si salva come elenco di comandi e il replay la rigioca, segnalando il punto esatto se qualcosa diverge.',
      'The simulation is separate from the graphics and uses only integers, 60 steps per second: the same inputs always give the same result. Each match is saved as a list of inputs and the replay plays it again, flagging the exact point if anything diverges.',
    ),
    features: [
      block(t('Quattro personaggi', 'Four characters'), t('Forte, Agile, Boulderista e Veterano, ognuno con risorse diverse e una mossa unica.', 'Forte, Agile, Boulderista and Veterano, each with different resources and a unique move.')),
      block(t('Combattimento tecnico', 'Technical combat'), t('Mosse speciali a mezzaluna, versioni potenziate con la magnesite, parata e danni a percentuale.', 'Quarter-circle special moves, stronger versions powered by chalk, parries and percentage-based damage.')),
      block(t('Pareti generate', 'Generated walls'), t('Verticale, placca, strapiombo e tetto. Il generatore controlla che ogni personaggio possa raggiungere gli appigli.', 'Vertical, slab, overhang and roof. The generator checks that every character can reach the holds.')),
      block(t('Replay e analisi', 'Replay and analysis'), t('Avanti e indietro di un passo, comandi a schermo e una barra che mostra i tempi di ogni mossa.', 'Step forwards and backwards, inputs on screen and a bar showing the timing of every move.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('time-to-fight/replay', 1440, 810, t('Replay in pausa al passo 125: Forte contro Agile sulla parete, con i comandi ai lati e la barra dei tempi in basso.', 'Replay paused at step 125: Forte against Agile on the wall, with inputs at the sides and the timing bar at the bottom.'), t('Replay con analisi delle mosse', 'Replay with move analysis')),
      shot('time-to-fight/match', 1440, 810, t('Partita sul tetto tra Boulderista e Veterano, con danni, stamina, corda e magnesite di ciascuno.', 'A roof match between Boulderista and Veterano, showing each one’s damage, stamina, rope and chalk.'), t('Una partita sul tetto', 'A match on the roof')),
      shot('time-to-fight/parry', 1440, 810, t('Il momento di una parata riuscita: lo schermo si schiarisce e compare la scritta Parry.', 'A successful parry: the screen flashes and the word Parry appears.'), t('Parata', 'Parry')),
      shot('time-to-fight/characters', 1440, 810, t('I quattro personaggi low-poly affiancati: Forte, Agile, Boulderista e Veterano.', 'The four low-poly characters side by side: Forte, Agile, Boulderista and Veterano.'), t('I quattro personaggi', 'The four characters')),
      shot('time-to-fight/menu', 1440, 810, t('Menu principale di Time to Fight.', 'Time to Fight main menu.'), t('Menu', 'Menu')),
    ],
    screenshotNote: t('Schermate prese dal gioco durante lo sviluppo, tra novembre e dicembre 2026.', 'Screenshots taken from the game during development, between November and December 2026.'),
    decisions: [
      block(t('Solo numeri interi', 'Integers only'), t('Niente decimali né fisica del motore nella simulazione: è ciò che rende i replay ripetibili e controllabili.', 'No decimals and no engine physics in the simulation: that is what makes replays repeatable and verifiable.')),
      block(t('Bilanciamento in un file', 'Balance in one file'), t('I personaggi sono dati, non codice. Cambiare un valore non richiede di toccare la logica.', 'Characters are data, not code. Changing a value doesn’t mean touching the logic.')),
      block(t('Giocabile da riga di comando', 'Playable from the command line'), t('Un agente AI può giocare partite con comandi scritti. Da qui sono arrivate misure di bilanciamento e bug dei comandi.', 'An AI agent can play matches with written commands. That produced balance measurements and exposed input bugs.')),
    ],
    limits: t(
      'I valori di bilanciamento sono ancora provvisori: nelle prove tra CPU, Agile e Boulderista vincono troppo. Quasi tutto ciò che è venuto dopo le prime fasi aspetta un test con persone vere. Non c’è gioco online.',
      'Balance values are still provisional: in CPU matches, Agile and Boulderista win too often. Almost everything added after the first stages is waiting for a test with real people. There is no online play.',
    ),
    links: {},
    codeNote: privateCode,
  },
  {
    slug: 'chi-porta',
    title: 'Chi porta?',
    eyebrow: t('APP MOBILE · FLUTTER + FIREBASE', 'MOBILE APP · FLUTTER + FIREBASE'),
    headline: t('La cena è sabato. E il dolce?', 'Dinner is on Saturday. Who’s bringing dessert?'),
    intro: t(
      'Chi porta? serve a organizzare cene tra amici e dividersi le cose da portare. Chi organizza crea la cena e la lista, invita con un codice o un link, e gli altri rispondono e si prenotano. Tutti vedono in tempo reale cosa manca.',
      'Chi porta? (“Who’s bringing it?”) is for organising dinners with friends and splitting what to bring. The host creates the dinner and the list, invites people with a code or link, and the others reply and claim items. Everyone sees in real time what is still missing.',
    ),
    facts: [
      fact(t('Piattaforme', 'Platforms'), t('Flutter: Android e web provati, iOS da compilare', 'Flutter: Android and web tested, iOS still to be built')),
      fact(t('Stack', 'Stack'), t('Flutter · Riverpod · Firebase Auth, Firestore, Storage · Cloud Functions in TypeScript', 'Flutter · Riverpod · Firebase Auth, Firestore, Storage · Cloud Functions in TypeScript')),
      fact(t('Test', 'Tests'), t('74 Flutter · 37 unitari TypeScript · 39 sulle regole di sicurezza · 14 di integrazione', '74 Flutter · 37 TypeScript unit · 39 on security rules · 14 integration')),
      fact(t('Stato', 'Status'), t('Prima versione completa sugli emulatori Firebase', 'First version complete on the Firebase emulators')),
    ],
    problem: t(
      'Nelle chat di gruppo si perde chi viene, chi porta cosa e cosa manca ancora. Finisce che arrivano tre bottiglie di vino e nessun dolce.',
      'In group chats you lose track of who is coming, who is bringing what and what is still missing. You end up with three bottles of wine and no dessert.',
    ),
    solution: t(
      'L’app legge i dati in tempo reale da Firestore. Creare una cena, entrare con un invito e rigenerare il codice passano invece da funzioni sul server: il telefono non può aggiungersi da solo a una cena né cambiarsi ruolo.',
      'The app reads data from Firestore in real time. Creating a dinner, joining by invitation and regenerating the code go through server functions instead: a phone can’t add itself to a dinner or change its own role.',
    ),
    features: [
      block(t('Inviti con codice', 'Invitations by code'), t('Un codice breve o un link. Se rigenerato, quello vecchio smette di funzionare.', 'A short code or a link. Regenerate it and the old one stops working.')),
      block(t('Ci sono, forse, non vengo', 'I’m in, maybe, can’t make it'), t('La risposta comprende una nota su allergie e preferenze, visibile solo ai partecipanti.', 'Replies can include a note on allergies and preferences, visible only to participants.')),
      block(t('Chi porta cosa', 'Who brings what'), t('Ogni elemento ha quantità e stato. Si prende con «Lo porto io» e si filtra tra da assegnare, miei e pronti.', 'Every item has a quantity and status. Claim it with “I’ll bring it” and filter by unassigned, mine and ready.')),
      block(t('Avvisi utili', 'Useful alerts'), t('Notifiche previste per un elemento assegnato, un cambio di data o luogo e una cena annullata.', 'Notifications are planned for an item being claimed, a change of date or place, and a cancelled dinner.')),
    ],
    shotLayout: 'phones',
    screenshots: [
      shot('chi-porta/dinner', 720, 1558, t('Pagina di “Pizzata di sabato”: data, luogo, organizzatrice, risposta Ci sono e inizio della lista.', 'The “Saturday pizza night” page: date, place, host, the I’m in reply and the start of the list.'), t('La cena', 'The dinner')),
      shot('chi-porta/items', 720, 1558, t('Lista delle cose da portare con 5 elementi da assegnare, tra cui birre e vino rosso, e il pulsante Lo porto io.', 'The list of things to bring with 5 unassigned items, including beer and red wine, and the I’ll bring it button.'), t('Chi porta cosa', 'Who brings what')),
      shot('chi-porta/dinners', 720, 1558, t('Elenco delle cene in programma con la pizzata del 26 dicembre.', 'The list of upcoming dinners with the pizza night on 26 December.'), t('Le mie cene', 'My dinners')),
    ],
    screenshotNote: t('Schermate del 21 dicembre 2026 dalla versione web sugli emulatori Firebase, con dati di esempio. L’interfaccia è in italiano.', 'Screenshots taken on 21 December 2026 from the web build on the Firebase emulators, with sample data. The interface is in Italian.'),
    decisions: [
      block(t('Vince uno solo', 'Only one person wins'), t('Se due persone prendono lo stesso elemento, la regola del database accetta la prima. L’altra legge che se ne occupa già qualcuno.', 'If two people claim the same item, the database rule accepts the first. The other is told someone is already taking care of it.')),
      block(t('Regole provate come codice', 'Rules tested like code'), t('Chi può leggere e modificare cosa è scritto nelle Security Rules e coperto da 39 test sull’emulatore.', 'Who can read and change what is written in the Security Rules and covered by 39 tests on the emulator.')),
      block(t('Niente falso “salvato”', 'No false “saved”'), t('Senza rete l’app dice che la modifica è in attesa, oppure che l’azione non è riuscita.', 'Without a connection, the app says the change is pending or that the action failed.')),
    ],
    limits: t(
      'Non è pubblicata: manca un progetto Firebase reale, quindi notifiche push e link di invito non sono ancora verificati su telefoni veri. Restano fuori per scelta chat, pagamenti e divisione delle spese.',
      'It is not published: there is no real Firebase project yet, so push notifications and invitation links haven’t been verified on real phones. Chat, payments and expense splitting are left out by choice.',
    ),
    links: {},
    codeNote: privateCode,
  },
  {
    slug: 'gymcard',
    title: 'GymCard',
    eyebrow: t('APP MOBILE · FLUTTER', 'MOBILE APP · FLUTTER'),
    headline: t('La scheda in tasca, il recupero sotto controllo.', 'Your plan in your pocket, your rest under control.'),
    intro: t(
      'GymCard è un’app per allenarsi in palestra: catalogo di esercizi, schede personali, sessione con timer di recupero e storico. Funziona anche senza rete, non chiede un account e non raccoglie dati.',
      'GymCard is an app for gym training: an exercise catalogue, personal plans, a session with a rest timer and a history. It also works offline, needs no account and collects no data.',
    ),
    facts: [
      fact(t('Piattaforme', 'Platforms'), t('Android e Linux provati · iOS da verificare su un Mac', 'Android and Linux tested · iOS to be checked on a Mac')),
      fact(t('Stack', 'Stack'), t('Flutter · Bloc · Dio · Hive · notifiche native', 'Flutter · Bloc · Dio · Hive · native notifications')),
      fact(t('Dati', 'Data'), t('Esercizi dall’API pubblica wger · schede e storico sul telefono', 'Exercises from the public wger API · plans and history on the phone')),
      fact(t('Stato', 'Status'), t('Tutte le funzioni previste completate · non pubblicata', 'All planned features complete · not published')),
    ],
    problem: t(
      'In palestra il telefono si blocca, la rete va e viene e l’app può chiudersi a metà allenamento. Il timer deve suonare lo stesso e le serie già fatte non devono sparire.',
      'At the gym the phone locks, the connection comes and goes and the app may close halfway through a workout. The timer still has to ring, and the sets you have done must not disappear.',
    ),
    solution: t(
      'Ogni serie si salva subito in una bozza sul telefono: se l’app si chiude, al riavvio chiede se riprendere. Il timer ricorda l’orario di fine, non i secondi trascorsi, e su Android la notifica è programmata dal sistema.',
      'Each set is saved straight away to a draft on the phone: if the app closes, it asks whether to resume when reopened. The timer remembers the end time rather than the seconds elapsed, and on Android the notification is scheduled by the system.',
    ),
    features: [
      block(t('Catalogo esercizi', 'Exercise catalogue'), t('Ricerca e filtri per muscoli e attrezzi. Le pagine già viste restano disponibili senza rete.', 'Search and filters by muscle and equipment. Pages you have already seen stay available offline.')),
      block(t('Schede personali', 'Personal plans'), t('Giorni, esercizi da riordinare trascinandoli, serie, ripetizioni e pesi con i decimali.', 'Days, exercises you reorder by dragging, sets, reps and weights with decimals.')),
      block(t('Sessione attiva', 'Active session'), t('Ripetizioni e peso effettivi per ogni serie, recupero con +15 secondi o salta.', 'Actual reps and weight for each set, and a rest timer you can extend by 15 seconds or skip.')),
      block(t('Storico', 'History'), t('Gli allenamenti fatti non cambiano se poi modifichi o elimini la scheda.', 'Completed workouts don’t change if you later edit or delete the plan.')),
    ],
    shotLayout: 'phones',
    screenshots: [
      shot('gymcard/session', 720, 1600, t('Allenamento Forza, giorno A: timer di recupero di 60 secondi e tre serie di panca piana con manubri.', 'Strength workout, day A: a 60-second rest timer and three sets of dumbbell bench press.'), t('Sessione e recupero', 'Session and rest')),
      shot('gymcard/catalog', 720, 1600, t('Catalogo con ricerca, filtri per categoria e attrezzi ed elenco di esercizi.', 'Catalogue with search, category and equipment filters and a list of exercises.'), t('Catalogo esercizi', 'Exercise catalogue')),
      shot('gymcard/history', 720, 1600, t('Storico con un allenamento completato e il volume totale di 100 kg.', 'History with one completed workout and a total volume of 100 kg.'), t('Storico', 'History')),
    ],
    screenshotNote: t('Schermate del 9 novembre 2026 da un emulatore Android. L’interfaccia è in italiano.', 'Screenshots taken on 9 November 2026 on an Android emulator. The interface is in Italian.'),
    decisions: [
      block(t('Prima si salva, poi si cancella', 'Save first, delete later'), t('L’allenamento finito viene scritto nello storico prima di eliminare la bozza. Un’interruzione in mezzo non crea buchi né doppioni.', 'A finished workout is written to the history before the draft is deleted. An interruption in between leaves neither gaps nor duplicates.')),
      block(t('Permessi solo quando servono', 'Permissions only when needed'), t('Le notifiche si chiedono al primo recupero. Se le rifiuti, l’allenamento funziona lo stesso.', 'Notification permission is requested at the first rest. If you refuse, the workout still works.')),
      block(t('Cache con un limite', 'A cache with a limit'), t('Restano sul telefono al massimo 200 pagine del catalogo. Le meno usate vengono eliminate per prime.', 'At most 200 catalogue pages stay on the phone. The least used are removed first.')),
    ],
    limits: t(
      'Non c’è sincronizzazione tra dispositivi e l’app non è negli store. Molti esercizi non hanno una traduzione italiana su wger e restano in inglese. Su Linux il timer funziona solo dentro l’app.',
      'There is no sync between devices and the app isn’t in the stores. Many exercises have no Italian translation on wger and stay in English. On Linux the timer only works inside the app.',
    ),
    links: {},
    codeNote: t('Il codice non è pubblico.', 'The code is not public.'),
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
    slug: 'qrinventory',
    title: 'qrinventory',
    eyebrow: t('SELF-HOSTED · FASTAPI + SQLITE', 'SELF-HOSTED · FASTAPI + SQLITE'),
    headline: t('Inquadri la scatola, sai cosa c’è dentro.', 'Scan the box, see what’s inside.'),
    intro: t(
      'QR Inventory è un inventario di casa: ogni oggetto e ogni contenitore ha un’etichetta QR da stampare. La inquadri con il telefono e apri la sua scheda per prenderlo, spostarlo o rimetterlo a posto.',
      'QR Inventory is a home inventory: every item and container has a printable QR label. Scan it with your phone to open its page and take it out, move it or put it back.',
    ),
    facts: [
      fact(t('Uso', 'Use'), t('Web app dal telefono, solo sul Wi-Fi di casa', 'Web app on the phone, only on the home Wi-Fi')),
      fact(t('Stack', 'Stack'), t('Python · FastAPI · SQLModel · SQLite · JavaScript senza framework', 'Python · FastAPI · SQLModel · SQLite · JavaScript with no framework')),
      fact(t('Infrastruttura', 'Infrastructure'), t('Docker Compose · Caddy · Let’s Encrypt · CI con pytest e ruff', 'Docker Compose · Caddy · Let’s Encrypt · CI with pytest and ruff')),
      fact(t('Stato', 'Status'), t('Funzionante sul mio computer di casa', 'Working on my home computer')),
    ],
    problem: t(
      'Cavi, viti e alimentatori finiscono in scatole tutte uguali. Volevo ritrovarli senza aprirle una per una e senza affidare l’elenco a un servizio esterno.',
      'Cables, screws and power supplies end up in identical boxes. I wanted to find them without opening each one, and without handing the list to an outside service.',
    ),
    solution: t(
      'Un’API salva oggetti e contenitori in un database sul computer di casa. Lo stesso indirizzo contenuto nell’etichetta risponde con i dati a un programma e apre la pagina giusta a un telefono.',
      'An API stores items and containers in a database on the home computer. The same address in a label returns data to a program and opens the right page on a phone.',
    ),
    features: [
      block(t('Contenitori dentro contenitori', 'Containers within containers'), t('Stanza, scaffale, scatola: a qualsiasi profondità, con un controllo che impedisce i cicli.', 'Room, shelf, box: to any depth, with a check that prevents loops.')),
      block(t('Etichette da stampare', 'Printable labels'), t('Un QR per ogni oggetto e fogli A4 in PDF con 21 etichette.', 'A QR code for each item and A4 PDF sheets with 21 labels.')),
      block(t('Scanner nel browser', 'In-browser scanner'), t('La fotocamera legge l’etichetta senza installare un’app.', 'The camera reads the label with no app to install.')),
      block(t('Azioni rapide', 'Quick actions'), t('Cambi la quantità, tiri fuori un oggetto o lo riposizioni inquadrando il nuovo contenitore.', 'Change the quantity, take an item out or move it by scanning its new container.')),
    ],
    shotLayout: 'phones',
    screenshots: [
      shot('qrinventory/containers', 720, 1558, t('Contenitori annidati Studio, Scaffale A e Scatola cavi, con cavi, alimentatore, viti e quantità.', 'Nested containers Study, Shelf A and Cable box, with cables, a power supply, screws and quantities.'), t('Contenitori annidati', 'Nested containers')),
      shot('qrinventory/item', 720, 1558, t('Scheda di un cavo HDMI: percorso, quantità 3, codice QR e pulsanti per tirarlo fuori o riposizionarlo.', 'An HDMI cable’s page: path, quantity 3, QR code and buttons to take it out or move it.'), t('Scheda e codice QR', 'Item page and QR code')),
    ],
    screenshotNote: t('Schermate del 21 dicembre 2026 da una copia locale con dati di esempio. L’interfaccia è in italiano.', 'Screenshots taken on 21 December 2026 from a local copy with sample data. The interface is in Italian.'),
    decisions: [
      block(t('Dal cloud a casa', 'From the cloud to home'), t('La prima versione era pensata per Azure, con Terraform. L’ho spostata sul computer di casa per tenere i dati lì ed evitare costi fissi.', 'The first version was designed for Azure, with Terraform. I moved it to a home computer to keep the data there and avoid fixed costs.')),
      block(t('HTTPS senza aprire porte', 'HTTPS without opening ports'), t('Il browser concede la fotocamera solo a pagine sicure. Caddy ottiene un certificato valido tramite il DNS, quindi il router resta chiuso.', 'Browsers only allow camera access on secure pages. Caddy gets a valid certificate through DNS, so the router stays closed.')),
      block(t('Niente build per l’interfaccia', 'No build for the interface'), t('Una pagina HTML con JavaScript semplice basta per questo uso e si modifica senza strumenti.', 'One HTML page with plain JavaScript is enough for this use and can be edited without tooling.')),
    ],
    limits: t(
      'Funziona solo dalla rete di casa, per scelta, e non ha account separati. Da questa idea è nata Do sta?, un’app che si usa anche fuori e si condivide.',
      'It only works on the home network, by choice, and has no separate accounts. The idea later led to Do sta?, an app you can also use away from home and share.',
    ),
    links: {},
    codeNote: privateCode,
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
      fact(t('Contenuti', 'Content'), t('Progetti, competenze, servizi, certificazioni e CV', 'Projects, skills, services, certifications and CV')),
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
  {
    slug: 'full-studio',
    title: 'Full Studio',
    eyebrow: t('STUDIO · REACT + PYTHON + SINTESI VOCALE', 'STUDY TOOL · REACT + PYTHON + TEXT TO SPEECH'),
    headline: t('Ascolti la lezione, il codice ti segue.', 'Listen to the lesson, the code follows.'),
    intro: t(
      'Full Studio trasforma quattro mie guide full stack in un corso da ascoltare. Una voce italiana spiega e, sullo schermo, gli esempi di codice compaiono al momento giusto con le righe di cui si parla evidenziate.',
      'Full Studio turns four of my full-stack guides into a course you listen to. An Italian voice explains while, on screen, code examples appear at the right moment with the relevant lines highlighted.',
    ),
    facts: [
      fact(t('Contenuto', 'Content'), t('4 parti · 38 capitoli · 3.863 segmenti · circa 10 ore e 20 di audio', '4 parts · 38 chapters · 3,863 segments · about 10 hours 20 of audio')),
      fact(t('Stack', 'Stack'), t('React 19 · TypeScript · Vite · Shiki · Python · edge-tts', 'React 19 · TypeScript · Vite · Shiki · Python · edge-tts')),
      fact(t('Test', 'Tests'), t('Vitest · Playwright · pytest · validatore dei contenuti', 'Vitest · Playwright · pytest · content validator')),
      fact(t('Stato', 'Status'), t('Tutte e quattro le parti pronte · uso personale', 'All four parts ready · personal use')),
    ],
    problem: t(
      'Le guide scritte sono lunghe e davanti allo schermo ci sto già molto. Un audio però non può leggere il codice ad alta voce: parentesi e simboli diventano rumore.',
      'Written guides are long and I already spend enough time in front of a screen. But audio can’t read code aloud: brackets and symbols just become noise.',
    ),
    solution: t(
      'Alcuni script Python estraggono capitoli e codice dalle guide. Un modello AI scrive il copione parlato e la sintesi vocale crea un file audio per ogni frase. Ogni frase sa quale codice mostrare e quali righe evidenziare.',
      'Python scripts extract chapters and code from the guides. An AI model writes the spoken script and text to speech creates an audio file for each sentence. Each sentence knows which code to show and which lines to highlight.',
    ),
    features: [
      block(t('Voce e codice insieme', 'Voice and code together'), t('La frase letta è evidenziata nel testo. Un clic su un’altra frase fa ripartire da lì.', 'The sentence being read is highlighted in the text. Click another sentence to start from there.')),
      block(t('Quiz a fine capitolo', 'End-of-chapter quizzes'), t('Da tre a cinque domande, con la spiegazione della risposta.', 'Three to five questions, each with an explanation.')),
      block(t('Riprende da dove eri', 'Picks up where you left off'), t('Avanzamento, velocità e risposte restano salvati nel browser.', 'Progress, speed and answers are saved in the browser.')),
      block(t('Pensato per l’ascolto', 'Built for listening'), t('Velocità da 0,75 a 2×, comandi dalle cuffie e dalla schermata di blocco.', 'Speeds from 0.75 to 2×, with controls from headphones and the lock screen.')),
    ],
    screenshots: [
      shot('full-studio/player', 1440, 900, t('Lezione sulle closure: la frase in lettura è evidenziata a sinistra e le righe corrispondenti del codice a destra.', 'A lesson on closures: the sentence being read is highlighted on the left and the matching code lines on the right.'), t('Lezione con codice sincronizzato', 'Lesson with synchronised code')),
      shot('full-studio/player-mobile', 390, 844, t('La stessa lezione su telefono, con il codice sopra il testo.', 'The same lesson on a phone, with the code above the text.'), t('Da telefono', 'On a phone')),
      shot('full-studio/quiz', 1440, 900, t('Quiz con quattro opzioni e la spiegazione della risposta corretta.', 'A quiz with four options and an explanation of the correct answer.'), t('Quiz a fine capitolo', 'End-of-chapter quiz')),
    ],
    screenshotNote: t('Schermate dell’app in locale. Corso e interfaccia sono in italiano.', 'Screenshots of the app running locally. The course and interface are in Italian.'),
    decisions: [
      block(t('Il codice non si legge mai', 'Code is never read aloud'), t('Un validatore blocca il copione se nel testo parlato trova parentesi graffe o operatori.', 'A validator rejects the script if it finds curly brackets or operators in the spoken text.')),
      block(t('Pronuncia controllata', 'Checked pronunciation'), t('Per i termini inglesi c’è un dizionario. Ogni voce è verificata facendola riascoltare a un modello di trascrizione.', 'English terms have a dictionary. Each entry is checked by having a transcription model listen to it.')),
      block(t('Più agenti, un contratto', 'Several agents, one contract'), t('Claude Code ha scritto specifiche e copione, Codex ha implementato i singoli compiti. Un documento registra chi ha fatto cosa.', 'Claude Code wrote the specs and the script, Codex implemented the individual tasks. A document records who did what.')),
    ],
    limits: t(
      'È uno strumento personale e non è pubblicato. La voce è sintetica e il copione è scritto da un modello AI a partire dalle mie guide. L’avanzamento vale per un solo browser.',
      'It is a personal tool and is not published. The voice is synthetic and the script is written by an AI model from my guides. Progress is tied to a single browser.',
    ),
    links: {},
    codeNote: t('Il codice non è pubblico.', 'The code is not public.'),
  },
  {
    slug: 'diario-kh',
    title: 'Diario KH',
    eyebrow: t('APP PER FAN · FLUTTER + SQLITE', 'FAN APP · FLUTTER + SQLITE'),
    headline: t('Il 100%, una voce alla volta.', '100%, one entry at a time.'),
    intro: t(
      'Diario di Bordo aiuta a completare Kingdom Hearts 1 Final Mix al 100%. Raccoglie 794 voci da spuntare, pianifica i materiali per la sintesi e legge il salvataggio della versione PC per proporre i progressi da importare.',
      'Diario di Bordo (“Logbook”) helps you complete Kingdom Hearts 1 Final Mix to 100%. It holds 794 entries to tick off, plans the materials for item synthesis and reads the PC version’s save file to suggest which progress to import.',
    ),
    facts: [
      fact(t('Piattaforme', 'Platforms'), t('Android e Linux verificati', 'Verified on Android and Linux')),
      fact(t('Stack', 'Stack'), t('Flutter · Riverpod · SQLite con drift · GitHub Actions', 'Flutter · Riverpod · SQLite with drift · GitHub Actions')),
      fact(t('Contenuto', 'Content'), t('794 voci in 15 categorie · 33 ricette · 34 materiali', '794 entries in 15 categories · 33 recipes · 34 materials')),
      fact(t('Stato', 'Status'), t('Completo e usato · codice pubblico, uso non commerciale', 'Complete and in use · public code, non-commercial use')),
    ],
    problem: t(
      'Trofei, tesori, dalmata, ricette e materiali si seguono di solito tra guide e fogli di calcolo diversi. È facile spuntare due volte la stessa cosa o scoprire tardi che manca un materiale.',
      'Trophies, treasures, dalmatians, recipes and materials are usually tracked across different guides and spreadsheets. It is easy to tick the same thing twice or find out late that a material is missing.',
    ),
    solution: t(
      'Tutto sta in un’app senza rete e senza account. Checklist e laboratorio di sintesi usano gli stessi dati, quindi una ricetta completata vale in entrambi. Il salvataggio del gioco si legge direttamente, ma nulla cambia senza conferma.',
      'Everything lives in one app, with no connection or account. The checklist and the synthesis workshop share the same data, so a completed recipe counts in both. The game’s save file is read directly, but nothing changes without confirmation.',
    ),
    features: [
      block(t('Checklist con filtri', 'Checklist with filters'), t('Ricerca per nome, mondo, categoria e stato, con luoghi, requisiti e ricompense.', 'Search by name, world, category and status, with locations, requirements and rewards.')),
      block(t('Piano di sintesi', 'Synthesis plan'), t('Inserisci i materiali che hai e l’app calcola cosa manca e dove trovarlo.', 'Enter the materials you have and the app works out what is missing and where to find it.')),
      block(t('Lettura del salvataggio', 'Save file reader'), t('Mostra le differenze tra il gioco e il diario, slot per slot, prima di importarle.', 'Shows the differences between the game and the logbook, slot by slot, before importing them.')),
      block(t('Annulla e backup', 'Undo and backup'), t('Le ultime 100 operazioni si possono annullare e i dati si esportano in un file.', 'The last 100 operations can be undone, and data can be exported to a file.')),
    ],
    shotLayout: 'phones',
    screenshots: [
      shot('diario-kh/diario', 540, 1200, t('Riepilogo al 11,6%: 92 voci completate e 702 da completare.', 'Summary at 11.6%: 92 entries completed and 702 to go.'), t('Avanzamento', 'Progress')),
      shot('diario-kh/checklist', 540, 1200, t('Checklist con ricerca e filtri per categoria, stato, mondo e gruppo.', 'Checklist with search and filters by category, status, world and group.'), t('Checklist', 'Checklist')),
      shot('diario-kh/sintesi', 540, 1200, t('Laboratorio di sintesi: 8 ricette completate su 33 e 2 pronte adesso.', 'Synthesis workshop: 8 of 33 recipes completed and 2 ready now.'), t('Sintesi', 'Synthesis')),
    ],
    screenshotNote: t('Schermate da un emulatore Android. L’interfaccia è in italiano.', 'Screenshots from an Android emulator. The interface is in Italian.'),
    decisions: [
      block(t('Dal web a Flutter', 'From the web to Flutter'), t('La prima versione era in React. Nella riscrittura, dei test confrontano i calcoli nuovi con quelli vecchi.', 'The first version was in React. In the rewrite, tests compare the new calculations with the old ones.')),
      block(t('Formato del salvataggio decifrato', 'Decoded save format'), t('Il lettore ricostruisce slot e controlli di integrità del file ed è provato su un salvataggio vero.', 'The reader reconstructs the file’s slots and integrity checks and is tested on a real save.')),
      block(t('Aggiornamenti del database provati', 'Tested database upgrades'), t('Il passaggio tra le versioni del database ha test dedicati, per non perdere i progressi.', 'Moving between database versions has its own tests, so progress isn’t lost.')),
    ],
    limits: t(
      'È un progetto di un fan, non ufficiale e senza contenuti presi dal gioco. La percentuale conta le voci spuntate e non coincide con un valore ufficiale. Copre solo il primo capitolo della serie.',
      'It is an unofficial fan project with no assets taken from the game. The percentage counts ticked entries and doesn’t match any official figure. It only covers the first game in the series.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/diario-di-bordo' },
  },
  {
    slug: 'pokehome-organizer',
    title: 'PokéHome Organizer',
    eyebrow: t('APP DESKTOP · TAURI + REACT', 'DESKTOP APP · TAURI + REACT'),
    headline: t('Una collezione, box per box.', 'A collection, box by box.'),
    intro: t(
      'PokéHome Organizer è un’app desktop per chi vuole raccogliere tutti i Pokémon in Pokémon HOME. Riproduce i box del gioco, segna quelli presi e mostra dove trovare quelli che mancano.',
      'PokéHome Organizer is a desktop app for people collecting every Pokémon in Pokémon HOME. It mirrors the game’s boxes, marks the ones you have and shows where to find the missing ones.',
    ),
    facts: [
      fact(t('Piattaforma', 'Platform'), t('Linux: AppImage e .deb', 'Linux: AppImage and .deb')),
      fact(t('Stack', 'Stack'), t('Tauri 2 · Rust · React 18 · TypeScript · Tailwind CSS', 'Tauri 2 · Rust · React 18 · TypeScript · Tailwind CSS')),
      fact(t('Collezioni', 'Collections'), t('5 modalità, da 604 a 1.387 posti', '5 modes, from 604 to 1,387 slots')),
      fact(t('Stato', 'Status'), t('Funzionante · uso personale', 'Working · personal use')),
    ],
    problem: t(
      'La community usa un ottimo foglio Google per tenere il conto della collezione. Volevo la stessa cosa in un’app, con i box come nel gioco e senza cercare a parte dove si trova ogni Pokémon.',
      'The community uses an excellent Google sheet to track the collection. I wanted the same thing as an app, with boxes like those in the game and without looking up each Pokémon’s location elsewhere.',
    ),
    solution: t(
      'Uno script Python ricava l’ordine dei box dal foglio originale. L’app li mostra in griglie da 30 e chiede a PokéAPI i luoghi di cattura solo quando servono, poi li conserva sul computer.',
      'A Python script extracts the box order from the original sheet. The app shows them in grids of 30 and asks PokéAPI for catch locations only when needed, then keeps them on the computer.',
    ),
    features: [
      block(t('Box come nel gioco', 'Boxes like the game'), t('Un clic segna preso o mancante. Ci si sposta tra i box anche con le frecce.', 'One click marks a Pokémon as caught or missing. You can also move between boxes with the arrow keys.')),
      block(t('Dove trovarlo', 'Where to find it'), t('Gioco, luogo, metodo, livelli e probabilità per ogni Pokémon.', 'Game, location, method, levels and odds for each Pokémon.')),
      block(t('Cinque modalità', 'Five modes'), t('Dalla collezione completa alle sole forme finali, con progressi separati.', 'From the full collection to final forms only, with separate progress.')),
      block(t('Ricerca e filtri', 'Search and filters'), t('Per nome o forma, oppure solo i mancanti o i già presi.', 'By name or form, or just the missing or caught ones.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('pokehome/box', 1100, 900, t('Primo box della collezione completa con 24 Pokémon presi su 30.', 'The first box of the full collection with 24 of 30 Pokémon caught.'), t('Un box della collezione', 'A box in the collection')),
      shot('pokehome/where', 1100, 900, t('Pannello di Wartortle con i giochi e i luoghi in cui si trova.', 'Wartortle’s panel with the games and locations where it can be found.'), t('Dove trovarlo', 'Where to find it')),
    ],
    screenshotNote: t('Schermate del 21 dicembre 2026 dall’interfaccia aperta nel browser, con dati di prova. L’app è in italiano.', 'Screenshots taken on 21 December 2026 from the interface opened in a browser, with test data. The app is in Italian.'),
    decisions: [
      block(t('Tauri invece di Electron', 'Tauri instead of Electron'), t('Usa il motore web già presente nel sistema, quindi non serve distribuire un browser intero con l’app.', 'It uses the web engine already on the system, so there is no need to ship a whole browser with the app.')),
      block(t('Una sola richiesta per Pokémon', 'One request per Pokémon'), t('I luoghi dei giochi usciti non cambiano. Dopo la prima ricerca restano salvati e l’API gratuita non viene caricata inutilmente.', 'Locations in released games don’t change. After the first lookup they stay saved, and the free API isn’t loaded for nothing.')),
      block(t('Progressi su file', 'Progress in a file'), t('I dati non dipendono dalla cache del browser interno e sopravvivono alla sua pulizia.', 'Data doesn’t depend on the embedded browser’s cache and survives clearing it.')),
    ],
    limits: t(
      'Non è collegata a Pokémon HOME: i Pokémon si segnano a mano. Per Legends: Z-A mancano ancora le posizioni precise. È un progetto non ufficiale, basato sul foglio della community di Austin John e sui dati di PokéAPI.',
      'It isn’t connected to Pokémon HOME: you mark Pokémon by hand. Exact locations for Legends: Z-A are still missing. It is an unofficial project, based on Austin John’s community sheet and data from PokéAPI.',
    ),
    links: {},
    codeNote: privateCode,
  },
  {
    slug: 'blueberry',
    title: 'Blueberry',
    eyebrow: t('FORK PERSONALE · C++ + QT 6', 'PERSONAL FORK · C++ + QT 6'),
    headline: t('Strawberry, con un’altra interfaccia.', 'Strawberry, with a different interface.'),
    intro: t(
      'Blueberry è un mio fork di Strawberry Music Player, un lettore musicale open source. Ho tenuto il suo motore audio e la gestione della libreria e ho riprogettato l’interfaccia: album, artisti e playlist, una coda più chiara e due temi.',
      'Blueberry is my fork of Strawberry Music Player, an open-source music player. I kept its audio engine and library management and redesigned the interface: albums, artists and playlists, a clearer queue and two themes.',
    ),
    facts: [
      fact(t('Base', 'Based on'), t('Strawberry Music Player, licenza GPL', 'Strawberry Music Player, GPL licence')),
      fact(t('Stack', 'Stack'), t('C++17 · Qt 6 Widgets · GStreamer · SQLite · CMake', 'C++17 · Qt 6 Widgets · GStreamer · SQLite · CMake')),
      fact(t('Il mio lavoro', 'My work'), t('Navigazione, pagina artista, coda, temi e controllo dei colori', 'Navigation, artist page, queue, themes and colour checks')),
      fact(t('Stato', 'Status'), t('Funzionante · solo uso personale, non distribuito', 'Working · personal use only, not distributed')),
    ],
    problem: t(
      'Strawberry fa moltissimo, ma la sua finestra mostra tutto insieme. Io volevo aprire un album e ascoltarlo, senza riscrivere le playlist ogni volta che cambio l’ordine dei brani.',
      'Strawberry does a great deal, but its window shows everything at once. I wanted to open an album and listen to it, without rewriting my playlists every time I change the track order.',
    ),
    solution: t(
      'Una nuova finestra principale raccoglie tre sezioni, una ricerca e una barra di riproduzione sempre visibile. Le funzioni avanzate di Strawberry restano in un menu. Impostazioni e libreria sono separate da quelle del programma originale.',
      'A new main window brings together three sections, one search box and an always-visible playback bar. Strawberry’s advanced features remain in a menu. Settings and library are kept separate from the original program.',
    ),
    features: [
      block(t('Album e artisti', 'Albums and artists'), t('Ogni artista ha una pagina con la discografia, ordinabile per anno o titolo.', 'Each artist has a page with their discography, sortable by year or title.')),
      block(t('Coda con priorità', 'Queue with priorities'), t('I brani scelti come prossimi passano davanti agli altri, anche in riproduzione casuale.', 'Tracks chosen to play next go ahead of the others, even on shuffle.')),
      block(t('Playlist al sicuro', 'Safe playlists'), t('Si ascolta una copia della playlist, quindi riordinare la coda non la modifica.', 'You listen to a copy of the playlist, so reordering the queue doesn’t change it.')),
      block(t('Chiaro e blu notte', 'Light and midnight blue'), t('Due temi coerenti, oppure quello del sistema.', 'Two consistent themes, or the system’s own.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('blueberry/queue-dark', 1240, 820, t('Un album aperto nel tema blu notte, con la coda di ascolto sulla destra.', 'An album open in the midnight blue theme, with the listening queue on the right.'), t('Album e coda, tema blu notte', 'Album and queue, midnight blue')),
      shot('blueberry/queue-light', 1240, 820, t('La stessa schermata nel tema chiaro.', 'The same screen in the light theme.'), t('Tema chiaro', 'Light theme')),
      shot('blueberry/artist-dark', 1240, 820, t('Pagina di un artista con tre album e l’ordinamento per titolo.', 'An artist’s page with three albums, sorted by title.'), t('Pagina artista', 'Artist page')),
    ],
    screenshotNote: t('Schermate con brani di prova creati apposta. L’interfaccia è in inglese.', 'Screenshots with test tracks created for the purpose.'),
    decisions: [
      block(t('Colori misurati', 'Measured colours'), t('I colori nascono da un elenco unico. Uno script ne controlla il contrasto e genera il file usato da Qt.', 'Colours come from a single list. A script checks their contrast and generates the file Qt uses.')),
      block(t('Il motore non si tocca', 'The engine stays as it is'), t('Riproduzione, tag e libreria restano quelli di Strawberry. Il lavoro si concentra su ciò che si vede e si usa.', 'Playback, tags and library remain Strawberry’s. The work focuses on what you see and use.')),
      block(t('Nessuna copertina inventata', 'No made-up covers'), t('Se manca l’immagine di un album, compaiono le iniziali.', 'If an album has no artwork, its initials appear instead.')),
    ],
    limits: t(
      'Il merito del lettore è degli autori di Strawberry e Clementine, i cui crediti restano nel programma. Blueberry non è distribuito e alcune verifiche su audio e integrazione con il desktop sono ancora da completare.',
      'Credit for the player belongs to the authors of Strawberry and Clementine, whose credits remain in the program. Blueberry is not distributed, and some checks on audio and desktop integration are still to be completed.',
    ),
    links: { demo: 'https://www.strawberrymusicplayer.org/' },
    demoLabel: t('Il progetto originale', 'The original project'),
    demoNote: t('Il fork non è pubblicato.', 'The fork is not published.'),
  },
  {
    slug: 'ai-lecture-studio',
    title: 'AI Lecture Studio',
    eyebrow: t('PROTOTIPO · FASTAPI + AI LOCALE + REMOTION', 'PROTOTYPE · FASTAPI + LOCAL AI + REMOTION'),
    headline: t('Dagli appunti alla videolezione.', 'From notes to a video lesson.'),
    intro: t(
      'AI Lecture Studio trasforma documenti e appunti in videolezioni narrate, lavorando sul mio computer. Ogni scena resta collegata al passaggio da cui deriva e un report indica quali concetti sono stati spiegati davvero.',
      'AI Lecture Studio turns documents and notes into narrated video lessons, working on my own computer. Each scene stays linked to the passage it came from, and a report shows which concepts were really explained.',
    ),
    facts: [
      fact(t('Uso', 'Use'), t('Web app locale · modelli AI e voce sul computer', 'Local web app · AI models and voice on the computer')),
      fact(t('Stack', 'Stack'), t('Python · FastAPI · SQLite · Ollama · Piper · React · Remotion · FFmpeg', 'Python · FastAPI · SQLite · Ollama · Piper · React · Remotion · FFmpeg')),
      fact(t('Prova', 'Trial'), t('Un corso su JavaScript: 4 lezioni, quasi 6 minuti di video', 'One course on JavaScript: 4 lessons, almost 6 minutes of video')),
      fact(t('Stato', 'Status'), t('Prototipo di due giorni, sviluppato con Codex', 'Two-day prototype, developed with Codex')),
    ],
    problem: t(
      'Un modello AI può riassumere un documento, ma spesso non si capisce cosa ha saltato o inventato. Per studiare serve poter tornare alla fonte e sapere che cosa manca.',
      'An AI model can summarise a document, but it is often unclear what it skipped or made up. To study, you need to be able to go back to the source and know what is missing.',
    ),
    solution: t(
      'Il lavoro è diviso in fasi: lettura delle fonti, elenco dei concetti, programma, scene, controllo, voce e video. Ogni fase salva il risultato, così dopo un’interruzione si riprende da lì. Il programma si può correggere prima di produrre le lezioni.',
      'The work is split into stages: reading sources, listing concepts, syllabus, scenes, checks, voice and video. Each stage saves its result, so work resumes from there after an interruption. The syllabus can be corrected before lessons are produced.',
    ),
    features: [
      block(t('Fonti diverse', 'Different sources'), t('PDF, Word, PowerPoint, EPUB, immagini e appunti, con il testo riconosciuto anche dalle scansioni.', 'PDF, Word, PowerPoint, EPUB, images and notes, with text recognition for scans.')),
      block(t('Programma modificabile', 'Editable syllabus'), t('Moduli, capitoli e lezioni si riordinano prima di avviare la produzione.', 'Modules, chapters and lessons can be rearranged before production starts.')),
      block(t('Editor delle scene', 'Scene editor'), t('Si cambia una singola scena senza rifare tutto il video.', 'You can change a single scene without redoing the whole video.')),
      block(t('Report di copertura', 'Coverage report'), t('Ogni concetto risulta spiegato, parziale, mancante o non verificabile.', 'Each concept is marked as explained, partial, missing or unverifiable.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('ai-lecture-studio/video', 1440, 900, t('Video Studio con l’anteprima di una lezione su let e const, le scene e le impostazioni del video.', 'Video Studio with a preview of a lesson on let and const, its scenes and the video settings.'), t('Video Studio', 'Video Studio')),
      shot('ai-lecture-studio/editor', 1440, 900, t('Editor delle lezioni con cinque scene e la prima in modifica.', 'Lesson editor with five scenes and the first one being edited.'), t('Editor delle scene', 'Scene editor')),
      shot('ai-lecture-studio/curriculum', 1440, 900, t('Programma del corso con un capitolo e quattro lezioni.', 'Course syllabus with one chapter and four lessons.'), t('Programma', 'Syllabus')),
      shot('ai-lecture-studio/coverage', 1440, 900, t('Report di copertura: su 11 concetti, 6 parziali, 5 non verificabili e nessuno spiegato del tutto.', 'Coverage report: of 11 concepts, 6 are partial, 5 unverifiable and none fully explained.'), t('Report di copertura', 'Coverage report')),
    ],
    screenshotNote: t('Schermate del 21 dicembre 2026 da una copia locale con il corso di prova. L’interfaccia è in italiano.', 'Screenshots taken on 21 December 2026 from a local copy with the trial course. The interface is in Italian.'),
    decisions: [
      block(t('Prove, non impressioni', 'Evidence, not impressions'), t('Un concetto conta come spiegato solo se la verifica trova una citazione precisa nella fonte.', 'A concept only counts as explained if the check finds an exact quotation in the source.')),
      block(t('I documenti sono dati', 'Documents are data'), t('Il testo importato non viene mai trattato come un’istruzione per il modello.', 'Imported text is never treated as an instruction to the model.')),
      block(t('Tutto in locale', 'Everything local'), t('L’app risponde solo dal computer su cui gira. I servizi a pagamento richiedono un consenso esplicito.', 'The app only answers on the computer it runs on. Paid services require explicit consent.')),
    ],
    limits: t(
      'È un prototipo provato su un solo corso piccolo. Nel report di quella prova nessuno degli 11 concetti risulta spiegato del tutto: 6 sono parziali e 5 non verificabili. Qualità didattica e documenti lunghi sono ancora da misurare.',
      'It is a prototype tried on a single small course. In that trial’s report, none of the 11 concepts is fully explained: 6 are partial and 5 unverifiable. Teaching quality and long documents still need to be measured.',
    ),
    links: {},
    codeNote: t('Il codice non è pubblico.', 'The code is not public.'),
  },
];
