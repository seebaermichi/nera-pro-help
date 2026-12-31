---
layout: pages/default.pug
title: Jetzt speichern, später veröffentlichen
description: Wie Sie Änderungen aufbewahren, ohne sie online zu stellen, mehrere Seiten zusammen veröffentlichen, und was Sie tun, wenn sich eine Seite inzwischen geändert hat.
lang: de
slug: save-and-publish-later
order: 15
---

Sie ändern die Preise auf drei Seiten, und Besucher:innen sollen alle im selben Moment sehen. Oder es ist spät, der Text ist erst halb fertig, und Sie möchten morgen weitermachen. Für beides gibt es **Save** (Speichern): Nera Pro bewahrt Ihre Änderung auf, und Ihre Webseite bleibt, wie sie ist.

Sie können unbesorgt so oft speichern, wie Sie möchten, denn solange Sie nicht veröffentlichen, geht nichts online.

## Eine Seite speichern

1. Öffnen Sie die Seite und ändern Sie sie, wie in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html) beschrieben.
2. Klicken Sie auf **Save** neben **Publish** (Veröffentlichen). Nera Pro prüft zuerst die ganze Webseite, genau wie vor dem Veröffentlichen. Findet es ein Problem, wird nichts gespeichert. Was Sie dann tun können, steht in [Wenn etwas beim Veröffentlichen schiefgeht](/de/content/when-a-build-fails.html).
3. Steht im Kasten über dem Text **Saved in Nera Pro. Not published yet.** (In Nera Pro gespeichert. Noch nicht veröffentlicht.), können Sie die Seite schließen.

Ihre gespeicherte Änderung liegt nur in Nera Pro, also nicht bei GitHub oder GitLab, wo die Dateien Ihrer Webseite sind. **Nur Sie sehen sie.** Ihre Kolleginnen und Kollegen finden sie nicht in ihrem Editor und können sie deshalb auch nicht für Sie veröffentlichen.

Wenn Sie die Seite wieder öffnen, zeigt sie Ihren Text so, wie Sie ihn gespeichert haben. Schreiben Sie weiter, klicken Sie einfach noch einmal auf **Save**, und die neue Fassung ersetzt die alte.

## Ansehen, was Sie gespeichert haben

Auf der Seite Ihrer Webseite steht alles, was Sie gespeichert haben, an einem Ort: über der Seitenliste, unter **Not published yet** (Noch nicht veröffentlicht). In der Liste selbst sind diese Seiten mit **SAVED** (gespeichert) markiert. Eine neue Seite, die Sie nur gespeichert haben, steht noch nicht in der Liste. Sie finden sie nur unter **Not published yet**, mit der Markierung **NEW PAGE** (neue Seite).

![Der Abschnitt „Not published yet“ mit zwei gespeicherten Seiten. Bei der ersten ist „Show your change“ geöffnet: Die alte Beschreibung steht in einer roten Zeile, die neue darunter in einer orangefarbenen. Ganz unten ist die Schaltfläche „Publish all“](/images/saved-changes.png)

- **Um an einer Seite weiterzuarbeiten,** klicken Sie auf ihren Dateinamen, zum Beispiel `pages/about.md`.
- **Um zu sehen, was Sie geändert haben,** klicken Sie auf **Show your change** (Ihre Änderung zeigen). Eine Zeile mit einem Minuszeichen ist die alte Fassung, eine Zeile mit einem Pluszeichen Ihre. Bei einer neuen Seite heißt es **Show the new page** (Die neue Seite zeigen).
- **Um eine Änderung zu verwerfen,** klicken Sie auf **Discard** (Verwerfen). Nera Pro fragt noch einmal nach, denn was Sie gespeichert haben, ist danach endgültig weg. Die Seite auf Ihrer Webseite bleibt, wie sie ist. Eine neue Seite, die nie veröffentlicht wurde, verschwindet ganz.

## Alles zusammen veröffentlichen

Klicken Sie auf **Publish all** (Alles veröffentlichen). Nera Pro prüft die Webseite mit all Ihren gespeicherten Änderungen und stellt sie zusammen online, als eine einzige Änderung. Das bedeutet der Hinweis **One commit with these 2 pages** (Ein Commit mit diesen 2 Seiten) neben der Schaltfläche: Ein Commit ist ein Eintrag im Verlauf Ihrer Webseite. Die Webseite wird deshalb nur einmal gebaut, und Besucher:innen sehen alle Seiten zur selben Zeit.

Hat es geklappt, steht auf der Seite zum Beispiel **Published 2 saved pages in one commit.** (2 gespeicherte Seiten in einem Commit veröffentlicht.) Der Abschnitt **Not published yet** ist dann weg, denn es wartet nichts mehr. Bei einer kleinen Webseite sind Ihre Änderungen etwa eine Minute später online.

Es gilt immer alles oder nichts: Stimmt mit einer Seite etwas nicht, geht keine davon online. Ihre gespeicherten Änderungen sind dann alle noch da, und Sie können es wieder versuchen, sobald das Problem gelöst ist.

<h2 id="page-changed-since">Wenn sich eine Seite inzwischen geändert hat</h2>

Gestern haben Sie eine Seite gespeichert, und heute Morgen hat eine Kollegin dieselbe Seite veröffentlicht. Würde Nera Pro jetzt einfach Ihre Fassung veröffentlichen, wäre die Arbeit Ihrer Kollegin überschrieben. Deshalb hält es an und meldet **Nothing was published: GitHub has a newer version of a page than the one you changed.** (Nichts wurde veröffentlicht: GitHub hat eine neuere Fassung einer Seite als die, die Sie geändert haben.) Liegt Ihre Webseite bei GitLab, steht dort GitLab.

Verloren ist nichts: Ihre Änderung und die Ihrer Kollegin sind beide noch da. Die betroffene Seite ist mit **CHANGED ON GITHUB** (auf GitHub geändert) markiert, oft schon, bevor Sie auf **Publish all** klicken.

![Die Seite „pages/about.md“ mit der Markierung „Changed on GitHub“ und den Schaltflächen „Carry over to the new version“ und „Discard“. Darunter ist „Show what changed on GitHub“ geöffnet und zeigt die alte und die neue Beschreibung](/images/saved-change-conflict.png)

1. **Vergleichen Sie beides.** **Show what changed on GitHub** (Zeigen, was sich auf GitHub geändert hat) zeigt, was die andere Person geändert hat, und **Show your change**, was Sie geändert haben.
2. **Entscheiden Sie, was mit Ihrer Änderung passiert.** Mit **Carry over to the new version** (In die neue Fassung übernehmen) setzt Nera Pro Ihre Änderung in die Seite ein, wie sie jetzt ist, und die Arbeit der anderen Person bleibt darin erhalten. Mit **Discard** ist Ihre Änderung weg, und die Seite bleibt, wie sie veröffentlicht ist.
3. **Klicken Sie auf Publish all,** sobald keine Seite mehr mit **CHANGED ON GITHUB** markiert ist. Wartet nach einem **Discard** nichts mehr, ist auch die Schaltfläche weg, und Sie sind fertig.

Öffnen Sie eine solche Seite vorher im Editor, sehen Sie sie so, wie sie jetzt veröffentlicht ist, mit dem Hinweis **You have a saved change to this page that is not shown here.** (Sie haben eine gespeicherte Änderung an dieser Seite, die hier nicht gezeigt wird.) Speichern oder veröffentlichen können Sie die Seite dort erst, wenn Sie sich entschieden haben.

### Wenn sich Ihre Änderung nicht übernehmen lässt

Das Übernehmen klappt, solange Sie und die andere Person Verschiedenes geändert haben, zum Beispiel Sie den Titel und Ihre Kollegin die Beschreibung. Der gesamte Text einer Seite zählt dabei als eine Sache. Haben Sie also beide den Text geändert oder dieselbe Einstellung, kann Nera Pro nicht wissen, welche Fassung die richtige ist. Es meldet dann **The text was changed on both sides** (Der Text wurde auf beiden Seiten geändert) oder **These settings were changed on both sides** (Diese Einstellungen wurden auf beiden Seiten geändert) und lässt alles, wie es ist.

Setzen Sie Ihre Änderung in diesem Fall selbst in die neue Fassung ein. Die Reihenfolge ist dabei wichtig, denn der Editor speichert und veröffentlicht die Seite nicht, solange die alte Änderung noch wartet:

1. Öffnen Sie **Show your change** und kopieren Sie, was Sie behalten möchten, in ein eigenes Dokument.
2. Klicken Sie auf **Discard** und bestätigen Sie es.
3. Öffnen Sie die Seite aus der Liste. Sie zeigt jetzt die neue Fassung. Setzen Sie Ihre Änderung wieder ein.
4. Klicken Sie auf **Save** oder **Publish**.

In zwei weiteren Fällen lässt sich nichts übernehmen, und es gibt auch keine Schaltfläche dafür:

- **Die Seite wurde inzwischen gelöscht.** Dann steht dort **Deleted on GitHub since you saved your change.** (Auf GitHub gelöscht, seit Sie Ihre Änderung gespeichert haben.) Kopieren Sie, was Sie noch brauchen, und klicken Sie auf **Discard**. Soll es die Seite wieder geben, [holen Sie sie zurück](/de/content/undo-a-change.html) oder legen Sie sie neu an.
- **Sie haben eine neue Seite gespeichert, und inzwischen gibt es eine mit demselben Dateinamen.** Eine neue Seite ersetzt nie eine andere. Kopieren Sie Ihren Text, klicken Sie auf **Discard** und setzen Sie ihn in die Seite ein, die es jetzt gibt, oder legen Sie Ihre Seite unter einem anderen Dateinamen an.

## Gut zu wissen

- **Kann ich auch nur eine der gespeicherten Seiten veröffentlichen?** Ja. Öffnen Sie sie und klicken Sie im Editor auf **Publish**. Diese Seite geht dann sofort und allein online, und Ihre anderen gespeicherten Änderungen warten weiter.
- **Warum kann ich eine Seite mit einer hochgeladenen Datei nicht speichern?** Eine Datei, die Sie in den Seiteneinstellungen mit **Upload file** (Datei hochladen) hinzugefügt haben, geht nur mit **Publish** online. Nera Pro meldet dann **Nothing was saved.** (Nichts wurde gespeichert.) Veröffentlichen Sie die Seite, oder klicken Sie neben der Datei auf **Remove** (Entfernen) und speichern Sie noch einmal.
- **Geht das auch mit Übersetzungen?** Ja, auch unter [Side by side](/de/content/translate-a-page.html) (nebeneinander) gibt es **Save**. Es speichert jede Sprache, die Sie geändert haben, und jede hat unter **Not published yet** einen eigenen Eintrag.
