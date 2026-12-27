<div align="center">

# 🏰 Dinslaken 1540

**Eine begehbare 3D-Stadt im Browser.**

Ein heißer Sommer am Niederrhein. Seit Monaten kein Regen, die Mühle steht,
und die kleine Tuchmacherstadt will zur Hanse. Lauft hinein und fragt die Leute.

### [▶ Jetzt spielen](https://mibah.github.io/Dinslaken_1540/)

![Der Altmarkt](bilder/markt.jpg)

</div>

| Burg Dinslaken | St. Vincentius | Windmühle |
|---|---|---|
| ![Burg](bilder/burg.jpg) | ![Kirche](bilder/kirche.jpg) | ![Windmühle](bilder/muehle.jpg) |

## Was es zu entdecken gibt

- 🗺️ **18 historische Orte** mit Infotafeln: *Um 1540* und *Heute*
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
| `E` | reden, Treppen | `O` | Ortsliste, `Enter` reist hin |
| `F` | fliegen/landen (`Leertaste` hoch, `C` runter) | `P` | Pause (dann `B`: Bildschärfe) |
| `R` / `I` | Infotafel zum Ort | `Q` | Quellen |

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
| `src/leute.js`, `src/main.js` | Verhalten der Bewohner, Steuerung und Spielablauf |
| `src/savona/`, `daten/` | übernommene Module; Figuren, Texturen, Klänge |

Die Seite wird aus dem Branch `gh-pages` veröffentlicht. Nach einem Neubau und Commit:

```sh
git subtree split --prefix seite -b gh-pages
git push origin gh-pages
```

## Rechte und Dank

- Figuren, Bewegungen, Schilder, Baumformen und Musik aus [„Savona, 1525“](https://github.com/mirkodandrea/savona-1525) von mirkodandrea, hier angepasst: Code [MIT](src/savona/LICENSE-MIT.txt), Inhalte CC BY 4.0
- Texturen: [Poly Haven](https://polyhaven.com) und [ambientCG](https://ambientcg.com) (CC0)
- Kartendaten © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende (ODbL)
- Grundriss nach dem Plan bei R. Stampfuß, *Stadtgeschichte von Dinslaken*, 1973, S. 27
