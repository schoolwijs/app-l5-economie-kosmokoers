# Kosmokoers

Een handelsspel voor de les economie in het 4e jaar secundair onderwijs (Vlaanderen). Er is ook een eenvoudige versie.

Je leidt een klein handelsbedrijf met één ruimteschip. Je koopt goederen op een planeet waar ze goedkoop zijn en verkoopt ze op een planeet waar ze duur zijn. Voor je vertrekt, zie je wat elk goed op elke planeet kost. Je betaalt loon, brandstof en heffingen. Je kiest zelf of je leent (bij de bank of bij het dure Flitskrediet), spaart, je lading verzekert, aandelen koopt of investeert in een tankstation of landingsplatform. Zes andere bedrijven doen hetzelfde. Na 10, 20 of 30 weken wint het bedrijf met de hoogste nettowaarde.

Elke week stelt de econoom één vraag over wat er net gebeurde: vraag en aanbod, winst, vaste en variabele kosten, nettowaarde, heffingen, prijs en vraag, rente, risico en verzekering, winst in procent en de beurs. Een fout antwoord krijgt uitleg en komt later terug.

## Twee versies: Kadet en Kapitein

Bij de start kies je een versie.

- **Kapitein** is het volledige spel, zoals hierboven. De regels volgen het origineel zo goed als het kan: prijzen en aanbod, de beurs, de bank en Flitskrediet, belasting met een kans op controle, brandstof en verzekering met een prijs die elke week verandert, goede en slechte gebeurtenissen op reis met een geluksmeter, en concurrenten die met een schuld starten. Een concurrent die ver achter jou staat, krijgt hulp om in te halen. Wie dicht bij jou of voor jou staat, krijgt alleen nog tegenvallers. Zo blijft het spannend, maar wint wie goed speelt vaker. Je start met een schuld bij Flitskrediet: die betaalde je schip. Los die eerst af: pas daarna kun je aandelen kopen. Een groter schip koop je vanaf week 3, zoals in het origineel. Je nettowaarde is geld + spaargeld + aandelen − schulden. Je schip en je lading tellen niet mee.
- **Kadet** is eenvoudiger. Er zijn 4 tabbladen (Markt, Reizen, Bank, Stand) en 6 goederen. Zes planeten maken er elk één, op Nordra is brandstof goedkoop. Loon en brandstof betaal je vanzelf als je vertrekt. Er zijn geen heffingen, geen beurs, geen Flitskrediet en geen investeringen. De prijs per krat blijft de hele week gelijk, hoeveel je ook koopt of verkoopt (zoals in het origineel). Sparen, lenen, verzekeren, de ticketprijs en reclame blijven. Onderweg gebeuren alleen eenvoudige dingen. Je schip en je lading tellen mee in je nettowaarde. Er zijn geen weekvragen over heffingen, winst in procent of aandelen, en geen vragen over samengestelde rente. Kiest een leerling zelf Kadet, dan staat het spel op 10 weken met makkelijke concurrenten. Dat kan de leerling nog veranderen.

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
- **Sterkte van de concurrenten**: makkelijk, normaal (standaard) of moeilijk. In Kapitein zijn dat de niveaus Tutorial, Novice en Beginner van het origineel: ze bepalen ook je startgeld, je schuld bij de start, de laagste prijzen en je geluk onderweg. Een testspeler die goed handelt, wint in Kapitein na 20 weken ongeveer de helft van de spellen op makkelijk, een derde op normaal en zelden op moeilijk. Na 30 weken is dat drie kwart, de helft en een vijfde. Na 10 weken wint hij zelden: dan is hij nog bezig met zijn schuld af te betalen.
- **Versie**: Kadet (eenvoudig), Kapitein (volledig) of Leerling kiest (standaard). Kies je Kadet of Kapitein, dan ziet de leerling geen keuze. Kies je Kadet, kies dan best ook 10 weken en makkelijke concurrenten: de leerling kan die bij een opdracht niet zelf aanpassen.

Oefent een leerling vrij, dan kiest de leerling deze instellingen zelf.

## Lokaal bekijken

Open `index.html` in een browser. Zonder Schoolwijs bewaart het spel de voortgang in de browser.

Wil je het spel als apart venster? Installeer [Node.js](https://nodejs.org) en typ in deze map `npm install` en daarna `npm start`. Het venster toont hetzelfde `index.html`.

Zelftest: `npx electron . --self-test verslag.json` speelt het spel automatisch en schrijft een verslag. Ligt er een `mechanics.json` naast (een lijst met spelwaarden, zoals `{"version":1,"values":[{"name":"import tax","value":3}]}`), dan meet de zelftest die waarden in het spel en zet ze ernaast.

Voor een automatische test open je `index.html?selftest`. De uitkomst verschijnt als JSON op de pagina.

Hoe winbaar is het spel? `npm run bench` laat testspelers telkens 20 spellen spelen en toont hoe vaak ze winnen en hoe rijk de concurrenten worden. Er zijn vier testspelers: `simpel` speelt zoals de zelftest, `slim` leent om zijn ruim te vullen en lost zijn schulden af, `invest` koopt ook grotere schepen met eigen geld, en `belegger` koopt daarnaast aandelen en investeringen. Bijvoorbeeld `npm run bench -- --weeks 30 --level normaal --bot slim --at 10,20 --detail`. Met `--detail` zie je per week waar het geld van jou en van de concurrenten vandaan komt. Met `--race 200` speel je vrij spel vanaf week 1, zoals in het origineel: elk spel loopt door tot iemand het doel haalt, hoogstens 200 weken. Het script gebruikt Chrome. Staat Chrome niet op de gewone plaats, geef dan het pad mee met `CHROME=/pad/naar/chrome`.

## Licentie

MIT. Zie [LICENSE](LICENSE).
