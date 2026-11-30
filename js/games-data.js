/**
 * ROC van Amsterdam — Onderwijsgames Catalogus
 * ---------------------------------------------------------------------------
 * Nieuwe game toevoegen? Voeg eenvoudig een nieuw object toe aan `GAMES_CATALOG`.
 * Elke game bevat minimaal één item in `modules` met een `playUrl` en `embedCode`.
 */

window.GAME_CATEGORIES = [
  { id: "all", label: "Alle games" },
  { id: "techniek-elektro", label: "Elektro & Smart Tech" },
  { id: "installatie", label: "Installatietechniek" },
  { id: "retail", label: "Retail & Administratie" },
  { id: "travel", label: "Travel & Hospitality" },
  { id: "robotica", label: "Robotica" }
];

window.GAMES_CATALOG = [
  {
    id: "elektrogame",
    title: "ElektroSchakel Simulator",
    category: "techniek-elektro",
    categoryLabel: "Elektrotechniek",
    college: "MBO College Westpoort · Elektrotechniek",
    level: "MBO 2–4",
    image: "assets/images/elektro-sim.webp",
    imageAlt: "Illustratie van een NEN 1010 schakelbord met schakelaars, bedrading, lampen en multimeter",
    description:
      "Studenten bedraden stap voor stap lichtschakelingen, geaarde wandcontactdozen, Wago-centraaldozen en impulsrelais volgens NEN 1010 — of sporen storingen op.",
    features: [
      "⚡ 8 oplopende levels",
      "🎯 Los per les te embedden",
      "🖥️ Laptop & Digibord"
    ],
    teacherTip:
      "Kies hieronder het volledige keuzemenu óf één losse schakeling. Bij een losse oefening zijn andere levels automatisch vergrendeld in Canvas zodat studenten gefocust blijven.",
    keywords: "elektro nen 1010 schakeling wisselschakeling kruisschakeling serieschakeling wago centraaldoos impulsrelais storingzoeken aarde pe",
    modules: [
      {
        id: "all",
        label: "Volledige simulator — Alle 8 oefeningen (Keuzemenu)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/index.html?embed=true" width="100%" height="780" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - ElektroSchakel Simulator (Alle 8 Levels)"></iframe>'
      },
      {
        id: "level-1",
        label: "Oefening 1 — Enkelvoudige schakeling (Basis)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-1-enkelvoudige-schakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-1-enkelvoudige-schakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 1: Enkelvoudige Schakeling"></iframe>'
      },
      {
        id: "level-2",
        label: "Oefening 2 — Wisselschakeling / Hotelschakeling (Basis+)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-2-wisselschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-2-wisselschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 2: Wisselschakeling"></iframe>'
      },
      {
        id: "level-3",
        label: "Oefening 3 — Serieschakeling / Dubbele schakelaar (Gemiddeld)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-3-serieschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-3-serieschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 3: Serieschakeling"></iframe>'
      },
      {
        id: "level-4",
        label: "Oefening 4 — Schakelaar + WCD met Randaarde (Gemiddeld · PE)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-4-schakelaar-wcd-aarde.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-4-schakelaar-wcd-aarde.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 4: Schakelaar + WCD met Randaarde"></iframe>'
      },
      {
        id: "level-5",
        label: "Oefening 5 — Kruisschakeling / 3 Bedieningspunten (Gevorderd)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-5-kruisschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-5-kruisschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 5: Kruisschakeling"></iframe>'
      },
      {
        id: "level-6",
        label: "Oefening 6 — Centraaldoos met Wago-lasklemmen (Gevorderd)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-6-centraaldoos-wago.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-6-centraaldoos-wago.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 6: Centraaldoos met Wago-lasklemmen"></iframe>'
      },
      {
        id: "level-7",
        label: "Oefening 7 — Pulsdrukkers met Impulsrelais (Niveau 3/4)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-7-impulsrelais.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-7-impulsrelais.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 7: Pulsdrukkers met Impulsrelais"></iframe>'
      },
      {
        id: "level-8",
        label: "Oefening 8 — Storingzoeken: 5 NEN 1010-fouten (Expert)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-8-storingzoeken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-8-storingzoeken.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 8: Storingzoeken"></iframe>'
      }
    ]
  },

  {
    id: "installatiegame",
    title: "MonteurPro — Installatietechniek",
    category: "installatie",
    categoryLabel: "Installatietechniek",
    college: "MBO College Westpoort · Installatietechniek",
    level: "MBO 2–4",
    image: "assets/images/installatie-pro.webp",
    imageAlt: "Illustratie van een technische installatiewand met HR-combiketel, expansievat, vloerverwarming en warmtepomp",
    description:
      "Begeleide praktijkklussen voor aanleg, inregelen en storingsdiagnose aan CV-ketels, drinkwater, binnenriolering en hybride warmtepompen — inclusief proefdraaien.",
    features: [
      "🔧 6 praktijkwerkbonnen",
      "🏅 Canvas verificatiecode",
      "📋 Leermeester-hints"
    ],
    teacherTip:
      "Studenten kunnen rechtsboven in de game op 'Certificaat / Canvas' klikken om een resultaatcode te kopiëren en direct in te leveren bij een Canvas-opdracht.",
    keywords: "installatietechniek monteurpro cv ketel expansievat warmtepomp vloerverwarming drinkwater riolering legionella nen 1006 nen 3215 werkbon",
    modules: [
      {
        id: "all",
        label: "Volledige game — Werkbonnenbord (Alle 6 klussen)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/" title="MonteurPro — MBO College Westpoort Installatietechniek" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb01",
        label: "WB-01 — HR-combiketel aansluiten & opleveren (MBO 2)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb01",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb01" title="MonteurPro — WB-01 HR-combiketel aansluiten & veilig opleveren" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb02",
        label: "WB-02 — CV-druk valt weg & overstort lekt (MBO 3)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb02",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb02" title="MonteurPro — WB-02 CV-druk valt steeds weg & overstort lekt" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb03",
        label: "WB-03 — Drinkwater & binnenriolering badkamer (MBO 2–3)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb03",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb03" title="MonteurPro — WB-03 Drinkwater & binnenriolering badkamer" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb04",
        label: "WB-04 — Rioollucht & lauw koudwater in badkamer (MBO 3)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb04",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb04" title="MonteurPro — WB-04 Rioollucht in badkamer & koud water wordt lauw" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb05",
        label: "WB-05 — Hybride warmtepomp & vloerverwarming (MBO 3–4)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb05",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb05" title="MonteurPro — WB-05 Hybride warmtepomp & vloerverwarming" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      },
      {
        id: "wb06",
        label: "WB-06 — Eindproef Meester-Monteur: Sportkantine (MBO 4)",
        playUrl: "https://meuwsene-rocva.github.io/Installatiegame/?klus=wb06",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Installatiegame/?klus=wb06" title="MonteurPro — WB-06 Eindproef Meester-Monteur: Sportkantine" width="100%" height="820" style="border: 1px solid #d5dde8; border-radius: 10px; max-width: 100%;" loading="lazy" allow="clipboard-write"></iframe>'
      }
    ]
  },

  {
    id: "smarthome-builder",
    title: "Smarthome Builder",
    category: "techniek-elektro",
    categoryLabel: "Smart Tech",
    college: "MBO College Westpoort · Smart Technology",
    level: "MBO 3–4",
    image: "assets/images/smarthome-builder.webp",
    imageAlt: "Isometrische doorsnede van een slim huis met sensoren, draadloze Zigbee en Wi-Fi signalen, zonnepanelen en thuisbatterij",
    description:
      "Vijf opbouwende simulatiegames (20 missies) over sensoren, draadloze mesh-protocollen, booleaanse logica, MQTT-debugging en 3×25A energiebeheer (HEMS).",
    features: [
      "🏠 5 games · 20 missies",
      "📖 Ingebouwd spiekbriefje",
      "🎓 PDF Voortgangsbewijs"
    ],
    teacherTip:
      "Op de centrale startpagina kunnen studenten hun behaalde sterren bekijken en een PDF-voortgangsbewijs met naam downloaden om in Canvas in te leveren.",
    keywords: "smarthome domotica sensoren actuatoren zigbee wifi thread poe logica booleaans mqtt load balancing energie thuisbatterij 3x25a",
    modules: [
      {
        id: "all",
        label: "Volledig leerpad — Startportaal (Alle 5 games + Certificaat)",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/" title="Smarthome Builder — MBO College Westpoort" width="100%" height="820" style="border: 1px solid #dce2ea; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "game-01",
        label: "Game 01 — De Slimme Kamer: Sensoren & Actuatoren",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/sensoren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/sensoren.html" title="Smarthome Builder 01 — Sensoren & Actuatoren" width="100%" height="820" style="border: 1px solid #dce2ea; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "game-02",
        label: "Game 02 — Signaal & Mesh: De Protocollen-Puzzel",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/protocollen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/protocollen.html" title="Smarthome Builder 02 — Protocollen & Mesh" width="100%" height="820" style="border: 1px solid #dce2ea; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "game-03",
        label: "Game 03 — Logica Lab: Triggers, Condities & Timers",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/logica.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/logica.html" title="Smarthome Builder 03 — Logica Lab" width="100%" height="820" style="border: 1px solid #dce2ea; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "game-04",
        label: "Game 04 — Bug Jager: Chaos in het Smarthome (MQTT)",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/debugger.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/debugger.html" title="Smarthome Builder 04 — Bug Jager" width="100%" height="820" style="border: 1px solid #dce2ea; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "game-05",
        label: "Game 05 — Meesterproef: De 3×25A Energie Architect",
        playUrl: "https://meuwsene-rocva.github.io/Smarthome-Builder/games/energie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Smarthome-Builder/games/energie.html" title="Smarthome Builder 05 — 3x25A Energie Architect" width="100%" height="820" style="border: 1px solid #dce2ea; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "retailgame",
    title: "Boekhoud Sorteerder PRO",
    category: "retail",
    categoryLabel: "Retail & Boekhouding",
    college: "MBO College Westpoort · Retail & Administratie",
    level: "MBO 2–4",
    image: "assets/images/boekhoud-sorteerder.webp",
    imageAlt: "Illustratie van vallende facturen, kassabonnen en bankafschriften die in gekleurde boekhoudmappen worden gesorteerd",
    description:
      "Interactief touch- en smartboardspel waarin studenten vallende facturen, bonnen en afschriften in het juiste dagboek sorteren (Verkoop, Inkoop, Kas, Bank, Memoriaal).",
    features: [
      "🖥️ Ideaal voor Digibord",
      "⚔️ Klassiek, Tijdrace & Duo-battle",
      "⚙️ Uitgebreid docentmenu"
    ],
    teacherTip:
      "Gebruik op het digibord de directe speellink en druk op F11 voor volledig scherm. Via het tandwiel (⚙️) kies je zelf welke dagboeken meedoen en hoe snel de documenten vallen.",
    keywords: "retail boekhouden administratie documentsoorteerder factuur inkoop verkoop kas bank memoriaal dagboek smartboard digibord duo battle",
    modules: [
      {
        id: "responsive",
        label: "Volledige game — Meeschalend 16:9 (Aanbevolen voor Canvas)",
        playUrl: "https://meuwsene-rocva.github.io/Retailgame/",
        embedCode:
          '<div style="position:relative;width:100%;max-width:1400px;margin:0 auto;aspect-ratio:16/9;"><iframe src="https://meuwsene-rocva.github.io/Retailgame/" title="Boekhoud Sorteerder PRO – MBO College Westpoort" style="position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:16px;" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>'
      },
      {
        id: "fixed",
        label: "Volledige game — Vaste hoogte (750px, zonder div-opmaak)",
        playUrl: "https://meuwsene-rocva.github.io/Retailgame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Retailgame/" title="Boekhoud Sorteerder PRO" width="100%" height="750" style="border:0;border-radius:14px;" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>'
      }
    ]
  },

  {
    id: "kassatrainer",
    title: "Retail & Kassa Games PRO",
    category: "retail",
    categoryLabel: "Retail & Kassa",
    college: "ROC van Amsterdam · Retail & Ondernemerschap",
    level: "MBO 2–4",
    image: "assets/images/kassa-trainer.webp",
    imageAlt: "Illustratie van een moderne winkelkassa met open kassalade, scanner, boodschappenmandje en UV-biljetcontrole",
    description:
      "Zes zelfstandige kassagames in ROCvA-stijl: van de hectische actiegame Winkel Rush en de Winkelpraktijk Simulator tot wisselgeld, kortingen, NIX18/UV-check en kasopmaak.",
    features: [
      "🛒 6 zelfstandige games",
      "📱 Touch, Mobiel & Laptop",
      "💶 Wisselgeld, NIX18 & Z-rapport"
    ],
    teacherTip:
      "Plaats het keuzeportaal in Canvas voor zelfstandig oefenen, of kies één specifieke vaardigheidstrainer (bijv. alleen Wisselgeld of NIX18 & Biljetcontrole) bij een losse les.",
    keywords: "kassa kassatrainer retail winkel wisselgeld doortellen aanslaan kortingen nix18 id controle vals geld uv kasopmaak winkelrush supermarkt",
    modules: [
      {
        id: "all",
        label: "Keuzeportaal — Alle 6 Retail & Kassa Games bij elkaar",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Kassatrainer/" title="Retail & Kassa Games PRO — ROC van Amsterdam" width="100%" height="820" style="border: 1px solid #d5dce4; border-radius: 14px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "winkelrush",
        label: "Winkel Rush PRO — Run de Winkel! (Top-View Actiegame)",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/winkelrush.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Kassatrainer/winkelrush.html" title="Winkel Rush PRO — ROC van Amsterdam" width="100%" height="800" style="border: 1px solid #d5dce4; border-radius: 14px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "winkelpraktijk",
        label: "Winkelpraktijk Simulator PRO (Supermarkt, Kleding & Snackbar)",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/winkelpraktijk.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Kassatrainer/winkelpraktijk.html" title="Winkelpraktijk Simulator PRO — ROC van Amsterdam" width="100%" height="800" style="border: 1px solid #d5dce4; border-radius: 14px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "wisselgeld",
        label: "Trainer 1 — Wisselgeld & Doortellen PRO",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/wisselgeld.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Kassatrainer/wisselgeld.html" title="Wisselgeld & Doortellen PRO — ROC van Amsterdam" width="100%" height="780" style="border: 1px solid #d5dce4; border-radius: 14px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "aanslaan",
        label: "Trainer 2 — Aanslaan & Kortingen PRO",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/aanslaan.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Kassatrainer/aanslaan.html" title="Aanslaan & Kortingen PRO — ROC van Amsterdam" width="100%" height="780" style="border: 1px solid #d5dce4; border-radius: 14px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "controles",
        label: "Trainer 3 — NIX18 Leeftijd & UV-Biljetcontrole PRO",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/controles.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Kassatrainer/controles.html" title="NIX18 & Biljetcontrole PRO — ROC van Amsterdam" width="100%" height="780" style="border: 1px solid #d5dce4; border-radius: 14px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "kasopmaak",
        label: "Trainer 4 — Kasopmaak Einde Dienst PRO",
        playUrl: "https://meuwsene-rocva.github.io/Kassatrainer/kasopmaak.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Kassatrainer/kasopmaak.html" title="Kasopmaak Einde Dienst PRO — ROC van Amsterdam" width="100%" height="780" style="border: 1px solid #d5dce4; border-radius: 14px; background: #F4F5F7;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "travelgame",
    title: "Reisbureau van de Toekomst",
    category: "travel",
    categoryLabel: "Travel & Duurzaamheid",
    college: "MBO College Airport · Travel & Hospitality",
    level: "MBO 2–4",
    image: "assets/images/travel-game.webp",
    imageAlt: "Illustratie van een wereldbol met trein-, fiets- en vliegroutes, rode reiskoffer, duurzaamheidsmeter en reispaspoort",
    description:
      "Duurzaamheids- en budgetgame met 24 wereldwijde bestemmingen, echte wereldkaarten, klimaatquiz, Gamechanger-kaarten en een reispaspoort met eindrang.",
    features: [
      "🌍 24 bestemmingen",
      "👥 Solo & 2-Teams Digibord",
      "🃏 Eigen klas-kaarten maken"
    ],
    teacherTip:
      "Docenten kunnen in de game via '🃏 Gamechangers' eigen dilemma-kaarten maken en daar een directe Canvas-link van kopiëren voor hun eigen klas.",
    keywords: "travel toerisme luchthaven airport duurzaamheid co2 budget reisbureau bestemmingen klimaatquiz gamechangers paspoort",
    modules: [
      {
        id: "all",
        label: "Volledige game — Solo, 2-Teams & Gamechanger Workshop",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/" title="Reisbureau van de Toekomst — MBO College Airport" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      }
    ]
  },

  {
    id: "robotica-go2",
    title: "Go2 Veilig Opstarten & Afsluiten",
    category: "robotica",
    categoryLabel: "Robotica",
    college: "MBO College Westpoort · Robotica",
    level: "MBO 3–4",
    image: "assets/images/robotica-go2.webp",
    imageAlt: "Illustratie van een viervoetige robothond op een veilige oefenmat met afstandsbediening, accu en groen veiligheidslicht",
    description:
      "2D-veiligheidsoefening voor Module 1 Behendigheidstraining: studenten zetten alle stappen voor voorbereiden, opstarten en veilig afsluiten van de Unitree Go2 in de juiste volgorde.",
    features: [
      "🤖 Unitree Go2 EDU",
      "🛡️ Veiligheidsprocedure",
      "🔒 100% AVG-proof (geen opslag)"
    ],
    teacherTip:
      "Ideaal als verplichte oefenstap in Canvas vóórdat studenten in het lab met de echte Go2-robot aan de slag gaan.",
    keywords: "robotica westpoort unitree go2 robothond veilig opstarten afsluiten behendigheidstraining og-01",
    modules: [
      {
        id: "og01",
        label: "Oefening OG-01 — Go2 voorbereiden, opstarten en afsluiten",
        playUrl: "https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.1/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.1/" title="Robotica Westpoort — Go2 veilig opstarten en afsluiten" width="100%" height="760" style="border: 1px solid #dce2ea; border-radius: 12px; background: #ffffff;" loading="lazy"></iframe>'
      }
    ]
  }
];
