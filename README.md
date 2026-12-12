# Quirrel – Die verlorenen Wegzeichen

Buildless Canvas browser fan game. Existing six-room chapter retained. Version 4 adds eight rooms: wasteland lantern, Boon rescue, Hornet encounter, moss ruins/upstrike, warm-water swimming/diving and a full-word puzzle, two-lamp plural puzzle, lava/pogo traversal, Cornifer's final map.

Controls: arrows, Space jump, A attack (+up/down for vertical attacks), W dash, hold E heal, S wind burst, I inventory, G/Tab map, J journal, T task, Esc pause. Menu buttons support arrow focus and Enter. Remapping remains available. Old default D healing migrates to E once; other custom bindings survive.

localStorage key `quirrel-wegzeichen-v1` retained. Additive fields: maxHealth, maskPieces, shards, journey. Six permanent shards yield two extra health masks. The new journey can be selected from the title or pause menu without deleting old chapter progress. Calm mode remains default; combat/lava health loss is enabled in Adventure mode.

Run `node tests/journey.cjs`. Tests cover both chapter progressions, incorrect solutions, directional attacks, delayed strike timing, Hornet vulnerability, swim/dive velocities, pogo, lava recovery, persistent shards, health, pause, render code paths. Canvas scenes rendered separately for visual inspection. No actual browser playthrough performed in this environment.

Graphics: prior Quirrel animation atlases retained. Built-in image generation supplied `dist/assets/travellers.png` and `dist/assets/wasteland.png`. Prompt briefs: transparent detailed dark-fantasy atlas of Cornifer, Boon, Hornet; monumental windblown insect-kingdom wasteland with eroded arch and flat playable foreground. Generated atlas rendered with explicit sprite bounds; no external runtime requests. Music is original procedural audio. Unofficial fan work.

Version 5: shadow removed from all Quirrel sprite paths and drawn once in world space on the nearest floor/platform below, fading and shrinking with altitude. Four-frame dedicated downward pogo atlas (`dist/assets/quirrel-pogo.png`) replaces horizontal slash poses for downward attacks. Generated using the existing action atlas as identity reference, with windup/downward thrust/extension/rebound, transparent background and no ground shadow. Canvas phase strip visually inspected; shadow projection and animation state selection covered by tests.

Version 6: removed read-aloud controls from both chapters. Full jump impulse is multiplied by sqrt(1.3), producing roughly 30% greater height at unchanged gravity. Title and pause menus share two side-by-side destinations followed by Continue and Settings; removed redundant New Adventure option. Destination travel preserves progression. Added ornamental dark fantasy menu button styling.

Version 7: sixteen connected rooms in Desolate Wastes, Moosboden and Heisse Asche, returning to the surface and the Hallownest tunnel. Ten enemy behaviors follow the original design notes, with four bosses (shore-vulnerable fish, leaping Gumper, poison scorpion, robot alternating a ground slam and a returning thrown club). Four persistent boss signs unlock the tunnel. Added cave transitions, benches/checkpoints, hot-water damage, reading puzzles, three mask shards and an overview map. Additive `state.wastes` preserves previous progress. Title menu uses drawn landscape emblems and unboxed lettering; health uses mask icons. Existing shadow, pogo and jump improvements remain.

Generated assets: `custom-enemies.png` (ten detailed insect/fish designs in a two-row atlas) and `custom-bosses.png` (fish, scorpion, jumping beetle and armored club robot). Runtime atlas clipping separates adjacent artwork; the robot club is drawn separately to support the returning throw. Canvas renders inspected for the surface, water and boss arenas. Extended tests verify cave transitions, puzzle failure/success, all four boss cycles, outbound/return/catch of the club, persistent defeat, passive crawler activation, hot-water respawn and all thirty room render paths. Browser playthrough and HTML/CSS menu visual QA remain unverified because supported browser tooling is unavailable.

Version 8: title-only distant Hallownest landscape with three translucent, softly feathered mist layers moving at different speeds. Removed title-overlay blur and reduced its opacity to reveal the city. Reduced-motion preference freezes the mist. Gameplay scenery and saved progress are unchanged. Canvas title rendered at 0 and 12 seconds; existing progression suite passes. Browser CSS QA remains unavailable.

Title artwork: `dist/assets/hallownest-title.png`, built-in image generation. Prompt: widescreen hand-painted dark-fantasy title background, Hallownest far across a barren grey wasteland, ruined insect-kingdom spires and arches on the right horizon, ash dunes, eroded stones, winding path, rocky lower corners, pearly twilight and muted teal shadows; quiet center for menu overlay, sparse haze, no characters or text. Moving mist is procedural canvas animation in `dist/title-scene.js`.

Version 9: replaced the old flat lantern drawings across all four lantern types with curved glass, shaded aged iron, ornamental braces and a softly flickering ember when lit. Spore lamps retain a green light. Rendering reads existing puzzle flags; interaction anchors and save data are unchanged. Inspected canvas scenes in rooms 0, 6, 11 and 14; syntax and existing progression tests pass. No browser playthrough performed.

Version 10: supersedes the rejected bulbous vector lantern with a transparent illustrated wrought-iron sprite matching the user's supplied Hollow Knight reference: slender black post, fine crown scrollwork and two small pearly lights. Built-in image generation used the supplied example as the style/silhouette reference, requesting one full isolated matte hand-drawn lamp with narrow stem, restrained blue-grey edge accents, no glass vessels or environment. Asset: `dist/assets/iron-lantern.png`. Existing flags control dim/illuminated rendering. Verified the lit and unlit appearance in a rendered room 14 scene; existing tests pass. Browser QA remains unavailable.


## Version 22 – Höhlengrafiken und Gegner-Respawn (21.10.2026)

- Alte Höhlen: detailliertere, texturierte Bitmap-Grafiken für die lesbare Schriftrolle und das Kartenstück.
- Raum „Unter der Brücke“: Die zwei seitlichen Trittsteine erhalten sichtbare felsige Unterbauten bis zum Boden. Ihre Kollisionsflächen und Sprungabstände bleiben gleich. Das Nest ist durch eine stilistisch passende Insekten-Chitinhülle aus dem bestehenden Illustrationsatlas ersetzt.
- Die Sperrtore der sechs Anfangshöhlen nutzen das vorhandene gotische Tor-Asset. Nach dem Entriegeln bleiben seitliche Torpfosten sichtbar, der Durchgang ist offen.
- Normale Gegner der Alten Höhlen, der Zwischenreise und der Wüstenreise erscheinen beim erneuten Betreten eines Raumes wieder. Frühere Einträge in `state.wastes.dead` werden ignoriert und bei Spielstart/Betreten gelöscht. Einmalig besiegte Story-Bosse bleiben dauerhaft besiegt.
- Die Boon-Rettungsquest behält trotz erneut erscheinender Sandwürmer ihren abgeschlossenen Zustand.
- Es wurde **kein** bestehender `localStorage`-Schlüssel umbenannt; Browser-Spielstände bleiben kompatibel.
- Neue gezielte Prüfung: `node tests/respawn.cjs`. Die bisherigen Tests bleiben vorhanden; sie laufen nun unabhängig von früheren `/workspace/sites/...`-Pfaden.

Für lokales Spielen `dist/index.html` öffnen oder `dist/` über einen einfachen lokalen HTTP-Server anbieten. Änderungen wurden **nicht** auf Sites veröffentlicht.

## Version 24 – Flüssigere Quirrel-Animationen (21.10.2026)

- Kurze zeitbasierte Überblendungen für Laufbildwechsel, Sprungphasen, Landung und Angriffe, statt harter Posewechsel. Die bestehenden handgezeichneten Atlanten bleiben erhalten.
- Laufbewegung: weiches Abfedern, leichte dynamische Körperneigung und sanfte Umhang-Nachbewegung. Ein Ruheatem bleibt bei stehender Figur erhalten.
- Dash: leicht gestreckte Bewegungspose; Rückwärtsrolle: vollständige, weich beschleunigte Drehung mit bodennaher Ausrichtung.
- Umhang-Animation optimiert: statt 6-Pixel-Streifen werden 16-Pixel-Streifen verwendet, um die Canvas-Zeichenlast zu reduzieren. Sehr transparente Nachbilder werden direkt gezeichnet.
- Die Animationen respektieren Pause und Raumwechsel; Trefferboxen, Bewegungsgeschwindigkeit, Steuerung, Kollision und Spielstände sind unverändert.
- Eigener Test `node tests/motion.cjs`, zusätzlich zur bisherigen Testsuite. Isolierte Zeichnungen aus den originalen Sprite-Atlanten wurden im Browser erzeugt und geprüft; eine vollständige Spielbrowser-Navigation war in dieser Umgebung gesperrt.

Lokal bereitgestellte Quellversion; **nicht** auf Sites veröffentlicht.


## Version 27 – Hornet als erreichbarer Endkampf

Nach den vier Bosszeichen wartet Hornet im Tunnel nach Hallownest (Raum 18) jetzt als tatsächlicher Bossgegner, nicht mehr nur als NPC. Sie springt, führt Nadelangriffe aus und ist nach der Attacke verwundbar. Nach dem Sieg können Hornet und Cornifer angesprochen und die Kartentruhe geöffnet werden. Das Ende wird nicht mehr ohne Hornet-Kampf erreichbar. Die vier bisherigen Bosszeichen bleiben unverändert. Auch alte Spielstände erhalten diese Begegnung, sofern der Kampf noch nicht gewonnen wurde.


## Version 30 – Optionale Intro- und Extro-Videos

Lege bei Bedarf **`intro.mp4`** und/oder **`extro.mp4`** direkt in den Ordner `dist/` neben `index.html`. Sie sind nicht Teil der gelieferten ZIP und müssen nicht existieren.

- **Neues Spiel**: Intro vor dem Start; **Weiterspielen** beginnt ohne Intro.
- **Spielende**: Nach Hornets Sieg, dem Gespräch mit ihr und dem ersten Öffnen der letzten Kartentruhe wird das Extro abgespielt; anschliessend erscheint der Abschlusstext. Eine bereits abgeschlossene Partie spielt das Extro nicht erneut ab.
- Fehlt ein Video, ist es defekt oder wird die Wiedergabe vom Browser blockiert, wird es automatisch übersprungen. Ein Skip-Button sowie ESC, Leertaste und Enter überspringen das Video jederzeit.
- Die Filmsequenz überlagert das Spiel bildschirmfüllend, unterbricht die Spielsimulation und dämpft die prozedurale Musik. Die Lautstärke des Videos richtet sich nach den Einstellungen. Nach dem Video wird die Musiklautstärke wiederhergestellt.
- Beim lokalen Test am zuverlässigsten `dist/` über einen HTTP-Server öffnen. Beim Deployment beide MP4-Dateien zusammen mit den übrigen Dateien aus `dist/` hochladen.
- Filmdateien sollten browserkompatibles MP4 verwenden (H.264-Video und AAC-Ton). Die Videos sind optional, Spielstände und Bosslogik bleiben erhalten.


## Version 32 – Gegnerstärke und Rastplätze (24.10.2026)

- Kleine Standardkäfer in den Alten Höhlen sowie die kleinen Sandwürmer der Zwischenreise verursachen 1 statt 2 Masken Schaden.
- In der Wüstenreise verursachen die kleinen Gegnertypen 1 (Flieger), 2 (Hinterhalt), 4 (kleiner Springer) und 7 (Wandkrabbler) bei Kontakt 1 Maske Schaden. Grössere Kreaturen, Spezialangriffe und Bosse behalten ihre bisherigen Werte.
- Die Rastbänke wurden aus den Bossräumen 18 (Hornet), 21 (Blubberfisch), 26 (Skorpion) und 28 (Schläger) entfernt. Die Bossräume 4, 8 und 22 waren bereits ohne Bank. Rastbänke in anderen Räumen sowie Boss-Sieg-Checkpoints und bestehende Speicherstände bleiben unverändert.
- Test: `node tests/balance.cjs` sowie die bestehende Testsuite.

## Version 35 – Sieg-Abspann und Rückkehr in den letzten Höhlenraum (24.10.2026)

Nach dem Sieg über Hornet, dem Gespräch mit ihr und dem ersten Öffnen der letzten Kartentruhe läuft wie bisher optional `extro.mp4`. **Danach** wird ein eigener, zum Spiel passender Abschlussschirm angezeigt: „Du hast gewonnen!“, Zusammenfassung der Reise, Bosszeichen, Geo und „Danke fürs Spielen“.

- Der Button **„Zurück zu den Höhlen“** führt ins friedliche Endgebiet **„Der Tunnel nach Hallownest“** (Raum 18), wo Quirrel nach dem Abspann frei weiterlaufen, Hornet und Cornifer ansprechen und erkunden kann.
- Besiegte Bosse, gesammelte Bosszeichen und der abgeschlossene Spielstand bleiben gespeichert. Hornet wird dort nicht erneut zum Gegner.
- Beim erneuten Öffnen der Truhe erscheint nur der Sieg-Abspann; das Extro wird **nicht erneut** gespielt.
- Wenn `extro.mp4` fehlt, defekt ist oder übersprungen wird, erscheint der Sieg-Bildschirm trotzdem.
- Die bisherigen optionalen `intro.mp4`/`extro.mp4` werden nach wie vor direkt in `dist/` neben `index.html` erwartet und sind nicht Teil des ZIP-Downloads.
- Neuer gezielter Test: `node tests/finale.cjs` (Abspann, Rückkehr, gespeicherter Sieg, kein doppeltes Video, fehlendes Video). Die übrigen Tests bestehen ebenfalls.

## Version 40 – Illustrierte Gegenstände und keine Parallaxe (29.10.2026)

- Neue Bitmap-Grafiken aus der vom Nutzer genehmigten Vorschau: Stein, Pilz, Blume, Glocke, Hebel. Die fünf freigestellten Bilder liegen als `dist/assets/item_*.png` vor und werden mit ihrem vorhandenen Interaktionsanker am Boden gezeichnet.
- `dist/asset-overrides.js` ist **das letzte** geladene Skript. Es ersetzt die Zeichnung der fünf Gegenstandstypen, inklusive `expBell` und `expLever`, nach allen bestehenden älteren Grafik-Overrides. So wird der alte einfache Canvas-Look tatsächlich ersetzt.
- **Parallaxe überall aus:** In den Alten Höhlen und im Bossraum bleibt der gemalte Hintergrund bei Spielerbewegung fest stehen. Der Moosboden nutzt wieder nur eine feste Landschaft, ohne zusätzliche verschobene Vorder-/Hintergrundebenen. Auch die Helligkeits-/Strukturelemente im Endraum verschieben sich nicht mehr mit der Spielerposition. Dekorative Animationen wie Staub und Licht sind keine Parallaxen und bleiben erhalten.
- Die Dateiversionen `visuals.js?v=40`, `wastes.js?v=40` und `asset-overrides.js?v=40` verhindern, dass der Browser alte Skripte aus dem Cache verwendet.
- Browser: Fünf Bitmap-Dateien erfolgreich geladen, echte Spiel-Canvasbilder von Pilzgarten und Glockenhalle gerendert, dazu statische Hintergrundpixel bei zwei verschiedenen Spielerpositionen in Räumen 2, 3, 19 und 18 verglichen (identisch). Bestehende automatisierte Spieltests bestanden.
- Keine Änderung an Rätseln, Gegner-Kollisionen oder Speicherständen. `intro.mp4` und `extro.mp4` bleiben optionale externe Dateien im `dist/`-Ordner.


## Version 41 – Vordergrundobjekte und dezente Hinweise (29.10.2026)

- Stein und Pilz im Pilzgarten dezent vergrössert, minimal zum vorderen Boden hin positioniert, mit Bodenkontaktschatten und zurückhaltender Lichtkante. Die freigegebenen PNG-Illustrationen bleiben erhalten.
- Interaktionshinweise wie „↑ Stein aufheben“ ohne schwarze Box am unteren Bildrand knapp über den Tastenhilfen. Kurze Statusmeldungen ebenso rahmenlos darüber.
- Rätsel-Lesefenster, Interaktionslogik, Kollisionen, Spielstände, alle bisherigen Inhalte und deaktivierte Parallaxe unverändert.
- Automatisierte Tests bestanden, isolierte Browservorschau der Spielgrafiken und CSS geprüft.
