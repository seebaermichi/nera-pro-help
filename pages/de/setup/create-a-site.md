---
layout: pages/default.pug
title: Die erste Webseite anlegen
description: Wie Sie eine Vorlage und einen Namen wählen und Nera Pro die Webseite in Ihrem GitHub-Konto einrichten lassen.
lang: de
slug: create-a-site
order: 10
---

Eine neue Webseite muss nicht mit einer leeren Seite anfangen. In Nera Pro wählen Sie ein fertiges Beispiel aus, einen sogenannten **Starter**, und in drei Schritten wird daraus Ihre eigene Webseite. Danach ersetzen Sie die Beispieltexte durch Ihre eigenen.

Haben Sie schon eine Webseite, die mit Nera gebaut ist? Dann brauchen Sie keine neue, sondern können sie einfach [verbinden](/de/setup/connect-a-site.html).

Was Sie brauchen, ist ein Konto bei [GitHub](https://github.com), ein kostenloses genügt. GitHub bewahrt die Dateien Ihrer Webseite in einem **Repository** auf, das ist ein Ordner mit einem Verlauf. So gehört die Webseite Ihnen und nicht Nera Pro.

**Gut zu wissen, bevor Sie anfangen:** Wenn Sie gleich veröffentlichen, kann jeder die Webseite sehen, sobald sie fertig ist, und zwar noch mit den Beispielseiten des Starters. Auch das Repository mit seinen Dateien ist dann für alle sichtbar. Möchten Sie lieber erst in Ruhe an der Webseite arbeiten, wählen Sie [Nur das Repository anlegen](#only-create-the-repository).

## Einen Starter wählen

Klicken Sie unter **Your sites** (Ihre Webseiten) auf **Create a new site** (Eine neue Webseite anlegen). Der erste Schritt zeigt Ihnen sechs Starter:

![Der erste Schritt, „Create a new site“, mit vier der Starter: „Blog“, der gewählt ist, „Blog for developers“, „Photo blog“ und „Travel blog“, jeder mit einem Bild und einem Satz](/images/new-site-starters.png)

1. **Wählen Sie den Starter**, der Ihrer Vorstellung am nächsten kommt. Bei **Business** (Unternehmen) wählen Sie dazu noch eine von vier Gestaltungen. Die Beispieltexte sind auf Englisch.
2. **Wählen Sie, wann veröffentlicht wird.** Mit **Publish on GitHub Pages now** (Jetzt auf GitHub Pages veröffentlichen) geht Ihre Webseite sofort online. GitHub Pages ist der kostenlose Dienst von GitHub, der Webseiten zeigt.
3. Klicken Sie auf **Next** (Weiter).

GitHub Pages ist nicht für Onlineshops und andere kommerzielle Angebote gedacht. Deshalb ist bei **Portfolio** und **Business** schon **Only create the repository** (Nur das Repository anlegen) ausgewählt. Wenn Sie eine solche Webseite trotzdem jetzt veröffentlichen möchten, öffnen Sie die **GitHub Pages terms** (Nutzungsbedingungen) und setzen Sie das Häkchen, falls Ihre Webseite danach erlaubt ist.

## Der Webseite einen Namen geben

- **Title** (Titel) ist der Name Ihrer Webseite und steht oben auf jeder Seite. Nehmen Sie sich dafür ruhig einen Moment Zeit, denn später können Sie ihn nicht im Editor ändern, sondern nur in der Datei `config/app.yaml` in Ihrem Repository.
- **Repository name** (Name des Repositorys) ergibt sich aus dem Titel und wird ein Teil der Adresse. Erlaubt sind Buchstaben ohne Umlaute, Ziffern, Punkte, Binde- und Unterstriche, aber keine Leerzeichen.

Unter den Feldern steht die Adresse, die Ihre Webseite bekommt, zum Beispiel `your-github-name.github.io/our-garden`. Wenn Ihnen eine eigene Adresse lieber ist, können Sie später auch [eine eigene Domain verwenden](/de/setup/use-your-own-domain.html).

Klicken Sie dann auf **Next**.

## GitHub verbinden

Der dritte Schritt sagt Ihnen noch einmal, was Nera Pro tun wird. Bis hierher ist nichts angelegt. Los geht es erst mit der Schaltfläche **Authorize on GitHub** (Auf GitHub zustimmen): Sobald GitHub Ihre Zustimmung hat, wird Ihre Webseite angelegt und, falls Sie das gewählt haben, veröffentlicht.

Es öffnet sich ein kleines Fenster mit GitHub. Beim ersten Mal fragt GitHub Sie nach bis zu drei Dingen:

1. **Anmelden** bei Ihrem GitHub-Konto.
2. **Nera Pro installieren.** Vielleicht fragt GitHub, welche Repositorys Nera Pro benutzen darf. Beide Antworten funktionieren. Mit **Only select repositories** (Nur ausgewählte Repositorys) bekommt es das, was Sie auswählen, und Ihre neue Webseite kommt von selbst dazu. Hat Ihr Konto noch kein Repository, gibt es keines zum Auswählen, dann nehmen Sie **All repositories** (Alle Repositorys).
3. **Nera Pro zustimmen**, damit es das Repository in Ihrem Namen anlegen kann.

Danach schließt sich das Fenster von selbst. **Haben Sie das alles schon einmal gemacht, fragt GitHub vielleicht gar nichts,** und Ihre Webseite wird gleich nach dem Klick angelegt.

## Warten, bis die Webseite online ist

Jetzt können Sie sich kurz zurücklehnen. Nera Pro zeigt Ihnen jeden Schritt, zusammen dauert es etwa zwei Minuten. Die meiste Zeit davon braucht der letzte Schritt, **Run the first build** (Der erste Bau), in dem GitHub Ihre Webseite zusammensetzt. Lassen Sie die Seite bitte offen, denn sie sagt Ihnen auch, wenn etwas stockt.

![Die Seite „Your site is live“: Fünf Schritte von „Create the repository“ bis „Run the first build“ sind mit „Done“ markiert. Darunter stehen die Adresse der Webseite und die Schaltfläche „Open the editor“](/images/new-site-live.png)

Steht oben **Your site is live** (Ihre Webseite ist online), öffnen Sie die Adresse unter den Schritten. Findet der Browser die Seite noch nicht, versuchen Sie es nach einer Minute noch einmal.

## Die Beispielseiten ersetzen

Klicken Sie auf **Open the editor** (Den Editor öffnen), dann sehen Sie die Seiten Ihrer neuen Webseite. Am besten fangen Sie damit an:

1. **Die rechtlichen Seiten,** zum Beispiel **Imprint** (Impressum) und **Privacy** (Datenschutz). Darin stehen nur Platzhalter, und vielleicht braucht Ihre Webseite dort von Gesetzes wegen echte Texte.
2. **Die Startseite.** Das ist die Seite mit dem Dateinamen `index.md`.
3. **Die übrigen Beispielseiten und Beiträge.** Sie können sie als Muster für Ihre eigenen nehmen.

Wie das geht, ist in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html) beschrieben.

<h2 id="only-create-the-repository">Nur das Repository anlegen</h2>

Mit **Only create the repository** legt Nera Pro das Repository mit allen Dateien an, stellt die Webseite aber nicht online. So können Sie erst alles bearbeiten und veröffentlichen, wenn Sie zufrieden sind.

- **Private repository** (Privates Repository) ist ein Schalter, der bei dieser Wahl erscheint. Ist er an, sehen die Dateien nur Sie und die Personen, denen Sie auf GitHub Zugriff geben. Ist er aus, kann sie auf GitHub jeder sehen, auch wenn es noch keine Webseite gibt.
- **Wenn Sie ein privates Repository später auf GitHub Pages veröffentlichen möchten,** brauchen Sie einen bezahlten GitHub-Tarif.

Die übrigen Schritte sind gleich. Am Ende steht oben **Your site is ready to edit** (Ihre Webseite kann bearbeitet werden), und unter **Your sites** steht bei Ihrer Webseite **Not online yet** (noch nicht online).

Wenn Sie so weit sind, klicken Sie bei Ihrer Webseite auf **Edit pages** (Seiten bearbeiten) und dann oben auf **Publish this site** (Diese Webseite veröffentlichen). Dort wählen Sie zwischen GitHub Pages, Netlify und einer anderen Plattform. Welche davon zu Ihnen passt und wie es geht, steht in [Die Webseite veröffentlichen](/de/setup/publish-your-site.html).

## Wenn es stockt

Falls etwas nicht weitergeht, sagt Ihnen ein roter Kasten, was passiert ist, und die Schaltfläche darunter führt weiter. Von vorn anfangen müssen Sie nicht: Was schon erledigt ist, bleibt, und Nera Pro löscht nichts davon.

| Die Meldung | Was Sie tun |
|---|---|
| **A repository with this name already exists on your GitHub account.** (Ein Repository mit diesem Namen gibt es schon.) | Klicken Sie auf **Choose another name** (Einen anderen Namen wählen). |
| **Nera Pro is not installed on your GitHub account.** (Nera Pro ist in Ihrem GitHub-Konto nicht installiert.) | Klicken Sie auf **Install Nera Pro on GitHub** (Nera Pro auf GitHub installieren). |
| **Nera Pro is waiting for you to approve the permissions it needs on GitHub.** (Nera Pro wartet auf Ihre Zustimmung zu neuen Rechten.) | Klicken Sie auf **Approve the new permissions** (Den neuen Rechten zustimmen) und stimmen Sie auf GitHub zu. Gehen Sie dann zurück zu Nera Pro und klicken Sie auf **Continue** (Weiter) oder **Try again** (Noch einmal versuchen). |
| **GitHub no longer accepts your sign-in.** (GitHub nimmt Ihre Anmeldung nicht mehr an.) | Klicken Sie auf **Authorize on GitHub again** (Auf GitHub noch einmal zustimmen). |
| **GitHub could not be reached** (GitHub war nicht erreichbar) oder **The site's packages could not be installed.** (Die Bausteine der Webseite ließen sich nicht installieren.) | Warten Sie ein paar Minuten und klicken Sie dann auf **Try again**. |

Zwei weitere Fälle können vorkommen:

- **Create a new site lässt sich nicht anklicken, und eine Meldung sagt, dass Ihr Tarif eine Webseite enthält** (Your … plan includes 1 site). Dann ist in Ihrem Tarif kein Platz für eine weitere. Die größeren Tarife finden Sie unter **Plans and billing** (Tarife und Abrechnung).
- **Der letzte Schritt wird nicht fertig.** Ihre Webseite steht schon unter **Your sites**. Steht dort **Build failed** (Bau fehlgeschlagen), hilft Ihnen [Wenn etwas beim Veröffentlichen schiefgeht](/de/content/when-a-build-fails.html) weiter.
