---
layout: pages/default.pug
title: Eine Änderung rückgängig machen
description: Wie Sie frühere Fassungen einer Seite ansehen, eine davon wieder online stellen und eine gelöschte Seite zurückholen.
lang: de
slug: undo-a-change
order: 50
---

Sie haben eine Seite veröffentlicht, und erst danach fällt Ihnen auf, dass ein wichtiger Absatz fehlt. Das ist kein Grund zur Aufregung: Nera Pro bewahrt jede veröffentlichte Fassung einer Seite auf. Sie können eine frühere ansehen und wieder online stellen, auch wenn seitdem mehrere Personen die Seite geändert haben.

## Den Verlauf öffnen

Öffnen Sie die Seite und klicken Sie oben auf **History** (Verlauf). Auf dem Smartphone zeigt die Schaltfläche nur eine Uhr. Dieselbe Uhr finden Sie auch in der Seitenliste neben jeder Seite.

Unter **Published versions, newest first** (veröffentlichte Fassungen, die neueste zuerst) sehen Sie, wann eine Fassung veröffentlicht wurde und von wem. Die neueste ist mit **Current** (aktuell) markiert. Die Zeiten sind in UTC angegeben: In Deutschland ist es im Winter eine Stunde später, im Sommer zwei. Gibt es mehr Fassungen, als in die Liste passen, erscheint **Show older versions** (Ältere Fassungen zeigen).

## Eine frühere Fassung ansehen

Klicken Sie in der Liste auf eine Fassung. Damit sehen Sie sie nur an, auf Ihrer Webseite ändert sich dadurch nichts.

![Der Verlauf einer Seite: links die Liste der Fassungen, rechts eine geöffnete frühere Fassung. Eine Zeile ist mit einem Minus markiert, die Zeile darunter mit einem Plus, und oben steht die Schaltfläche „Restore this version“](/images/history-version.png)

Sie sehen nun die Seite, wie sie damals war, verglichen mit der Seite, wie sie heute ist:

| Zeichen | Was beim Wiederherstellen mit der Zeile passiert |
|---|---|
| **−** | Sie steht jetzt auf der Seite und verschwindet. |
| **+** | Sie kommt zurück. |
| kein Zeichen | Sie bleibt, wie sie ist. |

Auch wenn Sie nur ein einziges Wort geändert haben, ist die ganze Zeile oder der ganze Absatz markiert: einmal mit −, wie es jetzt dort steht, und einmal mit +, wie es vorher war.

Die Zeilen ganz oben, zwischen den beiden `---`, sind die Seiteneinstellungen, zum Beispiel der Titel und die Beschreibung. Sie kommen zusammen mit dem Text zurück.

## Die Fassung wieder online stellen

1. Sehen Sie sich die Zeilen mit **−** an. Alles, was nach dieser Fassung geändert wurde, verschwindet, also auch das, was Sie behalten möchten. Kopieren Sie es deshalb vorher in ein eigenes Dokument.
2. Klicken Sie auf **Restore this version** (Diese Fassung wiederherstellen).
3. Nera Pro fragt noch einmal nach. Klicken Sie auf **Restore** (Wiederherstellen) oder auf **Cancel** (Abbrechen), wenn Sie doch nichts ändern möchten.

Die Seite öffnet sich im Editor, und der Kasten über dem Text zeigt, wie weit es ist, so wie nach jedem [Veröffentlichen](/de/content/edit-and-publish.html). Steht dort **Your change is live** (Ihre Änderung ist online), sehen Besucher:innen wieder die alte Fassung.

Auch dabei geht nichts verloren: Die wiederhergestellte Fassung kommt oben in der Liste dazu, und alle anderen bleiben. War es die falsche, öffnen Sie einfach den Verlauf noch einmal und stellen eine andere wieder her.

Das Wiederherstellen ändert **nur diese eine Seite in dieser einen Sprache**. Andere Seiten, Übersetzungen und Bilder bleiben, wie sie sind. Wurde ein Bild gelöscht, können Sie es [unter Media](/de/content/images-and-files.html) zurückholen.

## Eine gelöschte Seite zurückholen

In Nera Pro gibt es keine Schaltfläche, mit der Sie eine Seite löschen. Eine Seite kann aber direkt auf GitHub oder GitLab gelöscht werden, wo die Dateien Ihrer Webseite liegen. Wenn das passiert ist, holen Sie sie so zurück:

1. Klicken Sie unter **Your sites** (Ihre Webseiten) bei Ihrer Webseite auf **Edit pages** (Seiten bearbeiten).
2. Klicken Sie unter der Seitenliste auf **Recently deleted pages** (Zuletzt gelöschte Seiten) und dann auf die Seite.
3. Im Verlauf steht **This page was deleted.** (Diese Seite wurde gelöscht.) Die neueste Fassung, mit **Deleted** (gelöscht) markiert, ist das Löschen selbst. Klicken Sie deshalb auf die Fassung darunter.
4. Jede Zeile ist mit **+** markiert, denn die ganze Seite kommt zurück. Klicken Sie auf **Restore this version**, dann auf **Restore**.

Danach steht die Seite wieder in der Liste und hat dieselbe Adresse wie vorher.

**Ist die Seite nicht dabei?** Nera Pro sieht die letzten 30 Änderungen an den Seiten Ihrer Webseite durch. Wurde die Seite davor gelöscht, fragen Sie die Person, die Ihre Webseite gebaut hat.

## Wenn es nicht klappt

- **„Restore this version“ fehlt.** Die aktuelle Fassung und ein Löschen lassen sich nicht wiederherstellen, wählen Sie also eine andere. Fehlt die Schaltfläche überall, nennt Ihnen ein Hinweis oben im Verlauf den Grund.
- **Nothing was restored** (nichts wurde wiederhergestellt). Ihre Webseite bleibt, wie sie ist, und im Kasten steht der Grund. Lautet er **the branch moved** (die Webseite hat sich inzwischen geändert), wurde in der Zwischenzeit etwas auf Ihrer Webseite veröffentlicht, vielleicht auf einer anderen Seite. Sehen Sie sich die Fassung dann noch einmal an und stellen Sie sie erneut wieder her. Lautet er **the site does not build with this version** (mit dieser Fassung lässt sich die Webseite nicht bauen), schicken Sie die ganze Meldung der Person, die Ihre Webseite gebaut hat.
- **The restore could not be completed** (das Wiederherstellen wurde nicht abgeschlossen). Die Verbindung ist abgebrochen, und es ist nicht sicher, ob die Fassung wiederhergestellt wurde. Laden Sie die Seite neu: Steht oben in der Liste eine neue Fassung, hat es geklappt.
