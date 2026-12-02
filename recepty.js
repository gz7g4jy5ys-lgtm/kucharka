const recepty = [
  {
    id: 'kvaskovy-bochnik',
    kategorie: 'pecivo',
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
    kategorie: 'polevky',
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "omacky",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "polevky",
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
    "kategorie": "polevky",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "pomazanky-a-pesta",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "hlavni-jidla",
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
    "kategorie": "salaty-a-prilohy",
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
  },
  {
    "id": "maruskaveg-risotto-s-medvedim-cesnekem",
    "kategorie": "hlavni-jidla",
    "nazev": "Risotto s medvědím česnekem",
    "porce": "4",
    "doba": "příprava 15 minut · vaření 40 minut",
    "suroviny": [
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "čerstvého medvědího česneku",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "pekanových ořechů",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "100",
        "jednotka": "ml",
        "nazev": "olivového oleje",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "pepře",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "svazky",
        "nazev": "chřestu (cca 800 g)",
        "skupina": "risotto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "rostlinného oleje",
        "skupina": "risotto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "cibule šalotky",
        "skupina": "risotto"
      },
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "rýže arborio",
        "skupina": "risotto"
      },
      {
        "mnozstvi": "300",
        "jednotka": "ml",
        "nazev": "bílého suchého vína",
        "skupina": "risotto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "l",
        "nazev": "zeleninového vývaru (str. 120)",
        "skupina": "risotto"
      },
      {
        "mnozstvi": "3",
        "jednotka": "lžíce",
        "nazev": "pesta z medvědího česneku",
        "skupina": "risotto"
      },
      {
        "nazev": "čerstvý hrášek",
        "skupina": "k servírování"
      },
      {
        "nazev": "pekanové ořechy",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Rozmixuj medvědí česnek s pekany, olivovým olejem, solí a pepřem. Pesto přendej do čisté sklenice a dej do lednice.",
      "Chřestu odlom dřevnaté konce. Vař ho 5 minut a zchlaď. Stonky nakrájej, špičky opeč na oleji a osol.",
      "Na oleji orestuj šalotky a krátce opeč rýži. Na mírném ohni ji přibližně 40 minut postupně podlévej vývarem a vínem, dokud nezměkne.",
      "Vmíchej 3 lžíce pesta a kousky chřestu. Podávej se špičkami, hráškem a pekany."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 8–9."
  },
  {
    "id": "maruskaveg-mac-and-cheese",
    "kategorie": "hlavni-jidla",
    "nazev": "Mac and cheese",
    "porce": "4",
    "doba": "příprava 10 minut · vaření 15 minut",
    "suroviny": [
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "květáku",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "mrkve",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "brambor",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "cibuli",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "30",
        "jednotka": "g",
        "nazev": "lahůdkového droždí",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "100",
        "jednotka": "ml",
        "nazev": "neslazeného rostlinného mléka",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "citrónové šťávy",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "sladké mleté papriky",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "mletého pepře",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "těstovin",
        "skupina": "k servírování"
      },
      {
        "nazev": "sladkou mletou papriku",
        "skupina": "k servírování"
      },
      {
        "nazev": "čerstvou petrželku",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Květák, mrkev, brambory a cibuli nakrájej a vař 15 minut doměkka. Mezitím uvař těstoviny podle obalu.",
      "Zeleninu slij, ale nech si asi 100 ml vody z vaření. Rozmixuj s droždím, rostlinným mlékem, citronovou šťávou, paprikou, solí a pepřem.",
      "Omáčku promíchej s těstovinami a posyp paprikou a petrželkou."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 10–11."
  },
  {
    "id": "maruskaveg-pohankovo-cockova-sekana",
    "kategorie": "hlavni-jidla",
    "nazev": "Pohankovo-čočková sekaná",
    "doba": "příprava 30 minut · pečení 40 minut",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "pohanky loupané - krup",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "malé hnědé čočky",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "sterilovaného zelí",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "mletého lněného semínka (+ 2 lžíce vody)",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "rostlinného oleje",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "cibule",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "žampiónů",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "plnotučné hořčice",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "sušené majoránky",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli",
        "skupina": "sekaná"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "pepře",
        "skupina": "sekaná"
      },
      {
        "nazev": "olej na potření",
        "skupina": "sekaná"
      },
      {
        "nazev": "bramborová kaše",
        "skupina": "k servírování"
      },
      {
        "nazev": "kysané zelí",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Propláchni a zvlášť uvař čočku (asi 20 minut) a pohanku (asi 15 minut). Lněné semínko nech 10 minut nabobtnat ve 2 lžících vody.",
      "Na oleji opeč cibuli a žampiony. Přidej uvařenou čočku, pohanku, sterilované zelí, lněné semínko, hořčici a koření. Rozmixuj na soudržnou směs.",
      "Na plechu s pečicím papírem vytvaruj šišku, případně ji potři olejem. Peč 40 minut při 180 °C. Podávej s kaší a kysaným zelím."
    ],
    "poznamky": "Množství nebo forma: 1 šiška.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 12–13."
  },
  {
    "id": "maruskaveg-testoviny-s-chrestem",
    "kategorie": "hlavni-jidla",
    "nazev": "Těstoviny s chřestem",
    "porce": "2",
    "doba": "příprava 10 minut · vaření 10 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "rostlinného oleje",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "cibule",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stroužky",
        "nazev": "česneku",
        "skupina": "omáčka"
      },
      {
        "nazev": "menší svazek zeleného chřestu",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "hrášku",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "čerstvého špenátu",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "200",
        "jednotka": "ml",
        "nazev": "rostlinné smetany (str. 126)",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "lahůdkového droždí",
        "skupina": "omáčka"
      },
      {
        "nazev": "šťáva z 1 citronu",
        "skupina": "omáčka"
      },
      {
        "nazev": "sůl, pepř",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "160",
        "jednotka": "g",
        "nazev": "semolinových těstovin",
        "skupina": "k servírování"
      },
      {
        "nazev": "plátky citronu",
        "skupina": "k servírování"
      },
      {
        "nazev": "klíčky hrášku",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Uvař těstoviny. Odlom tvrdé konce chřestu a zbytek nakrájej.",
      "Na oleji nech zesklovatět cibuli, krátce opeč česnek. Přidej chřest, hrášek a smetanu. Nech 5–10 minut probublávat a ke konci přidej špenát.",
      "Dochuť citronem, solí, pepřem a droždím. Promíchej s těstovinami a podávej s citronem a klíčky."
    ],
    "poznamky": "Podle chuti lze přidat opečené tofu nebo tempeh.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 14–15."
  },
  {
    "id": "maruskaveg-spenatove-livance",
    "kategorie": "hlavni-jidla",
    "nazev": "Špenátové lívance",
    "porce": "2",
    "doba": "příprava 10 minut · opékání 20 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "lívance"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "celozrnné špaldové mouky",
        "skupina": "lívance"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kypřicího prášku",
        "skupina": "lívance"
      },
      {
        "mnozstvi": "300",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "lívance"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "čerstvého špenátu",
        "skupina": "lívance"
      },
      {
        "nazev": "sůl",
        "skupina": "lívance"
      },
      {
        "nazev": "pepř",
        "skupina": "lívance"
      },
      {
        "nazev": "olej na smažení",
        "skupina": "lívance"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "tempehu",
        "skupina": "k servírování"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "avokádo",
        "skupina": "k servírování"
      },
      {
        "nazev": "listy salátu, klíčky",
        "skupina": "k servírování"
      },
      {
        "nazev": "hrst mandlí",
        "skupina": "k servírování"
      },
      {
        "nazev": "konopná semínka",
        "skupina": "k servírování"
      },
      {
        "nazev": "kokosový jogurt",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Smíchej mouky s kypřicím práškem, solí a pepřem. Špenát rozmixuj s mlékem a vmíchej k mouce.",
      "Na troše oleje opeč lívance z obou stran dozlatova. Podávej s opečeným tempehem, avokádem, salátem, klíčky, mandlemi, konopnými semínky a jogurtem."
    ],
    "poznamky": "Množství nebo forma: 10 ks 2 porce.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 16–17."
  },
  {
    "id": "maruskaveg-zampionova-omacka",
    "kategorie": "omacky",
    "nazev": "Žampiónová omáčka",
    "porce": "2",
    "doba": "příprava 20 minut · vaření 20 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "rostlinného oleje",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "cibule",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "pórku",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "nesolených arašídů",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "hnědých žampiónů",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "200",
        "jednotka": "ml",
        "nazev": "rostlinné smetany (str. 126)",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mletého kmínu",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "mletého pepře",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "rýže basmati",
        "skupina": "k servírování"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "uzeného tempehu",
        "skupina": "k servírování"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "oleje",
        "skupina": "k servírování"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "brokolice",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Na oleji opeč cibuli, pórek a arašídy. Přidej plátky žampionů a opeč dozlatova. Vmíchej smetanu, sůl, kmín a pepř.",
      "Basmati uvař v dvojnásobném množství vody. Brokolici krátce povař a tempeh osmaž na oleji. Podávej dohromady."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 18–19."
  },
  {
    "id": "maruskaveg-zapecene-brambory",
    "kategorie": "hlavni-jidla",
    "nazev": "Zapečené brambory",
    "porce": "4",
    "doba": "příprava 30 minut · pečení 40 minut",
    "suroviny": [
      {
        "mnozstvi": "700",
        "jednotka": "g",
        "nazev": "syrových brambor"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "brokolice"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "červenou cibuli"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "uzeného tofu"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kešu ořechů",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "rostlinného mléka",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "zeleninového vývaru (str. 120)",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "3",
        "jednotka": "lžíce",
        "nazev": "lahůdkového droždí",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "kukuřičného škrobu",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "sladké mleté papriky",
        "skupina": "omáčka"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "pepře",
        "skupina": "omáčka"
      },
      {
        "nazev": "čerstvou petrželku",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Kešu na 2 hodiny namoč. Brambory oloupej a nakrájej na 2–3 mm plátky, brokolici rozděl na malé růžičky a nakrájej cibuli a tofu.",
      "Scezené kešu rozmixuj s mlékem, vývarem, droždím, škrobem a kořením. Brambory, zeleninu a tofu navrstvi do pekáčku a přelij omáčkou.",
      "Peč 40 minut při 200 °C a případně ozdob petrželkou."
    ],
    "poznamky": "Množství nebo forma: 4 porce pekáček cca 25x15 cm.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 20–21."
  },
  {
    "id": "maruskaveg-sisky-s-makem",
    "kategorie": "hlavni-jidla",
    "nazev": "Šišky s mákem",
    "porce": "2",
    "doba": "příprava 20 minut · vaření 5 minut",
    "suroviny": [
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "bílého tofu",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "45",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "ml",
        "nazev": "javorového sirupu",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "citrónové šťávy",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "180",
        "jednotka": "g",
        "nazev": "hladké pohankové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "15",
        "jednotka": "g",
        "nazev": "kukuřičného škrobu",
        "skupina": "těsto"
      },
      {
        "nazev": "špetku soli",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "60",
        "jednotka": "g",
        "nazev": "strouhaného kokosu",
        "skupina": "k dokončení"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "celého máku",
        "skupina": "k dokončení"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "kokosového oleje",
        "skupina": "k dokončení"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Tofu rozmixuj se sójovým mlékem, 40 ml sirupu a citronem. Přidej mouku, škrob a sůl a vypracuj nelepivé těsto.",
      "Vytvaruj šišky a vař ve vroucí vodě přibližně 5 minut, až vyplavou. První rozkroj a zkontroluj střed.",
      "Po scezení promíchej s kokosovým olejem a 2 lžícemi sirupu. Posyp rozmixovaným kokosem a mákem."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 22–23."
  },
  {
    "id": "maruskaveg-slane-palacinky",
    "kategorie": "hlavni-jidla",
    "nazev": "Slané palačinky",
    "porce": "2",
    "doba": "příprava 20 minut · smažení 20 minut",
    "suroviny": [
      {
        "mnozstvi": "120",
        "jednotka": "g",
        "nazev": "quinoy",
        "skupina": "palačinky"
      },
      {
        "mnozstvi": "250",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "palačinky"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "baby špenátu",
        "skupina": "palačinky"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "kukuřičného škrobu",
        "skupina": "palačinky"
      },
      {
        "nazev": "špetku soli",
        "skupina": "palačinky"
      },
      {
        "nazev": "kokosový olej na smažení",
        "skupina": "palačinky"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "bílého tofu",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kešu ořechů",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "120",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "80",
        "jednotka": "ml",
        "nazev": "rostlinného oleje",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "citrónové šťávy",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "pepře",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "jarní cibulky",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "5",
        "jednotka": "",
        "nazev": "ředkviček",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "čerstvého hrášku",
        "skupina": "náplň"
      }
    ],
    "postup": [
      "Přes noc zvlášť namoč quinou a kešu. Scezenou quinou rozmixuj s mlékem, špenátem, škrobem a solí. Těsto nech nejméně 5 minut odležet.",
      "Na pánvi s kokosovým olejem rozlij po naběračce těsta. Než palačinku otočíš, nech spodek zpevnit.",
      "Kešu rozmixuj s tofu, mlékem, olejem, citronem, solí a pepřem. Přidej nakrájenou cibulku, ředkvičky a hrášek. Palačinky naplň a podávej."
    ],
    "poznamky": "Množství nebo forma: 6 ks 2 porce.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 24–25."
  },
  {
    "id": "maruskaveg-rukolove-pesto",
    "kategorie": "pomazanky-a-pesta",
    "nazev": "Rukolové pesto",
    "porce": "4",
    "doba": "20 minut",
    "suroviny": [
      {
        "mnozstvi": "130",
        "jednotka": "g",
        "nazev": "listů rukoly",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "60",
        "jednotka": "g",
        "nazev": "lískových ořechů",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "ml",
        "nazev": "olivového oleje",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "pepře",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "stroužek česneku",
        "skupina": "pesto"
      },
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "tagliatelle či jiných těstovin",
        "skupina": "pesto"
      },
      {
        "nazev": "konopná semínka",
        "skupina": "k servírování"
      },
      {
        "nazev": "klíčky (str. 112)",
        "skupina": "k servírování"
      },
      {
        "nazev": "ořechy",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Lískové ořechy nasucho opraž. Rozmixuj s rukolou, olejem, solí, pepřem a česnekem.",
      "Promíchej s uvařenými těstovinami a podávej s klíčky, konopnými semínky a ořechy."
    ],
    "poznamky": "Pokud pesto uchováváš, dej ho do čisté sklenice do lednice. Lze ho i zamrazit.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 26–27."
  },
  {
    "id": "maruskaveg-zeleninova-bowl",
    "kategorie": "salaty-a-prilohy",
    "nazev": "Zeleninová bowl",
    "porce": "2",
    "doba": "30 minut",
    "suroviny": [
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "větší batát"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "quinoy"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "vařených fazolí"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "uzeného tempehu"
      },
      {
        "mnozstvi": "10",
        "jednotka": "",
        "nazev": "cherry rajčat"
      },
      {
        "nazev": "hrst polníčku"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "okurky"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "papriky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "avokádo"
      },
      {
        "nazev": "sezamová semínka"
      },
      {
        "nazev": "para ořechy"
      },
      {
        "nazev": "olivový olej"
      },
      {
        "nazev": "citronovou šťávu"
      },
      {
        "nazev": "sůl"
      },
      {
        "nazev": "černou sůl"
      },
      {
        "nazev": "pepř"
      }
    ],
    "postup": [
      "Batát nakrájej na půlcentimetrová kolečka, lehce naolejuj a peč 20 minut při 200 °C. Quinou propláchni horkou vodou a vař 15 minut.",
      "Zeleninu nakrájej a rozděl do misek s batátem, quinoou, fazolemi, tempehem a para ořechy. Zakápni olejem a citronem, přidej sůl, pepř a sezam. Na avokádo se hodí černá sůl."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 28–29."
  },
  {
    "id": "maruskaveg-zeleninove-zavitky",
    "kategorie": "salaty-a-prilohy",
    "nazev": "Zeleninové závitky",
    "porce": "4",
    "doba": "1 hodina",
    "suroviny": [
      {
        "mnozstvi": "24",
        "jednotka": "",
        "nazev": "rýžových papírů",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "tenkých rýžových nudlí",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "",
        "nazev": "menšího červeného zelí",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "3",
        "jednotka": "",
        "nazev": "mrkve",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "okurku",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "ledového salátu",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "malou skleničku bambusových výhonků",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "uzené tofu",
        "skupina": "závitky"
      },
      {
        "nazev": "sezamová semínka",
        "skupina": "závitky"
      },
      {
        "mnozstvi": "4",
        "jednotka": "lžíce",
        "nazev": "arašídového másla (str. 118)",
        "skupina": "dip"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje",
        "skupina": "dip"
      },
      {
        "mnozstvi": "10",
        "jednotka": "lžic",
        "nazev": "vody",
        "skupina": "dip"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "plnotučné hořčice",
        "skupina": "dip"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu",
        "skupina": "dip"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "dip"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "pepře",
        "skupina": "dip"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "menší stroužky česneku",
        "skupina": "dip"
      },
      {
        "nazev": "šťávu z 1 limetky",
        "skupina": "dip"
      }
    ],
    "postup": [
      "Uvař nudle. Zeleninu a tofu nakrájej na tenké proužky. Připrav si bambusové výhonky a sezam.",
      "Dvojice rýžových papírů namáčej ve vlažné vodě. Do středu dej náplň, přelož boky dovnitř a zaroluj.",
      "Promíchej suroviny na dip s prolisovaným česnekem. Závitky rozkroj a podávej s dipem."
    ],
    "poznamky": "Množství nebo forma: 4 porce 12 závitků.\nPodle předlohy lze závitky balit i do jednoho papíru, dvojitá vrstva se ale méně trhá.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 30–31."
  },
  {
    "id": "maruskaveg-kung-pao-se-seitanem-a-ryzi",
    "kategorie": "hlavni-jidla",
    "nazev": "Kung Pao se seitanem a rýží",
    "porce": "2",
    "doba": "příprava 20 minut · vaření 20 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "plátky",
        "nazev": "seitanu (str. 124)"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "plnotučné hořčice"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "sójové omáčky"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu"
      },
      {
        "mnozstvi": "3",
        "jednotka": "lžíce",
        "nazev": "oleje"
      },
      {
        "nazev": "hrst arašídů"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "jarní cibulky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "mrkev"
      },
      {
        "mnozstvi": "8",
        "jednotka": "",
        "nazev": "ředkviček"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "žluté papriky"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "arašídového másla (str. 118)"
      },
      {
        "mnozstvi": "160",
        "jednotka": "g",
        "nazev": "rýže",
        "skupina": "k servírování"
      },
      {
        "nazev": "zelenou část jarní cibulky",
        "skupina": "k servírování"
      },
      {
        "nazev": "arašídy",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Proužky seitanu nech odležet v oleji, sójové omáčce, sirupu a hořčici. Mezitím nakrájej zeleninu a uvař rýži.",
      "Na oleji opeč cibulku s arašídy, poté přidej mrkev a seitan. Papriku a ředkvičky přidej až nakonec a opékej je jen pár minut.",
      "Vmíchej arašídové máslo, podle potřeby nařeď vodou a podávej s rýží, natí jarní cibulky a arašídy."
    ],
    "poznamky": "Seitan lze nahradit tempehem.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 32–33."
  },
  {
    "id": "maruskaveg-pecene-brambory-s-chrestem",
    "kategorie": "salaty-a-prilohy",
    "nazev": "Pečené brambory s chřestem",
    "porce": "2",
    "doba": "příprava 20 minut · pečení 30 minut",
    "suroviny": [
      {
        "mnozstvi": "700",
        "jednotka": "g",
        "nazev": "menších brambor"
      },
      {
        "mnozstvi": "12",
        "jednotka": "ks",
        "nazev": "zeleného chřestu"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "uzeného tempehu"
      },
      {
        "mnozstvi": "4",
        "jednotka": "lžíce",
        "nazev": "řepkového oleje",
        "skupina": "marináda"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "citronové šťávy",
        "skupina": "marináda"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stroužky",
        "nazev": "česneku",
        "skupina": "marináda"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "marináda"
      },
      {
        "nazev": "čerstvou petrželku",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Troubu předehřej na 200 °C. Chřest omyj a odlom tvrdé konce. Brambory přepůl a tempeh nakrájej na kostičky.",
      "Promíchej s olejem, citronem, prolisovaným česnekem a solí. Dej do zapékací mísy a peč 30 minut při 220 °C. Během pečení aspoň dvakrát promíchej. Podávej s petrželkou."
    ],
    "poznamky": "Předloha uvádí 200 °C pro předehřátí a 220 °C pro samotné pečení.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 34–35."
  },
  {
    "id": "maruskaveg-pohankovy-salat",
    "kategorie": "salaty-a-prilohy",
    "nazev": "Pohankový salát",
    "porce": "2",
    "doba": "příprava 20 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "svazky",
        "nazev": "ředkviček"
      },
      {
        "nazev": "hrst čerstvého hrášku"
      },
      {
        "nazev": "hrst nasekané petrželové natě"
      },
      {
        "nazev": "hrst lískových ořechů"
      },
      {
        "mnozstvi": "1",
        "jednotka": "plechovka",
        "nazev": "cizrny"
      },
      {
        "mnozstvi": "60",
        "jednotka": "g",
        "nazev": "pohanky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "balení",
        "nazev": "kokosového jogurtu",
        "skupina": "dresink"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "plnotučné hořčice",
        "skupina": "dresink"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje",
        "skupina": "dresink"
      },
      {
        "nazev": "sůl",
        "skupina": "dresink"
      },
      {
        "nazev": "pepř",
        "skupina": "dresink"
      }
    ],
    "postup": [
      "Uvař pohanku podle obalu a nech ji vychladnout. Nakrájej ředkvičky, petržel a ořechy, vyloupej hrášek a propláchni cizrnu.",
      "Z jogurtu, hořčice, oleje, soli a pepře rozmíchej dresink. Přidej vše ostatní a promíchej. Můžeš nechat krátce odležet."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 36–37."
  },
  {
    "id": "maruskaveg-cizrnove-omeletky",
    "kategorie": "snidane",
    "nazev": "Cizrnové omeletky",
    "porce": "2",
    "doba": "příprava 20 minut",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "cizrnové mouky",
        "skupina": "omeletky"
      },
      {
        "mnozstvi": "250",
        "jednotka": "ml",
        "nazev": "vody",
        "skupina": "omeletky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "černé soli",
        "skupina": "omeletky"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mleté kurkumy",
        "skupina": "omeletky"
      },
      {
        "nazev": "špetku pepře",
        "skupina": "omeletky"
      },
      {
        "nazev": "olej na smažení",
        "skupina": "omeletky"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "žampióny",
        "skupina": "omeletky"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "cibule šalotky",
        "skupina": "omeletky"
      },
      {
        "mnozstvi": "3",
        "jednotka": "",
        "nazev": "cherry rajčata",
        "skupina": "omeletky"
      },
      {
        "nazev": "hrst čerstvého baby špenátu",
        "skupina": "omeletky"
      },
      {
        "nazev": "čerstvou petrželku",
        "skupina": "k podávání"
      },
      {
        "nazev": "pečivo",
        "skupina": "k podávání"
      },
      {
        "nazev": "salát",
        "skupina": "k podávání"
      },
      {
        "nazev": "sojanézu (str. 122)",
        "skupina": "k podávání"
      }
    ],
    "postup": [
      "Cizrnovou mouku rozmíchej s vodou, černou solí, kurkumou a pepřem. Nech krátce odležet.",
      "Na pánvi s olejem opékej kousky šalotky, žampionů, rajčat a listy špenátu asi půl minuty. Otoč a po dávkách zalévej těstem.",
      "Jakmile povrch zaschne, otoč omeletky a opeč druhou stranu. Podávej s pečivem, salátem, petrželkou a sojanézou."
    ],
    "poznamky": "Množství nebo forma: 4 ks 2 porce.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 38–39."
  },
  {
    "id": "maruskaveg-chrestovy-krem",
    "kategorie": "polevky",
    "nazev": "Chřestový krém",
    "porce": "4",
    "doba": "příprava 10 minut · vaření 20 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "cibule"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "brambory"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "větší svazek chřestu (cca 500 g)"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "mraženého hrášku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "plechovka",
        "nazev": "bílých fazolí"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "rostlinná smetana (str. 126)"
      },
      {
        "mnozstvi": "1",
        "jednotka": "l",
        "nazev": "zeleninového vývaru (str. 120)"
      },
      {
        "nazev": "sůl"
      },
      {
        "nazev": "pepř"
      },
      {
        "nazev": "tempeh",
        "skupina": "k servírování"
      },
      {
        "nazev": "pečivo",
        "skupina": "k servírování"
      },
      {
        "nazev": "konopná semínka",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Nakrájej cibuli, brambory a chřest bez tvrdých konců. Pár špiček můžeš povařit a opéct na ozdobu.",
      "Cibuli osmaž dozlatova, přidej chřest a krátce orestuj. Přidej brambory, hrášek, fazole a vývar. Přikryj a vař asi 20 minut.",
      "Polévku rozmixuj, vmíchej smetanu, osol a opepři. Podávej s opečeným tempehem, pečivem a konopnými semínky."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 40–41."
  },
  {
    "id": "maruskaveg-quinotto",
    "kategorie": "hlavni-jidla",
    "nazev": "Quinotto",
    "porce": "4",
    "doba": "příprava 10 minut · vaření 25 minut",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "rostlinného oleje",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "cibule",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stroužky",
        "nazev": "česneku",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "hnědých žampiónů",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "uzeného tempehu",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "quinoy",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "500",
        "jednotka": "ml",
        "nazev": "zeleninového vývaru (str. 120)",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "vařené cizrny",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "mraženého hrášku",
        "skupina": "quinotto"
      },
      {
        "mnozstvi": "30",
        "jednotka": "g",
        "nazev": "čerstvého špenátu",
        "skupina": "quinotto"
      },
      {
        "nazev": "šťáva z ½ limetky",
        "skupina": "quinotto"
      },
      {
        "nazev": "sůl",
        "skupina": "quinotto"
      },
      {
        "nazev": "pepř",
        "skupina": "quinotto"
      },
      {
        "nazev": "rawmezán (str. 132)",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Na oleji opeč cibuli a česnek. Přidej nadrobený tempeh a žampiony, opékej, až houby zmenší objem.",
      "Přidej spařenou a scezenou quinou, zalij vývarem a vař pod pokličkou 15 minut.",
      "Vmíchej hrášek, špenát a cizrnu a nech 10 minut dojít pod pokličkou. Ochutnej s limetkovou šťávou, solí a pepřem, podávej s rawmezánem."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 42–43."
  },
  {
    "id": "maruskaveg-cokoladova-pena",
    "kategorie": "dezerty",
    "nazev": "Čokoládová pěna",
    "doba": "příprava 30 minut · chlazení 2 hodiny",
    "suroviny": [
      {
        "mnozstvi": "180",
        "jednotka": "ml",
        "nazev": "aquafaby (vody z 1 plechovky s cizrnou)"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "hořké 80% čokolády"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "moučkového cukru"
      },
      {
        "mnozstvi": "20",
        "jednotka": "ml",
        "nazev": "javorového sirupu"
      },
      {
        "nazev": "špetku soli"
      },
      {
        "nazev": "čokoládu",
        "skupina": "k servírování"
      },
      {
        "nazev": "borůvky",
        "skupina": "k servírování"
      },
      {
        "nazev": "lístky máty",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Aquafabu a moučkový cukr šlehej na pevný sníh, může to trvat až 20 minut.",
      "Ve vodní lázni rozpusť čokoládu a vmíchej sirup a sůl. Vlažnou směs opatrně zapracuj do sněhu.",
      "Rozděl do skleniček a chlaď aspoň 2 hodiny. Ozdob čokoládou, borůvkami a mátou."
    ],
    "poznamky": "Množství nebo forma: 4 menší skleničky.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 46–47."
  },
  {
    "id": "maruskaveg-palacinkovy-oreo-dort",
    "kategorie": "dezerty",
    "nazev": "Palačinkový Oreo dort",
    "doba": "příprava 10 minut · smažení 30 minut · chlazení 2 hodiny",
    "suroviny": [
      {
        "mnozstvi": "240",
        "jednotka": "g",
        "nazev": "špaldové hladké mouky",
        "skupina": "kakaové palačinky"
      },
      {
        "mnozstvi": "30",
        "jednotka": "g",
        "nazev": "kakaa",
        "skupina": "kakaové palačinky"
      },
      {
        "mnozstvi": "20",
        "jednotka": "g",
        "nazev": "kukuřičného škrobu",
        "skupina": "kakaové palačinky"
      },
      {
        "mnozstvi": "470",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "kakaové palačinky"
      },
      {
        "nazev": "špetku soli",
        "skupina": "kakaové palačinky"
      },
      {
        "nazev": "kokosový olej na smažení",
        "skupina": "kakaové palačinky"
      },
      {
        "nazev": "tofu tvaroh - dvě dávky (str. 134)",
        "skupina": "krém"
      },
      {
        "nazev": "dochutit semínky z jednoho vanilkového lusku",
        "skupina": "krém"
      },
      {
        "mnozstvi": "14",
        "jednotka": "ks",
        "nazev": "oreo sušenky + pár na zdobení",
        "skupina": "krém"
      }
    ],
    "postup": [
      "Připrav dvojitou dávku tofu tvarohu podle strany 134, dochuť vanilkou a vychlaď.",
      "Prosátou mouku, kakao, škrob a sůl rozmíchej v sójovém mléce. Na lehce vymazané pánvi, přibližně na stupni 6 z 9, opékej palačinky z obou stran, po 80 ml těsta. Nech vychladnout.",
      "Palačinky vrstvi s krémem a nalámanými sušenkami. Ozdob sušenkami a nech asi 2 hodiny v lednici."
    ],
    "poznamky": "Množství nebo forma: 1 dort 10 palačinek.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 48–49."
  },
  {
    "id": "maruskaveg-krehky-kolac-s-rebarborou",
    "kategorie": "dezerty",
    "nazev": "Křehký koláč s rebarborou",
    "doba": "příprava 30 minut · pečení 40 minut",
    "suroviny": [
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "vanilky",
        "skupina": "korpus"
      },
      {
        "nazev": "špetku soli",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "kypřicího prášku",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "kokosového oleje",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "3",
        "jednotka": "lžíce",
        "nazev": "sójového mléka",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "1",
        "jednotka": "balení",
        "nazev": "vanilkového pudinku",
        "skupina": "krém"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "třtinového cukru",
        "skupina": "krém"
      },
      {
        "mnozstvi": "500",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "krém"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "kokosového oleje",
        "skupina": "krém"
      },
      {
        "nazev": "hrst jahod",
        "skupina": "k dokončení"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stonky",
        "nazev": "rebarbory",
        "skupina": "k dokončení"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "třtinového cukru",
        "skupina": "k dokončení"
      },
      {
        "nazev": "hrst malin",
        "skupina": "k dokončení"
      },
      {
        "nazev": "hrst mandlových plátků",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Ze surovin na korpus vypracuj těsto a nech nejméně 30 minut v lednici.",
      "Jahody a rebarboru nakrájej, promíchej s cukrem a nech pustit šťávu. Tu před použitím slij.",
      "V mléce s cukrem uvař pudink. Vmíchej kokosový olej a nech krátce zchladnout.",
      "Těsto vtlač do nevymazané formy a peč 20 minut při 180 °C. Natři pudinkem, přidej ovoce a mandlové plátky a při stejné teplotě peč dalších 20 minut. Před krájením nech vychladnout."
    ],
    "poznamky": "Množství nebo forma: forma 30 cm.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 50–51."
  },
  {
    "id": "maruskaveg-koblihy-s-pudinkem",
    "kategorie": "dezerty",
    "nazev": "Koblihy s pudinkem",
    "doba": "příprava 30 minut · kynutí 2 hodiny · smažení 20 minut",
    "suroviny": [
      {
        "mnozstvi": "20",
        "jednotka": "g",
        "nazev": "čerstvého droždí",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "třtinového cukru",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "350",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "vlažného sójového mléka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "60",
        "jednotka": "g",
        "nazev": "rozpuštěného kokosového oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "mletého lněného semínka + 4 lžíce vody",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mleté vanilky",
        "skupina": "těsto"
      },
      {
        "nazev": "špetku soli",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "½",
        "jednotka": "l",
        "nazev": "oleje na smažení",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "balení",
        "nazev": "čokoládového pudinku",
        "skupina": "krém"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "třtinového cukru",
        "skupina": "krém"
      },
      {
        "mnozstvi": "300",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "krém"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "hořké čokolády",
        "skupina": "krém"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "moučkového cukru",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Droždí smíchej se lžící cukru, lžící mouky a 50 ml vlažného mléka. Nech 15 minut vzejít.",
      "Lněné semínko nech nabobtnat ve 4 lžících vody. Přidej kvásek a zbývající suroviny na těsto včetně 100 ml mléka, zpracuj a nech 90 minut kynout.",
      "Polovinu mléka na náplň zahřej, ve druhé rozmíchej cukr a pudinkový prášek. Spoj, asi minutu povař do zhoustnutí, rozpusť v pudinku čokoládu a nech vychladnout.",
      "Vytvaruj 15 koblih, lehce popraš moukou a nech pod utěrkou 30 minut kynout. Smaž při střední teplotě 5–6 minut, v polovině otoč.",
      "Po vychladnutí nařízni a naplň krémem ze zdobicího sáčku. Krém lze předem rozmixovat. Popraš cukrem."
    ],
    "poznamky": "Množství nebo forma: 15 ks.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 52–53."
  },
  {
    "id": "maruskaveg-nugatovy-dort",
    "kategorie": "dezerty",
    "nazev": "Nugátový dort",
    "doba": "příprava 30 minut · tuhnutí 3 hodiny",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "sušených datlí",
        "skupina": "korpus a ozdoby"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "pekanových ořechů",
        "skupina": "korpus a ozdoby"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kokosu",
        "skupina": "korpus a ozdoby"
      },
      {
        "mnozstvi": "20",
        "jednotka": "g",
        "nazev": "kakaa",
        "skupina": "korpus a ozdoby"
      },
      {
        "nazev": "špetku soli",
        "skupina": "korpus a ozdoby"
      },
      {
        "mnozstvi": "2",
        "jednotka": "plechovky",
        "nazev": "kokosového mléka (800 ml)",
        "skupina": "krém"
      },
      {
        "mnozstvi": "140",
        "jednotka": "g",
        "nazev": "kešu ořechů",
        "skupina": "krém"
      },
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "hořké 80% čokolády",
        "skupina": "krém"
      },
      {
        "mnozstvi": "80",
        "jednotka": "ml",
        "nazev": "agáve sirupu",
        "skupina": "krém"
      },
      {
        "nazev": "špetku soli",
        "skupina": "krém"
      }
    ],
    "postup": [
      "Den předem namoč kešu a dej kokosové mléko do lednice. Datle namoč na 30 minut.",
      "Pekany a kokos rozmixuj na mouku, přidej kakao, sůl a scezené datle. Dvě třetiny směsi natlač do vyložené formy, ze zbytku udělej ozdobné kuličky.",
      "Scezené kešu rozmixuj s tuhou částí kokosového mléka, rozpuštěnou čokoládou, sirupem a solí. Nalij na korpus, chlaď alespoň 3 hodiny a ozdob."
    ],
    "poznamky": "Množství nebo forma: dort o průměru 20 cm.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 54–55."
  },
  {
    "id": "maruskaveg-ovocny-crumble",
    "kategorie": "dezerty",
    "nazev": "Ovocný crumble",
    "porce": "4",
    "doba": "příprava 20 minut · pečení 30 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "mletých ovesných vloček",
        "skupina": "drobenka"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "mletých mandlí",
        "skupina": "drobenka"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "hladké pohankové mouky",
        "skupina": "drobenka"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "třtinového cukru",
        "skupina": "drobenka"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "Alsanu (rostlinného tuku)",
        "skupina": "drobenka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kukuřičného škrobu",
        "skupina": "drobenka"
      },
      {
        "nazev": "špetku soli",
        "skupina": "drobenka"
      },
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "jahod",
        "skupina": "ovocná vrstva"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "rebarbory",
        "skupina": "ovocná vrstva"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "třtinového cukru",
        "skupina": "ovocná vrstva"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kukuřičného škrobu",
        "skupina": "ovocná vrstva"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "citrónové šťávy",
        "skupina": "ovocná vrstva"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mleté vanilky",
        "skupina": "ovocná vrstva"
      }
    ],
    "postup": [
      "Promíchej suroviny na drobenku tak, aby v ní zůstaly hrudky.",
      "Očištěné jahody a rebarboru nakrájej a spoj s cukrem, škrobem, citronem a vanilkou.",
      "Ovocem naplň misky přibližně do poloviny, zasyp drobenkou a peč 30 minut při 180 °C."
    ],
    "poznamky": "Množství nebo forma: 4 porce / 4 zapékací misky o průměru 12 cm.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 56–57."
  },
  {
    "id": "maruskaveg-susenky-s-cokoladou",
    "kategorie": "dezerty",
    "nazev": "Sušenky s čokoládou",
    "doba": "příprava 15 minut · pečení 15 minut",
    "suroviny": [
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky"
      },
      {
        "mnozstvi": "60",
        "jednotka": "g",
        "nazev": "kokosového cukru"
      },
      {
        "mnozstvi": "50",
        "jednotka": "ml",
        "nazev": "řepkového oleje"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "kypřicího prášku"
      },
      {
        "nazev": "špetku soli"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "zralý banán"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "ovesného mléka"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "hořké čokolády"
      }
    ],
    "postup": [
      "Troubu rozehřej na 180 °C. Čokoládu nasekej a banán rozmačkej.",
      "Ze zbývajících surovin a banánu umíchej těsto, přidej čokoládu. Lžící rozděl na plech s pečicím papírem a mezi sušenkami nech místo. Peč 15 minut."
    ],
    "poznamky": "Množství nebo forma: 10 ks 2 plechy.\nPolovina kypřicího prášku je v předloze uvedena bez hmotnosti sáčku.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 58–59."
  },
  {
    "id": "maruskaveg-mrkvove-satecky",
    "kategorie": "dezerty",
    "nazev": "Mrkvové šátečky",
    "doba": "příprava 20 minut · chlazení 30 minut · pečení 30 minut",
    "suroviny": [
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kukuřičného škrobu"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "kypřicího prášku"
      },
      {
        "nazev": "špetka soli"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "syrové mrkve"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kokosového oleje"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "kokosového jogurtu"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu"
      },
      {
        "nazev": "ovocná marmeláda nebo povidla",
        "skupina": "náplň"
      }
    ],
    "postup": [
      "Smíchej mouku, škrob, kypřicí prášek a sůl. Mrkev rozmixuj s olejem, jogurtem a sirupem a spoj s moučnou směsí.",
      "Nelepivé těsto zabal a chlaď aspoň 30 minut. Vyválej, vykrájej kolečka a do každého dej lžičku náplně. Přelož, okraje lehce potři sirupem a stiskni vidličkou.",
      "Peč 30 minut při 180 °C dozlatova."
    ],
    "poznamky": "Množství nebo forma: 30 ks.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 60–61."
  },
  {
    "id": "maruskaveg-pecena-kase-s-jahodami",
    "kategorie": "snidane",
    "nazev": "Pečená kaše s jahodami",
    "porce": "4",
    "doba": "příprava 20 minut · pečení 40 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "ovesných vloček celých"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "ovesných vloček mletých"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "chia semínek"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kypřicího prášku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "zralý banán"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "vanilkového extraktu (str. 128)"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "agáve sirupu"
      },
      {
        "mnozstvi": "300",
        "jednotka": "ml",
        "nazev": "rostlinného mléka (str. 116)"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "čerstvých jahod"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "pekanových ořechů"
      },
      {
        "nazev": "kokosový jogurt",
        "skupina": "k servírování"
      },
      {
        "nazev": "čerstvé jahody",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Rozmačkej banán a rozmíchej ho se sirupem, vanilkovým extraktem a mlékem. Přidej oboje vločky, kypřicí prášek a chia.",
      "Vmíchej kousky jahod a pekany, část si nech navrch. Směs nalij do formy a ozdob.",
      "Peč 40 minut při 170 °C a nech nejméně hodinu chladnout. Podávej s kokosovým jogurtem a jahodami."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 62–63."
  },
  {
    "id": "maruskaveg-strouhany-kolac",
    "kategorie": "dezerty",
    "nazev": "Strouhaný koláč",
    "doba": "příprava 1 hodina · pečení 40 minut",
    "suroviny": [
      {
        "mnozstvi": "320",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "30",
        "jednotka": "g",
        "nazev": "kakaa",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "30",
        "jednotka": "g",
        "nazev": "kukuřičného škrobu",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "kypřicího prášku",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "Alsanu (rostlinného tuku)",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "80",
        "jednotka": "ml",
        "nazev": "javorového sirupu",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "tofu natural",
        "skupina": "tofu tvaroh"
      },
      {
        "mnozstvi": "100",
        "jednotka": "ml",
        "nazev": "ovesného mléka",
        "skupina": "tofu tvaroh"
      },
      {
        "mnozstvi": "40",
        "jednotka": "ml",
        "nazev": "javorového sirupu",
        "skupina": "tofu tvaroh"
      },
      {
        "nazev": "šťávu z jednoho citronu",
        "skupina": "tofu tvaroh"
      },
      {
        "nazev": "kůru z ½ bio citronu",
        "skupina": "tofu tvaroh"
      },
      {
        "nazev": "špetku soli",
        "skupina": "tofu tvaroh"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mleté vanilky",
        "skupina": "tofu tvaroh"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "jahodové marmelády",
        "skupina": "tofu tvaroh"
      }
    ],
    "postup": [
      "Alsan nech půl hodiny změknout. Z mouky, kakaa, škrobu, kypřicího prášku, tuku a sirupu zpracuj těsto a nech ho 30 minut v mrazáku.",
      "Tofu rozmixuj s ovesným mlékem, sirupem a citronovou šťávou, pak přidej sůl, vanilku a citronovou kůru.",
      "Půlku těsta hrubě nastrouhej do vyložené formy, přidej tofu náplň a marmeládu, navrch nastrouhej zbytek těsta.",
      "Peč 40 minut při 180 °C. Krájej až po vychladnutí."
    ],
    "poznamky": "Množství nebo forma: forma 20x30 cm.\nPolovina kypřicího prášku je v předloze uvedena bez hmotnosti sáčku.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 64–65."
  },
  {
    "id": "maruskaveg-krtkuv-dort",
    "kategorie": "dezerty",
    "nazev": "Krtkův dort",
    "doba": "příprava 20 minut · pečení 25 minut · tuhnutí 3 hodiny",
    "suroviny": [
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "kokosového cukru",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "kakaa",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "jedlé sody",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "kypřicího prášku",
        "skupina": "korpus"
      },
      {
        "nazev": "špetku soli",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "50",
        "jednotka": "ml",
        "nazev": "slunečnicového oleje",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "sójového jogurtu",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "250",
        "jednotka": "ml",
        "nazev": "rostlinného mléka",
        "skupina": "korpus"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "plechovku kokosového mléka (400 ml)",
        "skupina": "krém"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu",
        "skupina": "krém"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "hořké 70% čokolády",
        "skupina": "krém"
      },
      {
        "mnozstvi": "5",
        "jednotka": "",
        "nazev": "banánů",
        "skupina": "krém"
      }
    ],
    "postup": [
      "Plechovku kokosového mléka dej den předem do lednice víkem dolů. Formu vymaž a vysyp.",
      "Smíchej mouku, cukr, kakao, sodu, kypřicí prášek a sůl. Zvlášť spoj olej, jogurt a mléko, pak vmíchej k mouce. Peč 25 minut při 180 °C a nech vychladnout.",
      "Tuhou část kokosového mléka vyšlehej se sirupem a přidej jemně nastrouhanou čokoládu.",
      "Vydlabej korpus, dno nech nejméně 1 cm silné. Přidej trochu krému, celé oloupané banány a zbytek krému. Navrch rozdrob vydlabaný korpus a nech v lednici ztuhnout."
    ],
    "poznamky": "Množství nebo forma: dort o průměru 23 cm.\nPřehled uvádí 3 hodiny tuhnutí, postup alespoň 2 hodiny.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 66–67."
  },
  {
    "id": "maruskaveg-orechove-tycinky",
    "kategorie": "dezerty",
    "nazev": "Ořechové tyčinky",
    "doba": "příprava 15 minut · pečení 40 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kešu ořechů"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "pekanových ořechů"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "lískových ořechů"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "loupaných pistácií"
      },
      {
        "mnozstvi": "25",
        "jednotka": "g",
        "nazev": "pufovaných jáhel"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "rýžového sirupu"
      },
      {
        "nazev": "špetku soli"
      }
    ],
    "postup": [
      "Ořechy a pufované jáhly promíchej se solí a sirupem. Směs pevně upěchuj do vyložené formy pomocí rovného dna sklenice.",
      "Peč 40 minut při 170 °C a nakrájej až po úplném vychladnutí."
    ],
    "poznamky": "Množství nebo forma: 12 ks forma 20x15.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 68–69."
  },
  {
    "id": "maruskaveg-jahodovy-tapiokovy-pudink",
    "kategorie": "dezerty",
    "nazev": "Jahodový tapiokový pudink",
    "doba": "namáčení 2 hodiny · vaření 20 minut",
    "suroviny": [
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "tapiokových perel",
        "skupina": "pudink"
      },
      {
        "mnozstvi": "400",
        "jednotka": "ml",
        "nazev": "kokosového mléka v plechovce",
        "skupina": "pudink"
      },
      {
        "mnozstvi": "3",
        "jednotka": "lžíce",
        "nazev": "čekankového sirupu",
        "skupina": "pudink"
      },
      {
        "nazev": "semínka z ½ vanilkového lusku",
        "skupina": "pudink"
      },
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "jahod",
        "skupina": "jahodový rozvar"
      },
      {
        "mnozstvi": "4",
        "jednotka": "lžíce",
        "nazev": "čekankového sirupu",
        "skupina": "jahodový rozvar"
      },
      {
        "nazev": "semínka z ½ vanilkového lusku",
        "skupina": "jahodový rozvar"
      },
      {
        "nazev": "kokosové chipsy",
        "skupina": "jahodový rozvar"
      }
    ],
    "postup": [
      "Tapioku namoč v kokosovém mléce alespoň na 2 hodiny.",
      "Jahody nakrájej a asi 20 minut mírně vař se 4 lžícemi sirupu a semínky z půlky vanilkového lusku.",
      "Tapioku v namáčecím mléce povař se 3 lžícemi sirupu a zbylou vanilkou asi 10 minut. Míchej podle potřeby, až perly zprůhlední a pudink zhoustne.",
      "Rozděl do skleniček, přelij jahodami a ozdob kokosovými chipsy."
    ],
    "poznamky": "Množství nebo forma: 4 skleničky.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 70–71."
  },
  {
    "id": "maruskaveg-mrkvovy-dort",
    "kategorie": "dezerty",
    "nazev": "Mrkvový dort",
    "doba": "příprava 30 minut · pečení 45 minut · chlazení 2 hodiny",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "hladké pohankové mouky",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "mandlové mouky",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "strouhaného kokosu",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "kukuřičného škrobu",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "kypřicího prášku",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "jablečného octa",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "50",
        "jednotka": "ml",
        "nazev": "rostlinného oleje",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "80",
        "jednotka": "ml",
        "nazev": "javorového sirupu",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "300",
        "jednotka": "ml",
        "nazev": "ovesného mléka",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "očištěné mrkve",
        "skupina": "korpusy"
      },
      {
        "mnozstvi": "½",
        "jednotka": "",
        "nazev": "vanilkového pudinku (20 g)",
        "skupina": "krém"
      },
      {
        "mnozstvi": "200",
        "jednotka": "ml",
        "nazev": "ovesného mléka",
        "skupina": "krém"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "třtinového cukru",
        "skupina": "krém"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "kokosového oleje",
        "skupina": "krém"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "kešu ořechů",
        "skupina": "krém"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "bílého tofu",
        "skupina": "krém"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "citrónové šťávy",
        "skupina": "krém"
      },
      {
        "mnozstvi": "30",
        "jednotka": "ml",
        "nazev": "agáve sirupu",
        "skupina": "krém"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "tuhé části z kokosového mléka",
        "skupina": "krém"
      },
      {
        "nazev": "mrkev",
        "skupina": "k dokončení"
      },
      {
        "nazev": "kokosové plátky",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Suché a tekuté suroviny na korpus promíchej zvlášť, spoj a přidej jemně strouhanou mrkev. Rozděl do dvou vymazaných a vysypaných forem. Peč 45 minut při 180 °C.",
      "Kešu namoč alespoň na 2 hodiny a slij. V 200 ml rostlinného mléka uvař pudink s cukrem, vmíchej tuk a nech vychladnout.",
      "Rozmixuj tofu s citronem a sirupem, přidej pudink, kešu a tuhou část kokosového mléka. Krém chlaď alespoň 2 hodiny.",
      "Vychladlé korpusy zarovnej. Polovinou krému je spoj, zbytek dej navrch. Ozdob mrkví a kokosovými plátky."
    ],
    "poznamky": "Množství nebo forma: 2 malé formy o průměru 16 cm.\nNa krém předloha uvádí v surovinách ovesné a v postupu sójové mléko. Kešu uvádí v surovinách a k namočení, dále je už neupřesňuje. Polovina kypřicího prášku je bez hmotnosti sáčku.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 72–73."
  },
  {
    "id": "maruskaveg-trhanec-s-brusinkami",
    "kategorie": "dezerty",
    "nazev": "Trhanec s brusinkami",
    "porce": "2",
    "doba": "příprava 10 minut · opékání 10 minut",
    "suroviny": [
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "ovesných vloček",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "15",
        "jednotka": "g",
        "nazev": "drceného lněného semínka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "mleté vanilky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kypřicího prášku",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "250",
        "jednotka": "ml",
        "nazev": "sójového nápoje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "sušených brusinek",
        "skupina": "těsto"
      },
      {
        "nazev": "řepkový olej na smažení",
        "skupina": "těsto"
      },
      {
        "nazev": "čerstvé ovoce",
        "skupina": "k servírování"
      },
      {
        "nazev": "ovocná přesnídávka nebo marmeláda",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "K mouce, vločkám, lnu, vanilce a kypřicímu prášku přidej sójový nápoj a sirup. Těsto nech 5 minut odležet.",
      "Na olejem potřené pánvi rozlij půlku těsta, nasyp brusinky a zakryj zbytkem těsta. Opékej pod pokličkou asi 5 minut, až spodek zezlátne.",
      "Placku otoč, opeč a na pánvi natrhej stěrkou. Krátce dopeč dokřupava a podávej s ovocem, přesnídávkou nebo marmeládou."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 74–75."
  },
  {
    "id": "maruskaveg-pistaciovy-zajicek",
    "kategorie": "dezerty",
    "nazev": "Pistáciový zajíček",
    "doba": "příprava 20 minut · pečení 50 minut",
    "suroviny": [
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "mletých pistácií",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "kokosového cukru",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "½",
        "jednotka": "balení",
        "nazev": "kypřicího prášku",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mleté vanilky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "jablečného octa",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "75",
        "jednotka": "g",
        "nazev": "ovocné přesnídávky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "ml",
        "nazev": "řepkového oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "230",
        "jednotka": "ml",
        "nazev": "mandlového nápoje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "sekaných pistácií",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Vymaž a vysyp formu. Sypké a tekuté suroviny promíchej odděleně, poté spoj metličkou a vmíchej nasekané pistácie.",
      "Nalij do formy a peč 50 minut při 180 °C. Po vychladnutí pocukruj."
    ],
    "poznamky": "Množství nebo forma: 1 menší zajíček.\nNa většího beránka nebo bábovku zdvojnásob suroviny.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 76–77."
  },
  {
    "id": "maruskaveg-donuty-s-orechy",
    "kategorie": "dezerty",
    "nazev": "Donuty s ořechy",
    "doba": "příprava 15 minut · pečení 15 minut · zdobení 15 minut",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "kypřicího prášku",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "mleté vanilky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "40",
        "jednotka": "ml",
        "nazev": "javorového sirupu",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "jablečného octa",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "jablečné přesnídávky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "30",
        "jednotka": "ml",
        "nazev": "slunečnicového oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "ovesného mléka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "hořké čokolády",
        "skupina": "poleva"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "nasekaných ořechů",
        "skupina": "poleva"
      }
    ],
    "postup": [
      "Vymaž a vysyp formu. Smíchej mouku, kypřicí prášek a vanilku. Zvlášť rozmíchej sirup, ocet, přesnídávku, olej a mléko, pak spoj.",
      "Naplň formu, peč 15 minut při 180 °C a nech vychladnout.",
      "Donuty namoč do čokolády rozpuštěné ve vodní lázni, posyp ořechy a nech ztuhnout v lednici."
    ],
    "poznamky": "Množství nebo forma: 12 ks.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 78–79."
  },
  {
    "id": "maruskaveg-kvaskovy-chleb-maruskaveg",
    "kategorie": "pecivo",
    "nazev": "Kváskový chléb MaruškaVeg",
    "doba": "příprava 10 hodin · kynutí 24 hodin · pečení 30 minut",
    "suroviny": [
      {
        "mnozstvi": "15",
        "jednotka": "g",
        "nazev": "žitného kvásku",
        "skupina": "rozkvas"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "vody",
        "skupina": "rozkvas"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "žitné celozrnné mouky",
        "skupina": "rozkvas"
      },
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "hladké pšeničné mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "mletého kmínu",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "350",
        "jednotka": "ml",
        "nazev": "vody",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "15",
        "jednotka": "g",
        "nazev": "soli",
        "skupina": "těsto"
      },
      {
        "nazev": "kukuřičný škrob nebo mouka na vysypání ošatky"
      }
    ],
    "postup": [
      "Smíchej 15 g kvásku s 50 g vody a 50 g žitné mouky v čisté sklenici alespoň 300 ml. Zlehka přikryj a vyznač hladinu. Počkej, až rozkvas zdvojnásobí objem a vršek je ještě vypouklý. Na lince to trvá zhruba 8–10 hodin. Lze také začít na lince 2–3 hodiny a pokračovat v lednici až asi 24 hodin. Lžičku odlož do čisté skleničky na další pečení.",
      "Obě hladké mouky propracuj jen s vodou pokojové teploty, zakryj a nech stát alespoň 30 minut. Zapracuj rozkvas, nech 15 minut odležet, potom zapracuj sůl a kmín.",
      "Do malé skleničky dej lžíci těsta a vyznač jeho hladinu. V míse alespoň pětkrát přelož těsto navlhčenýma rukama, každých 30–40 minut. Pak obojí přesuň do lednice a počkej, až vzorek zdvojnásobí objem. V chladu lze těsto ještě třikrát přeložit.",
      "Na pomoučené ploše předtvaruj bochník a nech 15 minut nezakrytý. Roztáhni, přelož pravý a levý spodní roh přes sebe, zaroluj od úzkého konce a spoj šev. Dej do ošatky vysypané kukuřičným škrobem. Zakryj a kynutí dokonči v lednici (orientačně 10 hodin při 7 °C) nebo na lince (2–4 hodiny).",
      "Troubu a zakrývací nádobu předehřej na 250 °C a pokračuj v nahřívání dalších 10 minut. Studený chléb vyklop na pečicí papír, nařízni a přesuň do nádoby. Přikryté peč 15 minut, poté troubu krátce vyvětrej, sniž na 210 °C a peč dalších 15 minut. Nech vychladnout na mřížce."
    ],
    "poznamky": "Množství nebo forma: 1 střední bochník.\nČasy kynutí jsou orientační. Při méně častém pečení autorka přikrmuje kvásek obden 20 g žitné mouky a 20 g vody. Chléb uchovávej v čisté utěrce v chlebníku. Zdroj str. 82–85.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 82–85."
  },
  {
    "id": "maruskaveg-kroucene-tycinky",
    "kategorie": "pecivo",
    "nazev": "Kroucené tyčinky",
    "doba": "příprava 20 minut · kynutí 2 hodiny · pečení 13 minut",
    "suroviny": [
      {
        "mnozstvi": "15",
        "jednotka": "g",
        "nazev": "čerstvého droždí",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "třtinového cukru",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "280",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "rostlinného oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "soli",
        "skupina": "těsto"
      },
      {
        "nazev": "jablečný ocet s vodou 1:1",
        "skupina": "k dokončení"
      },
      {
        "nazev": "sezamová semínka",
        "skupina": "k dokončení"
      },
      {
        "nazev": "celý mák",
        "skupina": "k dokončení"
      },
      {
        "nazev": "hrubozrnnou sůl",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Z droždí, cukru, lžíce mouky a 50 ml vlažného mléka nech 15 minut vzejít kvásek.",
      "Přidej zbývajících 100 ml mléka, mouku, olej a sůl. Vypracuj těsto a nech 90 minut kynout.",
      "Na 5 mm silný obdélník vyválené těsto nakrájej na 2 cm široké proužky. Stoč je a potři octem s vodou 1:1. Posyp semínky a hrubou solí.",
      "Nech 30 minut kynout na plechu a peč 13 minut při 200 °C."
    ],
    "poznamky": "Množství nebo forma: 20 ks 2 plechy.\nU cukru jsou v předloze dvě míry: 1 čajová lžička v seznamu a 1 lžíce v postupu.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 86–87."
  },
  {
    "id": "maruskaveg-spenatovy-zavin",
    "kategorie": "hlavni-jidla",
    "nazev": "Špenátový závin",
    "doba": "příprava 20 minut · pečení 30 minut",
    "suroviny": [
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "chlazené listové těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "oleje",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "cibule šalotky",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "4",
        "jednotka": "stroužky",
        "nazev": "česneku",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "40",
        "jednotka": "g",
        "nazev": "kešu ořechů",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "tempehu",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "čerstvého špenátu",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "¼",
        "jednotka": "lžičky",
        "nazev": "pepře",
        "skupina": "náplň"
      },
      {
        "nazev": "vodu + jablečný ocet 1:1",
        "skupina": "k dokončení"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "sezamových semínek",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Na oleji opeč šalotku a česnek, přidej kešu a tempeh a nakonec nech zavadnout špenát. Osol, opepři a nech vychladnout.",
      "Listové těsto podélně rozkroj. Každou polovinu naplň, zaroluj a stoč do šneka.",
      "Potři vodou s octem 1:1, posyp sezamem a peč 30 minut při 220 °C."
    ],
    "poznamky": "Množství nebo forma: 2 záviny.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 88–89."
  },
  {
    "id": "maruskaveg-uzliky-s-pestem",
    "kategorie": "pecivo",
    "nazev": "Uzlíky s pestem",
    "doba": "příprava 30 minut · kynutí 90 minut · dokončení 20 minut",
    "suroviny": [
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky (50+350)",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "20",
        "jednotka": "g",
        "nazev": "čerstvého droždí",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "cukru",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "25",
        "jednotka": "ml",
        "nazev": "slunečnicového oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "250",
        "jednotka": "ml",
        "nazev": "sójového nápoje (50+200)",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "medvědího česneku",
        "skupina": "pesto z medvědího česneku"
      },
      {
        "mnozstvi": "30",
        "jednotka": "ml",
        "nazev": "olivového oleje",
        "skupina": "pesto z medvědího česneku"
      },
      {
        "mnozstvi": "20",
        "jednotka": "g",
        "nazev": "kešu ořechů",
        "skupina": "pesto z medvědího česneku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli",
        "skupina": "pesto z medvědího česneku"
      },
      {
        "nazev": "sezam na posypání",
        "skupina": "pesto z medvědího česneku"
      },
      {
        "nazev": "voda a trochu octa na potření"
      }
    ],
    "postup": [
      "Droždí s cukrem, 50 g mouky a 50 ml vlažného sójového nápoje nech 15 minut vzejít.",
      "Přidej zbylých 350 g mouky, 200 ml nápoje, sůl a olej. Hladké těsto nech alespoň hodinu kynout, až zdvojnásobí objem.",
      "Na pesto rozmixuj medvědí česnek s kešu, olejem a solí. Těsto rozválej na obdélník, potři pestem, přelož a nakrájej na pásky. Pásky stoč do uzlíků.",
      "Potři trochou octa rozmíchaného ve vodě, posyp sezamem a nech asi 30 minut kynout. Peč 25 minut při 200 °C."
    ],
    "poznamky": "Množství nebo forma: 24 ks.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 90–91."
  },
  {
    "id": "maruskaveg-housky",
    "kategorie": "pecivo",
    "nazev": "Housky",
    "doba": "příprava 20 minut · kynutí 1 hodina · pečení 15 minut",
    "suroviny": [
      {
        "mnozstvi": "450",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky (+ 50 g na podsypání)",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "20",
        "jednotka": "g",
        "nazev": "čerstvého droždí",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "třtinového cukru",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "30",
        "jednotka": "ml",
        "nazev": "řepkového oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "250",
        "jednotka": "ml",
        "nazev": "vlažného sójového mléka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "vody",
        "skupina": "k dokončení"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "jablečného octa",
        "skupina": "k dokončení"
      },
      {
        "nazev": "semínka sezamu, lnu, máku, slunečnice",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Z droždí, cukru, lžičky mouky a 100 ml vlažného mléka nech 10–15 minut vzejít kvásek.",
      "Zapracuj zbývající mléko, olej, sůl a mouku. Dalších 50 g mouky použij na podsypání nebo do příliš lepivého těsta. Přikryj a nech na teplém místě kynout alespoň hodinu.",
      "Těsto rozděl na 10 dílů, z každého vyválej tři pramínky a zapleť. Konce zasuň pod housku.",
      "Potři octem s vodou, posyp semínky a nech 10 minut kynout na plechu. Peč asi 15 minut při 200 °C."
    ],
    "poznamky": "Množství nebo forma: 10 ks.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 92–93."
  },
  {
    "id": "maruskaveg-hraskovy-hummus",
    "kategorie": "pomazanky-a-pesta",
    "nazev": "Hráškový hummus",
    "porce": "4",
    "doba": "příprava 20 minut · vaření 10 minut",
    "suroviny": [
      {
        "mnozstvi": "220",
        "jednotka": "g",
        "nazev": "sterilované cizrny"
      },
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "mraženého hrášku"
      },
      {
        "mnozstvi": "50",
        "jednotka": "ml",
        "nazev": "olivového oleje"
      },
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "tahini pasty (ze sezamových semínek)"
      },
      {
        "mnozstvi": "100",
        "jednotka": "ml",
        "nazev": "vody"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "citronové šťávy"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "římského kmínu"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stroužky",
        "nazev": "česneku"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "javorového sirupu"
      },
      {
        "nazev": "hrst čerstvé bazalky"
      },
      {
        "nazev": "sůl, pepř dle chuti"
      },
      {
        "nazev": "pečivo či krekry",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Hrášek vař asi 10 minut, pak ho sceď a zchlaď studenou vodou. Cizrnu propláchni.",
      "Všechny suroviny na hummus rozmixuj na krém. Podávej s pečivem, krekry nebo zeleninou."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 94–95."
  },
  {
    "id": "maruskaveg-cizrnova-pomazanka",
    "kategorie": "pomazanky-a-pesta",
    "nazev": "Cizrnová pomazánka",
    "porce": "4",
    "doba": "20 minut",
    "suroviny": [
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "vařené cizrny",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "sojanézy (str. 122)",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "sójového jogurtu",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíci",
        "nazev": "tahini",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "stonky",
        "nazev": "jarní cibulky",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "cibuli šalotku",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "kyselé okurky",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíci",
        "nazev": "dijonské hořčice",
        "skupina": "pomazánka"
      },
      {
        "nazev": "šťávu z poloviny citrónu",
        "skupina": "pomazánka"
      },
      {
        "nazev": "hrst nasekané pažitky",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "mletého pepře",
        "skupina": "pomazánka"
      },
      {
        "nazev": "chléb",
        "skupina": "k servírování"
      },
      {
        "nazev": "čerstvé bylinky",
        "skupina": "k servírování"
      },
      {
        "nazev": "klíčky",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Propláchni cizrnu a hrubě rozmačkej vidličkou. Nadrobno nakrájej cibulku, šalotku, okurky a pažitku.",
      "Promíchej se zbylými surovinami. Podávej na pečivu s bylinkami či klíčky."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 96–97."
  },
  {
    "id": "maruskaveg-redkvickova-pomazanka",
    "kategorie": "pomazanky-a-pesta",
    "nazev": "Ředkvičková pomazánka",
    "porce": "4",
    "doba": "příprava 15 minut",
    "suroviny": [
      {
        "mnozstvi": "250",
        "jednotka": "g",
        "nazev": "sterilovaných bílých fazolí",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "60",
        "jednotka": "ml",
        "nazev": "olivového oleje",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "citronové šťávy",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "javorového sirupu",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "plnotučné hořčice",
        "skupina": "pomazánka"
      },
      {
        "nazev": "sůl, pepř",
        "skupina": "pomazánka"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "ředkviček",
        "skupina": "pomazánka"
      },
      {
        "nazev": "pečivo a ředkvičky na kolečka k servírování",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Propláchnuté fazole rozmixuj s olejem, citronem, sirupem, hořčicí, solí a pepřem.",
      "Vmíchej jemně strouhané ředkvičky. Podávej s pečivem, zeleninou nebo krekry."
    ],
    "poznamky": "Zdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 98–99."
  },
  {
    "id": "maruskaveg-tofu-pomazanky-na-tri-zpusoby",
    "kategorie": "pomazanky-a-pesta",
    "nazev": "Tofu pomazánky na tři způsoby",
    "porce": "2",
    "doba": "pečení řepy 1,5 hodiny · příprava 30 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "pečené řepy",
        "skupina": "řepová"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "tofu natural",
        "skupina": "řepová"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "sojanézy (str. 122)",
        "skupina": "řepová"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "javorového sirupu",
        "skupina": "řepová"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "strouhaného křenu",
        "skupina": "řepová"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "řepová"
      },
      {
        "nazev": "špetku pepře",
        "skupina": "řepová"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "tofu natural",
        "skupina": "vegíčková"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "sojanézy (str. 122)",
        "skupina": "vegíčková"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "plnotučné hořčice",
        "skupina": "vegíčková"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "mleté kurkumy",
        "skupina": "vegíčková"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "černé soli",
        "skupina": "vegíčková"
      },
      {
        "nazev": "hrst jarní cibulky (zelené části)",
        "skupina": "vegíčková"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "uzeného tofu",
        "skupina": "se smaženou cibulkou"
      },
      {
        "mnozstvi": "30",
        "jednotka": "g",
        "nazev": "vlašských ořechů",
        "skupina": "se smaženou cibulkou"
      },
      {
        "mnozstvi": "3",
        "jednotka": "",
        "nazev": "velké cibule",
        "skupina": "se smaženou cibulkou"
      },
      {
        "mnozstvi": "3",
        "jednotka": "lžíce",
        "nazev": "oleje na smažení",
        "skupina": "se smaženou cibulkou"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "sojanézy (str. 122)",
        "skupina": "se smaženou cibulkou"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "se smaženou cibulkou"
      },
      {
        "nazev": "špetku pepře",
        "skupina": "se smaženou cibulkou"
      }
    ],
    "postup": [
      "Na řepovou variantu upeč oloupanou řepu v alobalu (90 minut při 200 °C). Se surovinami na řepovou pomazánku ji rozmixuj, strouhaný křen vmíchej až nakonec.",
      "Na vegíčkovou variantu rozmixuj tofu, sojanézu, hořčici, kurkumu a černou sůl. Pak vmíchej nasekanou nať jarní cibulky.",
      "Na cibulovou variantu spař vlašské ořechy. Nakrájenou cibuli osmaž dozlatova a nech vychladnout. Rozmixuj ji s ořechy a ostatními surovinami pro tuto variantu."
    ],
    "poznamky": "Množství nebo forma: 3 druhy po 2 porcích.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 100–101."
  },
  {
    "id": "maruskaveg-granola-s-malinami",
    "kategorie": "snidane",
    "nazev": "Granola s malinami",
    "doba": "příprava 15 minut · pečení 25 minut",
    "suroviny": [
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "celozrnných vloček",
        "skupina": "granola"
      },
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "mixu ořechů (mandlí, kešu, lískových ořechů, …)",
        "skupina": "granola"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "slunečnicových semínek",
        "skupina": "granola"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kokosového oleje",
        "skupina": "granola"
      },
      {
        "mnozstvi": "3",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu",
        "skupina": "granola"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kakaa",
        "skupina": "granola"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "rozinek",
        "skupina": "granola"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "čokolády",
        "skupina": "granola"
      },
      {
        "mnozstvi": "20",
        "jednotka": "g",
        "nazev": "lyofilizovaných malin (sušených mrazem)",
        "skupina": "granola"
      },
      {
        "nazev": "ovoce",
        "skupina": "k podávání"
      },
      {
        "nazev": "rostlinný jogurt",
        "skupina": "k podávání"
      },
      {
        "nazev": "ořechové máslo (str. 118)",
        "skupina": "k podávání"
      }
    ],
    "postup": [
      "Smíchej vločky, ořechy, semínka, rozpuštěný olej, sirup a kakao. Rozprostři na vyložený plech.",
      "Peč 20 minut při 180 °C, nejméně dvakrát promíchej. Přidej čokoládu a rozinky a peč ještě 5 minut.",
      "Nech vychladnout, vmíchej sušené maliny a ulož do uzavíratelných nádob."
    ],
    "poznamky": "Množství nebo forma: 2 větší sklenice.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 102–103."
  },
  {
    "id": "maruskaveg-cokoladova-pomazanka",
    "kategorie": "pomazanky-a-pesta",
    "nazev": "Čokoládová pomazánka",
    "doba": "příprava 15 minut",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "lískových ořechů"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "kešu ořechů"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "nesolených arašídů"
      },
      {
        "mnozstvi": "80",
        "jednotka": "g",
        "nazev": "hořké čokolády"
      },
      {
        "nazev": "semínka z ½ vanilkového lusku"
      },
      {
        "nazev": "špetku soli"
      }
    ],
    "postup": [
      "Ořechy 10 minut peč při 170 °C, případně je oloupej a nech vychladnout.",
      "Rozmixuj ořechy se solí a vanilkou do tekuté konzistence (přibližně 5–15 minut). Přidej čokoládu a znovu promixuj. Přelij do sklenice a nech vychladnout."
    ],
    "poznamky": "Množství nebo forma: 1 sklenička.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 104–105."
  },
  {
    "id": "maruskaveg-jarni-kolac",
    "kategorie": "hlavni-jidla",
    "nazev": "Jarní koláč",
    "doba": "příprava 20 minut · pečení 30 minut",
    "suroviny": [
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "hladké mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kypřicího prášku",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "soli",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "jablečného octa",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "kokosového oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "60",
        "jednotka": "ml",
        "nazev": "sójového mléka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "300",
        "jednotka": "g",
        "nazev": "silken tofu",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "lahůdkového droždí",
        "skupina": "náplň"
      },
      {
        "nazev": "sůl, pepř, citronová šťáva",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "150",
        "jednotka": "g",
        "nazev": "hrášku",
        "skupina": "náplň"
      },
      {
        "mnozstvi": "10",
        "jednotka": "",
        "nazev": "ředkviček",
        "skupina": "náplň"
      }
    ],
    "postup": [
      "Vypracuj těsto, vyválej a přenes do koláčové formy. Dno propíchej a peč 10 minut při 200 °C.",
      "Tofu rozmixuj s lahůdkovým droždím, solí, pepřem a citronem.",
      "Krém rozetři na předpečený korpus, poklaď hráškem a nakrájenými ředkvičkami. Peč dalších 20 minut."
    ],
    "poznamky": "Množství nebo forma: koláč o průměru 25 cm.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 106–107."
  },
  {
    "id": "maruskaveg-medvidci",
    "kategorie": "dezerty",
    "nazev": "Medvídci",
    "doba": "příprava 20 minut · pečení 30 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "hladké špaldové mouky",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "10",
        "jednotka": "g",
        "nazev": "mletého lněného semínka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "5",
        "jednotka": "g",
        "nazev": "kypřicího prášku",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "70",
        "jednotka": "g",
        "nazev": "jablečné přesnídávky nebo menší rozmačkaný banán",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "10",
        "jednotka": "ml",
        "nazev": "rostlinného oleje",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "125",
        "jednotka": "ml",
        "nazev": "mandlového mléka",
        "skupina": "těsto"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "kakaa",
        "skupina": "na obarvení"
      },
      {
        "mnozstvi": "6",
        "jednotka": "",
        "nazev": "malých kostiček hořké čokolády",
        "skupina": "k dokončení"
      }
    ],
    "postup": [
      "Suroviny nech dojít na pokojovou teplotu. Zvlášť promíchej sypkou a tekutou směs, pak je spoj. Asi 2 lžíce těsta můžeš obarvit kakaem.",
      "Tmavým těstem vyplň čumáčky, uši a packy. Formičky z poloviny naplň světlým těstem, vlož kostičky čokolády a zcela je zakryj zbytkem těsta.",
      "Peč 30 minut při 180 °C. Před vyklopením nech vychladnout."
    ],
    "poznamky": "Množství nebo forma: 6 ks.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 108–109."
  },
  {
    "id": "maruskaveg-minilivanecky",
    "kategorie": "snidane",
    "nazev": "Minilívanečky",
    "porce": "4",
    "doba": "příprava 15 minut · smažení 20 minut",
    "suroviny": [
      {
        "mnozstvi": "75",
        "jednotka": "g",
        "nazev": "pohankové mouky",
        "skupina": "lívanečky"
      },
      {
        "mnozstvi": "75",
        "jednotka": "g",
        "nazev": "rýžové mouky",
        "skupina": "lívanečky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "jemně mletého lněného semínka",
        "skupina": "lívanečky"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžičky",
        "nazev": "kypřicího prášku",
        "skupina": "lívanečky"
      },
      {
        "nazev": "špetku soli",
        "skupina": "lívanečky"
      },
      {
        "nazev": "špetku vanilky",
        "skupina": "lívanečky"
      },
      {
        "mnozstvi": "200",
        "jednotka": "ml",
        "nazev": "rostlinného mléka (str. 116)",
        "skupina": "lívanečky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "menší banán",
        "skupina": "lívanečky"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "javorového sirupu",
        "skupina": "lívanečky"
      },
      {
        "nazev": "kokosový olej na smažení",
        "skupina": "lívanečky"
      },
      {
        "nazev": "čerstvé ovoce",
        "skupina": "k servírování"
      },
      {
        "nazev": "ořechové máslo",
        "skupina": "k servírování"
      },
      {
        "nazev": "rostlinný jogurt",
        "skupina": "k servírování"
      }
    ],
    "postup": [
      "Smíchej sypké suroviny. Rostlinné mléko rozmixuj s banánem a sirupem a spoj se sypkou směsí.",
      "Na pánvi vymazané kokosovým olejem smaž malé lívance dozlatova z obou stran. Podávej s ovocem, ořechovým máslem nebo rostlinným jogurtem."
    ],
    "poznamky": "Množství nebo forma: 4 dětské porce.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 110–111."
  },
  {
    "id": "maruskaveg-kliceni-seminek-a-lustenin",
    "kategorie": "zaklady",
    "nazev": "Klíčení semínek a luštěnin",
    "doba": "3–6 dní podle druhu",
    "suroviny": [
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "semínek na klíčení (např. řeřicha, rukola, ředkvička nebo brokolice)",
        "skupina": "semínka"
      },
      {
        "nazev": "hrst celých luštěnin (např. mungo nebo čočka)",
        "skupina": "luštěniny"
      },
      {
        "nazev": "voda na namáčení a proplachování"
      }
    ],
    "postup": [
      "Dvě lžíce semínek rozlož na nakličovací sítko a zvlhči. Na tři dny je zakryj a třikrát denně ros. Poté odkryj a další tři dny třikrát denně proplachuj.",
      "Hrst luštěnin přeber, propláchni a namoč nejméně na 8 hodin. Poté je sceď do klíčicí nádoby s odtokem. Po tři dny třikrát denně proplachuj a vždy nech vodu odtéct.",
      "Hotové klíčky přendej do lednice."
    ],
    "poznamky": "Použij semínka určená ke klíčení nebo celé, nepůlené luštěniny. Předloha uvádí v lednici až týden u klíčků ze semínek a 3–5 dní u luštěnin.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 112–113."
  },
  {
    "id": "maruskaveg-rostlinna-mleka",
    "kategorie": "zaklady",
    "nazev": "Rostlinná mléka",
    "doba": "namáčení · 10 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "ořechů",
        "skupina": "základní recept"
      },
      {
        "mnozstvi": "800",
        "jednotka": "ml",
        "nazev": "vody",
        "skupina": "základní recept"
      },
      {
        "nazev": "špetku soli",
        "skupina": "základní recept"
      },
      {
        "mnozstvi": "2",
        "jednotka": "ks",
        "nazev": "datlí",
        "skupina": "volitelné ochucení"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "kakaa",
        "skupina": "volitelné ochucení"
      },
      {
        "nazev": "hrst sušeného ovoce",
        "skupina": "volitelné ochucení"
      },
      {
        "mnozstvi": "½",
        "jednotka": "lžičky",
        "nazev": "skořice/vanilky",
        "skupina": "volitelné ochucení"
      }
    ],
    "postup": [
      "Ořechy nebo semínka namoč podle druhu. Propláchni a asi minutu mixuj s čerstvou vodou, solí a případně ochucovadly.",
      "Přeceď přes plátýnko a důkladně vymačkej. Přelij do uzavíratelné láhve a ulož v lednici, ideálně spotřebuj do druhého dne."
    ],
    "poznamky": "Množství nebo forma: 1 litr.\nDoby namáčení v pořadí dle předlohy: kešu 2 h, lískové 7 h, mandle 10 h, mák 4 h, konopná semínka 7 h, slunečnicová 2 h. Zbylou drť lze použít do granoly, jogurtu či dezertu.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 116–117."
  },
  {
    "id": "maruskaveg-orechova-masla",
    "kategorie": "pomazanky-a-pesta",
    "nazev": "Ořechová másla",
    "doba": "10 minut",
    "suroviny": [
      {
        "mnozstvi": "500",
        "jednotka": "g",
        "nazev": "ořechů (nesolených)",
        "skupina": "základ"
      }
    ],
    "postup": [
      "Ořechy asi 5 minut praž nasucho a průběžně míchej.",
      "Ve výkonném mixéru mixuj do tekuté konzistence, přibližně 2–10 minut. Přelij do čisté sklenice a nech vychladnout."
    ],
    "poznamky": "Množství nebo forma: 1 větší sklenice.\nLze ochutit kakaem, skořicí, vanilkou, lyofilizovaným ovocem nebo čokoládou.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 118–119."
  },
  {
    "id": "maruskaveg-zeleninovy-vyvar",
    "kategorie": "zaklady",
    "nazev": "Zeleninový vývar",
    "doba": "příprava 30 minut · pečení 30 minut · vaření 2 hodiny",
    "suroviny": [
      {
        "mnozstvi": "24",
        "jednotka": "",
        "nazev": "mrkví"
      },
      {
        "mnozstvi": "3",
        "jednotka": "",
        "nazev": "celeru"
      },
      {
        "mnozstvi": "12",
        "jednotka": "",
        "nazev": "petržele"
      },
      {
        "mnozstvi": "12",
        "jednotka": "",
        "nazev": "cibule"
      },
      {
        "mnozstvi": "12",
        "jednotka": "",
        "nazev": "cibule šalotky"
      },
      {
        "mnozstvi": "6",
        "jednotka": "",
        "nazev": "menších paliček česneku"
      },
      {
        "nazev": "pórku",
        "mnozstvi": "6",
        "jednotka": "kousků"
      },
      {
        "nazev": "brokolice",
        "mnozstvi": "6",
        "jednotka": "košťálů"
      },
      {
        "nazev": "rozmarýnu",
        "mnozstvi": "6",
        "jednotka": "větviček"
      },
      {
        "nazev": "petrželky",
        "mnozstvi": "6",
        "jednotka": "hrstí"
      },
      {
        "nazev": "bazalky",
        "mnozstvi": "6",
        "jednotka": "hrstí"
      },
      {
        "mnozstvi": "60",
        "jednotka": "kuliček",
        "nazev": "pepře"
      },
      {
        "mnozstvi": "30",
        "jednotka": "kuliček",
        "nazev": "nového koření"
      },
      {
        "mnozstvi": "30",
        "jednotka": "",
        "nazev": "bobkových listů"
      },
      {
        "mnozstvi": "12",
        "jednotka": "lžiček",
        "nazev": "soli"
      },
      {
        "mnozstvi": "12",
        "jednotka": "l",
        "nazev": "vody"
      }
    ],
    "postup": [
      "Mrkev, celer, petržel, cibuli, šalotku a česnek omyj, přepůl a rozlož na vyložené plechy. Peč 30 minut při 200 °C.",
      "Zeleninu přendej do dostatečně velkého hrnce nebo ji rozděl mezi dva hrnce. Přidej zbylé suroviny a celkem 12 l vody. Mírně vař nejméně hodinu, nejlépe dvě.",
      "Vývar přeceď a změř. Pokud je ho víc než 6 l, odvař přebytek. Pokud je ho méně, dolij horkou vodou na 6 l. Ulož do lednice nebo zamraz po porcích."
    ],
    "poznamky": "Výtěžek: 6 l hotového vývaru. Dávka je přepočtená z 1 l v předloze.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 120–121."
  },
  {
    "id": "maruskaveg-sojaneza",
    "kategorie": "omacky",
    "nazev": "Sojanéza",
    "doba": "5 minut",
    "suroviny": [
      {
        "mnozstvi": "100",
        "jednotka": "ml",
        "nazev": "sójového neslazeného mléka"
      },
      {
        "mnozstvi": "200",
        "jednotka": "ml",
        "nazev": "neutrálně chutnajícího oleje"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "plnotučné hořčice"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "citronové šťávy"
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
      }
    ],
    "postup": [
      "Dej všechny suroviny do vysoké nádoby. Ponoř tyčový mixér a pohybuj jím nahoru a dolů zhruba minutu, až směs zhoustne. Uchovávej v lednici."
    ],
    "poznamky": "Množství nebo forma: 1 sklenice o objemu 300 ml.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 122–123."
  },
  {
    "id": "maruskaveg-seitan",
    "kategorie": "zaklady",
    "nazev": "Seitan",
    "doba": "příprava 10 minut · vaření 40 minut",
    "suroviny": [
      {
        "mnozstvi": "400",
        "jednotka": "g",
        "nazev": "pšeničné bílkoviny"
      },
      {
        "mnozstvi": "60",
        "jednotka": "g",
        "nazev": "lahůdkového droždí"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "oblíbených bylinek (petrželky, pepře, česneku, nového koření)"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžíce",
        "nazev": "soli"
      },
      {
        "mnozstvi": "120",
        "jednotka": "g",
        "nazev": "rajčatového protlaku"
      },
      {
        "mnozstvi": "450",
        "jednotka": "ml",
        "nazev": "vlažného zeleninového vývaru (str. 120)"
      }
    ],
    "postup": [
      "Smíchej pšeničnou bílkovinu s lahůdkovým droždím, kořením a solí. Přidej protlak a vlažný vývar a prohněť.",
      "Rozděl na 10 plátků, zabal do alobalu nebo do fólie vhodné pro vaření a napařuj alespoň 40 minut. Rozbal a nech vychladnout."
    ],
    "poznamky": "Množství nebo forma: 10 plátků.\nPředloha uvádí skladování v lednici nejvýš týden.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 124–125."
  },
  {
    "id": "maruskaveg-kesu-smetana",
    "kategorie": "zaklady",
    "nazev": "Kešu smetana",
    "doba": "namáčení 2 hodiny · příprava 5 minut",
    "suroviny": [
      {
        "mnozstvi": "50",
        "jednotka": "g",
        "nazev": "kešu ořechů"
      },
      {
        "mnozstvi": "150",
        "jednotka": "ml",
        "nazev": "vody"
      },
      {
        "nazev": "špetku soli"
      }
    ],
    "postup": [
      "Kešu namoč alespoň na dvě hodiny. Poté je slij a rozmixuj se 150 ml čerstvé vody a špetkou soli."
    ],
    "poznamky": "Množství nebo forma: 200 ml.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 126–127."
  },
  {
    "id": "maruskaveg-vanilkovy-extrakt",
    "kategorie": "zaklady",
    "nazev": "Vanilkový extrakt",
    "doba": "příprava 5 minut · louhování 1-2 měsíce",
    "suroviny": [
      {
        "mnozstvi": "500",
        "jednotka": "ml",
        "nazev": "vodky"
      },
      {
        "mnozstvi": "8",
        "jednotka": "",
        "nazev": "vanilkových lusků"
      }
    ],
    "postup": [
      "Lusky podélně rozřízni a uvolni část semínek. Lusky i semínka dej do láhve s vodkou a protřepej.",
      "Ulož při pokojové teplotě do tmy na 1–2 měsíce."
    ],
    "poznamky": "Množství nebo forma: 500 ml.\nLze využít také lusky, ze kterých už byla vyškrábaná semínka.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 128–129."
  },
  {
    "id": "maruskaveg-pampeliskovy-med",
    "kategorie": "zaklady",
    "nazev": "Pampeliškový med",
    "doba": "sběr 1 hodina · první vaření 15 minut · louhování přes noc · druhý den vaření 2 hodiny",
    "suroviny": [
      {
        "mnozstvi": "300",
        "jednotka": "ks",
        "nazev": "pampeliškových hlav (cca 350 g)"
      },
      {
        "mnozstvi": "2",
        "jednotka": "",
        "nazev": "bio citrony"
      },
      {
        "mnozstvi": "1",
        "jednotka": "",
        "nazev": "bio pomeranč"
      },
      {
        "mnozstvi": "2",
        "jednotka": "litry",
        "nazev": "vody"
      },
      {
        "mnozstvi": "1",
        "jednotka": "kg",
        "nazev": "třtinového cukru"
      }
    ],
    "postup": [
      "Květy nasbírej ideálně za slunečného dne. Citrusy omyj a nakrájej na kolečka, nebio ovoce oloupej.",
      "Květy a citrusy zalij 2 litry vody, přiveď k varu a vař 15 minut. Odstav a nech přes noc louhovat.",
      "Přeceď, přidej třtinový cukr a mírně vař asi 2 hodiny. Občas promíchej a sbírej pěnu.",
      "Naplň čisté sklenice a po vychladnutí ulož do lednice."
    ],
    "poznamky": "Množství nebo forma: 6 sklenic o objemu 300 ml.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 130–131."
  },
  {
    "id": "maruskaveg-rawmezan",
    "kategorie": "zaklady",
    "nazev": "Rawmezán",
    "doba": "15 minut",
    "suroviny": [
      {
        "nazev": "hrst para ořechů"
      },
      {
        "nazev": "hrst kešu"
      },
      {
        "nazev": "hrst mandlí"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "konopných semínek"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "lahůdkového droždí"
      },
      {
        "mnozstvi": "1",
        "jednotka": "lžička",
        "nazev": "soli"
      }
    ],
    "postup": [
      "Para ořechy, kešu a mandle krátce rozmixuj na jemnou drť. Vmíchej konopná semínka, lahůdkové droždí a sůl. Uchovávej v uzavřené skleničce v lednici."
    ],
    "poznamky": "Množství nebo forma: 1 sklenice.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 132–133."
  },
  {
    "id": "maruskaveg-tofu-tvaroh",
    "kategorie": "zaklady",
    "nazev": "Tofu tvaroh",
    "doba": "namáčení 2 hodiny · příprava 15 minut",
    "suroviny": [
      {
        "mnozstvi": "200",
        "jednotka": "g",
        "nazev": "bílého tofu"
      },
      {
        "mnozstvi": "100",
        "jednotka": "g",
        "nazev": "kešu ořechů"
      },
      {
        "mnozstvi": "40",
        "jednotka": "ml",
        "nazev": "rostlinného mléka (str. 116)"
      },
      {
        "mnozstvi": "50",
        "jednotka": "ml",
        "nazev": "javorového sirupu"
      },
      {
        "mnozstvi": "2",
        "jednotka": "lžíce",
        "nazev": "citronové šťávy"
      },
      {
        "nazev": "špetku soli"
      }
    ],
    "postup": [
      "Kešu namoč přes noc nebo alespoň na dvě hodiny. Sceď je a rozmixuj dohladka s tofu, mlékem, sirupem, citronem a solí.",
      "Přendej do uzavíratelné dózy a uchovávej v lednici."
    ],
    "poznamky": "Množství nebo forma: 1 velká sklenice.\nLze ochutit kakaem, vanilkou nebo skořicí.\nZdroj: Marie Donajová (MaruškaVeg), jarní e-book, str. 134–135."
  }
];
