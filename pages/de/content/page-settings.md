---
layout: pages/default.pug
title: Die Seiteneinstellungen ausfüllen
description: Wofür die Felder neben dem Text da sind, wie Sie Listen ausfüllen, ein Feld hinzufügen und warum Sie manche Felder nur ansehen können.
lang: de
slug: page-settings
order: 12
---

Der Text Ihrer Seite ist fertig, aber daneben stehen noch all diese Felder: ein Titel, eine Beschreibung, ein Datum, vielleicht eine ganze Liste mit Öffnungszeiten. Das sind die **Page settings** (Seiteneinstellungen), und in ihnen steht alles, was auf einer Seite nicht zum Text gehört.

Sie müssen nicht alle kennen. Die meisten Seiten brauchen nur zwei oder drei davon, und solange Sie nicht auf **Publish** (Veröffentlichen) klicken, sehen Besucher:innen nichts von dem, was Sie eintragen.

## Die Felder und wie Sie sie ausfüllen

Welche Felder es gibt, hängt davon ab, wie Ihre Webseite gebaut ist. Deshalb können sie von Seite zu Seite anders aussehen. Auf manchen Webseiten steht unter dem Namen eines Feldes eine kurze Erklärung. Sie stammt von der Person, die Ihre Webseite gebaut hat.

Was Sie eintragen können, hängt von der Art des Feldes ab:

| Art | So füllen Sie das Feld aus |
|---|---|
| **Text** | Sie schreiben in eine einzelne Zeile, zum Beispiel einen Titel. |
| **Long text** (langer Text) | Genauso, aber mit Platz für mehrere Zeilen, zum Beispiel für eine Beschreibung. |
| **Yes / no** (ja / nein) | Sie schalten einen Schalter an oder aus. |
| **Date** (Datum) | Sie wählen einen Tag aus. |
| **Number** (Zahl) | Sie geben eine Zahl ein. |
| **List** (Liste) | Sie sammeln mehrere Wörter, zum Beispiel die Themen eines Blogbeitrags. |
| **List of objects** (Liste mit mehreren Einträgen) | Sie füllen mehrere Einträge aus, die alle dieselben Felder haben, zum Beispiel einen Tag und seine Öffnungszeiten. |

Manche Felder haben eine eigene Schaltfläche. Steht neben einem Feld eine Schaltfläche mit einem Bild, wählen Sie damit ein Bild aus. Steht darunter **Upload file** (Datei hochladen), ist das Feld für ein Dokument gedacht, etwa für ein PDF. Beides ist in [Bilder und Dateien](/de/content/images-and-files.html) beschrieben.

Wenn Sie alles ausgefüllt haben, klicken Sie auf **Publish**. Die Einstellungen gehen dann zusammen mit dem Text online. Möchten Sie lieber später weitermachen, klicken Sie auf **Save** (Speichern). Wie es danach weitergeht, steht in [Jetzt speichern, später veröffentlichen](/de/content/save-and-publish-later.html).

## Eine Liste ausfüllen

1. Tippen Sie ein Wort in das Feld und klicken Sie auf **Add** (Hinzufügen), oder nehmen Sie die Eingabetaste. Keine Sorge, die Eingabetaste fügt hier nur das Wort hinzu und veröffentlicht nichts.
2. Wiederholen Sie das für jedes weitere Wort.
3. Ist eines davon falsch, klicken Sie auf das **×** daneben, und es verschwindet aus der Liste.

## Eine Liste mit mehreren Einträgen ausfüllen

Öffnungszeiten sind ein gutes Beispiel: Zu jedem Eintrag gehören ein Tag und die Uhrzeiten dazu. Deshalb hat jeder Eintrag einen eigenen Kasten mit seinen Feldern und Schaltflächen.

![Das Feld „Opening hours“ mit drei Einträgen: Monday, Tuesday und Saturday, jeweils mit den Uhrzeiten. Unter jedem Eintrag stehen Schaltflächen zum Verschieben und Entfernen, ganz unten steht „Add entry“](/images/page-settings-entries.png)

- **Add entry** (Eintrag hinzufügen) setzt einen leeren Eintrag ans Ende der Liste.
- **Move up** (Nach oben) und **Move down** (Nach unten) ändern die Reihenfolge. Der erste Eintrag kann nicht weiter nach oben und der letzte nicht weiter nach unten, deshalb fehlt die Schaltfläche dort.
- **Remove entry** (Eintrag entfernen) nimmt den Eintrag sofort heraus, ohne vorher nachzufragen. Auf Ihrer Webseite steht er noch, bis Sie veröffentlichen.

Gehört ein neuer Eintrag weiter nach oben, zwischen die schon vorhandenen? Dann veröffentlichen Sie die Seite zuerst. Bis dahin lassen sich neue Einträge nur untereinander verschieben, danach alle.

## Felder, die Sie nur ansehen können

Bei manchen Feldern sehen Sie einen Wert, können ihn aber nicht ändern. Kaputt ist dann nichts, und der Wert bleibt beim Veröffentlichen, wie er ist. Dafür gibt es drei Gründe:

- **Vor dem Wert steht ein Schloss.** Das ist bei **Layout** so, das den Aufbau der Seite bestimmt, und auf manchen Seiten bei **Lang**, der Sprache. Ohne diese Werte funktioniert Ihre Webseite nicht, deshalb schützt Nera Pro sie.
- **Dort steht „This kind of value cannot be edited here, so it is shown, not edited.“** (Diese Art von Wert lässt sich hier nicht bearbeiten, deshalb wird er nur gezeigt.) Das Feld besteht aus mehreren Teilen, die zusammengehören, zum Beispiel aus allem, was im großen Eingangsbereich einer Startseite steht. Dafür hat Nera Pro noch kein Formular. Wenn sich darin etwas ändern soll, fragen Sie die Person, die Ihre Webseite gebaut hat.
- **Dort steht „This value does not fit the field's type, so it is shown here, not edited.“** (Dieser Wert passt nicht zum Typ des Feldes, deshalb wird er hier nur gezeigt.) Nera Pro erwartet in diesem Feld etwas anderes, als darin steht, zum Beispiel einen einzelnen Text, wo eine Liste ist. Das können Sie selbst ändern, und zwar unter [Festlegen, wie ein Feld bearbeitet wird](#field-types).

## Ein Feld hinzufügen

Manchmal braucht eine Seite ein Feld, das sie noch nicht hat. Ein neues Feld erscheint aber nicht von selbst auf Ihrer Webseite, denn sie muss so gebaut sein, dass sie es auch zeigt. Fragen Sie deshalb zuerst die Person, die Ihre Webseite gebaut hat, wie das Feld heißen muss.

1. Klicken Sie unten in den Seiteneinstellungen auf **Add a field** (Ein Feld hinzufügen).
2. Tragen Sie unter **Field name** (Feldname) den Namen ein. Er beginnt mit einem Buchstaben oder `_`, danach sind Buchstaben ohne Umlaute, Ziffern, `_` und `-` erlaubt, aber keine Leerzeichen. Nera Pro macht daraus einen gut lesbaren Namen: Aus `opening_hours` wird „Opening hours“.
3. Wählen Sie unter **Kind of value** (Art des Wertes), was Sie eintragen möchten. Es sind dieselben Arten wie oben in der Tabelle.
4. Haben Sie **List of objects** gewählt, erscheint zusätzlich **Entry fields** (Felder der Einträge). Tragen Sie dort die Namen der Felder ein, die jeder Eintrag haben soll, mit Kommas dazwischen.
5. Klicken Sie auf **Add field** (Feld hinzufügen).

![Das ausgefüllte Formular „Add a field“: der Feldname „opening_hours“, die Art „List of objects“ und die Felder der Einträge „day, hours“. Ganz unten steht die Schaltfläche „Add field“](/images/page-settings-add-field.png)

Das neue Feld steht nun bei den anderen, mit dem Hinweis **unpublished** (unveröffentlicht), und Sie können es ausfüllen. Möchten Sie es doch nicht, klicken Sie darunter auf **Remove** (Entfernen).

Zu Ihrer Seite gehört das Feld, sobald Sie veröffentlichen. Lassen Sie es leer, lässt Nera Pro es weg. Nur ein Feld der Art **Yes / no** bleibt immer erhalten, denn auch „aus“ ist eine Antwort.

<h2 id="field-types">Festlegen, wie ein Feld bearbeitet wird</h2>

Nera Pro muss wissen, was in ein Feld gehört, damit es Ihnen dafür einen Schalter, eine Liste oder eine einfache Zeile zeigen kann. Das nennt sich der Typ des Feldes. Meistens erkennt Nera Pro ihn an Ihren Seiten, oder die Person, die Ihre Webseite gebaut hat, hat ihn festgelegt. Ab und zu liegt es daneben, zum Beispiel wenn ein Feld für ein Datum nur eine Textzeile ist. Dann wählen Sie den Typ selbst:

1. Klicken Sie unten in den Seiteneinstellungen auf **Field types** (Feldtypen). Unter jedem Feld öffnen sich nun die **Field details** (Einzelheiten zum Feld). Dort sehen Sie den Namen des Feldes in der Seitendatei, also in der Datei, in der Ihre Seite gespeichert ist, und seinen Typ.
2. Wählen Sie in der Liste einen anderen Typ. Darunter steht, woher der Typ kommt. Haben Sie ihn selbst gewählt, heißt es dort **Set by hand** (von Hand festgelegt).

Zwei Dinge sollten Sie dabei wissen, denn hier ist es anders als sonst auf der Seite:

- **Der neue Typ ist sofort gespeichert,** ohne **Save** und ohne **Publish**. An Ihrer Seite und auf Ihrer Webseite ändert sich nichts, nur die Art, wie das Feld bearbeitet wird.
- **Er gilt für alle in Ihrem Team** und für alle Seiten, die genauso aufgebaut sind wie diese.

Zurück geht es in derselben Liste mit **Use the inferred type** (Den erkannten Typ verwenden). Hat die Person, die Ihre Webseite gebaut hat, den Typ festgelegt, heißt es dort **Use the site's type** (Den Typ der Webseite verwenden).

Sieht ein Feld danach aus wie vorher, passt das, was darin steht, nicht zum neuen Typ. Ein Feld mit dem Wort „sonnig“ bleibt zum Beispiel eine Textzeile, auch wenn Sie **Date** wählen.

## Gut zu wissen

- **Werde ich ein veröffentlichtes Feld wieder los?** Im Editor nicht. Sie können es leeren, aber sein Name bleibt dann in der Seitendatei stehen. Ganz entfernt es nur der Verlauf: Wählen Sie unter **History** (Verlauf) eine Fassung von davor und klicken Sie auf **Restore this version** (Diese Fassung wiederherstellen). Damit kommt die ganze Seite zurück, wie sie damals war, nicht nur das eine Feld. Lesen Sie deshalb vorher [Eine Änderung rückgängig machen](/de/content/undo-a-change.html).
- **Was bedeutet „Nera Pro is still learning this site's fields“?** (Nera Pro lernt die Felder dieser Webseite noch kennen.) Nera Pro sieht gerade Ihre Seiten durch, um herauszufinden, welche Felder es gibt und was hineingehört. Ausfüllen können Sie die Felder schon, nur ihre endgültigen Namen und Typen fehlen noch. Laden Sie die Seite nach einem Moment neu, und etwas später noch einmal, falls der Hinweis dann noch da ist. Haben Sie schon etwas geändert, speichern oder veröffentlichen Sie es vorher.
- **Wofür ist ein Feld da?** Wenn sein Name es nicht verrät, öffnen Sie eine fertige Seite derselben Art und sehen Sie nach, was dort in dem Feld steht.
