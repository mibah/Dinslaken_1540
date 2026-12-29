<div align="center">

# 🏰 Dinslaken 1540 & 2000 🏭

**Eine Stadt, zwei Zeiten: begehbar in 3D, direkt im Browser.**

Vom heißen Dürresommer der Tuchmacherstadt bis zur Zeche Lohberg um die Jahrtausendwende.

### [▶ 1540 spielen](https://mibah.github.io/Dinslaken_1540/?jahr=1540)  ·  [▶ 2000 spielen](https://mibah.github.io/Dinslaken_1540/?jahr=2000)

![Dinslaken 1540](daten/titel1540.jpg)

![Dinslaken 2000](daten/titel2000.jpg)

</div>

## Zeitsprung

Der Knopf „Zeitsprung“ auf der Startseite (oder `Z`, auch in der Pause) wechselt zwischen 1540 und 2000.

| | 1540 | 2000 |
|---|---|---|
| **Neustraße** | ![Neustraße 1540](bilder/1540-neustrasse.jpg) | ![Neustraße 2000](bilder/2000-neustrasse.jpg) |
| **Rittertor** | ![Rittertor 1540](bilder/1540-rittertor.jpg) | ![Rittertor 2000](bilder/2000-rittertor.jpg) |
| **Hiesfeld** | ![Dorfkirche 1540](bilder/dorfkirche.jpg) | ![Hiesfelder Markt 2000](bilder/2000-hiesfeld.jpg) |
| **Voswinckelshof** | ![Voswinckelshof 1540](bilder/1540-voswinckelshof.jpg) | ![Voswinckelshof 2000](bilder/2000-voswinckelshof.jpg) |

### Der Neutorplatz: derselbe Blick, zwei Zeiten

| 1540: Neutor, Graben und freies Feld | 2000: Neutorplatz mit Kiosk, Pavillon und Gaststätte Maaß |
|---|---|
| ![Neutor 1540](bilder/1540-neutor.jpg) | ![Neutorplatz 2000](bilder/2000-neutor.jpg) |

![Gaststätte Maaß](bilder/2000-maass.jpg)

## Dinslaken 2000

| VfB-Platz (Dorotheen-Kampfbahn) | Schlackeberg | Zeche Lohberg |
|---|---|---|
| ![VfB Lohberg](bilder/2000-vfb.jpg) | ![Schlackeberg](bilder/2000-schlackeberg.jpg) | ![Zeche Lohberg](bilder/2000-zeche.jpg) |

**Burgtheater**, die Freilichtbühne seit 1934:

![Burgtheater](bilder/2000-burgtheater.jpg)

55 Orte mit Infotafeln, dazu Autos, Straßenbahn 903 und Züge. Die Personen sind erfunden.

## Dinslaken 1540

![Der Altmarkt](bilder/markt.jpg)

| Burg Dinslaken | St. Vincentius | Windmühle |
|---|---|---|
| ![Burg](bilder/burg.jpg) | ![Kirche](bilder/kirche.jpg) | ![Windmühle](bilder/muehle.jpg) |

### Das Umland

Hiesfeld, Lohberg, Bruch und Landwehr liegen im echten Maßstab östlich und nördlich der Stadt.
Auf der Karte (`M`) schaltet `U` zwischen Stadt und Umland um.

![Karte des Umlands](bilder/umlandkarte.jpg)

| Haus Hiesfeld | Dorfkirche Hiesfeld |
|---|---|
| ![Haus Hiesfeld](bilder/haus-hiesfeld.jpg) | ![Dorfkirche Hiesfeld](bilder/dorfkirche.jpg) |

## Was es zu entdecken gibt

- 🗺️ **Infotafeln** an 29 Orten (1540) und 55 Orten (2000)
- 💬 **Bewohner zum Ansprechen**, mit Gesprächen und einer Chronik samt Quellen
- ✅ **Ehrlich gekennzeichnet**, was belegt, gedeutet oder erfunden ist (Taste `Q`)
- 🕊️ **Flugmodus**, Tageszeiten und Karte
- 📱 Läuft am **Rechner, Handy und Tablet**

## Steuerung

| Taste | Aktion | Taste | Aktion |
|---|---|---|---|
| `W` `A` `S` `D` | laufen | `M` | Karte |
| Maus, `←` `→` | umsehen, drehen | `J` | Chronik |
| `Umschalt` | rennen | `T` | Tageszeit |
| `Leertaste` | springen | `L` | Ortsnamen an/aus |
| `U` (auf der Karte) | Stadt / Umland bzw. Innenstadt / Gebiet | `H` | Tastenhilfe |
| `Z` (Start, Pause) | Zeitsprung 1540 ↔ 2000 | | |
| `E` | reden, Treppen | `O` | Ortsliste, `Enter` reist hin |
| `F` | fliegen/landen (`Leertaste` hoch, `C` runter) | `P` | Pause (dann `B`: Bildschärfe) |
| `R` / `I` | Infotafel zum Ort | `Q` | Quellen |
| `V` | Hinweis schicken | | |

**Handy und Tablet:** Linker Daumen läuft (Stick), Wischen dreht den Blick. Knöpfe für Springen, Schnell und Fliegen; Leute und Infotafeln über die Knöpfe, die in der Nähe erscheinen.

## Offline spielen

Repository herunterladen und `seite/index.html` doppelklicken. Kein Server, kein Internet nötig.

## Entwickeln

```sh
npm install --legacy-peer-deps
node werkzeug/bauen.mjs          # baut nach seite/
```

| Pfad | Inhalt |
|---|---|
| `src/plan.js` | Grundriss: Straßen, Gräben, Mauer, Hausreihen, Tore |
| `src/dialoge.js` | Leute, Gespräche, Chronik mit Quellen |
| `src/haus.js`, `src/denkmal.js` | Häuser, Kirche, Burg, Tore |
| `src/boden.js`, `src/pflanzen.js`, `src/himmel.js` | Gelände, Bäume, Tageszeiten |
| `src/landplan.js`, `src/land.js` | Umland: Lageplan und Gelände |
| `src/hiesfeld.js`, `src/landtexte.js` | Umland: Bauten und Texte |
| `src/neu/` | die ganze Welt von 2000 (Details in [LIESMICH.md](LIESMICH.md)) |
| `src/meldung.js`, `server/hinweis.php` | „Hinweis schicken“ aus dem Spiel |
| `src/aera.js` | Wechsel zwischen den Zeiten |
| `src/leute.js`, `src/main.js` | Verhalten der Bewohner, Steuerung und Spielablauf |
| `src/savona/`, `daten/` | übernommene Module; Figuren, Texturen, Klänge |

Die Seite wird aus dem Branch `gh-pages` veröffentlicht. Nach einem Neubau und Commit:

```sh
git subtree split --prefix seite -b gh-pages
git push origin gh-pages
```

## 🤝 Mitmachen erwünscht

Ihr kennt Dinslaken und wisst etwas, das hier noch fehlt oder nicht stimmt? Wie ein Haus aussah, wo ein Laden war, eine Geschichte, ein altes Foto? Zusammenarbeit ist ausdrücklich erwünscht, denn nur so kommen die Details hinein.

**Nehmt Kontakt auf:** direkt im Spiel mit Taste `V` oder im Pausenmenü über „Hinweis schicken“. Das Spiel macht ein Bild der Stelle, ihr schreibt dazu, was fehlt. Oder [hier ein Issue eröffnen](https://github.com/mibah/Dinslaken_1540/issues/new).

Was beim Abschicken passiert, steht in den [Datenschutzhinweisen](DATENSCHUTZ.md).

## Rechte und Dank

- Figuren, Bewegungen, Schilder, Baumformen und Musik aus [„Savona, 1525“](https://github.com/mirkodandrea/savona-1525) von mirkodandrea, hier angepasst: Code [MIT](src/savona/LICENSE-MIT.txt), Inhalte CC BY 4.0
- Texturen: [Poly Haven](https://polyhaven.com) und [ambientCG](https://ambientcg.com) (CC0)
- Kartendaten © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende (ODbL), Höhenlinien nach [OpenTopoMap](https://opentopomap.org) (CC BY-SA) mit SRTM
- Luftbild 1998: © Regionalverband Ruhr, [dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0)
- Umland: Klevisches Kataster, Kirchspiel Hiesfeld, nach 1738 (Landesarchiv NRW)
- Grundriss nach dem Plan bei R. Stampfuß, *Stadtgeschichte von Dinslaken*, 1973, S. 27
