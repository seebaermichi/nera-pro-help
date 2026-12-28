---
layout: pages/default.pug
title: Create your first site
description: Choose a starter and a name, and Nera Pro sets up your website in your GitHub account.
lang: en
slug: create-a-site
order: 10
---

In three steps, Nera Pro turns a finished example, called a **starter**, into a website of your own. You then replace the example texts with yours.

Do you already have a website built with Nera? Then [connect it](/setup/connect-a-site.html) instead.

You need an account at [GitHub](https://github.com), and a free one is enough. GitHub keeps the files of your website in a **repository**, which is a folder with a history. The site belongs to you, not to Nera Pro.

**Good to know before you start:** if you publish right away, everyone can see the website as soon as it is ready, still with the example pages of the starter. Everyone can see the repository with its files too. If you want to work on the site first, choose [Only create the repository](#only-create-the-repository).

## Choose a starter

Under **Your sites**, press **Create a new site**. The first step shows six starters:

![The first step, "Create a new site", with four of the starters: "Blog", which is chosen, "Blog for developers", "Photo blog" and "Travel blog", each with a picture and a sentence](/images/new-site-starters.png)

1. **Choose the starter** that is most like the website you have in mind. For **Business**, also choose one of four looks. The example texts are in English.
2. **Choose when to publish.** With **Publish on GitHub Pages now**, your site goes online right away. GitHub Pages is GitHub's free service for showing websites.
3. Press **Next**.

GitHub Pages is not for online shops or other commercial services. That is why **Only create the repository** is already chosen for **Portfolio** and **Business**. To publish one of them now, open the **GitHub Pages terms**, and tick the box if they allow your site.

## Give it a name

- **Title** is the name of your website and appears at the top of every page. Choose it with care: the editor cannot change it later, only the file `config/app.yaml` in your repository can.
- **Repository name** follows from the title and becomes part of the address. Letters, digits, dots, hyphens and underscores are allowed, but no spaces.

Below the fields you see the address your site will have, for example `your-github-name.github.io/our-garden`. You can [use your own domain](/setup/use-your-own-domain.html) later.

Press **Next**.

## Connect GitHub

The third step says once more what Nera Pro is going to do. Nothing has been created so far. **Authorize on GitHub** is the button that starts it: as soon as GitHub has your consent, your site is created and, if you chose so, published.

A small window with GitHub opens. The first time, GitHub asks for up to three things:

1. **Sign in** to your GitHub account.
2. **Install Nera Pro.** If GitHub asks which repositories Nera Pro may use, both answers work. **Only select repositories** gives it the one you pick, and your new site is added by itself. Choose **All repositories** if your account has no repository yet, because there is none to pick.
3. **Authorize Nera Pro**, so that it can create the repository in your name.

After that the window closes by itself. **If you have done all this before, GitHub may ask nothing,** and your site is created right after the click.

## Wait until your site is live

Nera Pro now shows each step it takes. It takes about two minutes, most of them for the last step, **Run the first build**: GitHub puts your website together. Keep the page open, because it also tells you if something stops.

![The page "Your site is live": five steps from "Create the repository" to "Run the first build" are marked "Done". Below them are the address of the site and the button "Open the editor"](/images/new-site-live.png)

When the heading says **Your site is live**, open the address below the steps. If the browser does not find the page yet, try again after a minute.

## Replace the example pages

Press **Open the editor**. You see the pages of your new site. Start with these:

1. **The legal pages,** such as **Imprint** and **Privacy**. They only contain placeholders, and your site may need real ones by law.
2. **The home page.** It is the page with the file name `index.md`.
3. **The other example pages and posts.** Use them as a pattern for your own.

[Edit a page and publish it](/content/edit-and-publish.html) shows how that works.

<h2 id="only-create-the-repository">Only create the repository</h2>

With this choice, Nera Pro creates the repository with all files but does not put the site online. You can edit everything first.

- **Private repository** is a switch that appears with this choice. If it is on, only you and people you give access on GitHub can see the files. If it is off, everyone can see them on GitHub, although there is no website yet.
- **To publish a private repository on GitHub Pages later,** you need a paid GitHub plan.

The other steps are the same. At the end, the heading says **Your site is ready to edit**. Under **Your sites**, your site says **Not online yet**.

When it is ready, choose **Edit pages** on your site and press **Publish this site** at the top. It takes you to the ways to publish: GitHub Pages, or another platform for a commercial website.

## If it stops

A red box says what happened, and the button below it leads on. What is already done stays, and Nera Pro never deletes anything.

| The message says | What to do |
|---|---|
| **A repository with this name already exists on your GitHub account.** | Press **Choose another name**. |
| **Nera Pro is not installed on your GitHub account.** | Press **Install Nera Pro on GitHub**. |
| **Nera Pro is waiting for you to approve the permissions it needs on GitHub.** | Press **Approve the new permissions** and agree on GitHub. Then return to Nera Pro and press **Continue** or **Try again**. |
| **GitHub no longer accepts your sign-in.** | Press **Authorize on GitHub again**. |
| **GitHub could not be reached**, or **The site's packages could not be installed.** | Wait a few minutes, then press **Try again**. |

Two more things can happen:

- **You cannot press Create a new site, and a message says that your plan includes 1 site.** Your plan has no room for another website. **Plans and billing** shows the larger ones.
- **The last step does not finish.** Your site is already under **Your sites**. If it says **Build failed** there, [When a build fails](/content/when-a-build-fails.html) helps.
