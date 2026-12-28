---
layout: pages/default.pug
title: Eine Seite übersetzen
description: Eine Seite und ihre Übersetzungen nebeneinander bearbeiten und alle geänderten Sprachen auf einmal veröffentlichen.
lang: de
slug: translate-a-page
order: 60
---

Hat Ihre Website mehr als eine Sprache, können Sie eine Seite und alle ihre Übersetzungen nebeneinander öffnen. Die Übersetzungen schreiben Sie selbst: Nera Pro übersetzt nicht für Sie.

Das gibt es nur auf einer Website, die schon mindestens zwei Sprachen hat. Die erste Übersetzung einer Website legt die Person an, die sie gebaut hat.

## Die Sprachen nebeneinander öffnen

- **In der Seitenliste:** Klicken Sie neben der Seite auf die Schaltfläche mit den zwei Zeichen **文A**.
- **Im Editor:** Klicken Sie über dem Text auf **Side by side** (nebeneinander). Auf dem Handy zeigt die Schaltfläche nur die zwei Zeichen.

Jede Sprache hat eine eigene Spalte, und jede Zeile ist eine Einstellung, zum Beispiel der Titel oder die Beschreibung. Der Text der Seite ist die letzte Zeile. Die Sprache mit dem Zusatz **default** (Standard) ist die Hauptsprache Ihrer Website.

Unter **Languages shown** (angezeigte Sprachen) legen Sie fest, welche Spalten Sie sehen: Klicken Sie auf eine Sprache, um sie auszublenden oder wieder einzublenden. Auf einen breiten Bildschirm passen bis zu drei, auf einen schmaleren zwei. Lässt sich eine Sprache nicht einblenden, blenden Sie zuerst eine andere aus. Eine ausgeblendete Sprache behält ihre Änderungen.

## Die Sprachen ändern

Schreiben Sie in die Spalten wie im [Editor](/de/content/edit-and-publish.html). Alles, was Sie ändern, ist bis zum Veröffentlichen in Bernstein markiert, einem dunklen Orange:

![Die Seite „About“ nebeneinander: Die geänderten Titel in den Spalten EN und DE haben einen bernsteinfarbenen Rahmen, über beiden Spalten steht „edited“, und die Schaltfläche der ausgeblendeten Sprache ES hat ein bernsteinfarbenes Quadrat](/images/side-by-side.png)

| Markierung in Bernstein | Was sie bedeutet |
|---|---|
| Ein Rahmen um ein Feld oder den Text | Das haben Sie geändert. Ein Schalter bekommt keinen Rahmen: Seine Änderung zeigt nur **edited**. |
| **edited** (bearbeitet) oben in einer Spalte | In dieser Sprache hat sich etwas geändert. |
| Ein Quadrat auf der Schaltfläche einer Sprache | Diese Sprache ist ausgeblendet und hat Änderungen. |
| **NEW** (neu) oben in einer Spalte | Diese Übersetzung gibt es noch nicht. Das Veröffentlichen legt sie an. |

Ganz oben nennt **Unsaved changes** (nicht gespeicherte Änderungen) jede Sprache mit Änderungen, auch die ausgeblendeten.

Eine Markierung sagt nicht, dass eine Übersetzung veraltet ist. Ändern Sie nur den englischen Text, erinnert Sie nichts an die anderen Sprachen.

Felder mit einem Schloss lassen sich hier nicht ändern. Steht in einem Feld **not set** (nicht gesetzt), hat diese Sprache die Einstellung nicht: Klicken Sie oben in der Spalte auf den Dateinamen, um die Sprache im Editor zu öffnen, und fügen Sie sie dort hinzu. Veröffentlichen Sie vorher, denn mit dem Editor verlassen Sie diese Seite.

## Eine fehlende Übersetzung anlegen

Gibt es eine Seite in einer Sprache noch nicht, steht in ihrer Spalte **No … translation** (keine Übersetzung).

1. Klicken Sie auf **Create … translation** (Übersetzung anlegen). Die Einstellungen werden aus der Hauptsprache kopiert oder aus einer anderen, wenn es die Seite dort nicht gibt. Der Text ist leer.
2. Übersetzen Sie die Einstellungen, zum Beispiel den Titel und die Beschreibung. Was Sie stehen lassen, geht unübersetzt online. Ändern Sie den **Slug** nicht, falls es einen gibt: Er ist meistens in jeder Sprache gleich und verbindet die Sprachen miteinander.
3. Schreiben Sie den Text.

Die Felder einer neuen Übersetzung haben von Anfang an einen bernsteinfarbenen Rahmen, auch die, die Sie nicht angefasst haben.

Möchten Sie die Übersetzung doch nicht, klicken Sie oben in der Spalte auf **Discard** (verwerfen). Was Sie dort geschrieben haben, ist dann weg, und die anderen Sprachen bleiben, wie sie sind.

## Alle Sprachen auf einmal veröffentlichen

Klicken Sie auf **Publish** (Veröffentlichen). Nera Pro veröffentlicht alle Sprachen mit Änderungen zusammen, **auch die ausgeblendeten**. Sprachen ohne Änderungen bleiben, wie sie sind. Möchten Sie eine davon noch nicht veröffentlichen, machen Sie ihre Änderungen vorher rückgängig.

Der Kasten über den Spalten zeigt, wie weit es ist, so wie nach jedem [Veröffentlichen](/de/content/edit-and-publish.html). Steht dort **Your change is live** (Ihre Änderung ist online), sind alle geänderten Sprachen online.

Jede Sprache hat ihren eigenen Verlauf. Möchten Sie etwas zurücknehmen, [machen Sie die Änderung rückgängig](/de/content/undo-a-change.html), und zwar in jeder Sprache.

## Auf dem Handy

Ein Handy zeigt immer nur eine Sprache. Sie wählen sie über die Reiter, zum Beispiel **EN** und **DE**. Mit der Liste daneben, zum Beispiel **vs. EN** (verglichen mit EN), wählen Sie die Sprache, aus der Sie übersetzen: Ihr veröffentlichter Wortlaut steht über jedem Feld, und **Show EN text** (EN-Text zeigen) öffnet ihren Text. Ändern können Sie ihn dort nicht.

## Wenn es nicht klappt

- **Es gibt keine Schaltfläche für die Sprachen.** Nera Pro hat auf Ihrer Website nur eine Sprache gefunden: Fragen Sie die Person, die sie gebaut hat. Steht über der Seitenliste ein Hinweis, dass die Website **read-only** (schreibgeschützt) ist, lassen sich die Übersetzungen erst öffnen, wenn das gelöst ist.
- **Nothing to publish — no language has changed** (nichts zu veröffentlichen, keine Sprache wurde geändert). In jeder Spalte steht, was auch online steht.
- **The site changed … while you were editing, but none of these files did** (die Website hat sich inzwischen geändert, diese Seiten aber nicht). In der Zwischenzeit wurde etwas anderes auf Ihrer Website veröffentlicht. Klicken Sie noch einmal auf **Publish**.
- **The branch changed … while you were editing** (die Website hat sich inzwischen geändert). Eine dieser Seiten wurde in der Zwischenzeit veröffentlicht, zum Beispiel von einer Kollegin, und keine Ihrer Sprachen ging online. Ihre Änderungen stehen noch in den Spalten. Öffnen Sie **Show … as it is now** (zeigen, wie es jetzt ist) und kopieren Sie, was dort neu ist, in Ihre Spalte, **bevor** Sie noch einmal veröffentlichen. Sonst ersetzt Ihre Fassung die andere.
- **Nothing was published** (nichts wurde veröffentlicht). Ein Problem auf der Website hält alle Sprachen auf. Was dann zu tun ist, steht unter [Wenn etwas beim Veröffentlichen schiefgeht](/de/content/when-a-build-fails.html).
