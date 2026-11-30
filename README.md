# Onderwijsgames Dashboard · ROC van Amsterdam

Centraal en gebruiksvriendelijk overzichtsportaal voor docenten van **ROC van Amsterdam**, waarop alle ontwikkelde onderwijsgames overzichtelijk op één plek staan — in officiële ROC van Amsterdam huisstijl (`#ED1A3B` rood, `#1E252D` antraciet, `Figtree`-typografie en officiële logo's).

## Functies voor Docenten

- **Overzichtelijke tegels met maatwerk-illustraties** per vakgebied en opleiding.
- **Direct voorbeeld spelen** in een ingebouwde speler (inclusief **Volledig scherm** voor het digibord én wisselen tussen losse levels/werkbonnen).
- **1-klik Kopieer speellink** voor studenten, Microsoft Teams of het digibord in het lokaal.
- **1-klik Kopieer Canvas-code** (`<iframe>`) voor elke volledige game én voor losse oefeningen/levels.
- **Visuele Canvas-hulp** die docenten in 3 stappen (inclusief visuele weergave van het `</>` icoon in de Canvas-editor) laat zien hoe ze een game in hun lesmodule plakken.
- **Filteren & zoeken** op vakgebied, trefwoord of MBO-niveau.

## Opgenomen Onderwijsgames (7 Collecties · 32 Speelbare Onderdelen)

| Game-collectie | Vakgebied / College | Onderdelen | Live URL |
| :--- | :--- | :--- | :--- |
| **ElektroSchakel Simulator** | MBO College Westpoort · Elektrotechniek | Volledige simulator + 8 losse NEN 1010 levels | <https://meuwsene-rocva.github.io/Elektrogame/> |
| **MonteurPro — Installatietechniek** | MBO College Westpoort · Installatietechniek | Werkbonnenbord + 6 losse praktijkklussen (`WB-01` t/m `WB-06`) | <https://meuwsene-rocva.github.io/Installatiegame/> |
| **Smarthome Builder** | MBO College Westpoort · Smart Technology | Startportaal + 5 opbouwende games (20 missies) | <https://meuwsene-rocva.github.io/Smarthome-Builder/> |
| **Boekhoud Sorteerder PRO** | MBO College Westpoort · Retail & Administratie | Meeschalende 16:9 Canvas-embed + vaste hoogte | <https://meuwsene-rocva.github.io/Retailgame/> |
| **Retail & Kassa Games PRO** | ROC van Amsterdam · Retail & Ondernemerschap | Keuzeportaal + 6 losse kassatrainers & actiegame | <https://meuwsene-rocva.github.io/Kassatrainer/> |
| **Reisbureau van de Toekomst** | MBO College Airport · Travel & Hospitality | Volledige game (Solo, 2-Teams & Gamechanger Workshop) | <https://meuwsene-rocva.github.io/Travelgame/> |
| **Go2 Veilig Opstarten & Afsluiten** | MBO College Westpoort · Robotica | Oefening `OG-01` Unitree Go2 EDU | <https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.1/> |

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
