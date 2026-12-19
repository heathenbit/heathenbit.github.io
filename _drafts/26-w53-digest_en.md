---
layout: post
title: "28/12/26"
lang: en
ref: 26-w53-digest
article: true
categories: [monday digest]
---

## CieID on Android: quick login designed only for Google Chrome

anyone using a browser other than Google Chrome on Android has a problem with quick authentication in <a href="#" class="text-popup-link" data-popup-text="the app for accessing online services with the Italian electronic identity card [Carta d'Identità Elettronica].">CieID</a>: after reading the card via NFC, the app doesn't send the user back to the browser they were using, and instead tries to open Google Chrome.\\
the result is an error: if Google Chrome is disabled or not installed, the user is left stuck in the app and nothing happens.\\
the report started in September on the Developers Italia forum, from a user with Brave as their default browser. another user reported the same behavior with Firefox Focus, although someone pointed out in the thread that in that case it comes down to how the browser works, since it doesn't open deep links.\\
some people have fallen back to logging in with username and password instead of NFC [thus losing the quick login feature].\\
earlier this month a user decompiled the app [ver. 1.7.30] to figure out why: according to their analysis, the return browser is set to Google Chrome by default, and the app only changes it if the starting browser passes a legacy parameter that browsers like Brave and Firefox don't send [also to reduce fingerprinting]. if Google Chrome isn't there [disabled in the settings or not installed on the phone], an error would be silenced and the app would close without any message.\\
one workaround mentioned in the thread is to copy the address of the Google Chrome tab and paste it into the original tab of your browser. it works, sure, but it comes with 2 issues:

- passing authentication data through the clipboard isn't ideal from a security standpoint.
- the workaround isn't an option if Google Chrome isn't installed on your phone [you need it to copy the URL and paste it into the browser you actually use]

here's what interests me: **a national identity system that depends on a single browser from a private company**. for anyone who picks an alternative browser precisely for privacy, the alternative to quick login is still typing in username and password.\\
as we already saw in the [dedicated post]({{ site.baseurl }}{% post_url 2026-12-09-chrome-to-brave_en %}){:target="_blank" rel="noopener"}, Google Chrome takes a share of around 70%, but in this specific case part of the remaining 30% of users gets discriminated against by the half-assed code of an institutional app.

ref: [link1](https://forum.italia.it/t/cieid-su-android-autenticazione-rapida-funziona-solo-da-google-chrome/49136){:target="_blank"} · [link2]({{ '/assets/files/chrome-brave/browser_rank.pdf' | relative_url }}){:target="_blank"}