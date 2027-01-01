---
layout: post
title: "alternative ai software mainstream"
lang: it
ref: alt
permalink: /alt_it.html
article: true
categories: [de-gafam, android]
---

# Android senza Google: da dove cominciare

chi decide di ridurre la dipendenza da Google su Android di solito parte da ciò che si vede di più: browser, tastiera, app per le note. è comprensibile, ma non è la scelta più efficace: ci sono servizi che concentrano molti più dati di altri, e cambiamenti che diventano più difficili quanto più si rimandano. un indirizzo email legato da quindici anni a banche, enti pubblici e abbonamenti non si migra in un pomeriggio.\\
l'ordine proposto qui segue una logica precisa: **prima ciò che espone più dati, poi ciò che ha un impatto importante, infine ciò che conviene cambiare senza fretta ma senza pause**. si parte da un normale smartphone Android, senza root e senza ROM alternative.\\
una premessa: l'obiettivo non è vivere su Android senza alcuna traccia di Google. su un telefono certificato *Google Play Services* resta lì, con privilegi di sistema. l'obiettivo è decidere quale parte della nostra vita digitale passa dai suoi servizi e quale no.

## perché allontanarsi da Google [e dagli altri GAFAM]

- **il modello di business**: Google, Meta e, in misura minore, anche Amazon, Apple e Microsoft offrono diversi servizi in maniera gratuita, ma chiedono in cambio qualcosa che poteva anche rientrare in un'ottica di *equo scambio* fino a qualche tempo fa, quando la profilazione e il tracciamento degli utenti non erano così aggressivi e invasivi. ad oggi le big tech sono sempre più assetate di **metadati** [chi scrive a chi, quando, da dove e con quale frequenza, ecc.], e queste informazioni dicono molto di più di quanto sembri.
- **concentrazione**: un unico account Google può contenere posta elettronica, cronologia delle posizioni, foto, contatti, calendario, password, cronologia di ricerca e metodi di pagamento. se quell'account viene bloccato per errore, violato o cambiano unilateralmente le sue condizioni di utilizzo, le conseguenze possono essere pesanti. decentralizzare i servizi su più fornitori ha un costo di manutenzione, ma è un compromesso di gestione del rischio che non è più procrastinabile.
- **giurisdizione**: le grandi aziende tecnologiche statunitensi sono soggette al **CLOUD Act** del 2018, che permette alle autorità USA di pretendere dati anche se conservati su server europei. il GDPR aggiunge un livello di protezione, ma non annulla quell'obbligo: per questo, tra le alternative, il paese d'origine dell'azienda che offre un servizio conta quanto la cifratura dei dati.
- **un Android sempre più controllato**: la **verifica obbligatoria degli sviluppatori**. sui dispositivi certificati le app installate da Google Play e dagli store dei produttori aderenti devono provenire da uno sviluppatore che abbia registrato la propria identità presso Google. le installazioni dirette di APK e store come F-Droid dovranno passare da ADB o dal cosiddetto **flusso avanzato** [opzioni sviluppatore, riavvio, cooldown di 24 ore, nuova autenticazione]. F-Droid e NewPipe hanno già dichiarato che non si registreranno.
- **ridurre, non azzerare**: ci saranno app bancarie che richiedono **Play Integrity**, servizi pubblici presenti solo su Google Play e parenti che usano solo Whatsapp. la domanda utile non è «come elimino Google dalla mia vita digitale?», ma «quali dati smetto di consegnargli, e in che modo?».

## come cominciare

- **un cambiamento alla volta**: sostituire browser, client di posta elettronica e tastiera nello stesso weekend è il modo più rapido per tornare a tutto com'era prima. ogni cambio richiede qualche giorno di adattamento.
- **partire da ciò che è critico, anche se è scomodo**: cambiare galleria è facile e migliora poco; cambiare posta è faticoso e migliora molto.
- **tenere l'account vecchio in parallelo**: per qualche tempo l'account Google deve restare attivo: per inoltrare le email, ricevere i codici di verifica dai servizi non ancora aggiornati e recuperare ciò che si è dimenticato. prima di tutto conviene esportare i dati con **Google Takeout** [posta in formato *mbox*, contatti in *vCard*, calendari in *ics*, foto con metadati in *JSON*].

### per le app che dipendono ancora da Google Play Services

alcune app [istituti di credito, trasporti, sanità, pubblica amministrazione] non funzioneranno senza Google. non serve disinstallare Play Services, ma si può limitare ciò che quelle app vedono del resto del telefono:

- **Aurora Store**: scarica app da Google Play senza usare lo store ufficiale né l'account personale.
- lo **spazio privato** di Android 15 e successivi offre qualcosa di simile in modo nativo, ma ne esiste uno solo e non consente di congelare le singole app. se servono due compartimenti si possono combinare spazio privato e profilo di lavoro.

## livello 1: critico
{: .text-red}

ciò che espone più dati o condiziona tutto il resto. se avessi tempo per una sola sezione, sarebbe questa.

### store di app

**sostituisce:** Google Play Store.

- **F-Droid**: il repository di riferimento per il software libero. compila le app dal codice sorgente, segnala tracker e dipendenze non libere e non richiede un account. gratuito, open source.
- **Droid-ify**: client alternativo per gli stessi repository, più leggero, gratuito, open source.
- **Obtainium**: non è uno store ma un **gestore di aggiornamenti**: segue le release di GitHub, GitLab, Codeberg e altre fonti e scarica l'APK direttamente dallo sviluppatore. la fiducia ricade tutta su sviluppatore e fonte configurata. gratuito, open source.
- **Aurora Store**: client libero di Google Play, indispensabile per le app presenti solo lì. l'alternativa pratica è un account Google usa e getta creato solo per Aurora. gratuito, open source.

### browser e motore di ricerca

**sostituisce:** Google Chrome e Google Search.

- **Firefox**: la base più solida su Android perché supporta estensioni complete come uBlock Origin. il punto debole è la telemetria di Mozilla, disattivabile quasi del tutto dalle impostazioni. gratuito, open source.
- **Brave**: la scelta più comoda sul lato Chromium, con un blocco integrato efficace; va configurato per disattivare ricompense, wallet cripto e funzioni di IA. azienda statunitense. gratuito, open source.
- **motori di ricerca**: Startpage [Paesi Bassi, risultati di Google tramite intermediario], DuckDuckGo [USA, indice proprio combinato con Bing], Brave Search [indice proprio].

### DNS cifrato e blocco

**sostituisce:** il DNS del provider internet o quello di Google [8.8.8.8].

chi risponde alle richieste DNS conosce con precisione cosa fa il tuo telefono. usare un DNS cifrato con liste di blocco è uno dei miglioramenti con il miglior rapporto costi/benefici: si configura in pochi secondi e protegge tutte le app, non solo il browser. Android lo rende semplice con l'impostazione **DNS privato** [impostazioni → rete e internet], che usa DNS over TLS e richiede solo un nome host.

- **NextDNS**: profili con liste di blocco, log opzionale e statistiche. il piano gratuito copre 300.000 richieste al mese; oltre quella soglia smette di filtrare fino al mese successivo. azienda statunitense. freemium.
- **Quad9**: servizio DNS pubblico gestito da una fondazione senza scopo di lucro, con sede a Zurigo. blocca i domini legati a malware e phishing in base a liste di threat intelligence e valida DNSSEC, ma non filtra pubblicità né contenuti per adulti. gratuito.

### posta elettronica

**sostituisce:** Gmail.

la posta è la chiave di tutto: accessi, recupero password, fatture, comunicazioni ufficiali. è nel livello critico, anche se è uno dei cambi più lenti. il modo più semplice: aprire il nuovo account, attivare l'inoltro da Gmail e cambiare l'indirizzo nei servizi importanti man mano che compaiono. senza fretta ma senza pause.

- **Proton Mail** [Svizzera]: cifratura end-to-end tra utenti Proton. 1GB di spazio gratuito [con i task da effettuare a pochi giorni dall'apertura dell'account, altrimenti 512MB]; Mail Plus parte da circa 4 € al mese. su Android non supporta client IMAP di terze parti. freemium, app open source.
- **Tuta** [Germania]: cifra anche oggetto e contatti e usa cifratura post-quantistica. 1GB gratuito; Revolutionary costa 3 €/mese con pagamento annuale. niente IMAP. freemium, open source.
- **Aster Mail** [server in Germania, azienda registrata negli USA]: cifratura end-to-end automatica tra account Aster, con scambio di chiavi ibrido post-quantistico; la posta in arrivo da altri provider viene cifrata al momento della ricezione. supporta PGP anche con utenti di altri provider. il piano gratuito include 10 GB, 5 alias e un dominio personalizzato; i piani a pagamento partono da 2,42 $/mese con pagamento annuale [50 GB, più alias e domini, IMAP tramite Aster Bridge]. app e client open source [AGPL v3], disponibili anche su F-Droid. freemium.
- client IMAP: **FairEmail** [molto configurabile, blocca i pixel di tracciamento, interfaccia densa] e **Thunderbird per Android** [erede di K-9 Mail, più amichevole, mantenuto da MZLA, filiale di Mozilla].

### messaggistica

**sostituisce:** Whatsapp, Google Messages [RCS] e Telegram.

- **Signal**: la scelta predefinita. cifratura end-to-end su tutto, metadati minimi, fondazione senza scopo di lucro. richiede un numero di telefono per registrarsi, ma permette di nasconderlo dietro un nome utente. l'ostacolo è più sociale che tecnico. gratuita, open source.
- **Chime**: nessun account né numero di telefono, cifratura end-to-end con chiavi che esistono solo sul telefono, nessun server che conservi cronologie o contatti. funziona anche senza internet, passando i messaggi da telefono a telefono [serve però qualche altro telefono Chime nelle vicinanze]. solo Android 14+, si installa dall'APK sul sito. progetto giovane, di uno sviluppatore solo e senza audit indipendente: si consiglia di affiancarlo a Signal o di utilizzarlo solo per comunicazioni sensibili. gratuita.

### password e 2FA

**sostituisce:** il gestore di password di Google e Google Authenticator. in generale: meglio evitare i gestori integrati nei browser.

se il gestore di password è nello stesso account che si vuole abbandonare, è impossibile uscirne: le credenziali vanno spostate prima di tutto. e i codici 2FA non andrebbero conservati nello stesso posto delle password.

- **AliasVault**: gestore di password e passkey con generatore di alias e server email integrato, che permette di avere un indirizzo email unico per ogni sito e di ricevere la posta direttamente nel proprio vault, senza servizi email di terze parti. cifratura end-to-end [AES-256-GCM] con architettura zero-knowledge: la master password non lascia mai il dispositivo. disponibile come estensione per browser, app mobile e web app, con modalità offline completa. importa da tanti altri gestori, ed esporta in qualsiasi momento. progetto giovane [attivo dal 2024]. gratuito, open source; dopo la 1.0 sono previsti piani Premium e Family opzionali sul cloud ufficiale.
- **Proton Pass**: integrato con l'account Proton, con alias email per registrarsi senza dare l'indirizzo vero. piano gratuito generoso con 2 vault. freemium, open source.
- **Stratum**: autenticatore 2FA solo per Android, senza pubblicità né legami aziendali. funziona interamente offline: richiede un solo permesso e non ha bisogno di accedere a internet. supporta TOTP, HOTP, mOTP e altri formati, con backup cifrati, importazione da altre app, esportazione in qualsiasi momento, protezione con password e biometria, icone dei servizi, categorie e personalizzazione di densità e colori. include anche un'app companion per Wear OS, che mostra i codici dall'orologio. non sincronizza tra dispositivi via cloud. gratuita, open source [GPL 3.0].

## livello 2: importante
{: .text-orange}

impatto alto, ma senza l'urgenza del blocco precedente. spesso si tratta di dati accumulati in anni, quindi si può procedere con più calma.

### cloud

**sostituisce:** Google Drive, OneDrive o iCloud.

- **Koofr** [Slovenia]: 10 GB gratuiti permanenti, piani da 0,50 €/mese. non cifra end-to-end di default, tranne nella cartella **Koofr Vault**, ma ha un ottimo supporto **WebDAV**. freemium.
- **Filen** [Germania]: cifratura end-to-end su tutto, 10 GB gratuiti, piani da 1,99 €/mese per 200 GB. client open source. freemium.
- **Proton Drive** [Svizzera]: ha senso se si usa già Proton per la posta. cifratura end-to-end, piano gratuito modesto. freemium.
- **pCloud** [Svizzera]: server in Lussemburgo o in Texas a scelta, 10 GB gratuiti al massimo, piani Lifetime a pagamento unico. cifratura end-to-end solo nella cartella Crypto, a pagamento a parte [circa 150 $ una tantum]. freemium.

### foto

**sostituisce:** Google Foto.

le foto sono probabilmente il più grande volume di dati personali che consegniamo a Google, con posizioni, volti e date. Google Takeout le esporta, ma i metadati arrivano in file JSON separati da ricomporre; **Ente** e **Immich** lo fanno in automatico all'importazione. io personalmente sincronizzo la directory /DCIM del mio dispositivo con un servizio cloud di quelli sopra elencati, e sfoglio le immagini in locale con Lumen.

- **Ente Photos**: cifratura end-to-end, riconoscimento facciale e ricerca semantica sul dispositivo, 10 GB gratuiti e piani da circa 2,50 $/mese per 50 GB. può essere autoospitato. freemium, open source.
- **Immich**: l'alternativa autoospitata più matura. dal 2024 fa parte di FUTO, ha pubblicato la prima versione stabile a ottobre 2025 e nel 2026 ha lanciato il ramo 3.x. l'esperienza su mobile ricorda molto Google Foto. gratuito, open source.
- **Lumen**: galleria locale con funzioni "smart" tutte sul dispositivo: ricerca per descrizione, ricerca del testo nelle foto e nei video, raggruppamento per persona, ritaglio di persone e oggetti. niente account, niente Google Play Services, niente cloud né analytics. i modelli di IA vanno scaricati una volta [440-860 MB]. non è su Google Play né nello store principale di F-Droid: si installa dall'APK o dal suo repository F-Droid. progetto giovane. gratuita, open source [Apache 2.0].

### calendario e contatti

**sostituisce:** Google Calendar e Google Contacts.

- **Proton Calendar** e **Tuta Calendar**: inclusi nei rispettivi account, con cifratura end-to-end. freemium.
- **Alright Calendar** [Goodwy]: calendario locale, senza account, pubblicità né tracker, con viste giorno, settimana, mese, anno e agenda e interfaccia molto personalizzabile [temi, layout, font]. gli eventi restano sul dispositivo, con possibilità di backup locale automatizzato. gratuita, con acquisti in-app.

### tastiera

**sostituisce:** Gboard.

dalla tastiera passa quasi tutto: password, messaggi, ricerche, indirizzi. Gboard elabora molto in locale, ma ha il permesso di rete e invia telemetria e dati d'uso a Google. una tastiera senza permesso di accedere a internet elimina il problema alla radice.

- **Brams**: tastiera senza tracciamento, analytics, account né pubblicità, dichiarata come priva di codice per accedere a internet: la rete serve solo per scaricare i file delle lingue. 72 lingue con correzione e suggerimenti sul telefono, scrittura a scorrimento, dettatura vocale e traduzione offline, appunti e modalità in incognito. punta molto sull'estetica, con tasti 3D, suoni da tastiera meccanica, temi e luci RGB. progetto giovane [lanciato a settembre 2026]. gratuita, con acquisti in-app, codice chiuso.
- **HeliBoard**: fork di OpenBoard, senza permesso di rete, con scrittura a scorrimento [serve una libreria da installare a parte], appunti, dizionari e molta personalizzazione. molto attivo [versione 4.1 uscita ad agosto 2026]. la scelta predefinita dell'autore. gratuita, open source.
- **Gboard Lite patchata con Morphe** [patch di kveld9]: la tastiera di Google privata di ciò che la collega al suo ecosistema. le patch bloccano tracker, metriche e segnalazione degli arresti anomali, disattivano il backup su Google Drive e gli aggiornamenti remoti delle impostazioni, e permettono di rimuovere permessi come contatti e microfono. con **Offline Only** la tastiera si scollega del tutto da internet [dopo aver scaricato i dizionari] e può funzionare senza Google Play Services. si può installare accanto all'originale, cambiando activity name durante il patching. richiede di applicare le patch da sé, sul telefono, con Morphe Manager e la versione esatta dell'APK: non esistono APK già pronti. il codice resta quello chiuso di Google, mentre le patch sono open source [GPL 3.0]. gratuita.

### mappe

**sostituisce:** Google Maps [un altro osso duro].

onestamente è la sostituzione più difficile da consigliare: Google Maps combina cartografia, database di attività commerciali, recensioni e traffico in tempo reale, cosa che nessun progetto open source eguaglia oggi.

- **CoMaps**: fork comunitario di *Organic Maps*, nato nel 2025 dopo i conflitti di governance del progetto originale. mappe OpenStreetMap offline, navigazione per auto, bici e a piedi, nessun tracciamento. no traffico in tempo reale. gratuita, open source.
- **Vela Maps** [beta]: il progetto più interessante degli ultimi tempi. usa mappe aperte come base, ma interroga in forma anonima gli *endpoint* pubblici di Google per ottenere attività commerciali, orari, recensioni e traffico. il suo autore lo descrive come «ciò che NewPipe è per YouTube, applicato a Maps». Google continua a ricevere ricerche e IP, ma svincolate da un account. gratuita, open source.
- **Ungoogled Maps** [patch di bearinmindcat]: Google Maps con patch che tolgono pubblicità, riassunti di Gemini, richieste di accesso, telemetria e permessi legati all'account [posizione in background, microfono, ID pubblicitario]. può funzionare senza Google Play Services o con microG-RE, e si installa accanto all'originale. permette di salvare i luoghi senza account, con cronologia degli spostamenti [Timeline] solo sul telefono ed esportazione in GPX e KML, e di far passare il traffico di Maps da un proxy [per esempio Tor tramite Orbot]. aggiunge avvisi per autovelox e telecamere da OpenStreetMap, avvisi di Waze e altre modifiche UI opzionali. richiede di applicare le patch da sé con Morphe Manager sulla versione esatta. mappe, ricerca e percorsi restano quelli di Google, che continua a ricevere le richieste [e l'IP, ma non i dati dell'account]. gratuita, patch open source.

### note

**sostituisce:** Google Keep.

- **Anytype** [Svizzera]: app di note e organizzazione a blocchi, con database, viste tabella, kanban e galleria, collegamenti tra oggetti e modelli. cifratura end-to-end, con chiavi che esistono solo sui tuoi dispositivi, e account creabile offline. funziona offline e sincronizza in peer-to-peer sulla rete locale, oppure tramite backup autoospitati. sviluppata da un'associazione svizzera. gratuita, open source.
- **Notesnook**: note con editor ricco [tabelle, liste di attività, codice, formule, supporto Markdown], cifratura end-to-end e zero-knowledge, sincronizzazione sui dispositivi, blocco dell'app con PIN o impronta, cassaforte con password separata per le note più riservate [feature a pagamento], note collegate tra loro e web clipper. il piano gratuito ha note e dispositivi illimitati, ma solo 50 MB di allegati al mese. client e server sincronizzati open source [GPLv3]; il server autoospitato e un audit di sicurezza indipendente sono ancora «in programma». freemium.

## livello 3: consigliato
{: .text-cyan}

miglioramenti sostanziali, ma con minore impatto sui dati. è il blocco ideale quando i precedenti si sono assestati.

- **video** [sostituisce l'app di YouTube]: **NewPipe** accede a YouTube senza account, senza Play Services e senza pubblicità, con riproduzione in background e download; **Tubular** è un fork con SponsorBlock e Return YouTube Dislike integrati; **SmartTube** è il riferimento per Android TV, ma a novembre 2025 le chiavi di firma del suo sviluppatore sono state compromesse ed è circolata una versione con codice sospetto. la soluzione è stata una nuova app con altra firma e altro ID pacchetto; va installata solo dal GitHub ufficiale. tutte gratuite, open source.
- **musica** [sostituisce YouTube Music e Spotify]: **Metrolist**, client di YouTube Music con riproduzione in background, download, testi sincronizzati e Android Auto. usa comunque il catalogo di Google, anche se senza pubblicità e senza account obbligatorio, ed è in **modalità manutenzione**. si installa da Obtainium, f-Droid con repo IzzyOnDroid o da .apk preso su GitHub. gratuita, open source.
- **podcast** [sostituisce Google Podcasts e Spotify]: **AntennaPod**, la più immediata e matura: abbonamenti RSS, ricerca tramite Podcast Index, sincronizzazione opzionale con gpodder o Nextcloud. gratuita, open source.
- **RSS** [sostituisce Google Discover]: **Feeder**, lettore di feed RSS, Atom e JSON Feed che funziona sul dispositivo, senza account né server. gratuita, open source.
- **gestione file** [sostituisce Files di Google]: **MiXplorer**, il più completo, con supporto a SMB, FTP, SFTP e WebDAV, editor di testo, visualizzatore e cifratura. codice chiuso; la versione completa è gratuita dal sito ufficiale, l'edizione Silver su Google Play costa circa 4,80 €. alternativa libera: **Fossify File Manager**, più semplice.
- **fotocamera**: **Open Camera**, con controllo manuale completo, HDR e impostazioni di messa a fuoco ed esposizione, senza bisogno di connessione. su molti telefoni non eguaglia l'elaborazione dell'app originale. gratuita, open source.
- **scanner di documenti** [sostituisce lo scanner di Google Drive e Microsoft Lens]: **MakeACopy** rileva i bordi, corregge la prospettiva, fa OCR offline ed esporta in PDF ricercabile. niente esce dal telefono. gratuita, open source.
- **rimuovere il bloatware senza root**: **Shizuku** permette ad altre app di usare i permessi ADB senza collegarsi a un computer, tramite il debug wireless [Android 11 o successivo]; va riattivato a ogni riavvio se non c'è root. **Canta** si appoggia a Shizuku per disinstallare le app di sistema per l'utente corrente, con indicazioni su cosa è sicuro rimuovere. non cancella la partizione di sistema, quindi tutto è reversibile, ma togliere un componente essenziale può obbligare a un ripristino di fabbrica. gratuite, open source.

## conclusioni

1. l'ordine conta più dell'elenco. **posta, password** e **store di app** sono i cambi di maggior impatto, e anche i più faticosi.
2. il DNS cifrato con blocco è il miglioramento più redditizio: configurazione minima, effetto su tutte le app.
3. Google Play Services non sparirà da un telefono certificato. la cosa utile è isolare le app che ne hanno bisogno con profili di lavoro o spazio privato.
4. la verifica degli sviluppatori cambia il calendario: oggi F-Droid e l'installazione diretta funzionano senza problemi in Europa, nel 2027 ne avranno molti di più. costruire ora l'ecosistema alternativo è più facile che farlo più avanti.
5. anche le alternative cambiano: prezzi che salgono, app che vanno in manutenzione, progetti che cambiano proprietario, nuove proposte. rivedere le proprie scelte fa parte del processo.
6. open source e privacy non sono sinonimi: ci sono app libere che inviano dati a terzi se si attivano certe funzioni, e app chiuse con un comportamento del tutto ragionevole. licenza, giurisdizione e modello di business vanno valutati insieme.

<p style="font-size: 0.75em">
questo articolo si basa su <a href="https://alt43.es/android-sin-google-aplicaciones-y-servicios-por-orden-de-prioridad/">questa fonte</a>, pubblicato con licenza CC BY-NC-SA 4.0.<br>il testo originale, in spagnolo, è stato tradotto, riadattato e sintetizzato, con l'aggiunta di valutazioni mie; non è un'opera approvata dall'autore. questo articolo è distribuito con la stessa licenza.
</p>
<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.it"><img src="/assets/files/alt/cc.png" alt="licenza CC BY-NC-SA 4.0" width="88" height="31"></a>

<div class="eof">/* ---------- end of file ---------- */</div>