---
layout: pages/default.pug
title: Images and files
description: Put a photo into a page, link a PDF, and replace or delete what you no longer need.
lang: en
slug: images-and-files
order: 30
---

You can upload photos while you write. PDFs, and everything that is already on your site, are under **Media**.

## Put an image into the text

1. Open the page in the editor and click into the text where the image belongs.
2. Press the button with the picture, the last one above the text. The window **Insert image** opens.
3. Is the image already there? Then go on with step 4. If not, choose it under **Upload an image** and press **Upload**. After a few seconds it says **uploaded**, and the image appears in the list above.
4. Under **Alt text**, write what the image shows, for people who cannot see it.
5. Click the image in the list. It goes into the text as a line that starts with `![`.
6. Press **Publish**, as for every other change. **Preview** shows you the image before that.

![The window "Insert image": at the top the alt text "Sunflowers in a flower bed", below it the two images of the site, and at the bottom the upload with the button "Upload"](/images/insert-image.png)

**Save as** decides the name of the image on your site. You can leave it as it is. If your site keeps its images in a folder, as in the picture, add the folder: `theme/assets/images/beans.jpg`. The part before that differs from site to site, so leave it unchanged.

## Images in the page settings

Some pages have an image of their own, for example the **Cover image** of a blog post. Press the button with the picture next to the field and choose an image in the same way. If there is a field for its description next to it, fill that in too.

## Which images work

- **JPEG, PNG, WebP, AVIF, GIF and SVG**, up to 5 MB each. Large photos are scaled down for you.
- **Photos from an iPhone** are often HEIC files. Nera Pro says **HEIC photos cannot be shown on a website**. Export the photo as JPEG and upload that.
- **If a file is too large,** Nera Pro says so before it sends it. Make the image smaller and choose it again.

## Link a PDF

1. Under **Your sites**, choose **Edit pages** on your site, then press **Media**.
2. Choose the PDF under **Upload a file**. If its name contains spaces, replace them with hyphens under **Save as**, or the link will not work. Then press **Upload**.
3. Find it in the list and press the first button next to it, the clipboard. This copies its address, for example `/files/planting-plan.pdf`.
4. Open your page and write the link into the text: `[planting plan](/files/planting-plan.pdf)`. The words in the square brackets are what visitors see.
5. Press **Publish**.

Some sites have a field for documents in the page settings, with a button **Upload file**. There you need no link in the text, and the file goes online when you publish the page.

## Replace or delete a file

![Three files in the Media list, a PDF and two images. Next to each are four buttons: a clipboard, a clock, two arrows and a bin](/images/media-files.png)

- **The two arrows** replace a file. The new one takes over the old one's name, so every page that uses it shows the new one.
- **The bin** deletes a file. Nera Pro first looks for the pages that use it and lists them. If there are any, change those pages first, or they will have a gap.
- **Deleted the wrong one?** Press **Undo** in the message that appears. Later, you find the file under **Recently deleted files** at the end of the list.

## Good to know

**Uploading, replacing and deleting take effect at once.** They do not wait for **Publish**: your website is built again each time, and about a minute later the change is online. A new image can only be seen on a page once you have put it there and published the page.
