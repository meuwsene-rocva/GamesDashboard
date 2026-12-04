# Onderwijsgames Dashboard · ROC van Amsterdam

Centraal en gebruiksvriendelijk overzichtsportaal voor docenten van **ROC van Amsterdam**, waarop alle ontwikkelde onderwijsgames overzichtelijk op één plek staan — in officiële ROC van Amsterdam huisstijl (`#ED1A3B` rood, `#1E252D` antraciet, `Figtree`-typografie en officiële college-logo's).

Live URL: **https://meuwsene-rocva.github.io/GamesDashboard/**

## Functies voor Docenten

- **Overzichtelijke vakgebied-tegels met maatwerk-illustraties** waarop **alle 76 onderwijsgames en oefeningen direct zichtbaar en aanklikbaar** zijn.
- **Direct voorbeeld spelen per game** in de ingebouwde speler — met klikbare tab-balk om direct tussen alle games binnen een tegel te wisselen, een **Herlaad**-knop én **Volledig scherm** voor op het digibord.
- **1-klik `Link` & `Canvas` achter élke onderwijsgame** voor directe speellinks en kant-en-klare Canvas `<iframe>` embed-codes.
- **Visuele Canvas-hulp** die docenten in 3 stappen (inclusief visuele weergave van het `</>` icoon in de Canvas-editor) laat zien hoe ze een game in hun lesmodule plakken.
- **Filteren, zoeken & teamlinks delen**: zoek direct (sneltoets `/`) of deel een voorgefilterde link met collega's, zoals `?vak=mobiliteit`, `?vak=engineering`, `?vak=retail` of `?vak=installatie`.

## Opgenomen Onderwijsgames (11 Tegels · 76 Direct Aanklikbare Onderdelen)

| Game-tegel | Vakgebied / College | Aanklikbare Onderdelen | Live URL |
| :--- | :--- | :--- | :--- |
| **Autospuiten — Micro-Oefeningen** | MBO College Westpoort · Mobiliteit & Schade | Keuzemenu + 6 vergrendelde micro-oefeningen (KD 23293 + A4-certificaat) | <https://meuwsene-rocva.github.io/Autospuiten/> |
| **Autoschadehersteltechniek** | MBO College Westpoort · Mobiliteit & Schade | Keuzemenu + 6 vergrendelde micro-oefeningen (KD 23358, Niv 2 & 3 + ADAS & A4-certificaat) | <https://meuwsene-rocva.github.io/Autoschadehersteltechniek/> |
| **Technicus Engineering — Pick & Place** | MBO College Westpoort · Engineering | Volledige suite + 6 micro-oefeningen (KD 23371, fotorealistische visuals + SAT-certificaat) | <https://meuwsene-rocva.github.io/Engineering2022/> |
| **MonteurPro — 3D Installatietechniek** | MBO College Westpoort · Installatietechniek | Werkbonnenbord + alle 7 klussen in 3D-huis met IR-warmtebeeld, X-ray, Scenario A/B & Vakman-modus | <https://meuwsene-rocva.github.io/Installatiegame/> |
| **ElektroSchakel Simulator** | MBO College Westpoort · Elektrotechniek | Volledige simulator + 8 losse NEN 1010 levels | <https://meuwsene-rocva.github.io/Elektrogame/> |
| **Smarthome Builder** | MBO College Westpoort · Domotica & Smarthome Lab | Volledig leerpad + 5 opbouwende games + Game 06 Ontwerpstudio | <https://meuwsene-rocva.github.io/Smarthome-Builder/> |
| **Meterkast Veiligheidstraining (NEN 3140)** | MBO College Westpoort · Elektrotechniek | 4-in-1 training + 4 losse modules (5 Gouden Regels, Gevaren, 30mA ALS/B16, Praktijkexamen) | <https://meuwsene-rocva.github.io/Elektrogame/meterkast-veiligheidstraining.html> |
| **Retail & Kassa Games PRO** | ROC van Amsterdam · Retail & Ondernemerschap | Keuzeportaal & Live Kassapaspoort + 6 winkel- & kassagames | <https://meuwsene-rocva.github.io/Kassatrainer/> |
| **Boekhoud Sorteerder PRO** | MBO College Westpoort · Retail & Administratie | Administratiekantoor Westpoort 3D-stijl (16:9 & Canvas 760px) | <https://meuwsene-rocva.github.io/Retailgame/> |
| **Robotica Westpoort — Oefengames** | MBO College Westpoort · Robotica | `OG-01` Go2 Hal-Game `v0.4` (realistische renders, nieuwste versie) | <https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.4/> |
| **Reisbureau van de Toekomst (v4)** | MBO College Airport · Travel & Hospitality | Volledige v4-game, 2-Teams, 3 Balie-opdrachten, 6 missies, klassieke 6-set & 3 regio-kaarten | <https://meuwsene-rocva.github.io/Travelgame/> |

---

## Nieuwe Game Toevoegen (binnen 1 minuut)

Alle game-data staat centraal en zonder build-stap in [`js/games-data.js`](./js/games-data.js):

1. Plaats een 16:9 tegel-afbeelding (`.webp`) in `assets/images/`.
2. Open `js/games-data.js` en voeg een nieuw object toe aan `window.GAMES_CATALOG` met `title`, `category`, `college`, `level`, `image`, `description` en `modules` (`playUrl` + `embedCode`).
3. Commit en push naar `main` — GitHub Pages werkt het dashboard automatisch bij.
