---
layout: pages/default.pug
title: Die erste Website anlegen
description: Eine Vorlage und einen Namen wählen, und Nera Pro richtet die Website in Ihrem GitHub-Konto ein.
lang: de
slug: create-a-site
order: 10
---

In drei Schritten macht Nera Pro aus einem fertigen Beispiel, einem **Starter**, Ihre eigene Website. Danach ersetzen Sie die Beispieltexte durch Ihre eigenen.

Sie haben schon eine Website, die mit Nera gebaut ist? Dann [verbinden Sie sie](/de/setup/connect-a-site.html).

Sie brauchen ein Konto bei [GitHub](https://github.com), ein kostenloses genügt. GitHub bewahrt die Dateien Ihrer Website in einem **Repository** auf, das ist ein Ordner mit einem Verlauf. Die Website gehört Ihnen, nicht Nera Pro.

**Gut zu wissen, bevor Sie anfangen:** Wenn Sie gleich veröffentlichen, kann jeder die Website sehen, sobald sie fertig ist, und zwar noch mit den Beispielseiten des Starters. Auch das Repository mit seinen Dateien kann dann jeder sehen. Möchten Sie erst in Ruhe an der Website arbeiten, wählen Sie [Nur das Repository anlegen](#only-create-the-repository).

## Einen Starter wählen

Klicken Sie unter **Your sites** (Ihre Websites) auf **Create a new site** (Eine neue Website anlegen). Der erste Schritt zeigt sechs Starter:

![Der erste Schritt, „Create a new site“, mit vier der Starter: „Blog“, der gewählt ist, „Blog for developers“, „Photo blog“ und „Travel blog“, jeder mit einem Bild und einem Satz](/images/new-site-starters.png)

1. **Wählen Sie den Starter**, der Ihrer Vorstellung am nächsten kommt. Bei **Business** (Unternehmen) wählen Sie dazu eine von vier Gestaltungen. Die Beispieltexte sind auf Englisch.
2. **Wählen Sie, wann veröffentlicht wird.** Mit **Publish on GitHub Pages now** (Jetzt auf GitHub Pages veröffentlichen) geht Ihre Website sofort online. GitHub Pages ist der kostenlose Dienst von GitHub, der Websites zeigt.
3. Klicken Sie auf **Next** (Weiter).

GitHub Pages ist nicht für Onlineshops und andere kommerzielle Angebote gedacht. Deshalb ist bei **Portfolio** und **Business** schon **Only create the repository** (Nur das Repository anlegen) gewählt. Möchten Sie eine solche Website trotzdem jetzt veröffentlichen, öffnen Sie die **GitHub Pages terms** (Nutzungsbedingungen). Setzen Sie das Häkchen, wenn Ihre Website danach erlaubt ist.

## Der Website einen Namen geben

- **Title** (Titel) ist der Name Ihrer Website und steht oben auf jeder Seite. Wählen Sie ihn mit Bedacht: Später lässt er sich nicht im Editor ändern, sondern nur in der Datei `config/app.yaml` in Ihrem Repository.
- **Repository name** (Name des Repositorys) ergibt sich aus dem Titel und wird ein Teil der Adresse. Erlaubt sind Buchstaben ohne Umlaute, Ziffern, Punkte, Binde- und Unterstriche, aber keine Leerzeichen.

Unter den Feldern steht die Adresse, die Ihre Website bekommt, zum Beispiel `your-github-name.github.io/our-garden`. Später können Sie auch [eine eigene Domain verwenden](/de/setup/use-your-own-domain.html).

Klicken Sie auf **Next**.

## GitHub verbinden

Der dritte Schritt sagt noch einmal, was Nera Pro tun wird. Bis hierher ist nichts angelegt. Die Schaltfläche **Authorize on GitHub** (Auf GitHub zustimmen) startet es: Sobald GitHub Ihre Zustimmung hat, wird Ihre Website angelegt und, falls Sie das gewählt haben, veröffentlicht.

Es öffnet sich ein kleines Fenster mit GitHub. Beim ersten Mal fragt GitHub nach bis zu drei Dingen:

1. **Anmelden** bei Ihrem GitHub-Konto.
2. **Nera Pro installieren.** Fragt GitHub, welche Repositorys Nera Pro benutzen darf, geht beides. Mit **Only select repositories** (Nur ausgewählte Repositorys) bekommt es das, was Sie auswählen, und Ihre neue Website kommt von selbst dazu. Nehmen Sie **All repositories** (Alle Repositorys), wenn Ihr Konto noch kein Repository hat, denn dann gibt es keines zum Auswählen.
3. **Nera Pro zustimmen**, damit es das Repository in Ihrem Namen anlegen kann.

Danach schließt sich das Fenster von selbst. **Haben Sie das alles schon einmal gemacht, fragt GitHub vielleicht gar nicht,** und Ihre Website wird gleich nach dem Klick angelegt.

## Warten, bis die Website online ist

Nera Pro zeigt jetzt jeden Schritt. Das dauert etwa zwei Minuten, die meiste Zeit davon der letzte Schritt, **Run the first build** (Der erste Bau): GitHub setzt Ihre Website zusammen. Lassen Sie die Seite offen, denn sie sagt Ihnen auch, wenn etwas stockt.

![Die Seite „Your site is live“: Fünf Schritte von „Create the repository“ bis „Run the first build“ sind mit „Done“ markiert. Darunter stehen die Adresse der Website und die Schaltfläche „Open the editor“](/images/new-site-live.png)

Steht oben **Your site is live** (Ihre Website ist online), öffnen Sie die Adresse unter den Schritten. Findet der Browser die Seite noch nicht, versuchen Sie es nach einer Minute noch einmal.

## Die Beispielseiten ersetzen

Klicken Sie auf **Open the editor** (Den Editor öffnen). Sie sehen die Seiten Ihrer neuen Website. Fangen Sie damit an:

1. **Die rechtlichen Seiten,** zum Beispiel **Imprint** (Impressum) und **Privacy** (Datenschutz). Darin stehen nur Platzhalter, und Ihre Website braucht vielleicht von Gesetzes wegen echte Texte.
2. **Die Startseite.** Das ist die Seite mit dem Dateinamen `index.md`.
3. **Die übrigen Beispielseiten und Beiträge.** Nehmen Sie sie als Muster für Ihre eigenen.

Wie das geht, steht in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html).

<h2 id="only-create-the-repository">Nur das Repository anlegen</h2>

Mit **Only create the repository** legt Nera Pro das Repository mit allen Dateien an, stellt die Website aber nicht online. Sie können erst alles bearbeiten.

- **Private repository** (Privates Repository) ist ein Schalter, der bei dieser Wahl erscheint. Ist er an, sehen nur Sie die Dateien und die Personen, denen Sie auf GitHub Zugriff geben. Ist er aus, kann sie auf GitHub jeder sehen, auch wenn es noch keine Website gibt.
- **Um ein privates Repository später auf GitHub Pages zu veröffentlichen,** brauchen Sie einen bezahlten GitHub-Tarif.

Die übrigen Schritte sind gleich. Am Ende steht oben **Your site is ready to edit** (Ihre Website kann bearbeitet werden). Unter **Your sites** steht bei Ihrer Website **Not online yet** (noch nicht online).

Ist sie fertig, wählen Sie bei Ihrer Website **Edit pages** (Seiten bearbeiten) und klicken oben auf **Publish this site** (Diese Website veröffentlichen). Das führt Sie zu den Möglichkeiten: GitHub Pages, oder eine andere Plattform für eine kommerzielle Website.

## Wenn es stockt

Ein roter Kasten sagt, was passiert ist, und die Schaltfläche darunter führt weiter. Was schon erledigt ist, bleibt, und Nera Pro löscht nie etwas.

| Die Meldung | Was Sie tun |
|---|---|
| **A repository with this name already exists on your GitHub account.** (Ein Repository mit diesem Namen gibt es schon.) | Klicken Sie auf **Choose another name** (Einen anderen Namen wählen). |
| **Nera Pro is not installed on your GitHub account.** (Nera Pro ist in Ihrem GitHub-Konto nicht installiert.) | Klicken Sie auf **Install Nera Pro on GitHub** (Nera Pro auf GitHub installieren). |
| **Nera Pro is waiting for you to approve the permissions it needs on GitHub.** (Nera Pro wartet auf Ihre Zustimmung zu neuen Rechten.) | Klicken Sie auf **Approve the new permissions** (Den neuen Rechten zustimmen) und stimmen Sie auf GitHub zu. Gehen Sie dann zurück zu Nera Pro und klicken Sie auf **Continue** (Weiter) oder **Try again** (Noch einmal versuchen). |
| **GitHub no longer accepts your sign-in.** (GitHub nimmt Ihre Anmeldung nicht mehr an.) | Klicken Sie auf **Authorize on GitHub again** (Auf GitHub noch einmal zustimmen). |
| **GitHub could not be reached** (GitHub war nicht erreichbar) oder **The site's packages could not be installed.** (Die Bausteine der Website ließen sich nicht installieren.) | Warten Sie ein paar Minuten und klicken Sie dann auf **Try again**. |

Zwei weitere Fälle:

- **Create a new site lässt sich nicht anklicken, und eine Meldung sagt, dass Ihr Tarif eine Website enthält** (Your … plan includes 1 site). Dann ist kein Platz für eine weitere. Unter **Plans and billing** (Tarife und Abrechnung) finden Sie die größeren Tarife.
- **Der letzte Schritt wird nicht fertig.** Ihre Website steht schon unter **Your sites**. Steht dort **Build failed** (Bau fehlgeschlagen), hilft [Wenn etwas beim Veröffentlichen schiefgeht](/de/content/when-a-build-fails.html).
