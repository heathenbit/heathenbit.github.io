---
layout: post
title: "AliasVault: the password manager I chose"
lang: en
ref: aliasvault
article: true
categories: [alternative, de-gafam]
---

## my [almost] impenetrable circle

I've been using AliasVault for several months now. I migrated the credentials I had in Proton Pass without much stress, and I keep everything in it: passwords, passkeys, payment card details, and even a few encrypted notes with the seed phrases of some services.\\
the one exception is two-factor authentication, which I leave to another open-source project, [Stratum](https://stratumauth.com/){:target="_blank"}, following the rule of *don't put all your eggs in one basket*.\\
another peculiarity of AliasVault is that you don't need an email address to sign up or log in: all it takes is a username of your choice and the master password. that's great for privacy, but it also means there's no classic "reset your password" link sent by email, and nobody, not even the developers, can reset it for you.

after a few weeks spent organizing my vaults from the PC, I installed the app on my phone, and that's when I realized how crucial the master password is: without it there's no way to access the database, and not even the server can read your credentials. when I set it up, I had generated a random alphanumeric string, so typing it by hand was out of the question. for a few hours I couldn't remember where I had saved it, and I found out the hard way that recovering it is impossible.\\
in the end, a flash of insight: I remembered where I had saved it, and only afterwards did I put together a recovery system that works for me without too much hassle.

here's the point: a password manager makes logging in easier [passkeys and autofill], but it forces you to keep the master password *outside the loop* of the credentials it stores [whether on an online server or on a device, it makes no difference]. it can't live in another virtual keychain, because opening that would require credentials saved in something like AliasVault itself. the classic solution is a *pizzino*, a slip of paper in a safe [a real one, IRL], but I don't have one and I have no intention of buying one. the alternative is a *Memento*-style tattoo, or finding a sacrificial breaking point in an otherwise locked-down system.\\
the trade-off comes down to this: ease of access to your data is inversely proportional to the complexity of the circle of impenetrability.
my breaking point relies on the slim chance that I could lose access, at the same time, to both my desktop PC and my phone. I have authenticated sessions on both devices, and it's hard to imagine losing access to both of them simultaneously.\\
the AliasVault master password is an alphanumeric code saved in a password-protected note inside an encrypted note-taking app that I use to keep my notes synced between phone and PC, while in AliasVault I've saved everything else [including the key that decrypts the 2FA codes I keep in Stratum].

### the password manager that will stay with me for years

on December 31, the developers of [AliasVault](https://www.aliasvault.com){:target="_blank"} published the results of their first [independent security audit](https://www.aliasvault.com/blog/first-security-audit){:target="_blank"}. it's a great occasion to talk about it, because the project is still little known to the general public and does something few other password managers do: besides storing passwords and passkeys, it lets you create a different email alias for every site, with a built-in mail server, so you never hand out your real email address unless the service strictly requires it.\\
and on the road to breaking free from GAFAM, where passwords almost always end up in Google's or Apple's manager [where many people save their login credentials], it's a piece that makes a lot of sense.

### what is AliasVault

AliasVault calls itself "the people's password manager": open source, end-to-end encrypted and independent. the code is on [GitHub](https://github.com/aliasvault/aliasvault){:target="_blank"} under the AGPL-3.0 license, server included, and the project started in 2024. it's developed by Leendert de Borst and is self-funded, with a few donations [through Buy Me a Coffee and Open Collective].\\
you can use the official cloud service or host it on your own server with Docker. either way it's free, with all current features: when 1.0 comes out, optional Premium and Family plans will arrive on the official cloud, for those who want higher limits, automatic snapshots and custom domains, but the core of the product, they say, will always stay free.

### the features, one by one

- **passwords and passkeys**: you can generate and save passwords and passkeys and use them from desktop, smartphone and tablet. passkeys are created and used through the browser extension and the iOS and Android apps, and they stay synced in the encrypted vault.
- **aliases and built-in email server**: this is the feature that sets it apart. you can create unique identities and email addresses for every service, and the emails arrive directly inside AliasVault, with no need to rely on a third-party provider.
- **built-in TOTP authenticator**: your two-factor codes live in the same place as your credentials, and you can import them along with your passwords [I use different software for 2FA, though, as I explain at the beginning].
- **offline mode**: edits work without a connection too, both in the extension and in the mobile apps.
- **apps everywhere, in multiple languages**: a responsive web app, extensions for Google Chrome, Firefox, Edge and Safari [Brave is among the browsers supported by the extensions with autofill], and native iOS and Android apps, all translated into multiple languages.
- **import**: you can migrate your credentials from services like 1Password, Bitwarden, Google Chrome, KeePass or Proton Pass, notes and 2FA codes included.
- **coming soon**: vault sharing with other people, such as family, which the developers have been testing since version 0.31.0 and plan to roll out to everyone in early January, so within days [based on the publication date of this post], and support for FIDO2/WebAuthn hardware keys, which is on the roadmap.

### how it protects sensitive data

the vault is encrypted and decrypted only on the user's device, with a key protected by the master password, which is **never sent to the server**: login uses a protocol [SRP] that lets you prove you know the password without transmitting it. the server only stores and syncs data it can't read.\\
the most interesting part is the threat model: AliasVault treats the server as untrusted by default, so the vault and the master password must stay private even if the server were compromised. that's why the whole project hinges on client-side cryptography, and that's exactly the part the audit examined. the design, including its stated limitations, is described in full in the [security whitepaper](https://docs.aliasvault.com/security-whitepaper/){:target="_blank"}.\\
[one exception worth knowing: emails received on an alias reach the server in plain text, as happens with any mail, and are encrypted right afterwards, before being stored. from that moment only the user can read them, but whoever runs the server could, in theory, see them the instant they arrive. the email alias service should never replace creating a proper email account for anything important.]

### what the audit said

the audit was carried out by Radically Open Security [ROS] of Amsterdam, a non-profit company that has also worked for Mullvad VPN, Homebrew, Google's Outline and F-Droid, and that donates 90% of its profits to the NLnet Foundation. the work ran from December 1 to 16, 2026, with a retest and the final report on December 19, and it covered the cryptographic core of AliasVault: the shared Rust code, and the related code in the web app, the extensions and the mobile apps.\\
the result: no critical or high-risk issues. there was a single moderate finding and nine low-severity ones. the moderate one concerned the optional PIN unlock: wrong attempts were being counted after the PIN check instead of before, and it could only be exploited by someone with physical access to the device, not remotely. it was fixed, along with four of the low ones, in version 0.33.0, released on December 21.\\
of the other five, mostly "defense-in-depth" issues [extra layers of protection on top of the existing encryption], four concern how vaults and keys are stored, and fixing them requires migrating every user's vault: that's why they've been deferred to the next vault format, instead of rushing a quick patch. ROS confirmed in the retest that the plan is in line with its recommendations.\\
the auditor's conclusion is that this is a solid project built on a mature concept, with minor and theoretical issues. the full report is public and unaltered.

### limits worth knowing

- **the scope of the audit**: it covered only the cryptographic core. the server, the app interfaces and the infrastructure were not examined.
- **the version**: AliasVault is at 0.33.1 and 1.0 isn't out yet, so it's a young project, even if it has solid foundations.
- **absolute security doesn't exist**: an audit doesn't guarantee that the software is free of bugs, but it's a far more serious signal than a mere "trust us".

<div class="eof">/* ---------- end of file ---------- */</div>