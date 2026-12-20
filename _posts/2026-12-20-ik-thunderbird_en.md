---
layout: post
title: "infomaniak mail and setting it up with third-party email clients"
lang: en
ref: ik-thunderbird
article: true
categories: [email, infomaniak, de-google]
---

## Setting up Infomaniak email on third-party clients

as part of my usual slow, clunky, convoluted and thoroughly exhausting journey to break free from big tech, some time ago I decided to move my *official* email account `name.surname@outlook.com` [which I opened years ago only because someone with my same name had beaten me to it on gmail.. though these days that's no longer a big deal] to a provider outside US jurisdiction.\\
I ended up picking infomaniak, a *pimped-up* email service that comes with calendar, contacts, cloud storage and so on, all under Swiss jurisdiction.\\
unlike other options with stronger security and encryption layers, like proton, aster or atomicmail [just to name a few], I needed an address I could set up for free and without too much hassle on third-party mail clients [like thunderbird] via IMAP.\\
to do that you have to create a dedicated app password, since the master password of the account can't be used for this, for obvious security reasons.\\
to get one, head over to `https://config.infomaniak.com/` and add the device you want to sync your mail with. the wizard lets you pick a name for the device you're setting up, like *android - thunderbird* or *PC - outlook*, and the page will automatically generate a password made just for syncing your emails.\\
this way:
1. the account's master password never ends up in any third-party keychain, where it could potentially be exposed to attacks
2. you can revoke access for a single device / app by going into the console and removing its credentials

I'm writing this post mostly because I lost a good few dozen minutes figuring out how to do it. instinctively, I kept generating an app-specific password from a different path, namely `https://manager.infomaniak.com/` -> App password, and I kept getting a login error [both on thunderbird and on the other clients I was testing].\\
this page exists mainly for that reason: a personal *notepad*, always within reach, where I can look up useful info about my own specific setups.

<div class="eof">/* ---------- end of file ---------- */</div>