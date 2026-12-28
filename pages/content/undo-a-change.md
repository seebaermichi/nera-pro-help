---
layout: pages/default.pug
title: Undo a change
description: How to look at earlier versions of a page, put one back online and bring back a deleted page.
lang: en
slug: undo-a-change
order: 50
---

You have published a page, and only then you notice that an important paragraph is missing. That is no reason to panic: Nera Pro keeps every published version of a page. You can look at an earlier one and put it back online, even if several people have changed the page since then.

## Open the history

Open the page and click on **History** at the top. On a phone, the button shows only a clock. You find the same clock next to every page in the list of pages.

Under **Published versions, newest first** you see when each version was published and by whom. The newest one is marked **Current**. The times are in UTC, so they can differ from your clock by some hours. If there are more versions than fit in the list, **Show older versions** appears.

## Look at an earlier version

Click on a version in the list. You are only looking at it: nothing changes on your website.

![The history of a page: the list of versions on the left, an earlier version open on the right. One line is marked with a minus, the line below it with a plus, and the button "Restore this version" is at the top](/images/history-version.png)

You now see the page as it was then, compared with the page as it is today:

| Sign | What happens to the line when you restore |
|---|---|
| **−** | It is on the page now and goes away. |
| **+** | It comes back. |
| no sign | It stays as it is. |

Even if you changed only a single word, the whole line or paragraph is marked: once with − as it is now, and once with + as it was before.

The lines at the top, between the two `---`, are the page settings, for example the title and the description. They come back together with the text.

## Put it back online

1. Have a look at the lines marked **−**. Everything that was changed after this version goes away, including what you would like to keep. So copy that into a document of your own first.
2. Click on **Restore this version**.
3. Nera Pro asks once more. Click on **Restore**, or on **Cancel** if you don't want to change anything after all.

The page opens in the editor, and the box above the text shows how far it is, just as after every [publish](/content/edit-and-publish.html). When it says **Your change is live**, visitors see the old version again.

Nothing gets lost here either: the restored version is added at the top of the list, and all the others stay. If it was the wrong one, simply open the history again and restore another.

Restoring changes **only this one page in this one language**. Other pages, translations and images stay as they are. If an image was deleted, you can bring it back [under Media](/content/images-and-files.html).

## Bring back a deleted page

Nera Pro has no button for deleting a page. But a page can be deleted directly on GitHub or GitLab, where the files of your website are kept. If that has happened, this is how you bring it back:

1. Under **Your sites**, click on **Edit pages** on your site.
2. Click on **Recently deleted pages** below the list of pages, and then on the page.
3. The history says **This page was deleted.** The newest version, marked **Deleted**, is the deletion itself. So click on the version below it.
4. Every line is marked **+**, because the whole page comes back. Click on **Restore this version**, then on **Restore**.

The page is then back in the list, at the same address as before.

**Is the page not there?** Nera Pro looks through the last 30 changes to the pages of your site. If the page was deleted before that, ask the person who built your site.

## If it does not work

- **There is no "Restore this version".** The current version and a deletion can't be restored, so choose another one. If the button is missing everywhere, a notice at the top of the history tells you why.
- **Nothing was restored.** Your website stays as it is, and the box gives you the reason. If it says that **the branch moved**, something was published on your site in the meantime, perhaps on another page. In that case, look at the version again and restore it once more. If it says that **the site does not build with this version**, send the whole message to the person who built your site.
- **The restore could not be completed.** The connection broke off, and it is not certain whether the version was restored. Reload the page: if there is a new version at the top of the list, it worked.
