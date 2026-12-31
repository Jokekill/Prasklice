// vygenerováno skriptem scripts/20_web.py – neupravovat ručně (texty jsou ve web/verze.json)
window.WEB = {
 "projekt": "RD Prasklice",
 "podtitul": "Rekonstrukce patra a podkroví – přehled variant",
 "mimo_soucty": {
  "N.01": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch.",
  "V4:3.01": "Studená nevytápěná půda (jen sklad, skládací schody) – není obytná plocha."
 },
 "generovano": "31. 12. 2026 16:36",
 "podlazi": {
  "SK": "Sklep",
  "PR": "Průjezd",
  "NP1": "1.NP",
  "NADPR": "Nad průjezdem",
  "NP2": "2.NP",
  "PUDA": "Podkroví"
 },
 "verze": [
  {
   "id": "stav",
   "nazev": "Současný stav",
   "kratky": "Stav",
   "typ": "zaměření",
   "datum": "24. 11. 2026",
   "shrnuti": "Model domu podle laserového skenu. Patro je jeden velký prostor pod hliněným stropem, půda nad ním je nevyužitá.",
   "body": [
    "Přízemí: pokoje A, B, D, chodba a pět místností v zadním traktu, průjezd / garáž a sklep.",
    "2.NP: jeden prostor 2.01 se světlou výškou asi 2,19 m pod hliněným stropem.",
    "Půda: podlaha +5,32, pod hřebenem asi 2,98 m.",
    "Nad zadním traktem je nízká pultová střecha.",
    "Krov (změřeno ve skenu): krokve po 1 m, každá 4. vazba má vazný trám 16/20 cm (x ≈ 4,0 / 8,1 / 12,1 / 16,0 / 19,9) ve výšce +5,45 až +5,65. Pod hřebenem jsou kleštiny, v zadním traktu podélná vaznice (+4,64) na 2 sloupcích."
   ],
   "vykresy": [
    {
     "kod": "P01",
     "nazev": "Půdorys sklepa (řez v −1,30)",
     "src": "img/stav/vykres_P01.webp",
     "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
    },
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP a průjezdu (řez v +1,10)",
     "src": "img/stav/vykres_P02.webp",
     "pdf": "pdf/stav/P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP a podlaží nad průjezdem (řez v +4,00)",
     "src": "img/stav/vykres_P03.webp",
     "pdf": "pdf/stav/P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys půdy (řez v +6,40)",
     "src": "img/stav/vykres_P04.webp",
     "pdf": "pdf/stav/P04_Pudorys_puda.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 2,05 (průjezd), pohled k východu",
     "src": "img/stav/vykres_R01.webp",
     "pdf": "pdf/stav/R01_Pricny_rez_x_2_05_pruchod.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 14,05, pohled k východu",
     "src": "img/stav/vykres_R02.webp",
     "pdf": "pdf/stav/R02_Pricny_rez_x_14_05.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 3,50, pohled k severu",
     "src": "img/stav/vykres_R03.webp",
     "pdf": "pdf/stav/R03_Podelny_rez_y_3_5.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/stav/vykres_V01.webp",
     "pdf": "pdf/stav/V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever)",
     "src": "img/stav/vykres_V02.webp",
     "pdf": "pdf/stav/V02_Pohled_dvorni_sever.pdf"
    },
    {
     "kod": "V03",
     "nazev": "Pohled východní",
     "src": "img/stav/vykres_V03.webp",
     "pdf": "pdf/stav/V03_Pohled_vychodni.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Pokoj D",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Zadní trakt 5",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Místnost nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 2.62,
     "z": 2.6,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Patro (jeden prostor)",
     "st": "NP2",
     "a": 88.95,
     "h": 2.19,
     "z": 3.03
    }
   ],
   "poznamky": null,
   "rendery": {
    "ulice": "img/stav/ulice.webp",
    "dvur": "img/stav/dvur.webp",
    "rez_1np": "img/stav/rez_1np.webp",
    "rez_2np": "img/stav/rez_2np.webp",
    "rez_podkrovi": "img/stav/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": false,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP a průjezdu (řez v +1,10)",
      "src": "img/stav/vykres_P02.webp",
      "pdf": "pdf/stav/P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/stav/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Pokoj D",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Zadní trakt 5",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP a podlaží nad průjezdem (řez v +4,00)",
      "src": "img/stav/vykres_P03.webp",
      "pdf": "pdf/stav/P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/stav/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Místnost nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 2.62,
       "z": 2.6,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Patro (jeden prostor)",
       "st": "NP2",
       "a": 88.95,
       "h": 2.19,
       "z": 3.03
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys půdy (řez v +6,40)",
      "src": "img/stav/vykres_P04.webp",
      "pdf": "pdf/stav/P04_Pudorys_puda.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/stav/rez_podkrovi.webp",
     "mistnosti": []
    }
   ]
  },
  {
   "id": "V1",
   "nazev": "Varianta 1",
   "kratky": "V1",
   "typ": "studie",
   "datum": "24. 11. 2026",
   "shrnuti": "Obývák s kuchyní otevřený do krovu, přes něj lávka pod hřebenem mezi západní a východní půdou. Schodiště na půdu je v obýváku.",
   "body": [
    "Hliněný strop nad 2.NP se bourá, nový strop je o 0,43 m výš (místnosti 2.NP mají 2,50 m).",
    "2.01 kuchyň + obývák (31,6 m²) do krovu, pod hřebenem 5,27 m.",
    "Na západě pokoj 2.02 a předsíň / šatna 2.03, na východě pokoj 2.04 a koupelna 2.05.",
    "Půda slouží jako úložný prostor nebo na spaní (≥ 1,9 m jen v pásu asi 1,5 m u hřebene).",
    "Schodiště z 1.NP do patra v této variantě není.",
    "Krov: vazné trámy zůstávají (v podhledu drážka, pod trámem 2,42 m). Trám x ≈ 12,1, který by křížil schodiště na půdu, nahrazuje ocelové táhlo pod kleštinou (+7,80). Nutný statik."
   ],
   "vykresy": [
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
     "src": "img/V1/vykres_P03.webp",
     "pdf": "pdf/V1/V1_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – návrh (řez v +6,50)",
     "src": "img/V1/vykres_P04.webp",
     "pdf": "pdf/V1/V1_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 12,00 – obývák, lávka, schodiště",
     "src": "img/V1/vykres_R01.webp",
     "pdf": "pdf/V1/V1_R01_Pricny_rez_x_12_0_obyvak.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 7,00 – pokoj, šatna",
     "src": "img/V1/vykres_R02.webp",
     "pdf": "pdf/V1/V1_R02_Pricny_rez_x_7_0_pokoj_satna.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 3,20 – lávka (ochoz)",
     "src": "img/V1/vykres_R03.webp",
     "pdf": "pdf/V1/V1_R03_Podelny_rez_y_3_2_lavka.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V1/pohled_1.webp",
     "nazev": "Obývák s lávkou pod hřebenem"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Pokoj D",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Zadní trakt 5",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Místnost nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 2.62,
     "z": 2.6,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Kuchyň + obývací pokoj (do krovu)",
     "st": "NP2",
     "a": 31.56,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.74,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Předsíň / šatna (vstup z půdy)",
     "st": "NP2",
     "a": 13.32,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.51,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Koupelna",
     "st": "NP2",
     "a": 12.2,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "3.01",
     "n": "Půda západ",
     "st": "PUDA",
     "a": 29.4,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Půda východ",
     "st": "PUDA",
     "a": 28.03,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz – lávka",
     "st": "PUDA",
     "a": 4.23,
     "h": 2.55,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 1 (studie): podkroví 2.NP</h2>\n<p>Výšky jsou od podlahy přízemí (±0,000).</p>\n<h3>Změny proti stávajícímu stavu</h3>\n<ul><li>\n<strong>Bourání:</strong> starý hliněný strop nad 2.NP (podhled +5,22, podlaha půdy +5,32).\n</li><li>\n<strong>Nový strop</strong> nad bočními místnostmi: podhled <strong>+5,53</strong>, podlaha půdy <strong>+5,75</strong>. Půda je tedy o 0,43 m výš.\n</li><li>\n<strong>Kuchyň + obývací pokoj</strong> (2.01, 31,6 m², x 9,55–15,00) je otevřený až do krovu.\n</li><li>\n<strong>Ochoz:</strong> lávka pod hřebenem (š. 0,90 m) přes obývák spojuje západní a východní půdu.\n</li><li>\n<strong>Schodiště na půdu</strong> je v obýváku: 16 × 170 mm, stupeň 260 mm, šířka 0,90 m. Nahoře je podesta u západní půdy.\n</li><li>\n<strong>Příčky 125 mm:</strong>\n<ul><li>\nna západě 2.02 Pokoj (14,7 m²) a 2.03 Předsíň / šatna (13,3 m²); do předsíně vedou stávající dveře z půdy nad zadním traktem (x 8,56–9,42);\n</li><li>\nna východě 2.04 Pokoj (14,5 m²) a 2.05 Koupelna (12,2 m²);\n</li><li>\ndveře 900 × 2100 vedou z obýváku.\n</li></ul>\n</li><li>\n<strong>Zábradlí:</strong> výška 1,0 m (sklo a madlo).\n</li></ul>\n<h3>Výšky</h3>\n<table><thead><tr><th>Místo</th><th>Dnes</th><th>V1</th></tr></thead><tbody><tr><td>Světlá výška místností 2.NP</td><td>2,19 m</td><td><strong>2,50 m</strong></td></tr><tr><td>Obývák pod hřebenem</td><td>–</td><td><strong>5,27 m</strong></td></tr><tr><td>Obývák u fasády / u podélné zdi</td><td>–</td><td>3,01 / 3,15 m</td></tr><tr><td>Podlaha půdy</td><td>+5,32</td><td><strong>+5,75</strong></td></tr><tr><td>Půda pod hřebenem</td><td>2,98 m</td><td><strong>2,55 m</strong></td></tr><tr><td>Lávka (od kraje k hřebeni)</td><td>–</td><td>1,90–2,55 m</td></tr></tbody></table>\n<p>Výška ≥ 1,9 m je na půdě jen v pásu asi 1,5 m kolem hřebene. Půda tedy slouží jako úložný prostor nebo spaní, ne jako plnohodnotné místnosti.</p>\n<h3>Nutno ověřit (statika, normy)</h3>\n<ul><li>\n<strong>Vazné trámy krovu jsou podle skenu samostatné.</strong> Leží nad hliněným stropem (+5,45 až +5,65), takže odstraněním stropu nezmizí. Jak se s nimi ve V1 počítá, je v části Krov níže. Trámy samotného hliněného stropu se mohou odstranit, ale statik musí potvrdit, že nemají i jinou nosnou funkci.\n</li><li>\nNový strop (výška +5,53/+5,75) musí sednout pod pozednice. Skutečnou výšku pozednic a krokví je potřeba zaměřit na místě. Spodní líc střechy je v modelu odhad: horní líc krytiny ze skenu minus 0,25 m.\n</li><li>\nPo zateplení střechy (izolace mezi a pod krokvemi) se výšky pod střechou sníží zhruba o 0,1–0,2 m.\n</li><li>\nSchodiště a zábradlí: parametry ověřit podle ČSN 73 4130.\n</li><li>\nKoupelna v patře: rozvody vody a odpadu a jejich vedení skrz 1.NP.\n</li><li>\nSchodiště z 1.NP do 2.NP v modelu není, jeho poloha ve stávajícím stavu není známá.\n</li><li>\nMístnost nad průjezdem (N.01, podlaha +2,60) zůstává beze změny.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V1_rekonstrukce.blend</code> (kolekce <code>V1_Rekonstrukce</code> a IFC v Bonsai).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V1\\Prasklice_V1_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy:</strong> <code>bim\\varianty\\V1\\vykresy\\</code> (V1 P03 půdorys 2.NP, V1 P04 půdorys podkroví, V1 R01 řez x = 12,0, V1 R02 řez x = 7,0, V1 R03 řez y = 3,2).\n</li><li>\n<strong>Pohled:</strong> <code>bim\\varianty\\V1\\V1_pohled_obyvak.png</code>.\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b06_varianta1.py</code> (model; parametry návrhu jsou nahoře ve skriptu);\n</li><li>\n<code>scripts\\b07_varianta1_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\npak <code>17_export_vykresy.py … V1</code> (PDF).\n</li></ul>\n</li></ul>\n<h3>Krov (změřeno ve skenu 25. 11. 2026)</h3>\n<ul><li>\n<strong>Vazné trámy</strong> v x ≈ 4,0 / 8,1 / 16,0 / 19,9 zůstávají. V novém podhledu (+5,53) je pro ně drážka, takže pod podhledem je trám vidět 8 cm. Pod trámem zbývá 2,42 m, jinde v místnosti 2,50 m.\n</li><li>\n<strong>Trám x ≈ 12,1</strong> by křížil schodiště na půdu, nad stupni by zbylo jen asi 0,9 m. Proto ho nahrazuje <strong>ocelové táhlo</strong> mezi krokvemi plné vazby těsně pod kleštinou (+7,80). Nad lávkou zůstává 2,05 m. <strong>Nutné posouzení statikem:</strong> táhlo tak vysoko působí méně než vazný trám dole, možná bude potřeba zesílit krokve nebo použít ocelový rám.\n</li><li>\nZadní trakt se ve V1 nemění, vaznice se sloupky zůstává.\n</li></ul>",
   "rendery": {
    "ulice": "img/V1/ulice.webp",
    "dvur": "img/V1/dvur.webp",
    "rez_1np": "img/V1/rez_1np.webp",
    "rez_2np": "img/V1/rez_2np.webp",
    "rez_podkrovi": "img/V1/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP a průjezdu (řez v +1,10)",
      "src": "img/stav/vykres_P02.webp",
      "pdf": "pdf/stav/P02_Pudorys_1NP.pdf"
     },
     "zdedeno": true,
     "rez3d": "img/V1/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Pokoj D",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Zadní trakt 5",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
      "src": "img/V1/vykres_P03.webp",
      "pdf": "pdf/V1/V1_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V1/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Místnost nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 2.62,
       "z": 2.6,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Kuchyň + obývací pokoj (do krovu)",
       "st": "NP2",
       "a": 31.56,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.74,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Předsíň / šatna (vstup z půdy)",
       "st": "NP2",
       "a": 13.32,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.51,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Koupelna",
       "st": "NP2",
       "a": 12.2,
       "h": 2.5,
       "z": 3.03
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – návrh (řez v +6,50)",
      "src": "img/V1/vykres_P04.webp",
      "pdf": "pdf/V1/V1_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V1/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Půda západ",
       "st": "PUDA",
       "a": 29.4,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Půda východ",
       "st": "PUDA",
       "a": 28.03,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz – lávka",
       "st": "PUDA",
       "a": 4.23,
       "h": 2.55,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V2",
   "nazev": "Varianta 2",
   "kratky": "V2",
   "typ": "studie",
   "datum": "25. 11. 2026",
   "shrnuti": "Obývák do krovu bez lávky. U štítů jsou podkrovní pokoje, podél volného prostoru ochozy. Na každý ochoz vedou točité schody. Nad zadním traktem jsou vikýře a nové místnosti, schodiště z 1.NP je v zadní východní místnosti.",
   "body": [
    "Podkroví: pokoj 3.01 (západ, 18,8 m²) a menší pokoj 3.04 (východ, 14,6 m²), ochozy 3.02 a 3.03.",
    "Dvě vřetenová schodiště D 1,50 v předsíních 2.03 a 2.05.",
    "Zadní trakt pod vikýři: místnost, koupelna, technická místnost, chodba a schodiště z 1.NP.",
    "8 střešních oken 78 × 118 cm.",
    "Krov: vazné trámy x ≈ 4,0 / 12,1 / 19,9 zůstávají (pod trámem 2,42 m). Trámy nad točitými schody (x ≈ 8,1 a 16,0) nahrazují ocelová táhla (+7,80). Zadní vaznice se ruší, pod čely vikýřů jsou nové výměny."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – návrh (schodiště do patra)",
     "src": "img/V2/vykres_P02.webp",
     "pdf": "pdf/V2/V2_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
     "src": "img/V2/vykres_P03.webp",
     "pdf": "pdf/V2/V2_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – ochozy (řez v +6,50)",
     "src": "img/V2/vykres_P04.webp",
     "pdf": "pdf/V2/V2_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 12,00 – obývák, technická m.",
     "src": "img/V2/vykres_R01.webp",
     "pdf": "pdf/V2/V2_R01_Pricny_rez_x_12_0_obyvak_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 7,00 – pokoj v podkroví, předsíň",
     "src": "img/V2/vykres_R02.webp",
     "pdf": "pdf/V2/V2_R02_Pricny_rez_x_7_0_pokoj_v_podkrovi_predsin.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 4,10 – schody na ochozy",
     "src": "img/V2/vykres_R03.webp",
     "pdf": "pdf/V2/V2_R03_Podelny_rez_y_4_1_schody_na_ochozy.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 19,00 – schodiště z 1.NP",
     "src": "img/V2/vykres_R04.webp",
     "pdf": "pdf/V2/V2_R04_Pricny_rez_x_19_0_schodiste_z_1NP.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – vikýře",
     "src": "img/V2/vykres_V02.webp",
     "pdf": "pdf/V2/V2_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V2/pohled_1.webp",
     "nazev": "Obývák do krovu"
    },
    {
     "src": "img/V2/pohled_2.webp",
     "nazev": "Ochoz a podkroví z obýváku"
    },
    {
     "src": "img/V2/pohled_3.webp",
     "nazev": "Vstup do západního podkrovního pokoje"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Pokoj D",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Zadní trakt 5",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Místnost nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 2.62,
     "z": 2.6,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Kuchyň + obývací pokoj (do krovu)",
     "st": "NP2",
     "a": 31.56,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.74,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Předsíň + schody na ochoz",
     "st": "NP2",
     "a": 13.32,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.51,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Předsíň + schody na ochoz",
     "st": "NP2",
     "a": 12.2,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Místnost (podkrovní)",
     "st": "NP2",
     "a": 7.19,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Koupelna",
     "st": "NP2",
     "a": 9.26,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.08",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 8.44,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.09",
     "n": "Chodba",
     "st": "NP2",
     "a": 9.7,
     "h": 2.77,
     "z": 3.03
    },
    {
     "c": "2.10",
     "n": "Schodiště z 1.NP + sklad",
     "st": "NP2",
     "a": 30.99,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 18.79,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Ochoz + schody",
     "st": "PUDA",
     "a": 9.88,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz + schody",
     "st": "PUDA",
     "a": 12.69,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.04",
     "n": "Pokoj v podkroví (menší)",
     "st": "PUDA",
     "a": 14.61,
     "h": 2.55,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 2 (studie): volný prostor do krovu, ochozy a pokoje v podkroví, vikýře, schodiště z 1.NP vzadu</h2>\n<p>Výšky jsou od podlahy přízemí (±0,000). Podlaha 2.NP je +3,03.</p>\n<h3>Co je jiné proti V1</h3>\n<ul><li>\n<strong>Bez lávky a bez schodiště v obýváku.</strong>\n<ul><li>\nKuchyň + obývák (2.01, 31,6 m², x 9,55–15,00) je volný prostor až do krovu (pod hřebenem 5,27 m).\n</li></ul>\n</li><li>\n<strong>Podkroví (+5,75), úprava 25. 11. 2026:</strong> na každé straně je u štítu pokoj a podél hrany volného prostoru ochoz.\n<ul><li>\n<strong>3.01 Pokoj v podkroví (západ):</strong> x 4,4–7,73, šířka 3,2 m, půdorys 18,8 m².\n<ul><li>\nPlocha s výškou ≥ 1,2 m je asi 11,4 m², s výškou ≥ 1,9 m asi 5,5 m².\n</li></ul>\n</li><li>\n<strong>3.02 Ochoz (západ):</strong> x 7,85–9,55, včetně schodů.\n</li><li>\n<strong>3.03 Ochoz (východ):</strong> x 15,00–17,20, včetně schodů.\n</li><li>\n<strong>3.04 Pokoj v podkroví (východ, menší):</strong> x 17,33–19,8, šířka 2,55 m, půdorys 14,6 m².\n<ul><li>\nPlocha s výškou ≥ 1,2 m je asi 9,1 m², s výškou ≥ 1,9 m asi 4,4 m².\n</li></ul>\n</li><li>\nPlná výška (≥ 1,9 m) je jen v pásu y 2,75–4,46 kolem hřebene, pod hřebenem je 2,55 m. Pokoje jsou proto vhodné hlavně na spaní, pro hosty nebo jako pracovna.\n</li><li>\nPříčky pokojů jdou od podlahy až pod střechu. Dveře 0,70 × 1,97 vedou přímo z horní podesty schodů.\n</li><li>\nHrany do volného prostoru mají skleněné zábradlí 1,0 m. U okrajů pod šikmou střechou se sklo snižuje pod podhled.\n</li></ul>\n</li><li>\n<strong>Schody na ochozy:</strong> vřetenová (točitá) schodiště D 1,50 v rozích předsíní u obýváku.\n<ul><li>\n<strong>2.03 (západ):</strong> střed x 8,62, y 4,50. <strong>2.05 (východ):</strong> střed x 15,93, y 4,50.\n</li><li>\n15 výšek po 181 mm, otočka 330°.\n</li><li>\nDole se nastupuje ze středu předsíně. Nahoře se vystupuje k jihu na podestu (čtvrtinu otvoru, kterou podlaha nevyřízne) přímo před dveře pokoje a na ochoz.\n</li><li>\nPod podestou jsou jen první 2–3 stupně, podchodná výška je asi 1,95 m nebo víc.\n</li><li>\nMezi schodištěm a podélnou zdí zůstává průchod asi 1 m. Spojuje dveře z podkroví pod pultem a dveře do obýváku.\n</li><li>\n<strong>Dveře z předsíní do obýváku</strong> se posunuly k podélné zdi: y 5,33–6,18, šířka 0,85 m.\n</li><li>\nVřetenové schodiště je vedlejší schodiště. Parametry a madlo (v modelu není) je potřeba ověřit podle ČSN 73 4130.\n</li></ul>\n</li><li>\n<strong>Střešní okna 78 × 118 cm (8 ks):</strong>\n<ul><li>\n3.01 pokoj: 2 okna (jižní a severní sklon);\n</li><li>\n3.04 pokoj: 1 okno (jižní sklon);\n</li><li>\nobývák: 4 okna (2 na jih, 2 na sever), světlo shora do volného prostoru;\n</li><li>\n1 okno nad schodištěm z 1.NP v pultové střeše.\n</li><li>\nOkna v jižním sklonu jdou do ulice. Ověřit, zda je stavební úřad, případně památkáři, připustí. Jinak je lze přesunout jen na dvorní sklon.\n</li></ul>\n</li><li>\n<strong>Pokoje:</strong> 2.02 Pokoj (14,7 m²) a 2.04 Pokoj (14,5 m²) jsou u uliční fasády. Dveře mají z předsíní.\n</li><li>\n<strong>Schodiště z 1.NP do 2.NP</strong> je v zadní východní místnosti (pod pultem):\n<ul><li>\npoloha x 18,55–19,45, rameno vede k ulici;\n</li><li>\n17 stupňů × 178 mm, stupeň 260 mm.\n</li><li>\nV 1.NP i v podlaze patra je v modelu otvor a kolem něj zábradlí.\n</li></ul>\n</li><li>\n<strong>Nové dveře 0,85 × 2,00</strong> v podélné zdi, x 15,25–16,10. Vedou z prostoru pod pultem (2.10) do předsíně 2.05.\n</li><li>\n<strong>Podkroví pod pultovou střechou</strong> (zadní trakt, podlaha +3,03):\n<ul><li>\n2.06 Místnost (7,2 m²), 2.07 Koupelna (9,3 m²), 2.08 Technická místnost (8,4 m²);\n</li><li>\n2.09 Chodba podél podélné zdi (9,7 m²);\n</li><li>\n2.10 Schodiště z 1.NP + sklad (31,0 m²).\n</li><li>\nDveře 0,80 × 2,00 vedou z chodby.\n</li><li>\nChodba je napojená na stávající dveře do 2.03 (x 8,56–9,42).\n</li><li>\nKomín (x 12,95–13,45) je v technické místnosti.\n</li></ul>\n</li></ul>\n<h3>Výšky</h3>\n<table><thead><tr><th>Místo</th><th>V2</th></tr></thead><tbody><tr><td>Místnosti 2.NP (pokoje, předsíně)</td><td><strong>2,50 m</strong></td></tr><tr><td>Obývák pod hřebenem / u fasády</td><td><strong>5,27 / 3,01 m</strong></td></tr><tr><td>Ochozy a podkrovní pokoje pod hřebenem</td><td>2,55 m</td></tr><tr><td>Podkroví pod pultem u podélné zdi (y 6,8)</td><td><strong>2,77 m</strong></td></tr><tr><td>… u chodby (y 7,85)</td><td>2,26 m</td></tr><tr><td>… y 9,0 / 10,0</td><td>1,76 / 1,33 m</td></tr></tbody></table>\n<p>Tabulka výše platí pro <strong>původní pultovou střechu</strong> (beze změny zůstává nad chodbou západně od x 4,7 a nad schodištěm z 1.NP).</p>\n<h4>Vikýře nad zadním traktem (doplněno 25. 11. 2026)</h4>\n<ul><li>\n<strong>Dva pultové vikýře v líci zadní stěny.</strong>\n<ul><li>\nZadní zeď se v šířce vikýře zvedne až pod novou střechu.\n</li><li>\nStřecha vikýře se napojuje na pultovou střechu těsně pod zlomem (y 7,05) a má sklon <strong>4°</strong>. Krytina musí být plechová nebo z fólie, protože tašky na 4° nejdou.\n</li><li>\n<strong>Západní vikýř:</strong> x 4,80–12,70, je nad 2.06, 2.07 a 2.08.\n</li><li>\n<strong>Východní vikýř:</strong> x 13,75–18,45, je nad 2.10.\n</li><li>\nKomín zůstává v mezeře mezi vikýři. Schodiště z 1.NP (x ≥ 18,55) je dál pod původní střechou, výška nad ním stačí.\n</li></ul>\n</li><li>\n<strong>Světlá výška pod vikýřem:</strong>\n<ul><li>\n<strong>2,54 m</strong> u chodby;\n</li><li>\n<strong>2,30–2,39 m</strong> u zadní stěny západního vikýře;\n</li><li>\n<strong>2,24–2,29 m</strong> u zadní stěny východního vikýře.\n</li><li>\nMístnosti 2.06–2.10 jsou tedy plně obytné po celé hloubce.\n</li></ul>\n</li><li>\n<strong>Okna v čele vikýřů</strong> mají nadpraží 2,10 m nad podlahou:\n<ul><li>\n2.06: 1,20 m, parapet 0,90 m;\n</li><li>\nkoupelna: 1,00 m, parapet 1,20 m;\n</li><li>\ntechnická místnost: 0,80 m;\n</li><li>\n2.10: dvakrát 1,20 m.\n</li></ul>\n</li><li>\n<strong>Výkres:</strong> <code>V2 V02 Pohled dvorní (sever, vikýře)</code>. Vikýř je vidět také v řezech R01 a R02.\n</li><li>\n<strong>Ověřit:</strong>\n<ul><li>\nzda unese zadní zeď nadezdívku, nebo zda bude čelo vikýře lehké (dřevostavba na pozednici);\n</li><li>\nnapojení vikýřů na krov;\n</li><li>\nzda takový zásah povolí stavební úřad (vzhled dvorní fasády).\n</li></ul>\n</li><li>\n<strong>Další úprava:</strong> šířky vikýřů a polohy oken jsou parametry <code>VIKYRE</code> v <code>scripts\\b08_varianta2.py</code>. Po rozvržení místností se upraví tam.\n</li></ul>\n<h3>Nutno ověřit (statika, normy)</h3>\n<ul><li>\n<strong>Trámy hliněného stropu nad 2.NP jsou nejspíš vazné trámy krovu</strong> (stejně jako ve V1). Nad obývákem se odstraní bez náhrady, proto je potřeba návrh statika, například:\n<ul><li>\nkleštiny nebo táhla,\n</li><li>\nnosné vaznice.\n</li></ul>\n</li><li>\n<strong>Otvor pro schodiště v podlaze patra pod pultem</strong> (x 18,55–19,45) přeruší stropní trámy. Je potřeba výměna.\n</li><li>\n<strong>Nové dveře v podélné zdi</strong> potřebují překlad. Zeď je nosná.\n</li><li>\nSpodní líc střechy je v modelu odhad: horní líc krytiny ze skenu minus 0,25 m. Pozednice, krokve a pultovou střechu je potřeba zaměřit na místě.\n</li><li>\nPo zateplení střechy se výšky sníží o 0,1–0,2 m.\n</li><li>\nSchodiště a zábradlí: parametry ověřit podle ČSN 73 4130.\n</li><li>\nKoupelna a technika jsou nad 1.NP v zadním traktu. Ověřit trasu odpadu do 1.NP a nosnost podlahy (bojler, akumulace).\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V2_rekonstrukce.blend</code> (kolekce <code>V2_Rekonstrukce</code> a IFC v Bonsai, kamera <code>V2_kamera_obyvak</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V2\\Prasklice_V2_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V2\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP, P04 podkroví a ochozy;\n</li><li>\nR01 x = 12, R02 x = 7 (pokoj v podkroví), R03 y = 4,1 (schody na ochozy), R04 x = 19 (schodiště z 1.NP), V02 dvorní pohled s vikýři.\n</li></ul>\n</li><li>\n<strong>Pohledy</strong> (složka bim/varianty/V2): <code>V2_pohled_obyvak.png</code>, <code>V2_pohled_ochoz_zapad.png</code>, <code>V2_pohled_podkrovi_zapad.png</code>.\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b08_varianta2.py</code> (model; parametry jsou nahoře ve skriptu);\n</li><li>\n<code>scripts\\b09_varianta2_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\npak <code>17_export_vykresy.py … V2</code> (PDF).\n</li></ul>\n</li></ul>\n<h3>Krov (změřeno ve skenu 25. 11. 2026)</h3>\n<ul><li>\n<strong>Vazné trámy</strong> v x ≈ 4,0 / 12,1 / 19,9 zůstávají v rovině stropu (drážka v podhledu, pod trámem 2,42 m). Trám x ≈ 12,1 vede obývákem.\n</li><li>\n<strong>Trámy x ≈ 8,1 a 16,0</strong> by vedly nad točitými schody na ochozy. Nahrazují je <strong>ocelová táhla</strong> pod kleštinou (+7,80). <strong>Nutné posouzení statikem.</strong>\n</li><li>\n<strong>Zadní trakt:</strong> původní vaznice (+4,64) se dvěma sloupky by byla jen 1,61 m nad novou podlahou, proto se ruší. Pod čelem každého vikýře (y ≈ 7,05) je nová <strong>výměna</strong>, na které leží krokve vikýře spolu se zadní zdí.\n</li><li>\nPodkrovní příčky jsou vyříznuté kolem kleštin pod hřebenem.\n</li></ul>",
   "rendery": {
    "ulice": "img/V2/ulice.webp",
    "dvur": "img/V2/dvur.webp",
    "rez_1np": "img/V2/rez_1np.webp",
    "rez_2np": "img/V2/rez_2np.webp",
    "rez_podkrovi": "img/V2/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – návrh (schodiště do patra)",
      "src": "img/V2/vykres_P02.webp",
      "pdf": "pdf/V2/V2_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V2/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Pokoj D",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Zadní trakt 5",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
      "src": "img/V2/vykres_P03.webp",
      "pdf": "pdf/V2/V2_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V2/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Místnost nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 2.62,
       "z": 2.6,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Kuchyň + obývací pokoj (do krovu)",
       "st": "NP2",
       "a": 31.56,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.74,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Předsíň + schody na ochoz",
       "st": "NP2",
       "a": 13.32,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.51,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Předsíň + schody na ochoz",
       "st": "NP2",
       "a": 12.2,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Místnost (podkrovní)",
       "st": "NP2",
       "a": 7.19,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Koupelna",
       "st": "NP2",
       "a": 9.26,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.08",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 8.44,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.09",
       "n": "Chodba",
       "st": "NP2",
       "a": 9.7,
       "h": 2.77,
       "z": 3.03
      },
      {
       "c": "2.10",
       "n": "Schodiště z 1.NP + sklad",
       "st": "NP2",
       "a": 30.99,
       "h": 2.54,
       "z": 3.03
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – ochozy (řez v +6,50)",
      "src": "img/V2/vykres_P04.webp",
      "pdf": "pdf/V2/V2_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V2/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 18.79,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Ochoz + schody",
       "st": "PUDA",
       "a": 9.88,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz + schody",
       "st": "PUDA",
       "a": 12.69,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.04",
       "n": "Pokoj v podkroví (menší)",
       "st": "PUDA",
       "a": 14.61,
       "h": 2.55,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V3",
   "nazev": "Varianta 3",
   "kratky": "V3",
   "typ": "studie",
   "datum": "25. 11. 2026",
   "shrnuti": "Jasně oddělené zóny. Ze schodů z 1.NP se vchází rovnou do vstupní haly, u ní je denní část. Na západě je klidová část s ložnicí, koupelnou a šatnou. Do podkrovního pokoje vedou jedny normální schody, na východní půdu skládací.",
   "body": [
    "Vstup: nové dveře hned u výstupu ze schodiště z 1.NP do haly 2.05.",
    "Denní část: obývák + kuchyň do krovu, WC 2.11 a pracovna 2.12.",
    "Noční část: ložnice 2.02, hala se schody, šatna, koupelna, prádelna.",
    "Podkroví: pokoj 3.01 přes celou západní část (vnitřní okno do obýváku), na východě půda (sklad) se skládacími schody.",
    "9 střešních oken 78 × 118 cm, vikýře nad zadním traktem.",
    "Krov: všechny vazné trámy zůstávají (v podhledu drážka, pod trámem 2,42 m). Zadní vaznice se sloupky se ruší, pod čely vikýřů jsou nové výměny."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – návrh (schodiště do patra)",
     "src": "img/V3/vykres_P02.webp",
     "pdf": "pdf/V3/V3_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
     "src": "img/V3/vykres_P03.webp",
     "pdf": "pdf/V3/V3_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – návrh (řez v +6,50)",
     "src": "img/V3/vykres_P04.webp",
     "pdf": "pdf/V3/V3_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 12,00 – obývák",
     "src": "img/V3/vykres_R01.webp",
     "pdf": "pdf/V3/V3_R01_Pricny_rez_x_12_0_obyvak.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 5,00 – schody do podkroví",
     "src": "img/V3/vykres_R02.webp",
     "pdf": "pdf/V3/V3_R02_Pricny_rez_x_5_0_schody_do_podkrovi.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 4,20 – podkroví, schody",
     "src": "img/V3/vykres_R03.webp",
     "pdf": "pdf/V3/V3_R03_Podelny_rez_y_4_2_podkrovi_schody.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 18,00 – skládací schody, vstup",
     "src": "img/V3/vykres_R04.webp",
     "pdf": "pdf/V3/V3_R04_Pricny_rez_x_18_0_skladaci_schody_vstup.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – vikýře",
     "src": "img/V3/vykres_V02.webp",
     "pdf": "pdf/V3/V3_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V3/pohled_1.webp",
     "nazev": "Obývák do krovu, vnitřní okno podkrovního pokoje"
    },
    {
     "src": "img/V3/pohled_2.webp",
     "nazev": "Hala 2.03 se schody do podkroví"
    },
    {
     "src": "img/V3/pohled_3.webp",
     "nazev": "Podkrovní pokoj 3.01, výstup schodů"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Pokoj D",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Zadní trakt 5",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Místnost nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 2.62,
     "z": 2.6,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Obývací pokoj + kuchyň (do krovu)",
     "st": "NP2",
     "a": 31.56,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Ložnice",
     "st": "NP2",
     "a": 14.74,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Hala + schody do podkroví",
     "st": "NP2",
     "a": 13.32,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.51,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Vstupní hala (půdní schody)",
     "st": "NP2",
     "a": 12.2,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Šatna",
     "st": "NP2",
     "a": 7.19,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Koupelna",
     "st": "NP2",
     "a": 9.26,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.08",
     "n": "Prádelna + technika",
     "st": "NP2",
     "a": 8.44,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.09",
     "n": "Chodba",
     "st": "NP2",
     "a": 9.7,
     "h": 2.77,
     "z": 3.03
    },
    {
     "c": "2.10",
     "n": "Schodiště z 1.NP + chodba",
     "st": "NP2",
     "a": 11.76,
     "h": 2.77,
     "z": 3.03
    },
    {
     "c": "2.11",
     "n": "WC",
     "st": "NP2",
     "a": 5.0,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.12",
     "n": "Pracovna / pokoj",
     "st": "NP2",
     "a": 12.63,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 28.67,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Půda – sklad",
     "st": "PUDA",
     "a": 27.3,
     "h": 2.55,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 3 (studie): jasné zóny, jedno schodiště do podkroví, na východní půdu skládací schody</h2>\n<p>Výšky jsou od podlahy přízemí (±0,000). Podlaha 2.NP je +3,03, podlaha podkroví +5,75.</p>\n<h3>Myšlenka</h3>\n<ul><li>\n<strong>Schodiště z 1.NP zůstává</strong> v zadní východní místnosti (x 18,55–19,45, 17 × 178 mm).\n</li><li>\n<strong>Příchod:</strong> nahoře je hned vedle výstupu ze schodiště nové dveře do <strong>vstupní haly 2.05</strong>. Nemusí se přes chodbu ani přes obývák.\n<ul><li>\nNové dveře 0,85 × 2,00 jsou v podélné zdi, x 17,45–18,30 (nosná zeď, nutný překlad).\n</li><li>\nDveře z V2 (x 15,25–16,10) se nedělají.\n</li></ul>\n</li><li>\n<strong>Denní zóna (východ, u příchodu):</strong>\n<ul><li>\n2.05 Vstupní hala (12,2 m²): odtud do obýváku, do pokoje 2.04 a skládací schody na půdu;\n</li><li>\n2.01 Obývací pokoj + kuchyň (31,6 m²), otevřený do krovu, kuchyň u východní příčky blízko vstupu;\n</li><li>\nza ním v zadním traktu 2.11 WC (5,0 m²) a 2.12 Pracovna / pokoj (12,6 m², dvě okna ve vikýři), přístup chodbou 2.10 od schodiště.\n</li></ul>\n</li><li>\n<strong>Noční zóna (západ):</strong>\n<ul><li>\n2.02 Ložnice do ulice (14,7 m²);\n</li><li>\n2.03 Hala + schody do podkroví (13,3 m²);\n</li><li>\nza ní chodba 2.09 a 2.06 Šatna (7,2 m²), 2.07 Koupelna (9,3 m²), 2.08 Prádelna + technika (8,4 m², u komína).\n</li><li>\nLožnice, šatna a koupelna jsou u sebe a nechodí se k nim přes obývák.\n</li></ul>\n</li><li>\n<strong>Pokoje 2.02 a 2.04 mají dveře jen z hal</strong> (ve V2 vedly i přímo do obýváku).\n</li><li>\nObývák má dvoje dveře 0,90, z obou hal (y 4,60–5,50).\n</li></ul>\n<h3>Podkroví</h3>\n<ul><li>\n<strong>3.01 Pokoj v podkroví (západ):</strong> celá západní část, x 4,4–9,4, podlaha 28,7 m² včetně otvoru pro schody.\n<ul><li>\nMimo schodiště je šířka 3,9 m. Plocha s výškou ≥ 1,2 m je asi 14 m², s výškou ≥ 1,9 m asi 6,7 m², pod hřebenem 2,55 m.\n</li><li>\nK volnému prostoru obýváku je plná příčka s <strong>vnitřním oknem</strong> 1,6 × 0,9 m. Pokoj má soukromí a obývák světlo z pokoje.\n</li><li>\nSvětlo: 2 střešní okna nad pokojem a 1 nad schody.\n</li></ul>\n</li><li>\n<strong>3.02 Půda – sklad (východ):</strong> jen úložný prostor. Přístup <strong>skládacími půdními schody</strong> s poklopem 120 × 70 cm ve stropu vstupní haly 2.05 (x 17,40–18,60, y 3,85–4,55).\n<ul><li>\nSklon žebříku asi 60°. Nad poklopem je výška 1,8–2,4 m, takže se tam dá vstát.\n</li><li>\nK volnému prostoru obýváku je plná příčka. Na půdě je 1 střešní okno do dvora.\n</li></ul>\n</li><li>\n<strong>Ochozy z V2 nejsou.</strong> Nad obývákem je čistý prostor do krovu, ohraničený příčkami podkroví.\n</li></ul>\n<h3>Schody do podkroví (západ)</h3>\n<ul><li>\n<strong>Lomené schodiště s kosými stupni</strong> v SZ rohu haly 2.03 u štítové zdi:\n<ul><li>\nnástup od východu (z haly);\n</li><li>\n2 přímé stupně k západu, 3 kosé stupně v rohu u podélné zdi, 9 přímých stupňů k jihu podél štítové zdi;\n</li><li>\n15 výšek × 181 mm, stupeň 250 mm, šířka ramene 0,90 m.\n</li></ul>\n</li><li>\nVýstup do podkroví je v pásu pod hřebenem (y 3,15). Podchodná výška je všude ≥ 2,4 m.\n</li><li>\nHorní 2 stupně přesahují nad roh ložnice 2.02 (asi 0,9 × 0,4 m). Tam je snížený podhled ve výšce asi 2,2 m nad podlahou ložnice, místo pro vestavěnou skříň.\n</li><li>\nZábradlí: ve 2.NP skleněné podél ramene, v podkroví kolem otvoru. Kosé stupně a parametry ověřit podle ČSN 73 4130.\n</li></ul>\n<h3>Střešní okna 78 × 118 cm (9 ks)</h3>\n<ul><li>\n3.01 pokoj: 2 okna (jih a sever) a 1 nad schody (sever);\n</li><li>\nobývák: 4 okna (2 na jih, 2 na sever);\n</li><li>\npůda 3.02: 1 okno (sever);\n</li><li>\n1 okno nad schodištěm z 1.NP v pultové střeše.\n</li><li>\nOkna v jižním sklonu jdou do ulice. Ověřit na stavebním úřadě.\n</li></ul>\n<h3>Zadní trakt a vikýře</h3>\n<ul><li>\nVikýře jsou stejné jako ve V2: západ x 4,80–12,70, východ x 13,75–18,45, střecha 4°.\n</li><li>\nOkna ve východním vikýři jsou podle nových místností:\n<ul><li>\nWC: 0,60 × 0,70, parapet 1,40;\n</li><li>\npracovna: 1,20 a 1,00 × 1,20.\n</li></ul>\n</li><li>\nSvětlá výška pod vikýři je 2,2–2,5 m.\n</li></ul>\n<h3>Nutno ověřit (stejně jako ve V2)</h3>\n<ul><li>\nOdstranění hliněného stropu nad obývákem (vazné trámy krovu) je potřeba posoudit se statikem.\n</li><li>\nPřeklad nad novými dveřmi v podélné zdi.\n</li><li>\nVýměna stropních trámů u otvoru schodiště z 1.NP a nového otvoru pro schody do podkroví.\n</li><li>\nSpodní líc střechy je odhad, zaměřit na místě. Po zateplení se výšky sníží o 0,1–0,2 m.\n</li><li>\nOdpad z koupelny, WC a prádelny do 1.NP a nosnost podlahy v zadním traktu.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V3_rekonstrukce.blend</code> (kolekce <code>V3_Rekonstrukce</code>, kamera <code>V3_kamera</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V3\\Prasklice_V3_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V3\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP, P04 podkroví;\n</li><li>\nR01 x = 12 (obývák), R02 x = 5 (schody do podkroví), R03 y = 4,2 (podélný), R04 x = 18 (skládací schody, vstup);\n</li><li>\nV02 dvorní pohled.\n</li></ul>\n</li><li>\n<strong>Pohledy:</strong> <code>bim\\varianty\\V3\\V3_pohled_obyvak.png</code>, <code>V3_pohled_hala_schody.png</code>, <code>V3_pohled_podkrovi_pokoj.png</code>.\n</li><li>\n<strong>Twinmotion:</strong> <code>twinmotion\\Prasklice_V3_rekonstrukce.fbx</code>.\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b11_varianta3.py</code> (model; parametry jsou nahoře ve skriptu);\n</li><li>\n<code>scripts\\b12_varianta3_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\npak <code>17_export_vykresy.py … V3</code> (PDF).\n</li></ul>\n</li></ul>\n<h3>Krov (změřeno ve skenu 25. 11. 2026)</h3>\n<ul><li>\n<strong>Všechny vazné trámy</strong> (x ≈ 4,0 / 8,1 / 12,1 / 16,0 / 19,9) zůstávají. V podhledu +5,53 je pro ně drážka, pod trámem zbývá 2,42 m. Trám x ≈ 12,1 vede obývákem.\n</li><li>\n<strong>Zadní trakt:</strong> původní vaznice (+4,64) se dvěma sloupky by byla jen 1,61 m nad novou podlahou, proto se ruší. Pod čelem každého vikýře (y ≈ 7,05) je nová <strong>výměna</strong>.\n</li><li>\nPodkrovní příčka je vyříznutá kolem kleštiny pod hřebenem.\n</li></ul>",
   "rendery": {
    "ulice": "img/V3/ulice.webp",
    "dvur": "img/V3/dvur.webp",
    "rez_1np": "img/V3/rez_1np.webp",
    "rez_2np": "img/V3/rez_2np.webp",
    "rez_podkrovi": "img/V3/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – návrh (schodiště do patra)",
      "src": "img/V3/vykres_P02.webp",
      "pdf": "pdf/V3/V3_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V3/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Pokoj D",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Zadní trakt 5",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
      "src": "img/V3/vykres_P03.webp",
      "pdf": "pdf/V3/V3_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V3/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Místnost nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 2.62,
       "z": 2.6,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Obývací pokoj + kuchyň (do krovu)",
       "st": "NP2",
       "a": 31.56,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Ložnice",
       "st": "NP2",
       "a": 14.74,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Hala + schody do podkroví",
       "st": "NP2",
       "a": 13.32,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.51,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Vstupní hala (půdní schody)",
       "st": "NP2",
       "a": 12.2,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Šatna",
       "st": "NP2",
       "a": 7.19,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Koupelna",
       "st": "NP2",
       "a": 9.26,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.08",
       "n": "Prádelna + technika",
       "st": "NP2",
       "a": 8.44,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.09",
       "n": "Chodba",
       "st": "NP2",
       "a": 9.7,
       "h": 2.77,
       "z": 3.03
      },
      {
       "c": "2.10",
       "n": "Schodiště z 1.NP + chodba",
       "st": "NP2",
       "a": 11.76,
       "h": 2.77,
       "z": 3.03
      },
      {
       "c": "2.11",
       "n": "WC",
       "st": "NP2",
       "a": 5.0,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.12",
       "n": "Pracovna / pokoj",
       "st": "NP2",
       "a": 12.63,
       "h": 2.54,
       "z": 3.03
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – návrh (řez v +6,50)",
      "src": "img/V3/vykres_P04.webp",
      "pdf": "pdf/V3/V3_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V3/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 28.67,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Půda – sklad",
       "st": "PUDA",
       "a": 27.3,
       "h": 2.55,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V4",
   "nazev": "Varianta 4",
   "kratky": "V4",
   "typ": "studie",
   "datum": "25. 11. 2026",
   "shrnuti": "Samostatný byt 4+kk s vlastním vstupem z ulice přes pokoj D. Dvě koupelny na jedné stoupačce, rovný strop a studená půda, tedy nejlevnější z variant.",
   "body": [
    "Vstup: okno pokoje 1.04 D se změní na dveře, z D se jde do 1.10 se schodištěm do 2.NP.",
    "2.NP: ložnice se šatnou a předsíní, 2 dětské pokoje, pracovna, obývák s kuchyní (31,6 m²).",
    "Dvě koupelny (9,3 a 6,5 m²) a prádelna s technikou jsou na jedné stoupačce nad WC v 1.NP.",
    "Rovný strop 2,50 m, půda zůstává studená (sklad, skládací schody), zatepluje se jen strop.",
    "Okna do ulice v 2.NP jsou vyšší (0,90 × 1,52 m), ve vikýřích jsou velká okna do dvora.",
    "Krov: všechny vazné trámy zůstávají a nesou rovný strop (drážka v podhledu, pod trámem 2,42 m). Zadní vaznice se sloupky se ruší, pod čely vikýřů jsou nové výměny."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – návrh (nový vstup, schodiště)",
     "src": "img/V4/vykres_P02.webp",
     "pdf": "pdf/V4/V4_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
     "src": "img/V4/vykres_P03.webp",
     "pdf": "pdf/V4/V4_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys půdy – studená půda (řez v +6,50)",
     "src": "img/V4/vykres_P04.webp",
     "pdf": "pdf/V4/V4_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 12,00 – obývák, prádelna",
     "src": "img/V4/vykres_R01.webp",
     "pdf": "pdf/V4/V4_R01_Pricny_rez_x_12_0_obyvak_pradelna.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 8,00 – ložnice, koupelna 1",
     "src": "img/V4/vykres_R02.webp",
     "pdf": "pdf/V4/V4_R02_Pricny_rez_x_8_0_loznice_otvor_koupelna_1.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 9,00 – zadní trakt, koupelny",
     "src": "img/V4/vykres_R03.webp",
     "pdf": "pdf/V4/V4_R03_Podelny_rez_y_9_0_zadni_trakt_koupelny.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 18,00 – vstup, schodiště, hala",
     "src": "img/V4/vykres_R04.webp",
     "pdf": "pdf/V4/V4_R04_Pricny_rez_x_18_0_vstup_schodiste_hala.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih) – nový vstup",
     "src": "img/V4/vykres_V01.webp",
     "pdf": "pdf/V4/V4_V01_Pohled_ulicni_jih_novy_vstup.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – vikýře",
     "src": "img/V4/vykres_V02.webp",
     "pdf": "pdf/V4/V4_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V4/pohled_1.webp",
     "nazev": "Obývák s kuchyní, rovný strop, zvětšená okna do ulice"
    },
    {
     "src": "img/V4/pohled_2.webp",
     "nazev": "Nový vstup do bytu (1.04): dveře do 1.10 ke schodišti"
    },
    {
     "src": "img/V4/pohled_3.webp",
     "nazev": "Hala 2.06: vstup od schodiště, skládací schody na půdu"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Vstup do bytu",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Schodiště",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Místnost nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 2.62,
     "z": 2.6,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Schodiště",
     "st": "NP2",
     "a": 11.76,
     "h": 2.77,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Ložnice",
     "st": "NP2",
     "a": 14.74,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Předsíň ložnice",
     "st": "NP2",
     "a": 6.63,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Šatna",
     "st": "NP2",
     "a": 6.35,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývací pokoj + kuchyň",
     "st": "NP2",
     "a": 31.56,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Hala",
     "st": "NP2",
     "a": 12.2,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.51,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.08",
     "n": "Pokoj",
     "st": "NP2",
     "a": 11.13,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.09",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 6.5,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.10",
     "n": "Chodba",
     "st": "NP2",
     "a": 9.7,
     "h": 2.77,
     "z": 3.03
    },
    {
     "c": "2.11",
     "n": "Koupelna 1",
     "st": "NP2",
     "a": 9.26,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.12",
     "n": "Prádelna + technika",
     "st": "NP2",
     "a": 8.44,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "2.13",
     "n": "Pracovna",
     "st": "NP2",
     "a": 7.19,
     "h": 2.54,
     "z": 3.03
    },
    {
     "c": "3.01",
     "n": "Půda – sklad",
     "st": "PUDA",
     "a": 88.99,
     "h": 2.31,
     "z": 5.99,
     "mimo": "Studená nevytápěná půda (jen sklad, skládací schody) – není obytná plocha."
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 4 (studie): samostatný byt 4+kk s vlastním vstupem, dvě koupelny, úsporné řešení</h2>\n<p>Výšky jsou od podlahy přízemí (±0,000). Podlaha 2.NP je +3,03, nový rovný strop je +5,53 (světlá výška 2,50 m).</p>\n<h3>Myšlenka</h3>\n<ul><li>\n<strong>Vlastní vstup z ulice:</strong> okno pokoje 1.04 D se změní na dveře, takže stačí vybourat parapet; šířka 1,00 m i nadpraží zůstanou.\n</li><li>\n<strong>Cesta nahoru:</strong> z 1.04 (vstup do bytu, místo na botník a věšáky) se jde novými dveřmi v podélné zdi do 1.10. V 1.10 je schodiště do 2.NP na stejném místě jako ve V2 a V3 (17 × 178 mm).\n</li><li>\n<strong>2.NP je ucelený byt 4+kk:</strong> ložnice, 2 dětské pokoje, pracovna, obývák s kuchyní, 2 koupelny, prádelna. Lze ho užívat jako druhou domácnost (dvougenerační dům), pronajmout, nebo nechat propojený s přízemím: dveře z chodby 1.03 do 1.04 zůstávají.\n</li><li>\n<strong>Rozdělení:</strong>\n<ul><li>\nu vstupu (východ) jsou děti: pokoje 2.07 a 2.08 a jejich koupelna 2;\n</li><li>\nuprostřed je denní část: obývák s kuchyní 2.05;\n</li><li>\nna západě jsou rodiče: ložnice, šatna, koupelna 1, pracovna a prádelna. Nikdo jimi neprochází.\n</li></ul>\n</li><li>\n<strong>Úspora:</strong> půda zůstává studená a nevytápěná. Podkroví se nezatepluje ani neobytňuje, zateplí se jen nový rovný strop.\n</li></ul>\n<h3>1.NP</h3>\n<ul><li>\n<strong>1.04 Vstup do bytu</strong> (13,8 m²): nové vstupní dveře 1,00 × 2,45 z ulice a nové dveře 0,85 × 2,10 do 1.10 (v podélné nosné zdi, nutný překlad). Dveře do chodby 1.03 zůstávají, lze je zamknout nebo zazdít.\n</li><li>\n<strong>1.10 Schodiště</strong> (14,7 m²):\n<ul><li>\nschodiště podél východní zdi, nástup u zadní zdi (místo u paty 0,8–0,9 m), výstup u podélné zdi;\n</li><li>\npod horní částí schodiště je úložný prostor (např. kola, sezónní věci);\n</li><li>\ndveře z 1.09 lze nechat (propojení) nebo zrušit.\n</li></ul>\n</li><li>\nPřízemí jinak beze změny.\n</li></ul>\n<h3>2.NP – hlavní trakt (rovný strop, 2,50 m)</h3>\n<ul><li>\n<strong>2.05 Obývací pokoj + kuchyň</strong> (31,6 m²):\n<ul><li>\nkuchyňská linka podél podélné zdi s ostrůvkem; odpad z dřezu jde prostupem podélnou zdí do podlahy chodby 2.10 ke společné stoupačce;\n</li><li>\ndveře do haly 2.06 (k dětem) a do předsíně 2.03 (k rodičům).\n</li></ul>\n</li><li>\n<strong>2.06 Hala</strong> (12,2 m²): sem se vchází od schodiště novými dveřmi v podélné zdi (x 17,45–18,30). Je tu šatní skříň a skládací půdní schody (poklop 120 × 70 cm, sklon asi 60°).\n</li><li>\n<strong>2.07 Pokoj</strong> (14,5 m², 2 okna do ulice).\n</li><li>\n<strong>2.02 Ložnice</strong> (14,7 m², 2 okna do ulice), <strong>2.03 Předsíň ložnice</strong> (6,6 m²), <strong>2.04 Šatna</strong> (6,4 m², šatna typu walk-in).\n</li><li>\n<strong>Z předsíně 2.03</strong> se stávajícím otvorem v podélné zdi (x 8,56–9,42, dnes 1,92 m vysoký → zvýšit na 2,10) jde do zadní chodby 2.10 ke koupelně 1, pracovně a prádelně.\n</li><li>\n<strong>Okna do ulice v 2.NP jsou zvětšená:</strong> šířka 0,90 m a osy zůstávají, parapet je 0,50 m nad podlahou, nadpraží +5,05 (pod římsou). Vychází 0,90 × 1,52 m místo 0,90 × 0,70 m, tedy víc než dvakrát víc světla. <strong>Ověřit na stavebním úřadě</strong> (změna uliční fasády).\n</li></ul>\n<h3>2.NP – zadní trakt (vikýře, 2,4–2,8 m)</h3>\n<ul><li>\n<strong>Dvě koupelny, obě na jedné stoupačce</strong> nad stávajícím WC v 1.NP (instalační stěna x 10,80):\n<ul><li>\n<strong>2.11 Koupelna 1</strong> (9,3 m², okno do dvora): vana, sprchový kout, 2 umyvadla, WC; u ložnicové části.\n</li><li>\n<strong>2.09 Koupelna 2</strong> (6,5 m², okno do dvora): sprcha, umyvadlo, WC; u dětských pokojů a hned u vstupu, takže slouží i hostům.\n<ul><li>\nOdpad vede v podlaze zadního traktu ke stejné stoupačce. Mezi stropem 1.NP (+2,68) a novou podlahou (+3,03) je dutina 0,35 m, takže rozvody se vejdou bez sekání a bez zásahu do přízemí.\n</li></ul>\n</li></ul>\n</li><li>\n<strong>2.12 Prádelna + technika</strong> (8,4 m², okno): pračka, sušička, vnitřní jednotka tepelného čerpadla se zásobníkem vody, rozvaděč a jednotka rekuperace. Sdílí instalační stěnu s koupelnou 1.\n</li><li>\n<strong>2.13 Pracovna</strong> (7,2 m², velké okno 1,60 × 1,50 do dvora), <strong>2.08 Pokoj</strong> (11,1 m², okno 2,35 × 1,50 do dvora).\n</li><li>\n<strong>2.10 Chodba</strong> (západ) a <strong>2.01 Schodiště</strong> s chodbou (východ) jsou u komína oddělené. Spojení vede přes obývák, takže rodiče mají klid.\n</li><li>\nVikýře jsou stejné jako ve V2/V3 (západ x 4,80–12,70, východ x 13,75–18,45, střecha 4°), okna jsou podle nových místností. Nad schodištěm z 1.NP je 1 střešní okno v pultové střeše.\n</li></ul>\n<h3>Půda (studená, nevytápěná)</h3>\n<ul><li>\n<strong>3.01 Půda – sklad</strong> (89 m²): přístup skládacími schody z haly 2.06. U poklopu je pochozí lávka z OSB, jinde je půda jen pro údržbu a sklad.\n</li><li>\n<strong>Zateplení je ve stropě nad 2.NP</strong> (asi 300 mm minerální vlny mezi a nad trámy, parozábrana pod ní). Střecha se jen opraví (krytina, laťování, pojistná fólie), nezatepluje se.\n</li><li>\n<strong>Rozvody rekuperace vedou v izolaci stropu na půdě</strong>, takže v bytě nejsou podhledy ani sekání.\n</li><li>\nPůdu je nutné větrat (větrací tašky, štíty).\n</li></ul>\n<h3>Proč je to levnější než V1–V3</h3>\n<ul><li>\nNezatepluje se šikmá střecha a není potřeba obytné podkroví: odpadá zateplení a obložení sklonů (asi 2× větší plocha než strop), parotěsná vrstva ve sklonu a vnitřní příčky v podkroví.\n</li><li>\nŽádná střešní okna kromě světlíku nad schodištěm (ve V3 jich bylo 9) a žádné schodiště do podkroví, jen skládací schody.\n</li><li>\nNebourá se do krovu: obývák není otevřený do krovu a vazné trámy zůstávají. Statika je jednodušší, stačí nový rovný strop.\n</li><li>\nVšechny mokré místnosti a kuchyň jsou u jedné stoupačky nad stávajícím WC a rozvody vedou v dutině podlahy zadního traktu.\n</li><li>\nVyužívá se stávající otvor v podélné zdi, schodiště z 1.NP je na stejném místě jako dřív a nové okno se nedělá ani do fasády. Vstupní dveře vzniknou z okna, bourá se jen parapet.\n</li><li>\nByt lze dělat najednou, bez zásahu do přízemí (kromě 1.04 a 1.10).\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Statika:</strong>\n<ul><li>\npřeklad nových dveří v podélné nosné zdi 1.NP (x 17,60–18,45) a 2.NP (x 17,45–18,30);\n</li><li>\nzvýšení stávajícího otvoru (x 8,56–9,42);\n</li><li>\nnové překlady zvětšených oken do ulice;\n</li><li>\nnové stropní trámy nad 2.NP (rozpětí asi 5,8 m mezi fasádou a podélnou zdí);\n</li><li>\nvýměna u otvoru schodiště;\n</li><li>\nnosnost podlahy zadního traktu pod koupelnou 1 (vana).\n</li></ul>\n</li><li>\n<strong>Dvě bytové jednotky:</strong> požární a akustické oddělení stropu nad 1.NP a schodiště. Pokud zůstane propojení s přízemím, jde o jeden byt a požadavky jsou mírnější.\n</li><li>\n<strong>Denní osvětlení obýváku</strong> (2 zvětšená okna do ulice). Případně se mezi obývák a halu dá prosklená příčka nebo prosklené dveře.\n</li><li>\n<strong>Úprava uliční fasády</strong> (nové vstupní dveře, vyšší okna) na stavebním úřadě.\n</li><li>\nSpodní líc střechy je odhad, zaměřit na místě. Výšky pod vikýři se po zateplení vikýřů sníží o 0,1–0,2 m.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V4_rekonstrukce.blend</code> (kolekce <code>V4_Rekonstrukce</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V4\\Prasklice_V4_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V4\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP, P04 půda;\n</li><li>\nR01 x = 12, R02 x = 8, R03 y = 9 (zadní trakt), R04 x = 18 (vstup, schodiště);\n</li><li>\nV01 uliční pohled, V02 dvorní pohled.\n</li></ul>\n</li><li>\n<strong>Pohledy:</strong> <code>bim\\varianty\\V4\\V4_pohled_*.png</code>.\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b15_varianta4.py</code> (model; parametry jsou nahoře ve skriptu);\n</li><li>\n<code>scripts\\b16_varianta4_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\n<code>scripts\\b17_varianta4_pohledy.py</code> (pohledy);\n</li><li>\npak <code>17_export_vykresy.py … V4</code> (PDF).\n</li></ul>\n</li></ul>\n<h3>Krov (změřeno ve skenu 25. 11. 2026)</h3>\n<ul><li>\n<strong>Všechny vazné trámy</strong> (x ≈ 4,0 / 8,1 / 12,1 / 16,0 / 19,9) zůstávají a nesou i rovný strop. V podhledu +5,53 je pro ně drážka, trám je pod podhledem vidět 8 cm a pod ním zbývá 2,42 m. Plné vazby se nemění, a to je i z hlediska statiky nejjednodušší.\n</li><li>\n<strong>Zadní trakt:</strong> původní vaznice (+4,64) se sloupky by byla jen 1,61 m nad podlahou a sloupky by stály v koupelně 1 a v prádelně, proto se ruší. Pod čelem každého vikýře (y ≈ 7,05) je nová <strong>výměna</strong>.\n</li></ul>",
   "rendery": {
    "ulice": "img/V4/ulice.webp",
    "dvur": "img/V4/dvur.webp",
    "rez_1np": "img/V4/rez_1np.webp",
    "rez_2np": "img/V4/rez_2np.webp",
    "rez_podkrovi": "img/V4/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – návrh (nový vstup, schodiště)",
      "src": "img/V4/vykres_P02.webp",
      "pdf": "pdf/V4/V4_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V4/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Vstup do bytu",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Schodiště",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh (řez v +4,00)",
      "src": "img/V4/vykres_P03.webp",
      "pdf": "pdf/V4/V4_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V4/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Místnost nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 2.62,
       "z": 2.6,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Schodiště",
       "st": "NP2",
       "a": 11.76,
       "h": 2.77,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Ložnice",
       "st": "NP2",
       "a": 14.74,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Předsíň ložnice",
       "st": "NP2",
       "a": 6.63,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Šatna",
       "st": "NP2",
       "a": 6.35,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývací pokoj + kuchyň",
       "st": "NP2",
       "a": 31.56,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Hala",
       "st": "NP2",
       "a": 12.2,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.51,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.08",
       "n": "Pokoj",
       "st": "NP2",
       "a": 11.13,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.09",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 6.5,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.10",
       "n": "Chodba",
       "st": "NP2",
       "a": 9.7,
       "h": 2.77,
       "z": 3.03
      },
      {
       "c": "2.11",
       "n": "Koupelna 1",
       "st": "NP2",
       "a": 9.26,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.12",
       "n": "Prádelna + technika",
       "st": "NP2",
       "a": 8.44,
       "h": 2.54,
       "z": 3.03
      },
      {
       "c": "2.13",
       "n": "Pracovna",
       "st": "NP2",
       "a": 7.19,
       "h": 2.54,
       "z": 3.03
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys půdy – studená půda (řez v +6,50)",
      "src": "img/V4/vykres_P04.webp",
      "pdf": "pdf/V4/V4_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V4/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Půda – sklad",
       "st": "PUDA",
       "a": 88.99,
       "h": 2.31,
       "z": 5.99,
       "mimo": "Studená nevytápěná půda (jen sklad, skládací schody) – není obytná plocha."
      }
     ]
    }
   ]
  },
  {
   "id": "V5",
   "nazev": "Varianta 5 – Klára",
   "kratky": "V5 Klára",
   "typ": "studie",
   "datum": "25. 11. 2026",
   "shrnuti": "Podle výkresu od Kláry: patro bez stropu otevřené až do krovu, obývák s kuchyní přes 50 m² a dva pokoje s pracovnou do ulice. V zadním traktu pod pultovou střechou jsou pokoje se střešními okny, koupelna, technická místnost a schodiště z přízemí.",
   "body": [
    "Hliněný strop se bourá, hlavní trakt je otevřený do krovu (u fasády asi 3,0 m, pod hřebenem 5,3 m).",
    "Do ulice: pokoj 12,6 m², pracovna 10,6 m², obývák 19,8 m² a kuchyně s jídelnou 30,6 m² (obývák s kuchyní jsou jeden prostor). Podél podélné zdi je chodba se skříněmi.",
    "Zadní trakt má podlahu na stávajícím stropě (+2,71), bez vikýřů. Jsou v něm 2 pokoje se 3 střešními okny, koupelna 11,2 m², technická místnost s WC a chodba se schodištěm z 1.NP.",
    "Pokoj nad průjezdem (24,4 m²) je ve výkresu jako ložnice. Dostane novou podlahu na úrovni 2.NP a dveře z chodby.",
    "K ověření: statika krovu po odstranění stropu, rozdíl podlah 0,32 m mezi trakty, nízký zadní trakt (u zadní stěny asi 1,2 m), světlo v obýváku.",
    "Krov: vazné trámy zůstávají v otevřeném prostoru 2,42 m nad podlahou. Zadní vaznice zůstává (1,93 m nad podlahou, v nízkém pásu u zadní stěny), její sloupky jsou přesunuté do příček."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – schodiště do patra",
     "src": "img/V5/vykres_P02.webp",
     "pdf": "pdf/V5/V5_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh Klára (řez v +4,00)",
     "src": "img/V5/vykres_P03.webp",
     "pdf": "pdf/V5/V5_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 12,00 – obývák, koupelna",
     "src": "img/V5/vykres_R01.webp",
     "pdf": "pdf/V5/V5_R01_Pricny_rez_x_12_0_obyvak_koupelna.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 6,50 – pokoje do krovu, pokoj v zadním traktu",
     "src": "img/V5/vykres_R02.webp",
     "pdf": "pdf/V5/V5_R02_Pricny_rez_x_6_5_pokoj_2_01_pokoj_2_07.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 9,00 – zadní trakt",
     "src": "img/V5/vykres_R03.webp",
     "pdf": "pdf/V5/V5_R03_Podelny_rez_y_9_0_zadni_trakt.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 18,00 – kuchyně, schodiště",
     "src": "img/V5/vykres_R04.webp",
     "pdf": "pdf/V5/V5_R04_Pricny_rez_x_18_0_kuchyne_schodiste.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/V5/vykres_V01.webp",
     "pdf": "pdf/V5/V5_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – střešní okna",
     "src": "img/V5/vykres_V02.webp",
     "pdf": "pdf/V5/V5_V02_Pohled_dvorni_sever_stresni_okna.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V5/pohled_1.webp",
     "nazev": "Kuchyně a obývák otevřené do krovu"
    },
    {
     "src": "img/V5/pohled_2.webp",
     "nazev": "Pokoj 2.07 v zadním traktu se střešními okny"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Pokoj D",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Zadní trakt 5 + schodiště",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.27,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 12.62,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Pracovna",
     "st": "NP2",
     "a": 10.59,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.10",
     "n": "Chodba",
     "st": "NP2",
     "a": 10.42,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.11",
     "n": "Obývací pokoj",
     "st": "NP2",
     "a": 19.77,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.12",
     "n": "Kuchyně s jídelnou",
     "st": "NP2",
     "a": 30.57,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.37,
     "h": 3.09,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Pokoj (průchozí)",
     "st": "NP2",
     "a": 7.36,
     "h": 3.09,
     "z": 2.71
    },
    {
     "c": "2.06",
     "n": "Koupelna",
     "st": "NP2",
     "a": 11.25,
     "h": 3.09,
     "z": 2.71
    },
    {
     "c": "2.02",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 14.65,
     "h": 3.09,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "WC",
     "st": "NP2",
     "a": 2.38,
     "h": 3.09,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Chodba",
     "st": "NP2",
     "a": 14.71,
     "h": 3.09,
     "z": 2.71
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 5 „Klára“ (studie): patro otevřené do krovu, zadní trakt s pokoji pod pultovou střechou</h2>\n<p>Model je podle výkresu *Studie_RD Prasklice 261125 DRAFT.pdf*: půdorys 2.NP a řez schodištěm.</p>\n<ul><li>\nKóty výkresu jsou převedené do souřadnic modelu: x modelu = x výkresu − 1,28 m. Posun je ověřený na šesti oknech 2.NP do ulice, odchylka je do 2 cm.\n</li><li>\nVýšky se berou od podlahy přízemí (±0,000):\n<ul><li>\npodlaha 2.NP je +3,03 (ve výkresu +3,050);\n</li><li>\npodlaha zadního traktu je +2,71.\n</li></ul>\n</li></ul>\n<h3>Myšlenka</h3>\n<ul><li>\n<strong>Hliněný strop nad 2.NP se bourá.</strong> Celý hlavní trakt je otevřený až do krovu: u fasády je asi 3,0 m, pod hřebenem 5,3 m. Podkroví ani půda tu nejsou.\n</li><li>\n<strong>Uliční strana od západu:</strong>\n<ul><li>\npokoj nad průjezdem;\n</li><li>\npokoj 2.01;\n</li><li>\npracovna 2.04;\n</li><li>\nobývák 2.11 a kuchyně s jídelnou 2.12, které tvoří jeden otevřený prostor přes 50 m².\n</li></ul>\n</li><li>\n<strong>Podél podélné zdi</strong> vede chodba 2.10 s vestavěnými skříněmi. Pokoj nad průjezdem dostane novou podlahu na úrovni 2.NP a dveře z chodby v příčné zdi.\n</li><li>\n<strong>Zadní trakt</strong> má podlahu na stávajícím stropě přízemí (+2,71). Střecha zůstává stávající pultová, bez vikýřů, se třemi střešními okny. Od západu:\n<ul><li>\npokoj 2.07;\n</li><li>\nprůchozí pokoj 2.13;\n</li><li>\nkoupelna 2.06;\n</li><li>\ntechnická místnost 2.02 s WC 2.09;\n</li><li>\nchodba 2.08 se schodištěm z přízemí.\n</li></ul>\n</li></ul>\n<h3>Místnosti (čísla ve výkresu → v modelu)</h3>\n<table><thead><tr><th>Výkres</th><th>Model</th><th>Místnost</th><th>Plocha model</th><th>Plocha výkres</th></tr></thead><tbody><tr><td>103</td><td>N.01</td><td>Pokoj nad průjezdem</td><td>24,4 m² (mimo součty)</td><td>24,80 m²</td></tr><tr><td>101</td><td>2.01</td><td>Pokoj</td><td>12,6 m²</td><td>12,51 m²</td></tr><tr><td>101 (2×)</td><td>2.04</td><td>Pracovna</td><td>10,6 m²</td><td>10,66 m²</td></tr><tr><td>110</td><td>2.10</td><td>Chodba</td><td>10,4 m²</td><td>10,89 m²</td></tr><tr><td>111</td><td>2.11</td><td>Obývací pokoj</td><td>19,8 m²</td><td>23,16 m²</td></tr><tr><td>112</td><td>2.12</td><td>Kuchyně s jídelnou</td><td>30,6 m²</td><td>30,75 m²</td></tr><tr><td>107</td><td>2.07</td><td>Pokoj</td><td>14,4 m²</td><td>15,49 m²</td></tr><tr><td>113</td><td>2.13</td><td>Pokoj (průchozí)</td><td>7,4 m²</td><td>7,77 m²</td></tr><tr><td>106</td><td>2.06</td><td>Koupelna</td><td>11,2 m²</td><td>11,64 m²</td></tr><tr><td>102</td><td>2.02</td><td>Technická místnost</td><td>14,7 m²</td><td>15,87 m²</td></tr><tr><td>109</td><td>2.09</td><td>WC</td><td>2,4 m²</td><td>2,05 m²</td></tr><tr><td>108</td><td>2.08</td><td>Chodba (se schodištěm)</td><td>14,7 m²</td><td>5,89 m²</td></tr></tbody></table>\n<p><strong>2.NP bez pokoje nad průjezdem má 148,7 m².</strong></p>\n<ul><li>\nPokoj nad průjezdem je ve výkresu jako ložnice. Na webu se ale do součtů nepočítá, protože bude vyžadovat samostatné řešení.\n</li><li>\nRozdíly ploch proti výkresu:\n<ul><li>\nobývák: ve výkresu je k němu přičtená část prostoru u chodby;\n</li><li>\nchodba 2.08: v modelu je v ní započtená i plocha schodiště.\n</li></ul>\n</li></ul>\n<h3>Hlavní trakt (+3,03, do krovu)</h3>\n<ul><li>\nPříčky 120 mm vedou až pod střechu:\n<ul><li>\npokoj | chodba v y = 4,53;\n</li><li>\npokoj | pracovna v x = 7,69;\n</li><li>\npracovna | obývák v x = 10,45.\n</li></ul>\n</li><li>\nDveře 0,80 × 2,10 vedou z chodby do pokoje, do pracovny a do pokoje nad průjezdem.\n</li><li>\nObývák a kuchyně nejsou ničím oddělené. Kuchyňská linka je podél východního štítu, uprostřed je ostrůvek a jídelní stůl.\n</li><li>\nOkna do ulice zůstávají stávající (7 × 0,90 × 0,70).\n</li><li>\nDo zadního traktu vedou z hlavního traktu tři průchody v podélné zdi:\n<ul><li>\nstávající otvor rozšířený na 1,00 × 2,10 (x 8,55–9,55) do pokoje 2.13;\n</li><li>\nnové dveře 0,90 × 2,10 z kuchyně do technické místnosti (x 13,65–14,55);\n</li><li>\nnové dveře 0,90 × 2,10 z kuchyně na chodbu se schodištěm (x 17,10–18,00).\n</li></ul>\n</li></ul>\n<h3>Zadní trakt (+2,71, pod pultovou střechou)</h3>\n<ul><li>\nPod střechou je u podélné zdi světlá výška asi 3,1 m. Výška 2,30 m končí zhruba 1,7 m od podélné zdi (y ≈ 8,5), u zadní stěny zbývá jen asi 1,2 m. Výkres má čáru „Výška 2 300“ na stejném místě.\n</li><li>\nPříčky leží zhruba nad stěnami přízemí. Mezi technickou místností a chodbou je zeď 0,30 m v ose stávající zdi.\n</li><li>\n<strong>Koupelna 2.06:</strong> vana, sprchový kout, 2 umyvadla (nebo umyvadlo a pračka) a WC. Vchází se do ní z průchozího pokoje 2.13.\n</li><li>\n<strong>Technická místnost 2.02:</strong> vchází se do ní z kuchyně. V jejím rohu je WC 2.09, do kterého se chodí z chodby 2.08.\n</li><li>\n<strong>Pokoj 2.07</strong> má 2 střešní okna a vchází se do něj z pokoje 2.13. <strong>Pokoj 2.13</strong> má 1 střešní okno a je průchozí: vede přes něj cesta do pokoje 2.07 i do koupelny.\n</li><li>\n<strong>Schodiště z přízemí:</strong>\n<ul><li>\nje v místnosti 1.10, podél východní stěny, výstup je u podélné zdi;\n</li><li>\nv modelu je přímé, 16 stupňů × 169 mm, šířka 0,95 m;\n</li><li>\nve výkresu má u paty kosé stupně (zatáčí od západu). U paty v modelu zbývá jen 0,64 m, což kosé stupně z výkresu řeší.\n</li></ul>\n</li></ul>\n<h3>Co výkres neřeší / doplněno v modelu</h3>\n<ul><li>\n<strong>Rozdíl podlah 0,32 m</strong> mezi hlavním a zadním traktem. V modelu je za každým průchodem jeden mezistupeň (2 × 160 mm). Jiná možnost je podlahu zadního traktu zvednout, ale tím se ještě sníží už tak nízký prostor pod pultovou střechou.\n</li><li>\n<strong>Podlaha v pokoji nad průjezdem.</strong> Šrafa ve výkresu je v modelu chápaná jako nová podlaha zvednutá z +2,60 na +3,03.\n</li><li>\n<strong>Zateplení střechy.</strong> Hlavní trakt je otevřený do krovu, takže se musí zateplit celá šikmá střecha (mezi a pod krokvemi) a podobně i pultová střecha nad zadním traktem. V modelu není zateplení zakreslené.\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Statika:</strong>\n<ul><li>\nbourání hliněného stropu: vazné trámy krovu leží podle skenu nad ním a zůstávají (část Krov níže), statik ale musí potvrdit, že trámy stropu nemají i nosnou funkci;\n</li><li>\nnové dveře a rozšíření otvoru v podélné zdi;\n</li><li>\nnosnost stávajícího stropu zadního traktu pod koupelnou s vanou.\n</li></ul>\n</li><li>\n<strong>Využitelnost zadního traktu.</strong> U zadní stěny je výška jen asi 1,2 m, a tím se výrazně zmenšuje plocha, kde se dá pohodlně stát.\n</li><li>\n<strong>Průchozí pokoj 2.13.</strong> Vede se přes něj do koupelny i do pokoje 2.07. Hodí se spíš jako šatna nebo předsíň než jako samostatný pokoj.\n</li><li>\n<strong>Koupelna a technická místnost bez okna.</strong> Potřebují nucené větrání, případně střešní okno.\n</li><li>\n<strong>Denní osvětlení obýváku a kuchyně.</strong> Mají jen stávající malá okna do ulice (0,90 × 0,70), velký prostor do krovu by potřeboval střešní okna i v hlavní střeše.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Zdroj:</strong> výkres <code>Studie_RD Prasklice 261125 DRAFT.pdf</code> (Klára, 25. 11. 2026).\n</li><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V5_rekonstrukce.blend</code> (kolekce <code>V5_Rekonstrukce</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V5\\Prasklice_V5_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V5\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP;\n</li><li>\nR01 x = 12, R02 x = 6,5, R03 y = 9 (zadní trakt), R04 x = 18 (kuchyně, schodiště);\n</li><li>\nV01 uliční pohled, V02 dvorní pohled.\n</li></ul>\n</li><li>\n<strong>Pohledy:</strong> <code>bim\\varianty\\V5\\V5_pohled_*.png</code>.\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b18_varianta5.py</code> (model, parametry jsou nahoře ve skriptu);\n</li><li>\n<code>scripts\\b19_varianta5_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\n<code>scripts\\b20_varianta5_pohledy.py</code> (pohledy);\n</li><li>\npak <code>17_export_vykresy.py … V5</code> (PDF).\n</li></ul>\n</li></ul>\n<h3>Krov (změřeno ve skenu 25. 11. 2026)</h3>\n<ul><li>\n<strong>Všechny vazné trámy</strong> (x ≈ 4,0 / 8,1 / 12,1 / 16,0 / 19,9) zůstávají a vedou otevřeným prostorem 2,42 m nad podlahou: přes pokoj nad průjezdem, pracovnu, chodbu, obývák a kuchyň. Krov se nemění.\n</li><li>\n<strong>Zadní vaznice</strong> (+4,64) zůstává, 1,93 m nad podlahou zadního traktu. Leží v nízkém pásu u zadní stěny, za hranicí výšky 2,30 m (y ≈ 8,5).\n<ul><li>\nSloupky se přesouvají ze středu místností do os příček 2.07 | 2.13, 2.13 | 2.06 a 2.06 | 2.02 (x ≈ 8,39 / 10,33 / 13,01).\n</li><li>\nVaznice se opírá i o zeď mezi technickou místností a chodbou.\n</li><li>\nRozpětí jsou tak kratší než dnes (nejvýš asi 4,1 m proti 6,4 m).\n</li></ul>\n</li></ul>",
   "rendery": {
    "ulice": "img/V5/ulice.webp",
    "dvur": "img/V5/dvur.webp",
    "rez_1np": "img/V5/rez_1np.webp",
    "rez_2np": "img/V5/rez_2np.webp",
    "rez_podkrovi": "img/V5/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – schodiště do patra",
      "src": "img/V5/vykres_P02.webp",
      "pdf": "pdf/V5/V5_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V5/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Pokoj D",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Zadní trakt 5 + schodiště",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh Klára (řez v +4,00)",
      "src": "img/V5/vykres_P03.webp",
      "pdf": "pdf/V5/V5_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V5/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.27,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 12.62,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Pracovna",
       "st": "NP2",
       "a": 10.59,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.10",
       "n": "Chodba",
       "st": "NP2",
       "a": 10.42,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.11",
       "n": "Obývací pokoj",
       "st": "NP2",
       "a": 19.77,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.12",
       "n": "Kuchyně s jídelnou",
       "st": "NP2",
       "a": 30.57,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.37,
       "h": 3.09,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Pokoj (průchozí)",
       "st": "NP2",
       "a": 7.36,
       "h": 3.09,
       "z": 2.71
      },
      {
       "c": "2.06",
       "n": "Koupelna",
       "st": "NP2",
       "a": 11.25,
       "h": 3.09,
       "z": 2.71
      },
      {
       "c": "2.02",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 14.65,
       "h": 3.09,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "WC",
       "st": "NP2",
       "a": 2.38,
       "h": 3.09,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Chodba",
       "st": "NP2",
       "a": 14.71,
       "h": 3.09,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys půdy (řez v +6,40)",
      "src": "img/stav/vykres_P04.webp",
      "pdf": "pdf/stav/P04_Pudorys_puda.pdf"
     },
     "zdedeno": true,
     "rez3d": "img/V5/rez_podkrovi.webp",
     "mistnosti": []
    }
   ]
  },
  {
   "id": "V6",
   "nazev": "Varianta 6",
   "kratky": "V6",
   "typ": "studie",
   "datum": "28. 11. 2026",
   "shrnuti": "Upravený návrh podle náčrtu: obývák s jídelnou a kuchyně s ostrůvkem otevřené do krovu, u severní zdi krb napojený na komín. Na západě 2 pokoje a široká chodba s vestavěnými skříněmi do stropu, nad nimi podkrovní pokoj s točitými schody. Na východě dlouhý špajz a hala se žebříkem na ochoz s knihovnou. Zadní trakt má nižší podlahu a vikýře, okna do ulice jsou větší.",
   "body": [
    "Hlavní trakt: 2 pokoje do ulice (9,5 a 11,4 m²), chodba 1,77 m široká s vestavěnými skříněmi do stropu podél podélné zdi, obývák s jídelnou 21,9 m² a kuchyně s ostrůvkem 16,7 m² do krovu (pod hřebenem 5,3 m), špajz 11,2 m² (4,5 m dlouhý) a vstupní hala.",
    "Krb u podélné zdi, komín je hned za zdí v technické místnosti.",
    "Do podkroví vedou točité schody (průměr 1,40, 13 × 209 mm) mezi chodbou a obývákem. Na ochoz s knihovnou nad špajzem vede žebřík z haly.",
    "Podkroví (+5,75): pokoj 3.01 nad západními pokoji, ochoz u schodů a ochoz s knihovnou.",
    "Okna 2.NP do ulice jsou zvětšená na 0,90 × 1,35 m (ve V4 0,90 × 1,52 m).",
    "Zadní trakt s nižší podlahou (+2,71) a vikýři (2,65–2,92 m): pokoj, šatna-špajzka, koupelna 11 m², technická místnost s komínem a WC, schodiště z 1.NP.",
    "Krov: vazné trámy zůstávají (nad obývákem 2,42 m nad podlahou, jinde v drážce podhledu). Zadní vaznice se ruší, pod čely vikýřů jsou výměny."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – schodiště do patra",
     "src": "img/V6/vykres_P02.webp",
     "pdf": "pdf/V6/V6_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
     "src": "img/V6/vykres_P03.webp",
     "pdf": "pdf/V6/V6_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
     "src": "img/V6/vykres_P04.webp",
     "pdf": "pdf/V6/V6_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 13,00 – krb, komín, technická m.",
     "src": "img/V6/vykres_R01.webp",
     "pdf": "pdf/V6/V6_R01_Pricny_rez_x_13_0_krb_komin_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 10,00 – točité schody, šatna",
     "src": "img/V6/vykres_R02.webp",
     "pdf": "pdf/V6/V6_R02_Pricny_rez_x_10_0_tocite_schody_satna.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 3,60 – podkroví, ochozy, obývák do krovu",
     "src": "img/V6/vykres_R03.webp",
     "pdf": "pdf/V6/V6_R03_Podelny_rez_y_3_6_podkrovi_ochozy.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 18,90 – hala, žebřík, schodiště z 1.NP",
     "src": "img/V6/vykres_R04.webp",
     "pdf": "pdf/V6/V6_R04_Pricny_rez_x_18_9_hala_zebrik_schodiste.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/V6/vykres_V01.webp",
     "pdf": "pdf/V6/V6_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – vikýře",
     "src": "img/V6/vykres_V02.webp",
     "pdf": "pdf/V6/V6_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V6/pohled_1.webp",
     "nazev": "Vizualizace: od jídelního stolu přes obývák s krbem ke kuchyni s ostrůvkem"
    },
    {
     "src": "img/V6/pohled_2.webp",
     "nazev": "Vizualizace: od ostrůvku k jídelně, krbu a točitým schodům"
    },
    {
     "src": "img/V6/pohled_3.webp",
     "nazev": "Vizualizace: krb u severní zdi, pohovka a točité schody"
    },
    {
     "src": "img/V6/pohled_4.webp",
     "nazev": "Vizualizace: z ochozu u schodů dolů na kuchyni a k ochozu s knihovnou"
    },
    {
     "src": "img/V6/pohled_5.webp",
     "nazev": "Vizualizace: z ochozu s knihovnou přes obývák k točitým schodům"
    },
    {
     "src": "img/V6/pohled_6.webp",
     "nazev": "Vizualizace: pokoj 2.01 do ulice"
    },
    {
     "src": "img/V6/pohled_7.webp",
     "nazev": "Vizualizace: pokoj 2.02 – postel podél stěny, dveře do chodby"
    },
    {
     "src": "img/V6/pohled_8.webp",
     "nazev": "Vizualizace: pokoj 2.02 – pracovní kout s regálem u okna"
    },
    {
     "src": "img/V6/pohled_9.webp",
     "nazev": "Vizualizace: rozšířená chodba 2.04 s vestavěnými skříněmi do stropu"
    },
    {
     "src": "img/V6/pohled_10.webp",
     "nazev": "Vizualizace: pokoj 2.09 v zadním traktu s okny ve vikýři"
    },
    {
     "src": "img/V6/pohled_11.webp",
     "nazev": "Vizualizace: koupelna 2.11 pod vikýřem"
    },
    {
     "src": "img/V6/pohled_12.webp",
     "nazev": "Vizualizace: pokoj 3.01 v podkroví"
    },
    {
     "src": "img/V6/pohled_13.webp",
     "nazev": "Vizualizace: knihovna na ochozu 3.03 u štítu"
    },
    {
     "src": "img/V6/pohled_14.webp",
     "nazev": "Vizualizace: dům ze dvora s vikýři nad zadním traktem"
    },
    {
     "src": "img/V6/pohled_15.webp",
     "nazev": "Vizualizace: dvorní strana domu z nadhledu"
    },
    {
     "src": "img/V6/pohled_16.webp",
     "nazev": "Obývák do krovu: krb, točité schody na ochoz, ostrůvek"
    },
    {
     "src": "img/V6/pohled_17.webp",
     "nazev": "Kuchyně s ostrůvkem, nad halou ochoz s knihovnou"
    },
    {
     "src": "img/V6/pohled_18.webp",
     "nazev": "Z ochozu u schodů přes obývák k ochozu s knihovnou"
    },
    {
     "src": "img/V6/pohled_19.webp",
     "nazev": "Pokoj 2.09 v zadním traktu s vikýřem"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Pokoj D",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Zadní trakt 5 + schodiště",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.27,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 9.47,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pokoj",
     "st": "NP2",
     "a": 11.42,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Točité schody",
     "st": "NP2",
     "a": 2.67,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Chodba",
     "st": "NP2",
     "a": 10.27,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývák s jídelnou",
     "st": "NP2",
     "a": 21.92,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Kuchyně s ostrůvkem",
     "st": "NP2",
     "a": 16.74,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Špajz",
     "st": "NP2",
     "a": 11.16,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.08",
     "n": "Vstupní hala",
     "st": "NP2",
     "a": 2.75,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.09",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.76,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Šatna – špajzka",
     "st": "NP2",
     "a": 6.67,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna",
     "st": "NP2",
     "a": 10.99,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 15.2,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "WC",
     "st": "NP2",
     "a": 2.38,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.14",
     "n": "Schodiště a vstup",
     "st": "NP2",
     "a": 14.71,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 26.61,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Ochoz se schody",
     "st": "PUDA",
     "a": 9.46,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz s knihovnou",
     "st": "PUDA",
     "a": 14.76,
     "h": 2.55,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 6 (studie): obývák s kuchyní do krovu, krb, točité schody do podkroví, ochoz s knihovnou, zadní trakt s vikýři, větší okna do ulice</h2>\n<p>Model vychází z náčrtu z 28. 11. 2026, který upravuje předchozí návrhy:</p>\n<ul><li>\ndispozice 2.NP je podle náčrtu;\n</li><li>\nnižší podlaha zadního traktu (+2,71) je převzatá z V5;\n</li><li>\nvikýře nad zadním traktem jsou převzaté z V3.\n</li></ul>\n<p>Výšky se berou od podlahy přízemí (±0,000):</p>\n<ul><li>\npodlaha 2.NP je +3,03;\n</li><li>\npodlaha zadního traktu je +2,71;\n</li><li>\npodlaha podkroví je +5,75 (nový strop, podhled +5,53, světlá výška místností 2,50 m).\n</li></ul>\n<p>V modelu je pro představu i nábytek. Ve výkresech je kreslený tence šedě.</p>\n<h3>Myšlenka</h3>\n<ul><li>\n<strong>Uprostřed patra je velký obytný prostor otevřený do krovu:</strong> obývák s jídelním stolem a kuchyně s ostrůvkem. Hliněný strop se tu bourá, pod hřebenem je 5,3 m.\n</li><li>\n<strong>U severní (podélné) zdi je krb.</strong> Komín je hned za zdí v technické místnosti, kouřovod tedy vede jen krátce přes zeď.\n</li><li>\n<strong>Na západě jsou 2 pokoje do ulice a chodba</strong> pod rovným stropem. Nad nimi je podkrovní pokoj, do kterého vedou točité schody na ochoz.\n</li><li>\n<strong>Na východě je dlouhý špajz a vstupní hala</strong> od schodiště z přízemí. Nad nimi je ochoz s knihovnou a vede na něj žebřík z haly.\n</li><li>\n<strong>Okna do ulice v 2.NP jsou zvětšená</strong> na 0,90 × 1,35 m, tedy o kus menší než ve V4 (0,90 × 1,52 m). Šířka a osy zůstávají, parapet je 0,60 m nad podlahou a nadpraží +4,98.\n</li><li>\n<strong>Zadní trakt má nižší podlahu a vikýře:</strong> pokoj, šatna-špajzka, koupelna, technická místnost s WC a schodiště z 1.NP.\n</li></ul>\n<h3>Příčky a zdi o patro níž</h3>\n<ul><li>\n<strong>Zadní trakt:</strong> příčky leží na zdech přízemí:\n<ul><li>\npokoj | šatna je u zdi Z1, hned vedle stávajícího otvoru;\n</li><li>\nšatna | koupelna je na Z2;\n</li><li>\nkoupelna | technická je na Z3, takže komín zůstává v technické místnosti;\n</li><li>\ntechnická | schodiště je na Z4.\n</li></ul>\n</li><li>\n<strong>Hlavní trakt:</strong>\n<ul><li>\nstěna mezi pokojem 2.02 a schody (x 9,07) stojí nad zdí pokojů A | B v přízemí;\n</li><li>\nstěna špajzu (x 17,30) je nad zdí chodba | pokoj D;\n</li><li>\npříčka mezi pokoji (x 6,95) je mezi okny, je lehká a na stropě přízemí.\n</li></ul>\n</li><li>\n<strong>Oproti náčrtu jsou stěny posunuté nejvýš o 0,3–0,7 m.</strong> Okna do ulice zůstávají beze změny.\n</li></ul>\n<h3>2.NP – hlavní trakt</h3>\n<ul><li>\n<strong>2.01 Pokoj</strong> (9,5 m², hloubka 3,94 m): manželská postel čelem k příčce u chodby, komoda pod oknem, křeslo. Skříně jsou v chodbě.\n</li><li>\n<strong>2.02 Pokoj</strong> (11,4 m²) má tvar L. Jižně od schodů sahá až k x = 10,42, těsně před okno obýváku. Postel je podél západní stěny, psací stůl u okna, regál s knihami a křeslo.\n</li><li>\n<strong>2.04 Chodba</strong> (10,3 m²) je rozšířená na 1,77 m. Podél podélné zdi jsou vestavěné skříně do stropu (hloubka 0,62 m, délka asi 4 m, 4 moduly s dvojími dvířky), průchod zůstává 1,15 m. Z chodby jsou:\n<ul><li>\ndveře do obou pokojů (2.01 u příčky mezi pokoji, 2.02 u stěny schodů);\n</li><li>\ndveře do pokoje nad průjezdem N.01, posunuté k příčce pokojů, aby je skříně neblokovaly;\n</li><li>\nstávající otvor do šatny v zadním traktu, zvýšený na 2,10 m.\n</li></ul>\n</li><li>\n<strong>Proč skříně v chodbě:</strong> pokoje jsou o 0,58 m mělčí, ale nepotřebují vlastní skříně. Úložný prostor je na jednom místě, ve tmavé části u podélné zdi, kde není okno.\n</li><li>\n<strong>2.03 Točité schody do podkroví</strong> (místo podle náčrtu, mezi chodbou a obývákem):\n<ul><li>\nprůměr 1,40 m (zabírají asi 1,5 × 1,5 m), 13 výšek po 209 mm, 12 stupňů po 27°;\n</li><li>\nstupeň na ochozu chůze je asi 21 cm, jsou tedy prudké, jako podkrovní schody;\n</li><li>\nnastupuje se z obýváku a výstup je k jihu na ochoz, kde je nad podlahou 2,5 m.\n</li></ul>\n</li><li>\n<strong>2.05 Obývák s jídelnou</strong> (21,9 m²) a <strong>2.06 Kuchyně s ostrůvkem</strong> (16,7 m²) tvoří jeden prostor do krovu:\n<ul><li>\nkuchyňská linka s vysokými skříňkami je podél stěny špajzu;\n</li><li>\nostrůvek 2,2 × 1,0 m s barovými židlemi;\n</li><li>\njídelní stůl pro 6 je u oken;\n</li><li>\npohovka je naproti krbu;\n</li><li>\npět střešních oken je v dvorní (severní) části střechy.\n</li></ul>\n</li><li>\n<strong>Krb:</strong> krbová vložka s kamenným obkladem u podélné zdi (x 12,45–13,55), kouřovod vede přes zeď do komína.\n</li><li>\n<strong>2.07 Špajz</strong> (11,2 m²) je dlouhý 4,5 m uvnitř (5 m od líce fasády). Má regály po obou stranách a dveře z haly.\n<ul><li>\nNa plných 5 m uvnitř by v hale zbylo jen 0,66 m na průchod.\n</li></ul>\n</li><li>\n<strong>2.08 Vstupní hala</strong> (2,8 m², pruh 1,1 m podél podélné zdi):\n<ul><li>\nsem se přichází od schodiště z přízemí dveřmi v podélné zdi;\n</li><li>\nu štítu je žebřík na ochoz s knihovnou (sklon 75°, poklop 0,60 × 0,70);\n</li><li>\nk obýváku a kuchyni je hala otevřená.\n</li></ul>\n</li></ul>\n<h3>2.NP – zadní trakt (+2,71, vikýře)</h3>\n<ul><li>\n<strong>Vikýře jsou jako ve V3:</strong> západní x 4,80–12,70, východní x 13,75–18,45, kolem komína zůstává mezera.\n<ul><li>\nDíky nižší podlaze je pod vikýřem 2,92 m u podélné zdi a 2,65 m u zadní stěny.\n</li></ul>\n</li><li>\n<strong>2.09 Pokoj</strong> (14,8 m²): 2 okna ve vikýři, postel, skříň, psací stůl.\n</li><li>\n<strong>2.10 Šatna-špajzka</strong> (6,7 m²): průchozí, regály po obou stranách. Vede se sem stávajícím otvorem z chodby a dál do pokoje a do koupelny.\n</li><li>\n<strong>2.11 Koupelna</strong> (11,0 m²): okno, vana, sprchový kout, 2 umyvadla, WC.\n</li><li>\n<strong>2.12 Technická místnost</strong> (15,2 m²):\n<ul><li>\nje v ní komín;\n</li><li>\nzásobník, vnitřní jednotka tepelného čerpadla, pračka, sušička a rekuperace;\n</li><li>\ndveře vedou z kuchyně.\n</li></ul>\n</li><li>\n<strong>2.13 WC</strong> (2,4 m²): v rohu technické místnosti, dveře z chodby u schodiště.\n</li><li>\n<strong>2.14 Schodiště a vstup</strong> (14,7 m²): schodiště z 1.NP jako ve V5 (16 × 169 mm), nad ním 1 střešní okno.\n</li><li>\n<strong>Rozdíl podlah 0,32 m mezi trakty</strong> je v každém průchodu vyřešený 2 stupni po 160 mm (jako ve V5).\n</li></ul>\n<h3>Podkroví (+5,75)</h3>\n<ul><li>\n<strong>3.01 Pokoj v podkroví</strong> (26,6 m², z toho výšku nad 2 m má jen pás asi 1,5 m u hřebene):\n<ul><li>\nje nad pokoji a chodbou;\n</li><li>\nvchází se do něj dveřmi z ochozu u výstupu schodů;\n</li><li>\nmá 2 střešní okna;\n</li><li>\npostel stojí čelem ke štítu pod hřebenem, komoda je u příčky vedle dveří.\n</li></ul>\n</li><li>\n<strong>3.02 Ochoz se schody</strong> (9,5 m²): výstup z točitých schodů, ke krovu obýváku zasklené zábradlí. Dveře do pokoje 3.01 jsou u hřebene.\n</li><li>\n<strong>3.03 Ochoz s knihovnou</strong> (14,8 m²): nad špajzem a halou, knihovna u štítu, křeslo, zábradlí do obýváku, 1 střešní okno.\n<ul><li>\nŽebřík ústí u podélné zdi, kde je nad poklopem jen asi 1,3 m. Na ochoz se tedy vylézá skrčeně a dál k hřebeni se dá stát.\n</li></ul>\n</li><li>\n<strong>Výška pod střechou nad podlahou podkroví:</strong>\n</li></ul>\n<table><thead><tr><th>Vzdálenost od fasády (y)</th><th>2,0</th><th>2,5</th><th>3,0</th><th>3,65 (hřeben)</th><th>4,5</th><th>5,0 m</th></tr></thead><tbody><tr><td>Výška</td><td>1,36</td><td>1,72</td><td>2,08</td><td>2,55</td><td>1,87</td><td>1,48 m</td></tr></tbody></table>\n<h3>Plochy</h3>\n<ul><li>\n<strong>2.NP bez pokoje nad průjezdem má 151,1 m²</strong>:\n<ul><li>\nhlavní trakt 86,4 m²;\n</li><li>\nzadní trakt 64,7 m².\n</li></ul>\n</li><li>\n<strong>Podkroví má 50,9 m²</strong> (podlahová plocha, velká část je nízká).\n</li><li>\n<strong>Pokoj nad průjezdem N.01</strong> (24,4 m²): nová podlaha na úrovni 2.NP a dveře z chodby jako ve V5. Do součtů se nepočítá.\n</li></ul>\n<h3>Co se proti náčrtu změnilo a proč</h3>\n<ul><li>\n<strong>Točité schody jsou kus od náčrtu.</strong> Střed je v x = 10,0, y = 4,3, zasahují asi 0,3 m do obýváku. Pokoj 2.02 kvůli tomu končí na jihu u y = 3,40 a pod schody sahá do L.\n</li><li>\n<strong>Špajz je o 0,15 m kratší než 5 m od fasády</strong>, aby v hale zbyl průchod 1,1 m.\n</li><li>\n<strong>Dveře do technické místnosti jsou o kus dál na východ</strong> (x 14,10–15,00), aby u krbu zůstalo místo.\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Statika:</strong>\n<ul><li>\nčástečné bourání hliněného stropu;\n</li><li>\nnový strop nad pokoji a nad špajzem/halou (vazné trámy zůstávají v drážce podhledu, nad obývákem jsou 2,42 m nad podlahou);\n</li><li>\nvikýře (zadní vaznice se ruší, pod čely vikýřů jsou výměny);\n</li><li>\nzvýšení stávajícího otvoru a nové dveře v podélné zdi.\n</li></ul>\n</li><li>\n<strong>Krb:</strong> zda má komín volný průduch pro krb (krb potřebuje samostatný průduch), jaký je jeho stav a průřez, revize kominíkem. Případně komínová vložka.\n</li><li>\n<strong>Vikýře:</strong> souhlas stavebního úřadu se změnou dvorní střechy.\n</li><li>\n<strong>Zateplení:</strong> šikmá střecha nad obývákem a podkrovím a vikýře.\n</li><li>\n<strong>Podkroví:</strong>\n<ul><li>\ntočité schody 13 × 209 mm a žebřík jsou přístup jen do podkroví a na ochoz, ne hlavní schodiště;\n</li><li>\nvýška ve dveřích do pokoje 3.01 je asi 1,80 m.\n</li></ul>\n</li><li>\n<strong>Zvětšená okna do ulice:</strong> souhlas stavebního úřadu se změnou uliční fasády.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V6_rekonstrukce.blend</code> (kolekce <code>V6_Rekonstrukce</code>, nábytek v podkolekci <code>V6_Nabytek</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V6\\Prasklice_V6_rekonstrukce.ifc</code> (nábytek jako IfcFurniture).\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V6\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP s nábytkem, P04 podkroví;\n</li><li>\nR01 x = 13 (krb, komín), R02 x = 10 (točité schody, šatna), R03 y = 3,6 (podkroví, ochozy), R04 x = 18,9 (hala, žebřík);\n</li><li>\nV01 uliční pohled, V02 dvorní pohled s vikýři.\n</li></ul>\n</li><li>\n<strong>Pohledy:</strong> <code>bim\\varianty\\V6\\V6_pohled_*.png</code>.\n</li><li>\n<strong>Vizualizace (Cycles):</strong> <code>bim\\varianty\\V6\\V6_vizualizace_*.png</code>: kuchyně s obývákem zespodu a z obou ochozů, pokoje 2.01, 2.02 (2 záběry), 2.09 a 3.01, chodba s vestavěnými skříněmi, koupelna, knihovna na ochozu a 2 pohledy ze dvora na vikýře.\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b21_varianta6.py</code> (model);\n</li><li>\n<code>scripts\\b22_varianta6_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\n<code>scripts\\b23_varianta6_pohledy.py</code> (pohledy);\n</li><li>\n<code>scripts\\b24_varianta6_vizualizace.py</code> (vizualizace, <code>-- test</code> / <code>-- final</code>);\n</li><li>\npak <code>17_export_vykresy.py … V6</code> (PDF).\n</li></ul>\n</li></ul>",
   "rendery": {
    "ulice": "img/V6/ulice.webp",
    "dvur": "img/V6/dvur.webp",
    "rez_1np": "img/V6/rez_1np.webp",
    "rez_2np": "img/V6/rez_2np.webp",
    "rez_podkrovi": "img/V6/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – schodiště do patra",
      "src": "img/V6/vykres_P02.webp",
      "pdf": "pdf/V6/V6_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V6/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Pokoj D",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Zadní trakt 5 + schodiště",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
      "src": "img/V6/vykres_P03.webp",
      "pdf": "pdf/V6/V6_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V6/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.27,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 9.47,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pokoj",
       "st": "NP2",
       "a": 11.42,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Točité schody",
       "st": "NP2",
       "a": 2.67,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Chodba",
       "st": "NP2",
       "a": 10.27,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývák s jídelnou",
       "st": "NP2",
       "a": 21.92,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Kuchyně s ostrůvkem",
       "st": "NP2",
       "a": 16.74,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Špajz",
       "st": "NP2",
       "a": 11.16,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.08",
       "n": "Vstupní hala",
       "st": "NP2",
       "a": 2.75,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.09",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.76,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Šatna – špajzka",
       "st": "NP2",
       "a": 6.67,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna",
       "st": "NP2",
       "a": 10.99,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 15.2,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "WC",
       "st": "NP2",
       "a": 2.38,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.14",
       "n": "Schodiště a vstup",
       "st": "NP2",
       "a": 14.71,
       "h": 2.91,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
      "src": "img/V6/vykres_P04.webp",
      "pdf": "pdf/V6/V6_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V6/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 26.61,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Ochoz se schody",
       "st": "PUDA",
       "a": 9.46,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz s knihovnou",
       "st": "PUDA",
       "a": 14.76,
       "h": 2.55,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V7",
   "nazev": "Varianta 7",
   "kratky": "V7",
   "typ": "studie",
   "datum": "29. 11. 2026",
   "shrnuti": "Úprava V6: bez špajzu a haly, kuchyně s ostrůvkem jde až k východnímu štítu a ze schodiště se vchází rovnou do ní. Pokoje do ulice jsou o 2,2 m větší, točité schody a krb se posunuly s nimi. V podkroví jsou 2 pokoje za sebou (průchozí a za ním pokoj u štítu) a ochoz u schodů s knihovnou do stropu a 2 křesly. Z WC je druhá koupelna.",
   "body": [
    "Hlavní trakt: pokoje do ulice 16,8 m² (2 okna) a 12,7 m² (1 okno), ve V6 9,5 a 11,4 m². Příčky jsou mezi okny, proto +2,18 m místo +2,5 m.",
    "Obývák s jídelnou 23,2 m² a kuchyně s ostrůvkem 17,6 m² až ke štítu, obojí otevřené do krovu. Linka je podél štítu, lednice a vysoké skříně u vstupu ze schodiště.",
    "Krb je u komína hned za točitými schody, pod okrajem ochozu. Kouřovod vede šikmo přes zeď do komína.",
    "Podkroví (+5,75): průchozí pokoj 3.02 (18,6 m²), za ním pokoj 3.01 u štítu (20,1 m²) a ochoz 3.03 (17,4 m²). Na ochozu je knihovna na míru do stropu podle šikminy a 2 křesla pod hřebenem.",
    "Zadní trakt (+2,71, vikýře): pokoj, šatna, koupelna, menší technická místnost 11,8 m² a koupelna 2 (5,6 m²). Do obou posledních se vchází ze schodiště.",
    "Krov: vazný trám č. 3 křižuje otvor točitých schodů, nahrazuje ho ocelové táhlo (+7,80)."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Pudorys 1NP",
     "src": "img/V7/vykres_P02.webp",
     "pdf": "pdf/V7/V7_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Pudorys 2NP",
     "src": "img/V7/vykres_P03.webp",
     "pdf": "pdf/V7/V7_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Pudorys podkrovi",
     "src": "img/V7/vykres_P04.webp",
     "pdf": "pdf/V7/V7_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Pricny rez x 13 4 krb komin technicka",
     "src": "img/V7/vykres_R01.webp",
     "pdf": "pdf/V7/V7_R01_Pricny_rez_x_13_4_krb_komin_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Pricny rez x 12 2 tocite schody knihovna koupelna",
     "src": "img/V7/vykres_R02.webp",
     "pdf": "pdf/V7/V7_R02_Pricny_rez_x_12_2_tocite_schody_knihovna_koupelna.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podelny rez y 3 6 podkrovi ochoz s knihovnou",
     "src": "img/V7/vykres_R03.webp",
     "pdf": "pdf/V7/V7_R03_Podelny_rez_y_3_6_podkrovi_ochoz_s_knihovnou.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Pricny rez x 18 9 kuchyne vstup schodiste",
     "src": "img/V7/vykres_R04.webp",
     "pdf": "pdf/V7/V7_R04_Pricny_rez_x_18_9_kuchyne_vstup_schodiste.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled ulicni jih",
     "src": "img/V7/vykres_V01.webp",
     "pdf": "pdf/V7/V7_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorni sever vikyre",
     "src": "img/V7/vykres_V02.webp",
     "pdf": "pdf/V7/V7_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V7/pohled_1.webp",
     "nazev": "Vizualizace: od jídelního stolu ke kuchyni s ostrůvkem u štítu"
    },
    {
     "src": "img/V7/pohled_2.webp",
     "nazev": "Vizualizace: z kuchyně na obývák, krb, točité schody a ochoz"
    },
    {
     "src": "img/V7/pohled_3.webp",
     "nazev": "Vizualizace: pohovka, krb pod ochozem a točité schody"
    },
    {
     "src": "img/V7/pohled_4.webp",
     "nazev": "Vizualizace: od vstupu ze schodiště do kuchyně a obýváku"
    },
    {
     "src": "img/V7/pohled_5.webp",
     "nazev": "Vizualizace: z ochozu dolů do kuchyně"
    },
    {
     "src": "img/V7/pohled_6.webp",
     "nazev": "Vizualizace: ochoz 3.03 s knihovnou na míru do stropu"
    },
    {
     "src": "img/V7/pohled_7.webp",
     "nazev": "Vizualizace: 2 křesla pod hřebenem na ochozu"
    },
    {
     "src": "img/V7/pohled_8.webp",
     "nazev": "Vizualizace: průchozí pokoj 3.02, za ním pokoj 3.01"
    },
    {
     "src": "img/V7/pohled_9.webp",
     "nazev": "Vizualizace: pokoj 3.01 u západního štítu"
    },
    {
     "src": "img/V7/pohled_10.webp",
     "nazev": "Vizualizace: pokoj 2.01 do ulice (16,8 m²)"
    },
    {
     "src": "img/V7/pohled_11.webp",
     "nazev": "Vizualizace: pokoj 2.02 do ulice (12,7 m²)"
    },
    {
     "src": "img/V7/pohled_12.webp",
     "nazev": "Vizualizace: chodba s vestavěnými skříněmi"
    },
    {
     "src": "img/V7/pohled_13.webp",
     "nazev": "Vizualizace: pokoj 2.07 v zadním traktu s vikýřem"
    },
    {
     "src": "img/V7/pohled_14.webp",
     "nazev": "Vizualizace: koupelna 2.09"
    },
    {
     "src": "img/V7/pohled_15.webp",
     "nazev": "Vizualizace: koupelna 2 (2.11) ze zvětšeného WC"
    },
    {
     "src": "img/V7/pohled_16.webp",
     "nazev": "Vizualizace: ze dvora na vikýře"
    },
    {
     "src": "img/V7/pohled_17.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    },
    {
     "src": "img/V7/pohled_18.webp",
     "nazev": "Obývák do krovu: ochoz s knihovnou, točité schody, krb pod ochozem"
    },
    {
     "src": "img/V7/pohled_19.webp",
     "nazev": "Od obýváku ke kuchyni s ostrůvkem u štítu"
    },
    {
     "src": "img/V7/pohled_20.webp",
     "nazev": "Ze schodiště z 1.NP rovnou do kuchyně"
    },
    {
     "src": "img/V7/pohled_21.webp",
     "nazev": "Ochoz 3.03: 2 křesla pod hřebenem a knihovna do stropu u dveří do průchozího pokoje"
    },
    {
     "src": "img/V7/pohled_22.webp",
     "nazev": "Z ochozu dolů na obývák a kuchyni"
    },
    {
     "src": "img/V7/pohled_23.webp",
     "nazev": "Průchozí pokoj 3.02, za ním pokoj 3.01"
    },
    {
     "src": "img/V7/pohled_24.webp",
     "nazev": "Pokoj 3.01 u západního štítu"
    },
    {
     "src": "img/V7/pohled_25.webp",
     "nazev": "Pokoj 2.01 do ulice (2 okna)"
    },
    {
     "src": "img/V7/pohled_26.webp",
     "nazev": "Pokoj 2.02 do ulice"
    },
    {
     "src": "img/V7/pohled_27.webp",
     "nazev": "Chodba s vestavěnými skříněmi"
    },
    {
     "src": "img/V7/pohled_28.webp",
     "nazev": "Pokoj 2.07 v zadním traktu s vikýřem"
    },
    {
     "src": "img/V7/pohled_29.webp",
     "nazev": "Koupelna 2 (ze zvětšeného WC)"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Pokoj D",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Zadní trakt 5 + schodiště",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.27,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 16.76,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pokoj",
     "st": "NP2",
     "a": 12.74,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Točité schody",
     "st": "NP2",
     "a": 2.64,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Chodba",
     "st": "NP2",
     "a": 14.06,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývák s jídelnou",
     "st": "NP2",
     "a": 23.15,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Kuchyně s ostrůvkem",
     "st": "NP2",
     "a": 17.64,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.76,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Šatna – špajzka",
     "st": "NP2",
     "a": 6.67,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 10.99,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 11.81,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.56,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Schodiště a vstup",
     "st": "NP2",
     "a": 14.71,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 20.1,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Průchozí pokoj",
     "st": "PUDA",
     "a": 18.58,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz s knihovnou",
     "st": "PUDA",
     "a": 17.42,
     "h": 2.55,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 7 (studie): úprava V6 – bez špajzu, kuchyně u štítu, větší pokoje, 2 pokoje v podkroví a knihovna na ochozu</h2>\n<p>Zadání (29. 11. 2026), vychází z V6:</p>\n<ul><li>\nšpajz se ruší a kuchyně jde až k východnímu štítu (hranice domu);\n</li><li>\n2 pokoje vlevo (západ) se zvětšují o zhruba 2,5 m, tedy o šířku původního špajzu;\n</li><li>\nv podkroví jsou 2 pokoje: průchozí a za ním druhý;\n</li><li>\nna ochozu je knihovna do stropu (police na míru) a 2 křesla na posezení.\n</li></ul>\n<p>Doptáno před modelováním:</p>\n<ul><li>\npokoje se zvětšují zhruba rovnoměrně, příčky musí stát mezi okny do ulice;\n</li><li>\ntočité schody, ochoz a krb se posouvají s pokoji;\n</li><li>\nze schodiště z 1.NP se vchází rovnou do kuchyně, vstupní hala se ruší;\n</li><li>\nz WC je druhá koupelna (na úkor technické místnosti), dveře do ní vedou ze schodiště;\n</li><li>\nvýchodní ochoz se žebříkem zaniká spolu se špajzem, knihovna je na ochozu u točitých schodů.\n</li></ul>\n<p>Výšky jsou stejné jako ve V6: 2.NP +3,03, zadní trakt +2,71, podkroví +5,75 (podhled +5,53, světlá výška 2,50 m).</p>\n<h3>Co se změnilo proti V6</h3>\n<ul><li>\n<strong>Pokoje do ulice:</strong>\n<ul><li>\n2.01 má 16,8 m² (ve V6 9,5 m²) a 2 okna;\n</li><li>\n2.02 má 12,7 m² (ve V6 11,4 m²), 1 okno a tvar L pod točitými schody.\n</li><li>\nPříčka mezi pokoji je na x = 8,80, hned za 2. oknem. Východní stěna je na x = 12,48, těsně před 4. oknem, tedy o 2,18 m dál než ve V6.\n</li><li>\nPřesně +2,5 m nejde, protože by stěna vyšla do okna (12,69–13,56).\n</li><li>\nRovnoměrněji to rozdělit nejde: okna jsou v 1/3 a 2/3 a jiná poloha příčky dává 5,0 m a 2,9 m.\n</li></ul>\n</li><li>\n<strong>Točité schody</strong> se posunuly o 2,2 m na východ (střed x 12,20, y 4,30), parametry jsou stejné (D 1,40, 13 × 209 mm). Nastupuje se z obýváku.\n</li><li>\n<strong>Krb</strong> je u komína, kousek za schody (x 13,30–14,40). Kouřovod vede šikmo přes podélnou zeď do komína (x 12,95–13,45).\n</li><li>\n<strong>Obývák s jídelnou</strong> (23,2 m²) a <strong>kuchyně s ostrůvkem až ke štítu</strong> (17,6 m², šířka asi 3 m) tvoří jeden prostor otevřený do krovu:\n<ul><li>\nlinka je podél štítu;\n</li><li>\nvysoké skříně a lednice stojí u vstupu ze schodiště;\n</li><li>\nostrůvek má 3 barové židle;\n</li><li>\njídelní stůl pro 6 je u okna;\n</li><li>\npohovka je naproti krbu.\n</li></ul>\n</li><li>\n<strong>Vstup:</strong> ze schodiště z 1.NP se jde dveřmi v podélné zdi přímo do kuchyně, se 2 stupni po 160 mm jako ve V6. Předsíň (věšák, botník) je ve 2.12 Schodiště a vstup.\n</li><li>\n<strong>Druhá koupelna 2.11</strong> (5,6 m²) vznikla zvětšením WC na 1,72 × 3,1 m: umyvadlo, WC a sprchový kout přes celou šířku vzadu. Dveře vedou ze schodiště. Je bez okna, větrá se rekuperací.\n</li><li>\n<strong>Technická místnost 2.10</strong> (11,8 m², ve V6 15,2 m²) je menší a má tvar L kolem koupelny 2:\n<ul><li>\nu komína je zásobník a rekuperace;\n</li><li>\nv zadní části pod vikýřem je tepelné čerpadlo, pračka a sušička.\n</li><li>\nDveře vedou ze schodiště (za koupelnou 2). Z kuchyně už do ní dveře nevedou, protože u zdi je krb.\n</li></ul>\n</li><li>\n<strong>Podkroví:</strong>\n<ul><li>\n<strong>3.01 Pokoj v podkroví</strong> (20,1 m²) je u západního štítu a vchází se do něj přes průchozí pokoj. Postel stojí čelem ke štítu pod hřebenem, komoda je u příčky.\n</li><li>\n<strong>3.02 Průchozí pokoj</strong> (18,6 m²) je mezi ochozem a pokojem 3.01. Má pohovku pod severní šikminou a psací stolek pod jižní. Obojí dveře jsou u hřebene, cesta vede po ose.\n</li><li>\n<strong>3.03 Ochoz s knihovnou</strong> (17,4 m², ochoz končí na x 14,40, tedy nad krbem). Je na něm:\n<ul><li>\nvýstup z točitých schodů;\n</li><li>\n<strong>knihovna na míru do stropu</strong> podél příčky k průchozímu pokoji, po obou stranách dveří, s policemi po 36 cm a horní hranou podle šikminy (hloubka 32 cm);\n</li><li>\n<strong>2 křesla proti sobě pod hřebenem</strong> (tam je 2,3–2,55 m) s odkládacím stolkem a stojací lampou;\n</li><li>\nnad křesly střešní okno;\n</li><li>\nk obýváku zasklené zábradlí.\n</li></ul>\n</li><li>\nPod okrajem ochozu (x 12,6–14,4) je v obýváku strop 2,50 m. Krb stojí pod ním.\n</li></ul>\n</li><li>\n<strong>Krov:</strong> vazný trám č. 3 křižuje otvor točitých schodů. Nahrazuje ho ocelové táhlo ve výšce +7,80 (stejně jako ve V1).\n</li><li>\n<strong>Střešní okna</strong> (78 × 118, do dvora): pokoj 3.01 2×, průchozí pokoj 2×, ochoz 1×, obývák 2×, kuchyně 1×, schodiště 1×.\n</li></ul>\n<h3>Plochy</h3>\n<ul><li>\n<strong>2.NP bez pokoje nad průjezdem má 151,6 m²:</strong>\n<ul><li>\nhlavní trakt 87,0 m²: pokoje 16,8 + 12,7, schody 2,6, chodba 14,1, obývák 23,2, kuchyně 17,6;\n</li><li>\nzadní trakt 64,6 m²: pokoj 14,8, šatna 6,7, koupelna 11,0, technická 11,8, koupelna 2 5,6, schodiště 14,7.\n</li></ul>\n</li><li>\n<strong>Podkroví má 56,1 m²:</strong> 3.01 20,1, 3.02 18,6 a 3.03 17,4 m² (podlahová plocha, velká část je nízká).\n</li><li>\n<strong>Pokoj nad průjezdem N.01</strong> (24,4 m²) je beze změny proti V6.\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Statika:</strong>\n<ul><li>\nnový strop teď sahá přes celé pokoje až po x 14,40;\n</li><li>\npříčky v 2.NP (x 8,80, 11,27, 12,48) už nestojí nad zdmi v přízemí, jsou lehké a stojí na stropě;\n</li><li>\nocelové táhlo místo vazného trámu č. 3;\n</li><li>\nvikýře a nové otvory jako ve V6.\n</li></ul>\n</li><li>\n<strong>Krb:</strong> samostatný průduch v komíně a šikmý kouřovod (asi 0,4 m do strany) musí posoudit kominík.\n</li><li>\n<strong>Koupelna 2 bez okna:</strong> potřebuje nucené větrání.\n</li><li>\n<strong>Podkroví:</strong> točité schody jsou jen do podkroví. Dveře mezi ochozem a 3.02 mají výšku asi 1,80 m, dveře mezi 3.02 a 3.01 asi 2,00 m.\n</li><li>\n<strong>Kolize krovu:</strong> vazný trám č. 2 zasahuje do horní části vestavěné skříně v chodbě (jako ve V6). Skříň je potřeba u stropu zkrátit.\n</li><li>\n<strong>Souhlas stavebního úřadu</strong> se zvětšenými okny do ulice a s vikýři (jako ve V6).\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V7_rekonstrukce.blend</code> (kolekce <code>V7_Rekonstrukce</code>, nábytek je v <code>V7_Nabytek</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V7\\Prasklice_V7_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V7\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP s nábytkem, P04 podkroví;\n</li><li>\nR01 x = 13,4 (krb, komín, technická), R02 x = 12,2 (točité schody, knihovna), R03 y = 3,6 (podkroví a ochoz), R04 x = 18,9 (kuchyně, vstup, schodiště);\n</li><li>\nV01 uliční pohled, V02 dvorní pohled.\n</li></ul>\n</li><li>\n<strong>Pohledy:</strong> <code>bim\\varianty\\V7\\V7_pohled_*.png</code>:\n<ul><li>\nobývák s krbem;\n</li><li>\nkuchyně;\n</li><li>\nochoz s knihovnou;\n</li><li>\nz ochozu do kuchyně;\n</li><li>\nprůchozí pokoj v podkroví;\n</li><li>\npokoj 2.01;\n</li><li>\nkoupelna 2.\n</li></ul>\n</li><li>\n<strong>Vizualizace (Cycles):</strong> <code>bim\\varianty\\V7\\V7_vizualizace_*.png</code> (17 záběrů):\n<ul><li>\nkuchyně s obývákem od jídelny, od vstupu i z ochozu;\n</li><li>\nkrb s točitými schody (celek i detail);\n</li><li>\nochoz s knihovnou a křesly;\n</li><li>\npodkroví 3.02 a 3.01;\n</li><li>\npokoje 2.01, 2.02 a 2.07, chodba, obě koupelny;\n</li><li>\n2 pohledy ze dvora.\n</li></ul>\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b25_varianta7.py</code> (model);\n</li><li>\n<code>scripts\\b26_varianta7_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\n<code>scripts\\b27_varianta7_pohledy.py</code> (pohledy, volitelně <code>-- jméno,jméno</code>);\n</li><li>\npak <code>17_export_vykresy.py … V7</code> (PDF).\n</li><li>\nModel se staví z <code>Prasklice_V6_rekonstrukce.blend</code>: nejdřív se smaže načtené IFC V6, jinak dostanou objekty příponu .001.\n</li><li>\n<code>scripts\\b28_varianta7_vizualizace.py</code> (vizualizace, <code>-- test</code> / <code>-- final</code>, volitelně kamery čárkou).\n</li></ul>\n</li></ul>",
   "rendery": {
    "ulice": "img/V7/ulice.webp",
    "dvur": "img/V7/dvur.webp",
    "rez_1np": "img/V7/rez_1np.webp",
    "rez_2np": "img/V7/rez_2np.webp",
    "rez_podkrovi": "img/V7/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Pudorys 1NP",
      "src": "img/V7/vykres_P02.webp",
      "pdf": "pdf/V7/V7_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V7/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Pokoj D",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Zadní trakt 5 + schodiště",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Pudorys 2NP",
      "src": "img/V7/vykres_P03.webp",
      "pdf": "pdf/V7/V7_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V7/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.27,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 16.76,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pokoj",
       "st": "NP2",
       "a": 12.74,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Točité schody",
       "st": "NP2",
       "a": 2.64,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Chodba",
       "st": "NP2",
       "a": 14.06,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývák s jídelnou",
       "st": "NP2",
       "a": 23.15,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Kuchyně s ostrůvkem",
       "st": "NP2",
       "a": 17.64,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.76,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Šatna – špajzka",
       "st": "NP2",
       "a": 6.67,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 10.99,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 11.81,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.56,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Schodiště a vstup",
       "st": "NP2",
       "a": 14.71,
       "h": 2.91,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Pudorys podkrovi",
      "src": "img/V7/vykres_P04.webp",
      "pdf": "pdf/V7/V7_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V7/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 20.1,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Průchozí pokoj",
       "st": "PUDA",
       "a": 18.58,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz s knihovnou",
       "st": "PUDA",
       "a": 17.42,
       "h": 2.55,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V8",
   "nazev": "Varianta 8",
   "kratky": "V8",
   "typ": "studie",
   "datum": "29. 11. 2026",
   "shrnuti": "Úprava V7 podle náčrtu: kuchyně je částečně uzavřená, s vysokými skříněmi napříč za vstupem, linkou podél štítu a ostrůvkem u uliční zdi. Nad ní je ochoz s knihovnou, na který vede žebřík od vchodu. U komína přibyla špajz, koupelna 2 a technická místnost jsou přeskládané. Točité schody jsou za vazným trámem a pracovna 2.02 je menší. Vikýř je jeden průběžný, okna do ulice jsou jako ve V4 a z ulice vede druhý vchod do bytu ve 2.NP.",
   "body": [
    "Kuchyně 17,6 m² se stropem 2,50 m: předsíň 1,2 m u vstupu, vysoké skříně s lednicí do stropu napříč, linka podél štítu až k ulici, ostrůvek 2,6 × 1,0 m u uliční zdi mezi okny.",
    "Ochoz 3.04 nad celou kuchyní (17,6 m²) s knihovnou na míru podél štítu. Pevný žebřík vede z předsíně vedle vstupních dveří do poklopu.",
    "Zadní trakt: u podélné zdi špajz 5,4 m² s komínem a pracovní plochou, za ní koupelna 2 (5,6 m²) přes celou šířku, vzadu technická místnost 6,0 m². Do všech se vchází ze schodiště.",
    "Točité schody jsou o 1,05 m na západ, hned za vazným trámem č. 3. Trám zůstává a táhlo není potřeba.",
    "Pracovna 2.02 má 11,7 m² (ve V7 12,7 m²). Ochoz 3.03 je širší (23,3 m²), průchozí pokoj 3.02 užší (12,7 m²).",
    "Jeden průběžný vikýř bez mezery u komína (komín prochází jeho střechou). Okna 2.NP do ulice jsou jako ve V4 (parapet 0,50, nadpraží +5,05) a v přízemí jsou druhé dveře z ulice do bytu ve 2.NP.",
    "Nutno ověřit: nad poklopem ochozu je jen 0,9–1,4 m (u šikminy), technická místnost je mělká (1,4–1,9 m) a špajz a koupelna 2 potřebují nucené větrání. Výměna průběžného vikýře (13,9 m) potřebuje statický návrh."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Pudorys 1NP",
     "src": "img/V8/vykres_P02.webp",
     "pdf": "pdf/V8/V8_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Pudorys 2NP",
     "src": "img/V8/vykres_P03.webp",
     "pdf": "pdf/V8/V8_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Pudorys podkrovi",
     "src": "img/V8/vykres_P04.webp",
     "pdf": "pdf/V8/V8_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Pricny rez x 13 4 krb komin spajz koupelna 2 technicka",
     "src": "img/V8/vykres_R01.webp",
     "pdf": "pdf/V8/V8_R01_Pricny_rez_x_13_4_krb_komin_spajz_koupelna_2_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Pricny rez x 11 15 tocite schody za tramem knihovna",
     "src": "img/V8/vykres_R02.webp",
     "pdf": "pdf/V8/V8_R02_Pricny_rez_x_11_15_tocite_schody_za_tramem_knihovna.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podelny rez y 3 6 podkrovi ochoz s knihovnou",
     "src": "img/V8/vykres_R03.webp",
     "pdf": "pdf/V8/V8_R03_Podelny_rez_y_3_6_podkrovi_ochoz_s_knihovnou.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Pricny rez x 19 4 kuchyne zebrik ochoz nad kuchyni",
     "src": "img/V8/vykres_R04.webp",
     "pdf": "pdf/V8/V8_R04_Pricny_rez_x_19_4_kuchyne_zebrik_ochoz_nad_kuchyni.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled ulicni jih",
     "src": "img/V8/vykres_V01.webp",
     "pdf": "pdf/V8/V8_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorni sever vikyre",
     "src": "img/V8/vykres_V02.webp",
     "pdf": "pdf/V8/V8_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V8/pohled_1.webp",
     "nazev": "Vizualizace: od jídelny ke kuchyni pod ochozem, poloostrov u uliční zdi"
    },
    {
     "src": "img/V8/pohled_2.webp",
     "nazev": "Vizualizace: vysoké skříně s lednicí napříč, linka podél štítu"
    },
    {
     "src": "img/V8/pohled_3.webp",
     "nazev": "Vizualizace: od krbu na jídelnu, kuchyni a ochoz s knihovnou"
    },
    {
     "src": "img/V8/pohled_4.webp",
     "nazev": "Vizualizace: obývák, krb a točité schody"
    },
    {
     "src": "img/V8/pohled_5.webp",
     "nazev": "Vizualizace: točité schody hned za vazným trámem (trám zůstává)"
    },
    {
     "src": "img/V8/pohled_6.webp",
     "nazev": "Vizualizace: předsíň u vstupu se žebříkem na ochoz"
    },
    {
     "src": "img/V8/pohled_7.webp",
     "nazev": "Vizualizace: ochoz nad kuchyní s knihovnou podél štítu"
    },
    {
     "src": "img/V8/pohled_8.webp",
     "nazev": "Vizualizace: ochoz 3.03 u schodů s knihovnou a křesly"
    },
    {
     "src": "img/V8/pohled_9.webp",
     "nazev": "Vizualizace: z ochozu přes obývák k ochozu nad kuchyní"
    },
    {
     "src": "img/V8/pohled_10.webp",
     "nazev": "Vizualizace: průchozí pokoj 3.02, za ním pokoj 3.01"
    },
    {
     "src": "img/V8/pohled_11.webp",
     "nazev": "Vizualizace: pokoj 3.01 u západního štítu"
    },
    {
     "src": "img/V8/pohled_12.webp",
     "nazev": "Vizualizace: pracovna 2.02"
    },
    {
     "src": "img/V8/pohled_13.webp",
     "nazev": "Vizualizace: pokoj 2.01 do ulice"
    },
    {
     "src": "img/V8/pohled_14.webp",
     "nazev": "Vizualizace: koupelna 2 přes celou šířku"
    },
    {
     "src": "img/V8/pohled_15.webp",
     "nazev": "Vizualizace: technická místnost pod vikýřem"
    },
    {
     "src": "img/V8/pohled_16.webp",
     "nazev": "Vizualizace: z ulice – vyšší okna 2.NP a druhý vchod do bytu (jako V4)"
    },
    {
     "src": "img/V8/pohled_17.webp",
     "nazev": "Vizualizace: ze dvora na průběžný vikýř"
    },
    {
     "src": "img/V8/pohled_18.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    },
    {
     "src": "img/V8/pohled_19.webp",
     "nazev": "Kuchyně pod ochozem od jídelny"
    },
    {
     "src": "img/V8/pohled_20.webp",
     "nazev": "Skříně napříč a linka podél štítu"
    },
    {
     "src": "img/V8/pohled_21.webp",
     "nazev": "Předsíň se žebříkem"
    },
    {
     "src": "img/V8/pohled_22.webp",
     "nazev": "Ochoz nad kuchyní s knihovnou"
    },
    {
     "src": "img/V8/pohled_23.webp",
     "nazev": "Obývák, krb a točité schody"
    },
    {
     "src": "img/V8/pohled_24.webp",
     "nazev": "Točité schody za trámem"
    },
    {
     "src": "img/V8/pohled_25.webp",
     "nazev": "Ochoz 3.03 s knihovnou"
    },
    {
     "src": "img/V8/pohled_26.webp",
     "nazev": "Z ochozu přes obývák"
    },
    {
     "src": "img/V8/pohled_27.webp",
     "nazev": "Průchozí pokoj 3.02"
    },
    {
     "src": "img/V8/pohled_28.webp",
     "nazev": "Pokoj 3.01"
    },
    {
     "src": "img/V8/pohled_29.webp",
     "nazev": "Pracovna 2.02"
    },
    {
     "src": "img/V8/pohled_30.webp",
     "nazev": "Pokoj 2.01"
    },
    {
     "src": "img/V8/pohled_31.webp",
     "nazev": "Chodba"
    },
    {
     "src": "img/V8/pohled_32.webp",
     "nazev": "Špajz"
    },
    {
     "src": "img/V8/pohled_33.webp",
     "nazev": "Koupelna 2"
    },
    {
     "src": "img/V8/pohled_34.webp",
     "nazev": "Technická místnost"
    },
    {
     "src": "img/V8/pohled_35.webp",
     "nazev": "Pokoj 2.07 s vikýřem"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Vstup do bytu 2.NP",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Schodiště do 2.NP",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.27,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 16.76,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pracovna",
     "st": "NP2",
     "a": 11.66,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Točité schody",
     "st": "NP2",
     "a": 2.59,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Chodba",
     "st": "NP2",
     "a": 12.26,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývák s jídelnou",
     "st": "NP2",
     "a": 26.08,
     "h": 5.27,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Kuchyně s předsíní",
     "st": "NP2",
     "a": 17.64,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.76,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Šatna",
     "st": "NP2",
     "a": 6.67,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 10.99,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Špajz",
     "st": "NP2",
     "a": 5.43,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.65,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 6.0,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Schodiště a vstup",
     "st": "NP2",
     "a": 14.71,
     "h": 2.91,
     "z": 2.71
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 20.1,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Průchozí pokoj",
     "st": "PUDA",
     "a": 12.66,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz s knihovnou",
     "st": "PUDA",
     "a": 23.34,
     "h": 2.55,
     "z": 5.75
    },
    {
     "c": "3.04",
     "n": "Ochoz nad kuchyní",
     "st": "PUDA",
     "a": 17.64,
     "h": 2.55,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 8 (studie): úprava V7 – kuchyně pod ochozem s knihovnou, špajz u komína, schody za trámem</h2>\n<p>Zadání (29. 11. 2026, náčrt v půdorysu V7 P03), vychází z V7:</p>\n<ul><li>\nkuchyně se částečně uzavírá a je praktičtější:\n<ul><li>\nvysoké skříně do stropu s lednicí jsou napříč za vstupem;\n</li><li>\nlinka vede podél štítu až k ulici;\n</li><li>\nostrůvek je u uliční zdi;\n</li></ul>\n</li><li>\nnad kuchyní je ochoz s knihovnou, na který se leze žebříkem od vchodu;\n</li><li>\nu technické místnosti přibývá špajz s přístupem ke komínu a malou pracovní plochou, takže se mění i koupelna 2 a technická místnost;\n</li><li>\ntočité schody do podkroví se posouvají za vazný trám č. 3. Trám zůstává a nic se nenahrazuje. Pokoj 2.02 je proto menší (bude pracovna);\n</li><li>\ndoplněno: místo 2 vikýřů s mezerou u komína je jeden průběžný vikýř po celé dvorní straně (mezera by byla slabé místo);\n</li><li>\ndoplněno: okna do ulice mají velikost jako ve V4 a z ulice vede druhý vchod (jako ve V4) do bytu ve 2.NP.\n</li></ul>\n<p>Doptáno:</p>\n<ul><li>\nvysoké skříně stojí napříč a oddělují předsíň od kuchyně;\n</li><li>\nochoz je nad celou kuchyní (asi 3 m), kuchyně má strop 2,50 m;\n</li><li>\nostrůvek má 2,6 × 1,0 m, může být u stěny, ale ne u okna;\n</li><li>\ndo špajzu se chodí ze schodiště.\n</li></ul>\n<p>Výšky jsou stejné jako ve V7: 2.NP +3,03, zadní trakt +2,71, podkroví a ochozy +5,75 (podhled +5,53).</p>\n<h3>Co se změnilo proti V7</h3>\n<ul><li>\n<strong>Kuchyně 2.06 s předsíní (17,6 m², strop 2,50 m):</strong>\n<ul><li>\nZe schodiště se vchází do předsíně, která je 1,20 m hluboká. Je mezi podélnou zdí a řadou vysokých skříní.\n</li><li>\nVysoké skříně do stropu (lednice a 3 skříně, hloubka 62 cm) stojí napříč od x 17,55 až ke štítu. Z předsíně se do kuchyně a obýváku chodí kolem jejich západního konce.\n</li><li>\nLinka (s horními skříňkami) vede podél štítu od skříní až k uliční zdi.\n</li><li>\nOstrůvek 2,6 × 1,0 m je poloostrov opřený o uliční zeď v pilíři mezi okny (x 16,90–17,90). Do oken nezasahuje. Od linky ho dělí průchod 1,2 m a má 3 barové židle ze strany od jídelny.\n</li><li>\nJídelní stůl je o 35 cm blíž k obýváku.\n</li></ul>\n</li><li>\n<strong>Ochoz nad kuchyní 3.04 (17,6 m²):</strong>\n<ul><li>\nje nad celou kuchyní a předsíní a k obýváku má zasklené zábradlí;\n</li><li>\npodél štítu je knihovna na míru do stropu podle šikminy (2 díly, rozdělené u hřebene);\n</li><li>\npod hřebenem je křeslo a lampa.\n</li></ul>\n</li><li>\n<strong>Žebřík na ochoz:</strong>\n<ul><li>\nje pevný (asi 76°) a stojí v předsíni hned vedle vstupních dveří, mezi dveřmi a štítem;\n</li><li>\nvede do poklopu v ochozu, poklop má zábradlí ze 3 stran.\n</li><li>\nProti náčrtu je posunutý o kousek k štítu. Přímo proti dveřím by předsíň zúžil na 0,5 m.\n</li></ul>\n</li><li>\n<strong>Zadní trakt mezi koupelnou 2.09 a schodištěm</strong> se rozdělil podle náčrtu na 3 pásy. Do všech 3 místností se vchází ze schodiště:\n<ul><li>\n<strong>2.10 Špajz (5,4 m²)</strong> je u podélné zdi a je v něm komín (x 12,95–13,45), takže je k němu přístup.\n<ul><li>\nPracovní plocha 1,5 m s policemi nad ní.\n</li><li>\nRegály do výšky 2,1 m po obou stranách.\n</li></ul>\n</li><li>\n<strong>2.11 Koupelna 2 (5,6 m²)</strong> jde přes celou šířku. Má sprchu 1,0 × 1,5 m na západním konci, umyvadlo, WC a skříňku.\n</li><li>\n<strong>2.12 Technická místnost (6,0 m², hloubka 1,4–1,9 m)</strong> je vzadu pod vikýřem. Je v ní zásobník, tepelné čerpadlo, pračka se sušičkou ve sloupci a rekuperace.\n</li><li>\nŠatna 2.08 je teď jen šatna.\n</li></ul>\n</li><li>\n<strong>Točité schody:</strong>\n<ul><li>\nPosunuly se o 1,05 m na západ (střed x 11,15). Otvor ve stropu je x 10,40–11,90, vazný trám č. 3 začíná na x 12,00 a zůstává celý, bez táhla.\n</li><li>\nNad výstupem je 2,51 m.\n</li></ul>\n</li><li>\n<strong>Pracovna 2.02 (11,7 m², ve V7 12,7 m²):</strong>\n<ul><li>\nPříčka ke schodům je na x 10,25 a dveře z chodby jsou na x 9,35.\n</li><li>\nJe v ní stůl pod oknem, regál u východní stěny, knihovna a rozkládací pohovka.\n</li></ul>\n</li><li>\n<strong>Podkroví:</strong>\n<ul><li>\nOchoz 3.03 je díky posunu schodů širší (23,3 m²). Knihovna na míru je u dveří do průchozího pokoje, křesla zůstávají pod hřebenem.\n</li><li>\nPrůchozí pokoj 3.02 je užší (12,7 m², šířka 2,2 m).\n</li><li>\nPokoj 3.01 je beze změny.\n</li></ul>\n</li><li>\n<strong>Vikýř:</strong>\n<ul><li>\nje jeden průběžný (x 4,8–18,45) se všemi 6 okny, mezera u komína zmizela;\n</li><li>\nkomín prochází střechou vikýře a kolem něj je potřeba oplechování;\n</li><li>\nvýměna pod čelem vikýře je teď jedna přes celou délku;\n</li><li>\nkouřovod krbu je o 20 cm níž (pod výměnou).\n</li></ul>\n</li><li>\n<strong>Okna 2.NP do ulice:</strong> jsou jako ve V4, parapet 0,50 m nad podlahou a nadpraží +5,05 (0,90 × 1,52 m, ve V7 0,90 × 1,35). Komoda v pokoji 2.01 je proto u příčky, ne pod oknem.\n</li><li>\n<strong>Druhý vstup z ulice (jako ve V4):</strong>\n<ul><li>\nokno pokoje D v přízemí (x 18,15–19,15) se zvětšuje na vstupní dveře 1,00 × 2,45 (bourá se jen parapet);\n</li><li>\nz 1.04 (teď „Vstup do bytu 2.NP“) se novými dveřmi 0,85 × 2,10 v podélné zdi jde do 1.10 ke schodišti do 2.NP.\n</li></ul>\n</li><li>\n<strong>Krov:</strong> nekoliduje s ničím novým. Zůstává jen kolize vazného trámu č. 2 s vestavěnou skříní v chodbě, stejně jako ve V7.\n</li></ul>\n<h3>Plochy</h3>\n<ul><li>\n<strong>2.NP bez pokoje nad průjezdem má 151,3 m²:</strong>\n<ul><li>\nhlavní trakt 87,1 m²: pokoj 16,8, pracovna 11,7, schody 2,6, chodba 12,3, obývák 26,1, kuchyně 17,6;\n</li><li>\nzadní trakt 64,2 m²: pokoj 14,8, šatna 6,7, koupelna 11,0, špajz 5,4, koupelna 2 5,6, technická 6,0, schodiště 14,7.\n</li></ul>\n</li><li>\n<strong>Podkroví a ochozy mají 73,7 m²:</strong> 3.01 20,1, 3.02 12,7, 3.03 23,3 a 3.04 17,6 m² (podlahová plocha, velká část je nízká).\n</li><li>\n<strong>Pokoj nad průjezdem N.01</strong> (24,4 m²) je beze změny.\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Ochoz nad kuchyní:</strong>\n<ul><li>\nPoklop je u severní šikminy, nad ním je jen 0,9–1,4 m. Z poklopu se vylézá v předklonu, stát se dá až blíž k hřebeni (pod hřebenem 2,55 m).\n</li><li>\nStatika stropu nad kuchyní a předsíní.\n</li></ul>\n</li><li>\n<strong>Technická místnost</strong> je mělká (1,4–1,9 m). Je potřeba ověřit rozměry tepelného čerpadla a zásobníku a jejich servisní přístup.\n</li><li>\n<strong>Špajz a koupelna 2 bez okna</strong> potřebují nucené větrání. Komín ve špajzu musí zůstat přístupný pro kominíka.\n</li><li>\n<strong>Průběžný vikýř:</strong>\n<ul><li>\nvýměna přes 13,9 m bez podpory potřebuje statický návrh (případně ocelový nosník nebo sloupky v příčkách);\n</li><li>\nprostup komína střechou vikýře musí posoudit kominík.\n</li></ul>\n</li><li>\n<strong>Statika, krb a souhlas stavebního úřadu</strong> stejně jako ve V7: lehké příčky na stropě, kouřovod do komína, zvětšená okna do ulice, nový vchod z ulice a vikýř.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V8_rekonstrukce.blend</code> (kolekce <code>V8_Rekonstrukce</code>, nábytek je v <code>V8_Nabytek</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V8\\Prasklice_V8_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V8\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP s nábytkem, P04 podkroví s oběma ochozy;\n</li><li>\nR01 x = 13,4 (krb, komín, špajz, koupelna 2, technická), R02 x = 11,15 (točité schody za trámem), R03 y = 3,6, R04 x = 19,4 (kuchyně, žebřík, ochoz nad kuchyní);\n</li><li>\nV01 a V02 pohledy.\n</li></ul>\n</li><li>\n<strong>Pohledy (EEVEE):</strong> <code>bim\\varianty\\V8\\V8_pohled_*.png</code>.\n</li><li>\n<strong>Vizualizace (Cycles):</strong> <code>bim\\varianty\\V8\\V8_vizualizace_*.png</code> (19 záběrů včetně pohledu z ulice a ze dvora).\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b29_varianta8.py</code> (model);\n</li><li>\n<code>scripts\\b30_varianta8_ifc_vykresy.py</code> (IFC a výkresy);\n</li><li>\n<code>scripts\\b31_varianta8_pohledy.py</code> (pohledy);\n</li><li>\n<code>scripts\\b32_varianta8_vizualizace.py</code> (vizualizace, <code>-- test</code> / <code>-- final</code>).\n</li><li>\nModel se staví z <code>Prasklice_V7_rekonstrukce.blend</code>: nejdřív se smaže načtené IFC V7, pak <code>17_export_vykresy.py … V8</code> vytvoří PDF.\n</li></ul>\n</li></ul>",
   "rendery": {
    "ulice": "img/V8/ulice.webp",
    "dvur": "img/V8/dvur.webp",
    "rez_1np": "img/V8/rez_1np.webp",
    "rez_2np": "img/V8/rez_2np.webp",
    "rez_podkrovi": "img/V8/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Pudorys 1NP",
      "src": "img/V8/vykres_P02.webp",
      "pdf": "pdf/V8/V8_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V8/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Vstup do bytu 2.NP",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Schodiště do 2.NP",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Pudorys 2NP",
      "src": "img/V8/vykres_P03.webp",
      "pdf": "pdf/V8/V8_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V8/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.27,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 16.76,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pracovna",
       "st": "NP2",
       "a": 11.66,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Točité schody",
       "st": "NP2",
       "a": 2.59,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Chodba",
       "st": "NP2",
       "a": 12.26,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývák s jídelnou",
       "st": "NP2",
       "a": 26.08,
       "h": 5.27,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Kuchyně s předsíní",
       "st": "NP2",
       "a": 17.64,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.76,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Šatna",
       "st": "NP2",
       "a": 6.67,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 10.99,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Špajz",
       "st": "NP2",
       "a": 5.43,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.65,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 6.0,
       "h": 2.91,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Schodiště a vstup",
       "st": "NP2",
       "a": 14.71,
       "h": 2.91,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Pudorys podkrovi",
      "src": "img/V8/vykres_P04.webp",
      "pdf": "pdf/V8/V8_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V8/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 20.1,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Průchozí pokoj",
       "st": "PUDA",
       "a": 12.66,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz s knihovnou",
       "st": "PUDA",
       "a": 23.34,
       "h": 2.55,
       "z": 5.75
      },
      {
       "c": "3.04",
       "n": "Ochoz nad kuchyní",
       "st": "PUDA",
       "a": 17.64,
       "h": 2.55,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V9",
   "nazev": "Varianta 9",
   "kratky": "V9",
   "typ": "studie",
   "datum": "29. 11. 2026",
   "shrnuti": "Úprava V8: průchozí pokoj 3.02 v podkroví se ruší a ochoz s knihovnou se o něj prodlužuje na západ. Točité schody jsou o 1,1 m dál na západ v nové hale, takže obývák je otevřený do krovu v celé šířce 4,2 m. Strmý žebřík na ochoz nad kuchyní stojí na konci řady vysokých skříní.",
   "body": [
    "Ochoz s knihovnou 3.02 (26,3 m²) sahá od pokoje 3.01 po x 12,60: knihovna na míru u dveří do 3.01, psací stolek a 2 křesla pod hřebenem.",
    "Obývák s jídelnou (24,3 m²) je celý otevřený do krovu, mezi ochozy je 4,2 m (ve V8 2,4 m). Krb stojí volně pod krovem.",
    "Točité schody jsou o 1,10 m na západ (otvor mezi vaznými trámy č. 2 a 3, oba zůstávají). Nastupuje se z nové haly 2.03 (10,3 m²), do které ústí chodba a pracovna.",
    "Pracovna 2.02 je obdélník podél ulice (10,3 m²) s dveřmi z haly.",
    "Strmý žebřík (asi 78°) na ochoz nad kuchyní stojí na západním konci řady vysokých skříní. Předsíň zůstává volná a nad výstupem z poklopu je 1,71 m (ve V8 0,9–1,4 m).",
    "Kuchyně, zadní trakt se špajzem, průběžný vikýř, okna do ulice a druhý vchod z ulice jsou stejné jako ve V8.",
    "Střecha se nepřekrývá, takže izolace je pod krokvemi: vnitřní šikmina je o 20 cm níž (pod hřebenem 2,35 m) a uliční i podélná zeď končí na vazném trámu, šikmina začíná hned nad ním.",
    "Nutno ověřit: okraj stropu na x 12,60 potřebuje průvlak, žebřík s 78° je strmý (případně schodišťový žebřík se střídavými stupni) a volně stojící plášť krbu musí posoudit kominík."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Pudorys 1NP",
     "src": "img/V9/vykres_P02.webp",
     "pdf": "pdf/V9/V9_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Pudorys 2NP",
     "src": "img/V9/vykres_P03.webp",
     "pdf": "pdf/V9/V9_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Pudorys podkrovi",
     "src": "img/V9/vykres_P04.webp",
     "pdf": "pdf/V9/V9_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Pricny rez x 13 8 obyvak do krovu krb spajz koupelna 2 technicka",
     "src": "img/V9/vykres_R01.webp",
     "pdf": "pdf/V9/V9_R01_Pricny_rez_x_13_8_obyvak_do_krovu_krb_spajz_koupelna_2_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Pricny rez x 10 05 tocite schody hala ochoz s knihovnou",
     "src": "img/V9/vykres_R02.webp",
     "pdf": "pdf/V9/V9_R02_Pricny_rez_x_10_05_tocite_schody_hala_ochoz_s_knihovnou.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podelny rez y 3 6 ochoz s knihovnou obyvak do krovu",
     "src": "img/V9/vykres_R03.webp",
     "pdf": "pdf/V9/V9_R03_Podelny_rez_y_3_6_ochoz_s_knihovnou_obyvak_do_krovu.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Pricny rez x 17 2 strmy zebrik u skrini ochoz nad kuchyni",
     "src": "img/V9/vykres_R04.webp",
     "pdf": "pdf/V9/V9_R04_Pricny_rez_x_17_2_strmy_zebrik_u_skrini_ochoz_nad_kuchyni.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled ulicni jih",
     "src": "img/V9/vykres_V01.webp",
     "pdf": "pdf/V9/V9_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorni sever vikyre",
     "src": "img/V9/vykres_V02.webp",
     "pdf": "pdf/V9/V9_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [
    {
     "kod": "T00",
     "nazev": "Energetická bilance a koncepce TZB",
     "src": null,
     "pdf": "pdf/V9/V9_T00_Energeticka_bilance_a_koncepce_TZB.pdf"
    },
    {
     "kod": "T01",
     "nazev": "Vytápění 2.NP – podlahové topení",
     "src": "img/V9/vykres_T01.webp",
     "pdf": "pdf/V9/V9_T01_Vytapeni_2_NP_podlahove_topeni.pdf"
    },
    {
     "kod": "T02",
     "nazev": "Vytápění podkroví – podlahové topení",
     "src": "img/V9/vykres_T02.webp",
     "pdf": "pdf/V9/V9_T02_Vytapeni_podkrovi_podlahove_topeni.pdf"
    },
    {
     "kod": "T03",
     "nazev": "Elektro 2.NP – silnoproud",
     "src": "img/V9/vykres_T03.webp",
     "pdf": "pdf/V9/V9_T03_Elektro_2_NP_silnoproud.pdf"
    },
    {
     "kod": "T04",
     "nazev": "Elektro podkroví – silnoproud",
     "src": "img/V9/vykres_T04.webp",
     "pdf": "pdf/V9/V9_T04_Elektro_podkrovi_silnoproud.pdf"
    },
    {
     "kod": "T05",
     "nazev": "Voda a kanalizace 2.NP",
     "src": "img/V9/vykres_T05.webp",
     "pdf": "pdf/V9/V9_T05_Voda_a_kanalizace_2_NP.pdf"
    },
    {
     "kod": "T06",
     "nazev": "Větrání s rekuperací 2.NP",
     "src": "img/V9/vykres_T06.webp",
     "pdf": "pdf/V9/V9_T06_Vetrani_s_rekuperaci_2_NP.pdf"
    },
    {
     "kod": "T07",
     "nazev": "Větrání s rekuperací podkroví",
     "src": "img/V9/vykres_T07.webp",
     "pdf": "pdf/V9/V9_T07_Vetrani_s_rekuperaci_podkrovi.pdf"
    }
   ],
   "prochazka": null,
   "pohledy": [
    {
     "src": "img/V9/pohled_1.webp",
     "nazev": "Detail: od kuchyňské linky přes ostrůvek do obýváku"
    },
    {
     "src": "img/V9/pohled_2.webp",
     "nazev": "Detail: z pohovky na krb"
    },
    {
     "src": "img/V9/pohled_3.webp",
     "nazev": "Detail: jídelní stůl u oken do ulice"
    },
    {
     "src": "img/V9/pohled_4.webp",
     "nazev": "Detail: z ochozu nad kuchyní přes otevřený prostor"
    },
    {
     "src": "img/V9/pohled_5.webp",
     "nazev": "Detail: točité schody zespodu z haly"
    },
    {
     "src": "img/V9/pohled_6.webp",
     "nazev": "Detail: z ochozu dolů do haly přes schodiště"
    },
    {
     "src": "img/V9/pohled_7.webp",
     "nazev": "Detail: hala se schody a chodba s vestavěnými skříněmi"
    },
    {
     "src": "img/V9/pohled_8.webp",
     "nazev": "Detail: chodbou k hale a obýváku"
    },
    {
     "src": "img/V9/pohled_9.webp",
     "nazev": "Detail: podkrovní pokoj 3.01 od postele"
    },
    {
     "src": "img/V9/pohled_10.webp",
     "nazev": "Detail: zadní pokoj pod vikýřem"
    },
    {
     "src": "img/V9/pohled_11.webp",
     "nazev": "Detail: koupelna s vanou"
    },
    {
     "src": "img/V9/pohled_12.webp",
     "nazev": "Detail: zadní hala, příchod po schodech z přízemí"
    },
    {
     "src": "img/V9/pohled_13.webp",
     "nazev": "Detail: z ulice u vstupu"
    },
    {
     "src": "img/V9/pohled_14.webp",
     "nazev": "Detail: ze dvora z výšky očí"
    },
    {
     "src": "img/V9/pohled_15.webp",
     "nazev": "Vizualizace: obývák otevřený do krovu v celé šířce mezi oběma ochozy"
    },
    {
     "src": "img/V9/pohled_16.webp",
     "nazev": "Vizualizace: krb pod krovem, za ním hala s točitými schody"
    },
    {
     "src": "img/V9/pohled_17.webp",
     "nazev": "Vizualizace: od jídelny ke kuchyni pod ochozem"
    },
    {
     "src": "img/V9/pohled_18.webp",
     "nazev": "Vizualizace: strmý žebřík na konci řady vysokých skříní"
    },
    {
     "src": "img/V9/pohled_19.webp",
     "nazev": "Vizualizace: z předsíně podél skříní a žebříku do obýváku"
    },
    {
     "src": "img/V9/pohled_20.webp",
     "nazev": "Vizualizace: od krbu na jídelnu a kuchyni"
    },
    {
     "src": "img/V9/pohled_21.webp",
     "nazev": "Vizualizace: hala s točitými schody, vlevo pracovna, vpravo chodba"
    },
    {
     "src": "img/V9/pohled_22.webp",
     "nazev": "Vizualizace: ochoz s knihovnou na místě bývalého pokoje 3.02"
    },
    {
     "src": "img/V9/pohled_23.webp",
     "nazev": "Vizualizace: z ochozu přes obývák k ochozu nad kuchyní"
    },
    {
     "src": "img/V9/pohled_24.webp",
     "nazev": "Vizualizace: ochoz nad kuchyní s knihovnou podél štítu"
    },
    {
     "src": "img/V9/pohled_25.webp",
     "nazev": "Vizualizace: ochoz nad kuchyní, poklop se žebříkem"
    },
    {
     "src": "img/V9/pohled_26.webp",
     "nazev": "Vizualizace: pokoj 3.01 u západního štítu"
    },
    {
     "src": "img/V9/pohled_27.webp",
     "nazev": "Vizualizace: pracovna 2.02"
    },
    {
     "src": "img/V9/pohled_28.webp",
     "nazev": "Vizualizace: pokoj 2.01 do ulice"
    },
    {
     "src": "img/V9/pohled_29.webp",
     "nazev": "Vizualizace: koupelna 2"
    },
    {
     "src": "img/V9/pohled_30.webp",
     "nazev": "Vizualizace: technická místnost pod vikýřem"
    },
    {
     "src": "img/V9/pohled_31.webp",
     "nazev": "Vizualizace: z ulice"
    },
    {
     "src": "img/V9/pohled_32.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    },
    {
     "src": "img/V9/pohled_33.webp",
     "nazev": "Obývák otevřený do krovu"
    },
    {
     "src": "img/V9/pohled_34.webp",
     "nazev": "Krb a hala se schody"
    },
    {
     "src": "img/V9/pohled_35.webp",
     "nazev": "Kuchyně pod ochozem"
    },
    {
     "src": "img/V9/pohled_36.webp",
     "nazev": "Žebřík u skříní"
    },
    {
     "src": "img/V9/pohled_37.webp",
     "nazev": "Předsíň se žebříkem"
    },
    {
     "src": "img/V9/pohled_38.webp",
     "nazev": "Hala s točitými schody"
    },
    {
     "src": "img/V9/pohled_39.webp",
     "nazev": "Ochoz s knihovnou"
    },
    {
     "src": "img/V9/pohled_40.webp",
     "nazev": "Z ochozu přes obývák"
    },
    {
     "src": "img/V9/pohled_41.webp",
     "nazev": "Ochoz nad kuchyní"
    },
    {
     "src": "img/V9/pohled_42.webp",
     "nazev": "Ochoz nad kuchyní k poklopu"
    },
    {
     "src": "img/V9/pohled_43.webp",
     "nazev": "Pokoj 3.01"
    },
    {
     "src": "img/V9/pohled_44.webp",
     "nazev": "Pracovna 2.02"
    },
    {
     "src": "img/V9/pohled_45.webp",
     "nazev": "Pokoj 2.01"
    },
    {
     "src": "img/V9/pohled_46.webp",
     "nazev": "Chodba"
    },
    {
     "src": "img/V9/pohled_47.webp",
     "nazev": "Koupelna 2"
    },
    {
     "src": "img/V9/pohled_48.webp",
     "nazev": "Technická místnost"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Vstup do bytu 2.NP",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Schodiště do 2.NP",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.07,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 16.76,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pracovna",
     "st": "NP2",
     "a": 10.25,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Hala s točitými schody",
     "st": "NP2",
     "a": 10.3,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Chodba",
     "st": "NP2",
     "a": 7.97,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývák s jídelnou",
     "st": "NP2",
     "a": 24.27,
     "h": 5.07,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Kuchyně s předsíní",
     "st": "NP2",
     "a": 17.64,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.76,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Šatna",
     "st": "NP2",
     "a": 6.67,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 10.99,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Špajz",
     "st": "NP2",
     "a": 5.43,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.65,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 6.0,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Schodiště a vstup",
     "st": "NP2",
     "a": 14.71,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 20.1,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Ochoz s knihovnou",
     "st": "PUDA",
     "a": 26.28,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz nad kuchyní",
     "st": "PUDA",
     "a": 17.64,
     "h": 2.35,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 9 (studie): úprava V8 – bez pokoje 3.02, delší ochoz s knihovnou, obývák celý do krovu, žebřík u skříní</h2>\n<p>Zadání (29. 11. 2026), vychází z V8:</p>\n<ul><li>\nprůchozí pokoj 3.02 v podkroví se ruší a ochoz s knihovnou se o něj posouvá na západ;\n</li><li>\nposunout i točité schody: kuchyně s obývákem má teď málo volného prostoru až do krovu, to je potřeba zlepšit;\n</li><li>\nstrmý žebřík na ochoz nad kuchyní má stát na vyznačeném místě, tedy na západním konci řady vysokých skříní.\n</li></ul>\n<p>Výšky jsou stejné jako ve V8: 2.NP +3,03, zadní trakt +2,71, podkroví a ochozy +5,75 (podhled +5,53).</p>\n<p><strong>Střecha se nepřekrývá:</strong> tepelná izolace je mezi krokvemi a pod nimi, se sádrokartonem. Vnitřní šikmina je proto o 0,20 m níž než spodní líc stávající střechy (svisle 0,45 m pod horním lícem krytiny). Uliční fasáda a podélná zeď končí na koruně +5,65 (horní líc vazných trámů) a šikmina začíná hned nad ní. Pod hřebenem je v podkroví 2,35 m, na y 2,0 1,16 m, na y 4,5 1,67 m a na y 5,0 1,28 m. Plný strop 2 m je jen v pásu asi 0,9 m u hřebene. Příčky zadního traktu končí u podélné zdi pod spodním lícem pozednice a vestavěné skříně v chodbě pod spodním lícem vazných trámů (+5,44), takže se s krovem nekříží.</p>\n<h3>Co se změnilo proti V8</h3>\n<ul><li>\n<strong>Ochoz s knihovnou 3.02 (26,3 m², ve V8 jako 3.03 23,3 m²):</strong>\n<ul><li>\nSahá od pokoje 3.01 (příčka na x 7,95) po x 12,60. Průchozí pokoj 3.02 zanikl.\n</li><li>\nKnihovna na míru do stropu je na příčce k pokoji 3.01, po obou stranách dveří. Pod jižní šikminou je psací stolek.\n</li><li>\nDvě křesla, stolek a lampa jsou pod hřebenem u hrany do obýváku.\n</li><li>\nPokoj 3.01 je beze změny a vchází se do něj z ochozu.\n</li></ul>\n</li><li>\n<strong>Obývák otevřený do krovu v celé šířce:</strong>\n<ul><li>\nHrana ochozu ustoupila z x 14,40 na x 12,60 (líc stěny pracovny).\n</li><li>\nMezi ochozem a ochozem nad kuchyní je volný prostor až do krovu 4,2 m (ve V8 2,4 m). Do krovu jde celý obývák s jídelnou (24,3 m²), dřív jen jeho část.\n</li><li>\nKrb stojí volně pod krovem a jeho plášť končí nad kouřovodem (+5,48).\n</li></ul>\n</li><li>\n<strong>Točité schody:</strong>\n<ul><li>\nJsou o 1,10 m dál na západ (střed x 10,05, y 4,30). Otvor ve stropu x 9,30–10,80 leží mezi vaznými trámy č. 2 a 3, oba zůstávají.\n</li><li>\nNastupuje se z nové <strong>haly 2.03 (10,3 m²)</strong>. Hala je pod ochozem (strop 2,50 m) a spojuje chodbu, pracovnu a obývák.\n</li><li>\nParametry jsou stejné (D 1,40, 13 × 209 mm). Nad výstupem na ochoz je 2,31 m (s izolací pod krokvemi).\n</li><li>\nOtvor má zábradlí ze všech stran kromě výstupu na jihozápadě.\n</li></ul>\n</li><li>\n<strong>Pracovna 2.02 (10,3 m², ve V8 11,7 m²):</strong>\n<ul><li>\nJe to obdélník 3,56 × 2,88 m podél ulice s 1 oknem.\n</li><li>\nDveře vedou z haly. Je v ní stůl pod oknem, regál, rozkládací pohovka a knihovna.\n</li></ul>\n</li><li>\n<strong>Chodba 2.04</strong> vede od pokoje nad průjezdem podél vestavěných skříní a ústí do haly se schody.\n</li><li>\n<strong>Strmý žebřík na ochoz nad kuchyní:</strong>\n<ul><li>\nStojí na místě z náčrtu, v řadě vysokých skříní na jejich západním konci (x 16,92–17,47), takže předsíň zůstává volná.\n</li><li>\nSklon je asi 78°. Pata je v předsíni, nahoru se leze směrem k jihu a z poklopu se vystupuje dopředu pod hřebenem.\n</li><li>\nNad výstupem je 1,71 m (s izolací pod krokvemi), ve V8 to bylo 0,9–1,4 m u šikminy.\n</li><li>\nPoklop 0,66 × 0,85 m má zábradlí z východu a severu, ze západu je hrana ochozu se zábradlím.\n</li></ul>\n</li><li>\n<strong>Ochoz nad kuchyní 3.03 (17,6 m²):</strong> knihovna podél štítu jde až k severní šikmině. Křeslo a lampa zůstávají.\n</li><li>\n<strong>Předsíň:</strong> botník je vedle dveří u vysokých skříní.\n</li><li>\nZbytek (kuchyně, zadní trakt se špajzem, průběžný vikýř, okna do ulice, druhý vchod z ulice) je beze změny proti V8.\n</li><li>\n<strong>Střešní okna:</strong> 2 jsou nad ochozem, 3 nad obývákem, 1 nad kuchyní a 1 nad schodištěm.\n</li><li>\n<strong>Krov:</strong> nekoliduje s ničím novým. Zůstává jen kolize vazného trámu č. 2 s vestavěnou skříní v chodbě (jako ve V7 a V8).\n</li></ul>\n<h3>Plochy</h3>\n<ul><li>\n<strong>2.NP bez pokoje nad průjezdem má 151,4 m²:</strong>\n<ul><li>\nhlavní trakt 87,2 m²: pokoj 16,8, pracovna 10,3, hala se schody 10,3, chodba 8,0, obývák 24,3, kuchyně 17,6;\n</li><li>\nzadní trakt 64,2 m²: stejný jako ve V8.\n</li></ul>\n</li><li>\n<strong>Podkroví a ochozy mají 64,0 m²:</strong> 3.01 20,1, 3.02 ochoz s knihovnou 26,3 a 3.03 ochoz nad kuchyní 17,6 m² (podlahová plocha, velká část je nízká).\n</li><li>\n<strong>Pokoj nad průjezdem N.01</strong> (24,4 m²) je beze změny.\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Žebřík:</strong> při sklonu kolem 78° se leze čelem k žebříku. Je potřeba posoudit, jestli pro běžné používání nestačí jen madla, nebo jestli není vhodnější schodišťový žebřík (střídavé stupně).\n</li><li>\n<strong>Statika:</strong> okraj stropu na x 12,60 leží na stěně pracovny (lehká příčka), potřebuje průvlak nebo nosnou stěnu. Statika stropu nad kuchyní je stejná jako ve V8.\n</li><li>\n<strong>Krb:</strong> volně stojící plášť pod krovem a kouřovod do komína musí posoudit kominík.\n</li><li>\n<strong>Technická místnost, špajz, koupelna 2 a průběžný vikýř</strong> jako ve V8: mělká technická místnost, nucené větrání, výměna vikýře přes 13,9 m a prostup komína.\n</li><li>\n<strong>Souhlas stavebního úřadu</strong> stejně jako ve V8.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V9_rekonstrukce.blend</code> (kolekce <code>V9_Rekonstrukce</code>, nábytek je v <code>V9_Nabytek</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V9\\Prasklice_V9_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V9\\vykresy\\</code>\n<ul><li>\nP02 1.NP, P03 2.NP s nábytkem, P04 podkroví s oběma ochozy;\n</li><li>\nR01 x = 13,8 (obývák do krovu, krb, špajz, koupelna 2, technická), R02 x = 10,05 (točité schody, hala, ochoz), R03 y = 3,6, R04 x = 17,2 (strmý žebřík u skříní, ochoz nad kuchyní);\n</li><li>\nV01 a V02 pohledy.\n</li></ul>\n</li><li>\n<strong>Pohledy (EEVEE):</strong> <code>bim\\varianty\\V9\\V9_pohled_*.png</code>.\n</li><li>\n<strong>Vizualizace (Cycles):</strong> <code>bim\\varianty\\V9\\V9_vizualizace_*.png</code>.\n</li><li>\n<strong>Detailní vizualizace (Cycles, 2880 × 1800, druhá sada z nových míst):</strong> <code>bim\\varianty\\V9\\V9_detail_*.png</code> (skript vizualizací s <code>-- detail</code>).\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b33_varianta9.py</code> (model, staví se z <code>Prasklice_V8_rekonstrukce.blend</code> po smazání načteného IFC);\n</li><li>\n<code>scripts\\b34_varianta9_ifc_vykresy.py</code> (IFC a výkresy, pak <code>17_export_vykresy.py … V9</code>);\n</li><li>\n<code>scripts\\b35_varianta9_pohledy.py</code> (pohledy);\n</li><li>\n<code>scripts\\b36_varianta9_vizualizace.py</code> (vizualizace, <code>-- test</code> / <code>-- final</code>).\n</li></ul>\n</li></ul>\n<h3>TZB: energie, podlahové vytápění, elektro, voda, větrání (koncepce, 2. 12. 2026)</h3>\n<p>Výkresy jsou v <code>bim\\varianty\\V9\\tzb\\</code> (PDF A3 1:100 a SVG nad půdorysy z Bonsai). Generuje je <code>scripts\\b41_tzb_varianty.py V9</code>.</p>\n<ul><li>\n<strong>T00 Energetická bilance:</strong> tepelné ztráty po místnostech, zdroj tepla, roční spotřeba, příkon elektro, předpoklady a co je nutné ověřit.\n</li><li>\n<strong>T01, T02 Podlahové vytápění 2.NP a podkroví:</strong> 16 okruhů. R1 v technické místnosti má 7 okruhů, R2 ve vestavěné skříni v chodbě 2.04 má 9 okruhů. Rozteč je 100–200 mm, nejdelší okruh má asi 86 m. Špajz a technická místnost jsou bez podlahovky. V podkroví se topí jen tam, kde je světlá výška aspoň 1,0 m.\n</li><li>\n<strong>T03, T04 Elektro:</strong> rozvaděč RB je v hale 2.13. Výkresy ukazují světla, vypínače, zásuvky, pevné přívody spotřebičů, datové zásuvky a hlásiče požáru. Je tam i 21 okruhů rozvaděče a příkonová bilance.\n</li><li>\n<strong>T05 Voda a kanalizace:</strong> stoupačka vody V1 vede z 1.NP. Zásobník teplé vody 200 l je v technické místnosti, k oběma koupelnám vede cirkulace. Odpady jsou ve třech stoupačkách: S1 koupelna, S2 koupelna 2 a technická, S3 kuchyň.\n</li><li>\n<strong>T06, T07 Větrání:</strong> rekuperace asi 300 m³/h je v technické místnosti, sání a výfuk vedou dvorní stěnou. Přívod je asi 210 m³/h, odvod asi 200 m³/h.\n</li></ul>\n<p><strong>Hlavní čísla:</strong> tepelná ztráta bytu je asi 4,9 kW. Zdrojem je tepelné čerpadlo vzduch–voda 6 kW s venkovní jednotkou ve dvoře, krb je doplňkový zdroj. Spád je 35/30 °C. Vytápění potřebuje asi 10,5 MWh tepla ročně. Elektřiny se za rok spotřebuje asi 7,5 MWh, včetně teplé vody a domácnosti. Soudobý příkon je asi 13,4 kW, takže stačí hlavní jistič 3×25 A. Plyn není potřeba.</p>\n<p>Krb stojí volně před podélnou zdí, kolem něj je 0,4 m bez podlahovky. Žebřík je v řadě skříní v kuchyni.</p>\n<p><strong>Předpoklady k ověření:</strong></p>\n<ul><li>\nUliční fasáda zůstává bez zateplení (U 1,30) a je to největší únik tepla. Dvorní stěna, vikýř a východní štít jsou zateplené 140 mm.\n</li><li>\nStřecha je zateplená mezi a pod krokvemi (U 0,16). Přízemí je temperované na 15 °C.\n</li><li>\nStatik musí posoudit přitížení stávajícího stropu podlahovkou: suchý systém asi 40 kg/m², anhydrit asi 75 kg/m².\n</li><li>\nLežaté odpady v podlaze zadního traktu potřebují skladbu podlahy aspoň 12 cm.\n</li><li>\nVenkovní jednotka tepelného čerpadla ve dvoře: ověřit hluk, souhlas souseda a stavební úřad.\n</li><li>\nU distributora ověřit kapacitu přípojky a sazbu pro tepelné čerpadlo.\n</li></ul>",
   "rendery": {
    "ulice": "img/V9/ulice.webp",
    "dvur": "img/V9/dvur.webp",
    "rez_1np": "img/V9/rez_1np.webp",
    "rez_2np": "img/V9/rez_2np.webp",
    "rez_podkrovi": "img/V9/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Pudorys 1NP",
      "src": "img/V9/vykres_P02.webp",
      "pdf": "pdf/V9/V9_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V9/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Vstup do bytu 2.NP",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Schodiště do 2.NP",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Pudorys 2NP",
      "src": "img/V9/vykres_P03.webp",
      "pdf": "pdf/V9/V9_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V9/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.07,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 16.76,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pracovna",
       "st": "NP2",
       "a": 10.25,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Hala s točitými schody",
       "st": "NP2",
       "a": 10.3,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Chodba",
       "st": "NP2",
       "a": 7.97,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývák s jídelnou",
       "st": "NP2",
       "a": 24.27,
       "h": 5.07,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Kuchyně s předsíní",
       "st": "NP2",
       "a": 17.64,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.76,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Šatna",
       "st": "NP2",
       "a": 6.67,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 10.99,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Špajz",
       "st": "NP2",
       "a": 5.43,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.65,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 6.0,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Schodiště a vstup",
       "st": "NP2",
       "a": 14.71,
       "h": 2.71,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Pudorys podkrovi",
      "src": "img/V9/vykres_P04.webp",
      "pdf": "pdf/V9/V9_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V9/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 20.1,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Ochoz s knihovnou",
       "st": "PUDA",
       "a": 26.28,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz nad kuchyní",
       "st": "PUDA",
       "a": 17.64,
       "h": 2.35,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V10",
   "nazev": "Varianta 10",
   "kratky": "V10",
   "typ": "studie",
   "datum": "30. 11. 2026",
   "shrnuti": "Úprava V9: strmý žebřík je otočený o 90° a vede rovnou na hranu ochozu nad kuchyní (bez poklopu), řada vysokých skříní v kuchyni je o jednu skříň delší a krb je zapuštěný do niky v podélné zdi přímo před komínem.",
   "body": [
    "Strmý žebřík (78°) stojí v obýváku před koncem řady skříní a leze se po něm k východu přes hranu ochozu. Poklop odpadá, štěřiny pokračují nad podlahu ochozu jako madla a nad výstupem je asi 1,7 m.",
    "Ochoz nad kuchyní je o 0,15 m užší (hrana x 16,95, 16,8 m²), knihovna, křeslo a lampa zůstávají.",
    "Kuchyně má o jednu vysokou skříň do stropu víc, na místě bývalého žebříku: 5 skříní s lednicí v jedné řadě.",
    "Krb je zapuštěný do niky 1,70 × 1,70 m v podélné zdi (hloubka 0,22 m), po stranách je místo na polena. Kouřovod vede rovně do komína a plášť nad krbem odpadá.",
    "Obývák s jídelnou (25,1 m²) je dál celý otevřený do krovu, pohovka je posunutá s krbem.",
    "Ochoz s knihovnou, točité schody v hale, pracovna a zadní trakt jsou stejné jako ve V9.",
    "Střecha se nepřekrývá, takže izolace je pod krokvemi: vnitřní šikmina je o 20 cm níž (pod hřebenem 2,35 m) a uliční i podélná zeď končí na vazném trámu, šikmina začíná hned nad ním.",
    "Nutno ověřit: nika oslabuje nosnou zeď a potřebuje překlad (statik), kouřovod musí posoudit kominík a výstup ze žebříku bez poklopu by mohl mít branku v zábradlí."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – schodiště do patra",
     "src": "img/V10/vykres_P02.webp",
     "pdf": "pdf/V10/V10_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
     "src": "img/V10/vykres_P03.webp",
     "pdf": "pdf/V10/V10_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
     "src": "img/V10/vykres_P04.webp",
     "pdf": "pdf/V10/V10_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 13,30 – krb ve zdi, komín, koupelna 2",
     "src": "img/V10/vykres_R01.webp",
     "pdf": "pdf/V10/V10_R01_Pricny_rez_x_13_3_krb_zapusteny_ve_zdi_komin_spajz_koupelna_2_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 10,05 – točité schody, ochoz",
     "src": "img/V10/vykres_R02.webp",
     "pdf": "pdf/V10/V10_R02_Pricny_rez_x_10_05_tocite_schody_hala_ochoz_s_knihovnou.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 4,40 – žebřík na hranu ochozu",
     "src": "img/V10/vykres_R03.webp",
     "pdf": "pdf/V10/V10_R03_Podelny_rez_y_4_4_zebrik_na_hranu_ochozu_ochoz_s_knihovnou_obyvak_do_krovu.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 17,20 – vysoké skříně, předsíň",
     "src": "img/V10/vykres_R04.webp",
     "pdf": "pdf/V10/V10_R04_Pricny_rez_x_17_2_vysoke_skrine_predsin_ochoz_nad_kuchyni.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/V10/vykres_V01.webp",
     "pdf": "pdf/V10/V10_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – vikýř",
     "src": "img/V10/vykres_V02.webp",
     "pdf": "pdf/V10/V10_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [
    {
     "kod": "T00",
     "nazev": "Energetická bilance a koncepce TZB",
     "src": null,
     "pdf": "pdf/V10/V10_T00_Energeticka_bilance_a_koncepce_TZB.pdf"
    },
    {
     "kod": "T01",
     "nazev": "Vytápění 2.NP – podlahové topení",
     "src": "img/V10/vykres_T01.webp",
     "pdf": "pdf/V10/V10_T01_Vytapeni_2_NP_podlahove_topeni.pdf"
    },
    {
     "kod": "T02",
     "nazev": "Vytápění podkroví – podlahové topení",
     "src": "img/V10/vykres_T02.webp",
     "pdf": "pdf/V10/V10_T02_Vytapeni_podkrovi_podlahove_topeni.pdf"
    },
    {
     "kod": "T03",
     "nazev": "Elektro 2.NP – silnoproud",
     "src": "img/V10/vykres_T03.webp",
     "pdf": "pdf/V10/V10_T03_Elektro_2_NP_silnoproud.pdf"
    },
    {
     "kod": "T04",
     "nazev": "Elektro podkroví – silnoproud",
     "src": "img/V10/vykres_T04.webp",
     "pdf": "pdf/V10/V10_T04_Elektro_podkrovi_silnoproud.pdf"
    },
    {
     "kod": "T05",
     "nazev": "Voda a kanalizace 2.NP",
     "src": "img/V10/vykres_T05.webp",
     "pdf": "pdf/V10/V10_T05_Voda_a_kanalizace_2_NP.pdf"
    },
    {
     "kod": "T06",
     "nazev": "Větrání s rekuperací 2.NP",
     "src": "img/V10/vykres_T06.webp",
     "pdf": "pdf/V10/V10_T06_Vetrani_s_rekuperaci_2_NP.pdf"
    },
    {
     "kod": "T07",
     "nazev": "Větrání s rekuperací podkroví",
     "src": "img/V10/vykres_T07.webp",
     "pdf": "pdf/V10/V10_T07_Vetrani_s_rekuperaci_podkrovi.pdf"
    }
   ],
   "prochazka": "prochazka.html?v=V10&t=1797080494",
   "pohledy": [
    {
     "src": "img/V10/pohled_1.webp",
     "nazev": "Detail: od kuchyňské linky přes ostrůvek do obýváku"
    },
    {
     "src": "img/V10/pohled_2.webp",
     "nazev": "Detail: z pohovky na krb"
    },
    {
     "src": "img/V10/pohled_3.webp",
     "nazev": "Detail: jídelní stůl u oken do ulice"
    },
    {
     "src": "img/V10/pohled_4.webp",
     "nazev": "Detail: z ochozu nad kuchyní přes otevřený prostor"
    },
    {
     "src": "img/V10/pohled_5.webp",
     "nazev": "Detail: točité schody zespodu z haly"
    },
    {
     "src": "img/V10/pohled_6.webp",
     "nazev": "Detail: z ochozu dolů do haly přes schodiště"
    },
    {
     "src": "img/V10/pohled_7.webp",
     "nazev": "Detail: hala se schody a chodba s vestavěnými skříněmi"
    },
    {
     "src": "img/V10/pohled_8.webp",
     "nazev": "Detail: chodbou k hale a obýváku"
    },
    {
     "src": "img/V10/pohled_9.webp",
     "nazev": "Detail: podkrovní pokoj 3.01 od postele"
    },
    {
     "src": "img/V10/pohled_10.webp",
     "nazev": "Detail: zadní pokoj pod vikýřem"
    },
    {
     "src": "img/V10/pohled_11.webp",
     "nazev": "Detail: koupelna s vanou"
    },
    {
     "src": "img/V10/pohled_12.webp",
     "nazev": "Detail: zadní hala, příchod po schodech z přízemí"
    },
    {
     "src": "img/V10/pohled_13.webp",
     "nazev": "Detail: z ulice u vstupu"
    },
    {
     "src": "img/V10/pohled_14.webp",
     "nazev": "Detail: ze dvora z výšky očí"
    },
    {
     "src": "img/V10/pohled_15.webp",
     "nazev": "Vizualizace: krb zapuštěný v nice podélné zdi, přímo před komínem"
    },
    {
     "src": "img/V10/pohled_16.webp",
     "nazev": "Vizualizace: otočený žebřík vede rovnou na hranu ochozu nad kuchyní"
    },
    {
     "src": "img/V10/pohled_17.webp",
     "nazev": "Vizualizace: obývák otevřený do krovu mezi oběma ochozy"
    },
    {
     "src": "img/V10/pohled_18.webp",
     "nazev": "Vizualizace: krb v nice, za ním hala s točitými schody"
    },
    {
     "src": "img/V10/pohled_19.webp",
     "nazev": "Vizualizace: od jídelny ke kuchyni pod ochozem"
    },
    {
     "src": "img/V10/pohled_20.webp",
     "nazev": "Vizualizace: z předsíně podél prodloužené řady skříní"
    },
    {
     "src": "img/V10/pohled_21.webp",
     "nazev": "Vizualizace: od krbu na jídelnu a kuchyni"
    },
    {
     "src": "img/V10/pohled_22.webp",
     "nazev": "Vizualizace: hala s točitými schody"
    },
    {
     "src": "img/V10/pohled_23.webp",
     "nazev": "Vizualizace: ochoz nad kuchyní, výstup ze žebříku přes hranu"
    },
    {
     "src": "img/V10/pohled_24.webp",
     "nazev": "Vizualizace: ochoz nad kuchyní s knihovnou podél štítu"
    },
    {
     "src": "img/V10/pohled_25.webp",
     "nazev": "Vizualizace: ochoz s knihovnou"
    },
    {
     "src": "img/V10/pohled_26.webp",
     "nazev": "Vizualizace: z ochozu přes obývák k ochozu nad kuchyní"
    },
    {
     "src": "img/V10/pohled_27.webp",
     "nazev": "Vizualizace: pokoj 3.01 u západního štítu"
    },
    {
     "src": "img/V10/pohled_28.webp",
     "nazev": "Vizualizace: pracovna 2.02"
    },
    {
     "src": "img/V10/pohled_29.webp",
     "nazev": "Vizualizace: pokoj 2.01 do ulice"
    },
    {
     "src": "img/V10/pohled_30.webp",
     "nazev": "Vizualizace: koupelna 2"
    },
    {
     "src": "img/V10/pohled_31.webp",
     "nazev": "Vizualizace: technická místnost pod vikýřem"
    },
    {
     "src": "img/V10/pohled_32.webp",
     "nazev": "Vizualizace: z ulice"
    },
    {
     "src": "img/V10/pohled_33.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    },
    {
     "src": "img/V10/pohled_34.webp",
     "nazev": "Krb zapuštěný ve zdi"
    },
    {
     "src": "img/V10/pohled_35.webp",
     "nazev": "Žebřík na hranu ochozu"
    },
    {
     "src": "img/V10/pohled_36.webp",
     "nazev": "Obývák otevřený do krovu"
    },
    {
     "src": "img/V10/pohled_37.webp",
     "nazev": "Krb a hala se schody"
    },
    {
     "src": "img/V10/pohled_38.webp",
     "nazev": "Kuchyně pod ochozem"
    },
    {
     "src": "img/V10/pohled_39.webp",
     "nazev": "Předsíň a řada skříní"
    },
    {
     "src": "img/V10/pohled_40.webp",
     "nazev": "Hala s točitými schody"
    },
    {
     "src": "img/V10/pohled_41.webp",
     "nazev": "Ochoz s knihovnou"
    },
    {
     "src": "img/V10/pohled_42.webp",
     "nazev": "Z ochozu přes obývák"
    },
    {
     "src": "img/V10/pohled_43.webp",
     "nazev": "Ochoz nad kuchyní"
    },
    {
     "src": "img/V10/pohled_44.webp",
     "nazev": "Ochoz nad kuchyní k žebříku"
    },
    {
     "src": "img/V10/pohled_45.webp",
     "nazev": "Pokoj 3.01"
    },
    {
     "src": "img/V10/pohled_46.webp",
     "nazev": "Pracovna 2.02"
    },
    {
     "src": "img/V10/pohled_47.webp",
     "nazev": "Pokoj 2.01"
    },
    {
     "src": "img/V10/pohled_48.webp",
     "nazev": "Chodba"
    },
    {
     "src": "img/V10/pohled_49.webp",
     "nazev": "Koupelna 2"
    },
    {
     "src": "img/V10/pohled_50.webp",
     "nazev": "Technická místnost"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Vstup do bytu 2.NP",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Schodiště do 2.NP",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.07,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 16.76,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pracovna",
     "st": "NP2",
     "a": 10.25,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Hala s točitými schody",
     "st": "NP2",
     "a": 10.3,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Chodba",
     "st": "NP2",
     "a": 7.97,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývák s jídelnou",
     "st": "NP2",
     "a": 25.13,
     "h": 5.07,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Kuchyně s předsíní",
     "st": "NP2",
     "a": 16.77,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.76,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Šatna",
     "st": "NP2",
     "a": 6.67,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 10.99,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Špajz",
     "st": "NP2",
     "a": 5.43,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.65,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 6.0,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Schodiště a vstup",
     "st": "NP2",
     "a": 14.71,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 20.1,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Ochoz s knihovnou",
     "st": "PUDA",
     "a": 26.28,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz nad kuchyní",
     "st": "PUDA",
     "a": 16.77,
     "h": 2.35,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 10 (studie): úprava V9 – otočený žebřík na hranu ochozu, delší řada skříní, krb zapuštěný ve zdi</h2>\n<p>Zadání (30. 11. 2026), vychází z V9:</p>\n<ul><li>\nstrmý žebřík na ochoz nad kuchyní otočit o 90° a klidně ho vést na okraj ochozu (ochoz se může trochu zúžit);\n</li><li>\nv kuchyni přidat ještě jednu vysokou skříň, aby se řada prodloužila;\n</li><li>\nkrb zapustit do stěny jako designový prvek, aby byl zároveň blíž ke komínu.\n</li></ul>\n<p>Výšky jsou stejné jako ve V8 a V9: 2.NP +3,03, zadní trakt +2,71, podkroví a ochozy +5,75 (podhled +5,53).</p>\n<p><strong>Střecha se nepřekrývá:</strong> tepelná izolace je mezi krokvemi a pod nimi, se sádrokartonem. Vnitřní šikmina je proto o 0,20 m níž než spodní líc stávající střechy (svisle 0,45 m pod horním lícem krytiny). Uliční fasáda a podélná zeď končí na koruně +5,65 (horní líc vazných trámů) a šikmina začíná hned nad ní. Pod hřebenem je v podkroví 2,35 m, na y 2,0 1,16 m, na y 4,5 1,67 m a na y 5,0 1,28 m. Plný strop 2 m je jen v pásu asi 0,9 m u hřebene. Příčky zadního traktu končí u podélné zdi pod spodním lícem pozednice a vestavěné skříně v chodbě pod spodním lícem vazných trámů (+5,44), takže se s krovem nekříží.</p>\n<h3>Co se změnilo proti V9</h3>\n<ul><li>\n<strong>Strmý žebřík otočený o 90°:</strong>\n<ul><li>\nStojí v obýváku těsně před koncem řady vysokých skříní (x 16,31–16,89, y 4,15–4,70). Leze se k východu a vystupuje se rovnou přes hranu ochozu.\n</li><li>\nPoklop ve stropu odpadá. V zábradlí na hraně ochozu je mezera 0,55 m pro výstup a štěřiny žebříku pokračují 1 m nad podlahu ochozu jako madla.\n</li><li>\nSklon je 78°, 10 stupňů po 27,2 cm.\n</li><li>\nNad výstupem je 1,51–1,95 m, uprostřed žebříku 1,73 m (ve V9 1,71 m nad poklopem), včetně izolace pod krokvemi. Žebřík je proto o kus jižněji než skříně, blíž k hřebeni.\n</li><li>\nPata žebříku nepřekáží: jídelní stůl je u ulice, předsíň zůstává volná.\n</li></ul>\n</li><li>\n<strong>Ochoz nad kuchyní 3.03 (16,8 m², ve V9 17,6 m²):</strong> je o 0,15 m užší, hrana je na x 16,95. Knihovna podél štítu, křeslo a lampa jsou beze změny.\n</li><li>\n<strong>Kuchyně s předsíní 2.06 (16,8 m²):</strong> řada vysokých skříní do stropu je o jednu skříň delší (x 16,95–17,55, na místě bývalého žebříku). Za ní je lednice a další 3 skříně až ke štítu.\n</li><li>\n<strong>Krb zapuštěný ve zdi:</strong>\n<ul><li>\nV podélné zdi je nika 1,70 × 1,70 m, hluboká 0,22 m. Zeď je silná 0,45 m, zůstane z ní 0,23 m.\n</li><li>\nKrb je uprostřed niky přímo před komínem (x 12,85–13,95, komín je za zdí na x 12,95–13,45). Z líce zdi vystupuje jen 0,25 m.\n</li><li>\nPo stranách niky je místo na polena.\n</li><li>\nKouřovod vede rovně dozadu přes zeď do komína. Plášť nad krbem odpadá a stěna nad nikou zůstává čistá až do krovu.\n</li><li>\nKrb je o 0,45 m blíž k hale a obývák je díky tomu o něco volnější. Pohovka a stolek jsou posunuté s ním.\n</li></ul>\n</li><li>\n<strong>Obývák s jídelnou 2.05 (25,1 m²)</strong> je dál celý otevřený do krovu (x 12,60–16,95).\n</li><li>\nZbytek je beze změny proti V9: ochoz s knihovnou, točité schody v hale, pracovna, zadní trakt a vikýř.\n</li></ul>\n<h3>Plochy</h3>\n<ul><li>\n<strong>2.NP bez pokoje nad průjezdem má 151,4 m²:</strong>\n<ul><li>\nhlavní trakt: pokoj 16,8, pracovna 10,3, hala se schody 10,3, chodba 8,0, obývák 25,1, kuchyně 16,8;\n</li><li>\nzadní trakt 64,2 m² jako ve V8 a V9.\n</li></ul>\n</li><li>\n<strong>Podkroví a ochozy mají 63,2 m²:</strong> 3.01 20,1, 3.02 ochoz s knihovnou 26,3 a 3.03 ochoz nad kuchyní 16,8 m².\n</li><li>\n<strong>Celkem bez N.01:</strong> 214,6 m².\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Nika pro krb:</strong>\n<ul><li>\nOslabuje nosnou podélnou zeď (0,45 → 0,23 m v šířce 1,70 m). Nad nikou je potřeba překlad. Velikost niky a překlad musí posoudit statik.\n</li><li>\nKouřovod do komína musí posoudit kominík, včetně odstupu od hořlavých hmot.\n</li><li>\nPro zapuštění se hodí krbová vložka s obestavbou z nehořlavého materiálu.\n</li></ul>\n</li><li>\n<strong>Žebřík:</strong>\n<ul><li>\nPři sklonu 78° se leze čelem k žebříku.\n</li><li>\nVýstup přes hranu ochozu je bez poklopu, mezera v zábradlí by mohla mít branku nebo řetěz.\n</li><li>\nPřípadně by šel nahradit schodišťovým žebříkem se střídavými stupni.\n</li></ul>\n</li><li>\n<strong>Statika:</strong> okraj stropu na x 12,60 potřebuje průvlak nebo nosnou stěnu (jako ve V9). Hrana stropu nad kuchyní je teď na x 16,95.\n</li><li>\n<strong>Jinak stejné jako ve V9:</strong> technická místnost, špajz, koupelna 2, průběžný vikýř a souhlas stavebního úřadu.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Procházka ve 3D:</strong> <code>web\\prochazka.html?v=V10</code> (v prohlížeči, WASD + myš; export <code>scripts\\b42_prochazka_export.py</code>).\n</li><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V10_rekonstrukce.blend</code> (kolekce <code>V10_Rekonstrukce</code>, nábytek je v <code>V10_Nabytek</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V10\\Prasklice_V10_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V10\\vykresy\\</code>\n<ul><li>\nP02–P04 půdorysy;\n</li><li>\nR01 x = 13,3 (krb v nice, komín), R02 x = 10,05 (točité schody), R03 y = 4,4 (žebřík na hranu ochozu), R04 x = 17,2 (skříně, předsíň, ochoz nad kuchyní);\n</li><li>\nV01 a V02 pohledy.\n</li></ul>\n</li><li>\n<strong>Pohledy (EEVEE):</strong> <code>bim\\varianty\\V10\\V10_pohled_*.png</code>.\n</li><li>\n<strong>Vizualizace (Cycles):</strong> <code>bim\\varianty\\V10\\V10_vizualizace_*.png</code>.\n</li><li>\n<strong>Detailní vizualizace (Cycles, 2880 × 1800, druhá sada z nových míst):</strong> <code>bim\\varianty\\V10\\V10_detail_*.png</code> (skript vizualizací s <code>-- detail</code>).\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b37_varianta10.py</code> (model, staví se z <code>Prasklice_V9_rekonstrukce.blend</code> po smazání načteného IFC);\n</li><li>\n<code>scripts\\b38_varianta10_ifc_vykresy.py</code> (IFC a výkresy, pak <code>17_export_vykresy.py … V10</code>);\n</li><li>\n<code>scripts\\b39_varianta10_pohledy.py</code> (pohledy);\n</li><li>\n<code>scripts\\b40_varianta10_vizualizace.py</code> (vizualizace, <code>-- test</code> / <code>-- final</code>).\n</li></ul>\n</li></ul>\n<h3>TZB: energie, podlahové vytápění, elektro, voda, větrání (koncepce, 2. 12. 2026)</h3>\n<p>Výkresy jsou v <code>bim\\varianty\\V10\\tzb\\</code> (PDF A3 1:100 a SVG nad půdorysy z Bonsai). Generuje je <code>scripts\\b41_tzb_varianty.py V10</code>.</p>\n<ul><li>\n<strong>T00 Energetická bilance:</strong> tepelné ztráty po místnostech, zdroj tepla, roční spotřeba, příkon elektro, předpoklady a co je nutné ověřit.\n</li><li>\n<strong>T01, T02 Podlahové vytápění 2.NP a podkroví:</strong> 16 okruhů. R1 v technické místnosti má 7 okruhů, R2 ve vestavěné skříni v chodbě 2.04 má 9 okruhů. Rozteč je 100–200 mm, nejdelší okruh má asi 86 m. Špajz a technická místnost jsou bez podlahovky. V podkroví se topí jen tam, kde je světlá výška aspoň 1,0 m.\n</li><li>\n<strong>T03, T04 Elektro:</strong> rozvaděč RB je v hale 2.13. Výkresy ukazují světla, vypínače, zásuvky, pevné přívody spotřebičů, datové zásuvky a hlásiče požáru. Je tam i 21 okruhů rozvaděče a příkonová bilance.\n</li><li>\n<strong>T05 Voda a kanalizace:</strong> stoupačka vody V1 vede z 1.NP. Zásobník teplé vody 200 l je v technické místnosti, k oběma koupelnám vede cirkulace. Odpady jsou ve třech stoupačkách: S1 koupelna, S2 koupelna 2 a technická, S3 kuchyň.\n</li><li>\n<strong>T06, T07 Větrání:</strong> rekuperace asi 300 m³/h je v technické místnosti, sání a výfuk vedou dvorní stěnou. Přívod je asi 210 m³/h, odvod asi 200 m³/h.\n</li></ul>\n<p><strong>Hlavní čísla:</strong> tepelná ztráta bytu je asi 4,9 kW. Zdrojem je tepelné čerpadlo vzduch–voda 6 kW s venkovní jednotkou ve dvoře, krb je doplňkový zdroj. Spád je 35/30 °C. Vytápění potřebuje asi 10,5 MWh tepla ročně. Elektřiny se za rok spotřebuje asi 7,5 MWh, včetně teplé vody a domácnosti. Soudobý příkon je asi 13,4 kW, takže stačí hlavní jistič 3×25 A. Plyn není potřeba.</p>\n<p>Krb je v nice podélné zdi. Podlahovka vynechává 0,4 m kolem niky a předložky. Žebřík stojí v obýváku na hraně ochozu.</p>\n<p><strong>Předpoklady k ověření:</strong></p>\n<ul><li>\nUliční fasáda zůstává bez zateplení (U 1,30) a je to největší únik tepla. Dvorní stěna, vikýř a východní štít jsou zateplené 140 mm.\n</li><li>\nStřecha je zateplená mezi a pod krokvemi (U 0,16). Přízemí je temperované na 15 °C.\n</li><li>\nStatik musí posoudit přitížení stávajícího stropu podlahovkou: suchý systém asi 40 kg/m², anhydrit asi 75 kg/m².\n</li><li>\nLežaté odpady v podlaze zadního traktu potřebují skladbu podlahy aspoň 12 cm.\n</li><li>\nVenkovní jednotka tepelného čerpadla ve dvoře: ověřit hluk, souhlas souseda a stavební úřad.\n</li><li>\nU distributora ověřit kapacitu přípojky a sazbu pro tepelné čerpadlo.\n</li></ul>",
   "rendery": {
    "ulice": "img/V10/ulice.webp",
    "dvur": "img/V10/dvur.webp",
    "rez_1np": "img/V10/rez_1np.webp",
    "rez_2np": "img/V10/rez_2np.webp",
    "rez_podkrovi": "img/V10/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – schodiště do patra",
      "src": "img/V10/vykres_P02.webp",
      "pdf": "pdf/V10/V10_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V10/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Vstup do bytu 2.NP",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Schodiště do 2.NP",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
      "src": "img/V10/vykres_P03.webp",
      "pdf": "pdf/V10/V10_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V10/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.07,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 16.76,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pracovna",
       "st": "NP2",
       "a": 10.25,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Hala s točitými schody",
       "st": "NP2",
       "a": 10.3,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Chodba",
       "st": "NP2",
       "a": 7.97,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývák s jídelnou",
       "st": "NP2",
       "a": 25.13,
       "h": 5.07,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Kuchyně s předsíní",
       "st": "NP2",
       "a": 16.77,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.76,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Šatna",
       "st": "NP2",
       "a": 6.67,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 10.99,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Špajz",
       "st": "NP2",
       "a": 5.43,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.65,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 6.0,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Schodiště a vstup",
       "st": "NP2",
       "a": 14.71,
       "h": 2.71,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
      "src": "img/V10/vykres_P04.webp",
      "pdf": "pdf/V10/V10_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V10/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 20.1,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Ochoz s knihovnou",
       "st": "PUDA",
       "a": 26.28,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz nad kuchyní",
       "st": "PUDA",
       "a": 16.77,
       "h": 2.35,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V11",
   "nazev": "Varianta 11",
   "kratky": "V11",
   "typ": "studie",
   "datum": "12. 12. 2026",
   "shrnuti": "Úprava V10: obývák s kuchyní je delší o jedno okno, nad ním jsou volné 2 vazné trámy, žebřík na ochoz stojí v rohu kuchyňské linky a z přízemí vede nové schodiště od dveří na dvůr přímo ke kuchyni.",
   "body": [
    "Obývák s jídelnou má 36,2 m² (ve V10 25,1 m²) a o jedno okno do ulice víc. S kuchyní je to jeden prostor o 53 m².",
    "Ochoz s knihovnou je kratší (19,3 m², ve V10 26,3 m²), takže v otevřeném prostoru zůstávají vidět 2 vazné trámy.",
    "Pokoje do ulice jsou menší: pokoj 2.01 má 10,5 m², pracovna 2.02 má 9,2 m² a tvar L kolem točitých schodů. Každý má 1 okno a vlastní dveře z chodby.",
    "Strmý žebřík na ochoz nad kuchyní stojí v koutě u štítu na konci řady vysokých skříní. Vystupuje se pod hřeben, kde je 1,9 m.",
    "Varná deska je v lince podél štítu vedle dřezu. Ostrůvek má přesah 0,30 m a u něj 3 barové stoličky.",
    "Schodiště z přízemí začíná u dvora, vede podél štítu a nahoře se stočí přímo ke dveřím do kuchyně.",
    "Z místnosti 1.10 vedou nové dveře na dvůr, stávající okno vedle nich se zúží.",
    "Krb v nice, točité schody, pokoj v podkroví a zadní trakt jsou stejné jako ve V10.",
    "Zabydlení (13. a 16. 12. 2026): pohovka čelem k promítací stěně mezi obývákem a pracovnou (projektor s krátkou projekcí na skříňce), jídelní stůl pro 6 napříč u oken, kytky a světýlka na trámech, u krbu velký fíkus, hrací deka.",
    "Kávový bar s pákovým kávovarem, mlýnkem, hrnky a vlastním malým dřezem stojí v obýváku vedle krbu, na stěně ke koupelně 2.09 (voda a odpad jsou hned za zdí). V kuchyni je velká lednice 0,91 m, vedle ní vestavný konvektomat ve výšce očí a potravinová skříň. Kuchyňský robot stojí na lince, mikrovlnka je v ostrůvku.",
    "Sprchy v obou koupelnách mají niku v obkladu. Pracovna má obraz Poslední večeře 2,5 × 1,5 m, po domě jsou další obrazy a fotky.",
    "Dětský kout: postýlka a přebalovací komoda v pokoji 2.07. Úklidová nika ve špajzu, prádelní pult v technické místnosti, klávesy a kytara na ochozu 3.02.",
    "Přízemí: botník se zrcadlem, šatní skříň a kočárek ve vstupu, skříně pod schody a 2 kola v 1.10. Na dvoře je stůl s lavicemi.",
    "Vybavení má skutečné rozměry a průchody jsou zkontrolované: hlavní cesta má všude aspoň 0,80 m, nejužší místo je u žebříku (0,56–0,60 m).",
    "Nutno ověřit: hrana kratšího ochozu potřebuje vlastní průvlak, otvory ve stropech výměny a dveře na dvůr nový překlad (statik). Výkresy TZB jsou zatím jen pro V9 a V10.",
    "Vánoční výzdoba (stromek u krbu, adventní věnec, hvězdy v oknech) je ve vlastní variantě „V11 Vánoce“."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – nové schodiště a dveře na dvůr",
     "src": "img/V11/vykres_P02.webp",
     "pdf": "pdf/V11/V11_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
     "src": "img/V11/vykres_P03.webp",
     "pdf": "pdf/V11/V11_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
     "src": "img/V11/vykres_P04.webp",
     "pdf": "pdf/V11/V11_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 13,30 – krb ve zdi, komín, koupelna 2",
     "src": "img/V11/vykres_R01.webp",
     "pdf": "pdf/V11/V11_R01_Pricny_rez_x_13_3_krb_zapusteny_ve_zdi_komin_spajz_koupelna_2_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 10,05 – točité schody, ochoz",
     "src": "img/V11/vykres_R02.webp",
     "pdf": "pdf/V11/V11_R02_Pricny_rez_x_10_05_tocite_schody_hala_ochoz_s_knihovnou.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 4,40 – 2 volné vazné trámy, žebřík",
     "src": "img/V11/vykres_R03.webp",
     "pdf": "pdf/V11/V11_R03_Podelny_rez_y_4_4_2_volne_vazne_tramy_ochoz_s_knihovnou_zebrik_u_stitu.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 19,00 – schodiště z 1.NP, kuchyně",
     "src": "img/V11/vykres_R04.webp",
     "pdf": "pdf/V11/V11_R04_Pricny_rez_x_19_0_schodiste_z_1NP_predsin_kuchyne_ochoz.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/V11/vykres_V01.webp",
     "pdf": "pdf/V11/V11_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – vikýř, dveře na dvůr",
     "src": "img/V11/vykres_V02.webp",
     "pdf": "pdf/V11/V11_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": "prochazka.html?v=V11&t=1797420272",
   "pohledy": [
    {
     "src": "img/V11/pohled_1.webp",
     "nazev": "Vizualizace: obývák s kuchyní, 2 volné vazné trámy a zkrácený ochoz"
    },
    {
     "src": "img/V11/pohled_2.webp",
     "nazev": "Vizualizace: obývák otevřený do krovu, od ostrůvku k točitým schodům"
    },
    {
     "src": "img/V11/pohled_3.webp",
     "nazev": "Vizualizace: od točitých schodů přes obývák ke kuchyni"
    },
    {
     "src": "img/V11/pohled_4.webp",
     "nazev": "Vizualizace: pohovka a promítací stěna, hrací deka"
    },
    {
     "src": "img/V11/pohled_5.webp",
     "nazev": "Vizualizace: krb v nice, fíkus, kytky a světýlka na trámech"
    },
    {
     "src": "img/V11/pohled_6.webp",
     "nazev": "Vizualizace: kávový bar u krbu s vlastním dřezem"
    },
    {
     "src": "img/V11/pohled_7.webp",
     "nazev": "Vizualizace: krb v nice a hala s točitými schody"
    },
    {
     "src": "img/V11/pohled_8.webp",
     "nazev": "Vizualizace: od jídelny ke kuchyni"
    },
    {
     "src": "img/V11/pohled_9.webp",
     "nazev": "Vizualizace: roh kuchyňské linky, za panelem je žebřík"
    },
    {
     "src": "img/V11/pohled_10.webp",
     "nazev": "Vizualizace: žebřík v koutě u štítu, z předsíně"
    },
    {
     "src": "img/V11/pohled_11.webp",
     "nazev": "Vizualizace: ochoz nad kuchyní, výstup ze žebříku"
    },
    {
     "src": "img/V11/pohled_12.webp",
     "nazev": "Vizualizace: z ochozu přes volné trámy ke kuchyni"
    },
    {
     "src": "img/V11/pohled_13.webp",
     "nazev": "Vizualizace: zkrácený ochoz s knihovnou"
    },
    {
     "src": "img/V11/pohled_14.webp",
     "nazev": "Vizualizace: hala s točitými schody"
    },
    {
     "src": "img/V11/pohled_15.webp",
     "nazev": "Vizualizace: menší pokoj 2.01"
    },
    {
     "src": "img/V11/pohled_16.webp",
     "nazev": "Vizualizace: pracovna 2.02 ve tvaru L"
    },
    {
     "src": "img/V11/pohled_17.webp",
     "nazev": "Vizualizace: linka s varnou deskou, troubou a dřezem"
    },
    {
     "src": "img/V11/pohled_18.webp",
     "nazev": "Vizualizace: velká lednice, konvektomat a potravinová skříň"
    },
    {
     "src": "img/V11/pohled_19.webp",
     "nazev": "Vizualizace: pracovna s Poslední večeří (2,5 × 1,5 m)"
    },
    {
     "src": "img/V11/pohled_20.webp",
     "nazev": "Vizualizace: ochoz 3.02: klávesy a kytara"
    },
    {
     "src": "img/V11/pohled_21.webp",
     "nazev": "Vizualizace: přízemí 1.10: úložné skříně pod schody a kola"
    },
    {
     "src": "img/V11/pohled_22.webp",
     "nazev": "Vizualizace: posezení na dvoře"
    },
    {
     "src": "img/V11/pohled_23.webp",
     "nazev": "Vizualizace: koupelna s vanou, dvěma umyvadly, WC a sprchou"
    },
    {
     "src": "img/V11/pohled_24.webp",
     "nazev": "Vizualizace: koupelna 2 se sprchou a WC"
    },
    {
     "src": "img/V11/pohled_25.webp",
     "nazev": "Vizualizace: šatna"
    },
    {
     "src": "img/V11/pohled_26.webp",
     "nazev": "Vizualizace: špajz"
    },
    {
     "src": "img/V11/pohled_27.webp",
     "nazev": "Vizualizace: technická místnost"
    },
    {
     "src": "img/V11/pohled_28.webp",
     "nazev": "Vizualizace: pokoj do dvora"
    },
    {
     "src": "img/V11/pohled_29.webp",
     "nazev": "Vizualizace: pokoj v podkroví"
    },
    {
     "src": "img/V11/pohled_30.webp",
     "nazev": "Vizualizace: vstup v přízemí s věšákem a lavicí"
    },
    {
     "src": "img/V11/pohled_31.webp",
     "nazev": "Vizualizace: schodiště v 1.10, nástup u dvora"
    },
    {
     "src": "img/V11/pohled_32.webp",
     "nazev": "Vizualizace: nové dveře z 1.10 na dvůr"
    },
    {
     "src": "img/V11/pohled_33.webp",
     "nazev": "Vizualizace: výstup ze schodů u dveří do kuchyně"
    },
    {
     "src": "img/V11/pohled_34.webp",
     "nazev": "Vizualizace: z ulice"
    },
    {
     "src": "img/V11/pohled_35.webp",
     "nazev": "Vizualizace: ze dvora, nové dveře vlevo"
    },
    {
     "src": "img/V11/pohled_36.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    },
    {
     "src": "img/V11/pohled_37.webp",
     "nazev": "Obývák a 2 volné trámy"
    },
    {
     "src": "img/V11/pohled_38.webp",
     "nazev": "Kuchyně pod ochozem"
    },
    {
     "src": "img/V11/pohled_39.webp",
     "nazev": "Kout se žebříkem"
    },
    {
     "src": "img/V11/pohled_40.webp",
     "nazev": "Schodiště z 1.NP, nástup"
    },
    {
     "src": "img/V11/pohled_41.webp",
     "nazev": "Schodiště, výstup ke kuchyni"
    },
    {
     "src": "img/V11/pohled_42.webp",
     "nazev": "Dveře na dvůr"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Vstup do bytu 2.NP",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Schodiště do 2.NP",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.07,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 10.54,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pracovna",
     "st": "NP2",
     "a": 9.15,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Hala s točitými schody",
     "st": "NP2",
     "a": 6.33,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Chodba",
     "st": "NP2",
     "a": 8.35,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývák s jídelnou",
     "st": "NP2",
     "a": 36.22,
     "h": 5.07,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Kuchyně s předsíní",
     "st": "NP2",
     "a": 16.77,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.76,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Šatna",
     "st": "NP2",
     "a": 6.67,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 10.99,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Špajz",
     "st": "NP2",
     "a": 5.43,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.65,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 6.0,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Schodiště a vstup",
     "st": "NP2",
     "a": 14.71,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 20.1,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Ochoz s knihovnou",
     "st": "PUDA",
     "a": 19.33,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz nad kuchyní",
     "st": "PUDA",
     "a": 16.77,
     "h": 2.35,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 11 (studie): úprava V10 – větší obývák s kuchyní, 2 volné trámy, žebřík v rohu linky, nové schodiště z přízemí</h2>\n<p>Zadání (12. 12. 2026), vychází z V10 a z náčrtu do půdorysu:</p>\n<ul><li>\nobývák s kuchyní rozšířit o jedno okno a zmenšit dva pokoje do ulice;\n</li><li>\nzkrátit ochoz nad obývákem, aby ve vzduchu zůstaly volné 2 trámy;\n</li><li>\nstrmý žebřík na ochoz nad kuchyní přesunout do rohu kuchyňské linky;\n</li><li>\nv místnosti 1.10 udělat schodiště podle výkresu místnosti 115 a přidat dveře na dvůr.\n</li></ul>\n<p>Výšky jsou stejné jako ve V10: 2.NP +3,03, zadní trakt +2,71, podkroví a ochozy +5,75 (podhled +5,53).</p>\n<h3>Co se změnilo proti V10</h3>\n<ul><li>\n<strong>Obývák s jídelnou 2.05 (36,2 m², ve V10 25,1 m²):</strong>\n<ul><li>\nZačíná už na x 10,02 a má o jedno okno do ulice víc (x 10,55–11,45). U něj je čtecí kout s křeslem a knihovnou.\n</li><li>\nS kuchyní 2.06 (16,8 m²) je to jeden prostor o 53 m² se 4 okny do ulice.\n</li></ul>\n</li><li>\n<strong>Dva volné vazné trámy:</strong> ochoz s knihovnou 3.02 končí na x 11,40 místo 12,60. V otevřeném prostoru mezi ochozy (5,55 m) jsou vidět trámy na x 12,09 a 16,02. Ochoz má 19,3 m² (ve V10 26,3 m²).\n</li><li>\n<strong>Pokoj 2.01 (10,5 m², ve V10 16,8 m²):</strong> 1 okno, postel 1,40 × 2,00 m, skříň 1,25 m a stolek. Příčka mezi pokoji je na x 7,22 mezi 1. a 2. oknem.\n</li><li>\n<strong>Pracovna 2.02 (9,2 m², ve V10 10,3 m²):</strong> 1 okno, tvar L kolem točitých schodů, vejde se i postel 0,90 × 2,00 m. Dveře má z chodby. Točité schody zůstaly na místě.\n</li><li>\n<strong>Strmý žebřík v rohu kuchyňské linky:</strong>\n<ul><li>\nStojí v koutě u štítu na konci řady vysokých skříní (x 19,23–19,78, y 4,30–4,88). Od kuchyně ho kryje panel ve stejném dekoru, otevřený je do předsíně.\n</li><li>\nSklon je 78°, 10 stupňů po 27,2 cm. Leze se k jihu a vystupuje se pod hřeben, kde je 1,88 m a víc (ve V10 1,73 m).\n</li><li>\nVe stropě je otvor 0,67 × 0,90 m se zábradlím ze západu a severu. Na hraně ochozu k obýváku je zábradlí souvislé.\n</li><li>\nKnihovna na ochozu je o kus kratší, aby byl před výstupem volný prostor.\n</li><li>\nŘada skříní je o jednu kratší: 3 vysoké skříně a lednice. Linka podél štítu má 3,6 m a je v ní dřez, varná deska s troubou a digestoř.\n</li></ul>\n</li><li>\n<strong>Schodiště z přízemí (1.10 → 2.13):</strong>\n<ul><li>\nNástup je u dvora vedle nových dveří. Rovné rameno stoupá podél štítu k podélné zdi a nahoře se 3 kosými stupni stočí ke dveřím do kuchyně.\n</li><li>\nMá 16 × 169 mm, šířka stupně 260 mm, šířka ramene 1,02–1,22 m. U paty je volno 1,25–1,40 m.\n</li><li>\nNad výstupem je 2,37–2,74 m. Pod ramenem je úložný prostor.\n</li></ul>\n</li><li>\n<strong>Dveře z 1.10 na dvůr:</strong> 0,91 × 2,10 m vlevo u zdi. Stávající okno vedle nich se zúží na 0,52 m, horní hrana otvoru zůstává.\n</li><li>\n<strong>Dveře ze schodiště do kuchyně</strong> jsou posunuté o 0,80 m na západ (x 17,50–18,30), aby byly přímo u výstupu ze schodů.\n</li><li>\n<strong>Beze změny:</strong> krb v nice, pokoj 3.01, vikýř, zadní trakt (pokoj, šatna, koupelny, špajz, technická místnost).\n</li></ul>\n<h3>Vybavení a průchody (kontrola 12. 12. 2026)</h3>\n<ul><li>\n<strong>Varná deska</strong> je v lince podél štítu, ne na ostrůvku:\n<ul><li>\nMezi dřezem a varnou deskou je 0,72 m plochy, za varnou deskou další 1 m. Digestoř je 0,65 m nad deskou.\n</li><li>\nOstrůvek má pracovní plochu a zásuvky (v jedné je mikrovlnka). Deska přesahuje 0,30 m směrem do obýváku, u ní jsou 3 barové stoličky (16. 12.).\n</li></ul>\n</li><li>\n<strong>Opravené rozměry:</strong>\n<ul><li>\njídelní stůl je dál od oken, za židlemi u oken zbývá asi 0,60 m;\n</li><li>\npokoj 2.01: skříň už nestojí proti posteli, průchod je 0,76 m (dřív 0,58 m);\n</li><li>\npokoj 2.07: noční stolek už nestojí ve dveřích ze šatny, stůl nezasahuje do postele;\n</li><li>\nšpajz: ulička 0,60 m (dřív 0,52 m), šatna 0,66 m (dřív 0,61 m);\n</li><li>\ntechnická místnost: rekuperace už nevisí v cestě u dveří;\n</li><li>\nkoupelna 2.11: vstup do sprchy je 0,76 m;\n</li><li>\nochoz 3.02: křeslo stojí dál od šikminy.\n</li></ul>\n</li><li>\n<strong>Nejužší místa, kudy se chodí:</strong> pata žebříku 0,60 m, výstup ze žebříku na ochoz 0,56 m, ulička ve špajzu 0,60 m, koupelna 2.11 mezi WC a sušákem 0,60 m. Hlavní cesta schodiště – kuchyně – obývák – chodba má všude aspoň 0,80 m (světlost dveří).\n</li><li>\n<strong>Vnitřní dveře</strong> nejsou v modelu zakreslené jako křídla, jen jako otvory. Směr otevírání je potřeba dořešit, hlavně u koupelen a technické místnosti.\n</li></ul>\n<h3>Zabydlení (13. 12. 2026)</h3>\n<ul><li>\n<strong>Obývák:</strong>\n<ul><li>\nPohovka stojí čelem k západní stěně mezi obývákem a pracovnou. Na ní je promítací plocha 2,40 × 1,35 m (16 : 9, asi 108″), spodní hrana 0,80 m nad podlahou, od pohovky asi 3 m.\n</li><li>\nProjektor s ultrakrátkou projekcí stojí na nízké skříňce pod plátnem, takže není potřeba držák na stropě ani kabel přes místnost. Vedle jsou 2 reproduktory.\n</li><li>\nJídelní stůl 1,6 × 0,9 m pro 6 stojí napříč u oken (úprava 16. 12., aby se k ostrůvku vešly barové stoličky). Od barových stoliček je 0,65 m, od opěradla pohovky 0,40 m. Křeslo u krbu a knihovna v obýváku nejsou.\n</li><li>\nMezi konferenčním stolkem a plátnem je hrací deka s hračkami, u krbu velký fíkus. Na obou volných trámech jsou kytky a světýlka. Vánoční stromek, adventní věnec a hvězdy v oknech jsou ve vánoční variantě V11V.\n</li><li>\n<strong>Kávový bar</strong> (16. 12.) stojí vedle krbu na severní stěně obýváku (x 11,30–12,45 m, šířka 1,15 m). Spodní skříňka se zásuvkami, pracovní deska ve výšce 0,94 m, záda z dubových lamel s policemi na hrnky a dózy, nahoře dubová police s LED. Má vlastní malý dřez. Voda a odpad se napojí přímo ze stěny koupelny 2.09, která je za zdí. Ke krbové nice zůstává 0,10 m. Je tam pákový kávovar, mlýnek, hrnky, šálky a dózy s kávou.\n</li></ul>\n</li><li>\n<strong>Kuchyň:</strong>\n<ul><li>\nV řadě vysokých skříní je velká dvoudveřová lednice (šířka 0,91 m). Vedle ní je sloupec 0,60 m s vestavným konvektomatem (kombinovaná parní trouba) ve výšce očí, 0,80–1,42 m nad podlahou, pod ním 2 zásuvky. Poslední je potravinová skříň 0,65 m (16. 12., místo kávového koutu).\n</li><li>\nKonvektomat potřebuje samostatný okruh 16 A. Pokud bude s přívodem vody, je k němu potřeba přivést vodu (jinak má vlastní nádržku).\n</li><li>\nKuchyňský robot stojí na lince za varnou deskou. Mikrovlnka je v zásuvce ostrůvku.\n</li></ul>\n</li><li>\n<strong>Sprchy:</strong> v obou koupelnách je v obkladu nika 0,29 × 0,50 m, hluboká 80 mm (ve 120 mm příčce mezi koupelnou a technickou místností / WC). Statik a instalatér musí potvrdit, že v příčce v tom místě nevedou trubky.\n</li><li>\n<strong>Obrazy:</strong> v pracovně 2.02 visí nad postelí reprodukce Poslední večeře 2,5 × 1,5 m. Je to volné dílo, obrázek je z Wikimedia Commons. Další obrazy a fotky jsou v obýváku, na chodbě, v hale, v pokoji 2.07, ve vstupu a podél schodů v 1.10.\n</li><li>\n<strong>Hudba:</strong> digitální piano, lavička a kytara na stojanu jsou na ochozu 3.02 podél zábradlí. Křeslo s lampou zůstává.\n</li><li>\n<strong>Dětský kout:</strong> postýlka 0,60 × 1,20 m pod oknem v pokoji 2.07 a přebalovací komoda u západní stěny.\n</li><li>\n<strong>Úklid a prádlo:</strong>\n<ul><li>\nVe špajzu je otevřená nika na vysavač, mop, smeták, kbelík a žehlicí prkno.\n</li><li>\nV technické místnosti je pult na skládání prádla s koši pod ním a sušák na zdi.\n</li></ul>\n</li><li>\n<strong>Přízemí:</strong>\n<ul><li>\nVe vstupu 1.04 je botník se zrcadlem, šatní skříň a místo pro kočárek.\n</li><li>\nV 1.10 jsou pod nižší částí schodů 3 skříně s dvířky. Pod vyšší částí stojí 2 kola.\n</li></ul>\n</li><li>\n<strong>Dvůr:</strong> stůl s lavicemi pro 6 až 8 lidí, květináče u dveří a světlo na zdi.\n</li><li>\n<strong>Cvičení:</strong> zatím vynechané.\n</li><li>\n<strong>Průchody:</strong> kontrola po zabydlení prošla. Nejužší místa jsou stejná jako dřív (u žebříku 0,56–0,60 m). Mezi postýlkou a postelí v 2.07 je 0,76 m, u prádelního pultu v technické místnosti 0,63 m.\n</li></ul>\n<h3>Plochy</h3>\n<ul><li>\n<strong>2.NP bez pokoje nad průjezdem má 151,6 m²</strong>, z toho zadní trakt 64,2 m².\n</li><li>\n<strong>Podkroví a ochozy mají 56,2 m²:</strong> 3.01 20,1, 3.02 19,3 a 3.03 16,8 m².\n</li><li>\n<strong>Celkem bez N.01:</strong> 207,8 m² (V10 214,6 m²).\n</li></ul>\n<h3>Nutno ověřit</h3>\n<ul><li>\n<strong>Statika:</strong>\n<ul><li>\nHrana ochozu na x 11,40 už neleží u vazného trámu ani nad příčkou. Potřebuje vlastní průvlak napříč domem (asi 5,7 m) uložený na uliční a podélné zdi.\n</li><li>\nOtvor pro žebřík ve stropě nad kuchyní a větší otvor pro schodiště ve stropě zadního traktu potřebují výměny.\n</li><li>\nNové dveře na dvůr: otvor se stávajícím oknem je dohromady asi 1,43 m široký a potřebuje nový překlad v obvodové zdi.\n</li><li>\nNika pro krb a překlad nad ní jsou stejné jako ve V10.\n</li></ul>\n</li><li>\n<strong>Schodiště:</strong> kosé stupně jsou u vnitřní hrany úzké. Přesný tvar a zábradlí určí projektant.\n</li><li>\n<strong>Žebřík:</strong> při sklonu 78° se leze čelem k žebříku. Otvor v ochozu by mohl mít poklop nebo branku.\n</li><li>\n<strong>Dvůr:</strong> výška terénu u nových dveří je jen orientační podle skenu, případně bude potřeba schod.\n</li><li>\n<strong>TZB:</strong> výkresy vytápění, elektro, vody a větrání jsou zatím jen pro V9 a V10. Pro V11 je potřeba je upravit.\n</li></ul>\n<h3>Soubory</h3>\n<ul><li>\n<strong>Procházka ve 3D:</strong> <code>web\\prochazka.html?v=V11</code>.\n</li><li>\n<strong>Blender:</strong> <code>blender\\Prasklice_V11_rekonstrukce.blend</code> (kolekce <code>V11_Rekonstrukce</code>, nábytek je v <code>V11_Nabytek</code>).\n</li><li>\n<strong>IFC:</strong> <code>bim\\varianty\\V11\\Prasklice_V11_rekonstrukce.ifc</code>.\n</li><li>\n<strong>Výkresy (PDF a SVG):</strong> <code>bim\\varianty\\V11\\vykresy\\</code>\n<ul><li>\nP02–P04 půdorysy;\n</li><li>\nR01 x = 13,3 (krb), R02 x = 10,05 (točité schody), R03 y = 4,4 (2 volné trámy, žebřík), R04 x = 19,0 (schodiště z 1.NP, kuchyně);\n</li><li>\nV01 a V02 pohledy.\n</li></ul>\n</li><li>\n<strong>Kontrola průchodů:</strong> <code>scripts\\b48_kontrola_pruchodu.py</code>, podrobné vybavení <code>scripts\\b47_vybaveni.py</code>.\n</li><li>\n<strong>Pohledy a vizualizace:</strong> <code>bim\\varianty\\V11\\V11_pohled_*.png</code> a <code>V11_vizualizace_*.png</code>.\n</li><li>\n<strong>Skripty:</strong>\n<ul><li>\n<code>scripts\\b43_varianta11.py</code> (model, staví se z <code>Prasklice_V10_rekonstrukce.blend</code> po smazání načteného IFC);\n</li><li>\n<code>scripts\\b44_varianta11_ifc_vykresy.py</code> (IFC a výkresy, pak <code>17_export_vykresy.py … V11</code>);\n</li><li>\n<code>scripts\\b45_varianta11_pohledy.py</code>, <code>scripts\\b46_varianta11_vizualizace.py</code>;\n</li><li>\n<code>scripts\\b42_prochazka_export.py -- final V11</code> (procházka).\n</li></ul>\n</li></ul>",
   "rendery": {
    "ulice": "img/V11/ulice.webp",
    "dvur": "img/V11/dvur.webp",
    "rez_1np": "img/V11/rez_1np.webp",
    "rez_2np": "img/V11/rez_2np.webp",
    "rez_podkrovi": "img/V11/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – nové schodiště a dveře na dvůr",
      "src": "img/V11/vykres_P02.webp",
      "pdf": "pdf/V11/V11_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V11/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Vstup do bytu 2.NP",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Schodiště do 2.NP",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
      "src": "img/V11/vykres_P03.webp",
      "pdf": "pdf/V11/V11_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V11/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.07,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 10.54,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pracovna",
       "st": "NP2",
       "a": 9.15,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Hala s točitými schody",
       "st": "NP2",
       "a": 6.33,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Chodba",
       "st": "NP2",
       "a": 8.35,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývák s jídelnou",
       "st": "NP2",
       "a": 36.22,
       "h": 5.07,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Kuchyně s předsíní",
       "st": "NP2",
       "a": 16.77,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.76,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Šatna",
       "st": "NP2",
       "a": 6.67,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 10.99,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Špajz",
       "st": "NP2",
       "a": 5.43,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.65,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 6.0,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Schodiště a vstup",
       "st": "NP2",
       "a": 14.71,
       "h": 2.71,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
      "src": "img/V11/vykres_P04.webp",
      "pdf": "pdf/V11/V11_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V11/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 20.1,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Ochoz s knihovnou",
       "st": "PUDA",
       "a": 19.33,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz nad kuchyní",
       "st": "PUDA",
       "a": 16.77,
       "h": 2.35,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V11V",
   "nazev": "Varianta 11 – Vánoce",
   "kratky": "V11 Vánoce",
   "typ": "studie",
   "datum": "16. 12. 2026",
   "shrnuti": "Varianta 11 ve vánočním: stejný dům a vybavení, navíc vánoční stromek u krbu, adventní věnec na stole a svítící hvězdy v oknech do ulice.",
   "body": [
    "Dům, dispozice, výkresy a místnosti jsou stejné jako ve Variantě 11.",
    "Místo fíkusu u krbu stojí vánoční stromek (asi 2,1 m) s ozdobami, světýlky a dárky.",
    "Na jídelním stole je adventní věnec se 4 svíčkami, v oknech do ulice visí svítící hvězdy.",
    "Vizualizace, kde je výzdoba vidět, jsou vykreslené znovu, ostatní jsou převzaté z V11. Procházka je vlastní."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – nové schodiště a dveře na dvůr",
     "src": "img/V11V/vykres_P02.webp",
     "pdf": "pdf/V11V/V11_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
     "src": "img/V11V/vykres_P03.webp",
     "pdf": "pdf/V11V/V11_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
     "src": "img/V11V/vykres_P04.webp",
     "pdf": "pdf/V11V/V11_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 13,30 – krb ve zdi, komín, koupelna 2",
     "src": "img/V11V/vykres_R01.webp",
     "pdf": "pdf/V11V/V11_R01_Pricny_rez_x_13_3_krb_zapusteny_ve_zdi_komin_spajz_koupelna_2_technicka.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 10,05 – točité schody, ochoz",
     "src": "img/V11V/vykres_R02.webp",
     "pdf": "pdf/V11V/V11_R02_Pricny_rez_x_10_05_tocite_schody_hala_ochoz_s_knihovnou.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 4,40 – 2 volné vazné trámy, žebřík",
     "src": "img/V11V/vykres_R03.webp",
     "pdf": "pdf/V11V/V11_R03_Podelny_rez_y_4_4_2_volne_vazne_tramy_ochoz_s_knihovnou_zebrik_u_stitu.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 19,00 – schodiště z 1.NP, kuchyně",
     "src": "img/V11V/vykres_R04.webp",
     "pdf": "pdf/V11V/V11_R04_Pricny_rez_x_19_0_schodiste_z_1NP_predsin_kuchyne_ochoz.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/V11V/vykres_V01.webp",
     "pdf": "pdf/V11V/V11_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever) – vikýř, dveře na dvůr",
     "src": "img/V11V/vykres_V02.webp",
     "pdf": "pdf/V11V/V11_V02_Pohled_dvorni_sever_vikyre.pdf"
    }
   ],
   "tzb": [],
   "prochazka": "prochazka.html?v=V11V&t=1797421119",
   "pohledy": [
    {
     "src": "img/V11V/pohled_1.webp",
     "nazev": "Vizualizace: obývák s kuchyní, 2 volné vazné trámy a zkrácený ochoz"
    },
    {
     "src": "img/V11V/pohled_2.webp",
     "nazev": "Vizualizace: obývák otevřený do krovu, od ostrůvku k točitým schodům"
    },
    {
     "src": "img/V11V/pohled_3.webp",
     "nazev": "Vizualizace: od točitých schodů přes obývák ke kuchyni"
    },
    {
     "src": "img/V11V/pohled_4.webp",
     "nazev": "Vizualizace: pohovka a promítací stěna, hrací deka"
    },
    {
     "src": "img/V11V/pohled_5.webp",
     "nazev": "Vizualizace: vánoční stromek u krbu, kytky a světýlka na trámech"
    },
    {
     "src": "img/V11V/pohled_6.webp",
     "nazev": "Vizualizace: kávový bar u krbu s vlastním dřezem"
    },
    {
     "src": "img/V11V/pohled_7.webp",
     "nazev": "Vizualizace: krb v nice a hala s točitými schody"
    },
    {
     "src": "img/V11V/pohled_8.webp",
     "nazev": "Vizualizace: od jídelny ke kuchyni"
    },
    {
     "src": "img/V11V/pohled_9.webp",
     "nazev": "Vizualizace: roh kuchyňské linky, za panelem je žebřík"
    },
    {
     "src": "img/V11V/pohled_10.webp",
     "nazev": "Vizualizace: žebřík v koutě u štítu, z předsíně"
    },
    {
     "src": "img/V11V/pohled_11.webp",
     "nazev": "Vizualizace: ochoz nad kuchyní, výstup ze žebříku"
    },
    {
     "src": "img/V11V/pohled_12.webp",
     "nazev": "Vizualizace: z ochozu přes volné trámy ke kuchyni"
    },
    {
     "src": "img/V11V/pohled_13.webp",
     "nazev": "Vizualizace: zkrácený ochoz s knihovnou"
    },
    {
     "src": "img/V11V/pohled_14.webp",
     "nazev": "Vizualizace: hala s točitými schody"
    },
    {
     "src": "img/V11V/pohled_15.webp",
     "nazev": "Vizualizace: menší pokoj 2.01"
    },
    {
     "src": "img/V11V/pohled_16.webp",
     "nazev": "Vizualizace: pracovna 2.02 ve tvaru L"
    },
    {
     "src": "img/V11V/pohled_17.webp",
     "nazev": "Vizualizace: linka s varnou deskou, troubou a dřezem"
    },
    {
     "src": "img/V11V/pohled_18.webp",
     "nazev": "Vizualizace: velká lednice, konvektomat a potravinová skříň"
    },
    {
     "src": "img/V11V/pohled_19.webp",
     "nazev": "Vizualizace: pracovna s Poslední večeří (2,5 × 1,5 m)"
    },
    {
     "src": "img/V11V/pohled_20.webp",
     "nazev": "Vizualizace: ochoz 3.02: klávesy a kytara"
    },
    {
     "src": "img/V11V/pohled_21.webp",
     "nazev": "Vizualizace: přízemí 1.10: úložné skříně pod schody a kola"
    },
    {
     "src": "img/V11V/pohled_22.webp",
     "nazev": "Vizualizace: posezení na dvoře"
    },
    {
     "src": "img/V11V/pohled_23.webp",
     "nazev": "Vizualizace: koupelna s vanou, dvěma umyvadly, WC a sprchou"
    },
    {
     "src": "img/V11V/pohled_24.webp",
     "nazev": "Vizualizace: koupelna 2 se sprchou a WC"
    },
    {
     "src": "img/V11V/pohled_25.webp",
     "nazev": "Vizualizace: šatna"
    },
    {
     "src": "img/V11V/pohled_26.webp",
     "nazev": "Vizualizace: špajz"
    },
    {
     "src": "img/V11V/pohled_27.webp",
     "nazev": "Vizualizace: technická místnost"
    },
    {
     "src": "img/V11V/pohled_28.webp",
     "nazev": "Vizualizace: pokoj do dvora"
    },
    {
     "src": "img/V11V/pohled_29.webp",
     "nazev": "Vizualizace: pokoj v podkroví"
    },
    {
     "src": "img/V11V/pohled_30.webp",
     "nazev": "Vizualizace: vstup v přízemí s věšákem a lavicí"
    },
    {
     "src": "img/V11V/pohled_31.webp",
     "nazev": "Vizualizace: schodiště v 1.10, nástup u dvora"
    },
    {
     "src": "img/V11V/pohled_32.webp",
     "nazev": "Vizualizace: nové dveře z 1.10 na dvůr"
    },
    {
     "src": "img/V11V/pohled_33.webp",
     "nazev": "Vizualizace: výstup ze schodů u dveří do kuchyně"
    },
    {
     "src": "img/V11V/pohled_34.webp",
     "nazev": "Vizualizace: z ulice"
    },
    {
     "src": "img/V11V/pohled_35.webp",
     "nazev": "Vizualizace: ze dvora, nové dveře vlevo"
    },
    {
     "src": "img/V11V/pohled_36.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Průjezd / garáž",
     "st": "PR",
     "a": 23.12,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.08,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.31,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.82,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Vstup do bytu 2.NP",
     "st": "NP1",
     "a": 13.85,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.02,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.42,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.49,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.1,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.55,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Schodiště do 2.NP",
     "st": "NP1",
     "a": 14.71,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "N.01",
     "n": "Pokoj nad průjezdem",
     "st": "NADPR",
     "a": 24.38,
     "h": 5.07,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 10.54,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pracovna",
     "st": "NP2",
     "a": 9.15,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Hala s točitými schody",
     "st": "NP2",
     "a": 6.33,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Chodba",
     "st": "NP2",
     "a": 8.35,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Obývák s jídelnou",
     "st": "NP2",
     "a": 36.22,
     "h": 5.07,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Kuchyně s předsíní",
     "st": "NP2",
     "a": 16.77,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.07",
     "n": "Pokoj",
     "st": "NP2",
     "a": 14.76,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Šatna",
     "st": "NP2",
     "a": 6.67,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 10.99,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Špajz",
     "st": "NP2",
     "a": 5.43,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.65,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 6.0,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Schodiště a vstup",
     "st": "NP2",
     "a": 14.71,
     "h": 2.71,
     "z": 2.71
    },
    {
     "c": "3.01",
     "n": "Pokoj v podkroví",
     "st": "PUDA",
     "a": 20.1,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Ochoz s knihovnou",
     "st": "PUDA",
     "a": 19.33,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Ochoz nad kuchyní",
     "st": "PUDA",
     "a": 16.77,
     "h": 2.35,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>V11V: Varianta 11 – Vánoce</h2>\n<p>Stejný dům jako Varianta 11, liší se jen výzdobou v obýváku. Výkresy, místnosti a vybavení platí z V11 (poznámky tam).</p>\n<h3>Vánoční výzdoba</h3>\n<ul><li>\n<strong>Vánoční stromek</strong> stojí u krbu místo fíkusu, asi 2,1 m vysoký, ve stojanu na podložce. Má červené a zlaté ozdoby, 150 světýlek, hvězdu na špičce a pod ním jsou dárky. Od krbové nice je 1,05 m.\n</li><li>\n<strong>Adventní věnec</strong> se 4 svíčkami (2 hoří) je na jídelním stole.\n</li><li>\n<strong>Hvězdy v oknech:</strong> v každém okně 2.NP do ulice visí svítící papírová hvězda.\n</li><li>\nKytky a světýlka na trámech a podél zábradlí ochozu 3.02 jsou stejné jako ve V11.\n</li></ul>\n<h3>Vizualizace a procházka</h3>\n<ul><li>\nZnovu jsou vykreslené pohledy, kde je výzdoba vidět (obývák, krb, kávový bar, hala, ochoz, ulice). Ostatní vizualizace jsou převzaté z V11.\n</li><li>\nProcházka V11V je samostatná. Stromek je v ní pevná překážka.\n</li></ul>",
   "rendery": {
    "ulice": "img/V11/ulice.webp",
    "dvur": "img/V11/dvur.webp",
    "rez_1np": "img/V11/rez_1np.webp",
    "rez_2np": "img/V11/rez_2np.webp",
    "rez_podkrovi": "img/V11/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – nové schodiště a dveře na dvůr",
      "src": "img/V11V/vykres_P02.webp",
      "pdf": "pdf/V11V/V11_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V11/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Průjezd / garáž",
       "st": "PR",
       "a": 23.12,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.08,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.31,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.82,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Vstup do bytu 2.NP",
       "st": "NP1",
       "a": 13.85,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.02,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.42,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.49,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.1,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.55,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Schodiště do 2.NP",
       "st": "NP1",
       "a": 14.71,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – návrh s nábytkem (řez v +4,00)",
      "src": "img/V11V/vykres_P03.webp",
      "pdf": "pdf/V11V/V11_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V11/rez_2np.webp",
     "mistnosti": [
      {
       "c": "N.01",
       "n": "Pokoj nad průjezdem",
       "st": "NADPR",
       "a": 24.38,
       "h": 5.07,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      },
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 10.54,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pracovna",
       "st": "NP2",
       "a": 9.15,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Hala s točitými schody",
       "st": "NP2",
       "a": 6.33,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Chodba",
       "st": "NP2",
       "a": 8.35,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Obývák s jídelnou",
       "st": "NP2",
       "a": 36.22,
       "h": 5.07,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Kuchyně s předsíní",
       "st": "NP2",
       "a": 16.77,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.07",
       "n": "Pokoj",
       "st": "NP2",
       "a": 14.76,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Šatna",
       "st": "NP2",
       "a": 6.67,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 10.99,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Špajz",
       "st": "NP2",
       "a": 5.43,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.65,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 6.0,
       "h": 2.71,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Schodiště a vstup",
       "st": "NP2",
       "a": 14.71,
       "h": 2.71,
       "z": 2.71
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – pokoj a ochozy (řez v +6,50)",
      "src": "img/V11V/vykres_P04.webp",
      "pdf": "pdf/V11V/V11_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V11/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj v podkroví",
       "st": "PUDA",
       "a": 20.1,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Ochoz s knihovnou",
       "st": "PUDA",
       "a": 19.33,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Ochoz nad kuchyní",
       "st": "PUDA",
       "a": 16.77,
       "h": 2.35,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V12",
   "nazev": "Varianta 12 – studie 261223",
   "kratky": "V12",
   "typ": "studie",
   "datum": "31. 12. 2026",
   "shrnuti": "Stěny, příčky, okna a dveře přesně podle studie z 23. 12. 2026, načtené přímo z PDF. Zadní trakt s koupelnami má podlahu o 0,32 m níž jako ve skutečnosti a zvednutou střechu. Dům je kompletně zabydlený.",
   "body": [
    "Stěny v modelu sedí se studií do 1,5 cm a plochy místností odpovídají popiskům ve studii.",
    "Obývák (23,7 m²) a kuchyně s jídelnou (30,7 m²) jsou jeden prostor otevřený do krovu. Vedle krbu, na zdi s koupelnou, je kávový bar s malým dřezem: klasický pákový kávovar, mlýnek, výbava na V60 a zásoba kávy. Voda a odpad jsou hned za zdí.",
    "V kuchyni je velká klasická kombinovaná lednice 0,70 × 2,03 m (ne americká), vysoké skříně s troubou, linka podél štítu a ostrůvek. Záda lednice a skříní kryje jednotná dubová deska.",
    "Plátno v obýváku se stahuje shora a je širší než stěna, obraz má 3,64 × 2,05 m. V pracovně visí Poslední večeře 2,80 × 1,46 m.",
    "Skříně jsou hned ve vstupní hale (s lavicí a věšákem) a v celém prostoru pod schody.",
    "Do ulice jsou pokoj 2.01 (12,9 m²) a pracovna 2.02 (8,6 m²), do dvora pokoj 2.06 (15,5 m²).",
    "Prádelna slouží i jako šatna: police až do stropu, pracovní deska 1,7 m nad pračkou, sušičkou a výsuvnými koši, nad ní police a skříňky do stropu a vedle šatní skříň s věšením na ramínka ve dvou řadách.",
    "Zadní trakt: prádelna, koupelna s vanou, technická místnost, druhá koupelna a spíž. Podlaha je tu podle mračna bodů +2,71 (obývák +3,03), v obou průchodech jsou dva stupně po 0,16 m zapuštěné do zdi.",
    "Strop nad obývákem a lofty jde rovně až k podélné zdi jako stávající střecha, zvednutá část začíná až za ní.",
    "Točité schody vedou na loft s knihovnou a do pokoje v podkroví (16,7 m²), žebřík na loft nad kuchyní.",
    "Dveře jsou ve všech otvorech podle studie i se směrem otevírání.",
    "Výšky a střešní okna ve studii nejsou, jsou doplněné z předchozích variant. Pokoj nad garáží nemá ve studii dveře, zůstal beze změny.",
    "V 3D procházce se klávesou E otevírají a zavírají dveře a stahuje plátno."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – podle studie 261223",
     "src": "img/V12/vykres_P02.webp",
     "pdf": "pdf/V12/V12_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – podle studie s nábytkem (řez v +4,40)",
     "src": "img/V12/vykres_P03.webp",
     "pdf": "pdf/V12/V12_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – pokoj a lofty (řez v +6,50)",
     "src": "img/V12/vykres_P04.webp",
     "pdf": "pdf/V12/V12_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 12,30 – obývák, krb ve zdi, koupelna",
     "src": "img/V12/vykres_R01.webp",
     "pdf": "pdf/V12/V12_R01_Pricny_rez_x_12_3_obyvak_krb_ve_zdi_koupelna_zvednuta_strecha.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 9,45 – točité schody, loft, prádelna",
     "src": "img/V12/vykres_R02.webp",
     "pdf": "pdf/V12/V12_R02_Pricny_rez_x_9_45_tocite_schody_loft_pradelna.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 4,40 – obývák, lofty, kuchyně",
     "src": "img/V12/vykres_R03.webp",
     "pdf": "pdf/V12/V12_R03_Podelny_rez_y_4_4_obyvak_s_volnymi_tramy_lofty_kuchyne.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 19,10 – schodiště z 1.NP, kuchyně, žebřík",
     "src": "img/V12/vykres_R04.webp",
     "pdf": "pdf/V12/V12_R04_Pricny_rez_x_19_1_schodiste_z_1NP_kuchyne_zebrik_na_loft.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/V12/vykres_V01.webp",
     "pdf": "pdf/V12/V12_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever)",
     "src": "img/V12/vykres_V02.webp",
     "pdf": "pdf/V12/V12_V02_Pohled_dvorni_sever.pdf"
    }
   ],
   "tzb": [],
   "prochazka": "prochazka.html?v=V12&t=1798730722",
   "pohledy": [
    {
     "src": "img/V12/pohled_1.webp",
     "nazev": "Vizualizace: obývák s krbem a kávovým barem"
    },
    {
     "src": "img/V12/pohled_2.webp",
     "nazev": "Vizualizace: krb a kávový bar"
    },
    {
     "src": "img/V12/pohled_3.webp",
     "nazev": "Vizualizace: kávový bar vedle krbu"
    },
    {
     "src": "img/V12/pohled_4.webp",
     "nazev": "Vizualizace: klasický pákový kávovar, mlýnek a V60"
    },
    {
     "src": "img/V12/pohled_5.webp",
     "nazev": "Vizualizace: obývák otevřený do krovu"
    },
    {
     "src": "img/V12/pohled_6.webp",
     "nazev": "Vizualizace: od točitých schodů přes obývák ke kuchyni"
    },
    {
     "src": "img/V12/pohled_7.webp",
     "nazev": "Vizualizace: příchod ze schodů, záda lednice a skříní kryje dubová deska"
    },
    {
     "src": "img/V12/pohled_8.webp",
     "nazev": "Vizualizace: stažené plátno, širší než stěna"
    },
    {
     "src": "img/V12/pohled_9.webp",
     "nazev": "Vizualizace: plátno vytažené v krytu pod loftem"
    },
    {
     "src": "img/V12/pohled_10.webp",
     "nazev": "Vizualizace: kuchyně s ostrůvkem"
    },
    {
     "src": "img/V12/pohled_11.webp",
     "nazev": "Vizualizace: velká klasická lednice a vysoké skříně"
    },
    {
     "src": "img/V12/pohled_12.webp",
     "nazev": "Vizualizace: kuchyňská linka podél štítu"
    },
    {
     "src": "img/V12/pohled_13.webp",
     "nazev": "Vizualizace: jídelní stůl u oken"
    },
    {
     "src": "img/V12/pohled_14.webp",
     "nazev": "Vizualizace: žebřík na loft nad kuchyní"
    },
    {
     "src": "img/V12/pohled_15.webp",
     "nazev": "Vizualizace: točité schody na loft"
    },
    {
     "src": "img/V12/pohled_16.webp",
     "nazev": "Vizualizace: chodba 2.03"
    },
    {
     "src": "img/V12/pohled_17.webp",
     "nazev": "Vizualizace: pokoj 2.01"
    },
    {
     "src": "img/V12/pohled_18.webp",
     "nazev": "Vizualizace: Poslední večeře v pracovně (2,80 × 1,46 m)"
    },
    {
     "src": "img/V12/pohled_19.webp",
     "nazev": "Vizualizace: pracovna 2.02"
    },
    {
     "src": "img/V12/pohled_20.webp",
     "nazev": "Vizualizace: pokoj 2.06 do dvora"
    },
    {
     "src": "img/V12/pohled_21.webp",
     "nazev": "Vizualizace: koupelna 2.09"
    },
    {
     "src": "img/V12/pohled_22.webp",
     "nazev": "Vizualizace: koupelna 2.11"
    },
    {
     "src": "img/V12/pohled_23.webp",
     "nazev": "Vizualizace: prádelna 2.08"
    },
    {
     "src": "img/V12/pohled_24.webp",
     "nazev": "Vizualizace: prádelna se šatnou – pracovní deska, skříňky a šatní skříň"
    },
    {
     "src": "img/V12/pohled_25.webp",
     "nazev": "Vizualizace: spíž 2.12"
    },
    {
     "src": "img/V12/pohled_26.webp",
     "nazev": "Vizualizace: pokoj v podkroví 3.01"
    },
    {
     "src": "img/V12/pohled_27.webp",
     "nazev": "Vizualizace: loft s knihovnou 3.02"
    },
    {
     "src": "img/V12/pohled_28.webp",
     "nazev": "Vizualizace: z loftu do obýváku"
    },
    {
     "src": "img/V12/pohled_29.webp",
     "nazev": "Vizualizace: loft nad kuchyní 3.03"
    },
    {
     "src": "img/V12/pohled_30.webp",
     "nazev": "Vizualizace: schodiště, výstup v 2.NP"
    },
    {
     "src": "img/V12/pohled_31.webp",
     "nazev": "Vizualizace: schodiště v přízemí"
    },
    {
     "src": "img/V12/pohled_32.webp",
     "nazev": "Vizualizace: skříně pod schody"
    },
    {
     "src": "img/V12/pohled_33.webp",
     "nazev": "Vizualizace: vstupní hala se skříněmi, lavicí a věšákem"
    },
    {
     "src": "img/V12/pohled_34.webp",
     "nazev": "Vizualizace: z ulice"
    },
    {
     "src": "img/V12/pohled_35.webp",
     "nazev": "Vizualizace: ze dvora"
    },
    {
     "src": "img/V12/pohled_36.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    },
    {
     "src": "img/V12/pohled_37.webp",
     "nazev": "Vizualizace: posezení na dvoře"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Garáž / průjezd",
     "st": "PR",
     "a": 23.77,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.16,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.24,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.79,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Zádveří",
     "st": "NP1",
     "a": 13.87,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.36,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.39,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.34,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.13,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.41,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Chodba se schodištěm",
     "st": "NP1",
     "a": 15.03,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 12.87,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pracovna",
     "st": "NP2",
     "a": 8.58,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Chodba",
     "st": "NP2",
     "a": 11.91,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Obývací pokoj",
     "st": "NP2",
     "a": 23.73,
     "h": 5.07,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Kuchyně s jídelnou",
     "st": "NP2",
     "a": 30.65,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Pokoj",
     "st": "NP2",
     "a": 15.48,
     "h": 2.73,
     "z": 2.71
    },
    {
     "c": "2.07",
     "n": "Chodba",
     "st": "NP2",
     "a": 2.65,
     "h": 3.06,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Prádelna",
     "st": "NP2",
     "a": 6.6,
     "h": 2.69,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 9.26,
     "h": 2.65,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 5.72,
     "h": 2.61,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.25,
     "h": 2.58,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Spíž",
     "st": "NP2",
     "a": 6.37,
     "h": 2.98,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Chodba se schodištěm",
     "st": "NP2",
     "a": 5.52,
     "h": 2.85,
     "z": 2.71
    },
    {
     "c": "N.01",
     "n": "Pokoj nad garáží",
     "st": "NADPR",
     "a": 23.63,
     "h": 5.07,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "3.01",
     "n": "Pokoj",
     "st": "PUDA",
     "a": 16.73,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Loft",
     "st": "PUDA",
     "a": 17.03,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Loft nad kuchyní",
     "st": "PUDA",
     "a": 14.77,
     "h": 2.35,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>Rekonstrukce – varianta 12 (studie 261223): stěny přesně podle studie</h2>\n<p>Zadání (26. 12. 2026): zpracovat „Studie_RD Prasklice 261223 DRAFT“, stěny udělat přesně podle ní, dům zabydlet, doplnit dveře a do kuchyně dát velkou klasickou (ne americkou) lednici.</p>\n<h3>Jak je to udělané</h3>\n<ul><li>\n<strong>Stěny, příčky, okna a dveře</strong> jsou načtené přímo z čar v PDF, nejsou obkreslené od oka. V kontrolním řezu 1.NP se plocha stěn modelu a studie liší o 0,03 m², hrany sedí do 1,5 cm.\n</li><li>\n<strong>Plochy místností</strong> odpovídají popiskům ve studii. Výjimky: hranice obývák / kuchyně je jen myšlená čára v otevřeném prostoru, loft 3.03 je menší o otvor pro žebřík a pokoj nad garáží vychází 23,63 m² (ve studii 24,80 m²).\n</li></ul>\n<h3>Co je doplněné, protože ve studii chybí</h3>\n<ul><li>\n<strong>Výšky.</strong> Ve studii je jen čára „výška 2 300“. Podlaha 2.NP je +3,03 v hlavním traktu a +2,71 v zadním traktu, obojí podle mračna bodů (naměřeno 3,01–3,07 a 2,65–2,75). Lofty a pokoj v podkroví mají podlahu +5,75, podhled pod nimi je +5,53.\n</li><li>\n<strong>Zvednutá střecha</strong> nad zadním traktem má sklon 6,5° a začíná až uvnitř podélné zdi. Před ní jde střecha rovně jako stávající (v mračnu bodů se láme až na y 6,95). Světlá výška v zadním traktu je 3,2 m u podélné zdi a 2,6–2,8 m u zadní stěny. Je protažená i nad chodbu u schodiště, aby tam byla podchodná výška.\n</li><li>\n<strong>Střešní okna</strong> ve studii nakreslená nejsou, jsou převzatá z V11.\n</li><li>\n<strong>Otvor pro žebřík</strong> v loftu nad kuchyní je o něco větší než ve studii, aby se dalo bezpečně vylézt.\n</li><li>\n<strong>Pokoj nad garáží</strong> (N.01) nemá ve studii žádné dveře. Zůstal proto tak, jak je, a nezapočítává se do součtů ploch.\n</li></ul>\n<h3>Vybavení</h3>\n<ul><li>\n<strong>Kuchyně:</strong> klasická jednodveřová kombinovaná lednice, šířka 0,70 m a výška 2,03 m. Ve studii jsou skříňky po 0,60 m, řada je proto o 10 cm upravená. Dál vysoké skříně s troubou, linka podél štítu s dřezem a varnou deskou, ostrůvek s barovými stoličkami a jídelní stůl.\n</li><li>\n<strong>Obývák:</strong> rohová pohovka, stahovací plátno, krb ve zdi, volné vazné trámy se světýlky.\n</li><li>\n<strong>Dveře</strong> jsou ve všech otvorech podle studie i se směrem otevírání. V modelu jsou pootevřené.\n</li></ul>\n<h3>Úpravy 30. 12. 2026</h3>\n<ul><li>\n<strong>Kávový bar vedle krbu</strong> (1,70 m): klasický pákový kávovar s hlavou E61, mlýnek, výbava na V60 (překapávač, konvička, váha, konvice s husím krkem, ruční mlýnek, filtry), sáčky kávy, hrnky a malý dřez. Z kuchyňské linky je kávovar pryč. Umístění viz úpravy 31. 12.\n</li><li>\n<strong>Deska za lednicí a vysokými skříněmi:</strong> jedna dubová deska 1,76 × 2,49 m s boky, takže od schodů nejsou vidět záda lednice.\n</li><li>\n<strong>Skříně ve vstupní hale 1.04:</strong> dvě dvoudveřové skříně podél šikmého štítu, hloubka 0,58 m a výška 2,45 m, mezi nimi lavice s věšákem a horní skříňky.\n</li><li>\n<strong>Skříně pod schody 1.10:</strong> 4 dveře se šikmou horní hranou a jedna vysoká dvoudveřová skříň pod kosými stupni.\n</li><li>\n<strong>Plátno</strong> se stahuje shora z krytu na čele loftu. Obraz má 3,64 × 2,05 m, stěna za ním je široká 3,09 m, plátno ji tedy přesahuje směrem do chodby. Projektor visí pod vazným trámem u jídelního stolu.\n</li><li>\n<strong>Poslední večeře</strong> je v pracovně přes západní stěnu: celý obraz bez ořezu, 2,80 × 1,46 m. Regál se kvůli ní přesunul k severní stěně.\n</li><li>\n<strong>Hračky</strong> jsou z obýváku pryč.\n</li><li>\n<strong>3D procházka:</strong> dveře a plátno se ovládají klávesou E, na dotykové obrazovce tlačítkem.\n</li></ul>\n<h3>Úpravy 31. 12. 2026</h3>\n<ul><li>\n<strong>Kávový bar</strong> je na druhé straně krbu, na zdi s koupelnou 2.09. Dřez je u konce blíž ke krbu, přímo proti koupelně, takže voda a odpad jsou hned za zdí. Na původním místě vpravo od krbu je fíkus (o Vánocích stromek) a konzole s lampou, která stála v chodbě.\n</li><li>\n<strong>Podlaha zadního traktu</strong> (2.06 až 2.13) je o 0,32 m níž než obývák. V průchodu z chodby 2.03 a ve dveřích z kuchyně ke schodišti jsou dva stupně po 0,16 m, zapuštěné do tloušťky zdi. Okna do dvora klesla s podlahou. Schodiště z 1.NP má 16 stupňů po 169 mm.\n</li><li>\n<strong>Strop nad obývákem a lofty</strong> jde rovně až k podélné zdi. Dřív se lámal asi 0,4 m před ní, to byla chyba návrhu. Madla na loftech jsou vodorovná a sklo pod nimi končí u šikminy.\n</li><li>\n<strong>Prádelna se šatnou 2.08:</strong> na západní stěně police až do stropu (šířka 2,67 m, hloubka 0,37 m). Na východní stěně pracovní deska 1,70 m, pod ní sušička, pračka a dva výsuvné koše na prádlo, nad ní police se světlem a dvě řady skříněk do stropu. U dveří šatní skříň 1,22 m hluboká 0,60 m: věšení na ramínka ve dvou řadách nad sebou (šířka 0,78 m), vedle police 0,44 m a nahoře dvířka do stropu.\n</li><li>\n<strong>Křeslo v pracovně</strong> stojí zády do rohu a je otočené do místnosti.\n</li></ul>\n<h3>Průchody (kontrola 31. 12. 2026)</h3>\n<ul><li>\nDo všech místností se projde, nejužší místa jsou dveře. Nejmenší průchod je 0,57 m ve dveřích do koupelny 2, které jsou ve studii široké 0,70 m.\n</li><li>\nMezi pohovkou a konferenčním stolkem je asi 0,3 m, stolek se dá odsunout.\n</li><li>\nSeverní konec loftu 3.02 je pod šikminou nízký a vejde se tam jen regál.\n</li></ul>\n<h3>Co je potřeba ověřit</h3>\n<ul><li>\nDveře z kuchyně ke schodišti se podle studie otevírají nad stupně dolů. Při prováděcím projektu zvážit otočení křídla nebo posuvné dveře.\n</li><li>\nStatiku: zvednutí střechy zadního traktu, vybourání stropu nad obývákem a otvory v nosných zdech.\n</li><li>\nVýšky zadní stěny a návaznost střechy na sousední objekt.\n</li></ul>",
   "rendery": {
    "ulice": "img/V12/ulice.webp",
    "dvur": "img/V12/dvur.webp",
    "rez_1np": "img/V12/rez_1np.webp",
    "rez_2np": "img/V12/rez_2np.webp",
    "rez_podkrovi": "img/V12/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – podle studie 261223",
      "src": "img/V12/vykres_P02.webp",
      "pdf": "pdf/V12/V12_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V12/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Garáž / průjezd",
       "st": "PR",
       "a": 23.77,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.16,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.24,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.79,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Zádveří",
       "st": "NP1",
       "a": 13.87,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.36,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.39,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.34,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.13,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.41,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Chodba se schodištěm",
       "st": "NP1",
       "a": 15.03,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – podle studie s nábytkem (řez v +4,40)",
      "src": "img/V12/vykres_P03.webp",
      "pdf": "pdf/V12/V12_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V12/rez_2np.webp",
     "mistnosti": [
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 12.87,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pracovna",
       "st": "NP2",
       "a": 8.58,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Chodba",
       "st": "NP2",
       "a": 11.91,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Obývací pokoj",
       "st": "NP2",
       "a": 23.73,
       "h": 5.07,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Kuchyně s jídelnou",
       "st": "NP2",
       "a": 30.65,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Pokoj",
       "st": "NP2",
       "a": 15.48,
       "h": 2.73,
       "z": 2.71
      },
      {
       "c": "2.07",
       "n": "Chodba",
       "st": "NP2",
       "a": 2.65,
       "h": 3.06,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Prádelna",
       "st": "NP2",
       "a": 6.6,
       "h": 2.69,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 9.26,
       "h": 2.65,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 5.72,
       "h": 2.61,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.25,
       "h": 2.58,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Spíž",
       "st": "NP2",
       "a": 6.37,
       "h": 2.98,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Chodba se schodištěm",
       "st": "NP2",
       "a": 5.52,
       "h": 2.85,
       "z": 2.71
      },
      {
       "c": "N.01",
       "n": "Pokoj nad garáží",
       "st": "NADPR",
       "a": 23.63,
       "h": 5.07,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – pokoj a lofty (řez v +6,50)",
      "src": "img/V12/vykres_P04.webp",
      "pdf": "pdf/V12/V12_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V12/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj",
       "st": "PUDA",
       "a": 16.73,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Loft",
       "st": "PUDA",
       "a": 17.03,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Loft nad kuchyní",
       "st": "PUDA",
       "a": 14.77,
       "h": 2.35,
       "z": 5.75
      }
     ]
    }
   ]
  },
  {
   "id": "V12V",
   "nazev": "Varianta 12 – Vánoce",
   "kratky": "V12 Vánoce",
   "typ": "studie",
   "datum": "31. 12. 2026",
   "shrnuti": "Varianta 12 ve vánočním: stejný dům a vybavení, navíc stromek vedle krbu, girlandy a punčochy u krbu, adventní věnec na stole a světýlka na domě.",
   "body": [
    "Dům, dispozice, výkresy a místnosti jsou stejné jako ve Variantě 12.",
    "Vánoční stromek (asi 2,1 m) s ozdobami, světýlky a dárky stojí místo fíkusu vedle krbu.",
    "Na krbové římse je girlanda se svíčkami, pod ní visí dvě punčochy. Girlanda je i na zábradlí loftu.",
    "Na jídelním stole je adventní věnec, v oknech do ulice svítící hvězdy, na vchodových dveřích věnec a pod římsou řetěz světel.",
    "Vizualizace, kde je výzdoba vidět, jsou vykreslené znovu, ostatní jsou převzaté z V12. Procházka je vlastní a na plátně v ní sněží."
   ],
   "vykresy": [
    {
     "kod": "P02",
     "nazev": "Půdorys 1.NP – podle studie 261223",
     "src": "img/V12V/vykres_P02.webp",
     "pdf": "pdf/V12V/V12_P02_Pudorys_1NP.pdf"
    },
    {
     "kod": "P03",
     "nazev": "Půdorys 2.NP – podle studie s nábytkem (řez v +4,40)",
     "src": "img/V12V/vykres_P03.webp",
     "pdf": "pdf/V12V/V12_P03_Pudorys_2NP.pdf"
    },
    {
     "kod": "P04",
     "nazev": "Půdorys podkroví – pokoj a lofty (řez v +6,50)",
     "src": "img/V12V/vykres_P04.webp",
     "pdf": "pdf/V12V/V12_P04_Pudorys_podkrovi.pdf"
    },
    {
     "kod": "R01",
     "nazev": "Příčný řez x = 12,30 – obývák, krb ve zdi, koupelna",
     "src": "img/V12V/vykres_R01.webp",
     "pdf": "pdf/V12V/V12_R01_Pricny_rez_x_12_3_obyvak_krb_ve_zdi_koupelna_zvednuta_strecha.pdf"
    },
    {
     "kod": "R02",
     "nazev": "Příčný řez x = 9,45 – točité schody, loft, prádelna",
     "src": "img/V12V/vykres_R02.webp",
     "pdf": "pdf/V12V/V12_R02_Pricny_rez_x_9_45_tocite_schody_loft_pradelna.pdf"
    },
    {
     "kod": "R03",
     "nazev": "Podélný řez y = 4,40 – obývák, lofty, kuchyně",
     "src": "img/V12V/vykres_R03.webp",
     "pdf": "pdf/V12V/V12_R03_Podelny_rez_y_4_4_obyvak_s_volnymi_tramy_lofty_kuchyne.pdf"
    },
    {
     "kod": "R04",
     "nazev": "Příčný řez x = 19,10 – schodiště z 1.NP, kuchyně, žebřík",
     "src": "img/V12V/vykres_R04.webp",
     "pdf": "pdf/V12V/V12_R04_Pricny_rez_x_19_1_schodiste_z_1NP_kuchyne_zebrik_na_loft.pdf"
    },
    {
     "kod": "V01",
     "nazev": "Pohled uliční (jih)",
     "src": "img/V12V/vykres_V01.webp",
     "pdf": "pdf/V12V/V12_V01_Pohled_ulicni_jih.pdf"
    },
    {
     "kod": "V02",
     "nazev": "Pohled dvorní (sever)",
     "src": "img/V12V/vykres_V02.webp",
     "pdf": "pdf/V12V/V12_V02_Pohled_dvorni_sever.pdf"
    }
   ],
   "tzb": [],
   "prochazka": "prochazka.html?v=V12V&t=1798731374",
   "pohledy": [
    {
     "src": "img/V12V/pohled_1.webp",
     "nazev": "Vizualizace: obývák s krbem a kávovým barem"
    },
    {
     "src": "img/V12V/pohled_2.webp",
     "nazev": "Vizualizace: vánoční stromek, krb a kávový bar"
    },
    {
     "src": "img/V12V/pohled_3.webp",
     "nazev": "Vizualizace: kávový bar vedle krbu"
    },
    {
     "src": "img/V12V/pohled_4.webp",
     "nazev": "Vizualizace: klasický pákový kávovar, mlýnek a V60"
    },
    {
     "src": "img/V12V/pohled_5.webp",
     "nazev": "Vizualizace: obývák otevřený do krovu"
    },
    {
     "src": "img/V12V/pohled_6.webp",
     "nazev": "Vizualizace: od točitých schodů přes obývák ke kuchyni"
    },
    {
     "src": "img/V12V/pohled_7.webp",
     "nazev": "Vizualizace: příchod ze schodů, záda lednice a skříní kryje dubová deska"
    },
    {
     "src": "img/V12V/pohled_8.webp",
     "nazev": "Vizualizace: stažené plátno, širší než stěna"
    },
    {
     "src": "img/V12V/pohled_9.webp",
     "nazev": "Vizualizace: plátno vytažené v krytu pod loftem"
    },
    {
     "src": "img/V12V/pohled_10.webp",
     "nazev": "Vizualizace: kuchyně s ostrůvkem"
    },
    {
     "src": "img/V12V/pohled_11.webp",
     "nazev": "Vizualizace: velká klasická lednice a vysoké skříně"
    },
    {
     "src": "img/V12V/pohled_12.webp",
     "nazev": "Vizualizace: kuchyňská linka podél štítu"
    },
    {
     "src": "img/V12V/pohled_13.webp",
     "nazev": "Vizualizace: jídelní stůl u oken"
    },
    {
     "src": "img/V12V/pohled_14.webp",
     "nazev": "Vizualizace: žebřík na loft nad kuchyní"
    },
    {
     "src": "img/V12V/pohled_15.webp",
     "nazev": "Vizualizace: točité schody na loft"
    },
    {
     "src": "img/V12V/pohled_16.webp",
     "nazev": "Vizualizace: chodba 2.03"
    },
    {
     "src": "img/V12V/pohled_17.webp",
     "nazev": "Vizualizace: pokoj 2.01"
    },
    {
     "src": "img/V12V/pohled_18.webp",
     "nazev": "Vizualizace: Poslední večeře v pracovně (2,80 × 1,46 m)"
    },
    {
     "src": "img/V12V/pohled_19.webp",
     "nazev": "Vizualizace: pracovna 2.02"
    },
    {
     "src": "img/V12V/pohled_20.webp",
     "nazev": "Vizualizace: pokoj 2.06 do dvora"
    },
    {
     "src": "img/V12V/pohled_21.webp",
     "nazev": "Vizualizace: koupelna 2.09"
    },
    {
     "src": "img/V12V/pohled_22.webp",
     "nazev": "Vizualizace: koupelna 2.11"
    },
    {
     "src": "img/V12V/pohled_23.webp",
     "nazev": "Vizualizace: prádelna 2.08"
    },
    {
     "src": "img/V12V/pohled_24.webp",
     "nazev": "Vizualizace: prádelna se šatnou – pracovní deska, skříňky a šatní skříň"
    },
    {
     "src": "img/V12V/pohled_25.webp",
     "nazev": "Vizualizace: spíž 2.12"
    },
    {
     "src": "img/V12V/pohled_26.webp",
     "nazev": "Vizualizace: pokoj v podkroví 3.01"
    },
    {
     "src": "img/V12V/pohled_27.webp",
     "nazev": "Vizualizace: loft s knihovnou 3.02"
    },
    {
     "src": "img/V12V/pohled_28.webp",
     "nazev": "Vizualizace: z loftu do obýváku"
    },
    {
     "src": "img/V12V/pohled_29.webp",
     "nazev": "Vizualizace: loft nad kuchyní 3.03"
    },
    {
     "src": "img/V12V/pohled_30.webp",
     "nazev": "Vizualizace: schodiště, výstup v 2.NP"
    },
    {
     "src": "img/V12V/pohled_31.webp",
     "nazev": "Vizualizace: schodiště v přízemí"
    },
    {
     "src": "img/V12V/pohled_32.webp",
     "nazev": "Vizualizace: skříně pod schody"
    },
    {
     "src": "img/V12V/pohled_33.webp",
     "nazev": "Vizualizace: vstupní hala se skříněmi, lavicí a věšákem"
    },
    {
     "src": "img/V12V/pohled_34.webp",
     "nazev": "Vizualizace: z ulice"
    },
    {
     "src": "img/V12V/pohled_35.webp",
     "nazev": "Vizualizace: ze dvora"
    },
    {
     "src": "img/V12V/pohled_36.webp",
     "nazev": "Vizualizace: nadhled ze dvora"
    },
    {
     "src": "img/V12V/pohled_37.webp",
     "nazev": "Vizualizace: posezení na dvoře"
    }
   ],
   "mistnosti": [
    {
     "c": "0.01",
     "n": "Sklep",
     "st": "SK",
     "a": 14.31,
     "h": 1.98,
     "z": -2.36
    },
    {
     "c": "P.01",
     "n": "Garáž / průjezd",
     "st": "PR",
     "a": 23.77,
     "h": 3.53,
     "z": -1.23
    },
    {
     "c": "1.01",
     "n": "Pokoj A",
     "st": "NP1",
     "a": 24.16,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.02",
     "n": "Pokoj B",
     "st": "NP1",
     "a": 30.24,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.03",
     "n": "Chodba",
     "st": "NP1",
     "a": 12.79,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.04",
     "n": "Zádveří",
     "st": "NP1",
     "a": 13.87,
     "h": 2.72,
     "z": 0.0
    },
    {
     "c": "1.06",
     "n": "Zadní trakt 1",
     "st": "NP1",
     "a": 16.36,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.07",
     "n": "Zadní trakt 2",
     "st": "NP1",
     "a": 5.39,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08",
     "n": "Zadní trakt 3",
     "st": "NP1",
     "a": 8.34,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.08a",
     "n": "WC",
     "st": "NP1",
     "a": 2.13,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.09",
     "n": "Zadní trakt 4",
     "st": "NP1",
     "a": 16.41,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "1.10",
     "n": "Chodba se schodištěm",
     "st": "NP1",
     "a": 15.03,
     "h": 2.44,
     "z": 0.0
    },
    {
     "c": "2.01",
     "n": "Pokoj",
     "st": "NP2",
     "a": 12.87,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.02",
     "n": "Pracovna",
     "st": "NP2",
     "a": 8.58,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.03",
     "n": "Chodba",
     "st": "NP2",
     "a": 11.91,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.04",
     "n": "Obývací pokoj",
     "st": "NP2",
     "a": 23.73,
     "h": 5.07,
     "z": 3.03
    },
    {
     "c": "2.05",
     "n": "Kuchyně s jídelnou",
     "st": "NP2",
     "a": 30.65,
     "h": 2.5,
     "z": 3.03
    },
    {
     "c": "2.06",
     "n": "Pokoj",
     "st": "NP2",
     "a": 15.48,
     "h": 2.73,
     "z": 2.71
    },
    {
     "c": "2.07",
     "n": "Chodba",
     "st": "NP2",
     "a": 2.65,
     "h": 3.06,
     "z": 2.71
    },
    {
     "c": "2.08",
     "n": "Prádelna",
     "st": "NP2",
     "a": 6.6,
     "h": 2.69,
     "z": 2.71
    },
    {
     "c": "2.09",
     "n": "Koupelna",
     "st": "NP2",
     "a": 9.26,
     "h": 2.65,
     "z": 2.71
    },
    {
     "c": "2.10",
     "n": "Technická místnost",
     "st": "NP2",
     "a": 5.72,
     "h": 2.61,
     "z": 2.71
    },
    {
     "c": "2.11",
     "n": "Koupelna 2",
     "st": "NP2",
     "a": 5.25,
     "h": 2.58,
     "z": 2.71
    },
    {
     "c": "2.12",
     "n": "Spíž",
     "st": "NP2",
     "a": 6.37,
     "h": 2.98,
     "z": 2.71
    },
    {
     "c": "2.13",
     "n": "Chodba se schodištěm",
     "st": "NP2",
     "a": 5.52,
     "h": 2.85,
     "z": 2.71
    },
    {
     "c": "N.01",
     "n": "Pokoj nad garáží",
     "st": "NADPR",
     "a": 23.63,
     "h": 5.07,
     "z": 3.03,
     "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
    },
    {
     "c": "3.01",
     "n": "Pokoj",
     "st": "PUDA",
     "a": 16.73,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.02",
     "n": "Loft",
     "st": "PUDA",
     "a": 17.03,
     "h": 2.35,
     "z": 5.75
    },
    {
     "c": "3.03",
     "n": "Loft nad kuchyní",
     "st": "PUDA",
     "a": 14.77,
     "h": 2.35,
     "z": 5.75
    }
   ],
   "poznamky": "<h2>V12V: Varianta 12 – Vánoce</h2>\n<p>Stejný dům jako Varianta 12, liší se jen výzdobou. Výkresy, místnosti a vybavení platí z V12 (poznámky tam).</p>\n<h3>Vánoční výzdoba</h3>\n<ul><li>\n<strong>Vánoční stromek</strong> (asi 2,1 m) stojí místo fíkusu vpravo od krbu. Má ozdoby, světýlka, hvězdu na špičce a pod ním jsou dárky.\n</li><li>\n<strong>Krb:</strong> na dubové římse je girlanda se světýlky a svíčky, po stranách topeniště visí dvě punčochy. Jsou blízko ohně, ve skutečnosti by při topení musely viset jinde.\n</li><li>\n<strong>Girlanda</strong> je i na zábradlí loftu nad obývákem.\n</li><li>\n<strong>Jídelna a kuchyně:</strong> adventní věnec na stole, cukroví na ostrůvku.\n</li><li>\n<strong>Okna a vstup:</strong> svítící hvězdy v oknech 2.NP do ulice, věnec na vchodových dveřích a řetěz světel pod římsou.\n</li></ul>\n<h3>Vizualizace a procházka</h3>\n<ul><li>\nZnovu jsou vykreslené pohledy, kde je výzdoba vidět. Ostatní vizualizace jsou převzaté z V12.\n</li><li>\nProcházka V12V je samostatná a na plátně v ní sněží. Dveře a plátno se ovládají klávesou E.\n</li></ul>",
   "rendery": {
    "ulice": "img/V12/ulice.webp",
    "dvur": "img/V12/dvur.webp",
    "rez_1np": "img/V12/rez_1np.webp",
    "rez_2np": "img/V12/rez_2np.webp",
    "rez_podkrovi": "img/V12/rez_podkrovi.webp"
   },
   "patra": [
    {
     "kod": "P01",
     "nazev": "Sklep",
     "vykres": {
      "kod": "P01",
      "nazev": "Půdorys sklepa (řez v −1,30)",
      "src": "img/stav/vykres_P01.webp",
      "pdf": "pdf/stav/P01_Pudorys_sklep.pdf"
     },
     "zdedeno": true,
     "rez3d": null,
     "mistnosti": [
      {
       "c": "0.01",
       "n": "Sklep",
       "st": "SK",
       "a": 14.31,
       "h": 1.98,
       "z": -2.36
      }
     ]
    },
    {
     "kod": "P02",
     "nazev": "1.NP – přízemí",
     "vykres": {
      "kod": "P02",
      "nazev": "Půdorys 1.NP – podle studie 261223",
      "src": "img/V12V/vykres_P02.webp",
      "pdf": "pdf/V12V/V12_P02_Pudorys_1NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V12/rez_1np.webp",
     "mistnosti": [
      {
       "c": "P.01",
       "n": "Garáž / průjezd",
       "st": "PR",
       "a": 23.77,
       "h": 3.53,
       "z": -1.23
      },
      {
       "c": "1.01",
       "n": "Pokoj A",
       "st": "NP1",
       "a": 24.16,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.02",
       "n": "Pokoj B",
       "st": "NP1",
       "a": 30.24,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.03",
       "n": "Chodba",
       "st": "NP1",
       "a": 12.79,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.04",
       "n": "Zádveří",
       "st": "NP1",
       "a": 13.87,
       "h": 2.72,
       "z": 0.0
      },
      {
       "c": "1.06",
       "n": "Zadní trakt 1",
       "st": "NP1",
       "a": 16.36,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.07",
       "n": "Zadní trakt 2",
       "st": "NP1",
       "a": 5.39,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08",
       "n": "Zadní trakt 3",
       "st": "NP1",
       "a": 8.34,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.08a",
       "n": "WC",
       "st": "NP1",
       "a": 2.13,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.09",
       "n": "Zadní trakt 4",
       "st": "NP1",
       "a": 16.41,
       "h": 2.44,
       "z": 0.0
      },
      {
       "c": "1.10",
       "n": "Chodba se schodištěm",
       "st": "NP1",
       "a": 15.03,
       "h": 2.44,
       "z": 0.0
      }
     ]
    },
    {
     "kod": "P03",
     "nazev": "2.NP – patro",
     "vykres": {
      "kod": "P03",
      "nazev": "Půdorys 2.NP – podle studie s nábytkem (řez v +4,40)",
      "src": "img/V12V/vykres_P03.webp",
      "pdf": "pdf/V12V/V12_P03_Pudorys_2NP.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V12/rez_2np.webp",
     "mistnosti": [
      {
       "c": "2.01",
       "n": "Pokoj",
       "st": "NP2",
       "a": 12.87,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.02",
       "n": "Pracovna",
       "st": "NP2",
       "a": 8.58,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.03",
       "n": "Chodba",
       "st": "NP2",
       "a": 11.91,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.04",
       "n": "Obývací pokoj",
       "st": "NP2",
       "a": 23.73,
       "h": 5.07,
       "z": 3.03
      },
      {
       "c": "2.05",
       "n": "Kuchyně s jídelnou",
       "st": "NP2",
       "a": 30.65,
       "h": 2.5,
       "z": 3.03
      },
      {
       "c": "2.06",
       "n": "Pokoj",
       "st": "NP2",
       "a": 15.48,
       "h": 2.73,
       "z": 2.71
      },
      {
       "c": "2.07",
       "n": "Chodba",
       "st": "NP2",
       "a": 2.65,
       "h": 3.06,
       "z": 2.71
      },
      {
       "c": "2.08",
       "n": "Prádelna",
       "st": "NP2",
       "a": 6.6,
       "h": 2.69,
       "z": 2.71
      },
      {
       "c": "2.09",
       "n": "Koupelna",
       "st": "NP2",
       "a": 9.26,
       "h": 2.65,
       "z": 2.71
      },
      {
       "c": "2.10",
       "n": "Technická místnost",
       "st": "NP2",
       "a": 5.72,
       "h": 2.61,
       "z": 2.71
      },
      {
       "c": "2.11",
       "n": "Koupelna 2",
       "st": "NP2",
       "a": 5.25,
       "h": 2.58,
       "z": 2.71
      },
      {
       "c": "2.12",
       "n": "Spíž",
       "st": "NP2",
       "a": 6.37,
       "h": 2.98,
       "z": 2.71
      },
      {
       "c": "2.13",
       "n": "Chodba se schodištěm",
       "st": "NP2",
       "a": 5.52,
       "h": 2.85,
       "z": 2.71
      },
      {
       "c": "N.01",
       "n": "Pokoj nad garáží",
       "st": "NADPR",
       "a": 23.63,
       "h": 5.07,
       "z": 3.03,
       "mimo": "Samostatný prostor nad průjezdem / garáží – bude vyžadovat úplně jiné řešení než zbytek domu, proto se nezapočítává do součtů ploch."
      }
     ]
    },
    {
     "kod": "P04",
     "nazev": "Podkroví / půda",
     "vykres": {
      "kod": "P04",
      "nazev": "Půdorys podkroví – pokoj a lofty (řez v +6,50)",
      "src": "img/V12V/vykres_P04.webp",
      "pdf": "pdf/V12V/V12_P04_Pudorys_podkrovi.pdf"
     },
     "zdedeno": false,
     "rez3d": "img/V12/rez_podkrovi.webp",
     "mistnosti": [
      {
       "c": "3.01",
       "n": "Pokoj",
       "st": "PUDA",
       "a": 16.73,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.02",
       "n": "Loft",
       "st": "PUDA",
       "a": 17.03,
       "h": 2.35,
       "z": 5.75
      },
      {
       "c": "3.03",
       "n": "Loft nad kuchyní",
       "st": "PUDA",
       "a": 14.77,
       "h": 2.35,
       "z": 5.75
      }
     ]
    }
   ]
  }
 ]
};
