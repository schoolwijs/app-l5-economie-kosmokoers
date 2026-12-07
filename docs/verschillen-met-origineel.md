# Kosmokoers tegenover het origineel

Dit verslag vergelijkt de spelregels van Kosmokoers met die van het originele spel Gazillionaire. Ik gebruikte maar twee bronnen. De eerste is de code van Kosmokoers in `index.html`. De tweede is de documentatie van het origineel: de `.md`-bestanden in `gaz-docs/`. Die documentatie beschrijft de Steam-versie van Gazillionaire, niet de oude versie op cd-rom. De zelftests en testspelers onderaan `index.html` gebruikte ik alleen als bewijs voor hoe een regel in de code werkt. Ze zijn zelf geen spelregels. Kosmokoers heeft twee versies: Kapitein (alles) en Kadet (eenvoudig). De kolom Kosmokoers gaat over Kapitein. De kolom Kadet vermeldt alleen wat Kadet anders doet; een streepje (—) betekent: zoals Kapitein.

Stand: branch `dichter-bij-origineel` (commit ead651e). Bedragen in het origineel zijn in kubar; Kosmokoers rekent 1 kubar = € 0,60 (`KUBAR = 0.6`; `kub()` vermenigvuldigt met 0,6 en rondt af op een hele euro).

Er zijn 69 verschillen: 35 regels werken anders, 26 dingen uit het origineel ontbreken en 8 dingen zijn nieuw.

| Onderdeel | Anders | Ontbreekt | Nieuw |
|---|---:|---:|---:|
| Markt en prijzen | 2 | 0 | 2 |
| Aanbod en voorraad | 3 | 2 | 0 |
| Beurs | 1 | 1 | 0 |
| Planeetdiensten | 4 | 10 | 2 |
| Bank en krediet | 3 | 2 | 0 |
| Loon en heffingen | 3 | 1 | 0 |
| Passagiers, reclame, brandstof en verzekering | 5 | 1 | 1 |
| Schepen, veilingen en faciliteiten | 4 | 1 | 0 |
| Beurten, reizen en gebeurtenissen | 4 | 3 | 0 |
| Concurrenten | 4 | 2 | 0 |
| Winnen, moeilijkheid en extra’s | 2 | 3 | 3 |

## De zes verschillen die het spel het meest veranderen

- **Je wint na een vast aantal weken.** In het origineel wint wie als eerste meer dan 5 miljoen kubar nettowaarde heeft. In Kosmokoers duurt een spel 10, 20 of 30 weken, en wie dan de hoogste nettowaarde heeft, wint. De regel van het origineel geldt pas in vrij spel, na de laatste week.
- **De prijs beweegt als je handelt (Kapitein).** In het origineel blijft de prijs de hele ronde gelijk, hoeveel je ook koopt of verkoopt. In Kapitein maakt elke krat die je koopt het goed duurder, en elke krat die je verkoopt goedkoper. Een grote partij levert dus minder winst per krat op, en het lagere aanbod blijft ook de week erna.
- **Concurrenten krijgen minder vaak hulp, maar wel vroeger.** In het origineel krijgt elke concurrent die achter je staat na ronde 15 gratis lading, een vast verkoopbedrag en betere kansen. In Kosmokoers krijgt alleen wie onder 80% van jouw nettowaarde zakt die hulp. Wie dicht bij je staat, krijgt alleen tegenvallers, en in een kort spel start de hulp al na de helft.
- **Een groter schip koop je op de werf, en het is veel groter.** In het origineel kies je bij de start uit 12 schepen en groei je via een veiling: +200 ton met kleine stappen. In Kosmokoers start iedereen met de Kruimel en koop je vanaf week 3 de volgende klasse op Grindel, voor een vaste prijs. Elke klasse heeft ongeveer het dubbele laadruim en de dubbele plaatsen.
- **Veel minder gebeurtenissen onderweg.** In het origineel test het spel een lange reeks gebeurtenissen: aanbiedingen, gokjes, sabotage en andere routes, soms meer dan één per vertrek. Kosmokoers heeft 9 goede en 11 slechte gebeurtenissen en hoogstens één per reis. Bijna alle keuzes onderweg (ja of nee) ontbreken.
- **Tien van de veertien planeetdiensten ontbreken.** Het origineel kiest elk spel 7 van 14 planeten, elk met een eigen dienst, zoals een casino, een bank met betere voorwaarden of goedkope bulklading. Kosmokoers heeft altijd dezelfde 7 planeten. Vier diensten lijken op het origineel, drie zijn nieuw.

## Alle verschillen

Elke rij noemt waar het staat: het docs-bestand van het origineel en de functie in `index.html`.

### Markt en prijzen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Goederen en prijsschaal | 18 goederen in 3 rijen van 6. Plafond = 40 × k kubar (k = 1 tot 18), bodem = (d + 1) × 5 × k. | 12 eigen goederen, elk met een basisprijs. Plafond = 1,75 × de basisprijs, bodem = (d + 1)/8 van het plafond. Prijzen in euro per krat. | 6 goederen. | anders | GAME_MECHANICS.md, ECONOMY.md, `ALL_GOODS`, `priceTop`, `priceFloor` |
| Prijs tijdens je bezoek | Kopen en verkopen veranderen de prijs niet. Alleen wat te koop is, verandert. | Elke krat maakt het aanbod 1/(12 × diepte) kleiner (kopen) of groter (verkopen). Kopen maakt dus duurder, verkopen goedkoper. Het nieuwe aanbod blijft ook de week erna (bewust). | Zoals het origineel: de prijs blijft de hele week gelijk. | anders | MARKET.md, `quote`, `supplyStep`, `buy`, `sell` |
| Hype | Bestaat niet. | Nieuws "hype": één goed wordt 3 weken lang op alle planeten duurder: +35%, dan +23%, dan +12%. | — | nieuw | — (nieuw), `genEvents`, `eventMult` |
| Staking in de haven | Bestaat niet. | Twee weken lang op één planeet: alle prijzen +20% en de helft minder te koop. | — | nieuw | — (nieuw), `eventMult`, `computeAvail` |

### Aanbod en voorraad

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Aanbod bij de start | Elk aanbodcijfer (0 tot 100) is bij de start toeval. | Een vaste tabel: elke planeet "maakt" een paar goederen en heeft daar veel aanbod. | — | anders | ECONOMY.md, `ALL_SUPPLY0`, `newGame` |
| Aanbod per week | Elke ronde 0 tot 20 punten omhoog of omlaag, verder niets. | Ook 0 tot 20 punten, plus elke week 10% terug naar de vaste tabel (bewust). | Elke week 30% terug naar de tabel, plus hoogstens 4 punten toeval. | anders | ECONOMY.md, `updateSupply` |
| Hoeveel er te koop is | Tussen 0,2 × R en R ton (R = aanbod, dus hoogstens 100 ton), voor elk goed even veel. Kans op iets te koop: hoogstens R/131. | Dezelfde kans op iets te koop (aanbod/1,31). Maar de hoeveelheid hangt ook af van het goed: diepte (40 tot 140 kratten) × aanbod × 0,2 tot 1. | Geen toeval: diepte × aanbod. Een goed is nooit door toeval uitverkocht. | anders | ECONOMY.md, `computeAvail` |
| Grote schepen brengen aanbod mee | Een concurrent voegt floor(ton/4 − 100) toe aan het aanbod op zijn bestemming. Jij voegt je laadruim boven 100 ton toe. | Ontbreekt. De grootte van een schip speelt geen rol voor wat er te koop is. | — | ontbreekt | ECONOMY.md, `computeAvail` |
| Opslagplaats | Op elke planeet een opslag van 50 ton voor je lading. Goed nieuws 3 en 16 maakt ze groter. Brand (slecht nieuws −3) kan ze leegmaken. | Ontbreekt. Je lading zit altijd in je schip. | — | ontbreekt | OPERATIONS.md, EVENTS.md, — (geen functie) |

### Beurs

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Wanneer je aandelen mag kopen | Altijd. Alleen in de Tutorial gaat de beurs pas als laatste functie open. | Pas als je Flitskrediet (de schuld bij "Mr. Zinn") helemaal hebt afgelost. Daarna blijft de beurs open (bewust). | Geen beurs. | anders | GAME_MECHANICS.md, `debtPaid`, `buyShares` |
| Trendverhalen | Beursnieuws 1002 en 1003 zet de trend van een beurs op 0 of 100. | Ontbreekt. Er is alleen nieuws dat de koers 25 tot 50% laat stijgen of dalen. | Geen beurs. | ontbreekt | ECONOMY.md, `genEvents`, `activateEvents` |

### Planeetdiensten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Welke planeten | Elk spel kiest 7 van 14 planeten. Elke planeet heeft een eigen dienst. | Altijd dezelfde 7 planeten. 4 diensten lijken op het origineel (Pyke, Frac, Nosh, Bass), 3 zijn nieuw (prijstip, reclame, scheepswerf). | Pixelon (motor) en Mellow (beurstrend) hebben geen dienst. | anders | GAME_MECHANICS.md, `PLANETS` |
| Pyke wordt Pixelon: motor | Bij 3 op 4 bezoeken een motor +1 te koop. Je betaalt met cash, dan spaargeld, dan een lening. | Zelfde kans en prijs, maar je betaalt alleen met cash (bewust). | Geen motor te koop. | anders | PLANET_SPECIALS.md, `rollMotorDeal`, `buyEngine` |
| Frac wordt Kaskado: verzekering | Frac verandert het verzekeringsbereik of de premie, of geeft of kost geld (toeval × laadruim × 4). | Op Kaskado is de premie altijd 30% lager (de code noemt dit nieuw). | — | anders | PLANET_SPECIALS.md, `premium` |
| Nosh wordt Nordra: brandstof | Eén keer per bezoek een volle tank met 10,5 tot 60% korting. Dicht als het nieuwscijfer deelbaar is door 5. | Zelfde korting en 1 kans op 5 dat het depot dicht is. Maar de korting geldt per liter zolang je er bent, en je tankt zoveel je wilt. | Geen korting: Nordra heeft gewoon de goedkoopste vaste prijs. | anders | PLANET_SPECIALS.md, `rollFuelDeal`, `fuelPriceAt` |
| Xeen: onderdelen | Bij 2 op 3 bezoeken een upgrade te koop: motor +1, laadruim +10, 1 plaats meer of tank +5. | Ontbreekt. Op Grindel koop je een heel schip (zie Schepen). Grindel telt wel als Xeen voor de motor van concurrenten. | — | ontbreekt | PLANET_SPECIALS.md, `aiUpgrade` |
| Vexx: heffingen | Tarieven gaan omhoog of omlaag, of je belastingschuld wordt geschrapt. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Mira: geluk | Zet je geluk hoger (60 tot 85) of laag (15). | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Stye: bank | Kredietlimiet +50.000 of +75.000 kubar, een andere rente, of een deel van je lening kwijtgescholden. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Loro: bemanning | Kosten voor de bemanning, loon −100 (als het boven 1.000 ligt), achterstallig loon geschrapt, of een volle tank. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Zile: Zinn-krediet | Andere Zinn-rente of Zinn-limiet, een deel van de schuld kwijt, of een voorschot met een hogere limiet. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Tilo: casino | Inzet tot 5% van je cash. Daarna dubbel of niets, met steeds kleinere kansen. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Queg: bulklading | Een goedkope partij van één goed (minstens half je laadruim), naast de gewone markt. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Ooom: waarzegger | Een betaalde lezing van je geluk. Soms een prijs van 5 tot 25 × wat je betaalde. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Hork: publiciteit | Verhalen die soms 25 tot 75 × je tonnage opleveren of kosten. | Ontbreekt. | — | ontbreekt | PLANET_SPECIALS.md, — (geen functie) |
| Frituria: prijstip | Bestaat niet. | De frituuruitbater noemt gratis het grootste prijsverschil tussen hier en een andere planeet. | Zelfde, op het tabblad Markt. | nieuw | — (nieuw), `fryTipBox` |
| Velora: reclame | Bestaat niet. | Reclame die je op Velora koopt, werkt beter: voor passagiers 50% meer (de code noemt dit nieuw). | — | nieuw | — (nieuw), `paxAds`, `goodsAdsMult` |

### Bank en krediet

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Kredietlimiet | Een vaste limiet van 100.000 kubar. Goed nieuws en Stye kunnen ze verhogen. | Zoals het origineel (alleen goed nieuws verhoogt ze). | 80% van je nettowaarde, minstens € 60.000 (bewust). | anders | FINANCE.md, `creditLimit` |
| Failliet | Is je schuld hoger dan de limiet, dan kun je niet vertrekken. Je kiest zelf of je failliet gaat. | Zoals het origineel. | Is je lening aan het eind van een week hoger dan de limiet, dan ben je meteen failliet. | anders | FINANCE.md, `overLimit`, `endWeek` |
| Startgeld en startschuld | Je start met een Zinn-schuld van 100.000 tot 150.000 kubar en, op de lage niveaus, wat startgeld. | Zoals het origineel: Flitskrediet speelt Mr. Zinn. | Geen Flitskrediet. Op elk niveau start je met 50.000 kubar (€ 30.000) en zonder schuld. | anders | GAME_MECHANICS.md, `newGame` |
| Extra Zinn-krediet | Goed nieuws 11 (+50.000 cash en schuld, limiet +100.000), goed nieuws 12 (limiet +50.000) en Zile geven extra Zinn-krediet. | Ontbreekt. De limiet van Flitskrediet blijft 200.000 kubar, en je krijgt nooit een voorschot. | Geen Flitskrediet. | ontbreekt | EVENTS.md, FINANCE.md, `FLITS_LIMIT` |
| Gedwongen aflossing | Slecht nieuws −9: je moet meteen de helft van je Zinn-schuld betalen. | Ontbreekt. | Geen Flitskrediet. | ontbreekt | EVENTS.md, `BAD_EVENTS` |

### Loon en heffingen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Loon betalen | Het loon komt bij je loonschuld. Je betaalt zelf, met cash. Wacht je bemanning 5 weken, dan kan ze staken. | Zoals het origineel. | Loon en brandstof gaan vanzelf bij vertrek. Heb je te weinig cash, dan komt het tekort op je lening. Er is nooit een staking. | anders | FINANCE.md, `depart` |
| Heffingen en controle | 15% op ticketgeld, 2% uitvoer, 3% invoer, en een belastingcontrole als je schuld groot is. | Zoals het origineel. | Geen heffingen en geen controle. | anders | FINANCE.md, `tariff`, `paxTax`, `exportTax` |
| Looneis (slecht nieuws −8) | Je kiest: je aanvaardt 100 kubar meer loon, of je weigert en hebt 1 kans op 5 op een staking. | Het loon stijgt altijd met 100 kubar (€ 60) per persoon. Je kunt niet kiezen. | Komt niet voor. | anders | EVENTS.md, `BAD_EVENTS` |
| Belastingvoorstel (slecht nieuws −2) | Je betaalt een bedrag meteen, of je weigert en het komt bij je belastingschuld. | Ontbreekt. | — | ontbreekt | EVENTS.md, `BAD_EVENTS` |

### Passagiers, reclame, brandstof en verzekering

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Passagiers ophalen | Bij vertrek berekent het spel de vraag. Op de volgende planeet haal je de passagiers zelf op (één keer per stop). Dan krijg je het ticketgeld. | De passagiers stappen vanzelf in bij vertrek en betalen meteen, met de ticketprijs van dat moment. | — | anders | OPERATIONS.md, `depart`, `drawPax` |
| Reclame voor goederen | Budget/50 gaat naar een teller voor je bestemming. Daar komt extra aanbod bij (0,2 tot 1 × teller × aanbod/100). Ook grote schepen vullen die teller. | Een vermenigvuldiger op wat te koop is op je volgende planeet: 1 + 0,8 × (1 − e^(−budget/(laadruim × 6))). | — | anders | ECONOMY.md, OPERATIONS.md, `goodsAdsMult`, `computeAvail` |
| Brandstofverbruik | Toeval met twee worpen: één met een formule met XOR op de afstand, één tot ton/100. | Afstand × verbruik van je schip × een toevalsgetal tussen 0,5 en 1,5. | Vast: afstand × verbruik, zonder toeval. Je betaalt het vanzelf, dus je hebt nooit een sleepboot nodig. | anders | OPERATIONS.md, `fuelNeed`, `depart` |
| Brandstofprijs | Elke ronde per planeet geloot tussen het bereik en 10 × het bereik. | Zoals het origineel (€ 1 tot € 10 per liter). | Een vaste prijs per planeet (€ 5,50 × een planeetfactor van 0,75 tot 1,15), met hoogstens 8% toeval per week. | anders | OPERATIONS.md, `fuelPriceAt`, `rollNoise` |
| Brandstofnieuws | Wereldgebeurtenis 7 en 8: het brandstofbereik wordt × 1,2 of × 0,8, voor alle planeten. | Ontbreekt. | — | ontbreekt | EVENTS.md, `genEvents` |
| Zonnestorm | Bestaat niet. | Een reis naar een planeet met zonnestorm kost 50% meer brandstof. | Kost ook meer. | nieuw | — (nieuw), `fuelNeed` |
| Verzekeringspremie | Elke ronde een nieuwe premie tussen 1 en 1.000 × het verzekeringsbereik. | Tussen 10 en 200 × het bereik (bewust). Het bereik is 15 kubar plus 6 per scheepsklasse. Voor de Kruimel: € 90 tot € 1.800. | — | anders | OPERATIONS.md, `insRange`, `rollNoise` |

### Schepen, veilingen en faciliteiten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Startschip kiezen | Je kiest uit 12 schepen. Ze wegen allemaal 400 ton, maar verschillen in motor, tank, laadruim, plaatsen en bemanning. | Ontbreekt. Je start altijd met de Kruimel. | — | ontbreekt | SHIPS_AND_AUCTIONS.md, `newGame`, `SHIPS` |
| Een groter schip krijgen | Via een scheepsveiling (je biedt; de winnaar betaalt zijn eigen bod) of via goed nieuws 2 (25.000 tot 100.000 kubar, plus 25.000 krediet). | Je koopt de volgende klasse op de werf van Grindel, vanaf week 3, voor een vaste prijs. Je oude schip gaat in ruil voor 70% van zijn prijs. Geen veilingen (bewust). | Zelfde, op het tabblad Markt. | anders | SHIPS_AND_AUCTIONS.md, EVENTS.md, `buyShip`, `SHIP_WEEK` |
| Wat een groter schip geeft | +200 ton en kleine stappen die per scheepstype verschillen: laadruim +40 tot +75, plaatsen +1 tot +8, motor +0 of +1. | 4 klassen. Elke klasse +200 ton, ongeveer het dubbele laadruim en de dubbele plaatsen, een grotere tank, meer bemanning en +1 snelheid. | — | anders | SHIPS_AND_AUCTIONS.md, `SHIPS` |
| Een faciliteit kopen | Via een veiling (met 1 speler 1 kans op 4 per ronde, als er geen scheepsveiling is). 100 soorten, vergoeding 500 tot 5.000 kubar. Je mag er meer hebben op één planeet. | Elke 3 weken een aanbod dat 2 weken geldt: 3 soorten, één per soort per planeet. Vaste prijs = 15 × de vergoeding (een schatting). Je koopt alleen ter plaatse. Een concurrent die er is en 2,5 × de prijs heeft, koopt het met 35% kans. | Geen faciliteiten. | anders | SHIPS_AND_AUCTIONS.md, `endWeek`, `buyFacility` |
| Opbrengst van een faciliteit | Wie landt, betaalt elke andere eigenaar op die planeet. Jij betaalt met cash, dan spaargeld, dan lening. Je opbrengst haal je op als je zelf op die planeet komt. | Elke week komt de opbrengst vanzelf in je kas: (concurrenten op die planeet + 1 tot 3 extra schepen) × de vergoeding. Concurrenten betalen zelf niets. Land jij bij een faciliteit van een concurrent, dan gaat de vergoeding van je cash, ook onder nul. Met geld onder nul kun je niet kopen of vertrekken. | Geen faciliteiten. | anders | SHIPS_AND_AUCTIONS.md, `endWeek`, `depart`, `buy` |

### Beurten, reizen en gebeurtenissen

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Volgorde bij vertrek | Eerst rente en loon, dan gebeurtenissen, dan brandstof, staking, sleepboot, controle, uitvoerheffing en passagiers. | Eerst staking, controle, uitvoerheffing, passagiers en brandstof. Pas daarna een gebeurtenis, en dan de rente. Goed nieuws (zoals "loon betaald") komt dus te laat om een staking of controle te voorkomen. | — | anders | TURNS.md, `depart`, `endWeek` |
| Een gebeurtenis kiezen | Een vaste reeks tests, elk met een eigen kans (meestal 1/10, 1/40 of 1/35). De eerste die lukt, telt. Meer dan één gebeurtenis per vertrek kan. | Hoogstens één gebeurtenis per reis. Na de geluksworp 75% kans op goed nieuws, of 43% kans op slecht nieuws. Daarna kiest het spel met gelijke kans uit wat mag. | Alleen 8 eenvoudige gebeurtenissen. | anders | EVENTS.md, `travelEvent` |
| Gevaar door nieuws en weer | Gevaar −10 en −11 hoort bij de reeks met slecht nieuws. Het hangt af van het nieuws en het weer. | Piraten (30%) en meteoren (25%) bij je bestemming komen vóór de geluksworp, los van je geluk. Piraten nemen altijd je hele lading. | — | anders | EVENTS.md, `travelEvent` |
| Andere route | 1 kans op 40 op een aanbod om naar een andere planeet te gaan (ja: geluk 85, nee: geluk 15). Goed nieuws 44 tot 47: een andere bestemming, soms met geld. | Ontbreekt. Alleen slecht nieuws "omleiding" stuurt je ergens anders heen. | — | ontbreekt | EVENTS.md, `travelEvent` |
| Aanbiedingen en gokjes onderweg | Goed nieuws 7, 17 tot 21 en 23 tot 41: je lading verkopen voor 2 tot 4 × de waarde, exotische lading, betalen voor een kans op meer geld, drie motorpunten ruilen voor 150.000, aandelen kopen of verkopen, lege plaatsen vullen, brandstof verkopen, een lager verzekeringsbereik… | Ontbreekt. | — | ontbreekt | EVENTS.md, `GOOD_EVENTS` |
| Sabotage | Goed nieuws 22 en 42: je betaalt om de andere handelaars schade te laten betalen, met een kans dat je betrapt wordt. | Ontbreekt. | — | ontbreekt | EVENTS.md, — (geen functie) |
| Gebeurtenissen op de markt | Na ronde 4 elke ronde één wereldgebeurtenis (1 tot 20). Nummer 1 tot 6, 15 en 16 zetten voor een hele rij goederen (of alle goederen) op één planeet de prijs op de bodem of het plafond, en veranderen wat te koop is. | Al vanaf week 1, 1 of 2 berichten per week. "Tekort" of "overschot" zet het aanbod van één goed op één planeet op 3% of 97%. | — | anders | EVENTS.md, `genEvents`, `activateEvents` |

### Concurrenten

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Aandelen | Vanaf ronde 15 kopen en verkopen concurrenten aandelen op hun planeet. Hun nettowaarde is geld + aandelen. | Ontbreekt. Een concurrent heeft alleen geld, en zijn nettowaarde is zijn geld. | — | ontbreekt | OPPONENTS.md, TURNS.md, `aiTurn`, `aiNetWorth` |
| Start van de inhaalregels | Na ronde 15: gratis lading of korting, en een vast verkoopbedrag. | Na week 15, of na de helft van het spel als dat eerder is (bewust). | Geen inhaalregels. | anders | OPPONENTS.md, `catchWeek` |
| Wie hulp krijgt | Elke concurrent die achter jou staat, krijgt gratis lading, een vast verkoopbedrag en betere kansen bij "plus of min". | Alleen wie onder 80% van jouw nettowaarde staat (de lijn). Wie op of boven de lijn staat, betaalt 60 tot 100% voor zijn lading, verkoopt tegen de marktprijs en krijgt bij "plus of min" alleen tegenvallers, ook als jouw nettowaarde nog onder nul is (bewust). | Geen hulp. | anders | OPPONENTS.md, AI_BALANCING.md, `aiLine`, `aiTrade`, `aiLevel` |
| Nieuws over concurrenten | 108 verhalen: goede (+2 × 25 tot 75 × ton), slechte (−25 tot 75 × ton) en 2 met een snellere motor. De andere verhalen zijn alleen een bericht. | Elk verhaal verandert het geld: oneven nummers zijn goed, even nummers slecht. Er zijn geen verhalen zonder gevolg. | Geen nieuws over concurrenten. | anders | EVENTS.md, `aiNews` |
| Extra kans bij een hoog doel | Bij Beginner krijgen bedrijf 5 en 6 boven een doel van 20 miljoen 1 kans op 10 op +18 tot +30 × de basis. | Ontbreekt. Dat telt alleen in vrij spel. | — | ontbreekt | AI_BALANCING.md, `aiLevel` |
| Concurrenten in Kadet | Er is geen Kadet-versie. Concurrenten starten met een schuld en krijgen inhaalhulp, groei en "plus of min". | Zoals het origineel, met de verschillen hierboven. | Concurrenten handelen alleen. Ze starten met 50.000 kubar (€ 30.000). Een concurrent koopt een groter schip als hij 1,3 × de prijs heeft. Hun nettowaarde telt ook lading en schip. | anders | OPPONENTS.md, `aiTrade`, `aiTurn`, `aiNetWorth` |

### Winnen, moeilijkheid en extra’s

| Onderwerp | Origineel | Kosmokoers | Kadet | Soort | Bron |
|---|---|---|---|---|---|
| Winnen | Wie als eerste meer dan 5 miljoen kubar nettowaarde heeft en minstens zo rijk is als de rijkste concurrent, wint. Daarna stijgt het doel. | Een spel duurt 10, 20 of 30 weken. Wie dan de hoogste nettowaarde heeft, wint. De regel van het origineel geldt pas in vrij spel, na de laatste week. | Zelfde, meestal 10 weken. | anders | TURNS.md, `endWeek`, `showEnd`, `checkGoal` |
| Moeilijkheid | 6 niveaus: Tutorial, Novice, Beginner, Intermediate, Expert en Master. | Alleen de eerste 3: makkelijk, normaal en moeilijk. | Meestal makkelijk. | ontbreekt | GAME_MECHANICS.md, `ORIG` |
| Functies één voor één | In de Tutorial komen de functies stap voor stap vrij (Zinn, aanbod, lening … en de beurs als laatste). | Ontbreekt. Er is wel een coach met tips in de eerste 3 weken. | Kadet heeft gewoon minder functies. | ontbreekt | GAME_MECHANICS.md, `coachStep` |
| Meer spelers | 1 tot 6 menselijke spelers in één spel. | Altijd 1 speler tegen 6 concurrenten. | — | ontbreekt | GAME_MECHANICS.md, `newGame` |
| Nettowaarde | Geld + spaargeld + aandelen − lening − Zinn-schuld. Schip, lading en faciliteiten tellen niet mee. | Zoals het origineel. | Ook je lading (tegen de aankoopprijs) en je schip (70% van de prijs) tellen mee. Loon dat je nog moet betalen, gaat eraf. | anders | TURNS.md, `netWorth` |
| Weekvragen | Bestaan niet. | Na elke reis een vraag over economie (winst, rente, verzekering …). Een fout beantwoorde vraag komt later terug. | Eenvoudiger vragen, zonder procenten en zonder beurs. | nieuw | — (nieuw), `nextQuestion`, `makeQuestion` |
| Mijlpalen | Bestaan niet. | Mijlpalen zoals "eerste verkoop met winst" en "top 3". | — | nieuw | — (nieuw), `milestone` |
| Kadet-versie | Bestaat niet. | Een eenvoudige versie voor het 5e en 6e leerjaar: 6 goederen, 4 tabbladen, loon en brandstof gaan vanzelf, geen heffingen, beurs, Flitskrediet of faciliteiten. | Dit is de Kadet-versie. | nieuw | — (nieuw), `kadet`, `applyMode` |

## Opmerkingen in de code die niet kloppen met de docs

Deze vijf opmerkingen zijn aangepast in commit ada9554. Ze zeggen nu wat de docs zeggen, en waar Kosmokoers bewust anders werkt.

- **`aiNetWorth`** (regel 647): "Kapitein, zoals in het origineel: een concurrent telt alleen zijn geld (hij heeft geen aandelen)." Volgens TURNS.md is de nettowaarde van een concurrent geld + aandelen. Volgens OPPONENTS.md kopen concurrenten aandelen vanaf ronde 15. In het origineel heeft een concurrent dus wel aandelen, en die tellen mee. Dat hij hier alleen geld telt, komt doordat Kosmokoers zijn aandelenhandel weglaat.
- **`aiNews`** (regels 912–915): "Nieuws over de concurrenten zoals in het origineel (EVENTS) … hier is de helft goed." EVENTS.md zegt ook: "Other stories only display a report." In het origineel zijn er dus verhalen zonder gevolg. In de code verandert elk verhaal het geld van een concurrent.
- **Verzekering bij `insRange`** (regels 605–607): "Verzekering zoals in het origineel (OPERATIONS) … Een verzekering dekt het hele verlies." OPERATIONS.md zegt: "Coverage is not a universal loss shield." Bij sommige gebeurtenissen verandert de verzekering alleen de tekst. Het gedrag in de code klopt voor de gebeurtenissen die Kosmokoers heeft (een staking, controle, sleepboot of hogere rente betaal je ook verzekerd), maar de zin belooft meer dan de docs. Ook "Het bereik is 15 kubar voor het kleinste schip … (+6 per klasse)" staat niet in de docs. Die geven geen startwaarde, en de groei per uitbreiding verschilt per schip van 2 tot 10 (onzeker).
- **`FUEL_RANGE`** (regels 358–359): "Kapitein (OPERATIONS): het bereik is 5 kubar per eenheid brandstof." OPERATIONS.md noemt geen startwaarde voor het brandstofbereik. EVENTS.md zegt alleen dat wereldgebeurtenis 8 het bereik verlaagt "if range ≥15" (onzeker: de waarde komt misschien uit een andere bron).
- **`travelEvent`** (regel 1398): "Gevaar door het ruimteweer bij je bestemming (zoals de nieuws- en weergebeurtenissen −10 en −11 in het origineel)." Dat klopt maar half. In het origineel zitten −10 en −11 in de reeks met slecht nieuws: ze komen alleen als de geluksworp slecht uitvalt. En −10 is een herstelling, ladingverlies of allebei. In de code komen piraten en meteoren vóór de geluksworp, en piraten nemen altijd de hele lading (zoals −16).

## Wat wel gelijk is

- **Prijsformule.** De prijs ligt op een rechte lijn tussen bodem en plafond, zonder toeval. De bodem is (d + 1)/8 van het plafond, net als (d + 1) × 5 × k tegenover 40 × k in het origineel. Beginner heeft een hogere bodem dan Tutorial en Novice.
- **Aanbod.** In Kapitein schommelt het aanbod elke week 0 tot 20 punten. De kans dat er iets te koop is, is dezelfde (aanbod/1,31). Wat jij of een concurrent verkoopt, komt bij wat te koop is. Concurrenten veranderen de prijs niet.
- **Kopen.** Je koopt lading alleen met cash, niet met spaargeld of lening. In Kadet blijft de prijs de hele week gelijk, zoals in het origineel.
- **Beurs.** Startkoers 1.700 − 100 × planeet kubar, trend 50. Elke week 1 tot 10% erbij of eraf. De koers stijgt als een worp van 1 tot 95 niet boven de trend komt. De trend schuift zoals in het origineel (51 of +5 tot 85, 50 of −5 tot 15). Onder 250 kubar een stap van 50 tot 75 kubar met trend 1. Bij 0 een krach: je aandelen zijn weg, en de week erna start de koers op 1.000 kubar met trend 50. Beursnieuws vanaf week 4 met 15% kans: 25 tot 50% sprong en trend 50, alleen boven 250 kubar.
- **Aandelen kopen.** Alleen op de beurs van je planeet, één aankoop per week, hoogstens 1% van cash + spaargeld of 10.000 kubar. 1% commissie bij kopen en verkopen, naar beneden afgerond en niet in je gemiddelde prijs. Je betaalt met cash, dan spaargeld, dan lening.
- **Bank.** Spaarrente 1%, leenrente 5%, kredietlimiet 100.000 kubar, hoogstens 100.000 kubar spaarrente per week. Flitskrediet is Mr. Zinn: 4% rente, limiet 200.000 kubar, alleen terugbetalen. Startgeld en startschuld per niveau zijn gelijk voor Tutorial, Novice en Beginner. Met een schuld boven een limiet kun je niet vertrekken; precies op de limiet wel. Failliet gaan kies je zelf. Een gedwongen betaling gaat eerst van je cash, dan van je spaargeld, en de rest komt op je lening.
- **Loon.** Je betaalt het loon in één keer, met cash. Vanaf 4 weken achterstand krijg je een waarschuwing. Vanaf 5 weken is er 1 kans op 3 op een staking: je betaalt alles meteen en het loon stijgt met 500 kubar per persoon.
- **Heffingen.** 15% op ticketgeld, 2% uitvoer tegen de prijs op de vertrekplaneet, 3% invoer tegen de prijs op de bestemming. Invoerheffing komt er alleen bij als je al belasting moet betalen. Alles komt op je belastingschuld, die je in één keer met cash betaalt. Een controle kan vanaf een schuld van 35 × je tonnage, met 1 kans op 3. Je betaalt dan 3 keer je schuld, vóór de uitvoerheffing van die reis. Nieuws verandert een tarief blijvend met 1 punt (0 tot 50, 1 tot 15, 1 tot 15), pas na week 4.
- **Passagiers.** Vraag = toeval van 0 tot je aantal plaatsen + reclame (budget/125 kubar, een worp van ¼ tot 1 × dat getal). Mee gaan: vraag × 1.000/(prijs × straf), hoogstens je plaatsen. Dezelfde strafladder boven 4.000 kubar; boven 10.000 kubar gaat niemand mee. De laagste ticketprijs is 100 kubar. Nieuwe reclame vervangt de oude en geldt voor één vertrek.
- **Brandstof (Kapitein).** De prijs wordt elke week per planeet geloot tussen het bereik en 10 × het bereik. Je koopt met cash, tot je tank vol is. Raakt je brandstof onder nul, dan haalt een sleepboot je op: tank × bereik × 10 + 10.000 kubar, een volle tank, en je komt later aan.
- **Verzekering.** Elke week een nieuwe premie. Je lading speelt geen rol. Je betaalt met cash en ze geldt voor één vertrek. Ze voorkomt schade en ladingverlies, maar geen staking, controle, sleepboot, hogere rente of vertraging.
- **Gebeurtenissen.** Pas vanaf week 4. Je geluk start op 85, 75 of 65 en schuift zoals in het origineel: goed na slecht 50, goed na goed +5 (boven 95 terug naar 85), slecht na goed 50, slecht na slecht −5 (niet onder 15). Op Tutorial en Novice zakt het niet onder 45 en 35. Geldbedragen zijn 25 tot 75 × je tonnage. Deze gebeurtenissen werken zoals in het origineel: goed 4, 5, 6, 8, 9, 10, 13, 14/15 en 43; slecht −4, −5, −6, −7, −12, −13/−15, −14, −16, −17 en −18.
- **Concurrenten: handel.** Zes bedrijven, met motor 5, 5, 5, 4, 5 en 6 (als verschil met een gewoon schip). Ze starten op planeet 1 tot 6, met een schuld per niveau. Ze verkopen eerst hun lading en kiezen dan het goed met de grootste marge tot het plafond: prijs onder 90% van het plafond, genoeg te koop, niet het goed dat ze net verkochten. Ze kopen laadruim × iQ/100 (iQ 50, 75 of 100), ook zonder genoeg geld. Ze vliegen naar de planeet met het laagste aanbod van dat goed (bij gelijk aanbod de laatste, hun eigen planeet telt mee). Ze betalen geen loon, brandstof, heffingen of rente. Wie even snel is als jij: een muntworp beslist wie eerst handelt.
- **Concurrenten: inhaalregels en geld.** Korting per bedrijf: 70, 70, 90, 90, 65 of 60 tot 100%. Vast verkoopbedrag = rate × tonnage/4 (rate 35, 35 of 30) × een worp per bedrijf, vanaf week 50 voor iedereen. Geldgroei per niveau, met een vast bedrag boven de grens en de leidersregel bij Beginner. "Plus of min" vanaf week 3, met dezelfde tabellen per niveau en bedrijf. Een motor op Pyke (kans 3/4) of Xeen (kans 1/6) voor 5.000 tot 25.000 kubar. Na week 4 soms een groter schip (+200 ton) voor 25.000 tot 75.000 kubar, met dezelfde kansen per niveau. Nieuws over een concurrent na week 4, met dezelfde bedragen.
- **Nettowaarde (Kapitein).** Geld + spaargeld + aandelen − lening − Flitskrediet. Schip, lading en faciliteiten tellen niet mee.
- **Vrij spel.** Het doel is 5 miljoen kubar. Bij een gelijke stand met een concurrent win jij. Daarna stijgt het doel naar 10 miljoen, dan per 10 miljoen, per 100 miljoen en per miljard, tot 10 miljard.
- **Diensten.** Mellow vertelt de beurstrend van elke planeet, zoals Bass. Pixelon verkoopt bij 3 op 4 bezoeken een motor voor (1 tot 100) × (1 tot 100) × 6 kubar, één per bezoek, zoals Pyke.
- **Reizen.** Een vertrek is één beurt. Een snellere motor laat je eerder aankomen en dus eerder handelen, maar geeft geen extra beurten.
- **Faciliteiten.** De vergoeding ligt tussen 500 en 5.000 kubar. Faciliteiten tellen niet mee in je nettowaarde.
