/**
 * ROC van Amsterdam — Onderwijsgames Catalogus
 * ---------------------------------------------------------------------------
 * Centraal overzicht van alle ROC van Amsterdam onderwijsgames.
 * Nieuwe game toevoegen? Voeg eenvoudig een object toe aan `window.GAMES_CATALOG`.
 */

window.GAME_CATEGORIES = [
  { id: "all", label: "Alle" },
  { id: "mobiliteit", label: "Mobiliteit" },
  { id: "installatie", label: "Bouw & Installatie" },
  { id: "techniek-elektro", label: "Elektro & Smart" },
  { id: "engineering", label: "Engineering & Robotica" },
  { id: "cyber-ict", label: "Cyber & ICT" },
  { id: "retail", label: "Retail" },
  { id: "travel", label: "Travel" }
];

window.GAMES_CATALOG = [
  {
    id: "metaal-productie-2027",
    title: "Metaal- & Productietechnologie (KD 23463)",
    category: "engineering",
    categoryLabel: "Metaal & CNC",
    college: "MBO College Westpoort · Metaal & Productie",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–4",
    kdCode: "23463",
    kdLabel: "KD 23463 — Metaal- en productietechnologie (2027)",
    kdMeta: "Cohort 2027 · B1-K1 (W1–W4), P2-K1 (W1–W5), P3-K4 & P4-K1 · Veilig opstarten, werktekening, snijparameters, precisiemeten, CNC & 5S",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Bereidt voor, verspaant, meet en rondt af (Basisdeel)",
        werkprocessen: [
          { code: "B1-K1-W1", title: "Veilig opstarten & werkplekinspectie · Werktekening lezen & veilig opspannen", levels: "Oefening 1 & 2" },
          { code: "B1-K1-W2/W3/W4", title: "Snijparameters & procesbewaking · Precisiemeten vlakplaat · 5S & circulair afronden", levels: "Oefening 3, 4 & 5" }
        ]
      },
      {
        code: "P2 / P3 / P4",
        title: "CNC-proefloop foutzoeken & productieorder Flenslagerhuis",
        werkprocessen: [
          { code: "P2-K1-W1..W5", title: "CNC-instellen, meten, foutzoeken & integrale productieorder Flenslagerhuis", levels: "Oefening 2 t/m 6" }
        ]
      }
    ],
    image: "assets/images/metaal-productie-2027.webp",
    imageAlt: "Illustratie van een moderne CNC-verspaningswerkplaats met freesbank, flenslagerhuis in machineklem, vlakplaat met hoogtemeter en micrometer en 5S-gereedschapsbord",
    description:
      "6 industriële verspanings- en CNC-oefeningen (KD 23463): veilig opstarten, werktekening & opspannen, snijparameters, precisiemeten op de vlakplaat, CNC-proefloop/5S en praktijkexamen Flenslagerhuis.",
    features: [
      "⚙️ Nieuw · 6 CNC & metaalgames",
      "📏 Vlakplaat, Snijparameters & 5S",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (Productieorder Flenslagerhuis, ≥ 80%) downloaden studenten een A4 PDF-certificaat.",
    keywords: "metaal productietechnologie cnc verspanen frezen draaien kd 23463 veiligheid werktekening opspannen snijparameters snijsnelheid vlakplaat precisiemeten micrometer 5s circulair flenslagerhuis praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 · P2/P3/P4-K1",
        label: "Keuzemenu — Alle 6 Metaal & CNC oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/index.html?embed=true" title="Metaal- en productietechnologie — Totaaloverzicht (6 micro-oefeningen) — MBO College Westpoort" width="100%" height="900" style="border: 0; border-radius: 8px; display: block; max-width: 100%;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1",
        label: "Oefening 1 — Veilig opstarten & werkplekinspectie",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-1-veiligheid.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-1-veiligheid.html?embed=true" title="Oefening 1: Veilig opstarten & werkplekinspectie — MBO College Westpoort" width="100%" height="840" style="border: 0; border-radius: 8px; display: block; max-width: 100%;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W1 · P2-K1-W1",
        label: "Oefening 2 — Werktekening lezen, materiaal & opspannen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-2-tekening-opspannen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-2-tekening-opspannen.html?embed=true" title="Oefening 2: Werktekening lezen, materiaal kiezen & veilig opspannen — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 8px; display: block; max-width: 100%;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W2 · P2-K1-W2/W3",
        label: "Oefening 3 — Machine instellen: snijparameters & bewaking",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-3-snijparameters.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-3-snijparameters.html?embed=true" title="Oefening 3: Machine instellen — snijparameters & procesbewaking — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 8px; display: block; max-width: 100%;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W3 · P2-K1-W4",
        label: "Oefening 4 — Precisiemeten op de vlakplaat & meetrapport",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-4-precisiemeten.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-4-precisiemeten.html?embed=true" title="Oefening 4: Precisiemeten op de vlakplaat & meetrapport — MBO College Westpoort" width="100%" height="880" style="border: 0; border-radius: 8px; display: block; max-width: 100%;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Verdieping",
        wp: "B1-K1-W4 · P2/P3/P4",
        label: "Oefening 5 — CNC-proefloop foutzoeken & circulair (5S)",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-5-cnc-5s.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-5-cnc-5s.html?embed=true" title="Oefening 5: CNC-proefloop foutzoeken & circulair afronden (5S) — MBO College Westpoort" width="100%" height="880" style="border: 0; border-radius: 8px; display: block; max-width: 100%;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1-W1..W4 · P2-K1-W1..W5",
        label: "Oefening 6 — Praktijkexamen: Productieorder Flenslagerhuis",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metaal-_en_productietechnologie_2027/oefening-6-praktijkexamen.html?embed=true" title="Oefening 6: Praktijkexamen — Productieorder Flenslagerhuis (Certificaat ≥ 80%) — MBO College Westpoort" width="100%" height="900" style="border: 0; border-radius: 8px; display: block; max-width: 100%;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      }
    ]
  },

  {
    id: "ict-support-systems-2025",
    title: "ICT Support & Systems (KD 23405)",
    category: "cyber-ict",
    categoryLabel: "ICT & Netwerken",
    college: "MBO College Westpoort · ICT",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 3–4",
    kdCode: "23405",
    kdLabel: "KD 23405 — ICT support and systems (2025)",
    kdMeta: "Geldig vanaf 01-08-2025 · Profielen: P1 ICT support technician (27015, Niv 3) & P2 ICT system engineer (27016, Niv 4) · B1-K1..K3 & P2-K1/K2",
    kdKerntaken: [
      {
        code: "B1-K1 / K2 / K3",
        title: "Servicedesk, werkplekuitgifte, 19-inch patchkast & netwerkbeheer",
        werkprocessen: [
          { code: "B1-K1-W1/W2/W3", title: "Werkplek & device-uitgifte · Servicedesk triage & SLA-bord", levels: "Oefening 1 & 2" },
          { code: "B1-K2-W1/W2 · B1-K3-W2", title: "19-inch patchkast (Built as Designed) · Netwerkbeheer, 3-2-1 back-up & foutzoeken", levels: "Oefening 3 & 4" }
        ]
      },
      {
        code: "P2-K1 / K2",
        title: "SOC Security Incident Response & Praktijkexamen Westpoort Logistiek (Niv 4)",
        werkprocessen: [
          { code: "P2-K2-W1/W2 · P2-K1-W3", title: "SOC incident response, containment & integraal praktijkexamen", levels: "Oefening 5 & 6" }
        ]
      }
    ],
    image: "assets/images/ict-support-2025.webp",
    imageAlt: "Illustratie van een ICT-lab met open 19-inch patchkast en netwerkkabels, servicedesk-werkplek met netwerktopologie en SLA-ticketbord en laptop voor uitgifte",
    description:
      "6 praktijkgerichte ICT-oefeningen (KD 23405): device-uitgifte, servicedesk triage & SLA, 19-inch patchkast, netwerkbeheer & 3-2-1 back-up, SOC incident response en praktijkexamen Westpoort Logistiek.",
    features: [
      "💻 Nieuw · 6 ICT-praktijkgames",
      "🔌 19-inch Patchkast, SLA & SOC",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (Westpoort Logistiek, ≥ 80%) downloaden studenten een printbaar A4 PDF-certificaat.",
    keywords: "ict support systems technician system engineer kd 23405 27015 27016 werkplek device uitgifte servicedesk triage sla 19 inch patchkast switch vlan netwerkbeheer 3-2-1 backup foutzoeken soc security incident response westpoort logistiek praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1..K3 · P2-K1/K2",
        label: "Keuzemenu — Alle 6 ICT Support & Systems oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/index.html?embed=true" width="100%" height="920" style="border: 1px solid #D9DDE3; border-radius: 12px;" title="KD ICT support and systems (23405) — Micro-oefengames Overzicht" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W2 · B1-K1-W3",
        label: "Oefening 1 — Werkplek & Device-uitgifte",
        playUrl: "https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-1-werkplek-uitgifte.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-1-werkplek-uitgifte.html?embed=true" width="100%" height="860" style="border: 1px solid #D9DDE3; border-radius: 12px;" title="Oefening 1: Werkplek & Device-uitgifte (B1-K1-W3, B1-K1-W2)" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W1",
        label: "Oefening 2 — Servicedesk Triage & SLA-bord",
        playUrl: "https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-2-servicedesk-triage.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-2-servicedesk-triage.html?embed=true" width="100%" height="860" style="border: 1px solid #D9DDE3; border-radius: 12px;" title="Oefening 2: Servicedesk Triage & SLA-bord (B1-K1-W1)" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Midden",
        wp: "B1-K2-W1",
        label: "Oefening 3 — De 19-inch Patchkast (Built as Designed)",
        playUrl: "https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-3-patchkast-aansluiten.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-3-patchkast-aansluiten.html?embed=true" width="100%" height="920" style="border: 1px solid #D9DDE3; border-radius: 12px;" title="Oefening 3: De 19-inch Patchkast — Built as Designed (B1-K2-W1)" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Midden+",
        wp: "B1-K2-W2 · B1-K3-W2",
        label: "Oefening 4 — Netwerkbeheer, 3-2-1 Back-up & Foutzoeken",
        playUrl: "https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-4-netwerk-foutzoeken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-4-netwerk-foutzoeken.html?embed=true" width="100%" height="860" style="border: 1px solid #D9DDE3; border-radius: 12px;" title="Oefening 4: Netwerkbeheer & Foutzoeken (B1-K2-W2, B1-K3-W2)" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd",
        wp: "P2-K2-W1/W2 · P2-K1-W3",
        label: "Oefening 5 — SOC & Security Incident Response",
        playUrl: "https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-5-soc-incident-response.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-5-soc-incident-response.html?embed=true" width="100%" height="860" style="border: 1px solid #D9DDE3; border-radius: 12px;" title="Oefening 5: SOC & Security Incident Response (P2-K2, P2-K1-W3)" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "Integraal B1-K1..K3 · P2",
        label: "Oefening 6 — Praktijkexamen: Westpoort Logistiek & PDF",
        playUrl: "https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_ICT_support_and_systems_2025/oefening-6-praktijkexamen.html?embed=true" width="100%" height="920" style="border: 1px solid #D9DDE3; border-radius: 12px;" title="Oefening 6: Praktijkexamen Westpoort Logistiek (KD 23405)" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "installatiesystemen-2027",
    title: "Installatietechnische Systemen (KD 23461)",
    category: "installatie",
    categoryLabel: "Installatie · MBO 4",
    college: "MBO College Westpoort · Installatietechniek",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 4",
    kdCode: "23461",
    kdLabel: "KD 23461 — Installatietechniek & systemen (2027)",
    kdMeta: "Cohort 2027 · MBO niveau 4 · Profielen: P1 Installatietechnicus (27166) & P2 Service en onderhoud (27167) · B1-K1, P1-K1 & P2-K1",
    kdKerntaken: [
      {
        code: "B1-K1 / P1-K1",
        title: "LMRA/LOTO, appendages, afpersen & waterzijdig inregelen",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "Werkplek-LMRA & veilig buiten bedrijf stellen", levels: "Oefening 1" },
          { code: "P1-K1-W1..W4 · B1-K1-W3/W4/W6", title: "Appendages & warmtepomp, afpersen/beproeven & waterzijdig inregelen", levels: "Oefening 2, 3 & 4" }
        ]
      },
      {
        code: "P2-K1",
        title: "LBK onderhoudsinspectie, storingsanalyse & integrale oplevering",
        werkprocessen: [
          { code: "P2-K1-W1/W2/W3", title: "LBK onderhoudsinspectie & storingsanalyse · Integrale inbedrijfstelling", levels: "Oefening 5 & 6" }
        ]
      }
    ],
    image: "assets/images/installatiesystemen-2027.webp",
    imageAlt: "Illustratie van een utiliteits-technische ruimte met luchtbehandelingskast (LBK), ventilatiekanalen, warmtepomp-verdeler met inregelafsluiters, manometers en LOTO-label",
    description:
      "6 MBO-4 installatietechniek-oefeningen (KD 23461): LMRA & LOTO, warmtepomp & appendages, afpersen/beproeven, waterzijdig inregelen, LBK-storingsanalyse en integrale inbedrijfstelling.",
    features: [
      "🌡️ Nieuw · 6 MBO-4 installatiegames",
      "💨 LBK, Warmtepomp & Waterzijdig",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (≥ 80%) ontgrendelt het officiële praktijkcertificaat met verificatiecode en PDF-export.",
    keywords: "installatietechniek installatietechnische systemen mbo 4 kd 23461 27166 27167 lmra loto appendages warmtepomp leidingrouting afpersen beproeven waterzijdig inregelen energie optimalisatie lbk luchtbehandelingskast storingsanalyse inbedrijfstelling praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 · P1-K1 · P2-K1",
        label: "Keuzemenu — Alle 6 Installatiesystemen oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/index.html?embed=true" width="100%" height="840" style="border:0; min-height:820px;" title="KD 23461 Installatietechniek — Overzicht alle 6 micro-oefengames (MBO College Westpoort)" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1 · B1-K1-W2",
        label: "Oefening 1 — Werkplek-LMRA & Veilig Buiten Bedrijf Stellen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-1-lmra-loto.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-1-lmra-loto.html?embed=true" width="100%" height="840" style="border:0; min-height:820px;" title="Oefening 1 — Werkplek-LMRA & Veilig Buiten Bedrijf Stellen (KD 23461)" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "P1-K1-W1/W2 · B1-K1-W3",
        label: "Oefening 2 — Appendages, Leidingrouting & Verbindingstechniek",
        playUrl: "https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-2-appendages-warmtepomp.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-2-appendages-warmtepomp.html?embed=true" width="100%" height="840" style="border:0; min-height:820px;" title="Oefening 2 — Appendages, Leidingrouting & Verbindingstechniek (KD 23461)" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "P1-K1-W3 · B1-K1-W4",
        label: "Oefening 3 — Afpersen & Beproeven van Leidingwerk",
        playUrl: "https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-3-afpersen-beproeven.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-3-afpersen-beproeven.html?embed=true" width="100%" height="840" style="border:0; min-height:820px;" title="Oefening 3 — Afpersen & Beproeven van Leidingwerk (KD 23461)" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W4/W6 · P1-K1-W4",
        label: "Oefening 4 — Waterzijdig Inregelen & Energie-optimalisatie",
        playUrl: "https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-4-waterzijdig-inregelen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-4-waterzijdig-inregelen.html?embed=true" width="100%" height="840" style="border:0; min-height:820px;" title="Oefening 4 — Waterzijdig Inregelen & Energie-optimalisatie (KD 23461)" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd+",
        wp: "P2-K1-W1 · W2 · W3",
        label: "Oefening 5 — LBK Onderhoudsinspectie & Storingsanalyse",
        playUrl: "https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-5-lbk-onderhoud-storing.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-5-lbk-onderhoud-storing.html?embed=true" width="100%" height="840" style="border:0; min-height:820px;" title="Oefening 5 — LBK Onderhoudsinspectie & Storingsanalyse (KD 23461)" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1 · P1-K1 · P2-K1",
        label: "Oefening 6 — Praktijkexamen: Inbedrijfstelling & Oplevering",
        playUrl: "https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Installatietechniek_en_installatietechnische_systemen_2027-/oefening-6-praktijkexamen.html?embed=true" width="100%" height="840" style="border:0; min-height:820px;" title="Oefening 6 — Praktijkexamen Inbedrijfstelling & Oplevering (KD 23461)" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "metselen-2022",
    title: "Metselen — Micro-Oefeningen (KD 23313)",
    category: "installatie",
    categoryLabel: "Metselen",
    college: "MBO College Westpoort · Bouw & Metselen",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23313",
    kdLabel: "KD 23313 — Metselen (2022)",
    kdMeta: "Profielen: P1 Metselaar (25786, MBO 2) & P2 Allround Metselaar (25785, MBO 3) · B1-K1, B1-K2 & P2-K1 (W1 t/m W5)",
    kdKerntaken: [
      {
        code: "B1-K1 / K2",
        title: "Arbo-opperplan, stelwerk, metselverbanden, spouwmuur & voegwerk",
        werkprocessen: [
          { code: "B1-K1-W1/W2 · B1-K2-W1/W2", title: "Veilige metselwerkplek & Arbo-opperplan · Profielen stellen, lagenlat & kimlaag", levels: "Oefening 1 & 2" },
          { code: "B1-K1-W3/W4 · B1-K2-W3/W4", title: "Metselverbanden & kalkzandsteen lijmwerk · Spouwmuur-detaillering & latei/DPC", levels: "Oefening 3 & 4" },
          { code: "B1-K1-W5/W6/W7", title: "Voegrijp maken, voegwerk (BRL 1905 / CUR 61) & weerbescherming", levels: "Oefening 5" }
        ]
      },
      {
        code: "P2-K1",
        title: "Gevelinspectie, kwaliteitsborging & Allround praktijkexamen (Niv 3)",
        werkprocessen: [
          { code: "P2-K1-W1..W5", title: "3 bouwplaats-inspectiezones, werktekeningscheck & Allround praktijkcases", levels: "Oefening 6" }
        ]
      }
    ],
    image: "assets/images/metselen-2022.webp",
    imageAlt: "Illustratie van een metselwerkplek met halfsteens spouwmuur, isolatie, spouwankers, houten stelprofielen met rood metselkoord, verhoogde speciekuip, troffel en waterpas",
    description:
      "6 praktijkgerichte metselgames (KD 23313): Arbo-opperplan & kwartsstof, profielen & kimlaag, metselverbanden & lijmwerk, spouwmuur & DPC, voegwerk/weerbescherming en praktijkexamen.",
    features: [
      "🧱 Nieuw · 6 metselgames",
      "📐 Lagenmaat, Spouwmuur & Voegwerk",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (≥ 80%) downloaden studenten direct een 1-pagina A4 PDF-certificaat met Westpoort-logo.",
    keywords: "metselen metselaar allround bouw kd 23313 25785 25786 arbo opperplan kwartsstof profielen stellen lagenlat kimlaag halfsteens kruisverband lijmwerk kalkzandsteen spouwmuur spouwankers latei dpc voegwerk brl 1905 cur 61 praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 · B1-K2 · P2-K1",
        label: "Keuzemenu — Alle 6 Metselen oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metselen_2022/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metselen_2022/index.html?embed=true" title="Totaaloverzicht: KD Metselen 2022 (Alle 6 micro-oefengames) — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1/W8 · B1-K2-W1/W5",
        label: "Oefening 1 — Veilige Metselwerkplek & Arbo-Opperplan",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-1-werkplek-arbo.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-1-werkplek-arbo.html?embed=true" title="Oefening 1: Veilige Metselwerkplek & Arbo-Opperplan — MBO College Westpoort" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W2 · B1-K2-W2",
        label: "Oefening 2 — Profielen Stellen, Lagenlat & Kimlaag",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-2-stelwerk-maatvoering.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-2-stelwerk-maatvoering.html?embed=true" title="Oefening 2: Profielen Stellen, Lagenlat & Kimlaag — MBO College Westpoort" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W3 · B1-K2-W4",
        label: "Oefening 3 — Metselverbanden Bouwen & Handmatig Lijmen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-3-metselverbanden-lijmwerk.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-3-metselverbanden-lijmwerk.html?embed=true" title="Oefening 3: Metselverbanden Bouwen & Handmatig Lijmen — MBO College Westpoort" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W4 · B1-K2-W3",
        label: "Oefening 4 — Spouwmuur-Detaillering & Voorzieningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-4-spouwmuur-voorzieningen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-4-spouwmuur-voorzieningen.html?embed=true" title="Oefening 4: Spouwmuur-Detaillering & Bouwkundige Voorzieningen — MBO College Westpoort" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd+",
        wp: "B1-K1-W5 · W6 · W7",
        label: "Oefening 5 — Voegrijp Maken, Voegwerk & Weerbescherming",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-5-voegen-afdekken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-5-voegen-afdekken.html?embed=true" title="Oefening 5: Voegrijp Maken, Voegwerk & Weerbescherming — MBO College Westpoort" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1 · B1-K2 · P2-K1-W1..W5",
        label: "Oefening 6 — Praktijkexamen: Gevelinspectie & A4-Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Metselen_2022/oefening-6-praktijkexamen.html?embed=true" title="Oefening 6: Afsluitend Praktijkexamen — Gevelinspectie, Kwaliteitsborging & Oplevering — MBO College Westpoort" width="100%" height="920" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "industriele-lakverwerking-2015",
    title: "Industriële Lakverwerking (KD 23005)",
    category: "mobiliteit",
    categoryLabel: "Lakverwerking",
    college: "MBO College Westpoort · Mobiliteit & Coating",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23005",
    kdLabel: "KD 23005 — Industriële lakverwerking (2015)",
    kdMeta: "Profielen: P1 Industrieel lakverwerker / Coating Specialist (25010, MBO 2) & P2 Vakkracht / Allround Coating Specialist (25011, MBO 3) · B1-K1 & P2-K1/K2",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Bereidt voor, spuit en rondt industrieel lakwerk af (Basisdeel · Niv 2 & 3)",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "Werkplek, PBM & maskeren · Klimaatmeting (dauwpunt) & voorbehandeling", levels: "Oefening 1 & 2" },
          { code: "B1-K1-W3/W4", title: "2K-lak mengen, spuitcabine & WFT meten · Pistool reinigen, opslag & KCA", levels: "Oefening 3 & 4" }
        ]
      },
      {
        code: "P2-K1 / K2",
        title: "Werkplan, laagdikte-inspectie & lakfouten (Allround · Niv 3)",
        werkprocessen: [
          { code: "P2-K1-W1/W2 · B1-K1-W5", title: "Technisch werkplan, droge laagdikte (DFT) & lakfouten oplossen", levels: "Oefening 5 & 6" }
        ]
      }
    ],
    image: "assets/images/lakverwerking-2015.webp",
    imageAlt: "Illustratie van een industriële spuitcabine met rood gecoat stalen paneel, spuitpistool, natte-laagdiktekam, dauwpuntmeter en 2K-mengbekers",
    description:
      "6 praktijkgerichte micro-oefeningen (KD 23005): PBM & maskeren, dauwpunt & voorbehandeling, 2K-lak & WFT meten, pistool reinigen & KCA, technisch werkplan/lakfouten en praktijkexamen.",
    features: [
      "🎨 Nieuw · 6 coating-oefeningen",
      "📏 Dauwpunt, 2K-lak & WFT/DFT",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (Praktijkexamen, ≥ 80%) downloaden studenten een printbaar A4 PDF-certificaat.",
    keywords: "industriele lakverwerking coating specialist kd 23005 25010 25011 pbm maskeren klimaatmeting dauwpunt voorbehandeling 2k lak spuitcabine wft dft laagdikte pistool reinigen kca afval lakfouten praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "Volledig KD 23005",
        label: "Keuzemenu — Alle 6 Lakverwerking oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/index.html?embed=true" width="100%" height="920" style="border: 1px solid #e5e7eb; border-radius: 12px; max-width: 100%;" title="KD Industriële lakverwerking (23005) — Praktijk-Oefengames | MBO College Westpoort" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "MBO 2",
        wp: "B1-K1-W1",
        label: "Oefening 1 — Werkplek, PBM & Maskeren",
        playUrl: "https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-1-werkplek-pbm-maskeren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-1-werkplek-pbm-maskeren.html?embed=true" width="100%" height="840" style="border: 1px solid #e5e7eb; border-radius: 12px; max-width: 100%;" title="Oefening 1: Werkplek, PBM & Maskeren — MBO College Westpoort" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "MBO 2–3",
        wp: "B1-K1-W2",
        label: "Oefening 2 — Klimaatmeting & Ondergrondvoorbehandeling",
        playUrl: "https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-2-klimaat-ondergrond.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-2-klimaat-ondergrond.html?embed=true" width="100%" height="860" style="border: 1px solid #e5e7eb; border-radius: 12px; max-width: 100%;" title="Oefening 2: Klimaatmeting & Ondergrondvoorbehandeling — MBO College Westpoort" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "MBO 2–3",
        wp: "B1-K1-W3",
        label: "Oefening 3 — 2K-Lak Mengen, Spuitcabine & WFT Meten",
        playUrl: "https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-3-2k-lak-spuitcabine.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-3-2k-lak-spuitcabine.html?embed=true" width="100%" height="880" style="border: 1px solid #e5e7eb; border-radius: 12px; max-width: 100%;" title="Oefening 3: 2K-Lak Mengen, Spuitcabine & WFT Meten — MBO College Westpoort" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "MBO 2–3",
        wp: "B1-K1-W4",
        label: "Oefening 4 — Pistool Reinigen, Opslag & Afval Scheiden",
        playUrl: "https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-4-reinigen-opslag-afval.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-4-reinigen-opslag-afval.html?embed=true" width="100%" height="840" style="border: 1px solid #e5e7eb; border-radius: 12px; max-width: 100%;" title="Oefening 4: Pistool Reinigen, Opslag & Afval Scheiden — MBO College Westpoort" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "MBO 3",
        wp: "P2-K1-W1/W2 · B1-K1-W5 · P2-K2-W4",
        label: "Oefening 5 — Technisch Werkplan, Laagdikte & Lakfouten",
        playUrl: "https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-5-werkplan-laagdikte-lakfouten.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-5-werkplan-laagdikte-lakfouten.html?embed=true" width="100%" height="900" style="border: 1px solid #e5e7eb; border-radius: 12px; max-width: 100%;" title="Oefening 5: Technisch Werkplan, Laagdikte & Lakfouten — MBO College Westpoort" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "Alle kern-KD's (B1-K1 + P2)",
        label: "Oefening 6 — Praktijkexamen & A4 PDF-Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Industriele_lakverwerking_2015/oefening-6-praktijkexamen.html?embed=true" width="100%" height="920" style="border: 1px solid #e5e7eb; border-radius: 12px; max-width: 100%;" title="Oefening 6: Praktijkexamen Industriële Lakverwerking — MBO College Westpoort" allowfullscreen loading="lazy"></iframe>'
      }
    ]
  },

  {
    id: "kaderfunctie-afbouw-2024",
    title: "Kaderfunctie Afbouw & Onderhoud (KD 23378)",
    category: "installatie",
    categoryLabel: "Afbouw & Kader",
    college: "MBO College Westpoort · Bouw & Afbouw",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 4",
    kdCode: "23378",
    kdLabel: "KD 23378 — Kaderfunctie afbouw en onderhoud (2024)",
    kdMeta: "Geldig vanaf 01-08-2024 · Profielen: P1 Vastgoedadviseur (25946) & P2 Uitvoerder (25947) · B1-K1, B1-K2, P1-K1 & P2-K1",
    kdKerntaken: [
      {
        code: "B1-K1 / K2",
        title: "Inspectie, calculatie, uitvoeringsplanning & VGM/KAM (Basisdeel)",
        werkprocessen: [
          { code: "B1-K1-W3/W4/W5", title: "Gevelinspectie & conditiemeting (NEN 2767) · Hoeveelheden & kostprijscalculatie", levels: "Oefening 1 & 2" },
          { code: "B1-K2-W1/W2/W3", title: "Uitvoeringsplanning, inkoopafroep & VGM-werkplekinspectie (TRA/KAM)", levels: "Oefening 3 & 4" }
        ]
      },
      {
        code: "P1-K1 / P2-K1",
        title: "Vastgoedadvies (MJOP/RGS) & uitvoering Renovatiecomplex De Haven",
        werkprocessen: [
          { code: "P1-K1-W1/W2", title: "Onderhoudsscenario's & MJOP bouwen volgens RGS", levels: "Oefening 5 & 6" },
          { code: "P2-K1-W1/W3/W4/W7", title: "Projectuitvoering, kwaliteitsbewaking & praktijkexamen De Haven", levels: "Oefening 3, 4 & 6" }
        ]
      }
    ],
    image: "assets/images/kaderfunctie-afbouw-2024.webp",
    imageAlt: "Illustratie van een bouw- en onderhoudsproject met gevel in de steigers, rode bouwhelm, tablet met planning/NEN 2767 checklist en geveltekeningen",
    description:
      "6 MBO-4 micro-oefeningen (KD 23378): NEN 2767 gevelinspectie, kostprijscalculatie, uitvoeringsplanning & inkoop, VGM/TRA/KAM, MJOP/RGS en praktijkexamen Renovatiecomplex De Haven.",
    features: [
      "🏗️ Nieuw · 6 MBO-4 casussen",
      "📋 NEN 2767, Calculatie, VGM & MJOP",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true en werken op laptop en iPad. Bij Oefening 6 (Renovatiecomplex De Haven, ≥ 80%) downloaden studenten een PDF-certificaat voor Canvas.",
    keywords: "kaderfunctie afbouw onderhoud vastgoedadviseur uitvoerder kd 23378 25946 25947 nen 2767 gevelinspectie conditiemeting calculatie kostprijs uitvoeringsplanning inkoopafroep vgm tra kam mjop rgs renovatiecomplex de haven praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1/K2 · P1-K1 · P2-K1",
        label: "Keuzemenu — Alle 6 Kaderfunctie Afbouw oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/index.html?embed=true" title="Kaderfunctie afbouw en onderhoud (MBO 4) — Alle 6 Micro-oefengames" width="100%" height="920" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W3 (NEN 2767)",
        label: "Oefening 1 — Gevelinspectie & Conditiemeting (NEN 2767)",
        playUrl: "https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-1-gevelinspectie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-1-gevelinspectie.html?embed=true" title="Oefening 1: Gevelinspectie & Conditiemeting (NEN 2767)" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis/Midden",
        wp: "B1-K1-W4 · B1-K1-W5",
        label: "Oefening 2 — Hoeveelheden & Kostprijscalculatie",
        playUrl: "https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-2-calculatie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-2-calculatie.html?embed=true" title="Oefening 2: Hoeveelheden & Kostprijscalculatie" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Midden",
        wp: "B1-K2-W1/W3 · P2-K1-W1",
        label: "Oefening 3 — Uitvoeringsplanning, Werkvolgorde & Inkoopafroep",
        playUrl: "https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-3-uitvoeringsplanning.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-3-uitvoeringsplanning.html?embed=true" title="Oefening 3: Uitvoeringsplanning, Werkvolgorde & Inkoopafroep" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Midden+",
        wp: "B1-K2-W2 · P2-K1-W3",
        label: "Oefening 4 — VGM-Werkplekinspectie, TRA & KAM-zorg",
        playUrl: "https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-4-vgm-inspectie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-4-vgm-inspectie.html?embed=true" title="Oefening 4: VGM-Werkplekinspectie, TRA & KAM-zorg" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd",
        wp: "P1-K1-W1/W2 · B1-K1-W1",
        label: "Oefening 5 — Onderhoudsscenario's & MJOP bouwen (RGS)",
        playUrl: "https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-5-mjop-rgs.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-5-mjop-rgs.html?embed=true" title="Oefening 5: Onderhoudsscenario\'s & MJOP bouwen (RGS)" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1/K2 · P1-K1 · P2-K1",
        label: "Oefening 6 — Praktijkexamen: Renovatiecomplex De Haven",
        playUrl: "https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Kaderfunctie_afbouw_en_onderhoud_2024/oefening-6-praktijkexamen.html?embed=true" title="Oefening 6: Praktijkexamen — Renovatiecomplex De Haven" width="100%" height="940" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "infratechniek-2024",
    title: "Infratechniek — Kabels & Leidingen (KD 23404)",
    category: "installatie",
    categoryLabel: "Infratechniek",
    college: "MBO College Westpoort · Bouw & Infra",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23404",
    kdLabel: "KD 23404 — Infratechniek (2024)",
    kdMeta: "Gewijzigd 2024 · Basisdeel B1-K1 (W1 t/m W5) & P2-K1-W3 · MBO niveau 2 & 3 (kabels, leidingen, KLIC, HAK & beproeven)",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Legt kabels en leidingen veilig aan en stelt in bedrijf (Basisdeel · Niv 2 & 3)",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "Werkplek inrichten & LMRA langs de weg · KLIC-kaart & proefsleuven", levels: "Oefening 1 & 2" },
          { code: "B1-K1-W3", title: "Veiligstellen & leidingen aanleggen in de sleuf · Huisaansluitkast (HAK) monteren", levels: "Oefening 3 & 4" },
          { code: "B1-K1-W4/W5", title: "Beproeven, meten & in bedrijf stellen · Storing, revisieschets & oplevering", levels: "Oefening 5 & 6" }
        ]
      }
    ],
    image: "assets/images/infratechniek-2024.webp",
    imageAlt: "Illustratie van een infratechniek-werkplek met beschoeide leidingsleuf, gekleurde kabels en leidingen, open huisaansluitkast (HAK), KLIC-tablet en afzetting",
    description:
      "6 praktijkgerichte micro-oefeningen (KD 23404): LMRA langs de weg, KLIC-kaart & proefsleuf, veiligstellen & leidingen in de sleuf, huisaansluitkast (HAK), beproeven/meten en praktijkexamen.",
    features: [
      "⚡ Nieuw · 6 infra-oefeningen",
      "🗺️ KLIC, Sleuf, HAK & Beproeven",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (Storing, Revisieschets & Oplevering, ≥ 80%) downloaden studenten een A4 PDF-certificaat.",
    keywords: "infratechniek infra kabels leidingen kd 23404 lmra klic proefsleuf veiligstellen sleuf huisaansluitkast hak monteren aansluiten beproeven meten in bedrijf stellen storing revisieschets oplevering praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1-W1 t/m W5",
        label: "Keuzemenu — Alle 6 Infratechniek oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Infratechniek_2024/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Infratechniek_2024/index.html?embed=true" title="Micro-oefengames Infratechniek (KD 23404) — MBO College Westpoort" width="100%" height="920" style="border: 1px solid #E2E5EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1",
        label: "Oefening 1 — Werkplek inrichten & LMRA langs de weg",
        playUrl: "https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-1-werkplek-lmra.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-1-werkplek-lmra.html?embed=true" title="Oefening 1: Werkplek inrichten en LMRA langs de weg (B1-K1-W1)" width="100%" height="880" style="border: 1px solid #E2E5EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W2",
        label: "Oefening 2 — KLIC-kaart lezen & veilig proefsleuven graven",
        playUrl: "https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-2-klic-proefsleuf.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-2-klic-proefsleuf.html?embed=true" title="Oefening 2: KLIC-kaart lezen en veilig proefsleuven graven (B1-K1-W2)" width="100%" height="880" style="border: 1px solid #E2E5EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W3",
        label: "Oefening 3 — Veiligstellen & leidingen aanleggen in de sleuf",
        playUrl: "https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-3-veiligstellen-sleuf.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-3-veiligstellen-sleuf.html?embed=true" title="Oefening 3: Veiligstellen en leidingen aanleggen in de sleuf (B1-K1-W3)" width="100%" height="880" style="border: 1px solid #E2E5EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W3 · P2-K1-W3",
        label: "Oefening 4 — Huisaansluitkast (HAK) monteren & aansluiten",
        playUrl: "https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-4-hak-monteren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-4-hak-monteren.html?embed=true" title="Oefening 4: Huisaansluitkast HAK monteren en aansluiten (B1-K1-W3)" width="100%" height="880" style="border: 1px solid #E2E5EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd+",
        wp: "B1-K1-W4",
        label: "Oefening 5 — Beproeven, meten & veilig in bedrijf stellen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-5-beproeven-meten.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-5-beproeven-meten.html?embed=true" title="Oefening 5: Beproeven, meten en veilig in bedrijf stellen (B1-K1-W4)" width="100%" height="900" style="border: 1px solid #E2E5EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1-W1 t/m W5",
        label: "Oefening 6 — Praktijkexamen: Storing, Revisieschets & PDF",
        playUrl: "https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Infratechniek_2024/oefening-6-praktijkexamen.html?embed=true" title="Oefening 6: Praktijkexamen Infratechniek met certificaat (B1-K1-W1 t/m W5)" width="100%" height="940" style="border: 1px solid #E2E5EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "fietstechniek-2025",
    title: "Fietstechniek — Micro-Oefeningen (KD 23415)",
    category: "mobiliteit",
    categoryLabel: "Fietstechniek",
    college: "MBO College Westpoort · Mobiliteit & Fiets",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23415",
    kdLabel: "KD 23415 — Fietstechniek (2025)",
    kdMeta: "Geldig vanaf 01-08-2025 · Profielen: P1 Fietstechnicus (27038, Niv 2) & P2 Eerste fietstechnicus (27039, Niv 3) · B1-K1 t/m B1-K4 & P2-K1",
    kdKerntaken: [
      {
        code: "B1-K1 / K2",
        title: "Afleveringsklaar maken & onderhoudsinspectie (Niv 2 & 3)",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "Nieuwe fiets afleveringsklaar maken (momentsleutel, ETRTO & RVV)", levels: "Oefening 1" },
          { code: "B1-K2-W1/W2", title: "Onderhoudsinspectie & slijtage meten (ketting, schijf, remblokken)", levels: "Oefening 2" }
        ]
      },
      {
        code: "B1-K3 / K4",
        title: "Repareren, afstellen & inruil taxeren",
        werkprocessen: [
          { code: "B1-K3-W1/W2", title: "Derailleur & hydraulische schijfrem afstellen (KGA/VGM)", levels: "Oefening 3" },
          { code: "B1-K4-W2", title: "Inruilfiets taxeren (RDW/Stop Heling, accu-SoH) & werkbon afronden", levels: "Oefening 5" }
        ]
      },
      {
        code: "P2-K1",
        title: "Diagnose & storingen aan e-bikes (Eerste fietstechnicus · Niv 3)",
        werkprocessen: [
          { code: "P2-K1-W2/W3", title: "E-bike storing uitlezen, PGS 37-2 Li-ion veiligheid & multimeter", levels: "Oefening 4 & 6" }
        ]
      }
    ],
    image: "assets/images/fietstechniek-2025.webp",
    imageAlt: "Illustratie van een moderne fietswerkplaats met e-bike op rode montagestandaard, schijfrem, multimeter en rode gereedschapskar",
    description:
      "6 praktijkgerichte micro-oefeningen (KD 23415): fiets afleveringsklaar maken, slijtage meten, derailleur & schijfrem, e-bike diagnose (foutcode 503), inruil taxeren en praktijkexamen.",
    features: [
      "🚲 Nieuw · 6 werkplaatsoefeningen",
      "🔋 E-bike diagnose & Hydraulische rem",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (Praktijkexamen, ≥ 80%) downloaden studenten een officieel MBO College Westpoort PDF-certificaat.",
    keywords: "fietstechniek fiets e-bike kd 23415 27038 27039 afleveringsklaar momentsleutel etrto kettingslijtage derailleur hydraulische schijfrem li-ion pgs 37-2 foutcode 503 multimeter inruil taxatie praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 t/m B1-K4 · P2-K1",
        label: "Keuzemenu — Alle 6 Fietstechniek oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/index.html?embed=true" width="100%" height="860" style="border:0;border-radius:10px;max-width:100%;" title="KD Fietstechniek 2025 — Alle micro-oefeningen (MBO College Westpoort)" loading="lazy"></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1 · B1-K1-W2",
        label: "Oefening 1 — Nieuwe fiets afleveringsklaar maken",
        playUrl: "https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-1-afleveringsklaar.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-1-afleveringsklaar.html?embed=true" width="100%" height="780" style="border:0;border-radius:10px;max-width:100%;" title="Oefening 1: Nieuwe fiets afleveringsklaar maken (B1-K1-W1 & B1-K1-W2)" loading="lazy"></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K2-W1 · B1-K2-W2",
        label: "Oefening 2 — Onderhoudsinspectie & slijtage meten",
        playUrl: "https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-2-onderhoudsinspectie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-2-onderhoudsinspectie.html?embed=true" width="100%" height="800" style="border:0;border-radius:10px;max-width:100%;" title="Oefening 2: Onderhoudsinspectie & slijtage meten (B1-K2-W1 & B1-K2-W2)" loading="lazy"></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K3-W1 · B1-K3-W2",
        label: "Oefening 3 — Derailleur & hydraulische schijfrem afstellen",
        playUrl: "https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-3-derailleur-schijfrem.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-3-derailleur-schijfrem.html?embed=true" width="100%" height="800" style="border:0;border-radius:10px;max-width:100%;" title="Oefening 3: Derailleur & hydraulische schijfrem afstellen (B1-K3-W1 & B1-K3-W2)" loading="lazy"></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Niv 3 · E-bike",
        wp: "P2-K1-W2 · P2-K1-W3",
        label: "Oefening 4 — E-bike storing uitlezen & elektrisch meten",
        playUrl: "https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-4-ebike-diagnose.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-4-ebike-diagnose.html?embed=true" width="100%" height="820" style="border:0;border-radius:10px;max-width:100%;" title="Oefening 4: E-bike storing uitlezen & elektrisch meten (P2-K1-W2 & P2-K1-W3)" loading="lazy"></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K4-W2 · P2-K1-W4",
        label: "Oefening 5 — Inruilfiets taxeren & werkbon afronden",
        playUrl: "https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-5-inruil-taxatie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-5-inruil-taxatie.html?embed=true" width="100%" height="820" style="border:0;border-radius:10px;max-width:100%;" title="Oefening 5: Inruilfiets taxeren & werkbon afronden (B1-K4-W2 & P2-K1-W4)" loading="lazy"></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1 t/m B1-K4 · P2-K1",
        label: "Oefening 6 — Praktijkexamen & A4-Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Fietstechniek-2025/oefening-6-praktijkexamen.html?embed=true" width="100%" height="880" style="border:0;border-radius:10px;max-width:100%;" title="Oefening 6: Afsluitend Praktijkexamen Fietstechniek + Praktijkcertificaat" loading="lazy"></iframe>'
      }
    ]
  },

  {
    id: "timmeren-2022",
    title: "Timmeren — 13 Werkprocessen (KD 23331)",
    category: "installatie",
    categoryLabel: "Timmeren",
    college: "MBO College Westpoort · Bouw & Hout",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    wideTile: true,
    kdCode: "23331",
    kdLabel: "KD 23331 — Timmeren (2022)",
    kdMeta: "Profielen: P1 Timmerman (25829, Niv 2) & P2 Allround timmerman (25828, Niv 3) · Alle 13 werkprocessen (B1-K1-W1..W8 & P2-K1-W1..W5)",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Voert timmerwerkzaamheden uit (Basisdeel · Niv 2 & 3)",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "Werkplek inrichten (NEN 3140) & uitzetten/maatvoering (3-4-5 & bouwlaser)", levels: "W1 & W2" },
          { code: "B1-K1-W3/W4", title: "Constructiedelen verwijderen & hulp-/ondersteuningsconstructies stellen", levels: "W3 & W4" },
          { code: "B1-K1-W5/W6", title: "Bouwmaterialen bewerken (zaagtafel) & prefab HSB-elementen plaatsen", levels: "W5 & W6" },
          { code: "B1-K1-W7/W8", title: "Afbouw monteren (PKVW/SKG***) & circulaire werkplek opruimen", levels: "W7 & W8" }
        ]
      },
      {
        code: "P2-K1",
        title: "Organiseert dagelijkse werkzaamheden van collega's (Allround timmerman · Niv 3)",
        werkprocessen: [
          { code: "P2-K1-W1/W2", title: "Werkzaamheden verdelen, begeleiden & V&G/kwaliteitsinspectie", levels: "P2-W1 & W2" },
          { code: "P2-K1-W3/W4/W5", title: "Afstemmen met derden, Lean-voortgang bewaken & rapporteren", levels: "P2-W3, W4 & W5" }
        ]
      }
    ],
    image: "assets/images/timmeren-2022.webp",
    imageAlt: "Illustratie van een timmerwerkplaats met houten HSB-frame, rode bouwlaser op statief, cirkelzaagtafel, waterpas en winkelhaak",
    description:
      "Alle 13 werkprocessen uit KD Timmeren 2022 (8 Basisdeel MBO 2–3 + 5 Allround MBO 3): bouwplaats, uitzetraam/laser, sloop, bekisting, zaagtafel, HSB, PKVW-afbouw en uitvoering.",
    features: [
      "🪚 Nieuw · 13 werkprocessen",
      "🏗️ Basis (Niv 2–3) & Allround (Niv 3)",
      "📋 Los per werkproces in Canvas"
    ],
    teacherTip:
      "Alle 13 werkprocessen zijn als losse, vergrendelde Canvas-oefeningen (?embed=true) beschikbaar, verdeeld over Basisdeel B1-K1 (Niv 2 & 3) en Profieldeel P2-K1 (Allround Niv 3).",
    keywords: "timmeren timmerman allround kd 23331 25828 25829 bouw hout uitzetraam bouwlaser 3-4-5 sloop bekisting zaagtafel prefab hsb afbouw pkvw skg afvalstraat ploeg planbord lean dagrapport",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 (W1–W8) · P2-K1 (W1–W5)",
        label: "Keuzemenu — Alle 13 werkprocessen Timmeren",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/index.html?embed=true" title="KD Timmeren 2022 — Interactieve Micro-Oefengames — MBO College Westpoort" width="100%" height="900" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w1",
        isNew: true,
        badge: "Basis · W1",
        wp: "B1-K1-W1",
        label: "B1-K1-W1 — Richt werkplek in (Bouwplaats & NEN 3140)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w1-werkplek-inrichten.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w1-werkplek-inrichten.html?embed=true" title="B1-K1-W1: Richt werkplek in — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w2",
        isNew: true,
        badge: "Basis · W2",
        wp: "B1-K1-W2",
        label: "B1-K1-W2 — Zet bouwwerk uit & maatvoering (3-4-5 & Laser)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w2-uitzetten-maatvoering.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w2-uitzetten-maatvoering.html?embed=true" title="B1-K1-W2: Zet bouwwerk uit en controleert maatvoering — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w3",
        isNew: true,
        badge: "Basis · W3",
        wp: "B1-K1-W3",
        label: "B1-K1-W3 — Verwijdert constructiedelen (Renovatie-Röntgen)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w3-constructiedelen-verwijderen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w3-constructiedelen-verwijderen.html?embed=true" title="B1-K1-W3: Verwijdert constructiedelen — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w4",
        isNew: true,
        badge: "Basis · W4",
        wp: "B1-K1-W4",
        label: "B1-K1-W4 — Stelt hulp- & ondersteuningsconstructies",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w4-hulpconstructies-stellen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w4-hulpconstructies-stellen.html?embed=true" title="B1-K1-W4: Stelt hulp- en/of ondersteuningsconstructies — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w5",
        isNew: true,
        badge: "Basis · W5",
        wp: "B1-K1-W5",
        label: "B1-K1-W5 — Bewerkt bouwmaterialen (Zaagtafel & Verbinding)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w5-bouwmaterialen-bewerken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w5-bouwmaterialen-bewerken.html?embed=true" title="B1-K1-W5: Bewerkt bouwmaterialen — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w6",
        isNew: true,
        badge: "Basis · W6",
        wp: "B1-K1-W6",
        label: "B1-K1-W6 — Plaatst prefab elementen (Kraan & HSB-montage)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w6-prefab-elementen-plaatsen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w6-prefab-elementen-plaatsen.html?embed=true" title="B1-K1-W6: Plaatst prefab elementen (ruwbouw) — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w7",
        isNew: true,
        badge: "Basis · W7",
        wp: "B1-K1-W7",
        label: "B1-K1-W7 — Monteert producten (Draai-Kiep & PKVW)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w7-producten-monteren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w7-producten-monteren.html?embed=true" title="B1-K1-W7: Monteert producten en onderdelen (afbouw) — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "b1-k1-w8",
        isNew: true,
        badge: "Basis · W8",
        wp: "B1-K1-W8",
        label: "B1-K1-W8 — Ruimt werkplek op (Circulaire Afvalstraat)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w8-werkplek-opruimen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/b1-k1-w8-werkplek-opruimen.html?embed=true" title="B1-K1-W8: Ruimt werkplek op — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "p2-k1-w1",
        isNew: true,
        badge: "Allround · W1",
        wp: "P2-K1-W1",
        label: "P2-K1-W1 — Verdeelt werkzaamheden & begeleidt collega's",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w1-werkzaamheden-verdelen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w1-werkzaamheden-verdelen.html?embed=true" title="P2-K1-W1: Verdeelt werkzaamheden en begeleidt collega\'s — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "p2-k1-w2",
        isNew: true,
        badge: "Allround · W2",
        wp: "P2-K1-W2",
        label: "P2-K1-W2 — Bewaakt kwaliteit & voorschriften (V&G)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w2-kwaliteit-voorschriften.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w2-kwaliteit-voorschriften.html?embed=true" title="P2-K1-W2: Bewaakt kwaliteit en controleert op naleving van voorschriften — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "p2-k1-w3",
        isNew: true,
        badge: "Allround · W3",
        wp: "P2-K1-W3",
        label: "P2-K1-W3 — Overlegt en stemt af met derden (Meerwerk)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w3-overleggen-derden.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w3-overleggen-derden.html?embed=true" title="P2-K1-W3: Overlegt en stemt af met derden — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "p2-k1-w4",
        isNew: true,
        badge: "Allround · W4",
        wp: "P2-K1-W4",
        label: "P2-K1-W4 — Bewaakt voortgang (Lean-Bouwplanning)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w4-voortgang-bewaken.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w4-voortgang-bewaken.html?embed=true" title="P2-K1-W4: Bewaakt voortgang — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "p2-k1-w5",
        isNew: true,
        badge: "Allround · W5",
        wp: "P2-K1-W5",
        label: "P2-K1-W5 — Rapporteert aan leidinggevende (Dagrapport)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w5-rapporteren-leidinggevende.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Timmeren-2022/p2-k1-w5-rapporteren-leidinggevende.html?embed=true" title="P2-K1-W5: Rapporteert aan leidinggevende — MBO College Westpoort" width="100%" height="780" style="border: 1px solid #E2E5EA; border-radius: 12px; width: 100%; min-height: 760px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "mechatronica-2027",
    title: "Mechatronica — Micro-Oefeningen (KD 23462)",
    category: "engineering",
    categoryLabel: "Mechatronica",
    college: "MBO College Westpoort · Mechatronica",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23462",
    kdLabel: "KD 23462 — Mechatronica (2027)",
    kdMeta: "Geldig vanaf 01-08-2027 · B1-K1 (W1–W5) & P2/P3/P4/P5-K1 · LMRA/LOTO, elektropneumatiek, controlemeting, VFD & ATS storingzoeken",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Voert werkzaamheden uit aan mechatronische systemen (Basisdeel)",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "Werkplek veiligstellen — LMRA & LOTO", levels: "Oefening 1" },
          { code: "B1-K1-W3/W4", title: "Elektropneumatische opbouw, sensor aansluiten & controlemeting", levels: "Oefening 2 & 3" }
        ]
      },
      {
        code: "P2–P5",
        title: "Inregelen, testen & systematisch storingzoeken (Profieldeel)",
        werkprocessen: [
          { code: "P2/P3/P4-K1", title: "Frequentieregelaar (VFD), smoring & sensor inregelen", levels: "Oefening 4" },
          { code: "P3/P5-K1-W2", title: "Systematisch storingzoeken (ATS) in Pick-&-Place cel & eindoplevering", levels: "Oefening 5 & 6" }
        ]
      }
    ],
    image: "assets/images/mechatronica-2027.webp",
    imageAlt: "Illustratie van een mechatronica-lab met elektropneumatische sorteerlijn, pneumatische cilinder, inductieve sensor, frequentieregelaar en LOTO-hangslot",
    description:
      "6 industriële micro-oefeningen (KD 23462): LMRA & LOTO, elektropneumatiek & sensoren, mechanische/elektrische controlemeting, VFD inregelen, ATS storingzoeken en praktijkexamen.",
    features: [
      "⚙️ Nieuw · 6 mechatronica-games",
      "🔌 Pneumatiek, VFD & ATS Storingzoeken",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true en werken op laptop en iPad. Bij Oefening 6 (≥ 80%) downloaden studenten een printbaar A4 PDF-certificaat voor Canvas.",
    keywords: "mechatronica kd 23462 lmra loto elektropneumatiek cilinder sensor controlemeting frequentieregelaar vfd smoring storingzoeken ats pick and place sorteerlijn praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 · P2–P5-K1",
        label: "Keuzemenu — Alle 6 Mechatronica oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD-Mechatronica-2027/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Mechatronica-2027/index.html?embed=true" title="KD Mechatronica 2027 — Overzicht Micro-oefeningen (MBO College Westpoort)" width="100%" height="920" style="border: 1px solid #e5e7eb; border-radius: 8px; max-width: 100%; display: block;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1 · B1-K1-W2",
        label: "Oefening 1 — Werkplek veiligstellen: LMRA & LOTO",
        playUrl: "https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-1-lmra-loto.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-1-lmra-loto.html?embed=true" title="Oefening 1: Werkplek veiligstellen — LMRA en LOTO (KD Mechatronica 2027)" width="100%" height="820" style="border: 1px solid #e5e7eb; border-radius: 8px; max-width: 100%; display: block;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W3 · P2-K1-W2",
        label: "Oefening 2 — Elektropneumatische opbouw & sensor aansluiten",
        playUrl: "https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-2-elektropneumatiek.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-2-elektropneumatiek.html?embed=true" title="Oefening 2: Elektropneumatische opbouw en sensor aansluiten (KD Mechatronica 2027)" width="100%" height="860" style="border: 1px solid #e5e7eb; border-radius: 8px; max-width: 100%; display: block;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Midden",
        wp: "B1-K1-W4 · P2-K1-W4 · P5-K1-W1",
        label: "Oefening 3 — Mechanische & elektrische controlemeting",
        playUrl: "https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-3-controlemeting.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-3-controlemeting.html?embed=true" title="Oefening 3: Mechanische en elektrische controlemeting aandrijfunit (KD Mechatronica 2027)" width="100%" height="860" style="border: 1px solid #e5e7eb; border-radius: 8px; max-width: 100%; display: block;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Midden+",
        wp: "P2-K1-W3 · P3/P4-K1-W4",
        label: "Oefening 4 — Frequentieregelaar (VFD), smoring & sensor inregelen",
        playUrl: "https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-4-inregelen-vfd.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-4-inregelen-vfd.html?embed=true" title="Oefening 4: Frequentieregelaar, smoring en sensor inregelen (KD Mechatronica 2027)" width="100%" height="860" style="border: 1px solid #e5e7eb; border-radius: 8px; max-width: 100%; display: block;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd",
        wp: "P3-K1-W2 · P5-K1-W2",
        label: "Oefening 5 — Systematisch storingzoeken (ATS) in Pick-&-Place cel",
        playUrl: "https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-5-storingzoeken-ats.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-5-storingzoeken-ats.html?embed=true" title="Oefening 5: Systematisch storingzoeken ATS Pick-and-Place (KD Mechatronica 2027)" width="100%" height="900" style="border: 1px solid #e5e7eb; border-radius: 8px; max-width: 100%; display: block;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1-W1..W5 · P2–P5-K1",
        label: "Oefening 6 — Praktijkexamen: Eindoplevering Sorteerlijn & PDF",
        playUrl: "https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-6-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Mechatronica-2027/oefening-6-praktijkexamen.html?embed=true" title="Oefening 6: Praktijkexamen Complete Sorteerlijn met certificaat (KD Mechatronica 2027)" width="100%" height="920" style="border: 1px solid #e5e7eb; border-radius: 8px; max-width: 100%; display: block;" loading="lazy" allow="fullscreen" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "gww-2022",
    title: "Grond-, Water- & Wegenbouw (KD 23303)",
    category: "installatie",
    categoryLabel: "Infra · GWW",
    college: "MBO College Westpoort · Bouw & Infra",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23303",
    kdLabel: "KD 23303 — Grond-, water- en wegenbouw (2022)",
    kdMeta: "Profielen: P5 Vakman gww (25756), P6 Allround vakman gww (25750), P3 Opperman bestratingen (25754) & P4 Straatmaker (25755)",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Voert GWW-werkzaamheden veilig en nauwkeurig uit (Basisdeel)",
        werkprocessen: [
          { code: "B1-K1-W1/W6", title: "Verkeersafzetting langs de weg inrichten (CROW 96b)", levels: "Oefening 1" },
          { code: "B1-K1-W3/W4", title: "KLIC-melding lezen, proefsleuf (WIBON/CROW 500) & waterpassen (NAP)", levels: "Oefening 2 & 3" }
        ]
      },
      {
        code: "P3–P6",
        title: "Riolering, wegfundering, bestrating & integrale inspectie",
        werkprocessen: [
          { code: "P5/P6-K1", title: "Sleufveiligheid, bemaling, RWA/DWA-riool & wegfundering", levels: "Oefening 4 & 5" },
          { code: "P3/P4-K1 · P6-K2", title: "Banden stellen, bestratingsverband (RAW/CROW) & opleverinspectie", levels: "Oefening 5 & 6" }
        ]
      }
    ],
    image: "assets/images/gww-2022.webp",
    imageAlt: "Illustratie van een GWW-werkplek met rood-witte CROW-afzetting, waterpasinstrument en baak, beschoeide sleuf met riolering/kabels en bestrating",
    description:
      "6 praktijkgerichte infra-oefeningen (KD 23303): CROW 96b verkeersafzetting, KLIC & proefsleuf, waterpassen (NAP), sleufveiligheid & riool, wegfundering/bestrating en praktijkexamen.",
    features: [
      "🚧 Nieuw · 6 GWW-oefeningen",
      "📐 CROW 96b, KLIC, NAP & Riool",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn volledig vergrendeld met ?embed=true. Bij Oefening 6 (≥ 80%) downloaden studenten een printbaar A4 PDF-certificaat voor inlevering in Canvas.",
    keywords: "gww grond water wegenbouw infra straatmaker vakman kd 23303 25750 25754 25755 25756 crow 96b verkeersafzetting klic wibon proefsleuf waterpassen nap bob afschot sleufveiligheid bemaling riool rwa dwa bestrating raw praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 · P3–P6-K1/K2",
        label: "Keuzemenu — Alle 6 GWW-oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/index.html?embed=true" title="Grond-, water- en wegenbouw (2022) — Alle 6 micro-oefeningen — MBO College Westpoort" width="100%" height="920" style="border: 0; border-radius: 12px; width: 100%; display: block;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1 · B1-K1-W6 (CROW 96b)",
        label: "Oefening 1 — Verkeersafzetting langs de weg inrichten",
        playUrl: "https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-1-verkeersafzetting.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-1-verkeersafzetting.html?embed=true" title="Oefening 1 — Verkeersafzetting langs de weg inrichten — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 12px; width: 100%; display: block;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W4 (WIBON / CROW 500)",
        label: "Oefening 2 — KLIC-melding lezen & proefsleuf graven",
        playUrl: "https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-2-klic-proefsleuf.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-2-klic-proefsleuf.html?embed=true" title="Oefening 2 — KLIC-melding lezen en proefsleuf graven — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 12px; width: 100%; display: block;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W3 · P5/P6-K1 (NAP)",
        label: "Oefening 3 — Maatvoeren: waterpassen, peil & afschot",
        playUrl: "https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-3-maatvoeren-waterpassen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-3-maatvoeren-waterpassen.html?embed=true" title="Oefening 3 — Maatvoeren: waterpassen, peil en afschot uitzetten — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 12px; width: 100%; display: block;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Gevorderd",
        wp: "P5/P6-K1 (Arbo / RWA-DWA)",
        label: "Oefening 4 — Sleufveiligheid, bemaling & rioolaansluiting",
        playUrl: "https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-4-sleufveiligheid-riool.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-4-sleufveiligheid-riool.html?embed=true" title="Oefening 4 — Sleufveiligheid, bemaling en rioolaansluiting — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 12px; width: 100%; display: block;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd+",
        wp: "B1-K1-W5 · P3/P4/P5/P6-K1",
        label: "Oefening 5 — Wegfundering, banden stellen & bestrating",
        playUrl: "https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-5-wegfundering-bestrating.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-5-wegfundering-bestrating.html?embed=true" title="Oefening 5 — Wegfundering, banden stellen en bestratingsverband — MBO College Westpoort" width="100%" height="860" style="border: 0; border-radius: 12px; width: 100%; display: block;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "Integraal B1-K1 · P5/P6-K1/K2",
        label: "Oefening 6 — Praktijkexamen: GWW-Inspectie & Oplevering",
        playUrl: "https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-6-praktijkexamen-inspectie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Grond-water-en-wegenbouw-2022/oefening-6-praktijkexamen-inspectie.html?embed=true" title="Oefening 6 — Praktijkexamen: Integrale GWW-Werkplekinspectie en Oplevering — MBO College Westpoort" width="100%" height="940" style="border: 0; border-radius: 12px; width: 100%; display: block;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "railvervoer-2025",
    title: "Railvervoer — Machinist (KD 23419)",
    category: "mobiliteit",
    categoryLabel: "Railvervoer",
    college: "MBO College Westpoort · Mobiliteit & Rail",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 3",
    kdCode: "23419",
    kdLabel: "KD 23419 — Railvervoer (2025)",
    kdMeta: "Geldig vanaf 01-08-2025 · Profiel P1 Machinist railvervoer (Crebonr. 27044, MBO niveau 3) · B1-K1 t/m B1-K3 & VVRV",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Bereidt het rijden met railvoertuigen voor",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "PBM, veiligheid & veilige looproute op het emplacement", levels: "Oefening 1" },
          { code: "B1-K1-W3", title: "Dagelijkse controle van het krachtvoertuig (rondgang & logboek)", levels: "Oefening 2" }
        ]
      },
      {
        code: "B1-K2",
        title: "Rangeert en stelt treinen samen",
        werkprocessen: [
          { code: "B1-K2-W1/W3", title: "Koppelen, luchtleidingen aansluiten & handwissel bedienen", levels: "Oefening 3" },
          { code: "B1-K2-W2/W3", title: "Veilig rijden en communiceren bij seinen & borden", levels: "Oefening 5" }
        ]
      },
      {
        code: "B1-K3",
        title: "Rijdt railvoertuigen op de vrije baan & handelt bij onregelmatigheden",
        werkprocessen: [
          { code: "B1-K3-W1", title: "Ritvoorbereiding: remvermogen berekenen & remproef uitvoeren", levels: "Oefening 4" },
          { code: "B1-K3-W2", title: "Rijden op de vrije baan: seinen, snelheidsborden & ATB/ERTMS", levels: "Oefening 5" },
          { code: "B1-K3-W3/W4/W5", title: "Storingen, onregelmatigheden & VVRV-veiligheidscommunicatie", levels: "Oefening 6 (Praktijkexamen)" }
        ]
      }
    ],
    image: "assets/images/railvervoer-2025.webp",
    imageAlt: "Illustratie van een spoorwegemplacement met rode elektrische locomotief, Nederlands sein, handwissel, veiligheidsvest en ATB/ERTMS-cabinedisplay",
    description:
      "6 praktijkgerichte micro-oefeningen voor Machinist Railvervoer (KD 23419): emplacement & PBM, rondgang & logboek, koppelen & handwissel, remproef, seinen/ATB/ERTMS en VVRV-praktijkexamen.",
    features: [
      "🚆 Nieuw · 6 micro-oefeningen",
      "🚦 Seinen, Remproef & ATB/ERTMS",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true voor Canvas. Bij Oefening 6 (Praktijkexamen, ≥ 80%) downloaden studenten een printbaar A4 PDF-certificaat als bewijslast.",
    keywords: "railvervoer machinist trein locomotief kd 23419 27044 emplacement pbm rondgang logboek koppelen luchtleidingen handwissel remvermogen remproef seinen atb ertms vvrv praktijkexamen",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 t/m B1-K3 & VVRV",
        label: "Keuzemenu — Alle 6 Railvervoer oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/Railvervoer/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Railvervoer/index.html?embed=true" title="Railvervoer — Alle 6 micro-oefeningen (MBO College Westpoort)" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1 · B1-K1-W2",
        label: "Oefening 1 — Veilig naar de loc: PBM & Emplacement-looproute",
        playUrl: "https://meuwsene-rocva.github.io/Railvervoer/oefening-1.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Railvervoer/oefening-1.html?embed=true" title="Oefening 1: Veilig naar de loc — PBM & Emplacement-looproute" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W3",
        label: "Oefening 2 — Dagelijkse controle krachtvoertuig (Rondgang & Logboek)",
        playUrl: "https://meuwsene-rocva.github.io/Railvervoer/oefening-2.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Railvervoer/oefening-2.html?embed=true" title="Oefening 2: Dagelijkse controle van het krachtvoertuig & Logboek" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K2-W1 · B1-K2-W3",
        label: "Oefening 3 — Koppelen, Luchtleidingen & Handwissel bedienen",
        playUrl: "https://meuwsene-rocva.github.io/Railvervoer/oefening-3.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Railvervoer/oefening-3.html?embed=true" title="Oefening 3: Koppelen, Luchtleidingen & Handwissel bedienen" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K3-W1",
        label: "Oefening 4 — Ritvoorbereiding: Remvermogen & Remproef",
        playUrl: "https://meuwsene-rocva.github.io/Railvervoer/oefening-4.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Railvervoer/oefening-4.html?embed=true" title="Oefening 4: Ritvoorbereiding — Remvermogen & Remproef" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd+",
        wp: "B1-K3-W2 · B1-K2-W2/W3",
        label: "Oefening 5 — Vrije Baan: Seinen, Snelheidsborden & ATB/ERTMS",
        playUrl: "https://meuwsene-rocva.github.io/Railvervoer/oefening-5.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Railvervoer/oefening-5.html?embed=true" title="Oefening 5: Rijden op de Vrije Baan — Seinen, Borden & ATB/ERTMS" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K3-W3/W4/W5 · VVRV",
        label: "Oefening 6 — Praktijkexamen: Storingen, VVRV & A4-Certificaat",
        playUrl: "https://meuwsene-rocva.github.io/Railvervoer/oefening-6.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Railvervoer/oefening-6.html?embed=true" title="Oefening 6: Praktijkexamen Railvervoer & Certificaat" width="100%" height="940" style="border: 1px solid #E5E7EB; border-radius: 12px;" loading="lazy" allowfullscreen="allowfullscreen"></iframe>'
      }
    ]
  },

  {
    id: "technisch-tekenen-2015",
    title: "Technisch Tekenen — CAD & BIM (KD 23123)",
    category: "engineering",
    categoryLabel: "Technisch Tekenen",
    college: "MBO College Westpoort · Engineering & Tekenen",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 3–4",
    kdCode: "23123",
    kdLabel: "KD 23123 — Technisch tekenen (2015)",
    kdMeta: "Profielen: P1 Tekenaar werktuigbouw (25315), P2 W-installaties (25316), P3 Constructeur (25312), P4 Ontwerper E (25313) & P5 Ontwerper W (25314)",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Tekent een product of installatie (Basisdeel)",
        werkprocessen: [
          { code: "B1-K1-W1/W2", title: "Europese projectie, lijnsoorten, onderhoek, maatvoering & ISO-passingen", levels: "Oefening 1 & 2" },
          { code: "B1-K1-W3", title: "Samenstellingstekening, positienummers & stuklijst (BOM)", levels: "Oefening 5" },
          { code: "B1-K1-W4", title: "Eindcontrole, revisiebeheer & vrijgave", levels: "Oefening 6 (Praktijkexamen)" }
        ]
      },
      {
        code: "P1–P5",
        title: "Profielspecifieke teken- & ontwerpwerkprocessen (Niv 3 & 4)",
        werkprocessen: [
          { code: "P1/P3-K1", title: "Werktuigbouwkundige maatvoering, passingen & stuklijsten", levels: "Oefening 2 & 5" },
          { code: "P4-K1-W1..W3", title: "Elektrotechnische installatietekening & eendraadsschema (NEN 1010)", levels: "Oefening 3" },
          { code: "P2/P5-K1", title: "BIM-coördinatie W-installatie, afschot & sparingstekening", levels: "Oefening 4" }
        ]
      }
    ],
    image: "assets/images/technisch-tekenen-2015.webp",
    imageAlt: "Illustratie van een moderne tekenkamer met CAD/BIM-beeldscherm, orthografische werktekening op bureau, schuifmaat en tekendriehoek",
    description:
      "6 NEN/ISO-normgerichte micro-oefeningen (KD 23123): Europese projectie & onderhoek, ISO-passingen, eendraadsschema, BIM W-installatie, samenstelling & BOM en praktijkexamen vrijgave.",
    features: [
      "📐 Nieuw · 6 CAD/BIM-oefeningen",
      "📏 NEN-ISO, Eendraads & Stuklijst",
      "🎓 A4-Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 6 losse oefeningen zijn vergrendeld met ?embed=true en 100% iPad-proof (tik-om-te-plaatsen). Bij Oefening 6 (≥ 80%) downloaden studenten het officiële certificaat als PDF voor Canvas.",
    keywords: "technisch tekenen cad bim kd 23123 25312 25313 25314 25315 25316 europese projectie lijnsoorten onderhoek iso passingen oppervlakteruwheid eendraadsschema sparingstekening afschot samenstelling stuklijst bom revisiebeheer vrijgave",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        wp: "B1-K1 + P1–P5",
        label: "Keuzemenu — Alle 6 Technisch Tekenen oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/index.html?embed=true" title="Technisch Tekenen — Keuzemenu alle 6 oefeningen (MBO College Westpoort)" width="100%" height="960" style="border: 0; border-radius: 8px;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Basis",
        wp: "B1-K1-W1 · B1-K1-W2",
        label: "Oefening 1 — Europese Projectie, Lijnsoorten & Onderhoek",
        playUrl: "https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-1-europese-projectie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-1-europese-projectie.html?embed=true" title="Oefening 1: Europese Projectie, Lijnsoorten & Onderhoek — MBO College Westpoort" width="100%" height="920" style="border: 0; border-radius: 8px;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Basis+",
        wp: "B1-K1-W2 · P1/P3-K1",
        label: "Oefening 2 — Maatvoering, Oppervlakteruwheid & ISO-Passingen",
        playUrl: "https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-2-maatvoering-passingen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-2-maatvoering-passingen.html?embed=true" title="Oefening 2: Maatvoering, Oppervlakteruwheid & ISO-Passingen — MBO College Westpoort" width="100%" height="920" style="border: 0; border-radius: 8px;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W2 · P4-K1-W1..W3",
        label: "Oefening 3 — Elektrotechnische Installatietekening & Eendraadsschema",
        playUrl: "https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-3-elektrotechniek-eendraadsschema.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-3-elektrotechniek-eendraadsschema.html?embed=true" title="Oefening 3: Elektrotechnische Installatietekening & Eendraadsschema — MBO College Westpoort" width="100%" height="920" style="border: 0; border-radius: 8px;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Gevorderd",
        wp: "B1-K1-W1 · P2/P5-K1",
        label: "Oefening 4 — BIM-Coördinatie: W-Installatie, Afschot & Sparing",
        playUrl: "https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-4-bim-coordinatie-w-installatie.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-4-bim-coordinatie-w-installatie.html?embed=true" title="Oefening 4: BIM-Coördinatie W-Installatie, Afschot & Sparingstekening — MBO College Westpoort" width="100%" height="920" style="border: 0; border-radius: 8px;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Gevorderd+",
        wp: "B1-K1-W3 · P1/P3-K1",
        label: "Oefening 5 — Samenstellingstekening, Positienummers & Stuklijst (BOM)",
        playUrl: "https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-5-samenstelling-stuklijst.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-5-samenstelling-stuklijst.html?embed=true" title="Oefening 5: Samenstellingstekening, Positienummers & Stuklijst (BOM) — MBO College Westpoort" width="100%" height="920" style="border: 0; border-radius: 8px;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Examen",
        wp: "B1-K1-W4 (Integratie W1–W3)",
        label: "Oefening 6 — Praktijkexamen: Eindcontrole, Revisie & Vrijgave",
        playUrl: "https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-6-praktijkexamen-vrijgave.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD-Technisch-Tekenen-2015/oefening-6-praktijkexamen-vrijgave.html?embed=true" title="Oefening 6: Praktijkexamen Eindcontrole, Revisiebeheer & Vrijgave — MBO College Westpoort" width="100%" height="960" style="border: 0; border-radius: 8px;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "schilderen-2019",
    title: "Schilderen — 9 Werkprocessen (KD 23236)",
    category: "installatie",
    categoryLabel: "Schilderen",
    college: "MBO College Westpoort · Bouw & Afbouw",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23236",
    kdLabel: "KD 23236 — Schilderen (2019)",
    kdMeta: "Profielen: Schilder (Niv 2) & Gezel schilder (Niv 3) · Kerntaken B1-K1 (W1–W4) & P2-K1 (W1–W5)",
    image: "assets/images/schilderen-2019.webp",
    imageAlt: "Illustratie van een schilderwerkplaats met houten kozijn, schilderstape, verfkwast, verfroller, verfblik, schuurblok en kleurenwaaier",
    description:
      "Alle 9 werkprocessen uit KD Schilderen 2019 (4 Basisdeel MBO 2–3 + 5 Profieldeel Gezel MBO 3): voorbereiden, ondergronden, uitvoeren, opleveren, projectleiding en begeleiden met PDF-certificaat.",
    features: [
      "🖌️ Nieuw · 9 werkprocessen",
      "🏗️ Basis (Niv 2–3) & Gezel (Niv 3)",
      "🎓 PDF-certificaat (≥ 80%)"
    ],
    teacherTip:
      "Elk van de 9 werkprocessen is als losse, vergrendelde Canvas-oefening in te sluiten (?embed=true). Bij ≥ 80% vullen studenten hun naam in en slaan ze direct een PDF-certificaat op voor Canvas.",
    keywords: "schilderen schilder gezel kd 23236 voorbereiden ondergronden uitvoeren opleveren project aansturen leerlingen begeleiden kwaliteit voortgang bouw afbouw verf kwast roller",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        label: "Keuzemenu — Alle 9 werkprocessen Schilderen",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/index.html?embed=true" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="Totaalbestand — Keuzemenu alle 9 werkprocessen"></iframe>'
      },
      {
        id: "b1-k1-w1",
        isNew: true,
        badge: "Basis · W1",
        label: "B1-K1-W1 — Bereidt werkzaamheden voor",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w1-voorbereiden.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w1-voorbereiden.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="B1-K1-W1 — Bereidt werkzaamheden voor"></iframe>'
      },
      {
        id: "b1-k1-w2",
        isNew: true,
        badge: "Basis · W2",
        label: "B1-K1-W2 — Bereidt ondergronden voor",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w2-ondergronden.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w2-ondergronden.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="B1-K1-W2 — Bereidt ondergronden voor"></iframe>'
      },
      {
        id: "b1-k1-w3",
        isNew: true,
        badge: "Basis · W3",
        label: "B1-K1-W3 — Voert werkzaamheden uit",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w3-uitvoeren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w3-uitvoeren.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="B1-K1-W3 — Voert werkzaamheden uit"></iframe>'
      },
      {
        id: "b1-k1-w4",
        isNew: true,
        badge: "Basis · W4",
        label: "B1-K1-W4 — Levert werkzaamheden op",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w4-opleveren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/b1-k1-w4-opleveren.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="B1-K1-W4 — Levert werkzaamheden op"></iframe>'
      },
      {
        id: "p2-k1-w1",
        isNew: true,
        badge: "Gezel · W1",
        label: "P2-K1-W1 — Bereidt project voor (MBO 3)",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w1-project-voorbereiden.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w1-project-voorbereiden.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="P2-K1-W1 — Bereidt project voor"></iframe>'
      },
      {
        id: "p2-k1-w2",
        isNew: true,
        badge: "Gezel · W2",
        label: "P2-K1-W2 — Stuurt medewerker(s) aan (MBO 3)",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w2-medewerkers-aansturen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w2-medewerkers-aansturen.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="P2-K1-W2 — Stuurt medewerker(s) aan"></iframe>'
      },
      {
        id: "p2-k1-w3",
        isNew: true,
        badge: "Gezel · W3",
        label: "P2-K1-W3 — Begeleidt leerlingen/nieuwe medewerkers",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w3-leerlingen-begeleiden.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w3-leerlingen-begeleiden.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="P2-K1-W3 — Begeleidt leerlingen/nieuwe medewerkers"></iframe>'
      },
      {
        id: "p2-k1-w4",
        isNew: true,
        badge: "Gezel · W4",
        label: "P2-K1-W4 — Bewaakt kwaliteit en voortgang project",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w4-kwaliteit-voortgang.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w4-kwaliteit-voortgang.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="P2-K1-W4 — Bewaakt kwaliteit en voortgang project"></iframe>'
      },
      {
        id: "p2-k1-w5",
        isNew: true,
        badge: "Gezel · W5",
        label: "P2-K1-W5 — Levert project op (MBO 3)",
        playUrl: "https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w5-project-opleveren.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/KD_Schilderen_2019/p2-k1-w5-project-opleveren.html?embed=true" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen title="P2-K1-W5 — Levert project op"></iframe>'
      }
    ]
  },

  {
    id: "voertuigen-onderhoud",
    title: "Oefenwerkplaats Onderhoud — Voertuigen",
    category: "mobiliteit",
    categoryLabel: "Voertuigentechniek",
    college: "MBO College Westpoort · Mobiliteit",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2",
    kdCode: "23441",
    kdLabel: "KD 23441 — Voertuigen & Mobiele Werktuigen (C0229)",
    kdMeta: "Basistechnicus voertuigen en mobiele werktuigen (Niv 2) · Kerntaak B1-K1 Onderhoud",
    image: "assets/images/voertuigen-onderhoud.webp",
    imageAlt: "Illustratie van een autowerkplaats met auto op tweekoloms hefbrug, los wiel met profieldieptemeter en momentsleutel, remschijf, open motorkap met multimeter en rode gereedschapskar",
    description:
      "7 praktijkgerichte micro-oefeningen voor Basistechnicus Voertuigen & Mobiele Werktuigen (KD 23441 · C0229): wielwissel, banden, vloeistoffen, laadsysteem, remmen en praktijkexamen.",
    features: [
      "🔧 Nieuw · 7 werkplaatsoefeningen",
      "🛞 Banden, Remmen & Multimeter",
      "🎓 Praktijkcertificaat (≥ 80%)"
    ],
    teacherTip:
      "Alle 7 losse oefeningen zijn vergrendeld met ?embed=true voor gerichte inzet per lesweek. In Oefening 7 (praktijkexamen) ontvangen studenten vanaf 80% een printbaar A4 PDF-certificaat voor Canvas.",
    keywords: "basistechnicus voertuigen mobiele werktuigen onderhoud kd 23441 c0229 mobiliteit wiel wisselen bandencheck band proppen vloeistoffen olie laadsysteem multimeter accu dynamo remblokken remschijf praktijkexamen werkorder",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Suite",
        label: "Keuzemenu — Oefenwerkplaats Onderhoud (7 oefeningen)",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/index.html?embed=true" title="Totaalbestand – Oefenwerkplaats Onderhoud (keuzemenu)" width="100%" height="900" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-1",
        isNew: true,
        badge: "Oefening 1",
        label: "Oefening 1 — Veilig een wiel wisselen",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-1-wielwissel.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-1-wielwissel.html?embed=true" title="Oefening 1 – Veilig een wiel wisselen" width="100%" height="900" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-2",
        isNew: true,
        badge: "Oefening 2",
        label: "Oefening 2 — Bandencheck: meten & beslissen",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-2-bandencheck.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-2-bandencheck.html?embed=true" title="Oefening 2 – Bandencheck: meten & beslissen" width="100%" height="900" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-3",
        isNew: true,
        badge: "Oefening 3",
        label: "Oefening 3 — Band repareren: noodprop & combi-reparatie",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-3-band-proppen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-3-band-proppen.html?embed=true" title="Oefening 3 – Band repareren: noodprop & combi-reparatie" width="100%" height="900" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-4",
        isNew: true,
        badge: "Oefening 4",
        label: "Oefening 4 — Vloeistoffencheck onder de motorkap",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-4-vloeistoffen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-4-vloeistoffen.html?embed=true" title="Oefening 4 – Vloeistoffencheck onder de motorkap" width="100%" height="900" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-5",
        isNew: true,
        badge: "Oefening 5",
        label: "Oefening 5 — Laadsysteem meten met de multimeter",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-5-laadsysteem.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-5-laadsysteem.html?embed=true" title="Oefening 5 – Laadsysteem meten met de multimeter" width="100%" height="900" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-6",
        isNew: true,
        badge: "Oefening 6",
        label: "Oefening 6 — Remblokken vervangen & remschijf meten",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-6-remmen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-6-remmen.html?embed=true" title="Oefening 6 – Remblokken vervangen & remschijf meten" width="100%" height="900" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "oef-7",
        isNew: true,
        badge: "Examen",
        label: "Oefening 7 — Praktijkexamen: inspectieronde + werkorder",
        playUrl: "https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-7-praktijkexamen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/BasisTechnicus-Voertuigen-en-Mobiele-Werktuigen-/oefening-7-praktijkexamen.html?embed=true" title="Oefening 7 – Praktijkexamen: inspectieronde + werkorder" width="100%" height="1000" style="border:0; max-width:100%; border-radius:12px;" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe>'
      }
    ]
  },

  {
    id: "autospuiten",
    title: "Autospuiten — Micro-Oefeningen",
    category: "mobiliteit",
    categoryLabel: "Autospuiten",
    college: "MBO College Westpoort · Mobiliteit & Schade",
    collegeLogo: "assets/badge-westpoort.webp",
    level: "MBO 2–3",
    kdCode: "23293",
    kdLabel: "KD 23293 — Autospuiten (2022)",
    kdMeta: "Profielen: P1 Autospuiter (25714, Niv 2) & P2 Eerste autospuiter (25715, Niv 3) · B1-K1 (W1–W6) & B1-K2 (W1–W4)",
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
    kdCode: "23358",
    kdLabel: "KD 23358 — Autoschadehersteltechniek (2023)",
    kdMeta: "Autoschadehersteller (Niv 2) & Eerste autoschadehersteller (Niv 3) · Veiligheid, plaatwerk, multimeter, richten & ADAS",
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
    kdCode: "23371",
    kdLabel: "KD 23371 — Engineering (2023)",
    kdMeta: "Technicus engineering (25919, Niv 4) · Alle 14 werkprocessen (werktekening, BOM, schakelkast, calculatie, IIoT & SAT)",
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
    kdCode: "23460",
    kdLabel: "KD 23460 — Installatietechniek (2027)",
    kdMeta: "Geldig vanaf 01-08-2027 · Profielen 27162 t/m 27165 (Niv 2–3) · B1-K1, P1-K1, P2-K1, P3-K1 & P4-K1",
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
    level: "MBO 2–3",
    kdCode: "23458",
    kdLabel: "KD 23458 — Elektrotechniek (2027)",
    kdMeta: "Geldig vanaf 01-08-2027 · Profielen: Monteur elektrotechniek (27156, Niv 2), Monteur onderhoud (27157, Niv 2), Eerste monteur elektrotechniek (27158, Niv 3) & Service en onderhoud (27159, Niv 3)",
    kdOpen: true,
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Voert werkzaamheden uit aan elektrotechnische installaties (Basisdeel)",
        werkprocessen: [
          { code: "B1-K1-W3", title: "(De)monteert elektrotechnische componenten en/of installatiedelen", levels: "Oefening 1 t/m 7" },
          { code: "B1-K1-W4", title: "Controleert de eigen werkzaamheden (NEN 1010-keuring & kortsluitingstest)", levels: "Oefening 1 t/m 8" }
        ]
      },
      {
        code: "P1-K1",
        title: "Voert eenvoudige installatiewerkzaamheden uit (Monteur elektrotechniek · Niv 2)",
        werkprocessen: [
          { code: "P1-K1-W2", title: "Legt en sluit bekabeling, bedrading en/of leidingen aan", levels: "Oefening 1 t/m 4 (enkelvoudig, wissel, serie, WCD+PE)" },
          { code: "P1-K1-W3", title: "Voert eenvoudige inregel-, afstel- en/of testwerkzaamheden uit", levels: "Oefening 1 t/m 4" }
        ]
      },
      {
        code: "P3-K1",
        title: "Voert installatiewerkzaamheden uit (Eerste monteur elektrotechniek · Niv 3)",
        werkprocessen: [
          { code: "P3-K1-W2", title: "Legt en sluit bekabeling, bedrading en/of leidingen aan", levels: "Oefening 5 t/m 7 (kruis, Wago-centraaldoos, impulsrelais)" },
          { code: "P3-K1-W3", title: "Regelt elektrotechnische installaties in, stelt af, test en/of stelt in bedrijf", levels: "Oefening 5 t/m 7" }
        ]
      },
      {
        code: "P4-K1",
        title: "Voert service- en onderhoudswerkzaamheden uit (Eerste monteur service & onderhoud · Niv 3)",
        werkprocessen: [
          { code: "P4-K1-W2", title: "Lokaliseert en analyseert storingen in het elektrotechnisch deel van installaties", levels: "Oefening 8 (5 NEN 1010-fouten)" },
          { code: "P4-K1-W3", title: "Verhelpt storingen en/of optimaliseert het elektrotechnisch deel van installaties", levels: "Oefening 8" },
          { code: "P4-K1-W4", title: "Controleert de werking van het elektrotechnisch deel van installaties", levels: "Oefening 8" }
        ]
      }
    ],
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
    keywords: "elektro nen 1010 kd 23458 27156 27157 27158 27159 b1-k1 p1-k1 p3-k1 p4-k1 schakeling wisselschakeling kruisschakeling serieschakeling wago centraaldoos impulsrelais storingzoeken aarde pe",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "Keuzemenu",
        wp: "B1-K1 · P1-K1 · P3-K1 · P4-K1",
        label: "Volledige Simulator — Alle 8 oefeningen",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/index.html?embed=true" width="100%" height="780" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - ElektroSchakel Simulator (Alle 8 Levels)"></iframe>'
      },
      {
        id: "level-1",
        badge: "Basis",
        wp: "B1-K1-W3/W4 · P1-K1-W2/W3",
        label: "Oefening 1 — Enkelvoudige schakeling",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-1-enkelvoudige-schakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-1-enkelvoudige-schakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 1: Enkelvoudige Schakeling"></iframe>'
      },
      {
        id: "level-2",
        badge: "Basis+",
        wp: "B1-K1-W3/W4 · P1-K1-W2/W3",
        label: "Oefening 2 — Wisselschakeling (hotelschakeling)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-2-wisselschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-2-wisselschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 2: Wisselschakeling"></iframe>'
      },
      {
        id: "level-3",
        badge: "Gemiddeld",
        wp: "B1-K1-W3/W4 · P1-K1-W2/W3",
        label: "Oefening 3 — Serieschakeling (dubbele schakelaar)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-3-serieschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-3-serieschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 3: Serieschakeling"></iframe>'
      },
      {
        id: "level-4",
        badge: "Gemiddeld",
        wp: "B1-K1-W3/W4 · P1-K1-W2/W3",
        label: "Oefening 4 — Schakelaar + WCD met randaarde",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-4-schakelaar-wcd-aarde.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-4-schakelaar-wcd-aarde.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 4: Schakelaar + WCD met Randaarde"></iframe>'
      },
      {
        id: "level-5",
        badge: "Gevorderd",
        wp: "B1-K1-W3/W4 · P3-K1-W2/W3",
        label: "Oefening 5 — Kruisschakeling (3 punten)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-5-kruisschakeling.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-5-kruisschakeling.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 5: Kruisschakeling"></iframe>'
      },
      {
        id: "level-6",
        badge: "Gevorderd",
        wp: "B1-K1-W3/W4 · P3-K1-W2/W3",
        label: "Oefening 6 — Centraaldoos met Wago-klemmen",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-6-centraaldoos-wago.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-6-centraaldoos-wago.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 6: Centraaldoos met Wago-lasklemmen"></iframe>'
      },
      {
        id: "level-7",
        badge: "MBO 3",
        wp: "B1-K1-W3/W4 · P3-K1-W2/W3",
        label: "Oefening 7 — Pulsdrukkers met impulsrelais",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/level-7-impulsrelais.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/level-7-impulsrelais.html?embed=true" width="100%" height="740" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Oefening 7: Pulsdrukkers met Impulsrelais"></iframe>'
      },
      {
        id: "level-8",
        badge: "Expert",
        wp: "B1-K1-W4 · P4-K1-W2/W3/W4",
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
    kdCode: "23458",
    kdLabel: "KD 23458 — Elektrotechniek (2027)",
    kdMeta: "Geldig vanaf 01-08-2027 · Aansluitend bij Eerste monteur elektrotechniek (27158) & Service en onderhoud (27159)",
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Voert werkzaamheden uit aan elektrotechnische installaties",
        werkprocessen: [
          { code: "B1-K1-W3", title: "(De)monteert elektrotechnische componenten en/of installatiedelen", levels: "Game 01, 02 & 06" },
          { code: "B1-K1-W4", title: "Controleert de eigen werkzaamheden", levels: "Alle 6 games" }
        ]
      },
      {
        code: "P3-K1",
        title: "Voert installatiewerkzaamheden uit (Niv 3)",
        werkprocessen: [
          { code: "P3-K1-W1", title: "Bepaalt positie en routing voor elektrotechnische installaties", levels: "Game 02 & 06 (Ontwerpstudio)" },
          { code: "P3-K1-W3", title: "Regelt elektrotechnische installaties in, stelt af, test en/of stelt in bedrijf", levels: "Game 03 & 05 (3×25A HEMS)" }
        ]
      },
      {
        code: "P4-K1",
        title: "Voert service- en onderhoudswerkzaamheden uit (Niv 3)",
        werkprocessen: [
          { code: "P4-K1-W2", title: "Lokaliseert en analyseert storingen in het elektrotechnisch deel", levels: "Game 04 (Bug Jager / MQTT)" },
          { code: "P4-K1-W3", title: "Verhelpt storingen en/of optimaliseert het elektrotechnisch deel", levels: "Game 04 & 05" }
        ]
      }
    ],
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
    keywords: "smarthome domotica kd 23458 sensoren actuatoren zigbee wifi thread poe logica booleaans mqtt load balancing energie thuisbatterij 3x25a hems ontwerpstudio villa appartement",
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
    level: "MBO 2–3",
    kdCode: "23458",
    kdLabel: "KD 23458 — Elektrotechniek (2027)",
    kdMeta: "Geldig vanaf 01-08-2027 · Profielen: Monteur elektrotechniek (27156), Monteur onderhoud (27157), Eerste monteur (27158) & Service en onderhoud (27159)",
    kdOpen: true,
    kdKerntaken: [
      {
        code: "B1-K1",
        title: "Voert werkzaamheden uit aan elektrotechnische installaties (Basisdeel)",
        werkprocessen: [
          { code: "B1-K1-W2", title: "Treft maatregelen op de werkplek (5 Gouden Regels, LOTO & 2-polige Duspol)", levels: "Module 1 & 4" },
          { code: "B1-K1-W4", title: "Controleert de eigen werkzaamheden", levels: "Module 1 t/m 4" }
        ]
      },
      {
        code: "P2-K1",
        title: "Voert eenvoudige onderhoudswerkzaamheden uit (Monteur onderhoud · Niv 2)",
        werkprocessen: [
          { code: "P2-K1-W1", title: "Voert eenvoudige inspectiewerkzaamheden uit aan elektrotechnische installaties", levels: "Module 2 (6 NEN-gebreken opsporen)" },
          { code: "P2-K1-W3", title: "Controleert de werking van elektrotechnische installaties", levels: "Module 3 (30mA ALS & B16-belasting)" }
        ]
      },
      {
        code: "P4-K1",
        title: "Voert service- en onderhoudswerkzaamheden uit (Eerste monteur service & onderhoud · Niv 3)",
        werkprocessen: [
          { code: "P4-K1-W1", title: "Voert onderhoudsinspectie uit in het elektrotechnisch deel van installaties", levels: "Module 2 & 4" },
          { code: "P4-K1-W2", title: "Lokaliseert en analyseert storingen in het elektrotechnisch deel van installaties", levels: "Module 3 & 4 (Praktijkexamen)" }
        ]
      }
    ],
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
    keywords: "meterkast nen 3140 nen 1010 kd 23458 b1-k1 p2-k1 p4-k1 veiligheid spanningsloos werken loto duspol aardlekschakelaar 30ma overbelasting b16 gevaren opsporen praktijkexamen noodsituaties groepenkast din-rail",
    modules: [
      {
        id: "all",
        isHub: true,
        badge: "4-in-1",
        wp: "B1-K1 · P2-K1 · P4-K1",
        label: "Volledige Meterkast Veiligheidstraining (4 modules)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/meterkast-veiligheidstraining.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/meterkast-veiligheidstraining.html?embed=true" width="100%" height="780" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Meterkast Veiligheidstraining (Alle 4 Modules)"></iframe>'
      },
      {
        id: "module-1",
        badge: "Module 1",
        wp: "B1-K1-W2 · B1-K1-W4",
        label: "De 5 Gouden Regels (Spanningsloos, LOTO & Duspol)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/veiligheid-1-nen3140-stappenplan.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/veiligheid-1-nen3140-stappenplan.html?embed=true" width="100%" height="760" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Module 1: NEN 3140 Veilig Spanningsloos Werken"></iframe>'
      },
      {
        id: "module-2",
        badge: "Module 2",
        wp: "P2-K1-W1 · P4-K1-W1",
        label: "Gevaren in de Meterkast Opsporen (6 NEN-gebreken)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/veiligheid-2-gevaren-opsporen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/veiligheid-2-gevaren-opsporen.html?embed=true" width="100%" height="760" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Module 2: Gevaren in de Meterkast Opsporen"></iframe>'
      },
      {
        id: "module-3",
        badge: "Module 3",
        wp: "P2-K1-W3 · P4-K1-W2",
        label: "Aardlekschakelaar (30mA) & Overbelasting (B16)",
        playUrl: "https://meuwsene-rocva.github.io/Elektrogame/veiligheid-3-aardlek-overbelasting.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Elektrogame/veiligheid-3-aardlek-overbelasting.html?embed=true" width="100%" height="760" style="border: 1px solid #e2e8f0; border-radius: 12px; background: #F4F5F7;" loading="lazy" allow="fullscreen" title="MBO College Westpoort - Module 3: Aardlekschakelaar en Overbelasting"></iframe>'
      },
      {
        id: "module-4",
        badge: "Module 4",
        wp: "B1-K1-W2/W4 · P4-K1-W1/W2",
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
    kdCode: "23324",
    kdLabel: "KD 23324 — Retail operationeel (2022)",
    kdMeta: "Retailmedewerker (25808, Niv 2) · B1-K1 (W1–W3: klantreis, verkoop & kassa) & B1-K2-W1",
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
    kdCode: "23324",
    kdLabel: "KD 23324 — Retail operationeel (2022)",
    kdMeta: "Retailmedewerker (25808, Niv 2) · B1-K2 (W1–W2: ondersteunende retail- en administratieprocessen)",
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
    kdCode: "keuzedeel-robotica",
    kdLabel: "Keuzedeel Robotica — Behendigheidstraining",
    kdMeta: "Module 1 Behendigheidstraining · Veilig opstarten, afsluiten & stopprocedures Unitree Go2 en G1",
    image: "assets/images/robotica-go2.webp",
    imageAlt: "Illustratie van een viervoetige robothond op een veilige oefenmat met afstandsbediening, accu en groen veiligheidslicht",
    description:
      "Interactieve 3D-veiligheidsoefeningen voor Unitree Go2 (v0.8), OG-02 Unitree G1 in de gantry (v0.8) én nieuw: OG-03 Stoppen: welke stop en wie? (v0.2).",
    features: [
      "🤖 Go2 v0.8 (3D) · Nieuwste",
      "🦾 G1 Gantry v0.8",
      "🛑 Nieuw · OG-03 Stops v0.2"
    ],
    teacherTip:
      "Alleen de nieuwste studentversies van Go2 (v0.8), G1 (v0.8) en OG-03 Stops (v0.2) staan hier klaar — ideaal als voorbereiding in Canvas vóórdat studenten in de hal met de echte robots werken.",
    keywords: "robotica westpoort unitree go2 g1 humanoid gantry robothond veilig opstarten afsluiten stoppen noodstop behendigheidstraining og-01 og-02 og-03 hal-game v0.8 v0.2 3d",
    modules: [
      {
        id: "og01-v08",
        isHub: true,
        isNew: true,
        badge: "Nieuwste · v0.8",
        label: "OG-01 Go2 Hal-Game v0.8 (Veilig opstarten & afsluiten)",
        playUrl: "https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.8/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/go2-opstarten/v0.8/" title="Robotica Westpoort — Go2 veilig opstarten en afsluiten (v0.8)" width="100%" height="780" style="border: 1px solid #dce2ea; border-radius: 12px; background: #ffffff;" loading="lazy"></iframe>'
      },
      {
        id: "og02-g1-v08",
        isNew: true,
        badge: "Nieuwste · v0.8",
        label: "OG-02 G1 Gantry-Game v0.8 (Veilig opstarten & afsluiten)",
        playUrl: "https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/g1-opstarten/v0.8/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/g1-opstarten/v0.8/" title="Robotica Westpoort — OG-02 G1 veilig opstarten en afsluiten in de gantry (v0.8)" width="100%" height="780" style="border: 1px solid #dce2ea; border-radius: 12px; background: #ffffff;" loading="lazy"></iframe>'
      },
      {
        id: "og03-stops-v02",
        isNew: true,
        badge: "Nieuw · v0.2",
        label: "OG-03 Stoppen: welke stop en wie? (v0.2)",
        playUrl: "https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/stops/v0.2/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/robotica-westpoort-oefengames/stops/v0.2/" title="Robotica Westpoort — OG-03 Stoppen: welke stop en wie? (v0.2)" width="100%" height="780" style="border: 1px solid #dce2ea; border-radius: 12px; background: #ffffff;" loading="lazy"></iframe>'
      }
    ]
  },

  {
    id: "cyber-awareness",
    title: "Cyber Awareness MBO (20 Praktijkgames)",
    category: "cyber-ict",
    categoryLabel: "Cybersecurity",
    college: "ROC van Amsterdam · Alle mbo-colleges",
    collegeLogo: "assets/logo-rocva.svg",
    level: "MBO 1–4",
    kdCode: "K0022-K0023",
    kdLabel: "K0022 / K0023 — Digitale vaardigheden & Burgerschap",
    kdMeta: "MBO Raad 3.1 Gebied 4 (4.1 & 4.2), SBB Keuzedelen K0022 (basis) & K0023 (gevorderd) en WEB Burgerschap",
    wideTile: true,
    image: "assets/images/cyber-awareness.webp",
    imageAlt: "Illustratie van een MBO-werkplek met laptop, smartphone, rood beveiligingsschild met hangslot, geblokkeerde phishing-envelop en 2FA-sleutel",
    description:
      "5-weekse praktijkmodule op 4 MBO-niveaus (Entree t/m Middenkader) met 5 interactieve 3D-instructiemodellen, uitlegvideo's, phishing/AI, 2FA/KopieID, deepfakes, ransomware en docenten-codechecker.",
    features: [
      "🛡️ 20 games + 5 3D-modellen (Niv 1–4)",
      "🔍 Docentenportaal & Code-Checker",
      "🎓 ROCvA Certificaat (≥ 80%)"
    ],
    teacherTip:
      "Elke losse game (Week 1 t/m 5 × Niveau 1 t/m 4) ondersteunt ?embed=true voor Canvas. Studenten ontvangen vanaf 80% een certificaat met verificatiecode die je in 2 seconden controleert via het Docentenportaal.",
    keywords: "cyber awareness cybersecurity phishing smishing quishing deepfake ai 2fa kopieid wachtwoord geldezel crypto ransomware byod soc avg 72u praktijkexamen burgerschap k0022 k0023 niveau 1 2 3 4 docent code-checker",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "Nieuw · Portaal",
        label: "Studentenportaal & Voortgangspaspoort (Alle 20 games)",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/index.html?embed=true" title="Cyber Awareness MBO — Studentenportaal (MBO College Westpoort)" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "docent",
        isNew: true,
        badge: "Docent",
        label: "Docentenportaal & Verificatiecode-Checker",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/docent.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/docent.html?embed=true" title="Cyber Awareness MBO — Docentenportaal & Code-Checker" width="100%" height="900" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n1-w1",
        isNew: true,
        badge: "Niv 1 · W1",
        label: "Niv 1 W1 — Berichten-Check: Nep of Echt?",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w1-phishing.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w1-phishing.html?embed=true" title="Cyber Awareness Niv 1 W1 — Berichten-Check: Nep of Echt?" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n1-w2",
        isNew: true,
        badge: "Niv 1 · W2",
        label: "Niv 1 W2 — Wachtwoord-Kluis & School-PC Veilig",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w2-accounts.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w2-accounts.html?embed=true" title="Cyber Awareness Niv 1 W2 — Wachtwoord-Kluis & School-PC Veilig" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n1-w3",
        isNew: true,
        badge: "Niv 1 · W3",
        label: "Niv 1 W3 — Niet Gebeld = Geen Geld & Veilige Deal",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w3-fraude-ai.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w3-fraude-ai.html?embed=true" title="Cyber Awareness Niv 1 W3 — Niet Gebeld = Geen Geld & Veilige Deal" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n1-w4",
        isNew: true,
        badge: "Niv 1 · W4",
        label: "Niv 1 W4 — Veilige Werkplek, Wifi & Updates",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w4-ransomware-netwerk.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w4-ransomware-netwerk.html?embed=true" title="Cyber Awareness Niv 1 W4 — Veilige Werkplek, Wifi & Updates" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n1-w5",
        isNew: true,
        badge: "Niv 1 · Examen",
        label: "Niv 1 W5 — Hulp-Balie & Praktijkexamen",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w5-crisis-examen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n1-w5-crisis-examen.html?embed=true" title="Cyber Awareness Niv 1 W5 — Hulp-Balie & Praktijkexamen" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n2-w1",
        isNew: true,
        badge: "Niv 2 · W1",
        label: "Niv 2 W1 — Phishing, Smishing & QR-Inspector",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w1-phishing.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w1-phishing.html?embed=true" title="Cyber Awareness Niv 2 W1 — Phishing, Smishing & QR-Inspector" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n2-w2",
        isNew: true,
        badge: "Niv 2 · W2",
        label: "Niv 2 W2 — Kraak-Lab, 2FA & KopieID-Werkbank",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w2-accounts.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w2-accounts.html?embed=true" title="Cyber Awareness Niv 2 W2 — Kraak-Lab, 2FA & KopieID-Werkbank" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n2-w3",
        isNew: true,
        badge: "Niv 2 · W3",
        label: "Niv 2 W3 — Smartphone-, Webshop- & Geldezel-Check",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w3-fraude-ai.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w3-fraude-ai.html?embed=true" title="Cyber Awareness Niv 2 W3 — Smartphone-, Webshop- & Geldezel-Check" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n2-w4",
        isNew: true,
        badge: "Niv 2 · W4",
        label: "Niv 2 W4 — Winkel- & Stage-Crisis: Stekker Eruit & Back-up",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w4-ransomware-netwerk.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w4-ransomware-netwerk.html?embed=true" title="Cyber Awareness Niv 2 W4 — Winkel- & Stage-Crisis: Stekker Eruit & Back-up" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n2-w5",
        isNew: true,
        badge: "Niv 2 · Examen",
        label: "Niv 2 W5 — Cyber Response Desk & Praktijkexamen",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w5-crisis-examen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n2-w5-crisis-examen.html?embed=true" title="Cyber Awareness Niv 2 W5 — Cyber Response Desk & Praktijkexamen" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n3-w1",
        isNew: true,
        badge: "Niv 3 · W1",
        label: "Niv 3 W1 — AI-Phishing & Stage-Balie Detective",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w1-phishing.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w1-phishing.html?embed=true" title="Cyber Awareness Niv 3 W1 — AI-Phishing & Stage-Balie Detective" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n3-w2",
        isNew: true,
        badge: "Niv 3 · W2",
        label: "Niv 3 W2 — Account-Herstel, 2FA & KopieID BPV",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w2-accounts.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w2-accounts.html?embed=true" title="Cyber Awareness Niv 3 W2 — Account-Herstel, 2FA & KopieID BPV" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n3-w3",
        isNew: true,
        badge: "Niv 3 · W3",
        label: "Niv 3 W3 — Voice-Cloning, Nepbaan & Crypto-Scanner",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w3-fraude-ai.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w3-fraude-ai.html?embed=true" title="Cyber Awareness Niv 3 W3 — Voice-Cloning, Nepbaan & Crypto-Scanner" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n3-w4",
        isNew: true,
        badge: "Niv 3 · W4",
        label: "Niv 3 W4 — BYOD-Werkplek, Patch-Lab & Isolatie",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w4-ransomware-netwerk.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w4-ransomware-netwerk.html?embed=true" title="Cyber Awareness Niv 3 W4 — BYOD-Werkplek, Patch-Lab & Ransomware-Isolatie" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n3-w5",
        isNew: true,
        badge: "Niv 3 · Examen",
        label: "Niv 3 W5 — Cyber Response Desk, Welzijn & Examen",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w5-crisis-examen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n3-w5-crisis-examen.html?embed=true" title="Cyber Awareness Niv 3 W5 — Cyber Response Desk, Welzijn & Praktijkexamen" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n4-w1",
        isNew: true,
        badge: "Niv 4 · W1",
        label: "Niv 4 W1 — E-mailheaders (SPF/DKIM/DMARC) & CEO-Fraude",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w1-phishing.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w1-phishing.html?embed=true" title="Cyber Awareness Niv 4 W1 — E-mailheaders (SPF/DKIM/DMARC) & CEO-Fraude Lab" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n4-w2",
        isNew: true,
        badge: "Niv 4 · W2",
        label: "Niv 4 W2 — IAM-Audit, M365/RDP-Hardening & Least Privilege",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w2-accounts.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w2-accounts.html?embed=true" title="Cyber Awareness Niv 4 W2 — IAM-Audit, M365/RDP-Hardening & Least Privilege" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n4-w3",
        isNew: true,
        badge: "Niv 4 · W3",
        label: "Niv 4 W3 — Deepfake CFO-Call, Address Poisoning & 4-Ogen",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w3-fraude-ai.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w3-fraude-ai.html?embed=true" title="Cyber Awareness Niv 4 W3 — Deepfake CFO-Call, Address Poisoning & 4-Ogen-Protocol" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n4-w4",
        isNew: true,
        badge: "Niv 4 · W4",
        label: "Niv 4 W4 — SOC Netwerk-Segmentatie, Containment & AVG 72u",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w4-ransomware-netwerk.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w4-ransomware-netwerk.html?embed=true" title="Cyber Awareness Niv 4 W4 — SOC Netwerk-Segmentatie, Containment & AVG 72u" width="100%" height="860" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      },
      {
        id: "n4-w5",
        isNew: true,
        badge: "Niv 4 · Examen",
        label: "Niv 4 W5 — SOC Crisis Command, AVG 72u & Praktijkexamen",
        playUrl: "https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w5-crisis-examen.html",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Cyber-awareness/games/n4-w5-crisis-examen.html?embed=true" title="Cyber Awareness Niv 4 W5 — SOC Crisis Command, AVG 72u & Praktijkexamen" width="100%" height="880" style="border: 1px solid #E5E7EB; border-radius: 12px; background: #F4F5F7;" loading="lazy" allowfullscreen></iframe>'
      }
    ]
  },

  {
    id: "travelgame",
    title: "Reisbureau van de Toekomst (v5)",
    category: "travel",
    categoryLabel: "Travel & Duurzaamheid",
    college: "MBO College Airport · Travel & Hospitality",
    collegeLogo: "assets/badge-airport.webp",
    level: "MBO 2–4",
    kdCode: "travel-hospitality",
    kdLabel: "Travel & Hospitality — Duurzaam Reizen",
    kdMeta: "MBO College Airport · Klantadvies, duurzaamheidsbalans (CO₂/budget) & reisplanning",
    wideTile: true,
    image: "assets/images/travel-game.webp",
    imageAlt: "Illustratie van een wereldbol met trein-, fiets- en vliegroutes, rode reiskoffer, duurzaamheidsmeter en reispaspoort",
    description:
      "Versie 5 met Uitleg-modal & 3-stappen snelgids, rondleiding, rustige quiz (?timer=off), meter-tooltips, Klimaatcoach, Docent Code-checker én 3 Balie-opdrachten.",
    features: [
      "✨ v5 · Snelgids, Rondleiding & Rustige Quiz",
      "🛎️ 3 Balie-opdrachten & Code-checker",
      "🌍 24 bestemmingen · Solo & 2-Teams"
    ],
    teacherTip:
      "Nieuw in v5: gebruik ?timer=off voor een rustige quiz zonder tijdsdruk (ideaal voor dyslexie/NT2 of eerste kennismaking). Controleer ingeleverde studentcodes via de ingebouwde Code-checker.",
    keywords: "travel toerisme luchthaven airport duurzaamheid co2 budget reisbureau bestemmingen klimaatquiz klimaatcoach balie opdrachten jong gezin zakenreiziger backpacker gamechangers paspoort stempelboek code-checker v5 timer rustige quiz snelgids",
    modules: [
      {
        id: "all",
        isHub: true,
        isNew: true,
        badge: "v5 · Standaard",
        label: "Volledige game v5 — Solo & 2-Teams (24 bestemmingen)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/" title="Reisbureau van de Toekomst — MBO College Airport" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
      },
      {
        id: "quiet-quiz",
        isNew: true,
        badge: "v5 · Zonder timer",
        label: "Rustige quiz-modus — Zonder tijdsdruk (?timer=off)",
        playUrl: "https://meuwsene-rocva.github.io/Travelgame/?timer=off",
        embedCode:
          '<iframe src="https://meuwsene-rocva.github.io/Travelgame/?timer=off" title="Reisbureau van de Toekomst — Rustige quiz zonder timer" width="100%" height="820" style="border: 1px solid #e2e5ea; border-radius: 14px; background: #f4f5f7;" allow="fullscreen" allowfullscreen loading="lazy"></iframe>'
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
