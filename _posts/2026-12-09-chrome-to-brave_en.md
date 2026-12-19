---
layout: post
title: "from Google Chrome to Brave: costs and benefits"
lang: en
ref: chrome-to-brave
article: true
categories: [browser, privacy, de-google]
---

![Google Chrome vs Brave]({{ '/assets/files/chrome-brave/chrome-brave.png' | relative_url }}){: style="width: 50%;"}

## Google Chrome über alles

Google Chrome is hands down the ~~new Internet Explorer~~ most used web browser in the world [around 70%, according to the [latest estimates]({{ '/assets/files/chrome-brave/browser_rank.pdf' | relative_url }}){:target="_blank" rel="noopener"}], while Brave sits at under one percent. both are built on Chromium, which means they share the same rendering engine [Blink, which started out in 2013 as a fork of WebCore, the heart of WebKit] and the same JavaScript engine [V8]. so the real difference between them isn't site compatibility, and it isn't any meaningful gap in performance either. it comes down to the tools you get: on one side the ecosystem and tight integration with Google services [as long as you're okay with being tracked and profiled], on the other privacy protection and less data sharing. but what actually changes in everyday life when you make the switch, and what do you give up along the way?

the main difference is the default settings: Brave blocks ads and trackers without you having to install anything, thanks to Shields [a feature built into the browser, not an extension]. Google Chrome, on the other hand, has always left that job to extensions.\\
and this is where the biggest point lies: Google is pushing ahead with Manifest V3, Chrome's new extension model, which limits the blocking capabilities of tools like uBlock Origin. Raymond Hill, the developer of uBlock Origin, has estimated that blocking effectiveness drops by roughly 30-40% under those constraints. Shields, being part of the browser, doesn't depend on Manifest V3 and isn't affected by it.\\
Manifest V3 [MV3] is the format in which Chrome extensions are written and controlled by the browser. it doesn't just change a few permissions: it changes the architecture:
- in MV2 an extension could intercept every network request with `webRequest` in blocking mode, and decide with its own code whether to let it through.
- in MV3 that mode is no longer available to regular extensions. in its place there is `declarativeNetRequest`: the extension hands Chrome a list of rules [for example "block this domain"] and the browser applies them on its own.
- persistent background pages become service workers, which Google Chrome can suspend when they aren't needed.

Google presents all of this as a gain in privacy and performance, and that's factually true.. but only in part: rules evaluated by the browser are faster and don't require host permissions, but the cost is flexibility. declarative rules come with caps on the number of rules, and uBlock Origin Lite, the MV3 version, **doesn't accept custom filter lists** and can't update its filters independently of the extension.

for Brave the situation is different: Shields isn't an extension, so it doesn't depend on MV2 or MV3. on top of that, Brave hosts a few MV2 extensions on its own servers, the full uBlock Origin included, which can be installed from `brave://settings/extensions/v2`. that's Brave's choice and not an obligation, so whether to use them or not is left in the user's hands.\\
but what do you give up when you switch from Google Chrome to Brave, and broadly speaking, what are the downsides of this choice?

- integration with the Google account is less immediate [sync, profiles, passwords]. Brave has its own sync, but it's a separate system [and, to be honest, even though it works, it doesn't come close to how seamless Google Chrome is]
- Brave ships features that many people don't want: a crypto wallet, BAT [Basic Attention Token] and AI tools. they're the first things I turn off as soon as I install the browser, but it's still a nuisance
- the company's history has a few shadows: in 2020 it emerged that Brave was adding an affiliate code to the URLs of some cryptocurrency sites typed in by users. the company fixed the behavior, but it remains a rather controversial precedent
- the business model still depends on advertising and on its own token, so it's not a choice free of interests or completely ethical
- a few sites may break with Shields on. turning it off for that site is enough, but it's a friction that using Google Chrome sidesteps without any interaction at all [a bit like sites optimized for Internet Explorer 6 a few decades ago]

in any case, in my opinion the cost of switching is decidedly low: Brave is built on Chromium [Blink], so extensions from the Chrome Web Store install without trouble, and importing bookmarks, history and passwords takes a few minutes. the real cost is some time spent on settings and giving up a few conveniences of the Google ecosystem.
for anyone who wants less tracking and ad blocking that doesn't depend on Google's decisions, the cost/benefit ratio is favorable: little changes and a lot is gained in default privacy. for someone who lives inside Google services and uses the browser mostly for those, using Brave instead of Google Chrome is an obviously counterintuitive choice.
and if Brave's extra features or its controversial precedent raise doubts, there are other paths too [and fortunately, I'd add], Firefox without a doubt, but that's a different discussion.

## side note

I still remember the early days when Chrome landed on Android, just after the old Android Market had become the Google Play Store. typing "Chrome" into the search bar to install the browser, the first result suggested was the ebook of *Burning Chrome*, William Gibson's collection of cyberpunk sci-fi short stories.

<div class="eof">/* ---------- end of file ---------- */</div>