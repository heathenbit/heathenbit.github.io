---
layout: post
title: "infomaniak mail e la configurazione con client email di terze parti"
lang: it
ref: ik-thunderbird
article: true
categories: [email, infomaniak, de-google]
---

## Configurazione di Infomaniak email su client di terze parti

nel solito, lento, macchinoso, farraginoso ed estenuante processo di emancipazione dalle big tech, qualche tempo fa decisi di migrare il mio account di posta *istituzionale* `nome.cognome@outlook.com` [aperto anni fa solo perché un mio omonimo mi aveva già anticipato su gmail.. ma ad oggi questa cosa non rappresenta più un big deal] a un dominio fuori dalla giurisdizione US.\\
decisi quindi di optare per infomaniak, un servizio di posta elettronica *pimped*, con annesso calendario, contatti, cloud storage, e via dicendo, con giurisdizione elvetica.\\
a differenza di altre soluzioni con layer di sicurezza e cifratura maggiori, come proton, aster o atomicmail [tanto per citarne alcuni], mi serviva un indirizzo che potessi configurare gratis e senza troppi sbattimenti su client di posta di terze parti [come thunderbird] tramite protocollo IMAP.\\
per farlo è necessario creare una specifica app-password, dal momento che la master password di accesso all'account non è utilizzabile per questioni, ovviamente, di sicurezza.\\
per fare ciò, è necessario collegarsi alla pagina `https://config.infomaniak.com/` ed aggiungere da lì il proprio dispositivo sul quale sincronizzare la posta. tramite il wizard si può scegliere il nome da dare al dispositivo che si vuole configurare, come ad esempio *android - thunderbird*, oppure *PC - outlook* e automaticamente la pagina genererà una password specifica per la sincronizzazione delle email.\\
in questo modo:
1. la master password dell'account non viene salvata all'interno di alcun portachiavi di terze parti, potenzialmente esposto ad attacchi
2. si può revocare l'accesso al singolo dispositivo / app recandosi nella console e rimuovendo le credenziali

scrivo questo post più che altro perché ho perso diverse decine di minuti per capire come fare, dal momento che intuitivamente io andavo a generare una password specifica per la mia app da un percorso diverso, ovvero da `https://manager.infomaniak.com/` -> Password dell'applicazione, e mi ritrovavo costantemente con un errore di login [sia su thunderbird che su altri client che stavo testando per accedere].\\
questa pagina nasce principalmente per questo motivo: un blocco note personale, sempre accessibile, dove andare a ricercare per me stesso informazioni utili alle mie configurazioni specifiche.

<div class="eof">/* ---------- end of file ---------- */</div>