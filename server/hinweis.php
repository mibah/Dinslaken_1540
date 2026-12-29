<?php
// Nimmt Hinweise aus dem Dinslaken-Spiel an und schickt sie als Mail mit Bild an EINE feste Adresse.
// Hochladen nach: mikelbahn.de/hinweis.php. Anpassen muss man nur die drei Zeilen hier:
const AN       = 'info@mikelbahn.de';                 // Empfaenger, kommt nie aus der Anfrage
const VON      = 'info@mikelbahn.de';                 // Absender, muss ein eigenes Postfach sein
const ERLAUBT  = ['https://mibah.github.io', 'https://mikelbahn.de', 'https://www.mikelbahn.de'];

const JE_VIERTELSTUNDE = 10;   // Hinweise je Absender in 15 Minuten
const JE_TAG           = 60;   // Hinweise je Absender am Tag
const ALLE_AM_TAG      = 100;  // Obergrenze fuer alle zusammen: so kann das Postfach nicht volllaufen
const BILD_MAX         = 2000000;

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Vary: Origin');

function ende(int $code, string $grund): void { http_response_code($code); echo json_encode(['ok' => $code === 200, 'grund' => $grund], JSON_UNESCAPED_UNICODE); exit; }

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origin, ERLAUBT, true)) ende(403, 'herkunft');
header('Access-Control-Allow-Origin: ' . $origin);
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { header('Access-Control-Allow-Methods: POST'); http_response_code(204); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') ende(405, 'nur POST');
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > BILD_MAX + 100000) ende(413, 'zu gross');

// Nur reiner Text, begrenzte Laenge, keine Steuerzeichen
function feld(string $name, int $max, bool $zeilen): string {
  $v = $_POST[$name] ?? '';
  if (!is_string($v) || !mb_check_encoding($v, 'UTF-8')) return '';
  $v = str_replace(["\r\n", "\r"], "\n", $v);
  $v = preg_replace($zeilen ? '/[^\P{C}\n]/u' : '/\p{C}/u', $zeilen ? '' : ' ', $v) ?? '';
  return trim(mb_substr($v, 0, $max, 'UTF-8'));
}
if (feld('webseite', 50, false) !== '') ende(200, 'danke');          // Falle: Menschen sehen dieses Feld nicht
$text = feld('text', 1500, true);
$wer  = feld('wer', 120, false);
$info = feld('info', 1500, true);
$titel = feld('titel', 120, false);
if (mb_strlen($text, 'UTF-8') < 3) ende(422, 'text fehlt');

// Keine Links in der Mail: die Link-Zeilen des Spiels fallen weg, Adressen im uebrigen Text werden ersetzt
function ohne_links(string $v): string {
  return preg_replace('~(?:\b[a-z][a-z0-9+.-]*://|\bwww\.|\bmailto:)\S+|(?<![@\w.-])(?:[\p{L}\p{N}-]+\.)+\p{L}{2,}(?![\p{L}\p{N}@-])(?:/\S*)?~iu', '[Link entfernt]', $v) ?? '';
}
$info  = preg_replace('~^(?:Karte|Im Spiel ansehen|Bild):.*(?:\n|$)~mu', '', $info) ?? '';
$text  = ohne_links($text);
$wer   = ohne_links($wer);
$info  = trim(ohne_links($info));
$titel = ohne_links($titel);

// Zaehler gegen Fluten. Gemerkt wird keine IP, nur ein taeglich wechselnder Kurzcode, aelter als ein Tag fliegt raus.
$datei = __DIR__ . '/hinweis-zaehler.php';
$h = @fopen($datei, 'c+');
if (!$h || !flock($h, LOCK_EX)) ende(503, 'zaehler');
$roh = stream_get_contents($h);
$d = json_decode(substr((string)$roh, strlen("<?php exit; ?>\n")), true);
if (!is_array($d) || !isset($d['salz'], $d['tag'], $d['l']) || $d['tag'] !== date('Y-m-d')) $d = ['salz' => bin2hex(random_bytes(16)), 'tag' => date('Y-m-d'), 'l' => []];
$ich = substr(hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $d['salz']), 0, 16);
$jetzt = time();
$meine = array_filter($d['l'], fn($e) => $e[1] === $ich);
$kurz  = array_filter($meine, fn($e) => $e[0] > $jetzt - 900);
$voll = count($d['l']) >= ALLE_AM_TAG || count($meine) >= JE_TAG || count($kurz) >= JE_VIERTELSTUNDE;
if (!$voll) { $d['l'][] = [$jetzt, $ich]; $neu = "<?php exit; ?>\n" . json_encode($d); rewind($h); ftruncate($h, 0); if (fwrite($h, $neu) === false) ende(503, 'zaehler'); fflush($h); }
flock($h, LOCK_UN); fclose($h);
if ($voll) ende(429, 'zu viele');

// Bild pruefen und neu schreiben: Was in die Mail kommt, ist sicher ein frisches JPEG und sonst nichts
$bild = null;
$f = $_FILES['bild'] ?? null;
if (is_array($f) && ($f['error'] ?? 1) === UPLOAD_ERR_OK && is_string($f['tmp_name']) && is_uploaded_file($f['tmp_name']) && $f['size'] <= BILD_MAX && function_exists('imagecreatefromjpeg')) {
  $g = @getimagesize($f['tmp_name']);
  if ($g && $g[2] === IMAGETYPE_JPEG && $g[0] > 0 && $g[1] > 0 && $g[0] <= 2600 && $g[1] <= 2600) {
    $im = @imagecreatefromjpeg($f['tmp_name']);
    if ($im) { ob_start(); imagejpeg($im, null, 84); $bild = ob_get_clean() ?: null; }
  }
}

// Mail zusammensetzen. In den Kopfzeilen steht nichts aus der Anfrage ausser dem kodierten Betreff.
$inhalt = $text . "\n\n" . ($wer !== '' ? "Von: $wer\n\n" : '') . $info . "\n\n(" . ($bild ? 'Bild haengt an.' : 'Ohne Bild.') . " Geschickt aus dem Spiel, Absender ungeprueft.)\n";
$grenze = 'dinslaken-' . bin2hex(random_bytes(12));
$kopf = implode("\r\n", ['From: Dinslaken-Spiel <' . VON . '>', 'MIME-Version: 1.0', 'Content-Type: multipart/mixed; boundary="' . $grenze . '"']);
$b = "--$grenze\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($inhalt));
if ($bild) $b .= "--$grenze\r\nContent-Type: image/jpeg; name=\"stelle.jpg\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"stelle.jpg\"\r\n\r\n" . chunk_split(base64_encode($bild));
$b .= "--$grenze--\r\n";
$betreff = '=?UTF-8?B?' . base64_encode(mb_strcut($titel !== '' ? $titel : 'Dinslaken: Hinweis', 0, 44, 'UTF-8')) . '?=';
if (!@mail(AN, $betreff, $b, $kopf, '-f' . VON)) ende(502, 'mail');
ende(200, 'danke');
