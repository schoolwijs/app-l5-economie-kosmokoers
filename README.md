# Kosmokoers

Een handelsspel voor de les economie in het 4e jaar secundair onderwijs (Vlaanderen). Er is ook een eenvoudige versie.

Je leidt een klein handelsbedrijf met één ruimteschip. Je koopt goederen op een planeet waar ze goedkoop zijn en verkoopt ze op een planeet waar ze duur zijn. Voor je vertrekt, zie je wat elk goed op elke planeet kost. Je betaalt loon, brandstof en heffingen. Je kiest zelf of je leent (bij de bank of bij het dure Flitskrediet), spaart, je lading verzekert, aandelen koopt of investeert in een tankstation of landingsplatform. Zes andere bedrijven doen hetzelfde. Na 10, 20 of 30 weken wint het bedrijf met de hoogste nettowaarde.

Elke week stelt de econoom één vraag over wat er net gebeurde: vraag en aanbod, winst, vaste en variabele kosten, nettowaarde, heffingen, prijs en vraag, rente, risico en verzekering, winst in procent en de beurs. Een fout antwoord krijgt uitleg en komt later terug.

## Twee versies: Kadet en Kapitein

Bij de start kies je een versie.

- **Kapitein** is het volledige spel, zoals hierboven. De regels volgen het origineel zo goed als het kan: prijzen en aanbod, de beurs, de bank en Flitskrediet, belasting met een kans op controle, brandstof en verzekering met een prijs die elke week verandert, alle goede en slechte gebeurtenissen op reis met een geluksmeter, en concurrenten die met een schuld starten. Onderweg krijg je soms een aanbod waarop je ja of nee zegt: een andere route, een smokkelaar die je lading koopt, een gok, sabotage tegen de concurrenten of een groter schip. Op elke planeet heb je een opslag voor 20 kratten. Brand kan die opslag leegmaken als je niet verzekerd bent. Een concurrent die ver achter jou staat, krijgt hulp om in te halen. Wie dicht bij jou of voor jou staat, krijgt alleen nog tegenvallers. Zo blijft het spannend, maar wint wie goed speelt vaker. Je start met een schuld bij Flitskrediet: die betaalde je schip. Los die eerst af: pas daarna kun je aandelen kopen. Vanaf week 3 kun je je schip op Grindel uitbreiden: +200 ton, met de stappen van je scheepstype, zoals in het origineel. Elke planeet heeft een dienst, en die verandert elk spel, zoals in het origineel: elk spel krijgen de zeven planeten zeven van de zestien diensten. Er zijn de veertien diensten van het origineel (een bank, het kantoor van Flitskrediet, een belastingkantoor, een bemanningsbureau, een geluksbeeld, een waarzegster, een casino, een groothandel, sleutelaars, een persbureau, een verzekeraar, een motorwerkplaats, een beursanalist en goedkope brandstof) en twee nieuwe (de prijstip van de frituuruitbater en beter werkende reclame). Grindel heeft altijd ook de scheepswerf. Per bezoek kun je één keer iets doen bij de dienst. Je nettowaarde is geld + spaargeld + aandelen − schulden. Je schip en je lading tellen niet mee.
- **Kadet** is eenvoudiger. Er zijn 4 tabbladen (Markt, Reizen, Bank, Stand) en 6 goederen. Zes planeten maken er elk één, op Nordra is brandstof goedkoop. Loon en brandstof betaal je vanzelf als je vertrekt. Er zijn geen heffingen, geen beurs, geen Flitskrediet en geen investeringen. De prijs per krat blijft de hele week gelijk, hoeveel je ook koopt of verkoopt (zoals in het origineel). Sparen, lenen, verzekeren, de ticketprijs en reclame blijven. Onderweg gebeuren alleen eenvoudige dingen. Je schip en je lading tellen mee in je nettowaarde. Er zijn geen weekvragen over heffingen, winst in procent of aandelen, en geen vragen over samengestelde rente. Kiest een leerling zelf Kadet, dan staat het spel op 10 weken met makkelijke concurrenten. Dat kan de leerling nog veranderen.

In beide versies kies je bij de start een schip, zoals in het origineel. Er zijn twaalf types van 400 ton. Ze verschillen in laadruim, plaatsen voor passagiers, tank, snelheid en bemanning. De Kruimel is gemiddeld in alles; de Vrachtezel heeft het grootste laadruim maar bijna geen plaatsen; de Lijnbus heeft veel plaatsen maar een grote bemanning. In Kadet koop je op Grindel de volgende, grotere klasse van je type.

In beide versies is de verzekering goedkoper dan in het origineel. De premie verandert elke week en ligt tussen € 90 en € 1.800 voor het kleinste schip. Gemiddeld is dat ongeveer de schade die je per reis kunt verwachten.

Na de laatste week kun je verder spelen, in beide versies. Je uitslag blijft dan zoals hij was en er zijn geen weekvragen meer. Zoals in het origineel wint wie als eerste meer dan € 3 miljoen nettowaarde heeft (5 miljoen kubar). Daarna gaat het doel omhoog.

Het spel is gemaakt voor [Schoolwijs](https://www.schoolwijs.be). De taal is Nederlands op B1-niveau. Alle bedragen staan in euro.

## Geïnspireerd op Gazillionaire Deluxe

Kosmokoers is geïnspireerd op **Gazillionaire Deluxe** (LavaMind, 1996). Het neemt het idee over van een handelsspel tussen planeten, met beurten van één week. De planeten, goederen, teksten, tekeningen en code zijn nieuw. Dit project bevat geen bestanden van het originele spel en is niet verbonden met LavaMind.

Hoe het originele spel precies werkt, staat in de documentatie van [calibancode/gazillionaire](https://github.com/calibancode/gazillionaire/tree/main/docs). Die is gemaakt op basis van de Steam-versie. Begin bij [`docs/GAME_MECHANICS.md`](https://github.com/calibancode/gazillionaire/blob/main/docs/GAME_MECHANICS.md). Waar Kosmokoers bewust anders werkt, staat dat in een opmerking in de code (zoek op `origineel`). Een overzicht van alle verschillen staat in [`docs/verschillen-met-origineel.md`](docs/verschillen-met-origineel.md).

## Bestanden

| Bestand | Inhoud |
|---|---|
| `index.html` | Het hele spel: HTML, CSS en JavaScript in één bestand, zonder externe bestanden |
| `schoolwijs.json` | De beschrijving voor Schoolwijs: vaardigheden, fouttypes, mijlpalen en instellingen |
| `cover.svg` | De afbeelding op de kaart in Schoolwijs |
| `.github/workflows/schoolwijs.yml` | Maakt bij elke push de zip voor Schoolwijs |

## Het spel op Schoolwijs zetten

1. Open op GitHub het tabblad **Actions** en kies de laatste run.
2. Download onder **Artifacts** het bestand **kosmokoers**. Dat is de zip. Pak hem niet uit.
3. Meld je aan bij Schoolwijs als leerkracht en ga naar **Mijn apps**.
4. Kies de zip bij **Nieuwe app** en klik op **Upload en controleer**.
5. Klik op **Probeer met event-log**. Je ziet dan welke antwoorden het spel doorgeeft.
6. Werkt alles? Klik op **Deel met mijn klas** en daarna op **Wijs toe**. Kies het aantal weken, de sterkte van de concurrenten en de versie.

## Instellingen voor de leerkracht

- **Aantal weken**: 10, 20 (standaard) of 30. Reken op ongeveer 2,5 minuut per week.
- **Sterkte van de concurrenten**: makkelijk, normaal (standaard) of moeilijk. In Kapitein zijn dat de niveaus Tutorial, Novice en Beginner van het origineel: ze bepalen ook je startgeld, je schuld bij de start, de laagste prijzen en je geluk onderweg. Hoe vaak je wint, staat bij [Hoe vaak win je?](#hoe-vaak-win-je).
- **Versie**: Kadet (eenvoudig), Kapitein (volledig) of Leerling kiest (standaard). Kies je Kadet of Kapitein, dan ziet de leerling geen keuze. Kies je Kadet, kies dan best ook 10 weken en makkelijke concurrenten: de leerling kan die bij een opdracht niet zelf aanpassen.

Oefent een leerling vrij, dan kiest de leerling deze instellingen zelf.

## Hoe vaak win je?

Testspelers speelden telkens 40 spellen (`npm run bench`). Een (!) betekent: nog te moeilijk. Dat sturen we later bij.

- **Zwakke speler**: koopt per reis één goed dat hij meteen kan betalen en verzekert altijd. Zijn schuld bij Flitskrediet betaalt hij pas af als hij anders niet kan vertrekken.
- **Gemiddelde speler**: vult zijn ruim met de beste goederen voor één bestemming. Hij leent nooit en verzekert altijd.
- **Goede speler**: doet hetzelfde, maar leent om zijn ruim te vullen. Hij verzekert alleen als het goedkoop is en lost zijn schulden snel af.
- **Speler met groter schip**: speelt zoals de goede speler en maakt zijn schip groter met eigen geld, tot 10 weken voor het einde. In een spel van 10 weken doet hij dat dus niet. In Kapitein kan dat alleen als de werf van Grindel een plaats vrij heeft (gemiddeld om de 12 weken).

Alle testspelers varen met de Kruimel. Onderweg zeggen ze ja tegen een andere route (als ze geen lading hebben), betalen ze een belastingvoorstel meteen en nemen ze een aanbod aan dat zeker iets oplevert. Gokjes en sabotage weigeren ze. De diensten op de planeten gebruiken ze niet.

Kan een speler door zijn schuld niet vertrekken, dan betaalt hij eerst terug wat nodig is. Lukt dat niet, of gaat hij failliet, dan telt het spel als verloren.

### Kapitein

| | makkelijk | normaal | moeilijk |
|---|---|---|---|
| **10 weken** | | | |
| Zwakke speler | 10% | 15% | 8% |
| Gemiddelde speler | 15% | 10% (!) | 0% (!) |
| Goede speler | 20% | 15% | 8% (!) |
| **20 weken** | | | |
| Zwakke speler | 5% | 13% | 5% |
| Gemiddelde speler | 53% | 28% | 8% (!) |
| Goede speler | 60% | 50% | 13% (!) |
| Speler met groter schip | 45% | 33% | 13% (!) |
| **30 weken** | | | |
| Zwakke speler | 10% | 10% | 3% |
| Gemiddelde speler | 80% | 45% | 10% (!) |
| Goede speler | 85% | 68% | 35% |
| Speler met groter schip | 60% | 58% | 20% |

- (!) In 10 weken is een leerling vooral bezig met zijn schuld bij Flitskrediet af te betalen.
- (!) De zwakke speler wint in Kapitein bijna nooit. Hij lost zijn schuld bij Flitskrediet pas af als het moet en betaalt dus veel rente.
- (!) Op moeilijk raken de zwakke en de gemiddelde speler soms vast: hun schuld is hoger dan de limiet en ze kunnen niet genoeg terugbetalen om te vertrekken (in een spel van 30 weken 13 à 14 van de 40 keer).

### Kadet

| | makkelijk | normaal | moeilijk |
|---|---|---|---|
| **10 weken** | | | |
| Zwakke speler | 63% | 38% | 30% |
| Gemiddelde speler | 73% | 53% | 45% |
| Goede speler | 73% | 60% | 53% |
| **20 weken** | | | |
| Zwakke speler | 55% | 43% | 40% |
| Gemiddelde speler | 70% | 70% | 58% |
| Goede speler | 68% | 65% | 55% |
| Speler met groter schip | 100% | 98% | 93% |
| **30 weken** | | | |
| Zwakke speler | 75% | 58% | 68% |
| Gemiddelde speler | 80% | 70% | 73% |
| Goede speler | 80% | 60% | 68% |
| Speler met groter schip | 100% | 98% | 93% |

- In Kadet maakt lenen weinig verschil. Een groter schip kopen maakt het grootste verschil.
- (!) Leen je in Kadet om een groter schip te kopen, of heb je dan nog een lening, dan ga je vaak failliet. Je leenlimiet is 80% van je nettowaarde. Een schip telt maar voor 70% van zijn prijs mee in je nettowaarde. Na de koop zijn je nettowaarde en je limiet dus lager. Ligt je lening dan boven de limiet, dan ben je meteen failliet. Een testspeler die zo speelde, ging in een spel van 30 weken op normaal 24 van de 40 keer failliet. Betaalde hij met eigen geld, dan won hij 39 van de 40 spellen.

### Vrij spel

Testspelers speelden vrij spel vanaf week 1, zoals in het origineel, telkens 20 spellen. Wie haalt als eerste € 3 miljoen?

| | makkelijk | normaal | moeilijk |
|---|---|---|---|
| Speler die alleen handelt | nooit | nooit | nooit |
| Speler die ook belegt | 85%, rond week 70 | 65%, rond week 75 | 20%, rond week 85 |

Wie alleen handelt, verliest altijd: vanaf week 50 groeit het geld van de concurrenten elke week. Investeringen helpen het meest. Elk ander schip dat op die planeet landt, betaalt je. Ook in het origineel betalen de concurrenten voor jouw investeringen. De belegger had op het einde 16 tot 17 investeringen en € 70.000 tot € 150.000 aan aandelen.

## Lokaal bekijken

Open `index.html` in een browser. Zonder Schoolwijs bewaart het spel de voortgang in de browser.

Wil je het spel als apart venster? Installeer [Node.js](https://nodejs.org) en typ in deze map `npm install` en daarna `npm start`. Het venster toont hetzelfde `index.html`.

Zelftest: `npx electron . --self-test verslag.json` speelt het spel automatisch en schrijft een verslag. Ligt er een `mechanics.json` naast (een lijst met spelwaarden, zoals `{"version":1,"values":[{"name":"import tax","value":3}]}`), dan meet de zelftest die waarden in het spel en zet ze ernaast.

Voor een automatische test open je `index.html?selftest`. De uitkomst verschijnt als JSON op de pagina.

Hoe winbaar is het spel? `npm run bench` laat testspelers telkens 20 spellen spelen en toont hoe vaak ze winnen en hoe rijk de concurrenten worden. Er zijn vijf testspelers: `simpel` speelt zoals de zelftest, `gemiddeld` plant zoals `slim` maar leent nooit, `slim` leent om zijn ruim te vullen en lost zijn schulden af, `invest` maakt ook zijn schip groter met eigen geld, en `belegger` koopt daarnaast aandelen en investeringen. Bijvoorbeeld `npm run bench -- --weeks 30 --level normaal --bot slim --at 10,20 --detail`. Met `--detail` zie je per week waar het geld van jou en van de concurrenten vandaan komt. Met `--race 200` speel je vrij spel vanaf week 1, zoals in het origineel: elk spel loopt door tot iemand het doel haalt, hoogstens 200 weken. Het script gebruikt Chrome. Staat Chrome niet op de gewone plaats, geef dan het pad mee met `CHROME=/pad/naar/chrome`.

## Licentie

MIT. Zie [LICENSE](LICENSE).
