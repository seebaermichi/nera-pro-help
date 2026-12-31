---
layout: pages/default.pug
title: Connect a Laravel app
description: For developers. How to connect the repository of a Laravel app to Nera Pro, choose the branch for the changes, show what is live and remove the project again.
lang: en
slug: connect-a-laravel-app
order: 20
---

The imprint or the "About us" page of your Laravel app needs a new sentence, and every time it is you who has to put it in. With the package [nera-static/laravel-content](https://github.com/seebaermichi/nera-laravel-content#readme), such pages are Markdown files in the repository of your app, and in Nera Pro somebody else can edit them.

The code of your app is safe in the meantime: Nera Pro only changes the pages and the images and documents that belong to them. And if you want, no change reaches your main branch until you have merged it yourself.

## What a content project is

Nera Pro calls such a repository a **content project**. It recognizes one by the `content` block in the file `config/app.yaml`, which names two folders:

```yaml
lang: en
content:
    pages: pages
    assets: assets
```

The file must be on the **default branch** of the repository, which is usually `main`, because that is where Nera Pro looks for it. Without the block, it takes the repository for a website built with Nera.

## Before you start

Install the package, show a first page in your app and push all of it to the default branch. The README describes this step by step under [The simple way](https://github.com/seebaermichi/nera-laravel-content#the-simple-way). Come back here when it tells you to connect the repository.

A content project counts as one site of your plan, just like a website.

## Connect the repository on GitHub

Under **Your sites**, click on **Connect a repository** and choose **GitHub**. If you have no site in Nera Pro yet, the button is called **Connect an existing repository**. The clicks that follow are described in [Connect an existing site](/setup/connect-a-site.html).

One choice matters more here than for a website: take **Only select repositories** and pick only this one repository, plus those already in Nera Pro. The access always covers a whole repository, because GitHub cannot limit it to a folder. So the fewer repositories Nera Pro reaches, the better.

This guide was tried out with a repository on GitLab. What it says about GitHub comes from the screens of Nera Pro and from GitHub's documentation.

## Connect the repository on GitLab

For GitLab, Nera Pro needs an access token. Which one you create decides how much it reaches:

- **A project access token** is the best choice, because it reaches this one project and nothing else. Give it the role **Maintainer** and the scope **api**. How to do that is described in [Create a token in GitLab](/setup/connect-a-site.html#create-a-token).
- **An account that only Nera Pro uses** is the way out if your GitLab offers you no project token. Create a new account there, make it **Maintainer** in this one project and create a personal access token with the scope **api** in it. This way was not tried out for this guide. A personal token of your own account would reach every project you have access to.

Then click on **Connect a repository** under **Your sites**, choose **GitLab**, paste the token and click on **Check token**. On the page **Connect these repositories?**, leave the tick at your app and click on **Connect**.

Now click on **Edit pages** on your new project. If everything is right, a box above the list of pages begins with **This is a content project**, and it names the two folders Nera Pro works in.

## Choose the branch for the changes

At first, every change goes straight to the default branch, and it is live after your next deploy. If you would rather look at each change first, let Nera Pro write to a branch of its own. You find this setting under **Branch**, below the list of pages.

1. **Create the branch** at GitHub or GitLab, for example `content`, from your default branch. It must exist already, because Nera Pro creates none.
2. Enter its name in **Changes go to the branch**.
3. Tick **Open a merge request into the default branch after a change**. For a repository on GitHub it says **pull request** instead.
4. Click on **Save**.

![The box "Branch" on the project page: two commits on "content" are not on "main" yet, below them the link "Merge request !6", the field with the branch "content" and the tick for the merge request](/images/content-project-branch.png)

After the next change, Nera Pro opens a merge request. As long as that one is open, later changes are added to it, so there is never more than one. The box **Branch** tells you how many commits are waiting and links the merge request.

**Nera Pro never merges it.** That is up to you, and the change is live after the deploy that follows. Take care that the branch is not deleted when you merge, because Nera Pro goes on writing to it.

### Protect the main branch

The setting in Nera Pro says where changes go, but only GitHub or GitLab can make sure that nothing gets past you. So protect the main branch there:

- **On GitLab,** open **Settings**, then **Repository**, and look for **Protected branches**. In newer versions it is called **Branch rules**. For `main`, set **Allowed to push and merge** to **No one**, and **Allowed to merge** to **Maintainers**.
- **On GitHub,** add a branch ruleset for the default branch with the rule **Require a pull request before merging**, and leave Nera Pro out of the bypass list.

On GitLab, a protected branch alone is not enough: usually every Maintainer may still push to it, and the token of Nera Pro is a Maintainer too. Only with **No one** does GitLab refuse such a push. Your own changes then need a merge request as well.

If Nera Pro is still set to the protected branch, **Publish** answers **Nothing was published**. The text stays in the editor. Click on **Save** there before you leave the page, so nothing is lost. Then choose the other branch under **Branch** on the project page, and click on **Publish all**.

## Show what is live

Nera Pro doesn't deploy your app, so it cannot know by itself when a change has arrived there. Your app can tell it, though, and then everybody who edits a page sees whether their change is live.

1. On the project page, under **What is live**, click on **Set up the report**.
2. Two lines appear, `NERA_REPORT_URL` and `NERA_REPORT_SECRET`. Copy them with the button next to them and put them into the `.env` file on your server. The second one is a password, so keep it out of the repository.
3. Add this command at the end of your deploy:

```bash
php artisan nera:report
```

If the command fails, it can stop your deploy. How to prevent that is in the README under [Telling Nera Pro what is live](https://github.com/seebaermichi/nera-laravel-content#telling-nera-pro-what-is-live). An app that fetches the content branch itself, as in "The live way" of the README, needs no command, because it reports by itself.

After the next deploy, the box says when the app last reported, and with which commit. From then on, one of two notes is at the top of the project page and in the editor:

| Note | What it means |
|---|---|
| **Not live yet** | The change is in the repository, but the app does not show it yet. It is still waiting for the merge or the deploy. |
| **Live** | The app shows the last change. |

If somebody has seen the secret who shouldn't have, click on **Create a new secret**. The old one stops working at once, so put the new one into the `.env` file right away.

## Remove the project from Nera Pro

You can take the project out of Nera Pro at any time. Your app goes on showing its pages, because the files stay in your repository.

One thing is lost, however: **changes that are saved but not published**, also those of other people in your team. You only see your own on the project page, so ask the others first whether they still have something to publish.

1. At the end of the project page, click on **Remove from Nera Pro**. Only an owner of the team sees this button. If it isn't there, ask the person who connected the repository.
2. Read what the window says, and click on **Remove**.

You are then back under **Your sites**, with the message **Removed … from Nera Pro. Its files are unchanged.** If it says **GitLab did not let Nera Pro remove its webhook** instead, delete the webhook in the GitLab project under **Settings**, **Webhooks**.

Below the button you also find **Delete project**, but without a button of its own: Nera Pro did not put your app online, so it can't take it offline either.

## What is left to do at GitHub or GitLab

Nera Pro has now forgotten the project, but the access you once gave still exists at GitHub or GitLab. Take it back there:

- **On GitLab,** revoke the token in the project under **Settings**, **Access tokens**. If you created an account only for Nera Pro, you can remove that instead. If the token is also used for other projects in Nera Pro, keep it.
- **On GitHub,** open your settings, then **Applications**, and click on **Configure** next to Nera Pro. Take the repository out of the list under **Repository access** and click on **Save**. If it is the only one, click on **Uninstall** instead. If the repository belongs to an organization, you find Nera Pro in the settings of the organization, under **GitHub Apps**.
- **In your app,** remove the two `NERA_REPORT_…` lines from the `.env` file and `php artisan nera:report` from the deploy. Otherwise every deploy tries to report to a project that no longer exists.

An open merge request and the branch for the changes stay as they are. Merge what you want to keep, and then you can delete the branch.

## More in the README

Everything that happens in your app is described in the README of the package:

- [Installation](https://github.com/seebaermichi/nera-laravel-content#installation)
- [The live way](https://github.com/seebaermichi/nera-laravel-content#the-live-way): with a webhook, a change is live within seconds and without a deploy.
- [Check the deploy with `nera:guard`](https://github.com/seebaermichi/nera-laravel-content#check-the-deploy-neraguard): the deploy stops if a commit of Nera Pro has changed anything but content.
- [Static pages](https://github.com/seebaermichi/nera-laravel-content#static-pages-no-php-for-a-page): export pages as HTML files, so the web server delivers them without PHP.
