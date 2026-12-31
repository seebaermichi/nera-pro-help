---
layout: pages/default.pug
title: Eine Laravel-App verbinden
description: Für Entwickler:innen. Wie Sie das Repository einer Laravel-App mit Nera Pro verbinden, den Branch für die Änderungen wählen, zeigen, was live ist, und das Projekt wieder entfernen.
lang: de
slug: connect-a-laravel-app
order: 20
---

Im Impressum oder auf der Seite „Über uns“ Ihrer Laravel-App fehlt ein Satz, und jedes Mal müssen Sie ihn selbst einbauen. Mit dem Paket [nera-static/laravel-content](https://github.com/seebaermichi/nera-laravel-content#readme) sind solche Seiten Markdown-Dateien im Repository Ihrer App, und in Nera Pro kann sie auch jemand anderes bearbeiten.

Der Code Ihrer App ist dabei sicher: Nera Pro ändert nur die Seiten und die Bilder und Dokumente, die dazugehören. Und wenn Sie möchten, kommt keine Änderung in Ihren Haupt-Branch, bevor Sie sie selbst gemergt haben.

## Was ein Content-Projekt ist

Nera Pro nennt ein solches Repository **content project** (Content-Projekt). Es erkennt es am Block `content` in der Datei `config/app.yaml`, der zwei Ordner nennt:

```yaml
lang: de
content:
    pages: pages
    assets: assets
```

Die Datei muss auf dem **Standard-Branch** des Repositorys liegen, das ist meistens `main`, denn dort sucht Nera Pro danach. Ohne den Block hält es das Repository für eine Webseite, die mit Nera gebaut ist.

## Bevor Sie anfangen

Installieren Sie das Paket, zeigen Sie eine erste Seite in Ihrer App an und pushen Sie alles auf den Standard-Branch. Die README beschreibt das auf Englisch Schritt für Schritt unter [The simple way](https://github.com/seebaermichi/nera-laravel-content#the-simple-way) (der einfache Weg). Kommen Sie hierher zurück, wenn Sie dort beim Verbinden des Repositorys angekommen sind.

Ein Content-Projekt zählt in Ihrem Tarif als eine Webseite.

## Das Repository auf GitHub verbinden

Klicken Sie unter **Your sites** (Ihre Webseiten) auf **Connect a repository** (Ein Repository verbinden) und wählen Sie **GitHub**. Haben Sie noch keine Webseite in Nera Pro, heißt die Schaltfläche **Connect an existing repository** (Ein vorhandenes Repository verbinden). Die Klicks danach sind in [Eine vorhandene Webseite verbinden](/de/setup/connect-a-site.html) beschrieben.

Eine Auswahl ist hier wichtiger als bei einer Webseite: Nehmen Sie **Only select repositories** (Nur ausgewählte Repositorys) und wählen Sie nur dieses eine Repository, dazu die, die schon in Nera Pro sind. Der Zugriff gilt immer für ein ganzes Repository, denn auf einen Ordner kann GitHub ihn nicht beschränken. Je weniger Repositorys Nera Pro erreicht, desto besser.

Ausprobiert wurde diese Anleitung mit einem Repository auf GitLab. Was hier über GitHub steht, stammt aus den Ansichten von Nera Pro und aus der Dokumentation von GitHub.

## Das Repository auf GitLab verbinden

Für GitLab braucht Nera Pro ein Access Token (Zugriffstoken). Welches Sie anlegen, entscheidet darüber, wie viel es erreicht:

- **Ein Project Access Token** (Projekt-Zugriffstoken) ist die beste Wahl, denn es erreicht nur dieses eine Projekt und sonst nichts. Geben Sie ihm die Rolle **Maintainer** und das Recht **api**. Wie das geht, ist unter [In GitLab ein Token anlegen](/de/setup/connect-a-site.html#create-a-token) beschrieben.
- **Ein Konto, das nur Nera Pro benutzt,** ist der Ausweg, wenn Ihr GitLab Ihnen kein Projekt-Token anbietet. Legen Sie dort ein neues Konto an, machen Sie es in diesem einen Projekt zum **Maintainer** und legen Sie darin ein persönliches Zugriffstoken mit dem Recht **api** an. Dieser Weg wurde für diese Anleitung nicht ausprobiert. Ein persönliches Token Ihres eigenen Kontos würde jedes Projekt erreichen, auf das Sie Zugriff haben.

Klicken Sie dann unter **Your sites** auf **Connect a repository**, wählen Sie **GitLab**, fügen Sie das Token ein und klicken Sie auf **Check token** (Token prüfen). Lassen Sie auf der Seite **Connect these repositories?** (Diese Repositorys verbinden?) das Häkchen bei Ihrer App stehen und klicken Sie auf **Connect** (Verbinden).

Klicken Sie nun bei Ihrem neuen Projekt auf **Edit pages** (Seiten bearbeiten). Wenn alles stimmt, beginnt ein Kasten über der Liste der Seiten mit **This is a content project** (Das ist ein Content-Projekt), und er nennt die beiden Ordner, in denen Nera Pro arbeitet.

## Den Branch für die Änderungen wählen

Zunächst geht jede Änderung direkt in den Standard-Branch und ist nach Ihrem nächsten Deploy live. Möchten Sie jede Änderung lieber vorher ansehen, lassen Sie Nera Pro in einen eigenen Branch schreiben. Sie finden diese Einstellung unter **Branch**, unterhalb der Liste der Seiten.

1. **Legen Sie den Branch an**, auf GitHub oder GitLab, zum Beispiel `content`, ausgehend von Ihrem Standard-Branch. Es muss ihn schon geben, denn Nera Pro legt keinen an.
2. Geben Sie seinen Namen bei **Changes go to the branch** (Änderungen gehen in den Branch) ein.
3. Setzen Sie das Häkchen bei **Open a merge request into the default branch after a change** (Nach einer Änderung einen Merge Request in den Standard-Branch öffnen). Bei einem Repository auf GitHub steht dort **pull request**.
4. Klicken Sie auf **Save** (Speichern).

![Der Kasten „Branch“ auf der Projektseite: Zwei Commits auf „content“ sind noch nicht auf „main“, darunter der Link „Merge request !6“, das Feld mit dem Branch „content“ und das Häkchen für den Merge Request](/images/content-project-branch.png)

Nach der nächsten Änderung öffnet Nera Pro einen Merge Request. Solange dieser offen ist, kommen spätere Änderungen dazu, es gibt also nie mehr als einen. Der Kasten **Branch** sagt Ihnen, wie viele Commits warten, und verlinkt den Merge Request.

**Nera Pro mergt ihn nie.** Das bleibt Ihnen überlassen, und live ist die Änderung nach dem Deploy, der darauf folgt. Achten Sie darauf, dass der Branch beim Mergen nicht gelöscht wird, denn Nera Pro schreibt weiter hinein.

### Den Haupt-Branch schützen

Die Einstellung in Nera Pro legt fest, wohin Änderungen gehen. Dass nichts an Ihnen vorbeikommt, kann aber nur GitHub oder GitLab sicherstellen. Schützen Sie den Haupt-Branch deshalb dort:

- **Auf GitLab** öffnen Sie **Settings** (Einstellungen), dann **Repository**, und suchen Sie **Protected branches** (Geschützte Branches). In neueren Versionen heißt es **Branch rules** (Branch-Regeln). Stellen Sie für `main` bei **Allowed to push and merge** (Darf pushen und mergen) **No one** (Niemand) ein und bei **Allowed to merge** (Darf mergen) **Maintainers**.
- **Auf GitHub** legen Sie für den Standard-Branch ein Branch-Ruleset (Regelwerk) mit der Regel **Require a pull request before merging** (Vor dem Mergen einen Pull Request verlangen) an und nehmen Nera Pro nicht in die Bypass-Liste (Ausnahmen) auf.

Auf GitLab genügt ein geschützter Branch allein nicht: Normalerweise darf jeder Maintainer trotzdem hineinpushen, und auch das Token von Nera Pro ist ein Maintainer. Erst mit **No one** lehnt GitLab einen solchen Push ab. Ihre eigenen Änderungen brauchen dann ebenfalls einen Merge Request.

Ist in Nera Pro noch der geschützte Branch eingestellt, antwortet **Publish** (Veröffentlichen) mit **Nothing was published** (Es wurde nichts veröffentlicht). Der Text bleibt im Editor. Klicken Sie dort auf **Save** (Speichern), bevor Sie die Seite verlassen, damit nichts verloren geht. Wählen Sie dann auf der Projektseite unter **Branch** den anderen Branch und klicken Sie auf **Publish all** (Alles veröffentlichen).

## Zeigen, was live ist

Nera Pro deployt Ihre App nicht, deshalb kann es von sich aus nicht wissen, wann eine Änderung dort angekommen ist. Ihre App kann es ihm aber sagen, und dann sehen alle, die eine Seite bearbeiten, ob ihre Änderung live ist.

1. Klicken Sie auf der Projektseite unter **What is live** (Was live ist) auf **Set up the report** (Die Meldung einrichten).
2. Es erscheinen zwei Zeilen, `NERA_REPORT_URL` und `NERA_REPORT_SECRET`. Kopieren Sie sie mit der Schaltfläche daneben und fügen Sie sie in die Datei `.env` auf Ihrem Server ein. Die zweite ist ein Passwort und gehört deshalb nicht ins Repository.
3. Ergänzen Sie am Ende Ihres Deploys diesen Befehl:

```bash
php artisan nera:report
```

Schlägt der Befehl fehl, kann er Ihren Deploy anhalten. Wie Sie das verhindern, steht in der README unter [Telling Nera Pro what is live](https://github.com/seebaermichi/nera-laravel-content#telling-nera-pro-what-is-live) (Nera Pro sagen, was live ist). Eine App, die den Content-Branch selbst abruft, wie in der README unter „The live way“, braucht keinen Befehl, denn sie meldet sich von allein.

Nach dem nächsten Deploy steht in dem Kasten, wann sich die App zuletzt gemeldet hat und mit welchem Commit. Von da an sehen Sie oben auf der Projektseite und im Editor einen von zwei Hinweisen:

| Hinweis | Was er bedeutet |
|---|---|
| **Not live yet** (Noch nicht live) | Die Änderung ist im Repository, aber die App zeigt sie noch nicht. Sie wartet noch auf das Mergen oder den Deploy. |
| **Live** | Die App zeigt die letzte Änderung. |

Falls jemand Unbefugtes das Passwort gesehen hat, klicken Sie auf **Create a new secret** (Ein neues Geheimnis anlegen). Das alte gilt sofort nicht mehr, tragen Sie das neue also gleich in die Datei `.env` ein.

## Das Projekt aus Nera Pro entfernen

Sie können das Projekt jederzeit aus Nera Pro herausnehmen. Ihre App zeigt ihre Seiten weiter an, denn die Dateien bleiben in Ihrem Repository.

Eines geht allerdings verloren: **Änderungen, die gespeichert, aber nicht veröffentlicht sind**, auch die von anderen in Ihrem Team. Auf der Projektseite sehen Sie nur Ihre eigenen. Fragen Sie deshalb vorher die anderen, ob sie noch etwas veröffentlichen möchten.

1. Klicken Sie am Ende der Projektseite auf **Remove from Nera Pro** (Aus Nera Pro entfernen). Diese Schaltfläche sieht nur, wer im Team die Rolle **Owner** (Inhaber:in) hat. Fehlt sie bei Ihnen, fragen Sie die Person, die das Repository verbunden hat.
2. Lesen Sie, was in dem Fenster steht, und klicken Sie auf **Remove** (Entfernen).

Danach sind Sie wieder unter **Your sites** und sehen die Meldung **Removed … from Nera Pro. Its files are unchanged.** (… wurde aus Nera Pro entfernt. Die Dateien sind unverändert.) Steht dort stattdessen **GitLab did not let Nera Pro remove its webhook** (GitLab ließ Nera Pro seinen Webhook nicht entfernen), löschen Sie den Webhook im GitLab-Projekt unter **Settings**, **Webhooks**.

Unter der Schaltfläche finden Sie auch **Delete project** (Projekt löschen), aber ohne eigene Schaltfläche: Nera Pro hat Ihre App nicht online gestellt und kann sie deshalb auch nicht offline nehmen.

## Was auf GitHub oder GitLab noch zu tun ist

Nera Pro hat das Projekt nun vergessen, aber den Zugriff, den Sie ihm einmal gegeben haben, gibt es auf GitHub oder GitLab noch. Nehmen Sie ihn dort zurück:

- **Auf GitLab** widerrufen Sie das Token im Projekt unter **Settings**, **Access tokens** (Zugriffstoken). Haben Sie ein eigenes Konto nur für Nera Pro angelegt, können Sie stattdessen dieses entfernen. Wird das Token in Nera Pro noch für andere Projekte benutzt, behalten Sie es.
- **Auf GitHub** öffnen Sie Ihre Einstellungen, dann **Applications** (Anwendungen), und klicken neben Nera Pro auf **Configure** (Konfigurieren). Nehmen Sie das Repository unter **Repository access** (Zugriff auf Repositorys) aus der Liste und klicken Sie auf **Save** (Speichern). Ist es das einzige, klicken Sie stattdessen auf **Uninstall** (Deinstallieren). Gehört das Repository einer Organisation, finden Sie Nera Pro in den Einstellungen der Organisation unter **GitHub Apps**.
- **In Ihrer App** entfernen Sie die beiden Zeilen `NERA_REPORT_…` aus der Datei `.env` und `php artisan nera:report` aus dem Deploy. Sonst versucht jeder Deploy, sich bei einem Projekt zu melden, das es nicht mehr gibt.

Ein offener Merge Request und der Branch für die Änderungen bleiben, wie sie sind. Mergen Sie, was Sie behalten möchten, danach können Sie den Branch löschen.

## Mehr in der README

Alles, was in Ihrer App geschieht, beschreibt die README des Pakets auf Englisch:

- [Installation](https://github.com/seebaermichi/nera-laravel-content#installation)
- [The live way](https://github.com/seebaermichi/nera-laravel-content#the-live-way) (der Live-Weg): Mit einem Webhook ist eine Änderung in Sekunden live, ganz ohne Deploy.
- [Den Deploy mit `nera:guard` prüfen](https://github.com/seebaermichi/nera-laravel-content#check-the-deploy-neraguard): Der Deploy hält an, wenn ein Commit von Nera Pro etwas anderes als Inhalte geändert hat.
- [Static pages](https://github.com/seebaermichi/nera-laravel-content#static-pages-no-php-for-a-page) (statische Seiten): Seiten als HTML-Dateien exportieren, damit der Webserver sie ohne PHP ausliefert.
