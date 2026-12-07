# Kosmokoers tegenover het origineel

Een audit van alle verschillen tussen Kosmokoers en Gazillionaire. De regels van het origineel komen uit de documentatie van [calibancode/gazillionaire](https://github.com/calibancode/gazillionaire/tree/main/docs). Die beschrijft de Steam-versie. De opmerkingen in de code van Kosmokoers verwijzen naar GAZ2.EXE, de Deluxe-versie uit 1996. Een paar verschillen kunnen dus verschillen tussen die twee versies zijn.

Stand: branch `prijzen-zoals-origineel` (commit 1926713). Bedragen in het origineel zijn in kubar; Kosmokoers deelt ze meestal door 10.

Er zijn 73 verschillen: 56 regels werken anders, 12 dingen uit het origineel ontbreken en 5 dingen zijn nieuw.

| Onderdeel | Anders | Ontbreekt | Nieuw |
|---|---:|---:|---:|
| Markt en prijzen | 6 | 1 | 1 |
| Aanbod en voorraad | 3 | 2 | 0 |
| Beurs | 7 | 1 | 0 |
| Planeetdiensten | 6 | 2 | 1 |
| Bank en krediet | 7 | 0 | 0 |
| Loon en heffingen | 4 | 2 | 0 |
| Passagiers, reclame, brandstof en verzekering | 7 | 0 | 0 |
| Schepen, veilingen en faciliteiten | 3 | 1 | 0 |
| Beurten, reizen en gebeurtenissen | 6 | 2 | 0 |
| Concurrenten | 4 | 1 | 0 |
| Winnen, moeilijkheid en extra’s | 3 | 0 | 3 |

## De zes verschillen die het spel het meest veranderen

- **De prijs reageert op handel.** In het origineel blijft de prijs een hele ronde gelijk. In Kapitein wordt een goed duurder bij elke krat die je koopt. Sinds commit 9f4adea is dat half zo sterk. Kadet werkt sinds commit 23aefad zoals het origineel.
- **Elke planeet heeft een vast aanbod.** In het origineel start het aanbod willekeurig en schuift het elke ronde op. Je moet dus telkens zoeken. In Kosmokoers "maakt" elke planeet bepaalde goederen, en het aanbod keert steeds terug naar die waarden.
- **Een vast aantal weken.** Het origineel heeft geen einde: je wint als je meer dan 5 miljoen hebt en minstens zo rijk bent als de rijkste concurrent. Kosmokoers stopt na 10, 20 of 30 weken.
- **Schip en lading tellen mee.** De nettowaarde in het origineel is cash, spaargeld en aandelen min schulden. Kosmokoers telt ook de lading en 70% van het schip mee. Ook de kredietlimiet volgt daaruit.
- **Alleen slechte gebeurtenissen.** Het origineel heeft een geluksmeter en tientallen goede gebeurtenissen: geld, een groter schip, lagere rente of een aanbod. In Kosmokoers kunnen op reis alleen piraten, brand of een meteoriet komen.
- **Eerlijke concurrenten.** In het origineel krijgen tegenstanders die achterstaan na ronde 15 gratis goederen en een kunstmatige opbrengst. Ze betalen geen loon of brandstof. In Kosmokoers betalen ze alles en krijgen ze geen hulp.

## Alle verschillen

Elke rij noemt waar het staat: het docs-bestand van het origineel en de functie in `index.html`.

### Markt en prijzen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Goederen | 18 goederen in 3 groepen van 6. De groep speelt mee bij events en bij Queg. | 12 goederen zonder groepen. Elk goed heeft een eigen basisprijs en diepte. | 6 goederen. | anders | ECONOMY, `ALL_GOODS` |
| Prijsbereik | Lineair tussen een bodem van (moeilijkheid+1)·5·k en een plafond van 40·k. Duurste gedeeld door goedkoopste: 8× op Tutorial, 1,6× op Master. | 0,57 tot 1,43 × de basisprijs, dus ongeveer 2,5×. Op elk niveau hetzelfde. | — | anders | ECONOMY, `unitPrice` |
| Toeval in de prijs | De prijs volgt rechtstreeks uit het aanbodcijfer. | Elke week een toevallige factor van ±6% per planeet en goed. | — | nieuw | ECONOMY, `rollNoise` |
| Prijs bij kopen en verkopen | De prijs blijft de hele ronde gelijk. Alleen de voorraad verandert. | Kapitein: elke krat verschuift het aanbod met 1/(4 × diepte). Sinds commit 9f4adea half zo sterk als vroeger. | Sinds commit 23aefad zoals het origineel: de prijs blijft de hele week gelijk. | anders | MARKET, `quote` |
| Terugbrengen | Geen aparte regel. Door de vaste prijs krijg je vanzelf hetzelfde terug. | Een aparte regel: wat je deze week kocht, krijg je terug tegen je aankoopprijs. | Hetzelfde effect als het origineel. | anders | MARKET, `sellQuote` |
| Hoe je ziet of een prijs goed is | Een geluid: GOODDEAL of BADDEAL bij het verkopen. | Een label laag, gemiddeld of hoog en een kolom Laagste – hoogste. | Labels goedkoop, normaal of duur, zonder kolom. | anders | MARKET, `viewMarket` |
| Snel kopen | Een snelmodus: een klik op een rij koopt het maximum of verkoopt alles. Knoppen voor ¼, ½ en max. | Knoppen −10, −1, +1, +10, Max en Alles. | — | ontbreekt | MARKET, `viewMarket` |
| Prijzen op andere planeten | Een Supply-scherm met een gekozen doelplaneet. De docs zeggen niet wat het toont (onzeker). | Een gratis tabel met alle prijzen op alle planeten, plus aanbod en brandstofprijs. | Alleen de prijzen. | anders | TURNS, `supplyChart` |

### Aanbod en voorraad

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Hoe het aanbod verandert | Het aanbodcijfer start willekeurig tussen 0 en 100 en gaat elke ronde 0 tot 20 omhoog of omlaag. Er is geen vast profiel en geen terugkeer. | Elke planeet heeft een vast profiel. Het aanbod keert elke week 30% terug naar dat profiel, met ±0,04 toeval. | — | anders | ECONOMY, `ALL_SUPPLY0` |
| Hoeveel er te koop is | Elke ronde opnieuw geloot, tussen 0,2 × en 1 × het aanbodcijfer. Vaak is er niets te koop: de kans op iets is hoogstens aanbod/131. | Diepte × aanbod, zonder toeval. Er is altijd iets te koop. Bij een havenstaking de helft. | — | anders | ECONOMY, `computeAvail` |
| Reclame voor goederen | Het budget gedeeld door 50 gaat naar een teller van de bestemming. Dat geeft extra voorraad, maar de test op nul voorraad kan dat weer wissen. | De voorraad op de bestemming gaat maal hoogstens 1,8. Op Velora werkt reclame 1,5 keer zo goed. | — | anders | ECONOMY, `goodsAdsMult` |
| Een groot schip brengt voorraad | Laadruimte boven 100 ton geeft extra voorraad op de bestemming, ook bij tegenstanders. | Bestaat niet. | — | ontbreekt | ECONOMY |
| Magazijnen | Opslag van 50 ton per planeet, gratis overboeken, met een kans op brand. | Bestaat niet. | — | ontbreekt | OPERATIONS |

### Beurs

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Startkoersen | 1.700 − 100 × planeetnummer: bijna gelijk. Trend 50. | € 35 tot € 118: verschil van 3,4×. Trend 0. | Geen beurs in Kadet. | anders | ECONOMY, `newGame` |
| Hoe een koers beweegt | Kans op stijgen = trend/95, stap 1 tot 10%. Onder 250 een sprong van 50 tot 75 met trend 1: dan volgt bijna zeker een krach. | Trend × 5% ± 4,5%. Elke week 8% kans dat de trend omslaat. Geen neerwaartse spiraal. | — | anders | ECONOMY, `endWeek` |
| Krach | Bij koers 0. De aandelen van iedereen, ook van de tegenstanders, zijn weg. De koers herstart op 1.000. | Onder € 4. Alleen jouw aandelen zijn weg. De koers herstart op € 40. | — | anders | ECONOMY, `endWeek` |
| Hoeveel je mag kopen | Per aankoop het grootste van 1% van cash + spaargeld of 10.000 kubar. Betalen kan ook met spaargeld of bankschuld. | Tot 50% van je cash, alleen met cash. | — | anders | ECONOMY, `buyShares` |
| Gemiddelde aankoopprijs | Zonder commissie. | Met 1% commissie. | — | anders | ECONOMY, `buyShares` |
| Beursnieuws | Vanaf beurt 4 15% kans per ronde: een sprong van 25 tot 50%, of de trend naar 0 of 100. Events bij vertrek verkopen aandelen aan 115% of kopen ze aan 80%. | Vanaf week 1. Alleen de trend verschuift met ±0,7, pas bij de volgende week. Geen sprong. | — | anders | ECONOMY, EVENTS, `activateEvents` |
| Concurrenten op de beurs | Tegenstanders kopen en verkopen aandelen vanaf beurt 15. | Concurrenten hebben geen aandelen. | — | ontbreekt | OPPONENTS |
| Wanneer de beurs opengaat | Pas laat in de tutorial (stap 17). | In Kapitein vanaf week 1. | — | anders | GAME_MECHANICS, `TABS` |

### Planeetdiensten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Planeten en diensten | 7 van de 14 planeten worden per spel gekozen. Een dienst is één actie per bezoek, met toeval. | 7 vaste planeten met een vaste dienst die altijd werkt. | — | anders | PLANET_SPECIALS, `PLANETS` |
| Motor (Pyke → Pixelon) | 3 kansen op 4, met een toevallige prijs, één keer per bezoek. | Altijd te koop, € 2.500 × (niveau + 1), hoogstens 3. | Niet in Kadet. | anders | PLANET_SPECIALS, `buyEngine` |
| Brandstof (Nosh → Nordra) | Een volle tank met 10,5 tot 60% korting. Soms gesloten. | Brandstof kost er altijd 25% minder. | — | anders | PLANET_SPECIALS, `fuelPriceAt` |
| Verzekering (Frac → Kaskado) | Veranderingen aan de verzekering of een geldeffect. | De premie is er altijd 30% lager. | — | anders | PLANET_SPECIALS, `premium` |
| Beurstrends (Bass → Mellow) | Bass vertelt gratis de trend van elke beurs. | Mellow verkoopt het nieuws van volgende week voor € 150. | Niet in Kadet. | anders | PLANET_SPECIALS, `buyTrend` |
| Upgrade (Xeen → Grindel) | 2 kansen op 3 op een betaalde upgrade: motor, laadruim, plaatsen of tank. | Een scheepswerf die grotere schepen verkoopt, met 70% inruilwaarde. | De werf staat bij Markt. | anders | PLANET_SPECIALS, `buyShip` |
| Goedkope partij (Queg) | Minstens een half laadruim aan hoogstens 90% van de prijs op de planeet. | Bestaat niet. | — | ontbreekt | PLANET_SPECIALS |
| Andere diensten | Vexx (heffingen), Mira (geluk), Stye (bank), Loro (loon), Zile (Zinn), Tilo (casino), Ooom (waarzegger) en Hork (publiciteit). | Bestaan niet. | — | ontbreekt | PLANET_SPECIALS |
| Prijstip en reclame | Bestaan niet. | Frituria geeft een gratis prijstip. Op Velora werkt reclame beter. | De tip staat bij Markt. | nieuw | `fryTipBox` |

### Bank en krediet

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Kredietlimiet | 100.000, alleen hoger door events (+25.000 of +50.000) en door Stye. | Het grootste van € 10.000 en 80% van je nettowaarde. De limiet daalt mee als je verlies maakt. | — | anders | FINANCE, `creditLimit` |
| Leenrente | Start op 5%. Events en Stye maken ze 1 punt lager of hoger. | Start op 5%. 1 punt lager (niet onder 4%) als je nettowaarde verdubbelt. Ze stijgt nooit. | — | anders | FINANCE, PLANET_SPECIALS, `endWeek` |
| Spaarrente | 1%, alleen over de eerste 100.000. Stye en een event kunnen ze veranderen. | Altijd 1%, zonder grens. | — | anders | FINANCE, `endWeek` |
| Schuld boven de limiet | Je kunt niet vertrekken. Failliet gaan kies je zelf. | Na de weekrente: lening boven de limiet = meteen failliet, einde spel. | — | anders | FINANCE, `endWeek` |
| Zinn en Flitskrediet | Je start met een Zinn-schuld van 100.000 tot 150.000 aan 4%. Je kunt alleen terugbetalen; extra geld komt via events en Zile. | Geen schuld bij de start. Je leent vrij tot € 20.000 aan 8% (bewust duurder). Erboven: Flitskrediet neemt je schip. | Geen Flitskrediet. | anders | FINANCE, GAME_MECHANICS, `bank` |
| Startgeld | 50.000, 25.000 of 0, afhankelijk van het niveau, plus de Zinn-schuld. | Altijd € 5.000, zonder schuld. | — | anders | GAME_MECHANICS, `newGame` |
| Hoe je betaalt | Sommige kosten gaan eerst van je cash, dan van je spaargeld en daarna op je lening. Cash wordt nooit negatief. | Spaargeld wordt nooit vanzelf gebruikt. Heffingen en vergoedingen kunnen je cash onder nul brengen. Een tekort bij een meteoriet gaat op je lening. | Een tekort voor loon en brandstof gaat op je lening. | anders | FINANCE, `depart` |

### Loon en heffingen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Staking | Pas na 5 onbetaalde lonen, met 1 kans op 3. De staking dwingt de betaling af en het loon stijgt met 500 per persoon. | Na 1 onbetaald loon al 40% kans. Je schip blijft een week staan en de achterstand blijft. Het loon stijgt met € 10 per persoon. | Geen stakingen: loon gaat vanzelf. | anders | FINANCE, `depart` |
| Loon verlagen | Events en de planeet Loro kunnen het loon verlagen of de achterstand schrappen. | Bestaat niet. | — | ontbreekt | EVENTS, PLANET_SPECIALS |
| Belastingsaldo en controle | Heffingen lopen op in een saldo dat je zelf betaalt. Is het saldo groot, dan 1 kans op 3 op een controle die 3 keer zoveel int. | Alles wordt meteen afgetrokken. Geen controle. | — | ontbreekt | FINANCE |
| Uitvoerheffing | 2% van alle lading aan boord, tegen de prijs op de vertrekplaneet. | 2% van wat je deze week op deze planeet kocht. | Geen heffingen. | anders | FINANCE, `exportTax` |
| Invoerheffing | 3% tegen de prijs op de bestemming, alleen als je al een belastingsaldo hebt. | 3% van de aankoopwaarde van je lading, altijd. | Geen heffingen. | anders | FINANCE, `endWeek` |
| Tarieven veranderen | Events maken de tarieven voor alle planeten blijvend 1 punt hoger of lager. | Alleen de invoerheffing, 1 punt hoger op één planeet, 3 weken lang. | Geen heffingen. | anders | EVENTS, `tariff` |

### Passagiers, reclame, brandstof en verzekering

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Vraag naar tickets | Toeval tot je aantal plaatsen plus reclame, gedeeld door de prijs met een straf die in treden stijgt. De afstand speelt geen rol. | Een rechte lijn rond een normale prijs van € 25 + 0,9 × de afstand, met ±15% toeval. | — | anders | OPERATIONS, `paxFrac` |
| Ticketgeld innen | Je haalt het geld zelf op bij de volgende halte. | Je krijgt het vanzelf bij vertrek. | — | anders | OPERATIONS, `depart` |
| Reclame | Passagiers: het budget gedeeld door 125 komt bij de vraag. Je kiest zelf een bedrag. | Je kiest 0, 1, 2 of 4 × € 60 × (scheepsniveau + 1). Hoogstens 60% meer passagiers. | — | anders | OPERATIONS, `paxBonus` |
| Brandstofverbruik | Met toeval, volgens afstand en tonnage. Onder nul volgt een dure redding met vertraging. | Vast verbruik, 50% meer bij een zonnestorm. Te weinig brandstof: je kunt niet vertrekken. | Geen tank: brandstof gaat vanzelf bij vertrek. | anders | OPERATIONS, `fuelNeed` |
| Brandstofprijs | Elke ronde geloot tussen het bereik en 10 × het bereik. Events maken het bereik 20% groter of kleiner. | € 2,60 × een vaste factor per planeet (0,75 tot 1,15) × ±8% toeval per week. | — | anders | OPERATIONS, EVENTS, `fuelPriceAt` |
| Verzekeringspremie | Elke ronde geloot. Het bereik stijgt met het schip en door events. | € 1,50 tot € 101,50 plus 1% van je lading, 15% duurder per schade. | — | anders | OPERATIONS, `premium` |
| Wat de verzekering dekt | Bij een verzekerd ongeval valt het verlies volledig weg. | Een meteoriet volledig. Piraten en brand tot de verzekerde waarde. Nieuwe lading moet je bijverzekeren. | — | anders | OPERATIONS, `insuranceTopUp` |

### Schepen, veilingen en faciliteiten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Je schip | Bij de start kies je 1 van 12 schepen, elk met een eigen profiel. Groter worden kan alleen via een veiling of event. | Je start altijd met de Kruimel. Op Grindel koop je een van 4 klassen, met 70% inruilwaarde. | — | anders | SHIPS_AND_AUCTIONS, `buyShip` |
| Motor | Hangt af van je schip (2 tot 7). +1 via Pyke, Xeen of events. | +1 op Pixelon, hoogstens 3. | Geen motor. | anders | SHIPS_AND_AUCTIONS, `buyEngine` |
| Veilingen | Vanaf ronde 3 kans op een scheepsveiling (1 op 12) of een faciliteitveiling (1 op 4). Tegenstanders bieden mee. | Bestaan niet. | — | ontbreekt | SHIPS_AND_AUCTIONS |
| Faciliteiten | 100 soorten, alleen via een veiling, vergoeding 500 tot 5.000. Je int de inkomsten pas als je de planeet bezoekt. | Elke 3 weken een aanbod uit 3 soorten, vaste prijs 15 × de vergoeding. De inkomsten komen elke week vanzelf. | Geen faciliteiten. | anders | SHIPS_AND_AUCTIONS, `buyFacility` |

### Beurten, reizen en gebeurtenissen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Aantal spelers | 1 tot 6 mensen samen met 6 tegenstanders. | 1 speler met 6 concurrenten. | — | ontbreekt | GAME_MECHANICS, `newGame` |
| Reistijd | Afstand × 5 / motor. Bij gelijke tijd beslist het toeval. | Afstand / (snelheid + motor). Concurrenten zonder motor. Bij gelijke tijd handelt de concurrent eerst. | — | anders | TURNS, `depart` |
| Vertraging en omleiding | Events kunnen je vertragen of naar een andere planeet sturen. | Je komt altijd aan, behalve bij een staking. | — | ontbreekt | EVENTS |
| Opstart | Events pas na beurt 3 of 4. De tutorial schakelt functies stap voor stap vrij. | Nieuws en ongelukken vanaf week 1, alle functies meteen. Alleen de onderwerpen van de weekvraag komen geleidelijk. | Een kleinere, vaste set functies. | anders | TURNS, GAME_MECHANICS, `unlockedTypes` |
| Gebeurtenissen op reis | Een geluksmeter. Ongeveer 45 goede uitkomsten (geld, groter schip, lagere rente, aanbiedingen met ja of nee) en 18 slechte. Ook sabotage. | Alleen schade: piraten (35% van je lading), brand (15%) of een meteoriet. Geen goede gebeurtenissen en geen keuzes. | — | anders | EVENTS, `depart` |
| Marktnieuws | Na beurt 4: een hele groep van 6 goederen naar de bodem- of plafondprijs, op één planeet of overal, voor één ronde. | 1 of 2 berichten per week. Tekort of overschot voor één goed werkt een paar weken na. Hype en havenstaking zijn nieuw. | Geen nieuws over heffingen of de beurs. | anders | EVENTS, `genEvents` |
| Ruimteweer | Ongelukken hangen samen met nieuws en weer. Per bestemming? Onzeker. | Piraten, meteoren of zonnestorm bij één planeet. Je ziet het voor je vertrekt. | — | anders | EVENTS, `genEvents` |
| Nieuws over tegenstanders | Elke ronde één verhaal over een tegenstander, met winst, verlies of een betere motor. | Bij elke reis 6% kans op een stil verlies. Geen bericht. | — | anders | EVENTS, `aiTrade` |

### Concurrenten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Invloed op prijzen | Tegenstanders veranderen alleen de voorraad. | Kapitein: hun handel verschuift het aanbod, net zoals de jouwe. | Sinds commit 23aefad zoals het origineel. | anders | MARKET, OPPONENTS, `aiTrade` |
| Wat ze kopen en waar ze heen gaan | De grootste marge per ton onder 0,9 × de plafondprijs. Bestemming: de planeet met het laagste aanbod. | Met een kans die van het niveau afhangt de beste winst over alle goederen en planeten, met heffing en brandstof. Anders een willekeurige keuze. | — | anders | OPPONENTS, `aiTrade` |
| Inhalen | Wie achterstaat, krijgt na beurt 15 gratis of goedkope aankopen en een kunstmatige opbrengst. Ook extra kasgroei. | Concurrenten kijken nooit naar jouw stand. | — | ontbreekt | OPPONENTS, AI_BALANCING |
| Kosten van concurrenten | De docs noemen geen loon, brandstof of heffingen. Hun cash mag negatief worden, zonder lening. | Ze betalen brandstof, loon en invoerheffing en krijgen ticketgeld. Een tekort wordt een lening. | Geen heffing. | anders | OPPONENTS, `aiTrade` |
| Groter schip | Een kans op +200 ton, die afhangt van jouw schip en het niveau. | Ze kopen de volgende klasse zodra hun cash 1,3 × de prijs is. | — | anders | OPPONENTS, `aiTrade` |

### Winnen, moeilijkheid en extra’s

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Spellengte en winnen | Geen vaste lengte. Je wint met meer dan 5 miljoen als je minstens zo rijk bent als de rijkste tegenstander. Daarna gaat het door tot 10 miljard. | 10, 20 of 30 weken. De hoogste nettowaarde wint. | Standaard 10 weken. | anders | TURNS, `showEnd` |
| Nettowaarde | Cash + spaargeld + aandelen − schulden. Schip, lading en faciliteiten tellen niet mee. | Ook je lading (tegen aankoopprijs) en 70% van je schip. Onbetaald loon gaat eraf. | — | anders | TURNS, `netWorth` |
| Moeilijkheid | 6 niveaus. Ze bepalen je startgeld, de Zinn-schuld, het geld en de slimheid van de tegenstanders, je geluk en de prijsbodem. | 3 niveaus. Ze bepalen alleen hoe vaak de concurrenten slim kiezen. | Standaard makkelijk. | anders | GAME_MECHANICS, `LEVELS` |
| Weekvraag | Bestaat niet. | Na elke reis een vraag over economie, met uitleg. Een fout antwoord komt later terug. De score gaat naar Schoolwijs. | Minder onderwerpen, zonder procenten en beurs. | nieuw | `makeQuestion` |
| Mijlpalen | Bestaan niet. | 5 mijlpalen, zoals je eerste winst of een verdubbelde nettowaarde. | — | nieuw | `milestone` |
| Twee versies | Bestaat niet. | Kapitein (volledig) en Kadet (eenvoudig, voor jongere leerlingen). | — | nieuw | `applyMode` |

## Opmerkingen in de code die niet kloppen met de docs

Misschien versieverschillen met GAZ2.EXE, maar het is goed om ze na te kijken.

- `START_CASH` "origineel 50.000 kubar": dat geldt alleen voor het niveau Tutorial. Novice start met 25.000, de andere niveaus met 0. Daarbij komt altijd een Zinn-schuld van 100.000 tot 150.000.
- `CREDIT_BASE` "vaste kredietlimiet": in de code is € 10.000 alleen de ondergrens. De echte limiet is 80% van je nettowaarde (`creditLimit`).
- `UNION_RAISE` € 10 (100 kubar): volgens de docs stijgt het loon bij een staking met 500 kubar (€ 50). 100 kubar past bij de loon-events −8 en 40.
- Staking "zoals in het origineel": alleen de loonsverhoging klopt. Het origineel staakt pas na 5 onbetaalde lonen, met een kans van 1 op 3.
- `LOAN_RATE_MIN` en de lagere rente bij een verdubbelde nettowaarde: de docs kennen die regel niet. Daar verandert de rente door events en door de planeet Stye.
- Invoerheffing "op één planeet 1 punt hoger": de docs kennen alleen tarieven die voor alle planeten samen veranderen, en dan blijvend.
- Basispremie "15 + toeval 0..1000": dat past bij event 7. De gewone premie wordt elke ronde geloot tussen het bereik en 1.000 × het bereik.
- Op de regel van `FAC_PRICE` staat ook de opmerking over de laagste ticketprijs. Die hoort bij `MIN_TICKET`.

## Wat wel gelijk is

- Je handelt alleen op de planeet waar je bent. Kopen verlaagt de voorraad, verkopen verhoogt ze.
- Je koopt hoogstens wat te koop is, wat in je ruim past en wat je met cash kunt betalen.
- Een gewogen gemiddelde aankoopprijs. Verkopen met verlies mag.
- De prijs daalt lineair met het aanbod.
- Beurs: 1% commissie bij kopen en verkopen, één aankoop per beurt, handel alleen op de huidige planeet, een trend met momentum, en bij een krach zijn je aandelen niets meer waard.
- Startrente: 1% sparen en 5% lenen per beurt.
- Standaardheffingen: 15% op ticketgeld, 2% uitvoer en 3% invoer.
- Loon = bemanning × loon per persoon. Na een staking stijgt het loon.
- De verzekering geldt voor één reis, met elke ronde een nieuwe prijs.
- Een reis is één beurt. De reistijd bepaalt alleen wie eerst handelt. Wie vóór jou aankomt, staat in je aankomstverslag.
- Zes concurrenten die elk één goed tegelijk vervoeren en alles verkopen bij aankomst.
- Wie landt, betaalt een vergoeding aan de eigenaar van een faciliteit.
