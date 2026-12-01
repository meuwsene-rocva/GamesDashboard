# Onderwijsgames Dashboard · ROC van Amsterdam

Centraal en gebruiksvriendelijk overzichtsportaal voor docenten van **ROC van Amsterdam**, waarop alle ontwikkelde onderwijsgames overzichtelijk op één plek staan — in officiële ROC van Amsterdam huisstijl (`#ED1A3B` rood, `#1E252D` antraciet, `Figtree`-typografie en officiële logo's).

## Functies voor Docenten

- **Overzichtelijke vakgebied-tegels met maatwerk-illustraties** waarop **alle bijbehorende onderwijsgames direct zichtbaar en aanklikbaar** zijn.
- **Direct voorbeeld spelen per game** in de ingebouwde speler (inclusief klikbare tab-balk om tussen alle games binnen een tegel te schakelen én **Volledig scherm** voor op het digibord).
- **1-klik `Link` & `Canvas` achter élke onderwijsgame** voor directe speellinks en kant-en-klare Canvas `<iframe>` embed-codes.
- **Visuele Canvas-hulp** die docenten in 3 stappen (inclusief visuele weergave van het `</>` icoon in de Canvas-editor) laat zien hoe ze een game in hun lesmodule plakken.
- **Filteren & zoeken** op vakgebied, trefwoord of MBO-niveau (met directe markering van matchende sub-games).

## Opgenomen Onderwijsgames (7 Tegels · 45 Direct Aanklikbare Onderdelen)

| Game-tegel | Vakgebied / College | Aanklikbare Onderdelen | Live URL |
| :--- | :--- | :--- | :--- |
| **ElektroSchakel Simulator** | MBO College Westpoort · Elektrotechniek | Volledige simulator + 8 losse NEN 1010 levels | <https://meuwsene-rocva.github.io/Elektrogame/> |
| **Reisbureau van de Toekomst** | MBO College Airport · Travel & Hospitality | Volledige game, 2-Teams Digibord, Opdrachtpagina, 6 missies & 3 regio-kaarten | <https://meuwsene-rocva.github.io/Travelgame/> |
| **MonteurPro — Installatietechniek** | MBO College Westpoort · Installatietechniek | Werkbonnenbord + 6 losse praktijkklussen (`WB-01` t/m `WB-06`) | <https://meuwsene-rocva.github.io/Installatiegame/> |
| **Retail & Kassa Games PRO** | ROC van Amsterdam · Retail & Ondernemerschap | Keuzeportaal + 6 zelfstandige winkel- & kassatrainers | <https://meuwsene-rocva.github.io/Kassatrainer/> |
| **Smarthome Builder** | MBO College Westpoort · Domotica & Smarthome Lab | Volledig leerpad + 5 opbouwende games (20 missies) | <https://meuwsene-rocva.github.io/Smarthome-Builder/> |
| **Boekhoud Sorteerder PRO** | MBO College Westpoort · Retail & Administratie | Standaard Canvas-weergave + meeschalend 16:9 breedbeeld | <https://meuwsene-rocva.github.io/Retailgame/> |
| **Robotica Westpoort — Oefengames** | MBO College Westpoort · Robotica | Oefening `OG-01` Unitree Go2 EDU + Overzichtspagina | <https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.1/> |

---

## Nieuwe Game Toevoegen (binnen 1 minuut)

Alle game-data staat centraal en zonder build-stap in [`js/games-data.js`](./js/games-data.js):

1. Plaats een 16:9 tegel-afbeelding (`.webp` of `.png`) in `assets/images/`.
2. Open `js/games-data.js` en voeg een nieuw object toe aan `window.GAMES_CATALOG` met `title`, `category`, `college`, `level`, `image`, `description` en `modules` (`playUrl` + `embedCode`).
3. Commit en push — het dashboard neemt de nieuwe tegel, zoekwoorden en tellers automatisch over.

## Publiceren via GitHub Pages

1. Ga in GitHub naar **Settings → Pages**.
2. Kies onder **Source**: `Deploy from a branch`, selecteer je branch (`main`) en map `/ (root)` en klik op **Save**.
3. Het dashboard staat direct live op:
   `https://meuwsene-rocva.github.io/GamesDashboard/`
