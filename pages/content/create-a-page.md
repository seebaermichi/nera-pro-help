---
layout: pages/default.pug
title: Create a new page
description: How to add a page or a blog post, fill it in and publish it.
lang: en
slug: create-a-page
order: 20
---

You want to announce something new, but there is no page for it yet? All you need to start one is a folder and a title.

You can try this without worrying: the new page only appears on your website once you publish it.

## Start the page

1. Under **Your sites**, click on **Edit pages** on your site.
2. Click on **New page** above the list. On a phone, the button is at the bottom of the screen.
3. Fill in the three fields and click on **Create**.

![The "New page" window with the folder "pages/posts/ · Blog post", the title "What we plant in spring" and the file name "what-we-plant-in-spring"](/images/new-page-dialog.png)

- **Folder** decides what kind of page it becomes. In the picture, `pages/posts/` makes it a blog post. Your site may well have other folders. If you are not sure which one is right, choose the folder with the pages that are most like your new one.
- **Title** is the heading of the page.
- **File name** is made from the title. It becomes the end of the page's address, so it is best to keep it short. Only lowercase letters, digits and single hyphens are allowed.

If Nera Pro says **A page with this file name already exists in this folder**, choose another file name and click on **Create** again.

There is also a shorter way: the plus sign next to a folder in the page list opens the same window, with that folder already chosen.

## Fill it in

The editor now opens with your title and an empty text. Under **Page settings** you find the fields that pages of this kind have on your site. Nera Pro knows them from your other pages and from a file named `cms.yaml`. In it, the person who built your site can add fields, name them and explain them.

Most of the fields are empty, and you fill in what your page needs. **Some may already be filled in**, because `cms.yaml` can also give a field a value that every new page starts with. For example, a switch is already on, or an author is already entered. You can keep such a value or change it for this page.

![The editor with a new page, already filled in: the text on the left, the title and the description under "Page settings" on the right](/images/new-page-editor.png)

For a blog post, these three are worth filling in:

- **Description:** one or two sentences that also appear in the list of posts.
- **Published on:** the date shown with the post.
- **Tags:** the topics of the post. Type a word and click on **Add**.

You can leave the other fields empty. On your site they may also have different names. If you want to know how a field is meant to be used, it helps to open a finished page from the same folder. How the different kinds of fields work, for example a list with several entries, is described in [Fill in the page settings](/content/page-settings.html).

## Publish it

When you are happy with the page, click on **Publish**. Nera Pro then creates the page and puts it online, which takes about a minute on a small site. The steps you see are the same as in [Edit a page and publish it](/content/edit-and-publish.html).

If you are not finished yet, click on **Save** instead. Nera Pro then keeps the page for you, and only you see it. You find it again on the page of your site under **Not published yet**, and [Save now, publish later](/content/save-and-publish-later.html) describes how it goes on from there. Like **Publish**, **Save** checks the site first, and it doesn't work while a file from **Upload file** is waiting on the page. If you leave the editor without doing either, the page is not created and your text is lost – but Nera Pro asks you first.

## Find it on your website

The address of the new page consists of the address of your website, the folder without `pages/` and the file name. The page from the pictures is therefore at `/posts/what-we-plant-in-spring.html`.

- **A blog post** appears in the lists of your blog by itself, for example on the home page and in the archive.
- **Any other page** is online, but it may not be in the menu yet. You can link to it from another page, or ask the person who built your site to add it to the menu.
