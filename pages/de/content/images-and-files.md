---
layout: pages/default.pug
title: Bilder und Dateien
description: Ein Foto in eine Seite einfügen, ein PDF verlinken und ersetzen oder löschen, was Sie nicht mehr brauchen.
lang: de
slug: images-and-files
order: 30
---

Fotos laden Sie direkt beim Schreiben hoch. PDFs und alles, was schon auf Ihrer Website liegt, finden Sie unter **Media** (Medien).

## Ein Bild in den Text einfügen

1. Öffnen Sie die Seite im Editor und klicken Sie im Text an die Stelle, an die das Bild gehört.
2. Klicken Sie auf die Schaltfläche mit dem Bild, die letzte über dem Text. Das Fenster **Insert image** (Bild einfügen) öffnet sich.
3. Ist das Bild schon da? Dann weiter mit Schritt 4. Wenn nicht, wählen Sie es unter **Upload an image** (Bild hochladen) aus und klicken Sie auf **Upload** (Hochladen). Nach ein paar Sekunden steht dort **uploaded** (hochgeladen), und das Bild erscheint oben in der Liste.
4. Schreiben Sie unter **Alt text** (Bildbeschreibung), was auf dem Bild zu sehen ist, für Menschen, die es nicht sehen können.
5. Klicken Sie in der Liste auf das Bild. Es steht dann als Zeile im Text, die mit `![` beginnt.
6. Klicken Sie auf **Publish** (Veröffentlichen), wie bei jeder anderen Änderung. In der **Preview** (Vorschau) sehen Sie das Bild schon vorher.

![Das Fenster „Insert image“: oben die Bildbeschreibung „Sunflowers in a flower bed“, darunter die zwei Bilder der Website und unten das Hochladen mit der Schaltfläche „Upload“](/images/insert-image.png)

**Save as** (Speichern unter) bestimmt, wie das Bild auf Ihrer Website heißt. Sie können es so lassen. Liegen die Bilder Ihrer Website in einem Ordner wie im Bild, ergänzen Sie den Ordner: `theme/assets/images/beans.jpg`. Der Teil davor ist je nach Website verschieden, ändern Sie ihn nicht.

## Bilder in den Seiteneinstellungen

Manche Seiten haben ein eigenes Bild, ein Blogbeitrag zum Beispiel das **Cover image** (Titelbild). Klicken Sie neben dem Feld auf die Schaltfläche mit dem Bild und wählen Sie auf dieselbe Weise ein Bild aus. Gibt es daneben ein Feld für die Beschreibung, füllen Sie es auch aus.

## Welche Bilder möglich sind

- **JPEG, PNG, WebP, AVIF, GIF und SVG**, jeweils bis 5 MB. Große Fotos werden für Sie verkleinert.
- **Fotos vom iPhone** sind oft HEIC-Dateien. Nera Pro meldet dann **HEIC photos cannot be shown on a website** (HEIC-Fotos lassen sich auf einer Website nicht zeigen). Exportieren Sie das Foto als JPEG und laden Sie das hoch.
- **Ist eine Datei zu groß,** sagt Nera Pro das, bevor es sie überträgt. Verkleinern Sie das Bild und wählen Sie es noch einmal aus.

## Ein PDF verlinken

1. Wählen Sie unter **Your sites** (Ihre Websites) bei Ihrer Website **Edit pages** (Seiten bearbeiten) und klicken Sie dann auf **Media**.
2. Wählen Sie das PDF unter **Upload a file** (Datei hochladen) aus. Enthält der Name Leerzeichen, ersetzen Sie sie unter **Save as** durch Bindestriche, sonst funktioniert der Link nicht. Klicken Sie dann auf **Upload**.
3. Suchen Sie es in der Liste und klicken Sie auf die erste Schaltfläche daneben, das Klemmbrett. Damit kopieren Sie die Adresse, zum Beispiel `/files/planting-plan.pdf`.
4. Öffnen Sie Ihre Seite und schreiben Sie den Link in den Text: `[Pflanzplan](/files/planting-plan.pdf)`. Besucher sehen die Wörter in den eckigen Klammern.
5. Klicken Sie auf **Publish**.

Manche Websites haben in den Seiteneinstellungen ein Feld für Dokumente mit der Schaltfläche **Upload file** (Datei hochladen). Dort brauchen Sie keinen Link im Text, und die Datei geht online, wenn Sie die Seite veröffentlichen.

## Eine Datei ersetzen oder löschen

![Drei Dateien in der Liste unter „Media“, ein PDF und zwei Bilder. Neben jeder stehen vier Schaltflächen: Klemmbrett, Uhr, zwei Pfeile und Papierkorb](/images/media-files.png)

- **Die zwei Pfeile** ersetzen eine Datei. Die neue übernimmt den Namen der alten, deshalb zeigt jede Seite, die sie verwendet, die neue.
- **Der Papierkorb** löscht eine Datei. Nera Pro sucht vorher die Seiten, die sie verwenden, und listet sie auf. Gibt es welche, ändern Sie zuerst diese Seiten, sonst fehlt dort etwas.
- **Die falsche gelöscht?** Klicken Sie in der Meldung, die dann erscheint, auf **Undo** (Rückgängig). Später finden Sie die Datei am Ende der Liste unter **Recently deleted files** (Zuletzt gelöschte Dateien).

## Gut zu wissen

**Hochladen, Ersetzen und Löschen wirken sofort.** Sie warten nicht auf **Publish**: Ihre Website wird jedes Mal neu gebaut, und etwa eine Minute später ist die Änderung online. Ein neues Bild ist auf einer Seite aber erst zu sehen, wenn Sie es dort eingefügt und die Seite veröffentlicht haben.
