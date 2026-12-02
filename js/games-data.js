/**
 * ROC van Amsterdam — Onderwijsgames Catalogus
 * ---------------------------------------------------------------------------
 * Centraal overzicht van alle ROC van Amsterdam onderwijsgames.
 * Nieuwe game toevoegen? Voeg eenvoudig een object toe aan `window.GAMES_CATALOG`.
 */

window.GAME_CATEGORIES = [
  { id: "all", label: "Alle games" },
  { id: "mobiliteit", label: "Mobiliteit & Schade" },
  { id: "techniek-elektro", label: "Elektro & Smart" },
  { id: "engineering", label: "Engineering & Robotica" },
  { id: "installatie", label: "Installatie" },
  { id: "retail", label: "Retail" },
  { id: "travel", label: "Travel" }
];

window.GAMES_CATALOG = [
  {
    id: "autospuiten",
    title: "Autospuiten — Micro-Oefeningen",
    category: "mobiliteit",
    categoryLabel: "Autospuiten",
    college: "MBO College Westpoort · Mobiliteit & Schade",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    image: "assets/images/autospuiten-2022.webp",
    imageAlt: "Illustratie van een professionele autospuitcabine met rood gespoten portier, HVLP-spuitpistool, verfmengtafel en PBM-bescherming",
    description:
      "6 praktijkgerichte micro-oefeningen (KD 23293): werkplek & PBM's, schuurvolgorde, verfmengruimte & TDS/potlife, spuitcabine afstellen, lakfouten & KCA én praktijkexamen met A4-certificaat.",
    features: [
      "🎨 Nieuw · 6 micro-oefeningen",
      "💨 Spuitpistool, TDS & Lakfouten",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld zonder menu zodat studenten per lesweek gefocust oefenen. Bij Oefening 6 (≥ 80%) downloaden studenten direct een 1-pagina A4 PDF-certificaat voor Canvas.",
    keywords: "autospuiten mobiliteit schade spuitcabine hvlp spuitpistool pbm voorbewerken schuren verfmengruimte tds mengverhouding potlife lakfouten kca afval praktijkexamen certificaat 23293",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        label: "Keuzemenu — Alle 6 Autospuiten oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/Autospuiten/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autospuiten/index.html?embed=true" width="100%" height="860" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen="allowfullscreen" title="MBO College Westpoort - Autospuiten Micro-oefeningen (Totaaloverzicht)"></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        label: "Oefening 1 — Werkplek-inspectie, PBM's & Intake",
        playUrl: "https://meuwsene-rocva.github.io/Autospuiten/oefening-1-werkplek-pbm-intake.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autospuiten/oefening-1-werkplek-pbm-intake.html?embed=true" width="100%" height="840" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen="allowfullscreen" title="MBO College Westpoort - Oefening 1: Werkplek-inspectie, PBM\'s en Voertuig-intake"></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        label: "Oefening 2 — Ondergrond Voorbewerken & Schuren",
        playUrl: "https://meuwsene-rocva.github.io/Autospuiten/oefening-2-voorbewerken-schuren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autospuiten/oefening-2-voorbewerken-schuren.html?embed=true" width="100%" height="820" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen="allowfullscreen" title="MBO College Westpoort - Oefening 2: Ondergrond Voorbewerken en Schuurvolgorde"></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Midden",
        label: "Oefening 3 — Verfmengruimte: Recept, TDS & Potlife",
        playUrl: "https://meuwsene-rocva.github.io/Autospuiten/oefening-3-verfmengruimte-tds.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autospuiten/oefening-3-verfmengruimte-tds.html?embed=true" width="100%" height="840" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen="allowfullscreen" title="MBO College Westpoort - Oefening 3: Verfmengruimte - Recept, Verhouding en Potlife"></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Midden+",
        label: "Oefening 4 — Spuitpistool Afstellen & Cabine",
        playUrl: "https://meuwsene-rocva.github.io/Autospuiten/oefening-4-spuitpistool-cabine.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autospuiten/oefening-4-spuitpistool-cabine.html?embed=true" width="100%" height="840" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen="allowfullscreen" title="MBO College Westpoort - Oefening 4: Spuitpistool Afstellen en Spuitcabine Programmeren"></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd",
        label: "Oefening 5 — Lakfouten Herstellen & KCA-afval",
        playUrl: "https://meuwsene-rocva.github.io/Autospuiten/oefening-5-lakfouten-kca-afval.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autospuiten/oefening-5-lakfouten-kca-afval.html?embed=true" width="100%" height="840" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen="allowfullscreen" title="MBO College Westpoort - Oefening 5: Lakfouten Inspecteren, Herstellen en KCA-afvalscheiding"></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        label: "Oefening 6 — Praktijkexamen & A4-Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/Autospuiten/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autospuiten/oefening-6-praktijkexamen.html?embed=true" width="100%" height="880" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen="allowfullscreen" title="MBO College Westpoort - Oefening 6: Praktijkexamen Autospuiten"></iframe>'
      }
    ]
  },

  {
    id: "autoschadeherstel",
    title: "Autoschadehersteltechniek",
    category: "mobiliteit",
    categoryLabel: "Schadeherstel",
    college: "MBO College Westpoort · Mobiliteit & Schade",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    image: "assets/images/autoschadeherstel-2023.webp",
    imageAlt: "Illustratie van een schadeherstelwerkplaats met auto op laserrichtbank, rode gereedschapskar, spotter en diagnose-werkstation",
    description:
      "6 interactieve micro-oefeningen (KD 23358, Niveau 2 & 3): veiligheid, plaatwerk voorbewerken, multimeter storingzoeken, structureel herstel, richten & ADAS-kalibratie en praktijkexamen.",
    features: [
      "🚗 Nieuw · 6 micro-oefeningen",
      "📐 Richten, Multimeter & ADAS",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse bestanden zijn vergrendeld op één opdracht. Bij Oefening 6 ontgrendelt vanaf 80% het printbare A4 PDF-certificaat voor inleveren in Canvas.",
    keywords: "autoschadeherstel schadeherstel mobiliteit plaatwerk uitdeuken multimeter storingzoeken structureel herstel staalsoorten richten richtbank carrosseriemeting adas kalibratie praktijkexamen 23358",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        label: "Keuzemenu — Alle 6 Schadeherstel oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/Autoschadehersteltechniek/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autoschadehersteltechniek/index.html?embed=true" title="Autoschadehersteltechniek Keuzemenu — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; width: 100%; min-height: 820px; background: #F4F5F7;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Niv 2 · Basis",
        label: "Oefening 1 — Werkplek veilig & voertuig beschermen",
        playUrl: "https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-1-werkplek-veiligheid.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-1-werkplek-veiligheid.html?embed=true" title="Oefening 1: Werkplek veilig maken & voertuig beschermen — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; width: 100%; min-height: 820px; background: #F4F5F7;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Niv 2 · Basis",
        label: "Oefening 2 — Plaatwerk herstellen & voorbewerken",
        playUrl: "https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-2-plaatwerk-voorbewerken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-2-plaatwerk-voorbewerken.html?embed=true" title="Oefening 2: Plaatwerk herstellen & voorbewerken — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; width: 100%; min-height: 820px; background: #F4F5F7;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Niv 2 · Basis+",
        label: "Oefening 3 — Storing meten met de multimeter",
        playUrl: "https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-3-multimeter-storingzoeken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-3-multimeter-storingzoeken.html?embed=true" title="Oefening 3: Storing meten met de multimeter — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; width: 100%; min-height: 820px; background: #F4F5F7;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Niv 3 · Gev.",
        label: "Oefening 4 — Structureel herstel & staalsoorten",
        playUrl: "https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-4-structureel-herstel.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-4-structureel-herstel.html?embed=true" title="Oefening 4: Structureel herstel, staalsoorten & verbindingstechnieken — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; width: 100%; min-height: 820px; background: #F4F5F7;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Niv 3 · Gev.",
        label: "Oefening 5 — Carrosseriemeting, richten & ADAS",
        playUrl: "https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-5-meten-richten-adas.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-5-meten-richten-adas.html?embed=true" title="Oefening 5: Carrosseriemeting, richten & ADAS-kalibratie — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; width: 100%; min-height: 820px; background: #F4F5F7;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        label: "Oefening 6 — Praktijkexamen & A4-Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Autoschadehersteltechniek/oefening-6-praktijkexamen.html?embed=true" title="Oefening 6: Praktijkexamen Autoschadehersteltechniek — MBO College Westpoort" width="100%" height="960" style="border: 1px solid #E5E7EB; border-radius: 12px; width: 100%; min-height: 880px; background: #F4F5F7;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      }
    ]
  },

  {
    id: "engineering-2023",
    title: "Technicus Engineering — Pick & Place",
    category: "engineering",
    categoryLabel: "Engineering",
    college: "MBO College Westpoort · Engineering",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 4",
    image: "assets/images/engineering-2023.webp",
    imageAlt: "Illustratie van een industriële Smart Pick-and-Place sorteer- en transportcel met PLC-schakelkast, robotarm, CAD-werktekening en IIoT-scherm",
    description:
      "Vernieuwd met fotorealistische visuals & studio-SVG's: 6 micro-oefeningen (KD 23371, 14/14 werkprocessen) rond werktekening, duurzame BOM, schakelkast, calculatie, IIoT en SAT-examen.",
    features: [
      "✨ Vernieuwd · Fotorealistische visuals",
      "📋 14/14 KD-werkprocessen",
      "🎓 A4-Praktijkcertificaat (SAT)"
    ],
    teacherTip:
      "Elke losse oefening (1 t/m 6) is vergrendeld zonder menu zodat studenten per lesweek gefocust oefenen. Bij Oefening 6 (SAT-examen, ≥ 80%) downloaden studenten een officieel A4-praktijkcertificaat als PDF voor Canvas.",
    keywords: "engineering technicus 25919 pick and place werktekening iso bom materiaalkeuze ie4 schakelkast noodstop plc gantt voorcalculatie begroting kwaliteit iiot loto sat praktijkexamen certificaat",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Vernieuwd · Suite",
        label: "Volledige Engineering-suite — Alle 6 oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/Engineering2022/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Engineering2022/index.html?embed=true" title="MBO Engineering Micro-Oefengames — Totaaloverzicht (MBO College Westpoort)" width="100%" height="940" style="border: 0; border-radius: 12px; width: 100%; max-width: 100%;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        badge: "Basis",
        label: "Oefening 1 — Werktekening & Ontwerpeisen (ISO)",
        playUrl: "https://meuwsene-rocva.github.io/Engineering2022/oefening-1-werktekening.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Engineering2022/oefening-1-werktekening.html?embed=true" title="Oefening 1: Werktekening & Ontwerpeisen Inspecteren — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 12px; width: 100%; max-width: 100%;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        badge: "Basis+",
        label: "Oefening 2 — Duurzame Materiaalkeuze & BOM",
        playUrl: "https://meuwsene-rocva.github.io/Engineering2022/oefening-2-materiaalkeuze.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Engineering2022/oefening-2-materiaalkeuze.html?embed=true" title="Oefening 2: Duurzame Materiaalkeuze & Componenten (BOM) — MBO College Westpoort" width="100%" height="880" style="border: 0; border-radius: 12px; width: 100%; max-width: 100%;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        badge: "Gemiddeld",
        label: "Oefening 3 — Schakelkast Bedraden & Testen",
        playUrl: "https://meuwsene-rocva.github.io/Engineering2022/oefening-3-schakelkast.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Engineering2022/oefening-3-schakelkast.html?embed=true" title="Oefening 3: Schakelkast Bedraden & Veiligheid Testen — MBO College Westpoort" width="100%" height="900" style="border: 0; border-radius: 12px; width: 100%; max-width: 100%;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        badge: "Gemiddeld+",
        label: "Oefening 4 — Werkplanning, Calculatie & Begroting",
        playUrl: "https://meuwsene-rocva.github.io/Engineering2022/oefening-4-planning-calculatie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Engineering2022/oefening-4-planning-calculatie.html?embed=true" title="Oefening 4: Werkplanning, Voorcalculatie & Begroting — MBO College Westpoort" width="100%" height="900" style="border: 0; border-radius: 12px; width: 100%; max-width: 100%;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        badge: "Gevorderd",
        label: "Oefening 5 — Werkvloerinspectie, Kwaliteit & IIoT",
        playUrl: "https://meuwsene-rocva.github.io/Engineering2022/oefening-5-kwaliteit-iiot.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Engineering2022/oefening-5-kwaliteit-iiot.html?embed=true" title="Oefening 5: Werkvloerinspectie, Kwaliteit & IIoT-Beheer — MBO College Westpoort" width="100%" height="900" style="border: 0; border-radius: 12px; width: 100%; max-width: 100%;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        badge: "Examen · SAT",
        label: "Oefening 6 — Praktijkexamen SAT & Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/Engineering2022/oefening-6-praktijkexamen-sat.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Engineering2022/oefening-6-praktijkexamen-sat.html?embed=true" title="Oefening 6: Praktijkexamen SAT — MBO College Westpoort" width="100%" height="940" style="border: 0; border-radius: 12px; width: 100%; max-width: 100%;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "installatiegame",
    title: "MonteurPro — 3D Installatietechniek",
    category: "installatie",
    categoryLabel: "Installatietechniek",
    college: "MBO College Westpoort · Installatietechniek",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–4",
    image: "assets/images/installatie-pro.webp",
    imageAlt: "Illustratie van een technische installatiewand met HR-combiketel, expansievat, vloerverwarming en warmtepomp",
    description:
      "Alle 7 klussen in een interactief 3D-huis met IR-warmtebeeld, röntgenweergave (X-ray), Scenario A & B tegen afkijken, interactieve kloptest en Leerling/Vakman-modus.",
    features: [
      "🔥 IR-warmtebeeld & X-ray",
      "🏠 Alle 7 klussen in 3D + Vakman-modus",
      "🏅 Canvas verificatiecode"
    ],
    teacherTip:
      "Willekeurige Scenario A & B storingsvarianten voorkomen afkijken in de klas, met IR-warmtebeeld, X-ray kijkmodus en Leerling/Vakman-schakelaar. Studenten leveren hun verificatiecode in via Canvas.",
    keywords: "installatietechniek monteurpro 3d huis ir warmtebeeld xray rontgen kloptest vakman scenario cv ketel expansievat warmtepomp vloerverwarming drinkwater riolering legionella nen 1006 nen 3215 werkbon eindgame woning",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "3D · Keuzemenu",
        label: "Werkbonnenbord — Alle 7 3D-klussen (IR & X-ray)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/" title="MonteurPro — MBO College Westpoort Installatietechniek" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb07",
        badge: "Eindgame · 3D",
        label: "WB-07 — Eindgame: Woning compleet installeren (3D)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/eindgame.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/eindgame.html" title="MonteurPro Eindgame WB-07 — Woning compleet installeren (3D)" width="100%" height="900" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allowfullscreen allow="clipboard-write; fullscreen"></iframe>'
      },
      {
        id: "wb01",
        badge: "MBO 2 · 3D",
        label: "WB-01 — HR-combiketel aansluiten & opleveren",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb01",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb01" title="MonteurPro — WB-01 HR-combiketel aansluiten & veilig opleveren" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb02",
        badge: "MBO 3 · 3D",
        label: "WB-02 — CV-druk valt weg & overstort lekt",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb02",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb02" title="MonteurPro — WB-02 CV-druk valt steeds weg & overstort lekt" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb03",
        badge: "MBO 2–3 · 3D",
        label: "WB-03 — Drinkwater & binnenriolering badkamer",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb03",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb03" title="MonteurPro — WB-03 Drinkwater & binnenriolering badkamer" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb04",
        badge: "MBO 3 · 3D",
        label: "WB-04 — Rioollucht & lauw koudwater in badkamer",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb04",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb04" title="MonteurPro — WB-04 Rioollucht in badkamer & koud water wordt lauw" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb05",
        badge: "MBO 3–4 · 3D",
        label: "WB-05 — Hybride warmtepomp & vloerverwarming",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb05",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb05" title="MonteurPro — WB-05 Hybride warmtepomp & vloerverwarming" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb06",
        badge: "MBO 4 · 3D",
        label: "WB-06 — Eindproef Meester-Monteur: Vrijstaande woning",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb06",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb06" title="MonteurPro — WB-06 Eindproef Meester-Monteur" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      }
    ]
  },

  {
    id: "elektrogame",
    title: "ElektroSchakel Simulator",
    category: "techniek-elektro",
    categoryLabel: "Elektrotechniek",
    college: "MBO College Westpoort · Elektrotechniek",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–4",
    image: "assets/images/elektro-sim.webp",
    imageAlt: "Illustratie van een NEN 1010 schakelbord met schakelaars, bedrading, lampen en multimeter",
    description:
      "Studenten bedraden stap voor stap lichtschakelingen, geaarde WCD's, Wago-centraaldozen en impulsrelais volgens NEN 1010 — of sporen storingen op.",
    features: [
      "⚡ 8 praktijklevels",
      "🎯 Los per les te embedden",
      "🖥️ Laptop & Digibord"
    ],
    teacherTip:
      "Klik op een losse oefening om die direct in Canvas te plaatsen. Bij een losse oefening zijn andere levels automatisch vergrendeld zodat studenten gefocust blijven.",
    keywords: "elektro nen 1010 schakeling wisselschakeling kruisschakeling serieschakeling wago centraaldoos impulsrelais storingzoeken aarde pe",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "Keuzemenu",
        label: "Volledige Simulator — Alle 8 oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/index.html?embed=true" width="100%" height="780" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - ElektroSchakel Simulator (Alle 8 Levels)"></iframe>'
      },
      {
        id: "level-1",
        badge: "Basis",
        label: "Oefening 1 — Enkelvoudige schakeling",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-1-enkelvoudige-schakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-1-enkelvoudige-schakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 1: Enkelvoudige Schakeling"></iframe>'
      },
      {
        id: "level-2",
        badge: "Basis+",
        label: "Oefening 2 — Wisselschakeling (hotelschakeling)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-2-wisselschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-2-wisselschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 2: Wisselschakeling"></iframe>'
      },
      {
        id: "level-3",
        badge: "Gemiddeld",
        label: "Oefening 3 — Serieschakeling (dubbele schakelaar)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-3-serieschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-3-serieschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 3: Serieschakeling"></iframe>'
      },
      {
        id: "level-4",
        badge: "Gemiddeld",
        label: "Oefening 4 — Schakelaar + WCD met randaarde",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-4-schakelaar-wcd-aarde.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-4-schakelaar-wcd-aarde.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 4: Schakelaar + WCD met Randaarde"></iframe>'
      },
      {
        id: "level-5",
        badge: "Gevorderd",
        label: "Oefening 5 — Kruisschakeling (3 punten)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-5-kruisschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-5-kruisschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 5: Kruisschakeling"></iframe>'
      },
      {
        id: "level-6",
        badge: "Gevorderd",
        label: "Oefening 6 — Centraaldoos met Wago-klemmen",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-6-centraaldoos-wago.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-6-centraaldoos-wago.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 6: Centraaldoos met Wago-lasklemmen"></iframe>'
      },
      {
        id: "level-7",
        badge: "MBO 3/4",
        label: "Oefening 7 — Pulsdrukkers met impulsrelais",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-7-impulsrelais.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-7-impulsrelais.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 7: Pulsdrukkers met Impulsrelais"></iframe>'
      },
      {
        id: "level-8",
        badge: "Expert",
        label: "Oefening 8 — Storingzoeken (5 NEN 1010-fouten)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-8-storingzoeken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-8-storingzoeken.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 8: Storingzoeken"></iframe>'
      }
    ]
  },

  {
    id: "smarthome-builder",
    title: "Smarthome Builder",
    category: "techniek-elektro",
    categoryLabel: "Smart Tech",
    college: "MBO College Westpoort · Domotica & Smarthome Lab",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 3–4",
    image: "assets/images/smarthome-builder.webp",
    imageAlt: "Isometrische doorsnede van een slim huis met sensoren, draadloze Zigbee en Wi-Fi signalen, zonnepanelen en thuisbatterij",
    description:
      "Zes opbouwende simulatiegames over sensoren, draadloze mesh-protocollen, booleaanse logica, MQTT-debugging, 3×25A energiebeheer én de vrije Ontwerpstudio.",
    features: [
      "🏠 6 games + Ontwerpstudio",
      "📖 Ingebouwd spiekbriefje",
      "🎓 PDF Voortgangsbewijs"
    ],
    teacherTip:
      "Op het leerpad kunnen studenten een PDF-voortgangsbewijs op naam downloaden. In Game 06 ontwerpen studenten een eigen appartement, woonhuis, villa of mansion met 26+ apparaten.",
    keywords: "smarthome domotica sensoren actuatoren zigbee wifi thread poe logica booleaans mqtt load balancing energie thuisbatterij 3x25a hems ontwerpstudio villa appartement",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "Leerpad",
        label: "Volledig Leerpad — Alle 6 games + Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/index.html?embed=1" title="MBO College Westpoort — Volledig Leerpad — Smarthome Builder (Alle 6 Games + Certificaat)" width="100%" height="900" style="border: 1px solid #C8C1B2; border-radius: 10px; max-width: 100%;" loading="lazy" allow="fullscreen; clipboard-write"></iframe>'
      },
      {
        id: "game-01",
        badge: "Niveau 1",
        label: "Game 01 — De Slimme Kamer: Sensoren & Actuatoren",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/sensoren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/sensoren.html?embed=1" title="MBO College Westpoort — Game 01 — De Slimme Kamer: Sensoren & Actuatoren" width="100%" height="860" style="border: 1px solid #C8C1B2; border-radius: 10px; max-width: 100%;" loading="lazy" allow="fullscreen; clipboard-write"></iframe>'
      },
      {
        id: "game-02",
        badge: "Niveau 2",
        label: "Game 02 — Signaal & Mesh: Protocollen-Puzzel",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/protocollen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/protocollen.html?embed=1" title="MBO College Westpoort — Game 02 — Signaal & Mesh: De Protocollen-Puzzel" width="100%" height="880" style="border: 1px solid #C8C1B2; border-radius: 10px; max-width: 100%;" loading="lazy" allow="fullscreen; clipboard-write"></iframe>'
      },
      {
        id: "game-03",
        badge: "Niveau 3",
        label: "Game 03 — Logica Lab: Triggers, Condities & Timers",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/logica.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/logica.html?embed=1" title="MBO College Westpoort — Game 03 — Logica Lab: Triggers, Condities & Timers" width="100%" height="900" style="border: 1px solid #C8C1B2; border-radius: 10px; max-width: 100%;" loading="lazy" allow="fullscreen; clipboard-write"></iframe>'
      },
      {
        id: "game-04",
        badge: "Niveau 4",
        label: "Game 04 — Bug Jager: Chaos in het Smarthome",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/debugger.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/debugger.html?embed=1" title="MBO College Westpoort — Game 04 — Bug Jager: Chaos in het Smarthome" width="100%" height="880" style="border: 1px solid #C8C1B2; border-radius: 10px; max-width: 100%;" loading="lazy" allow="fullscreen; clipboard-write"></iframe>'
      },
      {
        id: "game-05",
        badge: "Niveau 5",
        label: "Game 05 — Meesterproef: 3×25A Energie Architect",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/energie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/energie.html?embed=1" title="MBO College Westpoort — Game 05 — Meesterproef: De 3×25A Energie Architect" width="100%" height="920" style="border: 1px solid #C8C1B2; border-radius: 10px; max-width: 100%;" loading="lazy" allow="fullscreen; clipboard-write"></iframe>'
      },
      {
        id: "game-06",
        badge: "Studio",
        label: "Game 06 — Eigen Smarthome Ontwerpstudio",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/ontwerpstudio.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/ontwerpstudio.html?embed=1" title="MBO College Westpoort — Game 06 — Ontwerpstudio: Kies Je Woning & Maak Alles Smart" width="100%" height="940" style="border: 1px solid #C8C1B2; border-radius: 10px; max-width: 100%;" loading="lazy" allow="fullscreen; clipboard-write"></iframe>'
      }
    ]
  },

  {
    id: "meterkast-veiligheid",
    title: "Meterkast Veiligheidstraining (NEN 3140)",
    category: "techniek-elektro",
    categoryLabel: "Elektro · Veiligheid",
    college: "MBO College Westpoort · Elektrotechniek",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–4",
    image: "assets/images/meterkast-nen3140.webp",
    imageAlt: "Illustratie van een geopende Nederlandse meterkast met DIN-rail automaten, aardlekschakelaar, rood LOTO-slot, veiligheidshandschoenen en Duspol-spanningstester",
    description:
      "Complete 4-in-1 praktijktraining veilig werken in de meterkast met echte openstaande groepenkast, keukenmuur met stopcontacten, DIN-rail ALS/B16, 2-polige Duspol en certificaat.",
    features: [
      "🦺 4-in-1 NEN 3140 Training",
      "🔒 LOTO, Duspol & 30mA ALS",
      "🎓 Praktijkexamen & Certificaat"
    ],
    teacherTip:
      "Plaats de volledige training als leerpad óf kies één losse module (bijv. alleen de 5 Gouden Regels of het Praktijkexamen). In Canvas worden de footer en navigatie naar andere modules automatisch verborgen.",
    keywords: "meterkast nen 3140 nen 1010 veiligheid spanningsloos werken loto duspol aardlekschakelaar 30ma overbelasting b16 gevaren opsporen praktijkexamen noodsituaties groepenkast din-rail",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "4-in-1",
        label: "Volledige Meterkast Veiligheidstraining (4 modules)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/meterkast-veiligheidstraining.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/meterkast-veiligheidstraining.html?embed=true" width="100%" height="780" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Meterkast Veiligheidstraining (Alle 4 Modules)"></iframe>'
      },
      {
        id: "module-1",
        badge: "Module 1",
        label: "De 5 Gouden Regels (Spanningsloos, LOTO & Duspol)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/veiligheid-1-nen3140-stappenplan.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/veiligheid-1-nen3140-stappenplan.html?embed=true" width="100%" height="760" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Module 1: NEN 3140 Veilig Spanningsloos Werken"></iframe>'
      },
      {
        id: "module-2",
        badge: "Module 2",
        label: "Gevaren in de Meterkast Opsporen (6 NEN-gebreken)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/veiligheid-2-gevaren-opsporen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/veiligheid-2-gevaren-opsporen.html?embed=true" width="100%" height="760" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Module 2: Gevaren in de Meterkast Opsporen"></iframe>'
      },
      {
        id: "module-3",
        badge: "Module 3",
        label: "Aardlekschakelaar (30mA) & Overbelasting (B16)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/veiligheid-3-aardlek-overbelasting.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/veiligheid-3-aardlek-overbelasting.html?embed=true" width="100%" height="760" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Module 3: Aardlekschakelaar en Overbelasting"></iframe>'
      },
      {
        id: "module-4",
        badge: "Module 4",
        label: "Praktijkexamen Noodsituaties & Storingen (NEN 3140)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/veiligheid-4-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/veiligheid-4-praktijkexamen.html?embed=true" width="100%" height="760" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Module 4: Praktijkexamen Meterkast"></iframe>'
      }
    ]
  },

  {
    id: "kassatrainer",
    title: "Retail & Kassa Games PRO",
    category: "retail",
    categoryLabel: "Retail & Kassa",
    college: "ROC van Amsterdam · Retail & Ondernemerschap",
    collegeLogo: "assets/logo-rocva.svg",
    level: "MBO 2–4",
    image: "assets/images/kassa-trainer.webp",
    imageAlt: "Illustratie van een moderne winkelkassa met open kassalade, scanner, boodschappenmandje en UV-biljetcontrole",
    description:
      "Suite met Live ROCvA Kassapaspoort & Docentenhub: 6 zelfstandige winkel- en kassagames incl. PIN/contactloos, afroming, NIX18/UV-check en Winkel Rush.",
    features: [
      "🪪 Live Kassapaspoort",
      "🛒 6 games + Docentenhub",
      "📱 Touch, WASD & Mobiel"
    ],
    teacherTip:
      "Het keuzeportaal bevat een Live ROCvA Kassapaspoort én een Docentenhub. Elke Canvas-embed bevat onderaan een link zodat studenten op mobiel/iPad beeldvullend kunnen spelen.",
    keywords: "kassa kassatrainer kassapaspoort retail winkel wisselgeld doortellen aanslaan kortingen nix18 id controle vals geld uv kasopmaak z-rapport afroming winkelrush supermarkt pin contactloos",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "Keuzeportaal",
        label: "Keuzeportaal & Live Kassapaspoort (Alle games)",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 800px;" title="Retail &amp; Kassa Games PRO – Keuzeportaal &amp; Kassapaspoort (ROC van Amsterdam)" src="https://meuwsene-rocva.github.io/Kassatrainer/" width="100%" height="800" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Kassatrainer/" target="_blank" rel="noopener">↗ Open het Keuzeportaal &amp; Kassapaspoort in een nieuw tabblad</a></p>'
      },
      {
        id: "wisselgeld",
        badge: "Game 1",
        label: "Wisselgeld & Doortellen PRO",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/wisselgeld.html",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 760px;" title="Wisselgeld &amp; Doortellen PRO – ROC van Amsterdam" src="https://meuwsene-rocva.github.io/Kassatrainer/wisselgeld.html" width="100%" height="760" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Kassatrainer/wisselgeld.html" target="_blank" rel="noopener">↗ Open Wisselgeld &amp; Doortellen in een nieuw tabblad</a></p>'
      },
      {
        id: "aanslaan",
        badge: "Game 2",
        label: "Aanslaan & Kortingen PRO",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/aanslaan.html",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 760px;" title="Aanslaan &amp; Kortingen PRO – ROC van Amsterdam" src="https://meuwsene-rocva.github.io/Kassatrainer/aanslaan.html" width="100%" height="760" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Kassatrainer/aanslaan.html" target="_blank" rel="noopener">↗ Open Aanslaan &amp; Kortingen in een nieuw tabblad</a></p>'
      },
      {
        id: "controles",
        badge: "Game 3",
        label: "Kassacontroles PRO (NIX18 & Vals Geld UV)",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/controles.html",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 760px;" title="Kassacontroles PRO (NIX18 &amp; Vals Geld) – ROC van Amsterdam" src="https://meuwsene-rocva.github.io/Kassatrainer/controles.html" width="100%" height="760" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Kassatrainer/controles.html" target="_blank" rel="noopener">↗ Open NIX18 &amp; Biljetcontrole in een nieuw tabblad</a></p>'
      },
      {
        id: "kasopmaak",
        badge: "Game 4",
        label: "Kasopmaak & Z-Rapport PRO (incl. afroming)",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/kasopmaak.html",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 760px;" title="Kasopmaak &amp; Z-Rapport PRO – ROC van Amsterdam" src="https://meuwsene-rocva.github.io/Kassatrainer/kasopmaak.html" width="100%" height="760" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Kassatrainer/kasopmaak.html" target="_blank" rel="noopener">↗ Open Kasopmaak &amp; Z-Rapport in een nieuw tabblad</a></p>'
      },
      {
        id: "winkelpraktijk",
        badge: "Game 5",
        label: "Winkelpraktijk Kassasimulatie (3 Winkels)",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/winkelpraktijk.html",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 780px;" title="Winkelpraktijk Kassasimulatie – ROC van Amsterdam" src="https://meuwsene-rocva.github.io/Kassatrainer/winkelpraktijk.html" width="100%" height="780" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Kassatrainer/winkelpraktijk.html" target="_blank" rel="noopener">↗ Open Winkelpraktijk Kassasimulatie in een nieuw tabblad</a></p>'
      },
      {
        id: "winkelrush",
        badge: "Game 6",
        label: "Winkel Rush PRO — Touch & WASD Actiegame",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/winkelrush.html",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 780px;" title="Winkel Rush PRO – ROC van Amsterdam" src="https://meuwsene-rocva.github.io/Kassatrainer/winkelrush.html" width="100%" height="780" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Kassatrainer/winkelrush.html" target="_blank" rel="noopener">↗ Open Winkel Rush PRO in een nieuw tabblad</a></p>'
      }
    ]
  },

  {
    id: "retailgame",
    title: "Boekhoud Sorteerder PRO",
    category: "retail",
    categoryLabel: "Retail & Boekhouding",
    college: "MBO College Westpoort · Retail & Administratie",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–4",
    image: "assets/images/boekhoud-sorteerder.webp",
    imageAlt: "Illustratie van vallende facturen, kassabonnen en bankafschriften die in gekleurde boekhoudmappen worden gesorteerd",
    description:
      "In Administratiekantoor Westpoort-stijl met 8 realistische documentvormen, 3D-ordners, multi-touch slepen én Klassiek, Tijdrace en Duo-battle op het digibord.",
    features: [
      "✨ 3D-ordners & Drag-and-Drop",
      "⚔️ Klassiek, Tijdrace & Duo",
      "⚙️ Docentmenu"
    ],
    teacherTip:
      "Open op het digibord de directe speellink en druk op F11 voor volledig scherm. Studenten kunnen op touchscreens documenten direct met hun vingers in de 3D-ordners slepen.",
    keywords: "retail boekhouden administratie documentsoorteerder factuur inkoop verkoop kas bank memoriaal dagboek smartboard digibord duo battle 3d ordners drag drop",
    modules: [
      {
        id: "canvas-default",
        isHub: true,
        badge: "Aanbevolen · 16:9",
        label: "Boekhoud Sorteerder PRO — Meeschalend 16:9",
        playUrl: "https://meuwsene-rocva.github.io/Retailgame/",
        embedCode:
          '<div style="position:relative;width:100%;max-width:1400px;margin:0 auto;aspect-ratio:16/9;"><iframe src="https://meuwsene-rocva.github.io/Retailgame/" title="Boekhoud Sorteerder PRO – MBO College Westpoort" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:16px;" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>'
      },
      {
        id: "canvas-fixed",
        badge: "Canvas 760px",
        label: "Boekhoud Sorteerder PRO — Vaste hoogte + link",
        playUrl: "https://meuwsene-rocva.github.io/Retailgame/",
        embedCode:
          '<p><iframe style="border: 1px solid #d5dce4; border-radius: 16px; width: 100%; height: 760px;" title="Boekhoud Sorteerder PRO – ROC van Amsterdam" src="https://meuwsene-rocva.github.io/Retailgame/" width="100%" height="760" loading="lazy" allow="autoplay; fullscreen" allowfullscreen="allowfullscreen"></iframe></p><p style="text-align: right; font-size: 13px; margin-top: 4px;"><a href="https://meuwsene-rocva.github.io/Retailgame/" target="_blank" rel="noopener">↗ Open Boekhoud Sorteerder PRO in een nieuw tabblad</a></p>'
      }
    ]
  },

  {
    id: "robotica-go2",
    title: "Robotica Westpoort — Oefengames",
    category: "engineering",
    categoryLabel: "Robotica",
    college: "MBO College Westpoort · Robotica",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 3–4",
    image: "assets/images/robotica-go2.webp",
    imageAlt: "Illustratie van een viervoetige robothond op een veilige oefenmat met afstandsbediening, accu en groen veiligheidslicht",
    description:
      "2D-veiligheidsoefeningen voor Module 1 Behendigheidstraining: in v0.4 met realistische Unitree Go2-renders, vernieuwde accu en interactieve afstandsbediening.",
    features: [
      "🤖 Go2 v0.4 Realistische Renders",
      "🛡️ Veiligheidsprocedure",
      "🔒 100% AVG-proof"
    ],
    teacherTip:
      "Gebruik v0.4 voor de nieuwste visuele hal-game met realistische Unitree Go2-renders. Ideaal als voorbereiding in Canvas vóórdat studenten met de echte robot werken.",
    keywords: "robotica westpoort unitree go2 robothond veilig opstarten afsluiten behendigheidstraining og-01 hal-game v0.4 v0.3",
    modules: [
      {
        id: "og01-v04",
        isHub: true,
        badge: "v0.4 · Nieuwste",
        label: "OG-01 Go2 Hal-Game v0.4 (Realistische renders)",
        playUrl: "https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.4/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.4/" title="Robotica Westpoort — Go2 veilig opstarten en afsluiten (v0.4)" width="100%" height="780" style="border: 1px solid #dce2ea; border-radius: 12px; background: #ffffff;" loading="lazy"></iframe>'
      },
      {
        id: "og01-v03",
        badge: "v0.3 Hal-game",
        label: "OG-01 Go2 Hal-Game v0.3 (Geïllustreerd)",
        playUrl: "https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.3/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.3/" title="Robotica Westpoort — Go2 veilig opstarten en afsluiten (v0.3)" width="100%" height="780" style="border: 1px solid #dce2ea; border-radius: 12px; background: #ffffff;" loading="lazy"></iframe>'
      },
      {
        id: "og01-v01",
        badge: "v0.1 Basis",
        label: "OG-01 Go2 Volgorde-oefening (Klassiek)",
        playUrl: "https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.1/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.1/" title="Robotica Westpoort — Go2 veilig opstarten en afsluiten (v0.1)" width="100%" height="760" style="border: 1px solid #dce2ea; border-radius: 12px; background: #ffffff;" loading="lazy"></iframe>'
      }
    ]
  },

  {
    id: "travelgame",
    title: "Reisbureau van de Toekomst (v4)",
    category: "travel",
    categoryLabel: "Travel & Duurzaamheid",
    college: "MBO College Airport · Travel & Hospitality",
    collegeLogo: "assets/badge-airport.webp",
    level: "MBO 2–4",
    wideTile: true,
    image: "assets/images/travel-game.webp",
    imageAlt: "Illustratie van een wereldbol met trein-, fiets- en vliegroutes, rode reiskoffer, duurzaamheidsmeter en reispaspoort",
    description:
      "Versie 4 met 24 bestemmingen, Stempelboek, live meter-preview, Klimaatcoach, 26 quizvragen, Docent Code-checker én 3 Balie-opdrachten voor realistisch klantadvies.",
    features: [
      "✨ v4 · Klimaatcoach & Code-checker",
      "🛎️ 3 Balie-opdrachten",
      "🌍 24 bestemmingen · Solo & 2-Teams"
    ],
    teacherTip:
      "Kies een van de 3 Balie-opdrachten (klantadvies aan het reisbureau) of controleer ingeleverde studentcodes via de ingebouwde Code-checker onder 'Canvas / Info'.",
    keywords: "travel toerisme luchthaven airport duurzaamheid co2 budget reisbureau bestemmingen klimaatquiz klimaatcoach balie opdrachten jong gezin zakenreiziger backpacker gamechangers paspoort stempelboek code-checker",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "v4 · Standaard",
        label: "Volledige game v4 — Solo & 2-Teams (24 bestemmingen)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/" title="Reisbureau van de Toekomst — MBO College Airport" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "teams",
        badge: "Digibord",
        label: "Klassikaal / Digibord — 2-Teams Battle",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=teams",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=teams" title="Reisbureau van de Toekomst — 2 Teams Battle" width="100%" height="940" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "balie-family",
        badge: "Balie",
        label: "Balie-opdracht — Klantadvies: Jong Gezin",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=client_family",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=client_family" title="Reisbureau van de Toekomst — Balie-opdracht: Jong Gezin" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "balie-business",
        badge: "Balie",
        label: "Balie-opdracht — Klantadvies: Groene Zakenreiziger",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=client_business",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=client_business" title="Reisbureau van de Toekomst — Balie-opdracht: Groene Zakenreiziger" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "balie-backpacker",
        badge: "Balie",
        label: "Balie-opdracht — Klantadvies: Budget-Backpacker",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=client_backpacker",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=client_backpacker" title="Reisbureau van de Toekomst — Balie-opdracht: Budget-Backpacker" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "opdracht",
        badge: "Opdrachtkader",
        label: "Complete Canvas-opdrachtpagina (incl. uitleg)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo",
        embedCode:
          '<div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; max-width: 1100px; margin: 0 auto;"><div style="background: #1A1D23; color: #FFFFFF; border-left: 6px solid #ED1A3B; border-radius: 12px; padding: 16px 20px; margin-bottom: 14px;"><div style="color: #ED1A3B; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;">MBO College Airport • Reisbureau van de Toekomst</div><h2 style="margin: 4px 0 6px; font-size: 20px; color: #FFFFFF;">Opdracht: Plan de slimste &amp; duurzaamste reis</h2><p style="margin: 0 0 10px; font-size: 14px; color: #E5E7EB; line-height: 1.5;">Je start met <strong>&euro;5.000 budget</strong>, <strong>4,0 aardes</strong> aan CO&#8322;-ruimte en <strong>24 vakantiedagen</strong> op de Dooms Clock. Kies je missie, maak slimme keuzes en klik aan het einde op <em>Kopieer Canvas-rapport</em> of <em>Download Reispaspoort (PNG)</em> om je resultaat hieronder in te leveren.</p><a href="https://meuwsene-rocva.github.io/Travelgame/" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #ED1A3B; color: #FFFFFF; text-decoration: none; font-weight: 700; font-size: 13px; padding: 8px 14px; border-radius: 8px;">&#8599; Open game in nieuw tabblad / volledig scherm</a></div><iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo" title="Reisbureau van de Toekomst — MBO College Airport" width="100%" height="840" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe></div>'
      },
      {
        id: "mission-1",
        badge: "Missie 1",
        label: "Missie 1 — De Wereld-Influencer",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=influencer&zone=world",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=influencer&zone=world" title="Reisbureau van de Toekomst — Missie: De Wereld-Influencer" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "mission-2",
        badge: "Missie 2",
        label: "Missie 2 — De Klimaat-Kampioen",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=eco_ninja&zone=near",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=eco_ninja&zone=near" title="Reisbureau van de Toekomst — Missie: De Klimaat-Kampioen" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "mission-3",
        badge: "Missie 3",
        label: "Missie 3 — Luxe maar Groen",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=green_vip&zone=europe",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=green_vip&zone=europe" title="Reisbureau van de Toekomst — Missie: Luxe maar Groen" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "mission-4",
        badge: "Missie 4",
        label: "Missie 4 — De Cultuur-Snuiver",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=culture_hunter&zone=europe",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=culture_hunter&zone=europe" title="Reisbureau van de Toekomst — Missie: De Cultuur-Snuiver" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "mission-5",
        badge: "Missie 5",
        label: "Missie 5 — De Last-Minute Sprint",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=speedrunner",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=speedrunner" title="Reisbureau van de Toekomst — Missie: De Last-Minute Sprint" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "mission-6",
        badge: "Missie 6",
        label: "Missie 6 — Vrije Reis (Klassiek)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=freeplay",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?mode=solo&mission=freeplay" title="Reisbureau van de Toekomst — Vrije Reis" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "classic-6",
        badge: "6 originele",
        label: "Originele spelset — Alleen de 6 basisbestemmingen",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?set=classic",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?set=classic" title="Reisbureau van de Toekomst — Klassieke 6 bestemmingen" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "zone-near",
        badge: "Regio",
        label: "Regio-focus — Dichtbij (NL & buren)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?zone=near",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?zone=near" title="Reisbureau van de Toekomst — Dichtbij" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "zone-europe",
        badge: "Regio",
        label: "Regio-focus — Europa (treinbestemmingen)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?zone=europe",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?zone=europe" title="Reisbureau van de Toekomst — Europa" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "zone-world",
        badge: "Regio",
        label: "Regio-focus — Wereld (verre reizen)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?zone=world",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?zone=world" title="Reisbureau van de Toekomst — Wereld" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      }
    ]
  }
];
