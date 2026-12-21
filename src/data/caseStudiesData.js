// Approfondimenti IT/EN aggiunti il 21 dicembre 2026: analisi dei dati e sicurezza.
// Fonti: README, script, report e file di risultati dei repository pubblici.
import { t, fact, block, shot } from './caseStudiesApps.js';

export const dataCaseStudies = [
  {
    slug: 'security-log-analysis',
    title: 'Security Log Analysis',
    eyebrow: t('SICUREZZA · PYTHON + PANDAS', 'SECURITY · PYTHON + PANDAS'),
    headline: t('Quando gli errori di accesso raccontano un attacco.', 'When failed logins point to an attack.'),
    intro: t(
      'Un’analisi di log SSH per riconoscere i segnali di un attacco a forza bruta: raffiche di tentativi falliti, orari insoliti, indirizzi ricorrenti e account presi di mira. I log sono simulati.',
      'An analysis of SSH logs to recognise the signs of a brute-force attack: bursts of failed attempts, unusual hours, recurring addresses and targeted accounts. The logs are simulated.',
    ),
    facts: [
      fact(t('Dati', 'Data'), t('1.908 eventi simulati in 30 giorni, da 13 indirizzi', '1,908 simulated events over 30 days, from 13 addresses')),
      fact(t('Stack', 'Stack'), t('Python · Pandas · NumPy · Matplotlib · Seaborn', 'Python · Pandas · NumPy · Matplotlib · Seaborn')),
      fact(t('Risultato', 'Result'), t('1.741 accessi falliti, il 91,2% del totale', '1,741 failed logins, 91.2% of the total')),
      fact(t('Stato', 'Status'), t('Completato · codice pubblico su GitHub', 'Complete · public code on GitHub')),
    ],
    problem: t(
      'Un server esposto riceve ogni giorno tentativi di accesso. In mezzo a migliaia di righe bisogna capire quali sono errori di una persona e quali fanno parte di un attacco automatico.',
      'An exposed server receives login attempts every day. Among thousands of lines, you need to tell which ones are a person’s mistakes and which belong to an automated attack.',
    ),
    solution: t(
      'Uno script genera un mese di log con accessi normali e raffiche di attacco, sempre uguali grazie a un seme fisso. Poi raggruppa gli eventi per ora, giorno, indirizzo e utente, crea i grafici e scrive un report con le raccomandazioni.',
      'A script generates a month of logs with normal logins and attack bursts, always identical thanks to a fixed seed. It then groups events by hour, day, address and user, draws the charts and writes a report with recommendations.',
    ),
    features: [
      block(t('Orari sospetti', 'Suspicious hours'), t('Il confronto per ora mostra gli attacchi concentrati di notte, tra le 22 e le 5.', 'The hourly comparison shows attacks concentrated at night, between 22:00 and 05:00.')),
      block(t('Indirizzi più attivi', 'Most active addresses'), t('I primi cinque indirizzi raccolgono da 217 a 281 tentativi falliti ciascuno.', 'The top five addresses each account for between 217 and 281 failed attempts.')),
      block(t('Account nel mirino', 'Targeted accounts'), t('root e admin sono i più colpiti, come accade con le scansioni automatiche.', 'root and admin are hit most often, as happens with automated scans.')),
      block(t('Report con indicazioni', 'Report with recommendations'), t('Blocco degli indirizzi, niente accesso diretto per root, chiavi al posto delle password.', 'Block the addresses, no direct root login, keys instead of passwords.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('security-log/charts', 1600, 1276, t('Quattro grafici: eventi per ora, esiti, primi cinque indirizzi per tentativi falliti e mappa di calore per giorno e ora.', 'Four charts: events by hour, outcomes, top five addresses by failed attempts and a heat map by day and hour.'), t('Riepilogo dell’analisi', 'Analysis summary')),
    ],
    screenshotNote: t('Grafico prodotto dallo script. Indirizzi e Paesi fanno parte della simulazione.', 'Chart produced by the script. Addresses and countries are part of the simulation.'),
    decisions: [
      block(t('Dati simulati e ripetibili', 'Simulated, repeatable data'), t('Con un seme fisso chiunque riottiene gli stessi numeri e nessun log reale viene pubblicato.', 'With a fixed seed anyone gets the same numbers, and no real log is published.')),
      block(t('Prima la domanda, poi il grafico', 'Question first, chart second'), t('Ogni grafico risponde a una domanda: quando, da dove, con quale esito.', 'Each chart answers one question: when, from where, with what outcome.')),
      block(t('Una soglia semplice', 'A simple threshold'), t('Il report propone un avviso oltre 10 tentativi in un minuto dallo stesso indirizzo: facile da spiegare e da applicare.', 'The report suggests an alert above 10 attempts in a minute from the same address: easy to explain and apply.')),
    ],
    limits: t(
      'I dati sono costruiti per contenere un attacco, quindi i risultati non misurano la capacità di trovarne uno su log veri. È un’analisi a posteriori, non un sistema di rilevamento in tempo reale.',
      'The data is built to contain an attack, so the results don’t measure how well one would be found in real logs. It is an after-the-fact analysis, not a real-time detection system.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/security-log-analysis' },
  },
  {
    slug: 'ntsb-aviation-safety',
    title: 'NTSB Aviation Safety Analysis',
    eyebrow: t('ANALISI DATI · PYTHON + POWER BI', 'DATA ANALYSIS · PYTHON + POWER BI'),
    headline: t('Dove avvengono davvero gli incidenti aerei.', 'Where aviation accidents really happen.'),
    intro: t(
      'Un’analisi di 7.438 incidenti dell’aviazione civile statunitense tra il 2016 e il 2023, dai dati grezzi dell’NTSB a una dashboard interattiva in Power BI.',
      'An analysis of 7,438 US civil aviation accidents between 2016 and 2023, from raw NTSB data to an interactive Power BI dashboard.',
    ),
    facts: [
      fact(t('Dati', 'Data'), t('7.438 incidenti dell’archivio NTSB, 2016–2023', '7,438 accidents from the NTSB archive, 2016–2023')),
      fact(t('Stack', 'Stack'), t('Python · Pandas · Jupyter · Power BI · DAX', 'Python · Pandas · Jupyter · Power BI · DAX')),
      fact(t('Risultato', 'Result'), t('1.119 incidenti mortali (15%) · 1.882 vittime', '1,119 fatal accidents (15%) · 1,882 fatalities')),
      fact(t('Stato', 'Status'), t('Completato · notebook e dashboard su GitHub', 'Complete · notebook and dashboard on GitHub')),
    ],
    problem: t(
      'Le notizie parlano soprattutto degli incidenti di linea. Volevo vedere nei dati in quali tipi di volo si concentrano davvero, e con quale gravità.',
      'News coverage focuses on airline crashes. I wanted to see in the data which kinds of flight accidents really cluster in, and how severe they are.',
    ),
    solution: t(
      'Un notebook Python pulisce l’archivio, riducendolo da 169 a circa 6 MB, e raggruppa i voli in sette categorie. Power BI legge il risultato e mostra andamento, gravità, tipo di volo e mappa.',
      'A Python notebook cleans the archive, cutting it from 169 to about 6 MB, and groups flights into seven categories. Power BI reads the result and shows trend, severity, flight type and a map.',
    ),
    features: [
      block(t('Volo privato in testa', 'Private flying leads'), t('4.491 incidenti, circa il 60% del totale, riguardano voli personali.', '4,491 accidents, about 60% of the total, involve personal flights.')),
      block(t('La linea pesa poco', 'Airlines account for little'), t('I voli commerciali di linea sono 228, circa il 3%.', 'Scheduled commercial flights account for 228, about 3%.')),
      block(t('Gravità', 'Severity'), t('In più di metà degli incidenti non ci sono feriti. Il 15% è mortale.', 'More than half of the accidents involve no injuries. 15% are fatal.')),
      block(t('Mappa interattiva', 'Interactive map'), t('La dashboard filtra per luogo, periodo e tipo di volo.', 'The dashboard filters by place, period and type of flight.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('ntsb-aviation-safety/dashboard', 1600, 897, t('Dashboard Power BI con i totali, gli incidenti per tipo di volo, l’andamento annuale, la gravità e la mappa.', 'Power BI dashboard with totals, accidents by type of flight, the yearly trend, severity and a map.'), t('Dashboard Power BI', 'Power BI dashboard')),
    ],
    screenshotNote: t('La dashboard completa è disponibile nel repository in PDF e nel formato di Power BI. È in inglese.', 'The full dashboard is available in the repository as a PDF and in Power BI format.'),
    decisions: [
      block(t('Vuoto non significa ignoto', 'Blank doesn’t mean unknown'), t('Il 57% degli incidenti non aveva un valore di gravità. Dalla documentazione risulta che indica l’assenza di feriti.', '57% of accidents had no severity value. The documentation shows this means nobody was injured.')),
      block(t('Sette categorie leggibili', 'Seven readable categories'), t('I codici normativi dei voli diventano gruppi comprensibili: personale, addestramento, lavoro aereo, linea.', 'Regulatory flight codes become groups people can understand: personal, instructional, aerial work, scheduled.')),
      block(t('Gli anni incompleti si dichiarano', 'Incomplete years are flagged'), t('Il 2020 e il 2021 mancano, il 2022 e il 2023 sono parziali. La nota è nella dashboard, non solo nel codice.', '2020 and 2021 are missing, 2022 and 2023 are partial. The note is on the dashboard, not just in the code.')),
    ],
    limits: t(
      'I numeri contano gli incidenti, non il rischio: senza le ore di volo non si può dire quale categoria sia più pericolosa. Il calo degli ultimi anni dipende anche dalle indagini non ancora chiuse.',
      'The figures count accidents, not risk: without flight hours you can’t say which category is more dangerous. The drop in recent years is also due to investigations that are still open.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/ntsb-aviation-safety-analysis' },
  },
  {
    slug: 'customer-churn',
    title: 'Customer Churn Analysis',
    eyebrow: t('ANALISI DATI · PYTHON + TABLEAU', 'DATA ANALYSIS · PYTHON + TABLEAU'),
    headline: t('Chi se ne va, e quando.', 'Who leaves, and when.'),
    intro: t(
      'Un’analisi di 7.043 clienti di una compagnia telefonica per capire quali se ne vanno più spesso. Il risultato è una dashboard Tableau consultabile online.',
      'An analysis of 7,043 telephone company customers to understand which ones leave most often. The result is a Tableau dashboard you can explore online.',
    ),
    facts: [
      fact(t('Dati', 'Data'), t('7.043 clienti di un dataset pubblico', '7,043 customers from a public dataset')),
      fact(t('Stack', 'Stack'), t('Python · Pandas · Jupyter · Tableau', 'Python · Pandas · Jupyter · Tableau')),
      fact(t('Risultato', 'Result'), t('1.869 clienti persi, il 26,54%', '1,869 customers lost, 26.54%')),
      fact(t('Stato', 'Status'), t('Completato · dashboard online e codice pubblico', 'Complete · dashboard online and public code')),
    ],
    problem: t(
      'Sapere che un cliente su quattro se ne va non basta. Per intervenire bisogna sapere quali contratti, servizi e momenti si associano di più agli abbandoni.',
      'Knowing that one customer in four leaves isn’t enough. To act on it, you need to know which contracts, services and moments are most associated with leaving.',
    ),
    solution: t(
      'Un notebook controlla e sistema i dati, poi crea fasce di anzianità. La dashboard confronta la percentuale di abbandono per contratto, anzianità, servizi e pagamento, con quattro osservazioni finali.',
      'A notebook checks and tidies the data, then creates tenure bands. The dashboard compares churn rates by contract, tenure, services and payment, with four closing observations.',
    ),
    features: [
      block(t('Il contratto conta', 'The contract matters'), t('Con il rinnovo mensile se ne va il 42,7% dei clienti, con il contratto di due anni il 2,8%.', '42.7% of customers on monthly contracts leave, against 2.8% on two-year contracts.')),
      block(t('Il primo anno è critico', 'The first year is critical'), t('Nei primi 12 mesi l’abbandono arriva al 47,4%.', 'In the first 12 months, churn reaches 47.4%.')),
      block(t('Servizi collegati', 'Related services'), t('Tra chi ha la fibra senza sicurezza online l’abbandono è del 49,4%.', 'Among fibre customers without online security, churn is 49.4%.')),
      block(t('Ricavo esposto', 'Revenue exposed'), t('I clienti persi valevano 139.131 al mese in canoni.', 'The customers lost were worth 139,131 a month in fees.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('customer-churn/dashboard', 1362, 898, t('Dashboard Tableau: tasso di abbandono del 26,54%, confronti per contratto, anzianità, internet e pagamento, e osservazioni finali.', 'Tableau dashboard: 26.54% churn rate, comparisons by contract, tenure, internet and payment, and closing observations.'), t('Dashboard Tableau', 'Tableau dashboard')),
    ],
    screenshotNote: t('Immagine della dashboard pubblicata su Tableau Public.', 'Image of the dashboard published on Tableau Public.'),
    decisions: [
      block(t('Undici valori vuoti', 'Eleven blank values'), t('Mancava la spesa totale di 11 clienti appena arrivati. Vale zero, quindi non andavano eliminati.', 'Total spending was missing for 11 brand-new customers. It is zero, so they shouldn’t be dropped.')),
      block(t('Fasce al posto dei mesi', 'Bands instead of months'), t('Raggruppare l’anzianità rende evidente il primo anno, che in 72 valori separati si perderebbe.', 'Grouping tenure makes the first year stand out, where 72 separate values would hide it.')),
      block(t('Un segnale non è una causa', 'A signal isn’t a cause'), t('Chi paga con assegno elettronico se ne va di più, ma la dashboard lo indica come segnale da osservare, non come motivo.', 'Customers paying by electronic check leave more often, but the dashboard presents it as a signal to watch, not a reason.')),
    ],
    limits: t(
      'Il dataset è un esempio pubblico, non i dati di un’azienda reale. L’analisi descrive associazioni e non contiene un modello che preveda chi se ne andrà.',
      'The dataset is a public sample, not a real company’s data. The analysis describes associations and doesn’t include a model that predicts who will leave.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/telco-churn-analysis', demo: 'https://public.tableau.com/app/profile/federico.ordonselli/viz/Churn_Telco_17773067077090/CustomerChurnAnalysis' },
    demoLabel: t('Apri la dashboard', 'Open the dashboard'),
  },
  {
    slug: 'sql-northwind',
    title: 'SQL Northwind Analysis',
    eyebrow: t('ANALISI DATI · SQL + PYTHON', 'DATA ANALYSIS · SQL + PYTHON'),
    headline: t('Cinque domande a un database.', 'Five questions for a database.'),
    intro: t(
      'Un esercizio completo di analisi con SQL sul database Northwind, un classico per imparare: fatturato, clienti, andamento mensile, venditori e scorte, dalle query ai grafici.',
      'A complete SQL analysis exercise on the Northwind database, a classic for learning: revenue, customers, monthly trend, salespeople and stock, from queries to charts.',
    ),
    facts: [
      fact(t('Dati', 'Data'), t('Northwind in versione SQLite ampliata', 'An enlarged SQLite version of Northwind')),
      fact(t('Stack', 'Stack'), t('SQL · SQLite · Python · Pandas · Matplotlib · Seaborn', 'SQL · SQLite · Python · Pandas · Matplotlib · Seaborn')),
      fact(t('Risultato', 'Result'), t('5 query, 4 grafici e file CSV', '5 queries, 4 charts and CSV files')),
      fact(t('Stato', 'Status'), t('Completato · codice pubblico su GitHub', 'Complete · public code on GitHub')),
    ],
    problem: t(
      'Volevo partire da domande che farebbe chi gestisce un negozio: che cosa vende di più, chi compra, come va nel tempo e quali prodotti stanno finendo.',
      'I wanted to start from questions a shop manager would ask: what sells most, who buys, how things change over time and which products are running out.',
    ),
    solution: t(
      'Ogni domanda diventa una query che unisce le tabelle di ordini, prodotti, clienti e dipendenti. Python esegue le query, disegna i grafici e salva i risultati in file riutilizzabili.',
      'Each question becomes a query joining the tables for orders, products, customers and employees. Python runs the queries, draws the charts and saves the results in reusable files.',
    ),
    features: [
      block(t('Fatturato per categoria', 'Revenue by category'), t('Le bevande sono prime con 92,2 milioni, davanti ai dolci con 66,3.', 'Beverages come first with 92.2 million, ahead of confections with 66.3.')),
      block(t('Clienti e venditori', 'Customers and salespeople'), t('I dieci clienti con la spesa maggiore e il confronto tra i venditori.', 'The ten highest-spending customers and a comparison of salespeople.')),
      block(t('Andamento mensile', 'Monthly trend'), t('Il fatturato mese per mese, per vedere crescita e oscillazioni.', 'Revenue month by month, to see growth and fluctuations.')),
      block(t('Scorte da riordinare', 'Stock to reorder'), t('Ogni prodotto è indicato come esaurito, critico o disponibile.', 'Each product is marked as out of stock, critical or available.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('sql-northwind/charts', 1600, 1091, t('Quattro grafici: fatturato per categoria, primi dieci clienti, andamento mensile e fatturato per venditore.', 'Four charts: revenue by category, top ten customers, monthly trend and revenue by salesperson.'), t('I risultati delle query', 'Query results')),
    ],
    screenshotNote: t('Grafico prodotto dallo script.', 'Chart produced by the script.'),
    decisions: [
      block(t('I calcoli stanno in SQL', 'Calculations stay in SQL'), t('Somme, sconti e raggruppamenti avvengono nel database. Python si occupa solo di grafici e file.', 'Sums, discounts and grouping happen in the database. Python only handles charts and files.')),
      block(t('Stato delle scorte nella query', 'Stock status in the query'), t('Il confronto con la soglia di riordino restituisce una parola chiara, non due numeri da interpretare.', 'Comparing stock with the reorder level returns a clear word, not two numbers to interpret.')),
      block(t('Database in un file', 'A database in one file'), t('Con SQLite chiunque può rifare l’analisi senza installare un server.', 'With SQLite anyone can repeat the analysis without installing a server.')),
    ],
    limits: t(
      'Northwind è un database didattico e questa versione contiene ordini generati: gli importi sono molto alti e non descrivono un’azienda reale. Il valore sta nelle query, non nei numeri.',
      'Northwind is a teaching database and this version contains generated orders: the amounts are very high and don’t describe a real company. The value is in the queries, not the figures.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/sql-northwind-analysis' },
  },
  {
    slug: 'ecommerce-sales',
    title: 'E-commerce Sales Analysis',
    eyebrow: t('ANALISI DATI · PYTHON', 'DATA ANALYSIS · PYTHON'),
    headline: t('Un anno di vendite, letto con Python.', 'A year of sales, read with Python.'),
    intro: t(
      'Un’analisi delle vendite di un negozio online britannico tra dicembre 2010 e dicembre 2011: fatturato mensile, prodotti principali, orari degli ordini e Paesi.',
      'An analysis of a British online shop’s sales between December 2010 and December 2011: monthly revenue, leading products, order times and countries.',
    ),
    facts: [
      fact(t('Dati', 'Data'), t('Oltre 541.000 righe del dataset pubblico Online Retail', 'More than 541,000 rows from the public Online Retail dataset')),
      fact(t('Stack', 'Stack'), t('Python · Pandas · Matplotlib · Seaborn', 'Python · Pandas · Matplotlib · Seaborn')),
      fact(t('Risultato', 'Result'), t('Circa 8,9 milioni di sterline di vendite dopo la pulizia', 'About £8.9 million in sales after cleaning')),
      fact(t('Stato', 'Status'), t('Completato · codice pubblico su GitHub', 'Complete · public code on GitHub')),
    ],
    problem: t(
      'Un elenco di mezzo milione di righe contiene anche resi, ordini annullati e clienti senza codice. Prima di cercare risposte bisogna decidere che cosa conta come vendita.',
      'A list of half a million rows also contains returns, cancelled orders and customers with no ID. Before looking for answers, you have to decide what counts as a sale.',
    ),
    solution: t(
      'Lo script toglie cancellazioni, quantità e prezzi non validi e righe senza cliente. Poi calcola il valore di ogni riga e lo raggruppa per mese, prodotto, ora e Paese.',
      'The script removes cancellations, invalid quantities and prices and rows with no customer. It then works out the value of each row and groups it by month, product, hour and country.',
    ),
    features: [
      block(t('L’autunno guida le vendite', 'Autumn drives sales'), t('Novembre 2011 è il mese migliore, con circa 1,16 milioni di sterline.', 'November 2011 is the best month, at about £1.16 million.')),
      block(t('Prodotti principali', 'Leading products'), t('I dieci articoli con il fatturato più alto, guidati da Paper Craft, Little Birdie.', 'The ten items with the highest revenue, led by Paper Craft, Little Birdie.')),
      block(t('Ordini a metà giornata', 'Midday orders'), t('Il picco degli ordini è intorno alle 12.', 'Orders peak at around noon.')),
      block(t('Mercati esteri', 'Foreign markets'), t('Fuori dal Regno Unito i primi Paesi sono Paesi Bassi, Irlanda e Germania.', 'Outside the UK, the leading countries are the Netherlands, Ireland and Germany.')),
    ],
    shotLayout: 'grid',
    screenshots: [
      shot('ecommerce-sales/charts', 1600, 1124, t('Quattro grafici: fatturato mensile, primi dieci prodotti, ordini per ora e primi otto Paesi escluso il Regno Unito.', 'Four charts: monthly revenue, top ten products, orders by hour and top eight countries excluding the UK.'), t('Riepilogo delle vendite', 'Sales summary')),
    ],
    screenshotNote: t('Grafico prodotto dallo script.', 'Chart produced by the script.'),
    decisions: [
      block(t('Regole di pulizia esplicite', 'Explicit cleaning rules'), t('Ogni esclusione è un passaggio separato nel codice, quindi si può controllare o cambiare.', 'Each exclusion is a separate step in the code, so it can be checked or changed.')),
      block(t('Regno Unito a parte', 'The UK kept separate'), t('È il mercato principale e nasconderebbe tutti gli altri nello stesso grafico.', 'It is the main market and would hide all the others in the same chart.')),
      block(t('Risultati esportati', 'Exported results'), t('Mesi e prodotti finiscono in file CSV, pronti per altri strumenti.', 'Months and products are saved to CSV files, ready for other tools.')),
    ],
    limits: t(
      'I dati sono storici e riguardano un solo negozio. Dicembre 2011 è incompleto, quindi il calo finale non indica una crisi. Togliendo le righe senza cliente, una parte delle vendite resta fuori.',
      'The data is historical and covers a single shop. December 2011 is incomplete, so the final drop doesn’t indicate a slump. Removing rows with no customer leaves out some of the sales.',
    ),
    links: { repo: 'https://github.com/Federico-Ordonselli/ecommerce-sales-analysis' },
  },
];
