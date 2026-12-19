---
layout: post
title: "da Google Chrome a Brave: costi e benefici"
lang: it
ref: chrome-to-brave
article: true
categories: [browser, privacy, de-google]
---

![Google Chrome vs Brave]({{ '/assets/files/chrome-brave/chrome-brave.png' | relative_url }}){: style="width: 50%;"}

## Google Chrome über alles

Google Chrome è senza dubbio ~~il nuovo Internet Explorer~~ il browser web più utilizzato al mondo [intorno al 70%, secondo le [ultime stime]({{ '/assets/files/chrome-brave/browser_rank.pdf' | relative_url }}){:target="_blank" rel="noopener"}] mentre Brave si attesta sotto al punto percentuale. entrambi sono basati su Chromium e usano quindi lo stesso motore di rendering [Blink, nato nel 2013 da un fork di WebCore, il cuore di WebKit] e lo stesso motore JavaScript [V8]. in buona sostanza il vantaggio di uno sull'altro non sta nella compatibilità con i siti né in una differenza sostanziale di prestazioni, ma piuttosto negli strumenti a disposizione: da una parte l'ecosistema e l'interconnessione con i servizi Google [a patto di prestare il fianco a tracciamento e profilazione], dall'altra la tutela della privacy e una mitigazione della condivisione dei dati. ma nel dettaglio, cosa cambia nella vita di tutti i giorni se si passa dall'uno all'altro, e cosa si perde nel farlo?

la differenza principale sono le impostazioni predefinite: Brave blocca annunci e tracker senza che si debba installare nulla, grazie a Shields [una funzione integrata nel browser, non un'estensione]. Google Chrome, invece, lascia da sempre questo compito alle estensioni.\\
e qui c'è il punto che pesa di più: Google sta portando avanti Manifest V3, il nuovo modello di estensioni di Chrome, che limita le capacità di blocco di strumenti come uBlock Origin. Raymond Hill, lo sviluppatore di uBlock Origin, ha stimato che l'efficacia del blocco si riduca di circa il 30-40% sotto quei vincoli. Shields, essendo parte del browser, non dipende da Manifest V3 e non ne risente.\\
Manifest V3 [MV3] è il formato con cui le estensioni di Chrome vengono scritte e controllate dal browser. non cambia solo qualche permesso, cambia l'architettura:
- in MV2 un'estensione poteva intercettare ogni richiesta di rete con `webRequest` in modalità bloccante, e decidere con il proprio codice se lasciarla passare.
- in MV3 questa modalità non è più disponibile per le estensioni normali. al suo posto c'è `declarativeNetRequest`: l'estensione consegna a Chrome una lista di regole [per esempio "blocca questo dominio"] e il browser le applica da solo.
- le pagine di background persistenti diventano service worker, che Google Chrome può sospendere quando non servono.

Google presenta tutto questo come un guadagno di privacy e prestazioni, ed è fattualmente vero.. però solo in parte: le regole valutate dal browser sono più veloci e non richiedono permessi sugli host, ma il costo è la flessibilità. con le regole dichiarative ci sono dei tetti al numero di regole, e uBlock Origin Lite, la versione per MV3, **non accetta liste di filtri personalizzate** e non può aggiornare i filtri indipendentemente dall'estensione.

per Brave la situazione è diversa: Shields non è un'estensione, quindi non dipende da MV2 o MV3. inoltre Brave ospita sui propri server alcune estensioni MV2, uBlock Origin completo compreso, installabili da `brave://settings/extensions/v2`. è una scelta di Brave e non un obbligo, quindi la scelta se utilizzarle o meno è lasciata in mano all'utente.\\
ma a cosa si rinuncia col passaggio da Google Chrome a Brave, e quali sono in grandi linee gli svantaggi di questa scelta?

- l'integrazione con l'account Google è meno immediata [sincronizzazione, profili, password]. Brave ha la sua sincronizzazione, ma è un sistema separato [e obiettivamente, pur funzionando, non si avvicina all'immediatezza di Google Chrome].
- Brave include funzioni che molti non vogliono: wallet di criptovalute, BAT [Basic Attention Token] e strumenti di intelligenza artificiale. sono le prime cose che disattivo non appena installo il browser, ma è comunque una seccatura.
- la storia dell'azienda ha qualche ombra: nel 2020 si scoprì che Brave aggiungeva un codice di affiliazione agli URL di alcuni siti di criptovalute digitati dagli utenti. l'azienda ha corretto il comportamento, ma resta comunque un precedente piuttosto controverso.
- il modello di business dipende ancora dalla pubblicità e da un token proprio, quindi non è una scelta priva di interessi o completamente etica.
- alcuni siti, pochi, possono rompersi con Shields attivo. basta disattivarlo per quel sito, ma è un attrito che l'utilizzo di Google Chrome bypassa senza interazione alcuna [un po' come i siti ottimizzati per Internet Explorer 6 fino a qualche decina di anni fa].

in ogni caso, secondo me il costo del passaggio è decisamente basso: Brave è basato su Chromium [Blink], quindi le estensioni del Chrome Web Store si installano senza problemi, e importare segnalibri, cronologia e password richiede pochi minuti. il vero costo è un po' di tempo per le impostazioni e la rinuncia a qualche comodità dell'ecosistema Google.
per chi vuole meno tracciamento e un blocco degli annunci che non dipende dalle scelte di Google, il rapporto costi/benefici è favorevole: si cambia poco e si guadagna molto in privacy predefinita. per chi vive dentro i servizi Google e usa il browser soprattutto per quelli, usare Brave al posto di Google Chrome è una scelta ovviamente controintuitiva.
e se le funzioni extra o il precedente controverso di Brave sollevano perplessità, esistono comunque [e fortunatamente, aggiungerei] anche altre strade [Firefox senza dubbio], ma questo è un altro discorso.

## nota di colore

ricordo ancora i primi tempi in cui Chrome arrivò su Android, quando il vecchio Android Market era appena diventato Google Play Store. inserendo la parola "Chrome" nella barra di ricerca per installare il browser, il primo risultato che veniva proposto era l'ebook de *La notte che bruciammo Chrome*, la raccolta di racconti sci-fi cyberpunk di William Gibson.

<div class="eof">/* ---------- end of file ---------- */</div>