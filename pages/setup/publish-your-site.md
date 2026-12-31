---
layout: pages/default.pug
title: Publish your site
description: How to put a website online that says "Not online yet", and which of the ways to publish it suits you.
lang: en
slug: publish-your-site
order: 20
---

You have created a website in Nera Pro and chosen **Only create the repository**. Since then, you have been able to work on it in peace, because under **Your sites** it says **Not online yet**: apart from the files on GitHub, there is nothing to see. Now it is ready, and visitors should be able to find it.

It only takes a click and about two minutes. What deserves a little more thought is the question of where your website should live, because Nera Pro has no button that moves it to another place later. What you can do is [delete the project](/account/plan-and-billing.html#remove-a-website): if Nera Pro has published the website, it then takes it offline again.

Does your site already say **Published**? Then you don't need this guide. How your changes get online is described in [Edit a page and publish it](/content/edit-and-publish.html).

## Choose where to publish

There are three ways. The first two are set up by Nera Pro, the third one by you:

- **GitHub Pages** is the simplest way, and it is free. It suits a blog, a club or a personal page. Online shops and other commercial services are not allowed there. If your repository is private, you also need a paid GitHub plan.
- **Netlify** is right for every kind of website, so for a business or a shop too. You need an account at [Netlify](https://www.netlify.com), and a free one is enough to begin with. Its free plan covers about 20 publishes a month, more on that [below](#netlify-credits). In return, you can look at your site there before anyone else does.
- **Another platform,** for example Cloudflare Pages, makes sense if you already have an account there or need something special. You set up the site there yourself, so this takes a little experience.

**Who can see what?** Your website and your repository are two different things. On GitHub Pages, everyone can see the website, even if the repository is private. On Netlify, you choose who can see the website, and on another platform it depends on the settings there. The repository stays as it is in any case: if it is public, everyone can read its files on GitHub, and could do so before you published.

## Before you publish

- **Replace the example pages.** Whatever is still in them goes online too. Take a special look at the legal pages such as **Imprint** and **Privacy**, because they only contain placeholders.
- **Publish what you have only saved.** If the page of your site lists changes under **Not published yet**, click on **Publish all** first. Otherwise they are missing from the website. As long as the site is not online, this only puts them into your repository.

Then open the place where you publish:

1. Under **Your sites**, click on **Edit pages** on your site.
2. At the top, next to **Not published yet**, click on **Publish this site**. The page jumps down to a box with the three ways.

## Publish on GitHub Pages

1. Under **GitHub Pages**, read the address your site will get. It is usually made up of your GitHub name and the name of the repository.
2. Open the **GitHub Pages terms** if you are not sure whether your website is allowed there.
3. Click on **Publish on GitHub Pages**.

Nera Pro tells you that GitHub Pages is switched on, and the address of your site appears at the top. GitHub now puts the website together. When it says **Published** below the address, everyone can see your site.

## Publish on Netlify

Only somebody with the role **Owner** in your team can do this. For everyone else, the box says whom to ask.

First choose who can see the site:

- **Check it first** is already chosen. Only people who are signed in to your Netlify team can open the website, everyone else gets a page from Netlify instead. So you can look at everything in peace. With a free Netlify plan, only the owner of the Netlify team can open it, so nobody else can look at it with you yet.
- **Publish for everyone now** shows the website to all visitors as soon as it is ready.

Then click on **Publish on Netlify**. The first time, a window with Netlify opens. Sign in there and click on **Authorize**, so that Nera Pro may create the site for you. After that, Nera Pro goes on by itself. If you have closed the window by mistake, click on **Open the sign-in again**. You only sign in once for the whole team.

Your site gets an address that ends in `netlify.app`. When it says **Published** below it at the top, open it.

### Make the site public

If you have chosen **Check it first**, your visitors still see nothing at this point. When you are happy with the site:

1. On the page of your site, scroll down to **Address**.
2. Under **Who can see the site**, click on **Make public**.

This works right away, and the site isn't built again for it. If you want to make the site private again later, you do that at Netlify, in the settings of your project under **Project visibility**, because Nera Pro has no button for it.

<h3 id="netlify-credits">What the credits are about</h3>

Netlify counts in **credits**. The free plan includes 300 a month, and each time your site is published, 15 of them are used, no matter how small the change is. Your visitors use credits as well, and the more pictures they load, the more it is. If the credits of the free plan run out, Netlify pauses all the websites of your Netlify team until its next month begins, and nobody can open them.

That is why it is worth [collecting changes](/content/save-and-publish-later.html): use **Save** in the editor, and then put everything online at once with **Publish all**. This counts as one publish.

<h2 id="another-platform">Publish on another platform</h2>

In this case, the platform fetches the files from your repository and builds the website itself. Under **Another platform**, Nera Pro shows you what it needs for that:

1. **Create a site on the platform** from your GitHub repository. The links to the guides of Netlify and Cloudflare Pages show you how.
2. **Copy the settings** that Nera Pro shows you there, above all the build command and the folder to publish.
3. **Come back to Nera Pro with the address.** Enter it in the field, with `https://` at the beginning, and click on **Save address**. The links on your website then use it, and the platform builds the site once more.

Whether the website is allowed there and what it costs is up to the platform, so have a look at its terms. You also see only there whether your site has been built, because the platform doesn't tell Nera Pro.

## If it stops

A red box tells you why. Nothing is lost, and you can click on the same button again as soon as the cause is gone:

| The message says | What to do |
|---|---|
| **Your GitHub plan has no GitHub Pages for private repositories.** | Make the repository public on GitHub (everyone can then read its files), choose a paid GitHub plan, or publish on Netlify. |
| **Nera Pro is waiting for you to approve the permissions it needs on GitHub.** | Click on **Review permissions on GitHub** and agree there. |
| **The sign-in to Netlify was refused or has expired.** | Click on **Publish on Netlify** again and sign in once more. |
| **GitHub could not be reached**, or **Netlify could not be reached.** | Wait a few minutes, then try again. |

If it says **Build failed** at the top after publishing, [When a build fails](/content/when-a-build-fails.html) helps you further.

## What comes next

From now on, your changes go to your website whenever you click on **Publish** in the editor. And if you would like a nicer address than the one your site has now, you can [use your own domain](/setup/use-your-own-domain.html).
