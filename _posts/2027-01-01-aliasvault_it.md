---
layout: post
title: "AliasVault: il password manager che ho scelto"
lang: it
ref: aliasvault
article: true
categories: [alternative, de-gafam]
---

## il mio cerchio di [quasi] impenetrabilità

personalmente uso AliasVault da diversi mesi: ho migrato senza troppo stress le credenziali che avevo in Proton Pass, e ci conservo tutto: password, passkey, dettagli delle carte di pagamento e anche qualche nota cifrata con le seed phrase di alcuni servizi.\\
fa eccezione l'autenticazione a 2 fattori, che affido a un altro progetto open source, [Stratum](https://stratumauth.com/){:target="_blank"}, seguendo la regola del *don't put all your eggs in one basket*.\\
un'altra particolarità di AliasVault è che per registrarsi e accedere non serve un indirizzo email: bastano uno username a scelta e la master password. è un bene per la privacy, ma significa anche che non esiste il classico link di recupero password via posta, e che nessuno, nemmeno gli sviluppatori, può reimpostarla al posto dell'utente.

dopo qualche settimana passata a sistemare le vault dal PC, ho installato l'app sul telefono e lì ho capito quanto sia fondamentale la master password: senza di lei non c'è modo di accedere al database, e nemmeno il server può leggere le credenziali. durante l'impostazione della password avevo generato una sequenza alfanumerica casuale, quindi per me era impossibile digitarla a mano. per qualche ora non mi ricordavo dove l'avessi salvata, e ho scoperto a mie spese che recuperarla è impossibile.\\
alla fine il lampo di genio: ho ricordato dove l'avevo salvata, e solo successivamente ho messo a punto un sistema di recupero per me funzionale senza troppe difficoltà.

il punto è questo: un gestore di password semplifica gli accessi [passkey e autofill], ma obbliga a tenere la master password *fuori dal loop* delle credenziali salvate [su un server online o su un dispositivo, è indifferente]. non può stare in un altro portachiavi virtuale, perché per aprirlo servirebbero credenziali salvate proprio in qualcosa come AliasVault. la soluzione classica è il *pizzino* in una cassaforte [vera, IRL], ma io non ne ho una e non ho intenzione di comprarla. l'alternativa è il tatuaggio stile *Memento*, oppure trovare un punto di rottura sacrificabile in un sistema per il resto blindato.\\
il compromesso sta tutto qui: la semplicità di accesso ai dati è inversamente proporzionale alla complessità del cerchio di impenetrabilità. 
il mio punto di rottura si affida alle scarse possibilità che io non possa più accedere, nello stesso momento, al mio PC desktop e al mio telefono. ho sessioni autenticate su entrambi i dispositivi, e difficilmente potrei perdere l'accesso a tutti e due simultaneamente.\\
la master password di AliasVault è un codice alfanumerico salvato in una nota protetta da password all'interno di un'app di note cifrate che uso per averle sincronizzate tra telefono e PC, mentre in AliasVault ho salvato tutto il resto [compresa la chiave di decrittazione dei codici 2FA che ho in Stratum].

### il password manager che mi accompagnerà nei prossimi anni

il 31 dicembre gli sviluppatori di [AliasVault](https://www.aliasvault.com){:target="_blank"} hanno pubblicato il risultato del loro primo [audit di sicurezza indipendente](https://www.aliasvault.com/blog/first-security-audit){:target="_blank"}. è un'ottima occasione per parlarne, perché il progetto è ancora poco conosciuto al grande pubblico e fa una cosa che pochi altri password manager fanno: oltre a custodire password e passkey, permette la creazione di un alias email diverso per ogni sito, con un server di posta integrato, così da non dare mai il vero indirizzo email a meno che non sia strettamente necessario per il servizio da utilizzare.\\
e nel percorso di emancipazione dai GAFAM, dove le password finiscono quasi sempre nel gestore di Google o di Apple [dove molti salvano le loro credenziali d'accesso], è un tassello che ha molto senso.

### cos'è AliasVault

AliasVault si definisce un password manager "del popolo": open source, crittografato end-to-end e indipendente. il codice è su [GitHub](https://github.com/aliasvault/aliasvault){:target="_blank"} con licenza AGPL-3.0, server compreso, ed è nato nel 2024. lo sviluppatore è Leendert de Borst, e il progetto si finanzia da solo, con qualche donazione [tramite Buy Me a Coffee e Open Collective].\\
si può usare il servizio cloud ufficiale oppure ospitarlo sul proprio server con Docker. in entrambi i casi è gratuito, con tutte le funzioni attuali: quando uscirà la 1.0 arriveranno dei piani opzionali Premium e Family sul cloud ufficiale, per chi vuole limiti più alti, snapshot automatici e domini personalizzati, ma il nucleo del prodotto, dicono, resterà sempre gratis.

### le funzioni, una per una

- **password e passkey**: si possono generare e salvare password e passkey e utilizzarle da desktop, smartphone e tablet. le passkey si creano e si usano tramite estensione del browser e app iOS e Android, e restano sincronizzate nel vault cifrato.
- **alias e server email integrato**: è la funzione che lo distingue. si possono creare identità e indirizzi email univoci per ogni servizio, e le email arrivano direttamente dentro AliasVault, senza doversi appoggiare a un provider terzo.
- **autenticatore TOTP integrato**: i codici a due fattori stanno nello stesso posto delle credenziali, e si possono importare insieme alle password [io però uso un altro software per la 2FA, come spiego all'inizio].
- **modalità offline**: anche le modifiche funzionano senza connessione, sia nell'estensione sia nelle app mobile.
- **app ovunque, in più lingue**: web app responsive, estensioni per Google Chrome, Firefox, Edge e Safari [Brave è tra i browser supportati nelle estensioni con autofill], e app native per iOS e Android, tutte tradotte in più lingue.
- **importazione**: si possono migrare le credenziali da servizi come 1Password, Bitwarden, Google Chrome, KeePass o Proton Pass, con note e codici 2FA compresi.
- **in arrivo**: la condivisione del vault con altre persone, come la famiglia, che gli sviluppatori testano dalla versione 0.31.0 e prevedono per tutti a inizio gennaio, quindi a giorni [in base alla data di pubblicazione di questo post], e il supporto alle chiavi hardware FIDO2/WebAuthn, che è nella roadmap.

### come protegge i dati sensibili

il vault viene cifrato e decifrato solo sul dispositivo dell'utente, con una chiave protetta dalla master password, che non viene **mai inviata al server**: l'accesso avviene con un protocollo [SRP] che permette di dimostrare di conoscerla senza trasmetterla. il server conserva e sincronizza solo dati che non è in grado di leggere.\\
il punto più interessante è il modello di minaccia: AliasVault considera il server non affidabile per impostazione predefinita, quindi il vault e la master password devono restare riservati anche se il server venisse compromesso. è per questo che il progetto si gioca tutto sulla crittografia lato client, ed è proprio questa parte che l'audit ha verificato. il design, con i suoi limiti dichiarati, è descritto per intero nel [whitepaper sulla sicurezza](https://docs.aliasvault.com/security-whitepaper/){:target="_blank"}.\\
[un'eccezione da sapere: le email ricevute su un alias arrivano al server in chiaro, come succede con qualsiasi posta, e vengono cifrate subito dopo, prima di essere salvate. da quel momento solo l'utente può leggerle, ma chi gestisce il server potrebbe, in teoria, vederle nell'istante in cui arrivano. il servizio alias email non dovrebbe in nessun caso sostituire la creazione di un account email di valore.]

### cosa ha detto l'audit

l'audit è stato fatto da Radically Open Security [ROS] di Amsterdam, un'azienda no-profit che ha lavorato anche per Mullvad VPN, Homebrew, Outline di Google e F-Droid, e che devolve il 90% dei suoi profitti alla NLnet Foundation. il lavoro è stato svolto dal 1° al 16 dicembre 2026, con un retest e il rapporto finale il 19 dicembre, e ha riguardato il cuore crittografico di AliasVault: il codice in Rust condiviso, e quello correlato nella web app, nelle estensioni e nelle app mobile.\\
il risultato: nessun problema critico o ad alto rischio. c'è stato un solo rilievo moderato e nove di gravità bassa. il moderato riguardava lo sblocco opzionale con PIN: i tentativi sbagliati venivano contati dopo il controllo del PIN invece che prima, ed era sfruttabile solo da chi ha accesso fisico al dispositivo, non da remoto. è stato corretto, insieme a quattro di quelli bassi, nella versione 0.33.0 pubblicata il 21 dicembre.\\
degli altri cinque, quasi tutti di tipo "defense-in-depth" [livelli di protezione in più sopra la cifratura già esistente], quattro riguardano il modo in cui vault e chiavi vengono salvati, e richiedono di migrare i vault di tutti gli utenti: per questo li rimandano al prossimo formato del vault, invece di fare una correzione in fretta. ROS ha confermato nel retest che la pianificazione è in linea con le sue raccomandazioni.\\
la conclusione dell'auditor è che si tratta di un progetto solido basato su un concetto maturo, con problemi minori e teorici. il rapporto completo è pubblico e non modificato.

### limiti da conoscere

- **lo scopo dell'audit**: ha riguardato solo il nucleo crittografico. il server, le interfacce delle app e l'infrastruttura non sono stati esaminati.
- **la versione**: AliasVault è alla 0.33.1 e la 1.0 non è ancora uscita, quindi è un progetto giovane, anche se con basi solide.
- **la sicurezza assoluta non esiste**: un audit non garantisce che il software sia privo di errori, ma è un segnale molto più serio di un mero "fidati di noi".

<div class="eof">/* ---------- end of file ---------- */</div>