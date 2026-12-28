---
layout: pages/default.pug
title: Images and files
description: Put a photo into a page, link a PDF, replace or delete files, and see how much storage is left.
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

**Save as** decides where the image is kept and what it is called. Nera Pro fills this in when you choose a file: the folder that holds most of your site's images, then the name of the file, with hyphens instead of spaces. In the picture, that is `theme/assets/images/beans.jpg`. You can leave it as it is. If you want another name, change only the part after the last slash.

## Images in the page settings

Some pages have an image of their own, for example the **Cover image** of a blog post. Press the button with the picture next to the field and choose an image in the same way. If there is a field for its description next to it, fill that in too.

## Which images work

- **JPEG, PNG, WebP, AVIF, GIF and SVG**, up to 5 MB each. Large photos are scaled down for you.
- **Photos from an iPhone** are often HEIC files. Nera Pro says **HEIC photos cannot be shown on a website**. Export the photo as JPEG and upload that.
- **If a file is too large,** Nera Pro says so before it sends it. Make the image smaller and choose it again.

## Link a PDF

1. Under **Your sites**, choose **Edit pages** on your site, then press **Media**.
2. Choose the PDF under **Upload a file**. **Save as** fills itself in, with hyphens instead of spaces. To keep your PDFs in a folder of their own, add it before the name, for example `theme/assets/files/planting-plan.pdf`. Then press **Upload**.
3. Find it in the list and press the first button next to it, the clipboard. This copies its address, for example `/files/planting-plan.pdf`.
4. Open your page and write the link into the text: `[planting plan](/files/planting-plan.pdf)`. The words in the square brackets are what visitors see.
5. Press **Publish**.

Some sites have a field for documents in the page settings, with a button **Upload file**. There you need no link in the text, and the file goes online when you publish the page.

## Replace or delete a file

![Three files in the Media list, a PDF and two images. Next to each are four buttons: a clipboard, a clock, two arrows and a bin](/images/media-files.png)

- **The two arrows** replace a file. The new one takes over the old one's name, so every page that uses it shows the new one.
- **The bin** deletes a file. Nera Pro first looks for the pages that use it and lists them. If there are any, change those pages first, or they will have a gap.
- **Deleted the wrong one?** Press **Undo** in the message that appears. Later, you find the file under **Recently deleted files** at the end of the list.

## Your team's storage

At the top of **Media**, under **Storage of** and your team's name, you see how much space your files take up and how much your plan includes. All sites that your team can edit share this space, so the number can be higher than the files of this one site add up to. The text of your pages does not count.

- **Close to the limit:** from 80 percent on, it says **Your team is close to its plan's storage limit**. You can still upload.
- **A file that may not fit:** Nera Pro warns you before it sends the file. With a photo, **Upload anyway** is worth a try, because photos are made smaller before they are stored. A PDF stays as large as it is. If the file does not fit, it says **not uploaded**, and nothing on your site changes.
- **Over the limit:** this can happen after a change to a smaller plan, for example. Nothing is deleted, your website stays online, and you can go on editing and publishing text. Only uploads that need more space are refused.

**To make room,** choose **Largest first** under **Sort by** and delete the files you no longer need. Each of your sites has its own list. If you need all the files, an owner of the team can choose a bigger plan. Owners find the link **Plans and billing** at the top of **Media**, next to **Storage of**.

## Good to know

**Uploading, replacing and deleting take effect at once.** They do not wait for **Publish**: your website is built again each time, and about a minute later the change is online. A new image can only be seen on a page once you have put it there and published the page.
