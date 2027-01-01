---
layout: pages/default.pug
title: Edit a page and publish it
description: How to change the text of a page, look at it in the preview and put it online.
lang: en
slug: edit-and-publish
order: 10
---

You only want to correct the opening hours or add a sentence. In Nera Pro you open the page, change the text and put it online with one click. On a small site this takes about a minute.

And you can't break anything by trying it out: as long as you don't click on **Publish**, visitors see nothing of what you write.

## Open the page

1. Under **Your sites**, click on **Edit pages** on your site.
2. Choose the page from the list. If the list is long, type a word into the search field above it. Nera Pro then searches not only the titles and file names, but also the text of the pages.

### See the pages as a tree or a list

Above the pages, you choose between two views:

- **Tree** is what you see first. The pages are in their folders there, and a click on a folder opens or closes it. On a site with many pages, the folders can be closed at first.
- **List** shows all pages one below the other. A field next to the search lets you sort them: by **Path** (the folder and file name), **Title A–Z**, **Slug A–Z** or **Newest first**. **Slug A–Z** goes by the file name alone, so the translations of a page are usually next to each other. With **Newest first**, pages without a date come last.

While there is a word in the search field, you always see a list, even if you have chosen **Tree**.

### What the tags next to a page mean

Some pages have a small tag next to their name. Most of them look more worrying than they are: they only tell you what kind of page it is.

![The page list as a tree. Next to the file names are the tags 404, DRAFT in amber, NO OWN PAGE and STACK, and every page has a tag with its language, EN or DE](/images/page-list.png)

| Tag | What it means | Can visitors open the page? |
|---|---|---|
| **DRAFT** | The page is marked as a draft in its settings. | **Yes.** The tag doesn't hide it. |
| **NO OWN PAGE** | The page has no address of its own. Its text is meant for a list or for another page that includes it. | No |
| **STACK** | A building block that other pages are put together from. | Usually not |
| **404** | The page visitors see when they open an address that doesn't exist. It is not an error. | Yes, and a wrong address leads them there |
| **EN**, **DE** and so on | The language of the page. You see it if your site has more than one. | Makes no difference |
| **SAVED** | You have saved a change that is [not published yet](/content/save-and-publish-later.html). | Your change is not online yet |

Please be careful with **DRAFT**: once such a page is published, anybody who has its address can read it, and it can also turn up in a search. So if nobody is supposed to see a text yet, don't click on **Publish**, but on **Save**.

## Change it

![The editor with the page "About": the text on the left, the page settings on the right, and "Unsaved changes" next to the Save and Publish buttons at the top](/images/edit-page-editor.png)

The editor consists of two parts:

- **The text** is in the large box. A few signs in it take care of the formatting: a line that starts with `##` becomes a heading, and a line that starts with `-` becomes an entry of a list. You don't have to remember them, because the buttons above the text write them for you. There are buttons for headings, bold, italic, links, lists and [images](/content/images-and-files.html).
- **Page settings** contain everything else, for example the title and the description for search engines. You find them next to the text, or below it on a narrow screen. Which settings there are depends on how your site was built, and [Fill in the page settings](/content/page-settings.html) describes how you fill them in.

Headings, links and HTML stand out from the rest of the text, so you can see at a glance what belongs to the formatting. Perhaps you have typed an address over three lines before, and on your website it ended up in a single one. That is why the sign **↵** shows you where a line really ends on your website. If it's missing, type two spaces at the end of the line, and it appears. Don't worry about the sign itself: it's only there to help you, and visitors never see it.

As soon as you have changed something, **Unsaved changes** appears at the top.

If you want to see what your text looks like with its headings and lists, click on **Preview**. The preview is deliberately plain: it doesn't show the fonts and colours, the header or the menu of your site. With **Write** you get back to the text.

On a phone there is not enough room for everything side by side. That is why **Text**, **Settings** and **Preview** are three tabs there, and **Publish** is at the bottom of the screen.

## Publish it

Now click on **Publish**. Nera Pro first checks the whole site, then saves your change and has the site built again. As soon as your change is saved, the page jumps to a box above the text. There you can follow how far it is:

![The box after publishing, headed "Your change is live", with four steps ticked: checked, committed, built and live](/images/edit-page-live.png)

| Step | What it means |
|---|---|
| **checked** | Nera Pro has found no problem that would stop the site from being built. |
| **committed** | Your change is saved. |
| **building…**, then **built** | Your website is being put together with the change. |
| **live** | Visitors see the change. |

While this is running, the heading says **Your change is on its way**. You don't have to wait for it: once your change is saved, you can close the page or go on with the next one.

When the heading says **Your change is live**, open the page on your website and have a look. If you still see the old text there, it usually helps to reload the page.

Sometimes there is something else in the box at the end, for example **Your change is saved** or **the build failed**. What that means and what you can do is described in [When a build fails](/content/when-a-build-fails.html).

## Good to know

- **Can I save without publishing?** Yes, with **Save** next to **Publish**. Nera Pro then keeps your change, but only you see it. You find it again on the page of your site under **Not published yet**, and with **Publish all** you put everything you have saved online at once. Two things can get in the way of **Save**: if the check finds a problem, nothing is saved, just as with **Publish**. And a file you have added to the page with **Upload file** can only go out with **Publish**, so publish the page or remove the file before you save. How to look at your saved changes, and what to do if somebody else changes the page in the meantime, is described in [Save now, publish later](/content/save-and-publish-later.html).
- **Are there keyboard shortcuts?** Yes, four of them. Hold down Cmd on a Mac, or Ctrl on other computers, and type a letter: **S** saves like the **Save** button, without publishing. In the text, **B** makes the selected words bold, **I** makes them italic, and **K** turns them into a link, so you only have to add the address. If you have a page and its translations open [side by side](/content/translate-a-page.html), only **S** works.
- **What happens if I leave a page without saving?** Nera Pro asks **Leave without publishing?** With **Keep editing** you stay on the page, with **Discard and leave** your changes are gone.
- **What happens if the check finds a problem?** Then nothing is published, and your website stays as it is. Nera Pro tells you what is wrong, and your text is still in the editor. The next steps are in [When a build fails](/content/when-a-build-fails.html).
- **Where do I find my website?** Its address is above the list of pages, right under the name of the site.
