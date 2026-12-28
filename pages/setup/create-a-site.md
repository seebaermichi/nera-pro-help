---
layout: pages/default.pug
title: Create your first site
description: How to choose a starter and a name, and have Nera Pro set up your website in your GitHub account.
lang: en
slug: create-a-site
order: 10
---

A new website doesn't have to start with an empty page. In Nera Pro you choose a finished example, a so-called **starter**, and in three steps it becomes a website of your own. After that, you replace the example texts with yours.

Do you already have a website built with Nera? Then you don't need a new one, you can simply [connect it](/setup/connect-a-site.html).

What you do need is an account at [GitHub](https://github.com), and a free one is enough. GitHub keeps the files of your website in a **repository**, which is a folder with a history. This way the site belongs to you, not to Nera Pro.

**Good to know before you start:** if you publish right away, everyone can see the website as soon as it is ready, still with the example pages of the starter. The repository with its files is then visible to everyone as well. If you would rather work on the site in peace first, choose [Only create the repository](#only-create-the-repository).

## Choose a starter

Under **Your sites**, click on **Create a new site**. The first step shows you six starters:

![The first step, "Create a new site", with four of the starters: "Blog", which is chosen, "Blog for developers", "Photo blog" and "Travel blog", each with a picture and a sentence](/images/new-site-starters.png)

1. **Choose the starter** that comes closest to the website you have in mind. For **Business**, you also choose one of four looks. The example texts are in English.
2. **Choose when to publish.** With **Publish on GitHub Pages now**, your site goes online right away. GitHub Pages is GitHub's free service for showing websites.
3. Click on **Next**.

GitHub Pages is not meant for online shops or other commercial services. That is why **Only create the repository** is already chosen for **Portfolio** and **Business**. If you would still like to publish such a site now, open the **GitHub Pages terms** and tick the box if they allow your site.

## Give it a name

- **Title** is the name of your website and appears at the top of every page. It is worth taking a moment for it, because you can't change it in the editor later, only in the file `config/app.yaml` in your repository.
- **Repository name** is made from the title and becomes part of the address. Letters, digits, dots, hyphens and underscores are allowed, but no spaces.

Below the fields you see the address your site will have, for example `your-github-name.github.io/our-garden`. If you prefer an address of your own, you can [use your own domain](/setup/use-your-own-domain.html) later.

Then click on **Next**.

## Connect GitHub

The third step tells you once more what Nera Pro is going to do. Nothing has been created up to this point. It only starts with the button **Authorize on GitHub**: as soon as GitHub has your consent, your site is created and, if you chose so, published.

A small window with GitHub opens. The first time, GitHub asks you for up to three things:

1. **Sign in** to your GitHub account.
2. **Install Nera Pro.** GitHub may ask which repositories Nera Pro is allowed to use. Both answers work. With **Only select repositories** it gets the one you pick, and your new site is added by itself. If your account has no repository yet, there is none to pick, so choose **All repositories**.
3. **Authorize Nera Pro**, so that it can create the repository in your name.

After that, the window closes by itself. **If you have done all this before, GitHub may not ask you anything,** and your site is created right after the click.

## Wait until your site is live

Now you can sit back for a moment. Nera Pro shows you each step it takes, which is about two minutes altogether. Most of that time goes into the last step, **Run the first build**, in which GitHub puts your website together. Please keep the page open, because it also tells you if something gets stuck.

![The page "Your site is live": five steps from "Create the repository" to "Run the first build" are marked "Done". Below them are the address of the site and the button "Open the editor"](/images/new-site-live.png)

When the heading says **Your site is live**, open the address below the steps. If the browser doesn't find the page yet, try again after a minute.

## Replace the example pages

Click on **Open the editor**, and you see the pages of your new site. It is best to start with these:

1. **The legal pages,** for example **Imprint** and **Privacy**. They only contain placeholders, and your site may need real texts there by law.
2. **The home page.** This is the page with the file name `index.md`.
3. **The other example pages and posts.** You can use them as a pattern for your own.

How that works is described in [Edit a page and publish it](/content/edit-and-publish.html).

<h2 id="only-create-the-repository">Only create the repository</h2>

With **Only create the repository**, Nera Pro creates the repository with all its files but doesn't put the site online. So you can edit everything first and publish when you are happy with it.

- **Private repository** is a switch that appears with this choice. If it is on, only you and the people you give access on GitHub can see the files. If it is off, everyone can see them on GitHub, even though there is no website yet.
- **If you want to publish a private repository on GitHub Pages later,** you need a paid GitHub plan.

The other steps are the same. At the end, the heading says **Your site is ready to edit**, and under **Your sites** your site says **Not online yet**.

When you are ready, click on **Edit pages** on your site and then on **Publish this site** at the top. There you choose between GitHub Pages, Netlify and another platform. Which one suits you, and how it works, is described in [Publish your site](/setup/publish-your-site.html).

## If it stops

If something gets stuck, a red box says what happened, and the button below it leads you on. You don't have to start from the beginning: what is already done stays, and Nera Pro never deletes anything.

| The message says | What to do |
|---|---|
| **A repository with this name already exists on your GitHub account.** | Click on **Choose another name**. |
| **Nera Pro is not installed on your GitHub account.** | Click on **Install Nera Pro on GitHub**. |
| **Nera Pro is waiting for you to approve the permissions it needs on GitHub.** | Click on **Approve the new permissions** and agree on GitHub. Then go back to Nera Pro and click on **Continue** or **Try again**. |
| **GitHub no longer accepts your sign-in.** | Click on **Authorize on GitHub again**. |
| **GitHub could not be reached**, or **The site's packages could not be installed.** | Wait a few minutes, then click on **Try again**. |

Two more things can happen:

- **You can't click on Create a new site, and a message says that your plan includes 1 site.** Then there is no room for another website in your plan. You find the larger plans under **Plans and billing**.
- **The last step doesn't finish.** Your site is already under **Your sites**. If it says **Build failed** there, [When a build fails](/content/when-a-build-fails.html) helps you further.
