---
layout: pages/default.pug
title: Connect an existing site
description: Give Nera Pro access to a website that is already on GitHub or GitLab, and replace a GitLab token that has expired.
lang: en
slug: connect-a-site
order: 20
---

You already have a website built with [Nera](https://nera.js.org), and its files are on GitHub or GitLab? Then connect it, and you can edit it in Nera Pro. Connecting changes nothing on the website or in its files.

The files are in a **repository**, which is a folder with a history. GitLab also calls it a **project**. If you do not know where yours is, ask the person who built the site. If you have no website yet, [create your first site](/setup/create-a-site.html) instead.

## Start in Nera Pro

1. Under **Your sites**, press **Connect a repository**. If you have no site in Nera Pro yet, the button is called **Connect an existing repository**.
2. Choose **GitHub** or **GitLab**, depending on where the files are.

## Connect a site on GitHub

GitHub opens. It may ask you to sign in or to confirm your password first. What you see then depends on whether you have used Nera Pro with this GitHub account before:

1. **Choose the repositories** Nera Pro may use:
   - **Only select repositories** is the better choice for most people. Open **Select repositories** and pick the one with your website.
   - **All repositories** gives Nera Pro every repository of the account, and it tries to connect each of them as a website.
2. **The first time,** press **Install**. **If Nera Pro is already installed,** press **Save**.

GitHub then takes you back to **Your sites**. The message **Connected**, followed by the name of the repository, says that it worked, and your site is in the list.

**If you connect another site later,** the way is the same. Add its repository to the ones already chosen and leave those as they are: Nera Pro can no longer edit a site whose repository you remove here.

If something is different:

- **You cannot press Save.** Nothing has changed yet. If **All repositories** is chosen, switch to **Only select repositories** and pick all your websites, including those already in Nera Pro. A website you leave out can no longer be edited there.
- **A red box says Not connected and lists repositories.** Together they are more sites than your plan includes, so none of the new ones was connected. Go to GitHub again the same way, and choose only repositories with a website: the new one **and all those already in Nera Pro**. If your plan has no room for another website, the box comes back until you have a larger plan.
- **Nera Pro asks Connect this installation?** This happens when you started on GitHub instead of in Nera Pro. Check that the list shows your repositories, and press **Connect**.

<h2 id="create-a-token">Create a token in GitLab</h2>

For GitLab, Nera Pro needs an **access token**. It is a long password that you create in GitLab for one purpose, and that you can take back at any time. You need the role **Maintainer** or **Owner** in the project.

1. In GitLab, open the project of your website. In the menu on the left, choose **Settings**, then **Access tokens**.
2. Press **Add new token** and fill in the form:
   - **Token name:** `Nera Pro`. The changes you publish later appear in GitLab under this name.
   - **Expiration date:** GitLab suggests a day in about a month. Choose a later one, at most a year ahead, and put it in your calendar.
   - **Select a role:** **Maintainer**.
   - **Select scopes:** only **api**.
3. Press **Create project access token** at the bottom.
4. **Copy the token at once** with the button next to it. GitLab shows it only this one time.

![The form "Add a project access token" in GitLab, filled in: the name "Nera Pro", an expiration date one year ahead, the role "Maintainer" and a tick at "api"](/images/gitlab-project-token.png)

Treat the token like a password, and do not send it by email. Because you created it in the project, it reaches only this project and nothing else in your GitLab account.

### If GitLab does not offer you a project token

According to its documentation, gitlab.com has project tokens only in the paid plans Premium and Ultimate. When we tried it in December 2026 with a free account and a private project of our own, it worked all the same. So try it first.

If GitLab refuses, a **personal access token** with the scope **api** is what remains. You find it in your own GitLab settings under **Access**. We have not tried this way, and you should know the difference: such a token reaches **every project you have access to**, not only your website, and it acts in your name. In the list Nera Pro shows you, leave only your website ticked.

On a GitLab that your company or organization runs itself, project tokens do not depend on the plan, says the same documentation.

## Connect a site on GitLab

1. In Nera Pro, you are on the page **Connect GitLab**. Leave `https://gitlab.com` in **Instance URL**, or enter the address of your own GitLab.
2. Paste the token into **Access token** and press **Check token**.
3. The page **Connect these repositories?** shows what the token reaches. Leave the tick at your website and press **Connect**.

Under **Your sites**, the message **Connected** says that it worked. Nera Pro stores the token encrypted and never shows it again.

If the token is not accepted, a message below the field says why:

| The message says | What to do |
|---|---|
| **GitLab did not accept the access token.** | Copy the whole token again, without a space before or after it. If you no longer have it, create a new one. |
| **The access token is revoked or has expired.** | Create a new one. |
| **The access token needs the "api" scope.** | Create a new one, and tick **api**. |
| **The token reaches no project as Maintainer.** | Create a new one, with the role **Maintainer**. |

## After connecting

Choose **Edit pages** on your site to see its pages. [Edit a page and publish it](/content/edit-and-publish.html) shows how to go on. The site may say **No build yet** until you publish something: Nera Pro only knows what has happened since you connected it.

<h2 id="token-expired">When the GitLab token has expired</h2>

A token stops working on its expiration date, or when somebody revokes it in GitLab. Your website stays online, but Nera Pro can no longer read or change its files. It does not warn you before. Afterwards it says: **The GitLab token no longer works. Enter a new one.**

1. [Create a new token](#create-a-token) in GitLab, just like the first one.
2. In Nera Pro, press **Replace token** in the message under **Your sites**. The page of the site opens, and there the message has a field.
3. Paste the token into **New access token** and press **Replace token**.

When it says **The new token works**, you can go on as before. You do not have to connect the site again.
