---
layout: pages/default.pug
title: Use your own domain
description: How to show your website at an address like www.example.com, and set the records your domain needs for it.
lang: en
slug: use-your-own-domain
order: 40
---

Your website is online, but its address is something like `your-github-name.github.io/our-garden`. That is hard to remember and doesn't look good on a business card. With a domain of your own, such as `www.example.com`, it looks quite different.

It takes two settings for this: one in Nera Pro and one at your **domain provider**, which is the company where you registered the domain. You need the sign-in for both. You can't buy a domain in Nera Pro itself.

This guide is for a site that Nera Pro has published on **GitHub Pages**. For the others, there is [If your site is on Netlify](#netlify) and [If your site is on another platform](#another-platform). If your site says **Not online yet**, [publish it](/setup/publish-your-site.html) first.

**Good to know before you start:** as soon as you enter the domain, the old address leads to the new one. Until your domain provider has the new record too, nobody can open the website. So it is best to have both sign-ins ready and to do the two settings right after each other.

## Choose the address

First decide which of the two you would like, because they need different records:

- **A subdomain** has something in front of your domain: `www.example.com` or `blog.example.com`. It needs one record and is the simpler choice.
- **The root domain** is the domain alone: `example.com`. It needs eight records.

Does the domain already show another website, or do you use it for email? Then choose a subdomain that is still free. That way, everything else stays as it is.

## Enter the domain in Nera Pro

1. Under **Your sites**, click on **Edit pages** on your site.
2. Scroll to the end of the page, to **Domain**.
3. Type the domain, without `https://` and without anything after it, for example `www.example.com`.
4. Click on **Use this domain**.

**Does your domain have an umlaut or an accent,** as in `www.bäckerei.example`? Then Nera Pro needs its other spelling, the one with `xn--`, here `www.xn--bckerei-5wa.example`. It is the same domain, only written with plain letters, because GitHub accepts it only like that. Look for this spelling at your domain provider, where it may be called **Punycode** or **ACE**, or ask them for it.

Nera Pro then sets the domain at GitHub and builds your site once more for the new address. Below the message you now see the records your domain needs. Please leave this page open, because you need them in a moment.

## Set the records at your domain provider

A **DNS record** tells browsers where to find the website of a domain. Sign in to your domain provider and look for **DNS**, **DNS settings** or **Name servers**.

It sounds more technical than it is: you only copy what Nera Pro shows you, exactly as it is written there.

### For a subdomain

Add **one** record:

| Type | Name | Value |
|---|---|---|
| CNAME | `www.example.com` | `your-github-name.github.io` |

- **Name:** many providers add the domain by themselves. In that case, type only the part in front of it, here `www`.
- **Value:** only this address, without the name of your site after it.
- If there is already a record for the same name, replace it. Please don't touch the others.

Below the record you also see **If this is your domain's root**. You don't need that for a subdomain.

### For a root domain

Add **eight** records, four of the type **A** and four of the type **AAAA**, all for the domain itself. Many providers want an `@` or an empty field as the name.

| Type | Value |
|---|---|
| A | `185.199.108.153` |
| A | `185.199.109.153` |
| A | `185.199.110.153` |
| A | `185.199.111.153` |
| AAAA | `2606:50c0:8000::153` |
| AAAA | `2606:50c0:8001::153` |
| AAAA | `2606:50c0:8002::153` |
| AAAA | `2606:50c0:8003::153` |

- Remove other **A** and **AAAA** records of the domain itself. Often the provider has set one for an empty page.
- **Don't touch MX and TXT records.** Your email needs them.
- For a domain with an ending in two parts, such as `example.co.uk`, Nera Pro shows a CNAME first. Open **If this is your domain's root** and use the records there instead.

If you also add the CNAME for `www` from the section above, GitHub leads visitors from `www.example.com` to `example.com`.

## Wait for the certificate

Now you need a little patience. It can take a few hours, sometimes a day, until a new record is known everywhere on the internet, above all if the name led somewhere else before. You can close the page in the meantime. When you come back, click on **Check again** to see how far it is:

| Nera Pro shows | What it means |
|---|---|
| DNS: **Not checked yet** | GitHub has only just started. Click on **Check again** after half a minute. |
| DNS: **Does not resolve yet** | There is no record for this name yet, or it is not known everywhere. |
| DNS: **Resolves, but not to GitHub Pages yet** | The name still leads somewhere else. Compare the record with the one in Nera Pro. If they are the same, just wait. |
| DNS: **Points to GitHub Pages** | The record is right. |
| Certificate: **None yet**, or a step such as **Requested from GitHub** | GitHub is getting the **certificate**. It makes the connection to your website secure, and you don't have to do anything for it. |
| Certificate: **Approved** | The website is ready at the new address. |

When the certificate says **Approved**, click on **Enforce HTTPS**. From then on, all visitors get the secure connection, even with an old link that starts with `http://`.

Then open the address at the top right of **Domain** and click through a few pages.

Sometimes GitHub gets stuck at this point. These two things help:

- **DNS says Points to GitHub Pages, but an hour later the certificate still says None yet.** Click on **Remove domain** and enter the domain again. This makes GitHub start over, and the certificate can then be there within minutes. Your records at the domain provider can stay as they are.
- **DNS has not changed after a day.** Compare the records once more, letter by letter. If they are right, remove the domain and enter it again here too.

## Remove the domain

1. Under **Domain**, click on **Remove domain**, then on **Remove**. Your website is at its `github.io` address again.
2. **After that, delete the records at your domain provider.** Nera Pro can't do that for you.

Please don't skip the second step. If a record still leads to GitHub although your website no longer uses it, it can be misused: somebody else could show their own website at your domain.

<h2 id="netlify">If your site is on Netlify</h2>

It works the same way here, with a few differences:

- The form is under **Address**, in the part **A domain of your own**. Only an owner of the team can use it.
- If it says that you have to sign in to Netlify first, click on **Sign in to Netlify again** under **Access to Netlify**.
- **It uses credits.** Your site is published once more when you enter a domain, and again when you remove it. The form tells you how many of your Netlify credits that takes.
- **The records are different.** A subdomain needs a CNAME to the `netlify.app` address of your site, a root domain only one A record. So copy what Nera Pro shows you, not the records from this guide.
- **There is no certificate line and no Enforce HTTPS.** When **Check again** says **Records found**, Netlify gets the certificate by itself.

Here too, delete the records at your domain provider after you have removed the domain.

<h2 id="another-platform">If your site is on another platform</h2>

In this case, you set the domain there. The platform tells you the records and gets the certificate. After that, enter the new address in Nera Pro under **Address**, this time with `https://`, and click on **Change address**, so that the links on your website use it.
