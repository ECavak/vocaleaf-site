# vocaleaf-site

The website of [Vocaleaf](https://apps.apple.com/app/id6822870629), the iOS vocabulary app: a one-page introduction plus the privacy policy, support and terms. Vite, React and TypeScript; English and Turkish.

## Develop
```sh
npm install
npm run dev
npm run build
```

## Deploy
GitHub Pages serves the `gh-pages` branch: publish the contents of `dist/` there after `npm run build`.

## Addresses (HashRouter, base `/vocaleaf-site/`)
The app and its App Store pages link to these, so they must not change:
- https://ecavak.github.io/vocaleaf-site/
- https://ecavak.github.io/vocaleaf-site/#/privacy
- https://ecavak.github.io/vocaleaf-site/#/support
- https://ecavak.github.io/vocaleaf-site/#/terms

## Where things are
- `src/content.tsx`: privacy, support and terms text, App Store link.
- `src/home/copy.ts`: the page's text in both languages.
- `src/home/words.ts`: "leaf" in the 13 learning languages, from the app's word packs.
- `public/`: app screens, island art, mascot, QR code and share image.

The page opens in the first of the browser's languages it speaks (Turkish or English), else in English; a choice made in the header is remembered.

`public/badges/` holds Apple's App Store badges as Apple supplies them; do not recolour or redraw them.
