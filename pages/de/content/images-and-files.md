---
layout: pages/default.pug
title: Bilder und Dateien
description: Wie Sie ein Foto in eine Seite einfügen, ein PDF verlinken, Dateien ersetzen oder löschen und sehen, wie viel Speicherplatz noch frei ist.
lang: de
slug: images-and-files
order: 30
---

Mit einem guten Foto liest sich eine Seite gleich viel angenehmer. Fotos laden Sie direkt dort hoch, wo Sie schreiben, nämlich im Editor. PDFs und alles andere, was schon auf Ihrer Webseite liegt, finden Sie unter **Media** (Medien).

Vor dem Löschen müssen Sie dabei keine große Angst haben, denn gelöschte Dateien lassen sich zurückholen.

## Ein Bild in den Text einfügen

1. Öffnen Sie die Seite im Editor und klicken Sie im Text an die Stelle, an die das Bild gehört.
2. Klicken Sie auf die Schaltfläche mit dem Bild, die letzte über dem Text. Das Fenster **Insert image** (Bild einfügen) öffnet sich.
3. Ist das Bild schon da? Dann geht es mit Schritt 4 weiter. Wenn nicht, wählen Sie es unter **Upload an image** (Bild hochladen) aus und klicken Sie auf **Upload** (Hochladen). Nach ein paar Sekunden steht dort **uploaded** (hochgeladen), und das Bild erscheint oben in der Liste.
4. Beschreiben Sie unter **Alt text** (Bildbeschreibung), was auf dem Bild zu sehen ist. Dieser Text ist für Menschen, die das Bild nicht sehen können.
5. Klicken Sie in der Liste auf das Bild. Es steht dann im Text, als eine Zeile, die mit `![` beginnt.
6. Klicken Sie auf **Publish** (Veröffentlichen), wie bei jeder anderen Änderung. Wenn Sie das Bild schon vorher sehen möchten, hilft die **Preview** (Vorschau).

![Das Fenster „Insert image“: oben die Bildbeschreibung „Sunflowers in a flower bed“, darunter die zwei Bilder der Webseite und unten das Hochladen mit der Schaltfläche „Upload“](/images/insert-image.png)

**Save as** (Speichern unter) bestimmt, wo das Bild liegt und wie es heißt. Sobald Sie eine Datei auswählen, füllt Nera Pro das Feld für Sie aus: zuerst mit dem Ordner, in dem die meisten Bilder Ihrer Webseite liegen, dann mit dem Namen der Datei, mit Bindestrichen statt Leerzeichen. Im Bild ist das `theme/assets/images/beans.jpg`. Das können Sie einfach so lassen. Wenn Sie einen anderen Namen möchten, ändern Sie nur den Teil nach dem letzten Schrägstrich.

## Bilder in den Seiteneinstellungen

Manche Seiten haben ein eigenes Bild, ein Blogbeitrag zum Beispiel das **Cover image** (Titelbild). Klicken Sie neben dem Feld auf die Schaltfläche mit dem Bild und wählen Sie auf dieselbe Weise eines aus. Gibt es dazu auch ein Feld für die Beschreibung, füllen Sie es bitte ebenfalls aus.

## Welche Bilder möglich sind

- **JPEG, PNG, WebP, AVIF, GIF und SVG** funktionieren alle, jeweils bis 5 MB. Große Fotos werden für Sie verkleinert.
- **Fotos vom iPhone** sind oft HEIC-Dateien. Nera Pro meldet dann **HEIC photos cannot be shown on a website** (HEIC-Fotos lassen sich auf einer Webseite nicht zeigen). In diesem Fall exportieren Sie das Foto als JPEG und laden diese Datei hoch.
- **Ist eine Datei zu groß,** sagt Nera Pro Ihnen das, bevor es sie überträgt. Verkleinern Sie das Bild und wählen Sie es noch einmal aus.

## Ein PDF verlinken

1. Klicken Sie unter **Your sites** (Ihre Webseiten) bei Ihrer Webseite auf **Edit pages** (Seiten bearbeiten) und dann auf **Media**.
2. Wählen Sie das PDF unter **Upload a file** (Datei hochladen) aus. **Save as** füllt sich von selbst aus, mit Bindestrichen statt Leerzeichen. Wenn Ihre PDFs in einem eigenen Ordner liegen sollen, ergänzen Sie ihn vor dem Namen, zum Beispiel `theme/assets/files/planting-plan.pdf`. Klicken Sie dann auf **Upload**.
3. Suchen Sie das PDF in der Liste und klicken Sie auf die erste Schaltfläche daneben, das Klemmbrett. Damit kopieren Sie die Adresse, zum Beispiel `/files/planting-plan.pdf`.
4. Öffnen Sie Ihre Seite und schreiben Sie den Link in den Text: `[Pflanzplan](/files/planting-plan.pdf)`. Besucher:innen sehen davon nur die Wörter in den eckigen Klammern.
5. Klicken Sie auf **Publish**.

Auf manchen Webseiten gibt es in den Seiteneinstellungen ein Feld für Dokumente mit der Schaltfläche **Upload file** (Datei hochladen). Dort brauchen Sie keinen Link im Text, und die Datei geht online, wenn Sie die Seite veröffentlichen.

## Eine Datei ersetzen oder löschen

![Drei Dateien in der Liste unter „Media“, ein PDF und zwei Bilder. Neben jeder stehen vier Schaltflächen: Klemmbrett, Uhr, zwei Pfeile und Papierkorb](/images/media-files.png)

- **Die zwei Pfeile** ersetzen eine Datei. Die neue übernimmt den Namen der alten, deshalb zeigt jede Seite, auf der sie vorkommt, danach die neue.
- **Der Papierkorb** löscht eine Datei. Vorher sucht Nera Pro die Seiten, die sie verwenden, und listet sie auf. Gibt es welche, ändern Sie zuerst diese Seiten, denn sonst fehlt dort etwas.
- **Haben Sie die falsche gelöscht?** Klicken Sie in der Meldung, die dann erscheint, auf **Undo** (Rückgängig). Später finden Sie die Datei am Ende der Liste unter **Recently deleted files** (Zuletzt gelöschte Dateien).

## Der Speicherplatz Ihres Teams

Oben unter **Media** steht **Storage of** (Speicherplatz von) mit dem Namen Ihres Teams. Dort sehen Sie, wie viel Platz Ihre Dateien brauchen und wie viel Ihr Tarif enthält. Alle Webseiten, die Ihr Team bearbeiten kann, teilen sich diesen Platz. Deshalb kann die Zahl höher sein als die Summe der Dateien dieser einen Webseite. Der Text Ihrer Seiten zählt nicht mit.

- **Kurz vor der Grenze:** Ab 80 Prozent steht dort **Your team is close to its plan's storage limit** (Ihr Team hat die Grenze seines Tarifs fast erreicht). Hochladen können Sie weiterhin.
- **Eine Datei passt vielleicht nicht mehr:** Nera Pro warnt Sie, bevor es die Datei überträgt. Bei einem Foto lohnt sich ein Versuch mit **Upload anyway** (Trotzdem hochladen), denn Fotos werden vor dem Speichern verkleinert. Ein PDF bleibt so groß, wie es ist. Passt die Datei am Ende doch nicht, steht dort **not uploaded** (nicht hochgeladen), und auf Ihrer Webseite ändert sich nichts.
- **Über der Grenze:** Das kann zum Beispiel vorkommen, wenn Sie in einen kleineren Tarif wechseln. Es wird nichts gelöscht, Ihre Webseite bleibt online, und Texte können Sie weiterhin bearbeiten und veröffentlichen. Nur was mehr Platz braucht, lässt sich nicht mehr hochladen.

**So schaffen Sie Platz:** Wählen Sie unter **Sort by** (Sortieren nach) **Largest first** (Größte zuerst) und löschen Sie, was Sie nicht mehr brauchen. Jede Ihrer Webseiten hat ihre eigene Liste. Wenn Sie alle Dateien brauchen, kann eine Person mit der Rolle **Owner** (Inhaber:in) einen größeren Tarif für das Team wählen. Sie findet den Link **Plans and billing** (Tarife und Abrechnung) oben unter **Media**, neben **Storage of**.

## Gut zu wissen

**Hochladen, Ersetzen und Löschen wirken sofort.** Sie warten nicht auf **Publish**: Ihre Webseite wird jedes Mal neu gebaut, und etwa eine Minute später ist die Änderung online. Ein neues Bild ist auf einer Seite aber natürlich erst zu sehen, wenn Sie es dort eingefügt und die Seite veröffentlicht haben.
