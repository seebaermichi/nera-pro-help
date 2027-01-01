---
layout: pages/default.pug
title: Fill in the page settings
description: What the fields next to the text are for, how to fill in lists, how to add a field and why you can only look at some of them.
lang: en
slug: page-settings
order: 12
---

The text of your page is finished, but next to it there are all these fields: a title, a description, a date, perhaps a whole list of opening hours. They are the **Page settings**, and they hold everything on a page that is not part of its text.

You don't have to know all of them. Most pages need only two or three, and as long as you don't click on **Publish**, visitors see nothing of what you enter.

## The fields and how to fill them in

Which fields there are depends on how your site was built. That is why they can look different from page to page. On some sites there is a short explanation under the name of a field, written by the person who built your site.

What you can enter depends on the kind of field:

| Kind | How you fill it in |
|---|---|
| **Text** | You type into a single line, for example a title. |
| **Long text** | The same, but with room for several lines, for example for a description. |
| **Yes / no** | You turn a switch on or off. |
| **Date** | You choose a day. |
| **Number** | You enter a number. |
| **List** | You collect several words, for example the topics of a blog post. |
| **List of objects** | You fill in several entries that all have the same fields, for example a day and its opening hours. |

Some fields have a button of their own. If there is a button with a picture next to a field, you choose an image with it. If there is **Upload file** below it, the field is meant for a document such as a PDF. Both are described in [Images and files](/content/images-and-files.html).

When you have filled in everything, click on **Publish**. The settings go online together with the text. If you would rather go on later, click on **Save**, and [Save now, publish later](/content/save-and-publish-later.html) tells you how it continues.

## Fill in a list

1. Type a word into the field and click on **Add**, or use the Enter key. Don't worry, Enter only adds the word here and doesn't publish anything.
2. Repeat this for every further word.
3. If one of them is wrong, click on the **×** next to it, and it's gone from the list.

## Fill in a list with several entries

Opening hours are a good example: every entry has a day and the hours that go with it. So each entry has a box of its own, with its fields and its buttons.

![The field "Opening hours" with three entries: Monday, Tuesday and Saturday, each with its hours. Below each entry are buttons for moving and removing it, and "Add entry" is at the bottom](/images/page-settings-entries.png)

- **Add entry** puts an empty entry at the end of the list.
- **Move up** and **Move down** change the order. The first entry can't go any further up and the last one can't go any further down, so the button is missing there.
- **Remove entry** takes the entry out at once, without asking you first. On your website it's still there until you publish.

Does a new entry belong further up, among the ones you already had? Then publish the page first. Until then, you can only move new entries among themselves, and afterwards you can move all of them.

## Fields you can only look at

With some fields, you see a value but can't change it. Nothing is broken then, and the value stays as it is when you publish. There are three reasons for it:

- **There is a lock in front of the value.** This is the case with **Layout**, which decides how the page is built, and on some pages with **Lang**, its language. Your website needs these values to work, so Nera Pro protects them.
- **It says "This kind of value cannot be edited here, so it is shown, not edited."** The field consists of several parts that belong together, for example everything in the large opening area of a home page. Nera Pro has no form for that yet. If something in it has to change, ask the person who built your site.
- **It says "This value does not fit the field's type, so it is shown here, not edited."** Nera Pro expects something else in this field than what is in it, for example a single text where there is a list. You can change that yourself, under [Choose how a field is edited](#field-types).

## Add a field

Sometimes a page needs a field that it doesn't have yet. But a new field doesn't appear on your website by itself: the site has to be built so that it shows it. So ask the person who built your site first what the field has to be called.

1. Click on **Add a field** at the bottom of the page settings.
2. Enter the name under **Field name**. It starts with a letter or `_`, and after that, letters, digits, `_` and `-` are allowed, but no spaces. Nera Pro makes a readable name out of it: `opening_hours` becomes "Opening hours".
3. Under **Kind of value**, choose what you want to enter. These are the same kinds as in the table above.
4. If you have chosen **List of objects**, **Entry fields** appears as well. Enter the names of the fields that every entry should have, with commas between them.
5. Click on **Add field**.

![The form "Add a field", filled in: the field name "opening_hours", the kind of value "List of objects" and the entry fields "day, hours". The button "Add field" is at the bottom](/images/page-settings-add-field.png)

The new field is now with the others, marked as **unpublished**, and you can fill it in. If you don't want it after all, click on **Remove** below it.

The field becomes part of your page when you publish. If you leave it empty, Nera Pro leaves it out. Only a **Yes / no** field is always kept, because "off" is an answer too.

<h2 id="field-types">Choose how a field is edited</h2>

Nera Pro has to know what belongs in a field, so that it can show you a switch, a list or a simple line for it. This is called the type of the field. Usually Nera Pro works it out from your pages, or the person who built your site has set it. Now and then it gets it wrong, for example when a field for a date is only a line of text. Then you can choose the type yourself:

1. Click on **Field types** at the bottom of the page settings. **Field details** now opens below every field. There you see the field's name in the page file, which is the file your page is kept in, and its type.
2. Choose another type from the list. Below it you can read where the type comes from. If you have chosen it yourself, it says **Set by hand**.

Please note two things, because this works differently from everything else on the page:

- **The new type is saved at once,** without **Save** or **Publish**. Nothing changes on your page or on your website, only the way the field is edited.
- **It applies to everyone in your team,** and to all pages that are built in the same way as this one.

To go back, choose **Use the inferred type** from the same list. If the person who built your site has set the type, it's called **Use the site's type** there.

If a field looks the same as before, what is in it doesn't fit the new type. A field with the word "sunny" stays a line of text, for example, even if you choose **Date**.

## Good to know

- **Can I get rid of a field again once it's published?** Not in the editor. You can empty it, but its name then stays in the page file. Only the history takes it out completely: under **History**, choose a version from before and click on **Restore this version**. This brings back the whole page as it was then, not only the one field, so read [Undo a change](/content/undo-a-change.html) first.
- **What does "Nera Pro is still learning this site's fields" mean?** Nera Pro is looking through your pages to find out which fields there are and what belongs in them. You can already fill in the fields, they just don't have their final names and types yet. Reload the page in a moment, and again a little later if the notice is still there. If you have already changed something, save or publish it first.
- **What is a field for?** If its name doesn't tell you, open a finished page of the same kind and look at what is in the field there.
