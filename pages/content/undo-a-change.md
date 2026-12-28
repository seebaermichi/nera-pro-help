---
layout: pages/default.pug
title: Undo a change
description: See the earlier versions of a page, put one back online and bring back a deleted page.
lang: en
slug: undo-a-change
order: 50
---

Nera Pro keeps every published version of a page. You can look at an earlier one and put it back online, even if several people have changed the page since.

## Open the history

Open the page and press **History** at the top. On a phone, the button shows only a clock. The same clock is next to every page in the list of pages.

Under **Published versions, newest first** you see when each version was published and who made it. The one marked **Current** is the newest. The times are in UTC, so they can differ from your clock by some hours. **Show older versions** appears when there are more than fit in the list.

## Look at an earlier version

Choose a version from the list. This only shows it: nothing changes on your website.

![The history of a page: the list of versions on the left, an earlier version open on the right. One line is marked with a minus, the line below it with a plus, and the button "Restore this version" is at the top](/images/history-version.png)

You see the page as it was then, compared with the page as it is now:

| Sign | What a restore does with the line |
|---|---|
| **−** | It is on the page now and goes away. |
| **+** | It comes back. |
| no sign | It stays as it is. |

If you changed a single word, the whole line or paragraph is marked: once with − as it is now, once with + as it was.

The lines at the top, between the two `---`, are the page settings, such as the title and the description. They come back together with the text.

## Put it back online

1. Check the lines marked **−**. Everything that was changed after this version goes away, also what you would like to keep. Copy that into a document of your own first.
2. Press **Restore this version**.
3. Nera Pro asks once more. Press **Restore**, or **Cancel** if you do not want to change anything.

The page opens in the editor, and the box above the text shows how far it is, as after every [publish](/content/edit-and-publish.html). When it says **Your change is live**, visitors see the old version again.

Nothing gets lost: the restored version is added at the top of the list, and all others stay. If it was the wrong one, open the history again and restore another.

A restore changes **this one page in this one language**. Other pages, translations and images stay as they are. If an image was deleted, bring it back [under Media](/content/images-and-files.html).

## Bring back a deleted page

Nera Pro has no button that deletes a page. A page can still be deleted directly on GitHub or GitLab, where the files of your website are kept. You can bring it back here:

1. Under **Your sites**, choose **Edit pages** on your site.
2. Press **Recently deleted pages** below the list of pages, and choose the page.
3. The history says **This page was deleted.** The newest version, marked **Deleted**, is the deletion itself. Choose the version below it.
4. Every line is marked **+**, because the whole page comes back. Press **Restore this version**, then **Restore**.

The page is back in the list, at the same address as before.

**Is the page not there?** Nera Pro looks through the last 30 changes to the pages of your site. If the page was deleted before that, ask the person who built your site.

## If it does not work

- **There is no "Restore this version".** The current version and a deletion cannot be restored, so choose another one. If the button is missing everywhere, a notice at the top of the history says why.
- **Nothing was restored.** Your website stays as it is, and the box gives the reason. If it says that **the branch moved**, something was published on your site in the meantime, perhaps on another page: look at the version again and restore it again. If it says that **the site does not build with this version**, send the whole message to the person who built your site.
- **The restore could not be completed.** The connection broke off, and it is not certain whether the version was restored. Reload the page: if a new version is at the top of the list, it worked.
