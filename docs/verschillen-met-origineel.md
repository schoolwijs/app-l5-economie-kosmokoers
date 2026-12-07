# Kosmokoers tegenover het origineel

Dit verslag vergelijkt de regels van Kosmokoers met die van het originele spel Gazillionaire. Ik gebruikte maar twee bronnen: de code van Kosmokoers (`index.html`) en de documentatie van het origineel (de `.md`-bestanden van calibancode/gazillionaire, te beginnen bij `GAME_MECHANICS.md`). Die docs beschrijven de Steam-versie van Gazillionaire, zoals die uit de herbouwde broncode gelezen is. De kolom Kosmokoers gaat over de volledige versie, Kapitein. De kolom Kadet zegt wat de eenvoudige versie anders doet. Staat er "(bewust)", dan zegt de code zelf dat de regel met opzet anders is. Staat er "(schatting)", dan zegt de code dat de docs de waarde niet geven. Staat er "(onzeker)", dan kon ik het verschil niet helemaal zeker vaststellen.

Stand: branch `dichter-bij-origineel`. De blinde audit las commit 5f78ed3. Daarna zijn de vijf opmerkingen onderaan verbeterd (commits 41344ca tot c119437); de rijen over de volgorde bij vertrek, de waarde V en de drempel van de concurrenten zijn daarop aangepast, de rest is de blinde audit. Bedragen in het origineel zijn in kubar; Kosmokoers rekent 1 kubar = € 0,60 (`kub(k)` = `Math.round(k × 0,6)`, met `KUBAR = 0.6`).

Er zijn 74 verschillen: 60 regels werken anders, 7 dingen uit het origineel ontbreken en 7 dingen zijn nieuw.

| Onderdeel | Anders | Ontbreekt | Nieuw |
|---|---:|---:|---:|
| Markt en prijzen | 3 | 0 | 1 |
| Aanbod en voorraad | 5 | 1 | 0 |
| Beurs | 2 | 0 | 0 |
| Planeetdiensten | 13 | 0 | 2 |
| Bank en krediet | 1 | 0 | 0 |
| Loon en heffingen | 4 | 0 | 0 |
| Passagiers, reclame, brandstof en verzekering | 8 | 0 | 0 |
| Schepen, veilingen en faciliteiten | 5 | 0 | 0 |
| Beurten, reizen en gebeurtenissen | 11 | 0 | 1 |
| Concurrenten | 7 | 3 | 0 |
| Winnen, moeilijkheid en extra’s | 1 | 3 | 3 |

## De zes verschillen die het spel het meest veranderen

- **De prijs reageert op elke krat.** In het origineel blijft een prijs de hele ronde gelijk, hoeveel je ook koopt of verkoopt. In Kapitein maakt elke krat die je koopt het goed duurder, en elke krat die je verkoopt goedkoper. Een grote partij op één planeet kopen of verkopen levert dus minder op (bewust; Kadet doet zoals het origineel).
- **Het spel stopt na 10, 20 of 30 weken.** In het origineel is er geen laatste beurt: wie als eerste meer dan 5 miljoen kubar heeft, wint. In Kosmokoers wint wie na de laatste week de hoogste nettowaarde heeft. Pas daarna kun je vrij verder spelen met het doel van het origineel.
- **Er zijn geen veilingen.** In het origineel bied je tegen de concurrenten op een groter schip en op faciliteiten. In Kosmokoers breid je je schip uit op de werf van Grindel tegen een vaste prijs, en koop je een faciliteit tegen 15 keer de vergoeding. Een faciliteit brengt dan elke week vanzelf geld op.
- **Concurrenten krijgen minder hulp, maar vroeger.** In het origineel krijgt elke concurrent die achter jou staat hulp, en kan wie voorstaat ook meevallers krijgen. In Kosmokoers krijgt alleen wie onder 80% van jouw nettowaarde zakt de hulp, en wie daarboven staat krijgt alleen tegenvallers. De inhaalregels starten al na de helft van een kort spel.
- **Verzekeren is veel goedkoper.** In het origineel kost een verzekering 1 tot 1.000 keer het bereik, gemiddeld zo'n 500 keer. In Kosmokoers is dat 10 tot 200 keer, gemiddeld zo'n 105 keer: ongeveer vijf keer goedkoper. Verzekeren loont daardoor veel vaker.
- **De beurs gaat pas open als Flitskrediet is afgelost, en concurrenten beleggen niet.** In het origineel kun je meteen aandelen kopen, en vanaf beurt 15 beleggen de concurrenten ook. In Kosmokoers moet je eerst je startschuld (Mr. Zinn) helemaal terugbetalen. Concurrenten kopen nooit aandelen, dus hun nettowaarde is alleen hun geld.

## Alle verschillen

Elke rij noemt waar het staat: het docs-bestand van het origineel en de functie in `index.html`.

### Markt en prijzen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Goederen | 18 goederen in 3 prijsklassen van 6, van Cantaloupe tot Exotic. | 12 eigen goederen, van diepvriesfrieten tot elektrische steps. Elk goed heeft een eigen basisprijs en een eigen diepte (hoeveel er te koop kan zijn). | 6 goederen: elke planeet maakt er één. | anders | GAME_MECHANICS.md, `applyMode` |
| Hoogste prijs (plafond) | Plafond = 40 × het nummer van het goed (1 tot 18): 40 tot 720 kubar per ton. | Plafond = 1,75 × de basisprijs van het goed: € 105 tot € 1.575 per krat. De bodem is wel zoals in het origineel (d + 1)/8 van het plafond. | — | anders | ECONOMY.md, `priceTop`, `priceFloor` |
| Prijs bij kopen en verkopen | De prijs blijft de hele ronde gelijk. Kopen en verkopen veranderen alleen hoeveel er te koop is. | Elke krat die je koopt, maakt het aanbod kleiner (1/(12 × diepte)) en de prijs hoger. Verkopen doet het omgekeerde. Een volle Kruimel (40 kratten) maakt een goed zo 9 tot 34% duurder. (bewust) | Zoals het origineel: de prijs per krat blijft de hele week gelijk. | anders | MARKET.md, `quote`, `supplyStep` |
| Hype en staking | Bestaat niet. | Een hype maakt één goed 3 weken duurder op alle planeten (eerst +35%, daarna minder). Een staking maakt de prijzen op één planeet 2 weken 20% hoger en halveert wat er te koop is. | Ook, en daarnaast "tekort" en "overschot" van één goed op één planeet. | nieuw | — (nieuw), `eventMult`, `genEvents`, `computeAvail` |

### Aanbod en voorraad

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Aanbod bij de start | Elk aanbod (0 tot 100) is bij de start toeval. | Elke planeet heeft een vaste basis per goed ("Hier maken ze frieten"). Het spel start op die basis. | — | anders | ECONOMY.md, `newGame` |
| Aanbod elke week | Het aanbod gaat 0 tot 20 punten omhoog of omlaag, tussen 0 en 100. | Ook 0 tot 20 punten, maar met een kleine trek (10%) terug naar de basis van de planeet, en altijd tussen 2 en 98. (bewust) | Het aanbod gaat elke week 30% terug naar de basis, met een klein beetje toeval. | anders | ECONOMY.md, `updateSupply` |
| Hoeveel er te koop is | Een worp tussen 20% en 100% van het aanbod, dus hoogstens 100 ton. De kans op een lege markt is 1 − aanbod/131. | Dezelfde worp en dezelfde kans op een lege markt, maar vermenigvuldigd met de diepte van het goed: hoogstens 40 tot 140 kratten (100 tot 350 ton). | Vast: diepte × aanbod. Geen toeval en nooit een lege markt. | anders | ECONOMY.md, `computeAvail` |
| Reclame voor goederen | Het budget gedeeld door 50 gaat naar een teller van de bestemming. Extra aanbod = een worp tussen 20% en 100% van teller × aanbod/100. | Wat er op je bestemming te koop is, wordt vermenigvuldigd met 1 + 0,8 × (1 − e^(−budget/(6 × laadruim))). Dat is hoogstens 80% meer. | — | anders | ECONOMY.md, OPERATIONS.md, `goodsAdsMult`, `computeAvail` |
| Grote schepen maken meer aanbod | Bij vertrek telt het laadruim boven 100 ton mee in de teller van je bestemming. Een concurrent telt ton/4 − 100 mee. Zo komt er meer te koop, ook zonder reclame. | Ontbreekt: de grootte van een schip verandert niets aan wat er te koop is. | — | ontbreekt | ECONOMY.md, `computeAvail` |
| Brand in de opslag (slecht nieuws −3) | Brand op een willekeurige planeet met een opslag. | De brand kiest alleen uit planeten waar iets in je opslag ligt. (schatting) | Geen opslag. | anders | EVENTS.md, `storeFire` |

### Beurs

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Wanneer je mag beleggen | De beurs is open. Alleen de Tutorial opent de functies één voor één, met de beurs als laatste. | De beurs is dicht tot je je schuld bij Flitskrediet (Mr. Zinn) helemaal hebt afgelost. Daarna blijft ze open. (bewust) | Geen beurs. | anders | GAME_MECHANICS.md, `debtPaid`, `buyShares` |
| Soort beursnieuws | Vier verhalen (1000 tot 1003): koers omhoog, koers omlaag en twee keer over de trend. Hoe vaak elk komt, staat niet in de docs. | Elk van de vier verhalen komt even vaak. (schatting) | Geen beursnieuws. | anders | ECONOMY.md, `genEvents` |

### Planeetdiensten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Planeten en diensten | Een spel kiest 7 van 14 planeten. Elke planeet heeft haar eigen dienst. | 7 vaste planeten met een eigen naam en eigen goederen. Elk spel krijgen ze 7 van 16 diensten: de 14 van het origineel en 2 nieuwe. Grindel heeft altijd ook de scheepswerf. (bewust) | Vaste diensten: prijstip (Frituria), reclame (Velora), goedkopere verzekering (Kaskado), werf (Grindel) en goedkope brandstof (Nordra). | anders | GAME_MECHANICS.md, `newGame`, `specialsOf` |
| Prijstip van de frituuruitbater | Bestaat niet. | Een dienst die het grootste prijsverschil van dit moment toont: welk goed van hier je waar duurder verkoopt. | Altijd op Frituria. | nieuw | — (nieuw), `fryTipBox` |
| Reclamebureau | Bestaat niet. | Reclame die je op deze planeet koopt, werkt 50% beter, voor passagiers en voor goederen. | Altijd op Velora. | nieuw | — (nieuw), `paxAds`, `goodsAdsMult` |
| Belastingkantoor (Vexx) | Tarieven veranderen of je belastingschuld valt weg. Vaak is het alleen een bericht. Welke worp wat doet, staat niet in de docs. | Worp 1 tot 20: je schuld valt weg. 21 tot 35: één tarief 1 punt lager. 36 tot 45: 1 punt hoger. De rest is alleen een bericht. (schatting) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `vexxVisit` |
| Motorwerkplaats (Pyke) | Betalen gaat meestal via subtract_cash: cash, dan spaargeld, dan een lening. | Je betaalt de motor alleen met je geld. (bewust) | Geen motorwerkplaats. | anders | PLANET_SPECIALS.md, `buyEngine` |
| Geluksbeeld (Mira) | Een goede uitkomst zet je geluk op 60 tot 85, een slechte op 15. Hoe vaak het slecht uitvalt, staat niet in de docs. | 25% kans op slecht. Anders wordt je geluk 60, 65, 70, 75, 80 of 85. Op makkelijk en normaal zakt het geluk niet onder 45 of 35. (bewust) (schatting) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `miraVisit` |
| Bankkantoor (Stye) | Een worp van 1 tot 31. Welke worpen de spaarrente rond 2% laten schuiven, staat niet in de docs. | Worp 9 en 25 laten de spaarrente schuiven. De andere worpen werken zoals in het origineel. (schatting) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `styeVisit` |
| Bemanningsbureau (Loro) | Kosten voor de bemanning, loon −100 als het boven 1.000 ligt, of je loonschuld valt weg. Soms vult het je tank. Welke worp wat doet, staat niet in de docs. | Worp 1 tot 30: loonschuld weg. 31 tot 55: loon −100 kubar. 56 tot 80: kosten van 100 tot 400 kubar per persoon. De rest is een bericht. Het loon zakt alleen als het boven het startloon ligt. (bewust) (schatting) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `loroVisit` |
| Verzekeraar (Frac) | Het bereik of de premie verandert, of je krijgt of betaalt random × laadruim × 4. Welke worp wat doet, staat niet in de docs. | Nieuwsworp 1 tot 20: bereik −5. 21 tot 30: bereik +5. 31 tot 50: de laagste premie van de week. 51 tot 65: geld erbij. 66 tot 75: geld eraf. De rest is een bericht. (schatting) | Op Kaskado is de premie altijd 30% lager. | anders | PLANET_SPECIALS.md, `fracVisit`, `premium` |
| Casino (Tilo) | Een gewonnen pot krijg je pas als je stopt. Een mislukte worp betaalt niets uit. | De pot staat meteen in je geld. Vertrek je zonder te stoppen, dan hou je hem. Verlies je hem bij een volgende worp, dan betaal je hem terug (cash, spaargeld, lening). (bewust) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `casinoBet`, `casinoAgain` |
| Groothandel (Queg) | Het goed is klasse beurt % 3 en nummer random % 6, uit klassen van 6. | Klasse week % 3 en nummer random % 4, uit klassen van 4 goederen. (bewust) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `bulkPrep` |
| Sleutelaars (Xeen) | De prijs van een verbetering staat niet in de docs. | random × nieuwsworp × 6 kubar, zoals bij de motorwerkplaats. (schatting) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `upgradeOffer` |
| Persbureau (Hork) | Sommige verhalen brengen 25 tot 75 × je tonnage op of kosten dat. Welke worp wat doet, staat niet in de docs. | Worp 1 tot 30: geld erbij. 31 tot 50: geld eraf. De rest is alleen een verhaal. (schatting) | Niet in Kadet. | anders | PLANET_SPECIALS.md, `horkVisit` |
| Beursanalist (Bass) | Beschrijft de trend van elke beurs. Soms geeft hij alleen een bericht. | Toont altijd de trend van elke beurs, met de kans op stijgen in procent. Je hoeft er niet voor langs te gaan. | Niet in Kadet. | anders | PLANET_SPECIALS.md, `newsBox`, `stockTrendText` |
| Brandstofdepot (Nosh) | Vult je tank in één keer, met 10,5 tot 60% korting. Dicht als de nieuwsworp deelbaar is door 5, of als je tank al vol is. | 10,5 tot 60% korting op de literprijs, 1 keer op 5 dicht. Je tankt zoveel je wilt, met je geld. | Nordra heeft altijd de goedkoopste brandstof (75% van de gewone prijs). | anders | PLANET_SPECIALS.md, `rollFuelDeal`, `fuelPriceAt` |

### Bank en krediet

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Kredietlimiet en failliet in Kadet | Een vaste limiet van 100.000 kubar. Boven de limiet kun je niet vertrekken. Failliet gaan kies je zelf. | Zoals het origineel. | Limiet = 80% van je nettowaarde, minstens € 60.000. Is je lening na de rente hoger dan de limiet, dan ben je meteen failliet. (bewust) | anders | FINANCE.md, `creditLimit`, `endWeek` |

### Loon en heffingen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Beginloon | Het loon per bemanningslid staat niet in de docs. | 500 kubar (€ 300) per persoon per week. De Kruimel (4 personen) kost € 1.200 per week. (schatting) | — | anders | FINANCE.md, `wage` |
| Loon en brandstof betalen in Kadet | Loon komt bij je loonschuld; je betaalt het zelf met cash. Na 5 lonen kan de bemanning staken. Brandstof koop je zelf. | Zoals het origineel. | Loon en brandstof gaan vanzelf bij vertrek. Te weinig geld? Dan komt het tekort op je lening. Geen staking en geen heffingen. | anders | FINANCE.md, OPERATIONS.md, `departRest` |
| Loon na goed nieuws 40 | Het loon zakt met 100 per persoon. Een ondergrens staat niet in de docs. | Het loon zakt niet onder 100 kubar per persoon. Ligt het al zo laag, dan komt het aanbod niet. (schatting) | Niet in Kadet. | anders | EVENTS.md, `GOOD_SCAN` |
| Belastinginspecteur (slecht nieuws −2) | Je betaalt een belasting, of je zegt nee en ze komt bij je belastingschuld. Het bedrag staat niet in de docs. | Het bedrag is Q: 25 tot 75 × de tonnage van je schip, in kubar. (schatting) | Niet in Kadet. | anders | EVENTS.md, `BAD_SCAN` |

### Passagiers, reclame, brandstof en verzekering

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Wanneer je ticketgeld krijgt | Bij vertrek bepaalt het spel hoeveel passagiers er zijn. Op de volgende planeet haal je ze zelf op en dan krijg je het geld, één keer per halte. Bij de start heb je al passagiers. | Het geld en de belasting erop komen meteen bij vertrek, vanzelf. Bij de start zijn er geen passagiers. | — | anders | OPERATIONS.md, `departRest`, `drawPax` |
| Aantal plaatsen | Het aantal passagiers uit de tabel van je schip, bv. 8. | 8 passagiers = 6 plaatsen. De vraag en het maximum zijn dus 25% kleiner, en daarmee ook het ticketgeld tegenover de handel. | Plaatsen volgen de scheepsklasse: voor het type Kruimel van 6 tot 50. | anders | SHIPS_AND_AUCTIONS.md, OPERATIONS.md, `shipStats`, `kadetShip` |
| Reclamebudget | Je stelt een budget in per campagne (passagiers en goederen). | Vier vaste keuzes per campagne: geen, 1, 2 of 4 keer 60 × (aantal uitbreidingen + 1) euro. (onzeker) | — | anders | OPERATIONS.md, `paxBox`, `setAds` |
| Brandstofprijs | Elke ronde per planeet tussen het bereik en 10 × het bereik. Het bereik bij de start staat niet in de docs. | Bereik bij de start: 5 kubar per eenheid (3 liter). Dat is € 1 tot € 10 per liter. (schatting) | Een vaste prijs per planeet: € 5,50 × een planeetfactor (0,75 tot 1,15), elke week ±8%. | anders | OPERATIONS.md, `rollNoise`, `fuelPriceAt` |
| Brandstofverbruik | Twee worpen: 1 tot een afstandsterm (met een XOR in plaats van kwadraten), plus 1 tot ton/100. | Afstand × verbruik × een toeval tussen 0,5 en 1,5. Het verbruik groeit met de tonnage: (1 + ton/400)/2 liter per 10 mln km. (schatting) | Een vast verbruik volgens de afstand. Je betaalt het vanzelf en je tank raakt nooit leeg. | anders | OPERATIONS.md, `fuelNeed`, `departRest`, `shipStats` |
| Verzekeringspremie | Elke ronde een worp tussen 1 en 1.000 × het bereik. | Elke week een worp tussen 10 en 200 × het bereik: gemiddeld ongeveer vijf keer goedkoper. (bewust) | Ook, en op Kaskado 30% lager. | anders | OPERATIONS.md, `rollNoise`, `premium` |
| Bereik van de verzekering bij de start | Het bereik bij de start staat niet in de docs. Per uitbreiding komt er 2 tot 10 bij, volgens je type. | 15 kubar bij de start. Per uitbreiding de stap van je type, zoals in het origineel. (schatting) | 15 kubar, en +6 per scheepsklasse. | anders | OPERATIONS.md, SHIPS_AND_AUCTIONS.md, `insRange` |
| Premie na goed nieuws 7 en slecht nieuws −4 | 7: de volgende premie is het bereik + 0 tot 1.000. −4: een premie aan de hoge kant; hoe hoog staat niet in de docs. | 7: 10 × het bereik + 0 tot 190 kubar, op de schaal van 10 tot 200 ×. −4: 150 tot 200 × het bereik. (bewust) (schatting) | Kadet kent alleen "premie": bereik +5, zonder vaste volgende premie. | anders | EVENTS.md, `GOOD_SCAN`, `BAD_SCAN` |

### Schepen, veilingen en faciliteiten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Een groter schip | Scheepsveiling vanaf beurt 3, met één speler 1 kans op 12 per beurt. Je biedt tegen de concurrenten. De winnaar betaalt zijn bod en krijgt +200 ton en de stappen van zijn type. | Geen veiling. De werf van Grindel krijgt vanaf week 3 met 1 kans op 12 per week een vrije plaats. Die blijft open tot je ze gebruikt, tegen een vaste prijs van 25.000 tot 75.000 kubar, alleen met je geld. (bewust) | Vier scheepsklassen (Kruimel tot Titaan) koop je op Grindel vanaf week 3. Je oude schip gaat in ruil voor 70% van zijn prijs. (bewust) | anders | SHIPS_AND_AUCTIONS.md, `rollYardDeal`, `buyExpansion`, `buyShip` |
| Snelheid | Reistijd = afstand × 5 / motor. | Snelheid = motor + 1 (motor 5 = snelheid 6), reistijd = afstand / snelheid. Een snelle motor geeft zo minder voorsprong: de Pijl is 2,7 keer zo snel als de Schildpad, in plaats van 3,5 keer. | Snelheid van de klasse (6 tot 9), plus de motor van je type − 5. | anders | TURNS.md, `shipStats`, `speed`, `endWeek` |
| Een faciliteit kopen | Een veiling: met één speler 1 kans op 4 als er geen scheepsveiling is. Jij en de concurrenten bieden. | Geen veiling. Elke 3 weken een aanbod op één planeet, 2 weken geldig, tegen 15 × de vergoeding. Je koopt het alleen op die planeet en met je geld. (schatting) | Geen faciliteiten. | anders | SHIPS_AND_AUCTIONS.md, `endWeek`, `buyFacility` |
| Soorten faciliteiten | Een soort van 1 tot 100, alleen voor de naam. Per planeet telt het spel hoeveel je er hebt; je kunt er meer hebben. | Drie soorten (tankstation, landingsplatform, ticketbalie). Hoogstens één van elke soort per planeet, voor alle bedrijven samen. | Geen faciliteiten. | anders | SHIPS_AND_AUCTIONS.md, `FAC_TYPES`, `endWeek` |
| Geld uit faciliteiten | Wie landt, betaalt de vergoeding aan elke andere eigenaar daar. Een eigenaar krijgt dat geld pas als hij zelf op die planeet landt. Betalen gaat via subtract_cash. | Elke week krijg je vanzelf (aantal concurrenten op die planeet + 1 tot 3) × de vergoeding. Land jij bij een faciliteit van een concurrent, dan gaat de vergoeding gewoon van je geld af. | Geen faciliteiten. | anders | SHIPS_AND_AUCTIONS.md, `endWeek` |

### Beurten, reizen en gebeurtenissen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Kaart | Vaste plaatsen op een kaart van 0 tot 21: (20,0), (14,6), (11,13), (8,3), (3,10), (21,11) en (0,1). | Een eigen kaart met eigen plaatsen. De afstand wordt afgerond. | — | anders | GAME_MECHANICS.md, TURNS.md, `dist` |
| Volgorde bij vertrek | Rente en loon, de gebeurtenissen, dan brandstof en staking, de redding, de controle, en als laatste uitvoerheffing en passagiers. | De gebeurtenissen, dan brandstof en staking, de redding, de controle, en als laatste uitvoerheffing en passagiers, zoals in het origineel. Rente en loon komen bij het begin van de nieuwe week, niet bij het vertrek. (bewust) | Passagiers, dan loon en brandstof (vanzelf), dan hoogstens één gebeurtenis. | anders | TURNS.md, `depart`, `departRest`, `endWeek` |
| Gebeurtenissen onderweg in Kadet | Een geordende reeks: elke gebeurtenis krijgt haar eigen kans. Er kan meer dan één gebeuren per vertrek. | Zoals het origineel. | Hoogstens één gebeurtenis, uit 8 eenvoudige. Na de geluksworp 75% kans op goed en 43% kans op slecht nieuws. Piraten en meteoren komen vóór de geluksworp; piraten nemen je hele lading. (bewust) | anders | EVENTS.md, `travelEvent` |
| Aanbiedingen die meteen gebeuren | Goed nieuws 7 tot 10, 27 en 30 zijn een aanbod: je zegt ja of nee. | Ze gebeuren meteen, zonder vraag. (bewust) | Niet in Kadet. | anders | EVENTS.md, `GOOD_SCAN` |
| Tip over de radio | Een tip naar een willekeurige andere planeet dan je bestemming. | Ook nooit een tip naar de planeet waar je nu bent. (bewust) | Niet in Kadet. | anders | EVENTS.md, `eventScan` |
| Exotic (goed nieuws 18 en 33) | Exotic is het duurste goed van het spel. | Kosmokoers heeft geen Exotic. Het duurste goed (elektrische steps) speelt die rol; bij 33 kost het 250 kubar per krat (100 per ton). | Niet in Kadet. | anders | EVENTS.md, `exotic` |
| Gevaren door piraten en meteoren (−10 en −11) | Gevaren die bij het nieuws en het weer horen. De kans staat niet in de docs. | Piraten bij je bestemming: 30% kans; dan een herstelling, je hele lading of allebei, elk met 1 kans op 3. Meteoren: 25% kans op een herstelling. (schatting) | Piraten (30%) nemen je hele lading, meteoren (25%) geven schade, allebei vóór de geluksworp. | anders | EVENTS.md, `BAD_SCAN`, `genEvents` |
| Zonnestorm | Bestaat niet. | Een zonnestorm bij een planeet maakt de reis erheen één week lang 50% duurder in brandstof. | Ook: de reis kost dan meer. | nieuw | — (nieuw), `fuelNeed`, `genEvents` |
| Prijsklassen bij wereldnieuws | Drie klassen van 6 goederen. | Drie klassen van 4 goederen, gesorteerd op basisprijs. | Geen wereldnieuws. | anders | EVENTS.md, `tierGoods` |
| Prijs bij wereldnieuws 1 tot 6, 15 en 16 | De bodem + 0 tot 3 kubar, of het plafond − 0 tot 3 kubar. | De prijs komt via het aanbod (98 of 2) heel dicht bij de bodem of het plafond, zonder de 0 tot 3 kubar toeval. (bewust) | Geen wereldnieuws. | anders | EVENTS.md, `worldActivate` |
| Aanbod na wereldnieuws | Het nieuws zet alleen de prijs en wat te koop is voor die ronde. Het aanbod zelf (comR) verandert niet. | Het aanbod zelf wordt 98 of 2. Dat blijft, en schuift daarna langzaam terug. | Geen wereldnieuws. | anders | ECONOMY.md, EVENTS.md, `worldActivate` |
| Brandstofprijs bij wereldnieuws 7 en 8 | Alle prijzen rond 10 × het nieuwe bereik (7) of rond het bereik (8). | Die week 9,5 tot 10 × het bereik, of 1 tot 1,5 × het bereik. (schatting) | Geen wereldnieuws. | anders | EVENTS.md, `worldActivate` |

### Concurrenten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Genoeg te koop om te kopen | Er moet meer dan ton/16 te koop zijn: een kwart van wat hij laadt. | Zoals het origineel. | Meer dan laadruim/16 kratten (Kruimel: 2,5): een lagere drempel, want de markten zijn kleiner. (bewust) | anders | OPPONENTS.md, `aiTrade` |
| Start van de inhaalregels | Na beurt 15: gratis inkoop en een vaste opbrengst. | Na week 15, of na de helft van het spel als dat eerder is. (bewust) | Geen inhaalregels. | anders | OPPONENTS.md, `catchWeek`, `aiTrade` |
| Wie hulp krijgt bij handelen | Na beurt 15 koopt wie niet rijker is dan jij gratis in. Wie armer is, krijgt een vaste opbrengst in plaats van de marktprijs. | De grens is 80% van jouw nettowaarde (onder nul: 20% dieper). Wie onder die lijn staat, krijgt de hulp. Wie erboven staat, betaalt met korting en verkoopt tegen de marktprijs. (bewust) | Altijd de volle prijs. | anders | OPPONENTS.md, `aiLine`, `aiTrade` |
| Plus of min per beurt | Vanaf beurt 3 elke beurt een worp, als jouw nettowaarde boven nul is of na beurt 20. Ook wie voorstaat, kan een meevaller krijgen. | Ook, maar wie op of boven de lijn staat, krijgt alleen tegenvallers, ook als jouw nettowaarde nog onder nul is. (bewust) | Niet in Kadet. | anders | AI_BALANCING.md, `aiLevel` |
| Extra kans voor bedrijf 5 en 6 bij een hoog doel | Op Beginner, bij een doel boven 20 miljoen kubar: 1 kans op 10 op +18 tot +30 × de basis. | Ontbreekt. Het zou alleen in vrij spel meetellen. | Niet in Kadet. | ontbreekt | AI_BALANCING.md, `aiLevel` |
| Beleggen | Vanaf beurt 15 kopen en verkopen ze aandelen. Hun nettowaarde = geld + aandelen. | Ze beleggen niet. Hun nettowaarde is alleen hun geld. (bewust) | Nettowaarde = geld + lading + 70% van de scheepsprijs. | ontbreekt | OPPONENTS.md, TURNS.md, `aiNetWorth` |
| Nieuws over concurrenten | 108 verhalen. Alleen sommige brengen geld op of kosten geld; 10 en 18 geven een snellere motor. De rest is alleen een bericht. | Elk verhaal verandert hun geld: oneven goed, even slecht. 10 en 18 geven een snellere motor. (bewust) | Geen nieuws over concurrenten. | anders | EVENTS.md, `aiNews` |
| Groter schip als ze niet achterlopen | Ook als hun schip niet kleiner is dan dat van de spelers: 1 kans op 10.000. | Nooit. | Een concurrent koopt de volgende klasse als hij 1,3 × de prijs heeft. | anders | OPPONENTS.md, `aiUpgrade` |
| Veilingen en faciliteiten | Ze bieden op schepen en faciliteiten, volgens hun nettowaarde. | Geen veilingen. Is een concurrent op de planeet van een aanbod, dan koopt hij de faciliteit met 35% kans als hij meer dan 2,5 × de prijs heeft. | Geen faciliteiten. | anders | SHIPS_AND_AUCTIONS.md, `endWeek` |
| Gebruiksvergoeding betalen | Concurrenten betalen de vergoeding als ze landen bij een faciliteit van een ander. | Ontbreekt: concurrenten betalen nooit een vergoeding. | Geen faciliteiten. | ontbreekt | SHIPS_AND_AUCTIONS.md, OPPONENTS.md, `endWeek` |

### Winnen, moeilijkheid en extra’s

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Einde van het spel | Er is geen laatste beurt. Wie als eerste meer dan 5 miljoen kubar heeft en minstens zo rijk is als de rijkste concurrent, wint. | Het spel duurt 10, 20 of 30 weken. Wie dan de hoogste nettowaarde heeft, wint. Daarna kun je vrij verder spelen met het doel van het origineel. (bewust) | Standaard 10 weken. | anders | TURNS.md, `endWeek`, `showEnd`, `startFree` |
| Moeilijkheid | Zes niveaus: Tutorial, Novice, Beginner, Intermediate, Expert en Master. | Drie niveaus: makkelijk (Tutorial), normaal (Novice) en moeilijk (Beginner). Intermediate, Expert en Master ontbreken. | Het niveau verandert de prijsbodem, het geluk en hoeveel de concurrenten laden. Iedereen start met € 30.000, zonder schuld. | ontbreekt | GAME_MECHANICS.md, `newGame`, `orig` |
| Tutorial | De Tutorial opent de functies één voor één, in 17 stappen. | Ontbreekt. Een coach geeft in de eerste 3 weken korte stappen, en er staan tips bij de tabbladen. | Een coach met 3 stappen. | ontbreekt | GAME_MECHANICS.md, `coachStep` |
| Aantal spelers | 1 tot 6 menselijke spelers. | Eén speler. | — | ontbreekt | GAME_MECHANICS.md, `newGame` |
| Weekvragen over economie | Bestaat niet. | Na elke reis een vraag over economie, bv. over winst, rente of heffingen. Een fout antwoord komt later terug. Het antwoord verandert niets aan het spel. | Ook, maar zonder procenten en zonder beurs. | nieuw | — (nieuw), `showQuestion`, `nextQuestion` |
| Mijlpalen | Bestaat niet. | Mijlpalen zoals "je eerste verkoop met winst" en "een lening helemaal terugbetaald". | — | nieuw | — (nieuw), `milestone` |
| Kadet-versie | Bestaat niet. | Naast Kapitein is er Kadet: een eenvoudige versie voor het 5e en 6e leerjaar. | Geen beurs, Flitskrediet, heffingen, opslag, faciliteiten of wereldnieuws. Vijf vaste diensten. Concurrenten zonder inhaalregels. De nettowaarde telt lading en schip mee, min het loon dat je nog moet betalen. | nieuw | — (nieuw), `kadet`, `applyMode` |

## Opmerkingen in de code die niet kloppen met de docs

De blinde audit vond deze vijf opmerkingen in commit 5f78ed3. Ze zijn daarna allemaal verbeterd. Bij elk punt staat hoe.

- **De drempel van de concurrenten** (opmerking boven `aiTrade`, rond regel 1124): "er moet meer dan laadruim / 16 kratten te koop zijn", onder "Zoals in het origineel (OPPONENTS)". OPPONENTS.md zegt: meer dan `shipTons/16`, in ton. Het laadruim van een concurrent is `shipTons/4`, dus de drempel van het origineel is laadruim/4, niet laadruim/16. De code volgt de (foute) opmerking: de drempel ligt 4 keer te laag. **Verbeterd** (41344ca, c119437): in Kapitein koopt een concurrent nu alleen als er meer dan ton/16 te koop is. Kadet houdt bewust de lagere drempel.
- **De volgorde bij vertrek** (opmerking in `depart`, rond regel 1957): "Kapitein, zoals in het origineel (TURNS): eerst de gebeurtenissen onderweg, dan de staking, de controle, de heffing, de passagiers en de brandstof." Volgens TURNS.md verbruik je de brandstof in fase 3, samen met de staking, vóór de redding (fase 4 en 5), de controle (fase 6) en de heffing en de passagiers (fase 7). De brandstof komt dus niet als laatste. Ook rente en loon horen in het origineel bij het begin van het vertrek (fase 1), niet bij de aankomst. **Verbeterd** (952b7e3): eerst brandstof en staking, dan de sleepboot, de controle, de heffing en de passagiers. Rente en loon blijven bewust bij het begin van de week; de opmerking zegt dat nu.
- **De waarde V bij een lege lading** (opmerking boven `eventV`, rond regel 2143): "Is je laadruim leeg, dan 300 kubar per ton laadruim (EVENTS)." EVENTS.md zegt: als de aankoopwaarde 0 is, dan `cargoTons*300`. Volgens MARKET.md is `cargoTons` de lading aan boord, niet de grootte van het ruim. Bij een lege lading is V in het origineel dus 0, niet 300 kubar per ton laadruim. **Verbeterd** (22f4710): V is nu lading in ton × 300, dus 0 bij een leeg laadruim.
- **Hoe vaak je schip groeit** (opmerking boven `rollYardDeal`, rond regel 1459): "Zo groeit je schip even vaak als in het origineel." In het origineel is een scheepsveiling 1 kans op 12, maar je moet die veiling ook winnen. De concurrenten bieden 5.000 tot 200.000 kubar (met 1 kans op 6 het dubbele), en wie een kleiner schip heeft dan jij probeert jouw bod te overtreffen (SHIPS_AND_AUCTIONS.md). In Kosmokoers is elke vrije plaats voor jou, en ze blijft open tot je ze gebruikt. Je schip kan dus vaker groeien dan in het origineel. Hoeveel vaker, kan ik uit de docs niet afleiden (onzeker). **Verbeterd** (78852c5): de opmerking zegt nu dat je schip wat vaker groeit dan in het origineel.
- **De geldgroei op Beginner** (opmerking boven `aiGrowth`, regel 1005): "Beginner vanaf week 50: wie voorstaat, krijgt hoogstens 100.000 kubar." Volgens AI_BALANCING.md vervangt de regel voor wie voorstaat alleen de vermenigvuldiging onder de grens van 5 miljoen. Op of boven die grens krijgt een concurrent +150.000 kubar, ook als hij voorstaat. De code doet dat juist; de opmerking is te ruim. **Verbeterd** (78852c5): de opmerking noemt nu ook de 150.000 kubar boven de grens.

## Wat wel gelijk is

Op kleine afrondingen na (Kosmokoers rondt soms af waar het origineel naar beneden afrondt) werken deze regels in Kapitein zoals in de docs:

- **Start per niveau** (voor de drie niveaus die er zijn): startgeld 50.000, 25.000 of 0 kubar; schuld bij Flitskrediet (Mr. Zinn) 100.000, 110.000 of 120.000 kubar; startgeld van de concurrenten −50.000, −85.000 of −120.000 kubar; iQ 50, 75 of 100; geluk bij de start 85, 75 of 65; prijsbodem d = 0, 0 of 1.
- **Prijsformule**: de prijs ligt lineair tussen bodem en plafond volgens het aanbod, zonder toeval, met een bodem van (d + 1)/8 van het plafond. De kans op een lege markt is ongeveer aanbod/131, ook bij de start. Kopen haalt kratten weg, verkopen zet ze terug.
- **Schepen**: twaalf types met dezelfde motor, tank, laadruim, passagiers en bemanning als in het origineel, en dezelfde stappen per uitbreiding (ook het verzekeringsbereik). Elk schip start op 400 ton met een volle tank; een uitbreiding geeft +200 ton. Goed nieuws 2 geeft dezelfde uitbreiding en +25.000 kubar krediet.
- **Bank en Flitskrediet**: 5% leenrente, 4% bij Flitskrediet, 1% spaarrente, hoogstens 100.000 kubar spaarrente per week; limieten 100.000 en 200.000 kubar. Bij Flitskrediet kun je alleen terugbetalen. Boven een limiet kun je niet vertrekken, precies op de limiet wel. Failliet gaan kies je zelf. Betalen via subtract_cash gaat eerst van je geld, dan van je spaargeld en dan op je lening.
- **Heffingen en loon**: 15% belasting op ticketgeld, 2% uitvoer en 3% invoer, met dezelfde grenzen bij nieuws. Invoerheffing alleen als je al een belastingschuld hebt. Belasting en loon betaal je in één keer met cash. Controle vanaf 35 × de tonnage, 1 kans op 3, je betaalt 3 keer je schuld, vóór de uitvoerheffing. Staking vanaf 5 lonen, 1 kans op 3, +500 kubar per persoon; een waarschuwing vanaf 4 lonen.
- **Beurs**: startkoers 1.700 − 100 × planeet, trend 50; elke week 1 tot 10%; omhoog als een worp van 1 tot 95 niet boven de trend komt; dezelfde trendregels; onder 250 kubar een stap van 50 tot 75 en trend 1; bij 0 een krach en de week erna een herstart op 1.000. Per aankoop 1% van geld en spaargeld of 10.000 kubar; 1% commissie; één aankoop per week; alleen op je eigen planeet. Beursnieuws vanaf week 4 met 15% kans: 25,25 tot 50% sprong en trend 50 (alleen boven 250 kubar), of trend 0 of 100.
- **Passagiers**: vraag = toeval tot je aantal plaatsen + een reclameworp (budget/125); dezelfde strafschijven tot 10.000 kubar; boven 10.000 kubar niemand; ticket minstens 100 kubar; de afstand speelt geen rol. Reclame vervangt de vorige campagne en vervalt na de reis.
- **Opslag**: 50 ton per planeet, gratis, zonder invloed op geld of markt, met een gemengde aankoopprijs. De opslag telt niet mee in je nettowaarde. Goed nieuws 3 en 16 maken ze groter.
- **Brandstof en verzekering**: de brandstofprijs wordt elke week per planeet geloot tussen het bereik en 10 × het bereik; tanken kan alleen met cash. Raak je onder nul, dan haalt een sleepboot je op voor tank × bereik × 10 + 10.000 kubar, met een volle tank en +1 vertraging. De verzekering is geen schild tegen alles: een staking, een controle, de sleepboot, een hogere rente en een vertraging krijg je ook als je verzekerd bent.
- **Gebeurtenissen onderweg (Kapitein)**: vanaf week 4; eerst 1 kans op 40 op een tip (geluk 85 of 15); dan de geluksworp; daarna de geordende reeksen van het origineel met dezelfde nummers, dezelfde volgorde en dezelfde kansen (1 op 10, 1 op 40, 1 op 35, 1 op 8). Na een aanbod gaat de reeks verder. Het geluk schuift zoals in het origineel, met de ondergrens 45 en 35 op makkelijk en normaal. Bedragen zijn Q = 25 tot 75 × de tonnage; V is wat je lading kostte, of anders je lading in ton × 300 (0 bij een leeg laadruim). Een gevaar geeft +1 vertraging, −18 verdubbelt en 43 halveert; de vertraging beslist wie eerst aankomt.
- **Wereldnieuws**: na week 4 een worp van 1 tot 20, voor de planeet week % 7; de tarieven 1 punt hoger of lager binnen dezelfde grenzen; het brandstofbereik × 1,2 of × 0,8 (alleen vanaf 15).
- **Planeetdiensten**: één actie per bezoek. Bankkantoor (Stye), Flitskrediet (Zile), waarzegster (Ooom), de kansen van het casino (Tilo), hoeveelheid en prijs van de groothandel (Queg), 2 op 3 en de soort bij de sleutelaars (Xeen), 3 op 4 en de prijs bij de motorwerkplaats (Pyke) en de bedragen van pers (Hork) en verzekeraar (Frac) volgen de docs.
- **Concurrenten**: zes bedrijven, elk op 400 ton op een eigen planeet, met motoren 5, 5, 5, 4, 5 en 6. Ze verkopen eerst, kiezen het goed met de grootste marge tot het plafond (prijs onder 90% van het plafond, en meer dan ton/16 te koop), laden laadruim × iQ/100, zonder geldcontrole, en vliegen naar de planeet met het laagste aanbod (bij gelijk aanbod de laatste). Dezelfde kortingen, dezelfde vaste opbrengst (rate × ton/4 × een worp per bedrijf), dezelfde geldgroei en dezelfde tabellen voor plus of min (voor de drie niveaus). Motor op Pyke 3 op 4 en op Xeen 1 op 6 (5.000 tot 25.000 kubar); een groter schip na week 4 (25.000 tot 75.000 kubar) met dezelfde kansen. Nieuws over concurrenten na week 4 met dezelfde bedragen. Wie even snel is als jij: een muntworp beslist wie eerst handelt.
- **Nettowaarde en winnen**: in Kapitein geld + spaargeld + aandelen − lening − Flitskrediet; schip, lading, opslag en faciliteiten tellen niet mee. In vrij spel wint wie als eerste meer dan 5 miljoen kubar heeft en minstens zo rijk is als de rijkste concurrent; anders wint een concurrent boven het doel. Het doel stijgt daarna naar 10 miljoen, dan per 10 miljoen, per 100 miljoen en per miljard, tot 10 miljard.
