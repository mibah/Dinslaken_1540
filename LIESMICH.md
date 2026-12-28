# Dinslaken 1540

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
- O: Liste der 18 Orte, Enter reist hin
- Pause (P), dann B: Bildschärfe automatisch oder immer voll

## Handy und Tablet

Linker Daumen läuft (Stick), wischen dreht den Blick. Knöpfe: Springen, Schnell, Fliegen, im Flug Hoch, Runter, Landen. Leute und Infotafeln über die Knöpfe, die in der Nähe erscheinen.

## Umland

Hiesfeld, Lohberg, Bruch und Landwehr liegen im echten Maßstab östlich und nördlich der Stadt. Lageplan in `src/landplan.js`, Gelände in `src/land.js`, Bauten in `src/hiesfeld.js`, Texte in `src/landtexte.js`. Auf der Karte (M) schaltet U zwischen Stadt und Umland um.
