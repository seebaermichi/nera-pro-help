---
layout: pages/default.pug
title: Save now, publish later
description: How to keep changes without putting them online, publish several pages together, and what to do when a page has changed in the meantime.
lang: en
slug: save-and-publish-later
order: 15
---

You are changing the prices on three pages, and visitors should see all of them at the same moment. Or it's late, the text is only half finished, and you want to go on tomorrow. For both there is **Save**: Nera Pro keeps your change, and your website stays as it is.

You can save as often as you like without worrying, because as long as you don't publish, nothing goes online.

## Save a page

1. Open the page and change it, as described in [Edit a page and publish it](/content/edit-and-publish.html).
2. Click on **Save**, next to **Publish**. Nera Pro first checks the whole site, just as it does before publishing. If it finds a problem, nothing is saved, and [When a build fails](/content/when-a-build-fails.html) tells you what to do.
3. When the box above the text says **Saved in Nera Pro. Not published yet.**, you can close the page.

Your saved change is kept in Nera Pro only, so it's not on GitHub or GitLab, where the files of your site are. **Only you see it.** Your colleagues don't find it in their editor, and they can't publish it for you either.

When you open the page again, it shows your text as you saved it. If you go on writing, click on **Save** again, and the new version takes the place of the old one.

## Look at what you have saved

On the page of your site, everything you have saved is in one place, above the list of pages, under **Not published yet**. In the list itself, these pages are marked **SAVED**. A new page that you have only saved is not in the list yet. You find it only under **Not published yet**, marked **NEW PAGE**.

![The section "Not published yet" with two saved pages. Under the first one, "Show your change" is open: the old description is on a red line, the new one on an amber line below it. At the bottom is the "Publish all" button](/images/saved-changes.png)

- **To go on working on a page,** click on its file name, for example `pages/about.md`.
- **To see what you have changed,** click on **Show your change**. A line with a minus sign is the old version, and a line with a plus sign is yours. For a new page, it's called **Show the new page**.
- **To drop a change,** click on **Discard**. Nera Pro asks once more, because what you saved is then gone for good. The page on your website stays as it is. A new page that was never published disappears completely.

## Publish everything together

Click on **Publish all**. Nera Pro checks the site with all your saved changes in it and puts them online together, as one single change. That is what **One commit with these 2 pages** next to the button means: a commit is one entry in the history of your site. Your website is therefore built only once, and visitors get to see all pages at the same time.

When it has worked, the page says, for example, **Published 2 saved pages in one commit.** The section **Not published yet** is then gone, because nothing is waiting any more. On a small site, your changes are online about a minute later.

It's always all or nothing: if something is wrong with one page, none of them goes online. Your saved changes are all still there, and you can try again once the problem is solved.

<h2 id="page-changed-since">When a page has changed in the meantime</h2>

You saved a page yesterday, and this morning a colleague published the same page. If Nera Pro simply published your version now, it would overwrite your colleague's work. That is why it stops and says **Nothing was published: GitHub has a newer version of a page than the one you changed.** If your site is on GitLab, it says GitLab there.

Nothing is lost: both your change and your colleague's are still there. The page in question is marked **CHANGED ON GITHUB**, often even before you click on **Publish all**.

![The page "pages/about.md" with the mark "Changed on GitHub" and the buttons "Carry over to the new version" and "Discard". Below, "Show what changed on GitHub" is open and shows the old and the new description](/images/saved-change-conflict.png)

1. **Compare the two.** **Show what changed on GitHub** shows what the other person changed, and **Show your change** shows what you changed.
2. **Decide what happens to your change.** With **Carry over to the new version**, Nera Pro puts your change into the page as it is now, and the other person's work stays in it. With **Discard**, yours is gone and the page stays as it is published.
3. **Click on Publish all** once no page is marked **CHANGED ON GITHUB** any more. If nothing is waiting after a **Discard**, the button is gone too, and you are done.

If you open such a page in the editor before that, you see it as it is published now, with the notice **You have a saved change to this page that is not shown here.** You can't save or publish the page there until you have decided.

### When your change can't be carried over

Carrying over works as long as you and the other person changed different things, for example you the title and your colleague the description. The whole text of a page counts as one thing. So if both of you changed the text, or the same setting, Nera Pro can't know which version is the right one. It then says **The text was changed on both sides** or **These settings were changed on both sides**, and leaves everything as it is.

In that case, put your change into the new version yourself. The order matters, because the editor doesn't save or publish the page as long as the old change is waiting:

1. Open **Show your change** and copy what you want to keep into a document of your own.
2. Click on **Discard**, and confirm it.
3. Open the page from the list. It now shows the new version. Put your change in again.
4. Click on **Save** or **Publish**.

Two more cases can't be carried over, and there is no button for it:

- **The page was deleted in the meantime.** It then says **Deleted on GitHub since you saved your change.** Copy what you still need, and click on **Discard**. If the page should exist again, [bring it back](/content/undo-a-change.html) or create it anew.
- **You saved a new page, and now there is one with the same file name.** A new page never replaces another one. Copy your text, click on **Discard**, and put it into the page that is there now, or create your page under another file name.

## Good to know

- **Can I publish just one of the saved pages?** Yes. Open it and click on **Publish** in the editor. This page then goes online at once, on its own, and your other saved changes keep waiting.
- **Why can't I save a page with an uploaded file?** A file that you have added to a page setting with **Upload file** can only go out with **Publish**. Nera Pro then says **Nothing was saved.** Publish the page, or click on **Remove** next to the file and save again.
- **Does it work with translations too?** Yes, there is a **Save** button in [Side by side](/content/translate-a-page.html) as well. It saves every language you have changed, and each one has its own entry under **Not published yet**.
