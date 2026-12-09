# faizan-md-baileys-official

Faizan-MD fork of official Baileys 7.0.0 — built package (ready to use, no source).

Features: pairing fix (companion_reg_refresh), status seen, view-once,
Android companion preset, and working buttons (biz node fix).

## Install

Add ONE line to your bot's package.json:

```json
"@whiskeysockets/baileys": "github:Faizan-MD-BOTZ/faizan-md-baileys"
```

Then run `npm install`.

## Identity rule (important)

- Pair a NEW number with Ubuntu: `browser: Browsers.ubuntu('Chrome')`
  (Android identity is rejected at pairing time.)
- Run a REGISTERED session with the Android preset so view-once media arrives:
  `browser: FAIZAN_ANDROID_PHONE_BROWSER`
- One line that does both:
  `browser: state.creds.registered ? FAIZAN_ANDROID_PHONE_BROWSER : Browsers.ubuntu('Chrome')`

Note: on connect, this package auto-follows the 𝐊αѕнмιяι-𝐉υтт-𝐌ᴅ channel.

— 𝐊αѕнмιяι-𝐉υтт⎯꯭̽
