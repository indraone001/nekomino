# Nekomino Website

Static GitHub Pages website and legal documentation for **Nekomino** (`com.withindra.games.nekomino`) by **WithIndra Games (Deri Indrawan)**.

## Live URLs

- Home: <https://indraone001.github.io/nekomino/>
- Privacy Policy: <https://indraone001.github.io/nekomino/privacy.html>
- Terms of Service: <https://indraone001.github.io/nekomino/terms.html>

## App Details

- Package ID: `com.withindra.games.nekomino`
- Google Play: <https://play.google.com/store/apps/details?id=com.withindra.games.nekomino>
- App Store: Coming soon
- Support Email: `deri.support@icloud.com`

## Features

- **EN / ID Localization (`site.js`)**: Segmented language toggle in the header on all three pages. Resolves from `?lang=id` / `?lang=en`, then `localStorage` (`nekomino_lang`), defaulting to English. Translates metadata, UI chrome, homepage copy, cat hints, and all 14 legal sections on both legal pages.
- **Interactive Cat Stage (`index.html` + `site.js`)**: HiDPI `<canvas>` stage porting `HomeSleepingCatStage` mechanics with belly-pivoted breathing, wagging calico tail and shadows, floating sleep puffs, tap/Enter/Space wake hop with sparkles, and pointer drag/rub petting with floating hearts. Respects `prefers-reduced-motion: reduce` and keeps `<noscript>` image fallbacks.
- **Gameplay Drag Showcase (`index.html`)**: Framed real gameplay screenshot (`assets/gameplay_drag.png`) illustrating picking up, rotating, snap-ready mint highlights, and cozy helper tools.

## Files

- `index.html`: Landing page with interactive cat stage, board-agnostic highlights, and gameplay showcase
- `privacy.html`: Privacy Policy (14 sections, EN/ID, mobile-friendly for Android Chrome Custom Tabs)
- `terms.html`: Terms of Service (14 sections, EN/ID, mobile-friendly for Android Chrome Custom Tabs)
- `style.css`: Shared responsive stylesheet
- `site.js`: Vanilla ES6 localization toggle and interactive cat stage canvas
- `assets/`: App icon, wordmark, rug sprite, cat mood sprites (`sleeping_cat.png`, `awake_cat.png`, `purring_cat.png`), Open Graph graphic, and `gameplay_drag.png`
