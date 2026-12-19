---
layout: post
title: "28/12/26"
lang: it
ref: 26-w53-digest
article: true
categories: [monday digest]
---

## CieID su Android: l'accesso rapido pensato solo per Google Chrome

chi usa un browser diverso da Google Chrome su Android ha un problema con l'autenticazione rapida di <a href="#" class="text-popup-link" data-popup-text="l'app per entrare nei servizi online con la Carta d'Identità Elettronica.">CieID</a>: dopo aver letto la carta via NFC, l'app non riporta l'utente al browser che stava usando, bensì tenta di aprire Google Chrome.\\
il risultato è un errore: se Google Chrome è disattivato o non installato, l'utente resta nell'app senza che succeda altro.\\
la segnalazione è nata a settembre sul forum di Developers Italia, da un utente che usa Brave come browser predefinito. un altro utente ha segnalato lo stesso comportamento con Firefox Focus, anche se nel thread gli è stato fatto notare che in quel caso dipende da come funziona il browser, che non apre i deep link.\\
c'è chi ha ripiegato sull'accesso tramite nome utente e password anziché tramite NFC [perdendo così la funzione di accesso rapido].\\
all'inizio di questo mese un utente ha decompilato l'app [ver. 1.7.30] per capire il motivo: secondo la sua analisi, il browser di ritorno è impostato di default su Google Chrome, e l'app lo cambia solo se il browser di partenza passa un parametro legacy che browser come Brave e Firefox non inviano [anche per ridurre il fingerprinting]. se Google Chrome non c'è [disattivato nelle impostazioni o non installato sul telefono], un errore verrebbe silenziato e l'app si chiuderebbe senza alcun messaggio.\\
un workaround segnalato nel thread è copiare l'indirizzo della scheda di Google Chrome e incollarlo nella scheda originale del tuo browser. funziona, per carità, ma genera 2 criticità:
- far passare dati di autenticazione dagli appunti non è l'ideale in termini di sicurezza.
- il workaround non è percorribile se non si ha Google Chrome installato sul telefono [necessario per copiare l'URL e incollarlo nel browser che si utilizza]

il punto che mi interessa è questo: **un sistema di identità nazionale che dipende da un singolo browser di un'azienda privata**. per chi sceglie un browser alternativo proprio per la privacy, l'alternativa all'accesso rapido resta l'inserimento di username e password.\\
come abbiamo già visto nel [post dedicato]({{ site.baseurl }}{% post_url 2026-12-09-chrome-to-brave_it %}){:target="_blank" rel="noopener"}, Google Chrome si prende una percentuale di adozione intorno al 70%, ma nel caso specifico parte del restante 30% di utenti viene discriminato dal codice scritto [col culo] da un'app istituzionale.

ref: [link1](https://forum.italia.it/t/cieid-su-android-autenticazione-rapida-funziona-solo-da-google-chrome/49136){:target="_blank"} · [link2]({{ '/assets/files/chrome-brave/browser_rank.pdf' | relative_url }}){:target="_blank"}