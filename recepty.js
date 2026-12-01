const recepty = [
  {
    id: 'kvaskovy-bochnik',
    nazev: 'Kváskový bochník',
    doba: '20 minut bez kynutí a pečení',
    suroviny: [
      { mnozstvi: '1', jednotka: 'lžíce', nazev: 'žitného kvásku (na rozkvas)' },
      { mnozstvi: '250', jednotka: 'g', nazev: 'jemně mleté žitné celozrnné mouky PROBIO (na rozkvas)' },
      { mnozstvi: '250', jednotka: 'ml', nazev: 'odstáté vlažné vody (na rozkvas)' },
      { mnozstvi: '550', jednotka: 'g', nazev: 'jemně mleté pšeničné celozrnné mouky PROBIO (na těsto)' },
      { mnozstvi: '300', jednotka: 'ml', nazev: 'odstáté vody (na těsto)' },
      { mnozstvi: '20', jednotka: 'g', nazev: 'mořské soli (na těsto)' },
      { mnozstvi: '7', jednotka: 'g', nazev: 'kmínu (na těsto)' }
    ],
    postup: [
      'Večer smíchejte kvásek s žitnou moukou a vlažnou vodou. Mísu přikryjte talířem nebo poklicí a nechte rozkvas pracovat 12 hodin. Druhý den odeberte lžíci do skleničky a uložte ji do lednice na příští pečení.',
      'Ke zbylému rozkvasu přidejte pšeničnou mouku, vodu, sůl a kmín. Vše promíchejte, uhněťte těsto a nechte ho přikryté v míse asi 2 hodiny kynout.',
      'Těsto vyklopte na pomoučený vál, znovu prohněťte a vytvarujte bochánek. Přeneste ho do moukou vysypané ošatky, přikryjte a nechte ještě asi 1 hodinu kynout.',
      'Troubu i plech s pečicím papírem předehřejte na 250 °C. Pro měkčí kůrku můžete na dno trouby postavit kastrůlek nebo plecháček s vodou. Chléb vyklopte na rozpálený plech. Pečte 10 minut při 250 °C, pak snižte teplotu na 200 °C a pečte ještě asi 35–40 minut.',
      'Upečený bochník nechte vychladnout na mřížce.'
    ],
    poznamky: 'Množství: 1 bochník. Středně obtížný, veganský a bezlaktózový recept.\nPro ozdobnou kůrku vyklopte vykynutý bochník na sázecí lopatku nebo pomoučený karton, nařízněte povrch žiletkou a přesuňte chléb na rozpálený plech.'
  },
  {
    id: 'krem-ze-zeleneho-hrasku',
    nazev: 'Krém ze zeleného hrášku',
    doba: '30 minut',
    suroviny: [
      { mnozstvi: '400', jednotka: 'g', nazev: 'mraženého jemného hrášku' },
      { mnozstvi: '200', jednotka: 'g', nazev: 'brambor nakrájených na malé kostičky' },
      { mnozstvi: '1', jednotka: 'stroužek', nazev: 'česneku' },
      { nazev: 'Čerstvě mletý pepř (5 otočení mlýnkem)' },
      { mnozstvi: '700', jednotka: 'ml', nazev: 'vývaru' },
      { nazev: 'Olej' }, { nazev: 'Sůl' }, { nazev: 'Cibule' },
      { mnozstvi: '1', jednotka: 'lžíce', nazev: 'umeocta' }
    ],
    postup: [
      'Na oleji osmažte cibuli dosklovata. Ke konci smažení přidejte česnek.',
      'Přilijte vývar, přisypte brambory nakrájené na malé kostičky a uvařte je doměkka.',
      'Přidejte mražený hrášek a nechte ho povolit. Vařte ho nejvýše 2 minuty, aby si zachoval zelenou barvu.',
      'Polévku rozmixujte dohladka a propasírujte. Dochuťte čerstvě mletým pepřem, umeoctem a solí.'
    ],
    poznamky: 'Podle receptu Green Leaves.'
  },
  {
    "id": "veganske-lasagne",
    "nazev": "Veganské lasagne s čočkou",
    "porce": 6,
    "doba": "90 minut",
    "suroviny": [
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "cibule"
      },
      {
        "mnozstvi": "3",
        "jednotka": "stroužky",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "mrkve"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "žampionů"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "špenátu"
      },
      {
        "nazev": "Předvařená hnědá čočka"
      },
      {
        "nazev": "Sladká paprika"
      },
      {
        "nazev": "Sušený česnek"
      },
      {
        "nazev": "Sušená bazalka"
      },
      {
        "mnozstvi": "425",
        "jednotka": "g",
        "nazev": "rajčatového pyré"
      },
      {
        "nazev": "Sůl a pepř do obou omáček"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "kešu"
      },
      {
        "mnozstvi": "1",
        "jednotka": "hrnek",
        "nazev": "vody na kešu krém"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "jablečného octa"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "dijonské hořčice"
      },
      {
        "nazev": "Šťáva z poloviny citronu"
      },
      {
        "nazev": "Pláty lasagní"
      },
      {
        "nazev": "Lahůdkové droždí"
      }
    ],
    "postup": [
      "Na oleji opečte cibuli s česnekem dozlatova. Přisypte kolečka mrkve a žampiony a orestujte.",
      "Vmíchejte papriku, bazalku, sušený česnek, pyré, čočku a špenát. Povařte do změknutí mrkve, osolte a opepřete.",
      "Kešu rozmixujte s vodou, octem, hořčicí, citronovou šťávou, solí a pepřem.",
      "Na dno zapékací mísy rozetřete zeleninu. Střídejte těstoviny, kešu krém a zeleninu. Zakončete zeleninou.",
      "Pečte asi 30 minut při 180 °C. V půli pečení lasagne přelijte trochou vody. Nechte krátce odpočinout a posypte droždím."
    ],
    "zdroj": "https://aktin.cz/veganske-lasagne",
    "poznamky": "Množství čočky a plátů těstovin zdroj neuvádí."
  },
  {
    "id": "burger-z-cizrny-a-fazoli",
    "nazev": "Burger z cizrny a fazolí",
    "porce": 6,
    "doba": "do 30 minut",
    "suroviny": [
      {
        "mnozstvi": "1",
        "jednotka": "konzerva (400 g)",
        "nazev": "černých nebo červených fazolí"
      },
      {
        "mnozstvi": "1",
        "jednotka": "konzerva (400 g)",
        "nazev": "cizrny"
      },
      {
        "mnozstvi": "1",
        "jednotka": "svazek",
        "nazev": "jarní cibulky"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "čerstvé strouhanky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "uzené papriky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "sezamu"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "lněného semínka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "nazev": "Hladká mouka na poprášení"
      },
      {
        "nazev": "Sůl a pepř"
      },
      {
        "mnozstvi": "6",
        "jednotka": "",
        "nazev": "celozrnných housek"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "rajče"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "ledový salát"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "kyselé okurky"
      }
    ],
    "postup": [
      "Fazole slijte a propláchněte. Dvě třetiny rozmixujte s nasekanou cibulkou, strouhankou, paprikou, solí a pepřem.",
      "Přidejte zbytek fazolí a scezenou cizrnu. Směs ponechte hrubší.",
      "Vytvarujte šest kuliček, poprašte moukou a stlačte na placky silné 2 cm. Posypte oběma druhy semínek.",
      "Placky opečte na oleji z obou stran asi 4–5 minut. Přesuňte na papírovou utěrku.",
      "Housky rozkrojte a naplňte salátem, okurkou, rajčetem a plackou."
    ],
    "zdroj": "https://www.receptynakazdyden.cz/recept/vegan-burger-z-cizrny-a-fazoli/",
    "poznamky": "Housky můžete krátce opéct řezem dolů a potřít kečupem nebo veganskou majonézou."
  },
  {
    "id": "dhal-s-ryzi",
    "nazev": "Indický čočkový dhál s rýží",
    "porce": 3,
    "doba": "25 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "balení",
        "nazev": "hnědé čočky Vilgain R2E"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "cibule"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stroužky",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "garam masaly"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "kurkumy"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kokosového mléka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "bujónu"
      },
      {
        "mnozstvi": "300",
        "jednotka": "ml",
        "nazev": "vody na omáčku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "balení",
        "nazev": "rajčatového pyré"
      },
      {
        "mnozstvi": "280",
        "jednotka": "g",
        "nazev": "rýže basmati"
      },
      {
        "nazev": "Voda na rýži"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "himalájské soli"
      },
      {
        "nazev": "Citron"
      },
      {
        "nazev": "Listová petržel"
      }
    ],
    "postup": [
      "Polovinu cibule nakrájejte a opečte na oleji. Přidejte jeden nasekaný stroužek česneku a předvařenou čočku.",
      "Vmíchejte pyré a bujón rozpuštěný ve 300 ml vody. Přistrouhejte druhý stroužek česneku a krátce povařte.",
      "Přidejte kokosové mléko, garam masalu a kurkumu. Promíchejte a nechte probublat.",
      "Propláchnutou rýži zalijte vodou, přidejte zbytek nakrájené cibule a sůl. Duste při nejnižší teplotě 10–15 minut.",
      "Podávejte s petrželí a citronem na zakápnutí."
    ],
    "zdroj": "https://aktin.cz/rychly-cockovy-dhal-s-ryzi"
  },
  {
    "id": "alfredo-z-fazoli",
    "nazev": "Omáčka Alfredo z bílých fazolí",
    "porce": 2,
    "doba": "20 minut + namáčení předem",
    "suroviny": [
      {
        "mnozstvi": "¼",
        "jednotka": "hrnku",
        "nazev": "kešu natural"
      },
      {
        "mnozstvi": "1",
        "jednotka": "hrnek",
        "nazev": "uvařených bílých máslových fazolí"
      },
      {
        "mnozstvi": "½",
        "jednotka": "kostky",
        "nazev": "pevného uzeného tofu"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stroužky",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "lahůdkového droždí"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "cibulového prášku (volitelně)"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "citronové šťávy"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "½",
        "jednotka": "hrnku",
        "nazev": "horké vody nebo vývaru z fazolí"
      },
      {
        "nazev": "Těstoviny"
      },
      {
        "nazev": "Sůl a černý pepř"
      },
      {
        "nazev": "Veganský parmezán na posypání"
      }
    ],
    "postup": [
      "Kešu namočte do studené vody alespoň na 4 hodiny. Suché fazole nechte namočené alespoň 12 hodin a uvařte doměkka. Lze použít i konzervované.",
      "Uvařte těstoviny podle obalu. Na oleji opečte drobné kostičky tofu dokřupava. Přidejte nasekaný česnek, po minutě vmíchejte scezené těstoviny.",
      "Kešu rozmixujte s fazolemi, droždím, citronovou šťávou, vodou nebo vývarem a případně cibulovým práškem. Osolte a promíchejte s těstovinami.",
      "Na talíři opepřete a posypte veganským parmezánem."
    ],
    "zdroj": "https://www.vegmania.cz/recepty/omacka-alfredo-z-bilych-fazoli/",
    "poznamky": "Na domácí posyp smíchejte 3 díly mletých semínek či ořechů, 1 díl lahůdkového droždí a větší špetku soli."
  },
  {
    "id": "houbove-rizoto",
    "nazev": "Houbové rizoto s hráškem a tempehem",
    "porce": 1,
    "suroviny": [
      {
        "nazev": "Rýže"
      },
      {
        "nazev": "Sušené houby"
      },
      {
        "nazev": "Cibule"
      },
      {
        "nazev": "Mražený hrášek"
      },
      {
        "nazev": "Tempeh"
      },
      {
        "nazev": "Olivový olej"
      },
      {
        "nazev": "Sójová omáčka"
      },
      {
        "nazev": "Vegeta natural"
      }
    ],
    "postup": [
      "Předem namočte houby a uvařte rýži. Cibuli nakrájenou na kostičky osmahněte na oleji.",
      "Přidejte houby a Vegetu. Duste do změknutí, pak přisypte hrášek a kousky tempehu. Krátce poduste.",
      "Ochutnejte se sójovou omáčkou a vmíchejte uvařenou rýži. Podávejte se zeleninovým salátem."
    ],
    "zdroj": "https://www.toprecepty.cz/recept/17219-houbove-rizoto-s-hraskem-a-tempehem/",
    "poznamky": "Autorka používá uzený tempeh. Množství surovin neuvádí."
  },
  {
    "id": "celerova-polevka",
    "nazev": "Celerová polévka s bramborami",
    "doba": "35 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje nebo rostlinného másla"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "cibule"
      },
      {
        "mnozstvi": "4",
        "jednotka": "velké stroužky",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "6",
        "jednotka": "šálků",
        "nazev": "celerových plátků"
      },
      {
        "mnozstvi": "2",
        "jednotka": "šálky",
        "nazev": "brambor na kolečka"
      },
      {
        "mnozstvi": "4",
        "jednotka": "šálky",
        "nazev": "zeleninového vývaru"
      },
      {
        "mnozstvi": "1",
        "jednotka": "šálek",
        "nazev": "vody"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "bobkový list (volitelně)"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "pepře"
      },
      {
        "mnozstvi": "⅛–¼",
        "jednotka": "lžičky",
        "nazev": "kajenského pepře"
      },
      {
        "nazev": "Čerstvé bylinky"
      },
      {
        "nazev": "Zakysaná smetana podle výběru"
      },
      {
        "nazev": "Baby špenát nebo petrželka navíc (volitelně)"
      },
      {
        "nazev": "Celerové listy, olej a semínka černuchy na ozdobu (volitelně)"
      }
    ],
    "postup": [
      "Cibuli na kostičky opékejte na tuku 5 minut. Přidejte nasekaný česnek a míchejte ještě 1–2 minuty.",
      "Přidejte celer, brambory, vývar, vodu a koření. Zelenina má být právě ponořená. Přikryjte a vařte mírně asi 10 minut do změknutí.",
      "Odstraňte bobkový list, odstavte a nechte v polévce zavadnout bylinky. Pro zelenější barvu lze přidat hrst špenátu.",
      "Rozmixujte dohladka, vmíchejte smetanu a zlehka prohřejte.",
      "Na ozdobu osmažte celerové listy 10–20 sekund z každé strany a osušte na papíře. Počítejte 3–5 listů na misku. Černuchu krátce opečte, až začne praskat."
    ],
    "zdroj": "https://www.vegan.cz/recepty/celerova-polevka/"
  },
  {
    "id": "polevka-z-cervenych-fazoli",
    "nazev": "Fazolová polévka z červených fazolí",
    "porce": 4,
    "doba": "38 minut",
    "suroviny": [
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "cibule"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stroužky",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "800",
        "jednotka": "g",
        "nazev": "uvařených červených fazolí"
      },
      {
        "mnozstvi": "800",
        "jednotka": "ml",
        "nazev": "kuřecího nebo zeleninového vývaru"
      },
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "krájených rajčat"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "mletého kmínu"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "sušeného koriandru"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mleté papriky"
      },
      {
        "nazev": "Sůl a pepř"
      },
      {
        "nazev": "Listová petržel nebo koriandr"
      },
      {
        "nazev": "Tortillové krekry s chia a solí k podávání"
      }
    ],
    "postup": [
      "Na oleji nechte změknout nakrájenou cibuli a česnek. Vmíchejte fazole a rajčata, zalijte vývarem.",
      "Přiveďte k varu a na mírném ohni vařte 10 minut. Přisypte kmín, koriandr a papriku. Hustotu upravte vodou nebo vývarem.",
      "Vařte dalších 10 minut do změknutí fazolí. Osolte, opepřete a podávejte s nasekanými bylinkami a krekry."
    ],
    "zdroj": "https://aktin.cz/fazolova-polevka-z-cervenych-fazoli"
  },
  {
    "id": "dhal-se-spenatem",
    "nazev": "Dhál z červené čočky se špenátem",
    "porce": 8,
    "doba": "30 minut",
    "suroviny": [
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "velká žlutá cibule"
      },
      {
        "mnozstvi": "5",
        "jednotka": "stroužků",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "strouhaného čerstvého zázvoru"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "garam masaly"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "kurkumy"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "chilli vloček"
      },
      {
        "mnozstvi": "1½",
        "jednotka": "hrnku",
        "nazev": "suché červené čočky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "konzerva (14 oz)",
        "nazev": "krájených rajčat"
      },
      {
        "mnozstvi": "1",
        "jednotka": "konzerva (13,5 oz)",
        "nazev": "plnotučného kokosového mléka"
      },
      {
        "mnozstvi": "3",
        "jednotka": "hrnky",
        "nazev": "zeleninového vývaru"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli nebo podle chuti"
      },
      {
        "nazev": "Šťáva z poloviny citronu"
      },
      {
        "mnozstvi": "3–4",
        "jednotka": "hrnky",
        "nazev": "baby špenátu"
      },
      {
        "mnozstvi": "4",
        "jednotka": "hrnky",
        "nazev": "uvařené bílé nebo hnědé rýže"
      },
      {
        "nazev": "Veganský naan"
      }
    ],
    "postup": [
      "Na oleji opékejte nakrájenou cibuli 5 minut. Přidejte česnek a zázvor a míchejte ještě minutu.",
      "Přisypte garam masalu, kurkumu a chilli. Je-li směs suchá, přilijte pár lžic vody.",
      "Přidejte čočku, rajčata i se šťávou, kokosové mléko a vývar. Přiveďte k varu a na mírném ohni vařte asi 15 minut doměkka. Občas zamíchejte.",
      "Vmíchejte citronovou šťávu a špenát, který nechte zavadnout. Dosolte. Podávejte s rýží a naanem."
    ],
    "zdroj": "https://www.noracooks.com/red-lentil-dahl/",
    "poznamky": "Míry jsou americké. Na závěr lze přidat kokosové mléko, rostlinný jogurt nebo kešu krém."
  },
  {
    "id": "dhal-s-rajcaty",
    "nazev": "Indický dhal z červené čočky s rajčaty",
    "porce": 4,
    "doba": "35 minut (10 minut příprava, 25 minut vaření)",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "červené čočky"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "cibule"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "větší rajčata"
      },
      {
        "mnozstvi": "100",
        "jednotka": "ml",
        "nazev": "kokosového mléka"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "garam masaly"
      },
      {
        "nazev": "Chilli"
      },
      {
        "nazev": "Kurkuma"
      },
      {
        "mnozstvi": "1–2",
        "jednotka": "hrnky",
        "nazev": "zeleninového vývaru"
      },
      {
        "mnozstvi": "1",
        "jednotka": "stroužek",
        "nazev": "česneku"
      },
      {
        "nazev": "Řepkový olej"
      },
      {
        "nazev": "Sůl"
      },
      {
        "nazev": "Čerstvý koriandr"
      },
      {
        "nazev": "Rýže k podávání"
      }
    ],
    "postup": [
      "Na oleji orestujte drobně nakrájenou cibuli. Krátce s ní opečte koření garam masala, chilli a kurkumu.",
      "Přisypte propláchnutou čočku a rajčata na kostky, zalijte vývarem. Vařte do změknutí a podle potřeby postupně dolévejte vodu.",
      "Vmíchejte kokosové mléko, utřený česnek a sůl. Podávejte s rýží a čerstvým koriandrem."
    ],
    "zdroj": "https://proveg.org/cz/recepty/indicky-dhal-z-cervene-cocky-s-rajcaty/"
  },
  {
    "id": "noky-se-spenatem",
    "nazev": "Veganské noky se špenátem a tofu",
    "doba": "16–30 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "1",
        "jednotka": "kg",
        "nazev": "bramborových noků"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "uzeného tofu"
      },
      {
        "mnozstvi": "350",
        "jednotka": "g",
        "nazev": "mraženého špenátu"
      },
      {
        "mnozstvi": "1",
        "jednotka": "stroužek",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "sušeného oregana"
      },
      {
        "nazev": "Sůl"
      },
      {
        "nazev": "Pepř"
      }
    ],
    "postup": [
      "Noky uvařte podle návodu a sceďte. Mezitím nakrájejte tofu na kostičky a opečte na oleji dozlatova. Dejte ho stranou.",
      "V pánvi krátce rozvoňte nasekaný česnek. Přidejte špenát a oregano a poduste, až špenát povolí a prohřeje se.",
      "Vmíchejte noky a tofu, osolte a opepřete."
    ],
    "zdroj": "https://www.albert.cz/recepty/veganske-noky-se-spenatem-a-tofu/r/a242708",
    "poznamky": "Suroviny podle Alberta, domácí postup."
  },
  {
    "id": "bazalkove-pesto",
    "nazev": "Bazalkové pesto",
    "suroviny": [
      {
        "mnozstvi": "asi 60",
        "jednotka": "listů",
        "nazev": "čerstvé bazalky"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "piniových oříšků"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "lahůdkového droždí (volitelně)"
      },
      {
        "nazev": "Česnek podle chuti"
      },
      {
        "mnozstvi": "7",
        "jednotka": "lžic",
        "nazev": "olivového oleje"
      },
      {
        "nazev": "Malá špetka soli"
      }
    ],
    "postup": [
      "Bazalku krátce spařte v osolené vroucí vodě. Hned ji přeneste do ledové vody, sceďte a osušte.",
      "Česnek utřete a spolu s bazalkou a piniemi rozmělněte v hmoždíři nebo mixéru. Podle chuti přisypte droždí.",
      "Zapracujte olivový olej. Pesto uchovejte v uzavřené sklenici v lednici nebo zamrazte."
    ],
    "zdroj": "https://www.vegan.cz/recepty/bazalkove-pesto/"
  },
  {
    "id": "robi-se-spenatem",
    "nazev": "Robi se špenátem a bramborovým knedlíkem",
    "suroviny": [
      {
        "nazev": "Robi"
      },
      {
        "nazev": "Sójová omáčka shoyu nebo tamari"
      },
      {
        "mnozstvi": "600",
        "jednotka": "g",
        "nazev": "uvařených brambor"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "hrubé mouky"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "krupice"
      },
      {
        "nazev": "Voda a sůl na těsto"
      },
      {
        "mnozstvi": "450",
        "jednotka": "g",
        "nazev": "mraženého špenátu"
      },
      {
        "nazev": "Cibule"
      },
      {
        "mnozstvi": "3",
        "jednotka": "stroužky",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "oleje na cibuli + olej na robi"
      },
      {
        "nazev": "Sůl a pepř"
      },
      {
        "nazev": "Sušené sójové mléko nebo lahůdkové droždí na zahuštění"
      }
    ],
    "postup": [
      "Robi nechte marinovat v sójové omáčce. Brambory uvařené ve slupce oloupejte a nastrouhejte.",
      "Přidejte mouku, krupici, trochu vody a sůl. Vypracujte těsto, vytvarujte válečky a vařte ve vroucí vodě asi 15 minut. Občas je uvolněte vařečkou.",
      "Cibuli zpěňte na lžíci oleje. Přidejte částečně povolený špenát a míchejte, až rozmrzne. Dochuťte česnekem, solí a pepřem. Podle potřeby zahustěte sójovým mlékem v prášku nebo droždím.",
      "Marinované robi krátce opečte na rozpáleném oleji a opepřete. Podávejte s knedlíkem a špenátem."
    ],
    "zdroj": "https://www.vegmania.cz/recepty/robi-se-spenatem-bramborovym-knedlikem/"
  },
  {
    "id": "sojove-vypecky",
    "nazev": "Sójové výpečky se špenátem a bramborovým knedlíkem",
    "suroviny": [
      {
        "mnozstvi": "700",
        "jednotka": "g",
        "nazev": "brambor"
      },
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "hrubé mouky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "špetka",
        "nazev": "soli na knedlíky"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "špenátové protlaky"
      },
      {
        "mnozstvi": "5–8",
        "jednotka": "stroužků",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "cibule do špenátu"
      },
      {
        "nazev": "Hraška nebo hladká mouka na zahuštění"
      },
      {
        "mnozstvi": "1",
        "jednotka": "balení",
        "nazev": "suchého sójového masa"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "velká cibule k výpečkům"
      },
      {
        "nazev": "Škrob (1 lžíce na 200 ml tekutiny)"
      },
      {
        "nazev": "Adžika"
      },
      {
        "nazev": "Sójová omáčka"
      },
      {
        "nazev": "Sůl a pepř"
      },
      {
        "nazev": "Voda"
      }
    ],
    "postup": [
      "Suché sójové kostky nebo plátky rozložte do pekáče. Přidejte adžiku, sójovou omáčku a tolik vody, aby bylo maso ponořené. Pečte při 180–200 °C. Po 15 minutách přidejte cibuli na kolečka, tekutinu průběžně doplňujte.",
      "Oloupané brambory uvařte, nastrouhejte a spojte s moukou a solí. Ze soudržného těsta vyválejte dvě šišky. Vařte 15–20 minut, až vyplavou.",
      "Špenát rozmrazte v hrnci. Přidejte česnek, sójovou omáčku, sůl a pepř. Zahustěte hraškou nebo moukou a vmíchejte zvlášť dozlatova osmaženou cibuli.",
      "Až sója změkne (asi po půlhodině), vmíchejte škrob rozmíchaný ve vodě se sójovou omáčkou, adžikou a pepřem. Krátce zapečte, aby šťáva zhoustla."
    ],
    "zdroj": "https://www.zivotbezkrutosti.cz/?p=recepty&id=2"
  },
  {
    "id": "cockovy-salat",
    "nazev": "Čočkový salát s kukuřízkem",
    "porce": 4,
    "doba": "30 minut",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "velkozrnné zelené čočky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "balení",
        "nazev": "salátu little gem"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "cherry rajčat"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "ředkviček"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "salátová okurka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "balení",
        "nazev": "kukuřízku nebo tofu"
      },
      {
        "mnozstvi": "1",
        "jednotka": "hrst",
        "nazev": "semínek"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "sójové omáčky"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje + trochu na pánev"
      },
      {
        "nazev": "Citronová šťáva"
      },
      {
        "nazev": "Sůl a pepř"
      }
    ],
    "postup": [
      "Čočku propláchněte a vařte v zakryté nádobě s vodou a půl lžičkou soli asi 20 minut. Má zůstat lehce křupavá. Sceďte a zchlaďte studenou vodou.",
      "K listům salátu přidejte čtvrtky rajčat, plátky ředkviček a kousky okurky. Vmíchejte čočku, citronovou šťávu a dvě lžíce oleje. Osolte a opepřete.",
      "Kostičky kukuřízku nebo tofu opečte na troše oleje a přidejte do mísy.",
      "Semínka nasucho opražte. Pánev odstavte, semínka zakápněte sójovou omáčkou a posypte jimi porce salátu."
    ],
    "zdroj": "https://www.vegmania.cz/recepty/cockovy-salat/"
  }
];
