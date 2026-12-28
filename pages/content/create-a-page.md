---
layout: pages/default.pug
title: Create a new page
description: Add a page or a blog post, fill it in and publish it.
lang: en
slug: create-a-page
order: 20
---

A new page starts with a folder and a title. It only exists once you publish it, so you can try this without breaking anything.

## Start the page

1. Under **Your sites**, choose **Edit pages** on your site.
2. Press **New page** above the list. On a phone, it is at the bottom of the screen.
3. Fill in the three fields and press **Create**.

![The "New page" window with the folder "pages/posts/ · Blog post", the title "What we plant in spring" and the file name "what-we-plant-in-spring"](/images/new-page-dialog.png)

- **Folder** decides what kind of page it becomes. In the picture, `pages/posts/` makes a blog post. Your site may have other folders. If you are unsure, choose the folder with the pages that are most like your new one.
- **Title** is the heading of the page.
- **File name** follows from the title. It becomes the end of the page's address, so keep it short. Only lowercase letters, digits and single hyphens are allowed.

If Nera Pro says **A page with this file name already exists in this folder**, choose another file name and press **Create** again.

There is a shorter way: the plus sign next to a folder in the page list opens the same window with that folder already chosen.

## Fill it in

The editor opens with an empty text and the title you chose. Under **Page settings** are the fields that pages of this kind have on your site. Nera Pro knows them from your other pages and from a file named `cms.yaml`, in which the person who built your site can add, name and explain fields.

Most fields are empty, so fill in what your page needs. **Some may already be filled in:** `cms.yaml` can also give a field a value that every new page starts with. A switch may already be on, for example, or an author already entered. Keep such a value, or change it for this page.

![The editor with a new page, already filled in: the text on the left, the title and the description under "Page settings" on the right](/images/new-page-editor.png)

For a blog post, these three are worth it:

- **Description**, one or two sentences that also appear in the list of posts
- **Published on**, the date shown with the post
- **Tags**, the topics of the post: type a word and press **Add**

You can leave the other fields empty. They may have other names on your site. To see how a field is meant to be used, open a finished page from the same folder.

## Publish it

Press **Publish**. This creates the page and puts it online, which takes about a minute on a small site. The steps you see are the same as in [Edit a page and publish it](/content/edit-and-publish.html).

If you leave before that, the page is not created and your text is lost. Nera Pro asks you first.

## Find it on your website

The address is that of your website, followed by the folder without `pages/` and the file name. The page from the pictures is at `/posts/what-we-plant-in-spring.html`.

- **A blog post** appears in the lists of your blog by itself, for example on the home page and in the archive.
- **Any other page** is online, but it may not be in the menu yet. Link to it from another page, or ask the person who built your site to add it to the menu.
