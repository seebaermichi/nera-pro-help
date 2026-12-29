---
layout: pages/default.pug
title: Eine vorhandene Webseite verbinden
description: Wie Sie Nera Pro Zugriff auf eine Webseite geben, die schon auf GitHub oder GitLab liegt, und ein abgelaufenes GitLab-Token ersetzen.
lang: de
slug: connect-a-site
order: 30
---

Sie haben schon eine Webseite, die mit [Nera](https://nera.js.org/de/index.html) gebaut ist, und ihre Dateien liegen auf GitHub oder GitLab? Dann müssen Sie nicht von vorn anfangen. Sie verbinden die Webseite einmal, und von da an können Sie sie in Nera Pro bearbeiten. Das Verbinden ändert nichts an der Webseite und nichts an ihren Dateien.

Die Dateien liegen in einem **Repository**, das ist ein Ordner mit einem Verlauf. GitLab nennt es auch **Projekt**. Wenn Sie nicht wissen, wo Ihres liegt, kann es Ihnen die Person sagen, die die Webseite gebaut hat. Und falls Sie noch gar keine Webseite haben, [legen Sie Ihre erste an](/de/setup/create-a-site.html).

Gehören die Seiten, die Sie bearbeiten möchten, zu einer Laravel-App, lesen Sie zuerst [Eine Laravel-App verbinden](/de/developers/connect-a-laravel-app.html).

## In Nera Pro anfangen

1. Klicken Sie unter **Your sites** (Ihre Webseiten) auf **Connect a repository** (Ein Repository verbinden). Haben Sie noch keine Webseite in Nera Pro, heißt die Schaltfläche **Connect an existing repository** (Ein vorhandenes Repository verbinden).
2. Wählen Sie **GitHub** oder **GitLab**, je nachdem, wo die Dateien liegen.

## Eine Webseite auf GitHub verbinden

GitHub öffnet sich, und vielleicht müssen Sie sich erst anmelden oder Ihr Passwort bestätigen. Was Sie danach sehen, hängt davon ab, ob Sie Nera Pro mit diesem GitHub-Konto schon benutzt haben:

1. **Wählen Sie die Repositorys**, die Nera Pro benutzen darf:
   - **Only select repositories** (Nur ausgewählte Repositorys) ist für die meisten die bessere Wahl. Öffnen Sie **Select repositories** (Repositorys auswählen) und nehmen Sie das mit Ihrer Webseite.
   - **All repositories** (Alle Repositorys) gibt Nera Pro jedes Repository des Kontos, und es versucht dann, jedes davon als Webseite zu verbinden.
2. **Beim ersten Mal** klicken Sie auf **Install** (Installieren). **Ist Nera Pro schon installiert,** klicken Sie auf **Save** (Speichern).

GitHub bringt Sie danach zurück zu **Your sites**. Wenn es geklappt hat, sehen Sie die Meldung **Connected** (Verbunden) mit dem Namen des Repositorys, und Ihre Webseite steht in der Liste.

**Wenn Sie später eine weitere Webseite verbinden möchten,** geht das genauso. Nehmen Sie ihr Repository zu den schon ausgewählten dazu und lassen Sie diese, wie sie sind. Wenn Sie hier ein Repository entfernen, kann Nera Pro dessen Webseite nicht mehr bearbeiten.

Manchmal sieht es ein wenig anders aus:

- **Save lässt sich nicht anklicken.** Dann ist noch nichts geändert. Ist **All repositories** ausgewählt, wechseln Sie zu **Only select repositories** und nehmen Sie alle Ihre Webseiten, auch die, die schon in Nera Pro sind. Eine Webseite, die Sie weglassen, lässt sich dort nicht mehr bearbeiten.
- **In einem roten Kasten steht Not connected (Nicht verbunden) mit einer Liste von Repositorys.** Zusammen sind das mehr Webseiten, als Ihr Tarif enthält. Deshalb wurde keine der neuen verbunden. Gehen Sie auf demselben Weg noch einmal zu GitHub und wählen Sie nur Repositorys mit einer Webseite: das neue **und alle, die schon in Nera Pro sind**. Hat Ihr Tarif keinen Platz für eine weitere Webseite, kommt der Kasten wieder, bis Sie einen größeren Tarif haben.
- **Nera Pro fragt Connect this installation? (Diese Installation verbinden?)** Das passiert, wenn Sie auf GitHub angefangen haben und nicht in Nera Pro. Prüfen Sie, ob in der Liste Ihre Repositorys stehen, und klicken Sie auf **Connect** (Verbinden).

<h2 id="create-a-token">In GitLab ein Token anlegen</h2>

Für GitLab braucht Nera Pro ein **Access Token** (Zugriffstoken). Das ist ein langes Passwort, das Sie in GitLab für einen bestimmten Zweck anlegen und jederzeit wieder zurücknehmen können. Sie brauchen dafür in dem Projekt die Rolle **Maintainer** oder **Owner**. Vielleicht ist Ihr GitLab auf Deutsch eingestellt, hier stehen die englischen Bezeichnungen.

1. Öffnen Sie in GitLab das Projekt Ihrer Webseite. Wählen Sie im Menü links **Settings** (Einstellungen) und dann **Access tokens** (Zugriffstoken).
2. Klicken Sie auf **Add new token** (Neues Token hinzufügen) und füllen Sie das Formular aus:
   - **Token name** (Name des Tokens): `Nera Pro`. Unter diesem Namen erscheinen in GitLab später die Änderungen, die Sie veröffentlichen.
   - **Expiration date** (Ablaufdatum): GitLab schlägt einen Tag in etwa einem Monat vor. Wählen Sie einen späteren, höchstens ein Jahr im Voraus, und tragen Sie ihn in Ihren Kalender ein. Schon 14 Tage vorher erinnert Sie auch Nera Pro unter **Your sites** daran.
   - **Select a role** (Eine Rolle wählen): **Maintainer**.
   - **Select scopes** (Rechte wählen): nur **api**.
3. Klicken Sie unten auf **Create project access token** (Projekt-Zugriffstoken anlegen).
4. **Kopieren Sie das Token sofort** mit der Schaltfläche daneben, denn GitLab zeigt es nur dieses eine Mal.

![Das ausgefüllte Formular „Add a project access token“ in GitLab: der Name „Nera Pro“, ein Ablaufdatum in einem Jahr, die Rolle „Maintainer“ und ein Häkchen bei „api“](/images/gitlab-project-token.png)

Behandeln Sie das Token wie ein Passwort und verschicken Sie es nicht per E-Mail. Weil Sie es im Projekt angelegt haben, erreicht es nur dieses Projekt und sonst nichts in Ihrem GitLab-Konto.

### Wenn GitLab Ihnen kein Projekt-Token anbietet

Laut seiner Dokumentation gibt es Projekt-Token auf gitlab.com nur in den bezahlten Tarifen Premium und Ultimate. In einem Test im Dezember 2026, mit einem kostenlosen Konto und einem privaten Projekt darin, ging es trotzdem. Es lohnt sich also, diesen Weg zuerst zu versuchen.

Lehnt GitLab es ab, bleibt noch das **Personal Access Token** (persönliches Zugriffstoken) mit dem Recht **api**. Sie finden es in Ihren eigenen GitLab-Einstellungen unter **Access** (Zugriff). Dieser Weg wurde für diese Anleitung nicht getestet, und Sie sollten den Unterschied kennen: Ein solches Token erreicht **jedes Projekt, auf das Sie Zugriff haben**, nicht nur Ihre Webseite, und es handelt in Ihrem Namen. Lassen Sie in der Liste, die Nera Pro Ihnen zeigt, nur das Häkchen bei Ihrer Webseite stehen.

Betreibt Ihre Firma oder Organisation ein eigenes GitLab, hängen Projekt-Token dort laut derselben Dokumentation nicht vom Tarif ab.

## Eine Webseite auf GitLab verbinden

1. In Nera Pro sind Sie auf der Seite **Connect GitLab** (GitLab verbinden). Lassen Sie bei **Instance URL** (Adresse der Instanz) `https://gitlab.com` stehen, oder geben Sie die Adresse Ihres eigenen GitLab ein.
2. Fügen Sie das Token bei **Access token** ein und klicken Sie auf **Check token** (Token prüfen).
3. Die Seite **Connect these repositories?** (Diese Repositorys verbinden?) zeigt, was das Token erreicht. Lassen Sie das Häkchen bei Ihrer Webseite stehen und klicken Sie auf **Connect** (Verbinden).

Wenn es geklappt hat, sehen Sie unter **Your sites** die Meldung **Connected**. Nera Pro speichert das Token verschlüsselt und zeigt es nie wieder an.

Wird das Token nicht angenommen, steht der Grund unter dem Feld:

| Die Meldung | Was Sie tun |
|---|---|
| **GitLab did not accept the access token.** (GitLab hat das Token nicht angenommen.) | Kopieren Sie das ganze Token noch einmal, ohne Leerzeichen davor oder dahinter. Haben Sie es nicht mehr, legen Sie ein neues an. |
| **The access token is revoked or has expired.** (Das Token wurde zurückgenommen oder ist abgelaufen.) | Legen Sie ein neues an. |
| **The access token needs the "api" scope.** (Dem Token fehlt das Recht „api“.) | Legen Sie ein neues an und setzen Sie das Häkchen bei **api**. |
| **The token reaches no project as Maintainer.** (Das Token erreicht kein Projekt als Maintainer.) | Legen Sie ein neues mit der Rolle **Maintainer** an. |

## Nach dem Verbinden

Klicken Sie bei Ihrer Webseite auf **Edit pages** (Seiten bearbeiten), um ihre Seiten zu sehen. Wie es von dort weitergeht, ist in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html) beschrieben. Wundern Sie sich nicht, wenn bei der Webseite **No build yet** (Noch kein Bau) steht, bis Sie etwas veröffentlichen: Nera Pro weiß nur, was seit dem Verbinden geschehen ist.

<h2 id="token-expired">Wenn das GitLab-Token abgelaufen ist</h2>

Irgendwann gilt das Token nicht mehr, entweder weil sein Ablaufdatum erreicht ist oder weil jemand es in GitLab zurückgenommen hat. Ihre Webseite bleibt online, aber Nera Pro kann ihre Dateien nicht mehr lesen und nicht mehr ändern. Damit das Ablaufdatum Sie nicht überrascht, nennt es Ihnen eine Meldung unter **Your sites** und auf der Seite der Webseite schon 14 Tage vorher: **The GitLab token expires on …** (Das GitLab-Token läuft ab am …). Wenn Sie das Token dann ersetzen, können Sie ohne Unterbrechung weiterarbeiten. Hat GitLab es einmal abgelehnt, lautet die Meldung: **The GitLab token no longer works. Enter a new one.** (Das GitLab-Token gilt nicht mehr. Geben Sie ein neues ein.)

Beides ist auf demselben Weg schnell behoben:

1. [Legen Sie in GitLab ein neues Token an](#create-a-token), genau wie das erste.
2. Klicken Sie in Nera Pro unter **Your sites** in der Meldung auf **Replace token** (Token ersetzen). Die Seite der Webseite öffnet sich, und dort hat die Meldung ein Feld.
3. Fügen Sie das Token bei **New access token** (Neues Zugriffstoken) ein und klicken Sie auf **Replace token**.

Steht dort **The new token works** (Das neue Token funktioniert), können Sie weitermachen wie vorher. Die Webseite müssen Sie nicht noch einmal verbinden.
