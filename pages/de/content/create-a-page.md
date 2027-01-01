---
layout: pages/default.pug
title: Eine neue Seite anlegen
description: Wie Sie eine Seite oder einen Blogbeitrag hinzufügen, ausfüllen und veröffentlichen.
lang: de
slug: create-a-page
order: 20
---

Sie möchten etwas Neues ankündigen, aber es gibt noch keine Seite dafür? Für den Anfang brauchen Sie nur einen Ordner und einen Titel.

Probieren Sie es ruhig aus: Auf Ihrer Webseite erscheint die neue Seite erst, wenn Sie sie veröffentlichen.

## Die Seite beginnen

1. Klicken Sie unter **Your sites** (Ihre Webseiten) bei Ihrer Webseite auf **Edit pages** (Seiten bearbeiten).
2. Klicken Sie über der Liste auf **New page** (Neue Seite). Auf dem Smartphone steht die Schaltfläche am unteren Bildschirmrand.
3. Füllen Sie die drei Felder aus und klicken Sie auf **Create** (Anlegen).

![Das Fenster „New page“ mit dem Ordner „pages/posts/ · Blog post“, dem Titel „What we plant in spring“ und dem Dateinamen „what-we-plant-in-spring“](/images/new-page-dialog.png)

- **Folder** (Ordner) bestimmt, was für eine Seite es wird. Im Bild sorgt `pages/posts/` dafür, dass ein Blogbeitrag entsteht. Auf Ihrer Webseite kann es andere Ordner geben. Wenn Sie nicht sicher sind, welcher der richtige ist, nehmen Sie den mit den Seiten, die Ihrer neuen am ähnlichsten sind.
- **Title** (Titel) ist die Überschrift der Seite.
- **File name** (Dateiname) ergibt sich aus dem Titel. Er wird das Ende der Adresse, deshalb halten Sie ihn am besten kurz. Erlaubt sind nur Kleinbuchstaben ohne Umlaute, Ziffern und einzelne Bindestriche.

Meldet Nera Pro **A page with this file name already exists in this folder**, gibt es in dem Ordner schon eine Seite mit diesem Dateinamen. Wählen Sie dann einen anderen und klicken Sie noch einmal auf **Create**.

Es geht übrigens auch kürzer: Das Pluszeichen neben einem Ordner in der Seitenliste öffnet dasselbe Fenster, und der Ordner ist dort schon ausgewählt.

## Die Seite ausfüllen

Nun öffnet sich der Editor mit Ihrem Titel und einem leeren Text. Unter **Page settings** (Seiteneinstellungen) finden Sie die Felder, die Seiten dieser Art auf Ihrer Webseite haben. Nera Pro kennt sie von Ihren anderen Seiten und aus einer Datei namens `cms.yaml`. Darin kann die Person, die Ihre Webseite gebaut hat, Felder ergänzen, benennen und erklären.

Die meisten Felder sind leer, und Sie füllen aus, was Ihre Seite braucht. **Manche sind vielleicht schon ausgefüllt**, denn in `cms.yaml` kann für ein Feld auch ein Wert stehen, mit dem jede neue Seite beginnt. Dann ist zum Beispiel ein Schalter schon an oder ein Autorenname schon eingetragen. Sie können den Wert stehen lassen oder für diese Seite ändern.

![Der Editor mit einer neuen, schon ausgefüllten Seite: links der Text, rechts unter „Page settings“ der Titel und die Beschreibung](/images/new-page-editor.png)

Bei einem Blogbeitrag lohnt es sich, diese drei Felder auszufüllen:

- **Description** (Beschreibung): ein oder zwei Sätze, die auch in der Liste der Beiträge erscheinen.
- **Published on** (Veröffentlicht am): das Datum, das beim Beitrag steht.
- **Tags** (Schlagwörter): die Themen des Beitrags. Tippen Sie ein Wort ein und klicken Sie auf **Add** (Hinzufügen).

Die übrigen Felder können leer bleiben. Vielleicht heißen sie auf Ihrer Webseite auch anders. Wenn Sie wissen möchten, wie ein Feld gedacht ist, hilft ein Blick in eine fertige Seite aus demselben Ordner. Wie die verschiedenen Arten von Feldern funktionieren, zum Beispiel eine Liste mit mehreren Einträgen, steht in [Die Seiteneinstellungen ausfüllen](/de/content/page-settings.html).

## Die Seite veröffentlichen

Wenn Sie mit der Seite zufrieden sind, klicken Sie auf **Publish** (Veröffentlichen). Nera Pro legt die Seite dann an und stellt sie online. Bei einer kleinen Webseite dauert das etwa eine Minute. Die Schritte, die Sie dabei sehen, sind dieselben wie in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html).

Sind Sie noch nicht fertig, klicken Sie stattdessen auf **Save** (Speichern). Nera Pro bewahrt die Seite dann für Sie auf, und nur Sie sehen sie. Sie finden sie auf der Seite Ihrer Webseite unter **Not published yet** (Noch nicht veröffentlicht) wieder, und wie es von dort weitergeht, steht in [Jetzt speichern, später veröffentlichen](/de/content/save-and-publish-later.html). Wie **Publish** prüft auch **Save** zuerst die Webseite, und es geht nicht, solange auf der Seite eine Datei aus **Upload file** (Datei hochladen) wartet. Verlassen Sie den Editor ohne beides, wird die Seite nicht angelegt, und Ihr Text ist verloren – Nera Pro fragt Sie aber vorher.

## Die Seite auf Ihrer Webseite finden

Die Adresse der neuen Seite setzt sich zusammen aus der Adresse Ihrer Webseite, dem Ordner ohne `pages/` und dem Dateinamen. Die Seite aus den Bildern steht also unter `/posts/what-we-plant-in-spring.html`.

- **Ein Blogbeitrag** erscheint von selbst in den Listen Ihres Blogs, zum Beispiel auf der Startseite und im Archiv.
- **Jede andere Seite** ist zwar online, steht aber vielleicht noch nicht im Menü. Sie können sie von einer anderen Seite aus verlinken oder die Person, die Ihre Webseite gebaut hat, bitten, sie ins Menü aufzunehmen.
