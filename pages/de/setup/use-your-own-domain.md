---
layout: pages/default.pug
title: Eine eigene Domain verwenden
description: Wie Sie Ihre Webseite unter einer Adresse wie www.example.com zeigen und die Einträge setzen, die Ihre Domain dafür braucht.
lang: de
slug: use-your-own-domain
order: 40
---

Ihre Webseite ist online, aber ihre Adresse lautet ungefähr `your-github-name.github.io/our-garden`. Das kann sich kaum jemand merken, und auf einer Visitenkarte sieht es auch nicht gut aus. Mit einer eigenen Domain, zum Beispiel `www.example.com`, ist das ganz anders.

Dafür sind zwei Einstellungen nötig: eine in Nera Pro und eine bei Ihrem **Domain-Anbieter**, also der Firma, bei der Sie die Domain registriert haben. Sie brauchen die Zugangsdaten für beide. Kaufen können Sie eine Domain in Nera Pro nicht.

Diese Anleitung gilt für eine Webseite, die Nera Pro auf **GitHub Pages** veröffentlicht hat. Für die anderen gibt es [Wenn Ihre Webseite bei Netlify ist](#netlify) und [Wenn Ihre Webseite auf einer anderen Plattform ist](#another-platform). Steht bei Ihrer Webseite **Not online yet** (noch nicht online), [veröffentlichen Sie sie](/de/setup/publish-your-site.html) zuerst.

**Gut zu wissen, bevor Sie anfangen:** Sobald Sie die Domain eintragen, führt die alte Adresse zur neuen. Bis auch Ihr Domain-Anbieter den neuen Eintrag hat, kann niemand die Webseite öffnen. Halten Sie deshalb am besten beide Zugänge bereit und nehmen Sie die zwei Einstellungen direkt nacheinander vor.

## Die Adresse wählen

Entscheiden Sie zuerst, welche der beiden Sie möchten, denn sie brauchen verschiedene Einträge:

- **Eine Subdomain** hat etwas vor Ihrer Domain stehen: `www.example.com` oder `blog.example.com`. Sie braucht einen Eintrag und ist die einfachere Wahl.
- **Die Hauptdomain** ist die Domain allein: `example.com`. Sie braucht acht Einträge.

Zeigt die Domain schon eine andere Webseite, oder nutzen Sie sie für E-Mails? Dann nehmen Sie eine Subdomain, die noch frei ist. So bleibt alles andere, wie es ist.

## Die Domain in Nera Pro eintragen

1. Klicken Sie unter **Your sites** (Ihre Webseiten) bei Ihrer Webseite auf **Edit pages** (Seiten bearbeiten).
2. Gehen Sie ans Ende der Seite, zu **Domain**.
3. Geben Sie die Domain ein, ohne `https://` und ohne etwas dahinter, zum Beispiel `www.example.com`.
4. Klicken Sie auf **Use this domain** (Diese Domain verwenden).

**Hat Ihre Domain einen Umlaut oder einen Akzent,** wie `www.bäckerei.example`? Dann braucht Nera Pro ihre andere Schreibweise, die mit `xn--`, hier `www.xn--bckerei-5wa.example`. Es ist dieselbe Domain, nur mit einfachen Buchstaben geschrieben, denn GitHub nimmt sie nur so an. Suchen Sie diese Schreibweise bei Ihrem Domain-Anbieter, wo sie zum Beispiel **Punycode** oder **ACE** heißt, oder fragen Sie dort danach.

Nera Pro stellt die Domain dann bei GitHub ein und baut Ihre Webseite für die neue Adresse noch einmal. Unter der Meldung stehen jetzt die Einträge, die Ihre Domain braucht. Lassen Sie diese Seite bitte offen, denn Sie brauchen sie gleich.

## Die Einträge beim Domain-Anbieter setzen

Ein **DNS-Eintrag** sagt den Browsern, wo sie die Webseite einer Domain finden. Melden Sie sich bei Ihrem Domain-Anbieter an und suchen Sie nach **DNS**, **DNS-Einstellungen** oder **Nameserver**.

Das klingt technischer, als es ist: Sie übernehmen nur, was Nera Pro Ihnen zeigt, und zwar genau so, wie es dort steht.

### Für eine Subdomain

Legen Sie **einen** Eintrag an:

| Type (Typ) | Name | Value (Wert) |
|---|---|---|
| CNAME | `www.example.com` | `your-github-name.github.io` |

- **Name:** Viele Anbieter ergänzen die Domain von selbst. Dann geben Sie nur den Teil davor ein, hier `www`.
- **Wert:** nur diese Adresse, ohne den Namen Ihrer Webseite dahinter.
- Gibt es für denselben Namen schon einen Eintrag, ersetzen Sie ihn. Die anderen fassen Sie bitte nicht an.

Unter dem Eintrag steht außerdem **If this is your domain's root** (Wenn das Ihre Hauptdomain ist). Für eine Subdomain brauchen Sie das nicht.

### Für eine Hauptdomain

Legen Sie **acht** Einträge an, vier vom Typ **A** und vier vom Typ **AAAA**, alle für die Domain selbst. Viele Anbieter möchten als Namen ein `@` oder ein leeres Feld.

| Type (Typ) | Value (Wert) |
|---|---|
| A | `185.199.108.153` |
| A | `185.199.109.153` |
| A | `185.199.110.153` |
| A | `185.199.111.153` |
| AAAA | `2606:50c0:8000::153` |
| AAAA | `2606:50c0:8001::153` |
| AAAA | `2606:50c0:8002::153` |
| AAAA | `2606:50c0:8003::153` |

- Entfernen Sie andere **A**- und **AAAA**-Einträge der Domain selbst. Oft hat der Anbieter einen für eine leere Seite gesetzt.
- **Fassen Sie MX- und TXT-Einträge nicht an.** Ihre E-Mails brauchen sie.
- Bei einer Domain mit zweiteiliger Endung, zum Beispiel `example.co.uk`, zeigt Nera Pro zuerst einen CNAME. Öffnen Sie **If this is your domain's root** und nehmen Sie stattdessen die Einträge, die dort stehen.

Wenn Sie außerdem den CNAME für `www` aus dem Abschnitt darüber anlegen, führt GitHub Besucher:innen von `www.example.com` zu `example.com`.

## Auf das Zertifikat warten

Jetzt brauchen Sie ein wenig Geduld. Es kann ein paar Stunden dauern, manchmal einen Tag, bis ein neuer Eintrag überall im Internet bekannt ist, vor allem wenn der Name vorher woandershin führte. Die Seite können Sie solange schließen. Wenn Sie zurückkommen, klicken Sie auf **Check again** (Noch einmal prüfen) und sehen, wie weit es ist:

| Nera Pro zeigt | Was es bedeutet |
|---|---|
| DNS: **Not checked yet** (Noch nicht geprüft) | GitHub hat gerade erst angefangen. Klicken Sie nach einer halben Minute auf **Check again**. |
| DNS: **Does not resolve yet** (Noch nicht gefunden) | Für diesen Namen gibt es noch keinen Eintrag, oder er ist noch nicht überall bekannt. |
| DNS: **Resolves, but not to GitHub Pages yet** (Gefunden, führt aber noch nicht zu GitHub Pages) | Der Name führt noch woandershin. Vergleichen Sie den Eintrag mit dem in Nera Pro. Sind beide gleich, warten Sie einfach. |
| DNS: **Points to GitHub Pages** (Führt zu GitHub Pages) | Der Eintrag stimmt. |
| Certificate (Zertifikat): **None yet** (Noch keines) oder ein Schritt wie **Requested from GitHub** (Bei GitHub angefordert) | GitHub besorgt das **Zertifikat**. Es macht die Verbindung zu Ihrer Webseite sicher, und Sie müssen dafür nichts tun. |
| Certificate: **Approved** (Ausgestellt) | Die Webseite ist unter der neuen Adresse bereit. |

Steht beim Zertifikat **Approved**, klicken Sie auf **Enforce HTTPS** (HTTPS erzwingen). Von da an bekommen alle Besucher:innen die sichere Verbindung, auch mit einem alten Link, der mit `http://` anfängt.

Öffnen Sie danach die Adresse oben rechts bei **Domain** und klicken Sie sich durch ein paar Seiten.

Manchmal bleibt GitHub an dieser Stelle hängen. Diese zwei Dinge helfen:

- **Bei DNS steht Points to GitHub Pages, aber das Zertifikat steht eine Stunde später noch auf None yet.** Klicken Sie auf **Remove domain** (Domain entfernen) und tragen Sie die Domain neu ein. Dann fängt GitHub von vorn an, und das Zertifikat kann schon nach wenigen Minuten da sein. Ihre Einträge beim Domain-Anbieter können bleiben, wie sie sind.
- **Bei DNS hat sich nach einem Tag nichts geändert.** Vergleichen Sie die Einträge noch einmal Buchstabe für Buchstabe. Stimmen sie, entfernen Sie auch hier die Domain und tragen sie neu ein.

## Die Domain entfernen

1. Klicken Sie unter **Domain** auf **Remove domain**, dann auf **Remove** (Entfernen). Ihre Webseite ist wieder unter ihrer `github.io`-Adresse erreichbar.
2. **Löschen Sie danach die Einträge bei Ihrem Domain-Anbieter.** Das kann Nera Pro nicht für Sie tun.

Lassen Sie den zweiten Schritt bitte nicht aus. Wenn ein Eintrag noch zu GitHub führt, obwohl Ihre Webseite ihn nicht mehr nutzt, lässt er sich missbrauchen: Jemand anderes könnte unter Ihrer Domain seine eigene Webseite zeigen.

<h2 id="netlify">Wenn Ihre Webseite bei Netlify ist</h2>

Hier geht es genauso, mit ein paar Unterschieden:

- Das Formular steht unter **Address** (Adresse) im Teil **A domain of your own** (Eine eigene Domain). Benutzen können es nur Personen mit der Rolle **Owner** (Inhaber:in) im Team.
- Steht dort, dass Sie sich erst bei Netlify anmelden müssen, klicken Sie unter **Access to Netlify** (Zugang zu Netlify) auf **Sign in to Netlify again** (Noch einmal bei Netlify anmelden).
- **Es kostet Credits.** Wenn Sie eine Domain eintragen, wird Ihre Webseite noch einmal veröffentlicht, und beim Entfernen wieder. Das Formular sagt Ihnen, wie viele Ihrer Netlify-Credits das braucht.
- **Die Einträge sind andere.** Eine Subdomain braucht einen CNAME zur `netlify.app`-Adresse Ihrer Webseite, eine Hauptdomain nur einen A-Eintrag. Übernehmen Sie also, was Nera Pro Ihnen zeigt, und nicht die Einträge aus dieser Anleitung.
- **Es gibt keine Zeile für das Zertifikat und kein Enforce HTTPS.** Sagt **Check again**, dass die Einträge gefunden sind (**Records found**), besorgt Netlify das Zertifikat von selbst.

Löschen Sie auch hier die Einträge beim Domain-Anbieter, nachdem Sie die Domain entfernt haben.

<h2 id="another-platform">Wenn Ihre Webseite auf einer anderen Plattform ist</h2>

In diesem Fall stellen Sie die Domain dort ein. Die Plattform nennt Ihnen die Einträge und besorgt das Zertifikat. Tragen Sie danach die neue Adresse in Nera Pro unter **Address** ein, diesmal mit `https://`, und klicken Sie auf **Change address** (Adresse ändern), damit die Links auf Ihrer Webseite sie verwenden.
