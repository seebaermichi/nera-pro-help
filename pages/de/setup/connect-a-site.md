---
layout: pages/default.pug
title: Eine vorhandene Website verbinden
description: Nera Pro Zugriff auf eine Website geben, die schon auf GitHub oder GitLab liegt, und ein abgelaufenes GitLab-Token ersetzen.
lang: de
slug: connect-a-site
order: 20
---

Sie haben schon eine Website, die mit [Nera](https://nera.js.org/de/index.html) gebaut ist, und ihre Dateien liegen auf GitHub oder GitLab? Dann verbinden Sie sie, und Sie können sie in Nera Pro bearbeiten. Das Verbinden ändert nichts an der Website und nichts an ihren Dateien.

Die Dateien liegen in einem **Repository**, das ist ein Ordner mit einem Verlauf. GitLab nennt es auch **Projekt**. Wenn Sie nicht wissen, wo Ihres liegt, fragen Sie die Person, die die Website gebaut hat. Haben Sie noch keine Website, [legen Sie Ihre erste an](/de/setup/create-a-site.html).

## In Nera Pro anfangen

1. Klicken Sie unter **Your sites** (Ihre Websites) auf **Connect a repository** (Ein Repository verbinden). Haben Sie noch keine Website in Nera Pro, heißt die Schaltfläche **Connect an existing repository** (Ein vorhandenes Repository verbinden).
2. Wählen Sie **GitHub** oder **GitLab**, je nachdem, wo die Dateien liegen.

## Eine Website auf GitHub verbinden

GitHub öffnet sich. Vielleicht müssen Sie sich erst anmelden oder Ihr Passwort bestätigen. Was Sie dann sehen, hängt davon ab, ob Sie Nera Pro mit diesem GitHub-Konto schon benutzt haben:

1. **Wählen Sie die Repositorys**, die Nera Pro benutzen darf:
   - **Only select repositories** (Nur ausgewählte Repositorys) ist für die meisten die bessere Wahl. Öffnen Sie **Select repositories** (Repositorys auswählen) und nehmen Sie das mit Ihrer Website.
   - **All repositories** (Alle Repositorys) gibt Nera Pro jedes Repository des Kontos, und es versucht, jedes davon als Website zu verbinden.
2. **Beim ersten Mal** klicken Sie auf **Install** (Installieren). **Ist Nera Pro schon installiert,** klicken Sie auf **Save** (Speichern).

GitHub bringt Sie danach zurück zu **Your sites**. Die Meldung **Connected** (Verbunden) mit dem Namen des Repositorys sagt, dass es geklappt hat, und Ihre Website steht in der Liste.

**Wenn Sie später eine weitere Website verbinden,** ist der Weg derselbe. Nehmen Sie ihr Repository zu den schon gewählten dazu und lassen Sie diese, wie sie sind: Eine Website, deren Repository Sie hier entfernen, kann Nera Pro nicht mehr bearbeiten.

Wenn etwas anders ist:

- **Save lässt sich nicht anklicken.** Dann ist noch nichts geändert. Ist **All repositories** gewählt, wechseln Sie zu **Only select repositories** und nehmen Sie alle Ihre Websites, auch die, die schon in Nera Pro sind. Eine Website, die Sie weglassen, lässt sich dort nicht mehr bearbeiten.
- **In einem roten Kasten steht Not connected (Nicht verbunden) mit einer Liste von Repositorys.** Zusammen sind das mehr Websites, als Ihr Tarif enthält. Deshalb wurde keine der neuen verbunden. Gehen Sie auf demselben Weg noch einmal zu GitHub und wählen Sie nur Repositorys mit einer Website: das neue **und alle, die schon in Nera Pro sind**. Hat Ihr Tarif keinen Platz für eine weitere Website, kommt der Kasten wieder, bis Sie einen größeren Tarif haben.
- **Nera Pro fragt Connect this installation? (Diese Installation verbinden?)** Das passiert, wenn Sie auf GitHub angefangen haben und nicht in Nera Pro. Prüfen Sie, ob in der Liste Ihre Repositorys stehen, und klicken Sie auf **Connect** (Verbinden).

<h2 id="create-a-token">In GitLab ein Token anlegen</h2>

Für GitLab braucht Nera Pro ein **Access Token** (Zugriffstoken). Das ist ein langes Passwort, das Sie in GitLab für einen bestimmten Zweck anlegen und jederzeit zurücknehmen können. Sie brauchen in dem Projekt die Rolle **Maintainer** oder **Owner**. Die Oberfläche von GitLab kann auf Deutsch eingestellt sein, hier stehen die englischen Bezeichnungen.

1. Öffnen Sie in GitLab das Projekt Ihrer Website. Wählen Sie im Menü links **Settings** (Einstellungen) und dann **Access tokens** (Zugriffstoken).
2. Klicken Sie auf **Add new token** (Neues Token hinzufügen) und füllen Sie das Formular aus:
   - **Token name** (Name des Tokens): `Nera Pro`. Unter diesem Namen erscheinen in GitLab später die Änderungen, die Sie veröffentlichen.
   - **Expiration date** (Ablaufdatum): GitLab schlägt einen Tag in etwa einem Monat vor. Wählen Sie einen späteren, höchstens ein Jahr im Voraus, und tragen Sie ihn in Ihren Kalender ein.
   - **Select a role** (Eine Rolle wählen): **Maintainer**.
   - **Select scopes** (Rechte wählen): nur **api**.
3. Klicken Sie unten auf **Create project access token** (Projekt-Zugriffstoken anlegen).
4. **Kopieren Sie das Token sofort** mit der Schaltfläche daneben. GitLab zeigt es nur dieses eine Mal.

![Das ausgefüllte Formular „Add a project access token“ in GitLab: der Name „Nera Pro“, ein Ablaufdatum in einem Jahr, die Rolle „Maintainer“ und ein Häkchen bei „api“](/images/gitlab-project-token.png)

Behandeln Sie das Token wie ein Passwort und verschicken Sie es nicht per E-Mail. Weil Sie es im Projekt angelegt haben, erreicht es nur dieses Projekt und sonst nichts in Ihrem GitLab-Konto.

### Wenn GitLab Ihnen kein Projekt-Token anbietet

Laut seiner Dokumentation gibt es Projekt-Token auf gitlab.com nur in den bezahlten Tarifen Premium und Ultimate. Als wir es im Dezember 2026 mit einem kostenlosen Konto und einem eigenen privaten Projekt ausprobiert haben, ging es trotzdem. Versuchen Sie es also zuerst.

Lehnt GitLab es ab, bleibt ein **Personal Access Token** (persönliches Zugriffstoken) mit dem Recht **api**. Sie finden es in Ihren eigenen GitLab-Einstellungen unter **Access** (Zugriff). Diesen Weg haben wir nicht ausprobiert, und Sie sollten den Unterschied kennen: Ein solches Token erreicht **jedes Projekt, auf das Sie Zugriff haben**, nicht nur Ihre Website, und es handelt in Ihrem Namen. Lassen Sie in der Liste, die Nera Pro Ihnen zeigt, nur das Häkchen bei Ihrer Website stehen.

Auf einem GitLab, das Ihre Firma oder Organisation selbst betreibt, hängen Projekt-Token laut derselben Dokumentation nicht vom Tarif ab.

## Eine Website auf GitLab verbinden

1. In Nera Pro sind Sie auf der Seite **Connect GitLab** (GitLab verbinden). Lassen Sie bei **Instance URL** (Adresse der Instanz) `https://gitlab.com` stehen, oder geben Sie die Adresse Ihres eigenen GitLab ein.
2. Fügen Sie das Token bei **Access token** ein und klicken Sie auf **Check token** (Token prüfen).
3. Die Seite **Connect these repositories?** (Diese Repositorys verbinden?) zeigt, was das Token erreicht. Lassen Sie das Häkchen bei Ihrer Website und klicken Sie auf **Connect** (Verbinden).

Unter **Your sites** sagt die Meldung **Connected**, dass es geklappt hat. Nera Pro speichert das Token verschlüsselt und zeigt es nie wieder an.

Wird das Token nicht angenommen, steht der Grund unter dem Feld:

| Die Meldung | Was Sie tun |
|---|---|
| **GitLab did not accept the access token.** (GitLab hat das Token nicht angenommen.) | Kopieren Sie das ganze Token noch einmal, ohne Leerzeichen davor oder dahinter. Haben Sie es nicht mehr, legen Sie ein neues an. |
| **The access token is revoked or has expired.** (Das Token wurde zurückgenommen oder ist abgelaufen.) | Legen Sie ein neues an. |
| **The access token needs the "api" scope.** (Dem Token fehlt das Recht „api“.) | Legen Sie ein neues an und setzen Sie das Häkchen bei **api**. |
| **The token reaches no project as Maintainer.** (Das Token erreicht kein Projekt als Maintainer.) | Legen Sie ein neues mit der Rolle **Maintainer** an. |

## Nach dem Verbinden

Wählen Sie bei Ihrer Website **Edit pages** (Seiten bearbeiten), um ihre Seiten zu sehen. Wie es weitergeht, steht in [Eine Seite bearbeiten und veröffentlichen](/de/content/edit-and-publish.html). Vielleicht steht bei der Website **No build yet** (Noch kein Bau), bis Sie etwas veröffentlichen: Nera Pro weiß nur, was seit dem Verbinden geschehen ist.

<h2 id="token-expired">Wenn das GitLab-Token abgelaufen ist</h2>

Ein Token gilt nicht mehr, wenn sein Ablaufdatum erreicht ist oder jemand es in GitLab zurücknimmt. Ihre Website bleibt online, aber Nera Pro kann ihre Dateien nicht mehr lesen und nicht mehr ändern. Es warnt Sie nicht vorher. Danach meldet es: **The GitLab token no longer works. Enter a new one.** (Das GitLab-Token gilt nicht mehr. Geben Sie ein neues ein.)

1. [Legen Sie in GitLab ein neues Token an](#create-a-token), genau wie das erste.
2. Klicken Sie in Nera Pro unter **Your sites** in der Meldung auf **Replace token** (Token ersetzen). Die Seite der Website öffnet sich, und dort hat die Meldung ein Feld.
3. Fügen Sie das Token bei **New access token** (Neues Zugriffstoken) ein und klicken Sie auf **Replace token**.

Steht dort **The new token works** (Das neue Token funktioniert), können Sie weitermachen wie vorher. Sie müssen die Website nicht noch einmal verbinden.
