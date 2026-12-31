---
layout: pages/default.pug
title: Die Webseite veröffentlichen
description: Wie Sie eine Webseite online stellen, bei der „Not online yet“ steht, und welcher Weg dafür zu Ihnen passt.
lang: de
slug: publish-your-site
order: 20
---

Sie haben in Nera Pro eine Webseite angelegt und dabei **Only create the repository** (Nur das Repository anlegen) gewählt. Seitdem konnten Sie in Ruhe daran arbeiten, denn unter **Your sites** (Ihre Webseiten) steht bei ihr **Not online yet** (noch nicht online): Außer den Dateien auf GitHub gibt es nichts zu sehen. Jetzt ist sie fertig, und Besucher:innen sollen sie finden können.

Dafür genügen ein Klick und etwa zwei Minuten. Etwas mehr Überlegung verdient die Frage, wo Ihre Webseite zu Hause sein soll, denn Nera Pro hat keine Schaltfläche, mit der sie später umzieht. Sie können aber [das Projekt löschen](/de/account/plan-and-billing.html#remove-a-website): Hat Nera Pro die Webseite veröffentlicht, nimmt es sie dann wieder offline.

Steht bei Ihrer Webseite schon **Published** (Veröffentlicht)? Dann brauchen Sie diese Anleitung nicht. Wie Ihre Änderungen online gehen, ist in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html) beschrieben.

## Wählen, wo veröffentlicht wird

Es gibt drei Wege. Die ersten beiden richtet Nera Pro ein, den dritten Sie selbst:

- **GitHub Pages** ist der einfachste Weg, und er ist kostenlos. Er passt zu einem Blog, einem Verein oder einer persönlichen Seite. Onlineshops und andere kommerzielle Angebote sind dort nicht erlaubt. Ist Ihr Repository privat, brauchen Sie außerdem einen bezahlten GitHub-Tarif.
- **Netlify** ist für jede Art von Webseite richtig, also auch für ein Unternehmen oder einen Shop. Sie brauchen ein Konto bei [Netlify](https://www.netlify.com), und für den Anfang genügt ein kostenloses. Der kostenlose Tarif reicht für etwa 20 Veröffentlichungen im Monat, mehr dazu [weiter unten](#netlify-credits). Dafür können Sie sich Ihre Webseite dort ansehen, bevor es jemand anderes tut.
- **Another platform** (Eine andere Plattform), zum Beispiel Cloudflare Pages, bietet sich an, wenn Sie dort schon ein Konto haben oder etwas Besonderes brauchen. Die Webseite richten Sie dort selbst ein, deshalb gehört ein wenig Erfahrung dazu.

**Wer kann was sehen?** Ihre Webseite und Ihr Repository sind zwei verschiedene Dinge. Auf GitHub Pages kann jeder die Webseite sehen, auch wenn das Repository privat ist. Bei Netlify wählen Sie, wer die Webseite sehen kann, und auf einer anderen Plattform hängt es von den Einstellungen dort ab. Das Repository bleibt in jedem Fall, wie es ist: Ist es öffentlich, kann jeder seine Dateien auf GitHub lesen, und das ging auch schon vor dem Veröffentlichen.

## Bevor Sie veröffentlichen

- **Ersetzen Sie die Beispielseiten.** Was davon noch da ist, geht mit online. Achten Sie besonders auf die rechtlichen Seiten wie **Imprint** (Impressum) und **Privacy** (Datenschutz), denn darin stehen nur Platzhalter.
- **Veröffentlichen Sie, was Sie nur gespeichert haben.** Wenn auf der Seite Ihrer Webseite unter **Not published yet** (Noch nicht veröffentlicht) Änderungen aufgelistet sind, klicken Sie zuerst auf **Publish all** (Alles veröffentlichen). Sonst fehlen sie auf der Webseite. Solange die Webseite nicht online ist, kommen sie damit nur in Ihr Repository.

Öffnen Sie dann die Stelle, an der Sie veröffentlichen:

1. Klicken Sie unter **Your sites** bei Ihrer Webseite auf **Edit pages** (Seiten bearbeiten).
2. Klicken Sie oben neben **Not published yet** auf **Publish this site** (Diese Webseite veröffentlichen). Die Seite springt nach unten zu einem Kasten mit den drei Wegen.

## Auf GitHub Pages veröffentlichen

1. Lesen Sie unter **GitHub Pages**, welche Adresse Ihre Webseite bekommt. Meist setzt sie sich aus Ihrem GitHub-Namen und dem Namen des Repositorys zusammen.
2. Öffnen Sie die **GitHub Pages terms** (Nutzungsbedingungen), wenn Sie nicht sicher sind, ob Ihre Webseite dort erlaubt ist.
3. Klicken Sie auf **Publish on GitHub Pages** (Auf GitHub Pages veröffentlichen).

Nera Pro sagt Ihnen, dass GitHub Pages eingeschaltet ist, und oben erscheint die Adresse Ihrer Webseite. GitHub setzt die Webseite jetzt zusammen. Steht unter der Adresse **Published**, kann jeder Ihre Webseite sehen.

## Bei Netlify veröffentlichen

Das können nur Personen mit der Rolle **Owner** (Inhaber:in) in Ihrem Team. Allen anderen sagt der Kasten, wen sie fragen können.

Wählen Sie zuerst, wer die Webseite sehen kann:

- **Check it first** (Erst ansehen) ist schon ausgewählt. Öffnen können die Webseite nur Personen, die in Ihrem Netlify-Team angemeldet sind, alle anderen bekommen stattdessen eine Seite von Netlify. So können Sie sich alles in Ruhe ansehen. Mit einem kostenlosen Netlify-Tarif kann sie nur die Person öffnen, der das Netlify-Team gehört, mit ansehen kann sie dann also noch niemand.
- **Publish for everyone now** (Jetzt für alle veröffentlichen) zeigt die Webseite allen Besucher:innen, sobald sie fertig ist.

Klicken Sie dann auf **Publish on Netlify** (Bei Netlify veröffentlichen). Beim ersten Mal öffnet sich ein Fenster mit Netlify. Melden Sie sich dort an und klicken Sie auf **Authorize** (Zustimmen), damit Nera Pro die Webseite für Sie anlegen darf. Danach macht Nera Pro von selbst weiter. Haben Sie das Fenster aus Versehen geschlossen, klicken Sie auf **Open the sign-in again** (Die Anmeldung noch einmal öffnen). Anmelden müssen Sie sich nur einmal für das ganze Team.

Ihre Webseite bekommt eine Adresse, die auf `netlify.app` endet. Steht oben darunter **Published**, öffnen Sie sie.

### Die Webseite für alle öffnen

Haben Sie **Check it first** gewählt, sehen Ihre Besucher:innen jetzt noch nichts. Wenn Sie mit der Webseite zufrieden sind:

1. Gehen Sie auf der Seite Ihrer Webseite nach unten zu **Address** (Adresse).
2. Klicken Sie unter **Who can see the site** (Wer die Webseite sehen kann) auf **Make public** (Öffentlich machen).

Das gilt sofort, und die Webseite wird dafür nicht noch einmal gebaut. Soll die Webseite später wieder privat sein, stellen Sie das bei Netlify ein, in den Einstellungen Ihres Projekts unter **Project visibility** (Sichtbarkeit des Projekts), denn in Nera Pro gibt es dafür keine Schaltfläche.

<h3 id="netlify-credits">Was es mit den Credits auf sich hat</h3>

Netlify rechnet in **Credits**. Der kostenlose Tarif enthält 300 im Monat, und jedes Mal, wenn Ihre Webseite veröffentlicht wird, sind 15 davon verbraucht, egal wie klein die Änderung ist. Auch Ihre Besucher:innen verbrauchen Credits, und je mehr Bilder sie laden, desto mehr sind es. Sind die Credits des kostenlosen Tarifs aufgebraucht, hält Netlify alle Webseiten Ihres Netlify-Teams an, bis dort der nächste Monat beginnt, und niemand kann sie öffnen.

Deshalb lohnt es sich, [Änderungen zu sammeln](/de/content/save-and-publish-later.html): Nehmen Sie im Editor **Save** (Speichern) und stellen Sie danach mit **Publish all** alles auf einmal online. Das zählt als eine Veröffentlichung.

<h2 id="another-platform">Auf einer anderen Plattform veröffentlichen</h2>

In diesem Fall holt sich die Plattform die Dateien aus Ihrem Repository und baut die Webseite selbst. Unter **Another platform** zeigt Ihnen Nera Pro, was sie dafür braucht:

1. **Legen Sie auf der Plattform eine Webseite an,** und zwar aus Ihrem GitHub-Repository. Die Links zu den Anleitungen von Netlify und Cloudflare Pages zeigen Ihnen, wie das geht.
2. **Übernehmen Sie die Einstellungen,** die Nera Pro Ihnen dort zeigt, vor allem **Build command** (den Befehl zum Bauen) und **folder to publish** (den Ordner, der veröffentlicht wird).
3. **Kommen Sie mit der Adresse zu Nera Pro zurück.** Tragen Sie sie in das Feld ein, mit `https://` am Anfang, und klicken Sie auf **Save address** (Adresse speichern). Die Links auf Ihrer Webseite verwenden sie dann, und die Plattform baut die Webseite noch einmal.

Ob die Webseite dort erlaubt ist und was sie kostet, bestimmt die Plattform, sehen Sie sich deshalb ihre Bedingungen an. Auch ob Ihre Webseite fertig gebaut ist, sehen Sie nur dort, denn die Plattform meldet es Nera Pro nicht.

## Wenn es stockt

Ein roter Kasten sagt Ihnen, woran es liegt. Verloren geht nichts, und sobald die Ursache behoben ist, können Sie noch einmal auf dieselbe Schaltfläche klicken:

| Die Meldung | Was Sie tun |
|---|---|
| **Your GitHub plan has no GitHub Pages for private repositories.** (Ihr GitHub-Tarif enthält kein GitHub Pages für private Repositorys.) | Machen Sie das Repository auf GitHub öffentlich (dann kann jeder seine Dateien lesen), nehmen Sie einen bezahlten GitHub-Tarif, oder veröffentlichen Sie bei Netlify. |
| **Nera Pro is waiting for you to approve the permissions it needs on GitHub.** (Nera Pro wartet auf Ihre Zustimmung zu neuen Rechten.) | Klicken Sie auf **Review permissions on GitHub** (Die Rechte auf GitHub ansehen) und stimmen Sie dort zu. |
| **The sign-in to Netlify was refused or has expired.** (Die Anmeldung bei Netlify wurde abgelehnt oder ist abgelaufen.) | Klicken Sie noch einmal auf **Publish on Netlify** und melden Sie sich neu an. |
| **GitHub could not be reached** (GitHub war nicht erreichbar) oder **Netlify could not be reached.** (Netlify war nicht erreichbar.) | Warten Sie ein paar Minuten und versuchen Sie es dann noch einmal. |

Steht nach dem Veröffentlichen oben **Build failed** (Bau fehlgeschlagen), hilft Ihnen [Wenn etwas beim Veröffentlichen schiefgeht](/de/content/when-a-build-fails.html) weiter.

## Wie es weitergeht

Von jetzt an kommen Ihre Änderungen auf Ihre Webseite, sobald Sie im Editor auf **Publish** (Veröffentlichen) klicken. Und wenn Sie eine schönere Adresse möchten als die, die Ihre Webseite jetzt hat, können Sie [eine eigene Domain verwenden](/de/setup/use-your-own-domain.html).
