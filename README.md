# Onderwijsgames Dashboard · ROC van Amsterdam

Centraal en gebruiksvriendelijk overzichtsportaal voor docenten van **ROC van Amsterdam**, waarop alle ontwikkelde onderwijsgames overzichtelijk op één plek staan — in officiële ROC van Amsterdam huisstijl (`#ED1A3B` rood, `#1E252D` antraciet, `Figtree`-typografie en officiële college-logo's).

Live URL: **https://meuwsene-rocva.github.io/GamesDashboard/**

## Functies voor Docenten

- **Overzichtelijke vakgebied-tegels met maatwerk-illustraties** waarop **alle 47 onderwijsgames en oefeningen direct zichtbaar en aanklikbaar** zijn.
- **Direct voorbeeld spelen per game** in de ingebouwde speler — met klikbare tab-balk om direct tussen alle games binnen een tegel te wisselen, een **Herlaad**-knop én **Volledig scherm** voor op het digibord.
- **1-klik `Link` & `Canvas` achter élke onderwijsgame** voor directe speellinks en kant-en-klare Canvas `<iframe>` embed-codes.
- **Visuele Canvas-hulp** die docenten in 3 stappen (inclusief visuele weergave van het `</>` icoon in de Canvas-editor) laat zien hoe ze een game in hun lesmodule plakken.
- **Filteren, zoeken & teamlinks delen**: zoek direct (sneltoets `/`) of deel een voorgefilterde link met collega's, zoals `?vak=retail`, `?vak=installatie` of `?vak=techniek-elektro`.

## Opgenomen Onderwijsgames (7 Tegels · 47 Direct Aanklikbare Onderdelen)

| Game-tegel | Vakgebied / College | Aanklikbare Onderdelen | Live URL |
| :--- | :--- | :--- | :--- |
| **ElektroSchakel Simulator** | MBO College Westpoort · Elektrotechniek | Volledige simulator + 8 losse NEN 1010 levels | <https://meuwsene-rocva.github.io/Elektrogame/> |
| **MonteurPro — Installatietechniek** | MBO College Westpoort · Installatietechniek | Werkbonnenbord + `WB-07` 3D-Eindgame + 6 praktijkklussen (`WB-01` t/m `WB-06`) | <https://meuwsene-rocva.github.io/Installatiegame/> |
| **Smarthome Builder** | MBO College Westpoort · Domotica & Smarthome Lab | Volledig leerpad + 5 opbouwende games + Game 06 Ontwerpstudio | <https://meuwsene-rocva.github.io/Smarthome-Builder/> |
| **Retail & Kassa Games PRO** | ROC van Amsterdam · Retail & Ondernemerschap | Keuzeportaal + 6 zelfstandige winkel- & kassatrainers | <https://meuwsene-rocva.github.io/Kassatrainer/> |
| **Boekhoud Sorteerder PRO** | MBO College Westpoort · Retail & Administratie | Meeschalend 16:9 breedbeeld + Canvas 760px variant | <https://meuwsene-rocva.github.io/Retailgame/> |
| **Robotica Westpoort — Oefengames** | MBO College Westpoort · Robotica | `OG-01` Go2 Hal-Game (`v0.3`) + klassieke volgorde-oefening (`v0.1`) | <https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.3/> |
| **Reisbureau van de Toekomst** | MBO College Airport · Travel & Hospitality | Volledige game, 2-Teams Digibord, Opdrachtpagina, 6 missies & 3 regio-kaarten | <https://meuwsene-rocva.github.io/Travelgame/> |

---

## Nieuwe Game Toevoegen (binnen 1 minuut)

Alle game-data staat centraal en zonder build-stap in [`js/games-data.js`](./js/games-data.js):

1. Plaats een 16:9 tegel-afbeelding (`.webp`) in `assets/images/`.
2. Open `js/games-data.js` en voeg een nieuw object toe aan `window.GAMES_CATALOG` met `title`, `category`, `college`, `level`, `image`, `description` en `modules` (`playUrl` + `embedCode`).
3. Commit en push naar `main` — GitHub Pages werkt het dashboard automatisch bij.
