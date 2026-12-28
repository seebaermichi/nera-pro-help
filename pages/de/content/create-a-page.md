---
layout: pages/default.pug
title: Eine neue Seite anlegen
description: Eine Seite oder einen Blogbeitrag hinzufügen, ausfüllen und veröffentlichen.
lang: de
slug: create-a-page
order: 20
---

Eine neue Seite beginnt mit einem Ordner und einem Titel. Es gibt sie erst, wenn Sie sie veröffentlichen. Sie können das also ausprobieren, ohne etwas kaputt zu machen.

## Die Seite beginnen

1. Wählen Sie unter **Your sites** (Ihre Websites) bei Ihrer Website **Edit pages** (Seiten bearbeiten).
2. Klicken Sie über der Liste auf **New page** (Neue Seite). Auf dem Handy steht die Schaltfläche am unteren Bildschirmrand.
3. Füllen Sie die drei Felder aus und klicken Sie auf **Create** (Anlegen).

![Das Fenster „New page“ mit dem Ordner „pages/posts/ · Blog post“, dem Titel „What we plant in spring“ und dem Dateinamen „what-we-plant-in-spring“](/images/new-page-dialog.png)

- **Folder** (Ordner) bestimmt, was für eine Seite es wird. Im Bild macht `pages/posts/` daraus einen Blogbeitrag. Ihre Website kann andere Ordner haben. Sind Sie unsicher, nehmen Sie den Ordner mit den Seiten, die Ihrer neuen am ähnlichsten sind.
- **Title** (Titel) ist die Überschrift der Seite.
- **File name** (Dateiname) ergibt sich aus dem Titel. Er wird das Ende der Adresse, halten Sie ihn also kurz. Erlaubt sind nur Kleinbuchstaben ohne Umlaute, Ziffern und einzelne Bindestriche.

Meldet Nera Pro **A page with this file name already exists in this folder**, gibt es in dem Ordner schon eine Seite mit diesem Dateinamen. Wählen Sie einen anderen und klicken Sie noch einmal auf **Create**.

Es geht auch kürzer: Das Pluszeichen neben einem Ordner in der Seitenliste öffnet dasselbe Fenster, und der Ordner ist schon gewählt.

## Die Seite ausfüllen

Der Editor öffnet sich mit leerem Text und Ihrem Titel. Unter **Page settings** (Seiteneinstellungen) stehen die Felder, die Seiten dieser Art auf Ihrer Website haben. Nera Pro kennt sie von Ihren anderen Seiten und aus einer Datei namens `cms.yaml`. Darin kann die Person, die Ihre Website gebaut hat, Felder ergänzen, benennen und erklären.

Die meisten Felder sind leer. Füllen Sie aus, was Ihre Seite braucht. **Manche sind vielleicht schon ausgefüllt:** In `cms.yaml` kann für ein Feld auch ein Wert stehen, mit dem jede neue Seite beginnt. Dann ist zum Beispiel ein Schalter schon an oder ein Autor schon eingetragen. Lassen Sie den Wert stehen, oder ändern Sie ihn für diese Seite.

![Der Editor mit einer neuen, schon ausgefüllten Seite: links der Text, rechts unter „Page settings“ der Titel und die Beschreibung](/images/new-page-editor.png)

Bei einem Blogbeitrag lohnen sich diese drei:

- **Description** (Beschreibung), ein oder zwei Sätze, die auch in der Liste der Beiträge erscheinen
- **Published on** (Veröffentlicht am), das Datum, das beim Beitrag steht
- **Tags** (Schlagwörter), die Themen des Beitrags: Tippen Sie ein Wort und klicken Sie auf **Add** (Hinzufügen)

Die übrigen Felder können leer bleiben. Auf Ihrer Website heißen sie vielleicht anders. Wie ein Feld gedacht ist, sehen Sie, wenn Sie eine fertige Seite aus demselben Ordner öffnen.

## Die Seite veröffentlichen

Klicken Sie auf **Publish** (Veröffentlichen). Damit wird die Seite angelegt und online gestellt. Bei einer kleinen Website dauert das etwa eine Minute. Die Schritte, die Sie dabei sehen, sind dieselben wie in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html).

Verlassen Sie den Editor vorher, wird die Seite nicht angelegt, und Ihr Text ist verloren. Nera Pro fragt Sie vorher.

## Die Seite auf Ihrer Website finden

Die Adresse besteht aus der Adresse Ihrer Website, dem Ordner ohne `pages/` und dem Dateinamen. Die Seite aus den Bildern steht unter `/posts/what-we-plant-in-spring.html`.

- **Ein Blogbeitrag** erscheint von selbst in den Listen Ihres Blogs, zum Beispiel auf der Startseite und im Archiv.
- **Jede andere Seite** ist online, steht aber vielleicht noch nicht im Menü. Verlinken Sie sie von einer anderen Seite aus, oder bitten Sie die Person, die Ihre Website gebaut hat, sie ins Menü aufzunehmen.
