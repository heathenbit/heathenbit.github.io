---
layout: post
title: "alternatives to mainstream software"
lang: en
ref: alt
permalink: /alt_en.html
article: true
categories: [de-gafam, android]
---

# Android without Google: where to start

anyone who decides to cut down on Google at the Android level usually starts with whatever is most visible: browser, keyboard, notes app. it makes sense, but it's not the most effective move: some services hold far more data than others, and some changes get harder the longer you put them off. an email address tied for fifteen years to banks, public offices and subscriptions can't be migrated in an afternoon.\\
the order proposed here follows a precise logic: **first whatever exposes the most data, then whatever has a major impact, and last whatever is worth changing without rushing but without stopping**. it all starts from an ordinary Android smartphone, no root and no custom ROMs.\\
one premise: the goal isn't to live on Android with zero trace of Google. on a certified phone *Google Play Services* stays right where it is, with system privileges. the goal is to decide which part of our digital life goes through its services and which part doesn't.

## why move away from Google [and the other GAFAM]

- **the business model**: Google, Meta and, to a lesser extent, Amazon, Apple and Microsoft offer plenty of services for free, but they ask for something in return. until a while ago it might even have passed as a fair trade, back when profiling and tracking weren't so aggressive and invasive. today big tech is thirstier and thirstier for **metadata** [who writes to whom, when, from where and how often, etc.], and that information says far more than it seems.
- **concentration**: a single Google account can hold email, location history, photos, contacts, calendar, passwords, search history and payment methods. if that account gets blocked by mistake, breached, or its terms of use get changed unilaterally, the consequences can be heavy. spreading services across several providers costs some effort, but it's a risk-management trade-off that can't be put off anymore.
- **jurisdiction**: big US tech companies are subject to the 2018 **CLOUD Act**, which lets US authorities demand data even when it's stored on European servers. GDPR adds a layer of protection, but doesn't cancel that obligation: that's why, among the alternatives, the home country of the company offering a service matters as much as encryption.
- **an increasingly controlled Android**: **mandatory developer verification**. on certified devices, apps installed from Google Play and from the stores of participating manufacturers must come from a developer who has registered their identity with Google. direct APK installs and stores like F-Droid will have to go through ADB or the so-called **advanced flow** [developer options, reboot, 24-hour cooldown, re-authentication]. F-Droid and NewPipe have already said they won't register.
- **reduce, don't eliminate**: there will be banking apps that require **Play Integrity**, public services that exist only on Google Play, and relatives who only use WhatsApp. the useful question isn't «how do I remove Google from my digital life?», but «which data do I stop handing over to it, and how?».

## how to start

- **one change at a time**: replacing browser, email client and keyboard in the same weekend is the fastest way to go right back to how things were. every change needs a few days to settle in.
- **start from what's critical, even if it's inconvenient**: switching gallery is easy and improves little; switching email is tiring and improves a lot.
- **keep the old account in parallel**: for a few times the Google account should stay active: to forward emails, to receive verification codes from services that haven't been updated yet, and to recover whatever you forgot. before anything else it's worth exporting your data with **Google Takeout** [mail in *mbox* format, contacts in *vCard*, calendars in *ics*, photos with metadata in *JSON*].

### for apps that still depend on Google Play Services

some apps [banks, transport, healthcare, public administration] won't work without Google. there's no need to uninstall Play Services, but you can limit what those apps see of the rest of the phone:

- **Aurora Store**: downloads apps from Google Play without using the official store or your personal account.
- android 15's **private space** and later versions offer something similar natively, but there's only one of them and it doesn't let you freeze individual apps. if you need two compartments you can combine private space and work profile.

## level 1: critical
{: .text-red}

whatever exposes the most data or conditions everything else. if I only had time for one section, it would be this one.

### app stores

**replaces:** Google Play Store.

- **F-Droid**: the reference repository for free software. it builds apps from source code, flags trackers and non-free dependencies, and needs no account. free, open source.
- **Droid-ify**: an alternative client for the same repositories, lighter. free, open source.
- **Obtainium**: not a store but an **update manager**: it follows releases on GitHub, GitLab, Codeberg and other sources and downloads the APK straight from the developer. all the trust falls on the developer and the source you configure. free, open source.
- **Aurora Store**: a free client for Google Play, essential for apps that exist only there. the practical alternative is a throwaway Google account created just for Aurora. free, open source.

### browser and search engine

**replaces:** Google Chrome and Google Search.

- **Firefox**: the most solid base on Android because it supports full extensions like uBlock Origin. the weak point is Mozilla's telemetry, which can be almost entirely switched off in the settings. free, open source.
- **Brave**: the most comfortable choice on the Chromium side, with effective built-in blocking; it needs configuring to turn off rewards, crypto wallet and AI features. US company. free, open source.
- **search engines**: Startpage [Netherlands, Google results through an intermediary], DuckDuckGo [US, its own index combined with Bing], Brave Search [its own index].

### encrypted DNS and blocking

**replaces:** your internet provider's DNS or Google's [8.8.8.8].

whoever answers DNS requests knows exactly what your phone is doing. using encrypted DNS with blocklists is one of the improvements with the best cost/benefit ratio: it takes seconds to set up and protects every app, not just the browser. Android makes it easy with the **private DNS** setting [settings → network and internet], which uses DNS over TLS and only needs a hostname.

- **NextDNS**: profiles with blocklists, optional logging and statistics. the free plan covers 300,000 requests a month; past that threshold it stops filtering until the next month. US company. freemium.
- **Quad9**: a public DNS service run by a non-profit foundation based in Zurich. it blocks domains tied to malware and phishing using threat intelligence lists and validates DNSSEC, but it doesn't filter ads or adult content. free.

### email

**replaces:** Gmail.

email is the key to everything: logins, password recovery, invoices, official communications. that's why it sits in the critical level, even though it's one of the slowest switches. the simplest way: open the new account, turn on forwarding from Gmail and change the address on important services as they come up. without rushing but without stopping.

- **Proton Mail** [Switzerland]: end-to-end encryption between Proton users. 1GB of free space [with a few tasks to complete within days of opening the account, otherwise 512MB]; Mail Plus starts at around 4 € a month. on Android it doesn't support third-party IMAP clients. freemium, open source apps.
- **Tuta** [Germany]: also encrypts subject lines and contacts and uses post-quantum encryption. 1GB free; Revolutionary costs 3 €/month billed annually. no IMAP. freemium, open source.
- **Aster Mail** [servers in Germany, company registered in the US]: automatic end-to-end encryption between Aster accounts, with hybrid post-quantum key exchange; incoming mail from other providers gets encrypted on arrival. it supports PGP even with users on other providers. the free plan includes 10 GB, 5 aliases and a custom domain; paid plans start at 2.42 $/month billed annually [50 GB, more aliases and domains, IMAP through Aster Bridge]. open source apps and clients [AGPL v3], also available on F-Droid. freemium.
- IMAP clients: **FairEmail** [very configurable, blocks tracking pixels, dense interface] and **Thunderbird for Android** [heir to K-9 Mail, friendlier, maintained by MZLA, a Mozilla subsidiary].

### messaging

**replaces:** WhatsApp, Google Messages [RCS] and Telegram.

- **Signal**: the default choice. end-to-end encryption on everything, minimal metadata, non-profit foundation. it requires a phone number to sign up, but lets you hide it behind a username. the obstacle is more social than technical. free, open source.
- **Chime**: no account or phone number, end-to-end encryption with keys that exist only on the phone, no server holding histories or contacts. it works even without internet, passing messages from phone to phone [though you need a few other Chime phones nearby]. Android 14+ only, installed from the APK on the website. a young project, by a single developer and with no independent audit: best paired with Signal or used only for sensitive communications. free.

### passwords and 2FA

**replaces:** Google's password manager and Google Authenticator. in general: better to avoid the managers built into browsers.

if your password manager lives in the same account you want to leave, you can't get out: credentials have to be moved first of all. and 2FA codes shouldn't be kept in the same place as your passwords.

- **AliasVault**: password and passkey manager with an alias generator and built-in email server, which lets you have a unique email address for every site and receive mail directly in your vault, without third-party email services. end-to-end encryption [AES-256-GCM] with a zero-knowledge architecture: the master password never leaves the device. available as a browser extension, mobile app and web app, with a full offline mode. it imports from plenty of other managers and exports at any time. a young project [active since 2024]. free, open source; after 1.0, optional Premium and Family plans are planned on the official cloud.
- **Proton Pass**: integrated with the Proton account, with email aliases to sign up without giving your real address. generous free plan with 2 vaults. freemium, open source.
- **Stratum**: Android-only 2FA authenticator, with no ads and no corporate ties. it works entirely offline: it asks for a single permission and doesn't need internet access. it supports TOTP, HOTP, mOTP and other formats, with encrypted backups, import from other apps, export at any time, password and biometric protection, service icons, categories and customizable density and colors. it also includes a Wear OS companion app that shows codes on your watch. it doesn't sync between devices via cloud. free, open source [GPL 3.0].

## level 2: important
{: .text-orange}

high impact, but without the urgency of the previous block. it often means data piled up over years, so you can go about it more calmly.

### cloud

**replaces:** Google Drive, OneDrive or iCloud.

- **Koofr** [Slovenia]: 10 GB free permanently, plans from 0.50 €/month. it doesn't do end-to-end encryption by default, except in the **Koofr Vault** folder, but it has excellent **WebDAV** support. freemium.
- **Filen** [Germany]: end-to-end encryption on everything, 10 GB free, plans from 1.99 €/month for 200 GB. open source clients. freemium.
- **Proton Drive** [Switzerland]: makes sense if you already use Proton for email. end-to-end encryption, modest free plan. freemium.
- **pCloud** [Switzerland]: servers in Luxembourg or Texas, your choice, 10 GB free at most, Lifetime plans with a one-time payment. end-to-end encryption only in the Crypto folder, sold separately [around 150 $ one-off]. freemium.

### photos

**replaces:** Google Photos.

photos are probably the biggest volume of personal data we hand over to Google, with locations, faces and dates. Google Takeout exports them, but the metadata arrives in separate JSON files that need putting back together; **Ente** and **Immich** do it automatically on import. I personally sync my device's /DCIM folder with one of the cloud services listed above, and browse the images locally with Lumen.

- **Ente Photos**: end-to-end encryption, on-device face recognition and semantic search, 10 GB free and plans from around 2.50 $/month for 50 GB. it can be self-hosted. freemium, open source.
- **Immich**: the most mature self-hosted alternative. it's been part of FUTO since 2024, released its first stable version in October 2025 and launched the 3.x branch in 2026. the mobile experience is very close to Google Photos. free, open source.
- **Lumen**: local gallery with "smart" features that all run on the device: search by description, search for text in photos and videos, grouping by person, cropping of people and objects. no account, no Google Play Services, no cloud or analytics. the AI models have to be downloaded once [440-860 MB]. it's not on Google Play or in the main F-Droid store: you install it from the APK or from its own F-Droid repository. a young project. free, open source [Apache 2.0].

### calendar and contacts

**replaces:** Google Calendar and Google Contacts.

- **Proton Calendar** and **Tuta Calendar**: included in their respective accounts, with end-to-end encryption. freemium.
- **Alright Calendar** [Goodwy]: local calendar, no account, ads or trackers, with day, week, month, year and agenda views and a very customizable interface [themes, layouts, fonts]. events stay on the device, with automated local backup available. free, with in-app purchases.

### keyboard

**replaces:** Gboard.

almost everything goes through the keyboard: passwords, messages, searches, addresses. Gboard processes a lot locally, but it has network permission and sends telemetry and usage data to Google. a keyboard without permission to access the internet removes the problem at the root.

- **Brams**: keyboard with no tracking, analytics, accounts or ads, declared to have no code to access the internet: the network is only needed to download language files. 72 languages with on-phone correction and suggestions, swipe typing, voice dictation and offline translation, clipboard and incognito mode. it leans hard on aesthetics, with 3D keys, mechanical keyboard sounds, themes and RGB lighting. a young project [launched in September 2026]. free, with in-app purchases, closed source.
- **HeliBoard**: fork of OpenBoard, without network permission, with swipe typing [needs a library installed separately], clipboard, dictionaries and lots of customization. very active [version 4.1 came out in August 2026]. the author's default choice. free, open source.
- **Gboard Lite patched with Morphe** [patches by kveld9]: Google's keyboard stripped of whatever ties it to its ecosystem. the patches block trackers, metrics and crash reporting, turn off the Google Drive backup and remote settings updates, and let you remove permissions like contacts and microphone. with **Offline Only** the keyboard disconnects from the internet completely [after downloading the dictionaries] and can work without Google Play Services. it can be installed next to the original, by changing the activity name during patching. you have to apply the patches yourself, on the phone, with Morphe Manager and the exact APK version: there are no ready-made APKs. the code remains Google's closed code, while the patches are open source [GPL 3.0]. free.

### maps

**replaces:** Google Maps [another tough nut].

honestly it's the hardest replacement to recommend: Google Maps combines cartography, business databases, reviews and real-time traffic, something no open source project matches today.

- **CoMaps**: community fork of *Organic Maps*, born in 2025 after the governance conflicts of the original project. offline OpenStreetMap maps, navigation for car, bike and on foot, no tracking. no real-time traffic. free, open source.
- **Vela Maps** [beta]: the most interesting project of recent times. it uses open maps as a base, but anonymously queries Google's public *endpoints* to get businesses, opening hours, reviews and traffic. its author describes it as «what NewPipe is for YouTube, applied to Maps». Google still receives searches and IPs, but detached from an account. free, open source.
- **Ungoogled Maps** [patches by bearinmindcat]: Google Maps with patches that remove ads, Gemini summaries, sign-in prompts, telemetry and permissions tied to the account [background location, microphone, advertising ID]. it can work without Google Play Services or with microG-RE, and installs next to the original. it lets you save places without an account, with movement history [Timeline] only on the phone and export to GPX and KML, and lets you route Maps traffic through a proxy [for example Tor via Orbot]. it adds alerts for speed cameras and cameras from OpenStreetMap, Waze alerts and other optional UI changes. you have to apply the patches yourself with Morphe Manager on the exact version. maps, search and routes remain Google's, which keeps receiving the requests [and your IP, but not account data]. free, open source patches.

### notes

**replaces:** Google Keep.

- **Anytype** [Switzerland]: block-based notes and organization app, with databases, table, kanban and gallery views, links between objects and templates. end-to-end encryption, with keys that exist only on your devices, and an account you can create offline. it works offline and syncs peer-to-peer over the local network, or through self-hosted backups. developed by a Swiss association. free, open source.
- **Notesnook**: notes with a rich editor [tables, task lists, code, formulas, Markdown support], end-to-end and zero-knowledge encryption, sync across devices, app lock with PIN or fingerprint, a vault with a separate password for the most private notes [paid feature], linked notes and web clipper. the free plan has unlimited notes and devices, but only 50 MB of attachments a month. synced clients and server open source [GPLv3]; the self-hosted server and an independent security audit are still «planned». freemium.

## level 3: recommended
{: .text-cyan}

substantial improvements, but with less impact on your data. it's the ideal block once the previous ones have settled in.

- **video** [replaces the YouTube app]: **NewPipe** accesses YouTube without an account, without Play Services and without ads, with background playback and downloads; **Tubular** is a fork with SponsorBlock and Return YouTube Dislike built in; **SmartTube** is the reference for Android TV, but in November 2025 its developer's signing keys were compromised and a version with suspicious code was in circulation. the fix was a new app with a different signature and package ID; install it only from the official GitHub. all free, open source.
- **music** [replaces YouTube Music and Spotify]: **Metrolist**, a YouTube Music client with background playback, downloads, synced lyrics and Android Auto. it still uses Google's catalog, though without ads and without a mandatory account, and it's in **maintenance mode**. install it from Obtainium, F-Droid with the IzzyOnDroid repo, or from an .apk taken from GitHub. free, open source.
- **podcasts** [replaces Google Podcasts and Spotify]: **AntennaPod**, the most immediate and mature: RSS subscriptions, search through Podcast Index, optional sync with gpodder or Nextcloud. free, open source.
- **RSS** [replaces Google Discover]: **Feeder**, an RSS, Atom and JSON Feed reader that runs on the device, no account or server. free, open source.
- **file management** [replaces Google Files]: **MiXplorer**, the most complete, with support for SMB, FTP, SFTP and WebDAV, text editor, viewer and encryption. closed source; the full version is free from the official website, the Silver edition on Google Play costs around 4.80 €. free alternative: **Fossify File Manager**, simpler.
- **camera**: **Open Camera**, with full manual control, HDR and focus and exposure settings, no connection needed. on many phones it doesn't match the processing of the original app. free, open source.
- **document scanner** [replaces Google Drive's scanner and Microsoft Lens]: **MakeACopy** detects edges, corrects perspective, does offline OCR and exports to searchable PDF. nothing leaves the phone. free, open source.
- **removing bloatware without root**: **Shizuku** lets other apps use ADB permissions without connecting to a computer, through wireless debugging [Android 11 or later]; it has to be reactivated after every reboot if there's no root. **Canta** relies on Shizuku to uninstall system apps for the current user, with hints about what's safe to remove. it doesn't wipe the system partition, so everything is reversible, but removing an essential component can force a factory reset. free, open source.

## conclusions

1. the order matters more than the list. **email, passwords** and **app stores** are the changes with the biggest impact, and also the most tiring.
2. encrypted DNS with blocking is the most rewarding improvement: minimal setup, effect on every app.
3. Google Play Services won't disappear from a certified phone. the useful thing is to isolate the apps that need it with work profiles or private space.
4. developer verification changes the calendar: today F-Droid and direct installation work without problems in Europe, in 2027 they'll have many more. building the alternative ecosystem now is easier than doing it later.
5. alternatives change too: prices going up, apps going into maintenance, projects changing owners, new proposals. reviewing your choices is part of the process.
6. open source and privacy aren't synonyms: there are free apps that send data to third parties if you turn on certain features, and closed apps with perfectly reasonable behavior. license, jurisdiction and business model need to be weighed together.

<p style="font-size: 0.75em">
this article is based on <a href="https://alt43.es/android-sin-google-aplicaciones-y-servicios-por-orden-de-prioridad/">this source</a>, published under a CC BY-NC-SA 4.0 license.<br>the original text, in Spanish, has been translated, adapted and condensed, with my own assessments added; it isn't a work endorsed by the author. this article is distributed under the same license.
</p>
<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en"><img src="/assets/files/alt/cc.png" alt="CC BY-NC-SA 4.0 license" width="88" height="31"></a>

<div class="eof">/* ---------- end of file ---------- */</div>