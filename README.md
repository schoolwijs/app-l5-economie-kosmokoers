# Kosmokoers

Een handelsspel voor de les economie in het 4e jaar secundair onderwijs (Vlaanderen). Er is ook een eenvoudige versie voor het 5e en 6e leerjaar.

Je leidt een klein handelsbedrijf met één ruimteschip. Je koopt goederen op een planeet waar ze goedkoop zijn en verkoopt ze op een planeet waar ze duur zijn. Voor je vertrekt, zie je wat elk goed op elke planeet kost. Je betaalt loon, brandstof en heffingen. Je kiest zelf of je leent (bij de bank of bij het dure Flitskrediet), spaart, je lading verzekert, aandelen koopt of investeert in een tankstation of landingsplatform. Zes andere bedrijven doen hetzelfde. Na 10, 20 of 30 weken wint het bedrijf met de hoogste nettowaarde.

Elke week stelt de econoom één vraag over wat er net gebeurde: vraag en aanbod, winst, vaste en variabele kosten, nettowaarde, heffingen, prijs en vraag, rente, risico en verzekering, winst in procent en de beurs. Een fout antwoord krijgt uitleg en komt later terug.

## Twee versies: Kadet en Kapitein

Bij de start kies je een versie.

- **Kapitein** is het volledige spel, zoals hierboven.
- **Kadet** is eenvoudiger, voor het 5e en 6e leerjaar. Er zijn 4 tabbladen (Markt, Reizen, Bank, Stand) en 6 goederen: elke planeet maakt er één. Loon en brandstof betaal je vanzelf als je vertrekt. Er zijn geen heffingen, geen beurs, geen Flitskrediet en geen investeringen. Sparen, lenen, verzekeren, de ticketprijs en reclame blijven. De weekvragen gaan niet over procenten. Kies je Kadet, dan staat het spel op 10 weken met makkelijke concurrenten. Dat kun je nog veranderen.

Het spel is gemaakt voor [Schoolwijs](https://www.schoolwijs.be). De taal is Nederlands op B1-niveau. Alle bedragen staan in euro.

## Geïnspireerd op Gazillionaire Deluxe

Kosmokoers is geïnspireerd op **Gazillionaire Deluxe** (LavaMind, 1996). Het neemt het idee over van een handelsspel tussen planeten, met beurten van één week. De planeten, goederen, teksten, tekeningen en code zijn nieuw. Dit project bevat geen bestanden van het originele spel en is niet verbonden met LavaMind.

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
- **Sterkte van de concurrenten**: makkelijk, normaal (standaard) of moeilijk.
- **Versie**: Kadet (eenvoudig, 5e–6e leerjaar), Kapitein (volledig) of Leerling kiest (standaard). Kies je Kadet of Kapitein, dan ziet de leerling geen keuze.

Oefent een leerling vrij, dan kiest de leerling deze instellingen zelf.

## Lokaal bekijken

Open `index.html` in een browser. Zonder Schoolwijs bewaart het spel de voortgang in de browser.

Wil je het spel als apart venster? Installeer [Node.js](https://nodejs.org) en typ in deze map `npm install` en daarna `npm start`. Het venster toont hetzelfde `index.html`.

Zelftest: `npx electron . --self-test verslag.json` speelt het spel automatisch en schrijft een verslag. Ligt er een `mechanics.json` naast (een lijst met spelwaarden, zoals `{"version":1,"values":[{"name":"import tax","value":3}]}`), dan meet de zelftest die waarden in het spel en zet ze ernaast.

Voor een automatische test open je `index.html?selftest`. De uitkomst verschijnt als JSON op de pagina.

## Licentie

MIT. Zie [LICENSE](LICENSE).
