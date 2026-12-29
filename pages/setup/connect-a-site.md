---
layout: pages/default.pug
title: Connect an existing site
description: How to give Nera Pro access to a website that is already on GitHub or GitLab, and replace a GitLab token that has expired.
lang: en
slug: connect-a-site
order: 30
---

You already have a website built with [Nera](https://nera.js.org), and its files are on GitHub or GitLab? Then you don't have to start again. You connect the website once, and from then on you can edit it in Nera Pro. Connecting changes nothing on the website or in its files.

The files are in a **repository**, which is a folder with a history. GitLab also calls it a **project**. If you don't know where yours is, the person who built the site can tell you. And if you don't have a website yet, you can [create your first site](/setup/create-a-site.html).

If the pages you want to edit belong to a Laravel app, read [Connect a Laravel app](/developers/connect-a-laravel-app.html) first.

## Start in Nera Pro

1. Under **Your sites**, click on **Connect a repository**. If you have no site in Nera Pro yet, the button is called **Connect an existing repository**.
2. Choose **GitHub** or **GitLab**, depending on where the files are.

## Connect a site on GitHub

GitHub opens, and it may ask you to sign in or to confirm your password first. What you see after that depends on whether you have already used Nera Pro with this GitHub account:

1. **Choose the repositories** that Nera Pro may use:
   - **Only select repositories** is the better choice for most people. Open **Select repositories** and pick the one with your website.
   - **All repositories** gives Nera Pro every repository of the account, and it then tries to connect each of them as a website.
2. **The first time,** click on **Install**. **If Nera Pro is already installed,** click on **Save**.

GitHub then takes you back to **Your sites**. If it worked, you see the message **Connected** with the name of the repository, and your site is in the list.

**If you want to connect another site later,** it works the same way. Add its repository to the ones already chosen, and leave those as they are. If you remove a repository here, Nera Pro can no longer edit its site.

Sometimes it looks a little different:

- **You can't click on Save.** Nothing has changed yet. If **All repositories** is chosen, switch to **Only select repositories** and pick all your websites, including those already in Nera Pro. A website you leave out can no longer be edited there.
- **A red box says Not connected and lists repositories.** Together they are more sites than your plan includes, so none of the new ones was connected. Go to GitHub again the same way and choose only repositories with a website: the new one **and all those already in Nera Pro**. If your plan has no room for another website, the box comes back until you have a larger plan.
- **Nera Pro asks Connect this installation?** This happens when you started on GitHub instead of in Nera Pro. Check that the list shows your repositories, and click on **Connect**.

<h2 id="create-a-token">Create a token in GitLab</h2>

For GitLab, Nera Pro needs an **access token**. This is a long password that you create in GitLab for one particular purpose, and that you can take back at any time. For this you need the role **Maintainer** or **Owner** in the project.

1. In GitLab, open the project of your website. In the menu on the left, choose **Settings**, then **Access tokens**.
2. Click on **Add new token** and fill in the form:
   - **Token name:** `Nera Pro`. The changes you publish later appear in GitLab under this name.
   - **Expiration date:** GitLab suggests a day in about a month. Choose a later one, at most a year ahead, and put it in your calendar. From 14 days before, Nera Pro also reminds you under **Your sites**.
   - **Select a role:** **Maintainer**.
   - **Select scopes:** only **api**.
3. Click on **Create project access token** at the bottom.
4. **Copy the token right away** with the button next to it, because GitLab shows it only this one time.

![The form "Add a project access token" in GitLab, filled in: the name "Nera Pro", an expiration date one year ahead, the role "Maintainer" and a tick at "api"](/images/gitlab-project-token.png)

Treat the token like a password, and don't send it by email. Because you created it in the project, it reaches only this project and nothing else in your GitLab account.

### If GitLab does not offer you a project token

According to its documentation, gitlab.com has project tokens only in the paid plans Premium and Ultimate. In a test in December 2026, with a free account and a private project in it, it worked all the same. So it is worth trying this way first.

If GitLab refuses, there is still the **personal access token** with the scope **api**. You find it in your own GitLab settings under **Access**. This way has not been tested for this guide, and you should know the difference: such a token reaches **every project you have access to**, not only your website, and it acts in your name. In the list Nera Pro shows you, leave only your website ticked.

If your company or organization runs its own GitLab, project tokens do not depend on the plan there, according to the same documentation.

## Connect a site on GitLab

1. In Nera Pro, you are on the page **Connect GitLab**. Leave `https://gitlab.com` in **Instance URL**, or enter the address of your own GitLab.
2. Paste the token into **Access token** and click on **Check token**.
3. The page **Connect these repositories?** shows what the token reaches. Leave the tick at your website and click on **Connect**.

If it worked, you see the message **Connected** under **Your sites**. Nera Pro stores the token encrypted and never shows it again.

If the token is not accepted, a message below the field tells you why:

| The message says | What to do |
|---|---|
| **GitLab did not accept the access token.** | Copy the whole token again, without a space before or after it. If you no longer have it, create a new one. |
| **The access token is revoked or has expired.** | Create a new one. |
| **The access token needs the "api" scope.** | Create a new one, and tick **api**. |
| **The token reaches no project as Maintainer.** | Create a new one, with the role **Maintainer**. |

## After connecting

Click on **Edit pages** on your site to see its pages. How to go on from there is described in [Edit a page and publish it](/content/edit-and-publish.html). Don't be surprised if the site says **No build yet** until you publish something: Nera Pro only knows what has happened since you connected it.

<h2 id="token-expired">When the GitLab token has expired</h2>

At some point the token stops working, either because its expiration date has come or because somebody has revoked it in GitLab. Your website stays online, but Nera Pro can no longer read or change its files. So that the expiration date doesn't take you by surprise, a message under **Your sites** and on the page of the site tells you the date from 14 days before: **The GitLab token expires on …** If you replace the token then, you can keep working without a break. Once GitLab has refused it, the message is: **The GitLab token no longer works. Enter a new one.**

Both are quickly put right in the same way:

1. [Create a new token](#create-a-token) in GitLab, just like the first one.
2. In Nera Pro, click on **Replace token** in the message under **Your sites**. The page of the site opens, and there the message has a field.
3. Paste the token into **New access token** and click on **Replace token**.

When it says **The new token works**, you can go on as before. You don't have to connect the site again.
