---
layout: pages/default.pug
title: Wenn etwas beim Veröffentlichen schiefgeht
description: Was die Meldungen nach „Publish“ bedeuten, was mit Ihrem Text passiert ist und was Sie tun können.
lang: de
slug: when-a-build-fails
order: 40
---

Sie klicken auf **Publish** (Veröffentlichen), und statt der Erfolgsmeldung erscheint ein roter Kasten. Das ist ärgerlich, aber Ihre Webseite ist nicht kaputt: Sie läuft weiter, und Besucher:innen sehen die letzte Fassung, die funktioniert hat.

Wichtiger ist die Frage, ob Ihre Änderung gespeichert wurde. Das verraten Ihnen die ersten Wörter der Meldung:

| Die Meldung beginnt mit | Ist die Änderung gespeichert? | Ist sie online? |
|---|---|---|
| **Nothing was published** (nichts wurde veröffentlicht) | Nein, sie steht nur im Editor | Nein |
| **The publish could not be completed** (das Veröffentlichen wurde nicht abgeschlossen) | Nicht sicher | Nicht sicher |
| **Your change is saved, but the build failed** (gespeichert, aber der Bau der Webseite ist fehlgeschlagen) | Ja | Noch nicht |
| **Your change is saved** (Ihre Änderung ist gespeichert) | Ja | Nicht immer, der Grund steht im Kasten |

<h2 id="nothing-was-published">Nichts wurde veröffentlicht</h2>

![Ein roter Kasten mit der Überschrift „Nothing was published — this site does not build.“ Darunter steht auf Englisch, dass auch ein Problem in einer anderen Datei die Änderung aufhält und dass die Änderung noch da ist. Am Ende steht ein Link zu dieser Hilfe](/images/nothing-published.png)

Nera Pro prüft die ganze Webseite, bevor es etwas veröffentlicht. Diesmal hat es ein Problem gefunden und deshalb aufgehört. Ihr Text steht noch im Editor, aber nur dort. **Schließen Sie die Seite also bitte noch nicht.**

Haben Sie auf **Save** (Speichern) geklickt, steht im Kasten stattdessen **Nothing was saved — this site does not build.** (Nichts wurde gespeichert, diese Webseite lässt sich nicht bauen.) Der Grund ist derselbe, denn auch vor dem Speichern prüft Nera Pro die ganze Webseite, und der Weg heraus auch. Nur klicken Sie am Ende wieder auf **Save**.

1. **Suchen Sie in den Seiteneinstellungen einen roten Hinweis an einem Feld.** Gibt es einen, steckt das Problem in diesem Feld. Korrigieren Sie es, oder machen Sie rückgängig, was Sie dort geändert haben.
2. **Suchen Sie im roten Kasten einen Dateinamen.** Ist es die Seite, die Sie gerade bearbeiten, steckt das Problem in dieser Seite. Ist es eine andere Datei, liegt es nicht an Ihrem Text.
3. **Klicken Sie noch einmal auf Publish**, wenn das Problem behoben ist.

Wenn Sie allein nicht weiterkommen, kopieren Sie Ihren Text in ein eigenes Dokument, bevor Sie die Seite verlassen. Schicken Sie dann der Person, die Ihre Webseite gebaut hat, die ganze Meldung aus dem roten Kasten und den roten Hinweis am Feld, falls es einen gibt.

### Die Webseite hat sich inzwischen geändert

Manchmal steht im Kasten, dass sich die Webseite auf GitHub geändert hat, diese Seite aber nicht (**The site changed on GitHub while you were editing, but this page did not**). Dann hat jemand anderes in der Zwischenzeit etwas veröffentlicht. Klicken Sie einfach noch einmal auf **Publish**, und Ihre Änderung geht durch.

Steht dort **This page changed** (diese Seite wurde geändert), hat jemand dieselbe Seite bearbeitet wie Sie. Ihr Text ist noch da. Öffnen Sie **Show the page as it is now** (Die Seite zeigen, wie sie jetzt ist), übernehmen Sie, was in Ihrer Fassung fehlt, und klicken Sie wieder auf **Publish**.

### Nera Pro konnte GitHub nicht erreichen

Steht im Kasten **The publish could not be completed**, ist die Verbindung zu GitHub abgebrochen, und es ist nicht sicher, ob Ihre Änderung gespeichert wurde. Ihr Text steht noch im Editor. Warten Sie einen Moment und klicken Sie noch einmal auf **Publish**. Steht dort dann **This page changed**, sehen Sie unter **Show the page as it is now** nach, denn vielleicht ist Ihre Änderung schon da.

## Gespeichert, aber der Bau ist fehlgeschlagen

![Der Kasten nach dem Veröffentlichen mit der Überschrift „Your change is saved, but the build failed“: „checked“ und „committed“ sind abgehakt, „build failed“ ist rot und meldet, dass der Bau bei „Render site“ gescheitert ist, „live“ ist leer. Darunter steht ein Link zu dieser Hilfe](/images/build-failed.png)

Die gute Nachricht: Ihre Änderung ist sicher, und Sie müssen nichts noch einmal schreiben. Nur der letzte Teil hat nicht geklappt, nämlich Ihre Webseite neu zusammenzusetzen. Sie sehen das auch unter **Your sites** (Ihre Webseiten), dort steht bei Ihrer Webseite **Build failed** (Bau fehlgeschlagen).

**Lesen Sie zuerst die Zeile unter „build failed“.**

- **The build was cancelled** (der Bau wurde abgebrochen). Jemand hat den Bau gestoppt, oder ein neuerer löst ihn gerade ab. Warten Sie eine Minute: Übernimmt ein neuerer Bau, verschwindet das Rot, und die Überschrift lautet nur noch **Your change is saved**. Bleibt die Meldung stehen, geben Sie sie weiter, wie im nächsten Punkt beschrieben.
- **Etwas anderes,** zum Beispiel **The build job failed at "Render site"**, liegt selten an Ihrem Text, denn den hat Nera Pro schon vorher geprüft. Die Ursache steckt meistens im technischen Teil der Webseite. Deshalb geben Sie es am besten weiter:
  1. Kopieren Sie die Zeile unter **build failed**.
  2. Kopieren Sie die Adresse des Links **View the run on GitHub** (Den Lauf auf GitHub ansehen).
  3. Schicken Sie beides der Person, die Ihre Webseite gebaut hat. Mehr braucht sie für den Anfang nicht.

Ist die Ursache behoben, wird die Webseite neu gebaut, und Ihre Änderung geht von selbst online.

**Glauben Sie, dass es an Ihrer Änderung liegt?** Dann öffnen Sie die Seite, klicken auf **History** (Verlauf), wählen die Fassung vor Ihrer aus und klicken auf **Restore this version** (Diese Fassung wiederherstellen) und danach auf **Restore** (Wiederherstellen). Damit wird die alte Fassung wieder veröffentlicht. Schritt für Schritt ist das in [Eine Änderung rückgängig machen](/de/content/undo-a-change.html) beschrieben.

## Nur gespeichert

Manchmal steht in der Überschrift nur **Your change is saved**, und der letzte Schritt, **live**, bleibt leer. Dann ist nichts schiefgegangen. Den Grund nennt Ihnen der Satz unter den Schritten:

- **Ein neuerer Bau enthält Ihre Änderung** (the newer build includes your change). Beim dritten Schritt steht dann **replaced** (ersetzt). Das passiert, wenn mehrere Änderungen schnell aufeinander folgen, zum Beispiel wenn Sie gleich nach dem Veröffentlichen etwas hochladen. Warten Sie zwei Minuten und sehen Sie unter **Your sites** nach: Steht dort **Published** (veröffentlicht), ist alles online.
- **Die Webseite ist noch nicht veröffentlicht** (not published yet). Nera Pro hat Ihre Änderung gespeichert, aber es gibt noch keine Webseite, die jemand besuchen könnte.
- **Eine andere Plattform betreibt die Webseite** (the platform that hosts this site). Sie baut Ihre Webseite selbst und meldet Nera Pro nicht, wann sie fertig ist. Sehen Sie nach ein paar Minuten auf Ihrer Webseite nach.
- **Es wurde kein Bau gemeldet** (nothing has reported a build). Auch hier sehen Sie am besten nach ein paar Minuten auf Ihrer Webseite nach. Fehlt Ihre Änderung dort, fragen Sie die Person, die Ihre Webseite gebaut hat.
