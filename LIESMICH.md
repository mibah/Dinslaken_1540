# Dinslaken 1540 und 2000

Begehbare 3D-Stadt im Browser. Quellen, Annahmen und Erfundenes stehen im Spiel unter `Q`.

## Spielen
`seite/index.html` doppelklicken (Chrome, Edge, Firefox oder Safari am Rechner). Kein Server, kein Internet nötig.

WASD laufen · Maus umsehen · Pfeil links/rechts drehen ohne Maus · Umschalt rennen · Leertaste springen · E reden und Treppen · M Karte · J Chronik · T Tageszeit · P Pause

## Ändern
    npm install --legacy-peer-deps
    node werkzeug/bauen.mjs

- `src/plan.js` Grundriss: Straßen, Gräben, Mauer, Hausreihen, Tore
- `src/dialoge.js` Leute, Gespräche, Chronik mit Quellen
- `src/haus.js`, `src/denkmal.js` Häuser, Kirche, Burg, Tore
- `src/boden.js`, `src/pflanzen.js`, `src/himmel.js` Gelände, Bäume, Tageszeiten
- `src/leute.js` Verhalten der Bewohner, `src/main.js` Steuerung und Spielablauf
- `src/savona/` übernommene Module, `daten/` eingebettete Figuren, Texturen, Klänge

## Rechte
Figuren, Bewegungen, Schilder, Baumformen und Musik stammen aus „Savona, 1525“ von mirkodandrea
(https://github.com/mirkodandrea/savona-1525): Code MIT, Inhalte CC BY 4.0, hier angepasst.
Texturen Poly Haven und ambientCG (CC0). Kartendaten © OpenStreetMap-Mitwirkende (ODbL).
Grundriss nach dem Plan bei R. Stampfuß, Stadtgeschichte von Dinslaken, 1973, S. 27.

## Neue Tasten

- F: fliegen und landen (Leertaste hoch, C runter, Umschalt schnell)
- R: Infotafel zum Ort (I geht auch)
- L: Ortsnamen (Schildchen) an und aus
- O: Liste der Orte, Enter reist hin
- Pause (P), dann B: Bildschärfe automatisch oder immer voll
- V: Hinweis schicken (Bild, Beschreibung, Koordinaten)

## Hinweise von Spielern

Taste V oder im Pausenmenü „Hinweis schicken“ (`src/meldung.js`). Das Spiel macht ein Bild, der Spieler schreibt dazu und kann im Bild etwas einkreisen. Dann öffnet sich sein Mailprogramm; das Bild liegt in der Zwischenablage und wird mit Strg+V eingefügt (am Handy hängt es über „Mit Bild teilen“ gleich dran). In der Mail stehen Text, Koordinaten und einem Link wie `?jahr=2000&ort=1366,-1481,0,1.40,0.05,2`, der genau an diese Stelle führt (x, z, Höhe über dem Boden, Blick, Neigung, Tageszeit). Die Empfängeradresse dafür steht oben in `index.html` in der Zeile `hinweis-mail`.

„Abschicken“ geht ohne Mailprogramm, wenn `server/hinweis.php` auf dem eigenen Webspace liegt (hier `https://mikelbahn.de/hinweis.php`, Zeile `hinweis-server` in `index.html`; leer lassen schaltet den Knopf ab). Die Datei schickt nur an die fest eingetragene Adresse, prüft und schreibt das Bild neu, nimmt nur Anfragen von den eingetragenen Seiten an und begrenzt die Menge (10 je Viertelstunde und Absender, 100 am Tag insgesamt). Für die Zählung legt sie `hinweis-zaehler.php` daneben, darin steht ein täglich wechselnder Kurzcode, keine IP-Adresse. Hinweise selbst speichert sie nicht.

## Handy und Tablet

Linker Daumen läuft (Stick), wischen dreht den Blick. Knöpfe: Springen, Schnell, Fliegen, im Flug Hoch, Runter, Landen. Leute und Infotafeln über die Knöpfe, die in der Nähe erscheinen.

## Umland

Hiesfeld, Lohberg, Bruch und Landwehr liegen im echten Maßstab östlich und nördlich der Stadt. Lageplan in `src/landplan.js`, Gelände in `src/land.js`, Bauten in `src/hiesfeld.js`, Texte in `src/landtexte.js`. Auf der Karte (M) schaltet U zwischen Stadt und Umland um.

## Zwei Zeiten

Der Knopf „Zeitsprung“ auf der Startseite (oder Z, auch in der Pause) wechselt zwischen 1540 und 2000. Mit `?jahr=2000` am Ende der Adresse startet die Seite direkt im Jahr 2000. Beide Zeiten stecken in denselben Dateien.

Die Welt von 2000 liegt in `src/neu/`: `stadt.js` und `daten.js` Grundriss, `haeuser2.js` Häuser, `brunnen.js` Stadtbrunnen auf dem Altmarkt, `neutor.js` Neutorplatz mit Kiosk, Pavillon, Gaststätte Maaß und Ladenzeile, `denkmal2.js` Zeche, Kirchen, Rathaus, Bahnhof und Trabrennbahn, `verkehr2.js` Autos und Bahnen, `kleinkram2.js` Laternen, Läden und Haltestellen, `kleidung2.js` Kleidung und Frisuren, `nachtrag.js` Stadtkirche, Rittertor, Neutor, Sportplatz, Realschule, Polizei und Südlager, `nachtrag2.js` Hünxer Straße und die Kirchen der Stadtteile, `nachtrag3.js` Lohberger Park und Haus Hiesfeld, `nachtrag4.js` Burg, Bäckerei Schollin, Sparkasse, Post, Hotel garni, Bolzplatz und Spielplatz Talstraße, Mauer am VfB, Haltestelle am Neutor, Gesamtschule, `garten.js` Garten hinter der Adler-Apotheke, `nachtrag5.js` Adler-Apotheke, Zorbas, Eiscafé am Altmarkt, Johannahaus und die Ecke Karl-Heinz-Klingen-/Krengelstraße, `gehwege.js` Gehwege und Querungen für die Fußgänger, `nachtrag6.js` Freizeitbad Volkspark, Eissporthalle, Volksparkschule und Platz am Baßfeldshof, `haeuser98.js` genaue Grundrisse für Altstadt, Siedlung am Stadtbad, Elisabethstraße, Karl-Heinz-Klingen-Straße und Industriestraße, `reihen98.js` Hausreihen in Lohberg und um die Talstraße, `rechteck.js` begradigt grobe Umrisse, `siedlung98.js` Aussehen der Zechensiedlung und der Talstraße, `tal98.js` Balkone, Kindergarten Talstraße und die Ampelkreuzung Augustastraße, `lohmarkt.js` Marktplatz Lohberg, `augusta98.js` Aldi, Netto, Haltestelle Industriestraße und Schulhof der Elisabethschule, `industrie98.js` Eingänge an der Industriestraße 23 bis 33, `ball.js` Fußball auf dem Bolzplatz, `strassen98.js` Breiten, Namen und fehlende Stücke der Straßen, `texte.js` Leute, Infotafeln, Chronik und Quellen.
`luft98.js` hält fest, welche Häuser 1998 schon standen, ihre Dachfarben und die Baumkronen. Luftbild 1998: © Regionalverband Ruhr, dl-de/by-2-0.
Grundriss 2000: Kartendaten © OpenStreetMap-Mitwirkende (ODbL), SRTM, Kartendarstellung © OpenTopoMap (CC-BY-SA).

## Voswinckelshof und Burgtheater (2000)

- `src/neu/museum.js`: Voswinckelshof mit Anbau von 1999, Platz, Rest der Stadtmauer, Bollwerkskath. Grundriss nach OpenStreetMap, Ansichten nach Fotos bei Wikimedia Commons (2005, 2010, 2019).
- `src/neu/theaterplan.js`: Bögen, Bühne und Höhen des Burgtheaters. `src/neu/theater.js`: Bänke, Treppen, Bühne, Mauern.
- Geschätzt sind Höhen, Tiefe der Mulde, Zahl der Reihen und das genaue Ende des Mauerrests.
