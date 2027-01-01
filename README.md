# Nekomino Website

Static GitHub Pages website and legal documentation for **Nekomino** by **Deri Indrawan**.

## Live URLs

- Home: <https://indraone001.github.io/nekomino/>
- Privacy Policy: <https://indraone001.github.io/nekomino/privacy.html>
- Terms of Service: <https://indraone001.github.io/nekomino/terms.html>

## App Details

- Google Play: <https://play.google.com/store/apps/details?id=com.withindra.games.nekomino>
- App Store: Coming soon
- Support Email: `deri.support@icloud.com`

## Features

- **EN / ID Localization (`site.js`)**: Compact segmented language toggle (`30px` visual height with `44px` vertical tap area) in the header on all three pages. Resolves from `?lang=id` / `?lang=en`, then `localStorage` (`nekomino_lang`), defaulting to English. Translates metadata, UI chrome, homepage copy, cat hints, video controls, and all 14 legal sections on both legal pages.
- **Frameless Interactive Cat Stage (`index.html` + `site.js`)**: HiDPI `<canvas>` stage blended directly onto the `#FFF7EC` page canvas with belly-pivoted breathing, wagging calico tail and shadows, floating sleep puffs, tap/Enter/Space wake hop with sparkles, and pointer drag/rub petting with floating hearts. Plays real game SFX via Web Audio (with `HTMLAudioElement` fallback): `assets/audio/cat_happy_meow.mp3` on wake-up and `assets/audio/cat_snap_purr.mp3` on petting (throttled every `950ms`). Respects `prefers-reduced-motion: reduce` and keeps `<noscript>` image fallbacks.
- **Continuous Looping Gameplay Video (`index.html` + `site.js`)**: Framed silent continuous loop (`assets/gameplay_loop.webm` with `assets/gameplay_loop.mp4` fallback and `assets/gameplay_drag.png` poster) showing a fast-jiggle straight-cat rotate, drag, and drop flow with no pause button, automatically resuming when the tab returns visible.
- **Highlights & How-to-Play (`index.html` + `site.js`)**: Bilingual EN/ID copy across the hero (centered on portrait viewports, left-aligned on desktop landscape), inline monochrome SVG store buttons for Google Play and App Store, three equal single-column highlight cards, and the how-to-play showcase alongside the looping clip.

## Brand Voice & Copywriting

- **Tone pillars**: **Hangat**, **Santai**, **Menggemaskan**, **Menenangkan**
- **Main tagline**: `Rehat sejenak dari padatnya hari. Nekomino akan menemani waktu santaimu dengan puzzle seru dan kucing-kucing menggemaskan untuk recharge semangatmu agar siap menjalani hari.`

| English | Indonesian |
| --- | --- |
| How to Play | Cara Bermain |
| Made to Unwind | Dibuat untuk Bersantai |
| Google Play | Google Play |
| Coming Soon | Segera Hadir |
| Tap to Wake | Ketuk untuk Membangunkan |
| Rub to Pet | Usap untuk Membelai |
| Explore More | Jelajahi Lebih Banyak |

## Files

- `index.html`: Landing page with frameless interactive cat stage, inline monochrome store buttons, three equal highlight cards, and continuous looping gameplay video
- `privacy.html`: Privacy Policy (14 sections, EN/ID, mobile-friendly for Android Chrome Custom Tabs)
- `terms.html`: Terms of Service (14 sections, EN/ID, mobile-friendly for Android Chrome Custom Tabs)
- `style.css`: Shared responsive stylesheet
- `site.js`: Vanilla ES6 localization toggle, interactive cat stage canvas with real game SFX, and continuous gameplay video resume logic
- `assets/`: App icon, wordmark, rug sprite, cat mood sprites (`sleeping_cat.png`, `awake_cat.png`, `purring_cat.png`), Open Graph graphic, `gameplay_drag.png` poster, `gameplay_loop.webm`, `gameplay_loop.mp4`, and `audio/` (`cat_happy_meow.mp3`, `cat_snap_purr.mp3`)
