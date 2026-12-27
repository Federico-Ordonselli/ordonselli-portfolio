import SectionHeader from '../../../components/SectionHeader';

// Informativa privacy di Famulus, app Android e versione web (link richiesto da Google Play).
// Fonte: store/privacy-policy.md nel repo privato dell'app. Se cambia lì, aggiornare anche qui.
const OWNER = 'Ogzorp';
const CONTACT = 'Ogzorp@gmail.com';
const UPDATED = '27 dicembre 2026';

export const metadata = {
  title: 'Famulus — Informativa sulla privacy',
  description: 'Informativa sulla privacy di Famulus, l’app per la scheda del personaggio di D&D: nessun dato raccolto dall’app Android, account facoltativo sul web.',
  alternates: { canonical: '/compagnia/privacy' },
};

export default function Page() {
  const mail = CONTACT && <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;
  return <div className="inner-page wrap legal-page" lang="it">
    <SectionHeader title="Privacy di Famulus" subtitle="App Android e versione web · informativa" number="—" />
    <dl className="legal-facts">
      <div><dt>Ultimo aggiornamento</dt><dd>{UPDATED}</dd></div>
      {OWNER && <div><dt>Titolare e sviluppatore</dt><dd>{OWNER}</dd></div>}
      {CONTACT && <div><dt>Contatto</dt><dd>{mail}</dd></div>}
    </dl>

    <h2>In breve</h2>
    <p>Famulus non ha pubblicità né statistiche d’uso. <strong>L’app Android</strong> non raccoglie dati: non ha account, non chiede alcun permesso e non accede a Internet. <strong>La versione web</strong> è un sito: senza account i personaggi restano nel tuo browser; con l’account, facoltativo e presente solo lì, vengono salvati anche online per farteli ritrovare.</p>

    <h2>Dati che restano sul tuo dispositivo</h2>
    <ul>
      <li>I personaggi che crei: nome, valori di gioco, armi, incantesimi, inventario, storia e appunti.</li>
      <li>L’immagine del personaggio, se ne carichi una: viene ridotta e salvata insieme al personaggio. L’immagine originale non viene copiata né inviata. I ritratti già inclusi nell’app fanno parte dell’app stessa: del tuo personaggio si salva solo quale hai scelto.</li>
      <li>Il tema scelto (chiaro o scuro).</li>
    </ul>
    <p>Senza account questi dati sono salvati solo nella memoria privata dell’app (o del browser, nella versione web). Lo sviluppatore non può accedervi.</p>

    <h2>Quando i dati lasciano il dispositivo</h2>
    <p>Nell’app Android, solo per azioni tue o per funzioni di sistema che controlli tu (per il sito vedi anche «Versione web»):</p>
    <ul>
      <li><strong>Backup che esporti.</strong> «Esporta backup» crea un file con tutti i personaggi, che salvi o condividi dove decidi tu.</li>
      <li><strong>Backup di Android.</strong> Se sul dispositivo è attivo il backup di Google, il sistema può includere una copia dei personaggi nel backup del tuo account Google, per ripristinarli su un nuovo dispositivo. Il backup è gestito da Google secondo le sue condizioni e si disattiva dalle impostazioni di Android. Lo sviluppatore non riceve questi dati.</li>
      <li><strong>Stampa.</strong> «Stampa scheda» passa la scheda al servizio di stampa del dispositivo.</li>
      <li><strong>Link esterni.</strong> I link a siti esterni (per esempio al testo dell’SRD e della licenza) si aprono nel browser: su quei siti valgono le loro informative.</li>
    </ul>

    <h2>Versione web</h2>
    <p>Il sito <a href="https://famulus-d20.vercel.app" rel="noopener">famulus-d20.vercel.app</a> è ospitato da Vercel. Quando lo apri, Vercel riceve i dati tecnici necessari a mostrartelo, come indirizzo IP, tipo di browser, data e ora, e può conservarli per sicurezza e funzionamento (<a href="https://vercel.com/legal/privacy-policy" rel="noopener">informativa di Vercel</a>). I personaggi non passano da lì.</p>

    <h2>Account (facoltativo, solo nella versione web)</h2>
    <p>Se crei un account salviamo online, per farteli ritrovare sugli altri dispositivi:</p>
    <ul>
      <li><strong>I tuoi personaggi</strong>, con appunti e immagine.</li>
      <li><strong>I dati di accesso</strong>: nome utente e password (la password in forma cifrata, non leggibile) oppure, se entri con Google, l’email, il nome e l’immagine del profilo che Google ci comunica.</li>
      <li><strong>Dati tecnici</strong> degli accessi, come data, ora e indirizzo IP.</li>
    </ul>
    <p>Li conserva per noi Supabase, su server a Francoforte, in Germania (<a href="https://supabase.com/privacy" rel="noopener">informativa di Supabase</a>). Se scegli Google, all’accesso valgono anche le <a href="https://policies.google.com/privacy" rel="noopener">regole di Google</a>. Ogni account può leggere solo i propri personaggi; lo sviluppatore, che gestisce il database, può accedervi tecnicamente e lo fa solo per assistenza o sicurezza. Non usiamo questi dati per altro e non li vendiamo.</p>
    <p>I dati restano finché tieni l’account. <strong>«Elimina account»</strong>, in Altro → Account, cancella subito dal server l’account e tutti i suoi personaggi. Le copie già presenti su altri dispositivi restano lì finché non esci anche da quelli o non cancelli i dati del sito. «Esci» toglie i personaggi dell’account soltanto dal dispositivo che stai usando.</p>

    <h2>Permessi</h2>
    <p>L’app Android non ne chiede nessuno. Immagini e file di backup si scelgono con il selettore di sistema, che consegna all’app solo il file indicato.</p>

    <h2>Conservazione e cancellazione</h2>
    <p>I dati restano finché non li elimini. «Elimina personaggio» cancella un personaggio, anche dall’account se ne stai usando uno. Disinstallare l’app o usare «Cancella dati» nelle impostazioni di Android cancella tutto ciò che l’app ha salvato sul dispositivo; nel browser, cancella i dati del sito. I dati online si cancellano con «Elimina account». I file di backup che hai esportato restano dove li hai messi.</p>

    <h2>Minori</h2>
    <p>Per usare Famulus non serve alcun dato personale, e l’app Android non ne raccoglie. L’account sul web è facoltativo: chi ha meno di 14 anni lo crei con il consenso di un genitore.</p>

    <h2>Modifiche</h2>
    <p>Se il comportamento dell’app cambia, questa informativa viene aggiornata e la data in alto modificata.</p>

    {CONTACT && <><h2>Contatti</h2><p>Per domande su questa informativa: {mail}.</p></>}
  </div>;
}
