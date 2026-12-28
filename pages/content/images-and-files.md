---
layout: pages/default.pug
title: Images and files
description: How to put a photo into a page, link a PDF, replace or delete files, and see how much storage is left.
lang: en
slug: images-and-files
order: 30
---

A page with a good photo is simply nicer to read. You can upload photos right where you write, in the editor. PDFs, and everything else that is already on your site, are under **Media**.

You don't have to worry much about deleting the wrong file, because deleted files can be brought back.

## Put an image into the text

1. Open the page in the editor and click into the text at the place where the image belongs.
2. Click on the button with the picture, the last one above the text. The window **Insert image** opens.
3. Is the image already there? Then go on with step 4. If not, choose it under **Upload an image** and click on **Upload**. After a few seconds it says **uploaded**, and the image appears in the list above.
4. Under **Alt text**, describe what the image shows. This text is for people who can't see the image.
5. Click on the image in the list. It is then in the text, as a line that starts with `![`.
6. Click on **Publish**, as for every other change. If you want to see the image before that, use the **Preview**.

![The window "Insert image": at the top the alt text "Sunflowers in a flower bed", below it the two images of the site, and at the bottom the upload with the button "Upload"](/images/insert-image.png)

**Save as** decides where the image is kept and what it is called. As soon as you choose a file, Nera Pro fills this in for you: first the folder that holds most of your site's images, then the name of the file, with hyphens instead of spaces. In the picture, that is `theme/assets/images/beans.jpg`. You can simply leave it like that. If you would like another name, change only the part after the last slash.

## Images in the page settings

Some pages have an image of their own, for example the **Cover image** of a blog post. Click on the button with the picture next to the field and choose an image in the same way. If there is a field for its description as well, please fill that in too.

## Which images work

- **JPEG, PNG, WebP, AVIF, GIF and SVG** all work, up to 5 MB each. Large photos are scaled down for you.
- **Photos from an iPhone** are often HEIC files. Nera Pro then says **HEIC photos cannot be shown on a website**. In this case, export the photo as JPEG and upload that file.
- **If a file is too large,** Nera Pro tells you before it sends it. Make the image smaller and choose it again.

## Link a PDF

1. Under **Your sites**, click on **Edit pages** on your site, then on **Media**.
2. Choose the PDF under **Upload a file**. **Save as** fills itself in, with hyphens instead of spaces. If you would like to keep your PDFs in a folder of their own, add it before the name, for example `theme/assets/files/planting-plan.pdf`. Then click on **Upload**.
3. Find the PDF in the list and click on the first button next to it, the clipboard. This copies its address, for example `/files/planting-plan.pdf`.
4. Open your page and write the link into the text: `[planting plan](/files/planting-plan.pdf)`. Visitors see the words in the square brackets.
5. Click on **Publish**.

On some sites there is a field for documents in the page settings, with a button **Upload file**. There you don't need a link in the text, and the file goes online when you publish the page.

## Replace or delete a file

![Three files in the Media list, a PDF and two images. Next to each are four buttons: a clipboard, a clock, two arrows and a bin](/images/media-files.png)

- **The two arrows** replace a file. The new file takes over the name of the old one, so every page that uses it shows the new one.
- **The bin** deletes a file. Before that, Nera Pro looks for the pages that use it and lists them. If there are any, change those pages first, otherwise something will be missing there.
- **Have you deleted the wrong one?** Click on **Undo** in the message that appears. Later on, you find the file under **Recently deleted files** at the end of the list.

## Your team's storage

At the top of **Media**, under **Storage of** and the name of your team, you see how much space your files take up and how much your plan includes. All sites that your team can edit share this space. That is why the number can be higher than the files of this one site add up to. The text of your pages doesn't count.

- **Close to the limit:** from 80 percent on, it says **Your team is close to its plan's storage limit**. You can still upload files.
- **A file that may not fit:** Nera Pro warns you before it sends the file. With a photo, it is worth trying **Upload anyway**, because photos are made smaller before they are stored. A PDF stays as large as it is. If the file doesn't fit after all, it says **not uploaded**, and nothing changes on your site.
- **Over the limit:** this can happen after a change to a smaller plan, for example. Nothing is deleted, your website stays online, and you can go on editing and publishing text. Only uploads that need more space are no longer possible.

**To make room,** choose **Largest first** under **Sort by** and delete the files you no longer need. Each of your sites has its own list. If you need all of your files, an owner of the team can choose a bigger plan. Owners find the link **Plans and billing** at the top of **Media**, next to **Storage of**.

## Good to know

**Uploading, replacing and deleting take effect at once.** They don't wait for **Publish**: your website is built again each time, and about a minute later the change is online. A new image, however, can only be seen on a page once you have put it there and published the page.
