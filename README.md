# titiu.com

Titiu Rajannon portfoliosivusto, rakennettu [Astrolla](https://astro.build).

## Komennot

| Komento           | Mitä tekee                                        |
| :---------------- | :------------------------------------------------ |
| `npm install`     | Asentaa riippuvuudet                              |
| `npm run dev`     | Käynnistää kehityspalvelimen osoitteeseen `localhost:4321` |
| `npm run build`   | Rakentaa julkaistavan sivuston kansioon `./dist/` |
| `npm run preview` | Näyttää rakennetun sivuston paikallisesti         |

## Rakenne

- `src/pages/`: reitit. Suomi on juuressa (`/`), englanti kansiossa `/en/`. Molemmat kieliversiot käyttävät samaa sivukomponenttia.
- `src/components/pages/`: etusivu, työnäytteet ja tee-se-itse-sivu.
- `src/components/portfolio/`: sivujen osat, kuten "arkit" (`Sheet`), työnäytegalleria (`CaseGallery`), työnäytteen tiivistelmä (`CaseSummary`) ja kuvien suurennos (`Lightbox`).
- `src/data/`: työnäytteiden ja suositusten tekstit.
- `src/i18n/`: kieliversiot. Teksti kirjoitetaan käännöksensä viereen: `tr('suomeksi', 'in English')`.
- `src/styles/portfolio.css`: värit, fontit ja yhteiset tyylit.
- `public/`: kuvat, videot, ansioluettelot, faviconit ja jakokuvat (`og-image-fi.png`, `og-image-en.png`).
