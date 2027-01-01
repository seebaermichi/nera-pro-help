---
layout: pages/default.pug
title: Translate a page
description: How to switch between the languages of a page, read one while you write another, and change several side by side.
lang: en
slug: translate-a-page
order: 60
---

You change a sentence on the English page, and the German one should say the same. So that you don't have to jump back and forth between two pages, Nera Pro can show you the languages next to each other: one to read while you write, or all of them to change.

You write the translations yourself, because Nera Pro does not translate for you. Your site also needs to have at least two languages already. Adding the first translation to a site is a job for the person who built it.

## Switch to another language

When you open a page in the [editor](/content/edit-and-publish.html), there is a button for each language at the top, for example **EN**, **DE** and **ES**. The main language of your site comes first, and the filled button is the language you are in. Click on another one to open the page in that language. On a phone, and on a site with many languages, there is a single button instead, which opens a list of them.

If there is a **+** in front of a language, the page doesn't exist in it yet. A click then opens **Side by side**, where you can create the translation.

If you have changed something and not saved it, Nera Pro asks **Leave without publishing?** before it switches. Click on **Keep editing** and then on **Save** if you want to keep your change.

## Read one language while you write another

Perhaps you are working on the German page and only want to look up what the English one says. That is what **Compare with** is for, on the left above the text. It is off at first.

1. Turn on the switch **Compare with**.
2. In the list next to it, choose the language you want to read.

![The editor with the German page "Wer wir sind": Compare with is turned on and set to EN. The English text is on the left, marked "read only", and the German text to write in is on the right](/images/compare-with.png)

The text of the other language is now on the left of yours, marked **read only**: you can't change it there, so nothing can happen to it. It is the published text, so a change you have only saved in that language is not in it yet. In the **Page settings**, you see what the other language says above each field. On a phone, the other text is hidden at first. **Show EN text** opens it, and **Hide EN text** closes it again.

If you notice a mistake in the other language, click on **Edit EN** above its text. That opens the English page in the editor.

**Compare with or Side by side?** If you only write in one language and want to read another, **Compare with** is enough. If you want to change several languages and publish them together, **Side by side** is the better choice.

## Open the languages side by side

- **From the list of pages:** click on the button with the two characters **文A** next to the page.
- **From the editor:** click on **Side by side** above the text. On a phone, the button shows only the two characters.

Each language has a column of its own, and each row is one setting, such as the title or the description. The last row is the text of the page. The language marked **default** is the main language of your site.

With **Languages shown** you decide which columns you see: click on a language to hide it or to show it again. Up to three fit on a wide screen, and two on a narrower one. If a language can't be switched on, hide another one first. Don't worry about your changes: a hidden language keeps them.

## Change the languages

Write in the columns just as you would in the [editor](/content/edit-and-publish.html). Everything you change is marked in amber, a dark orange, until you save or publish it:

![The page "About" side by side: the changed titles in the columns EN and DE have an amber border, both column heads say "edited", and the button of the hidden language ES has an amber square](/images/side-by-side.png)

| Amber mark | What it means |
|---|---|
| A border around a field or the text | You have changed this. A switch gets no border, so only **edited** shows its change. |
| **edited** at the top of a column | Something in this language has changed. |
| A square on a language button | This language is hidden and has changes. |
| **NEW** at the top of a column | This translation doesn't exist yet. It is created when you publish. |
| **SAVED** at the top of a column | You have saved changes in this language, but not published them yet. |

At the top, **Unsaved changes** lists every language with changes, including the hidden ones.

But be careful: a mark does not tell you that a translation is out of date. If you change only the English text, nothing reminds you of the other languages.

Fields with a lock can't be changed here. If a field says **not set**, this language doesn't have the setting. To add it, click on the file name at the top of the column, which opens the language in the editor. Publish or save your changes before that, because you leave this page when the editor opens.

## Create a missing translation

If a page doesn't exist in a language yet, its column says **No … translation**.

1. Click on **Create … translation**. The settings are copied from the main language, or from another one if the page doesn't exist there. The text is still empty.
2. Translate the settings, for example the title and the description. Whatever you leave as it is goes online untranslated. Please don't change the **Slug**, if there is one: it is usually the same in every language and connects them.
3. Write the text.

The fields of a new translation have an amber border from the start, even those you haven't touched.

If you decide against the translation, click on **Discard** at the top of the column. What you wrote in it is then gone, and the other languages stay as they are. If you have already saved the translation, the button is called **Discard the saved change**, and Nera Pro asks once more.

## Publish all languages at once

Click on **Publish**. Nera Pro publishes all languages with changes together, **including the hidden ones**. Languages without changes stay as they are. If you don't want to publish one of them yet, undo its changes first. And if you are not finished at all, **Save** keeps your changes in all languages in Nera Pro without publishing them. Just as in the editor, nothing is saved if the check finds a problem or while a file from **Upload file** is waiting on the page. Where you find the saved languages again, and how to publish them together, is described in [Save now, publish later](/content/save-and-publish-later.html).

The box above the columns shows how far it is, just as after every [publish](/content/edit-and-publish.html). When it says **Your change is live**, all changed languages are online.

Each language has its own history. So if you want to take something back, [undo the change](/content/undo-a-change.html) in each language.

## On a phone

On a phone, **Side by side** only has room for one language at a time. You choose it with the tabs, such as **EN** and **DE**. With the list next to them, for example **vs. EN**, you choose the language you translate from. Its published wording is above each field, and **Show EN text** opens its text. You can read it there, but not change it.

## If it does not work

- **There is no button for the languages.** Nera Pro has found only one language on your site. The person who built it can help you here. If a notice at the top of the page list says that the site is read-only, its translations can't be opened until that is solved.
- **Nothing to publish — no language has changed.** Every column is already as it is online.
- **The site changed … while you were editing, but none of these files did.** Something else on your site was published in the meantime. Just click on **Publish** again.
- **The branch changed … while you were editing.** One of these pages was published in the meantime, for example by a colleague, and none of your languages went online. Your changes are still in the columns. Open **Show … as it is now** and copy what is new there into your column **before** you publish again. Otherwise your version replaces the other one.
- **Nothing was published.** A problem on the site is holding up all languages. What to do then is described in [When a build fails](/content/when-a-build-fails.html).
