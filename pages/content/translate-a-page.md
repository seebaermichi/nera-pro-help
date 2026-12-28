---
layout: pages/default.pug
title: Translate a page
description: Work on a page and its translations side by side, and publish all changed languages at once.
lang: en
slug: translate-a-page
order: 60
---

If your site has more than one language, you can open a page and all its translations next to each other. You write the translations yourself: Nera Pro does not translate for you.

This only exists on a site that already has at least two languages. Adding the first translation to a site is a job for the person who built it.

## Open the languages side by side

- **From the list of pages:** press the button with the two characters **文A** next to the page.
- **From the editor:** press **Side by side** above the text. On a phone, the button shows only the two characters.

Each language has its own column, and each row is one setting, such as the title or the description. The text of the page is the last row. The language marked **default** is the main language of your site.

**Languages shown** decides which columns you see: press a language to hide it or to show it again. Up to three fit on a wide screen, and two on a narrower one. If a language cannot be switched on, hide another one first. A hidden language keeps its changes.

## Change the languages

Write in the columns as you would in the [editor](/content/edit-and-publish.html). Everything you change is marked in amber, a dark orange, until it is published:

![The page "About" side by side: the changed titles in the columns EN and DE have an amber border, both column heads say "edited", and the button of the hidden language ES has an amber square](/images/side-by-side.png)

| Amber mark | What it means |
|---|---|
| A border around a field or the text | You changed this. A switch gets no border: only **edited** shows its change. |
| **edited** at the top of a column | Something in this language has changed. |
| A square on a language button | This language is hidden and has changes. |
| **NEW** at the top of a column | This translation does not exist yet. Publishing creates it. |

At the top, **Unsaved changes** lists every language with changes, also the hidden ones.

A mark does not tell you that a translation is out of date. If you change only the English text, nothing reminds you of the others.

Fields with a lock cannot be changed here. If a field says **not set**, this language does not have the setting: press the file name at the top of the column to open the language in the editor and add it there. Publish first, because opening the editor leaves this page.

## Create a missing translation

If a page does not exist in a language yet, its column says **No … translation**.

1. Press **Create … translation**. The settings are copied from the main language, or from another one if the page does not exist there. The text is empty.
2. Translate the settings, such as the title and the description. What you leave as it is goes online untranslated. Do not change the **Slug**, if there is one: it is usually the same in every language and connects them.
3. Write the text.

The fields of a new translation have an amber border from the start, also those you have not touched.

If you do not want the translation after all, press **Discard** at the top of the column. What you wrote in it is gone, and the other languages stay as they are.

## Publish all languages at once

Press **Publish**. Nera Pro publishes every language with changes together, **including the hidden ones**. Languages without changes stay as they are. If you do not want to publish one of them yet, undo its changes first.

The box above the columns shows how far it is, as after every [publish](/content/edit-and-publish.html). When it says **Your change is live**, all changed languages are online.

Each language has its own history. To take something back, [undo the change](/content/undo-a-change.html) in each language.

## On a phone

A phone shows one language at a time. Choose it with the tabs, such as **EN** and **DE**. The list next to them, for example **vs. EN**, chooses the language you translate from: its published wording is above each field, and **Show EN text** opens its text. You cannot change it there.

## If it does not work

- **There is no button for the languages.** Nera Pro found only one language on your site: ask the person who built it. If a notice at the top of the page list says that the site is read-only, its translations cannot be opened until that is solved.
- **Nothing to publish — no language has changed.** Every column is as it is online.
- **The site changed … while you were editing, but none of these files did.** Something else on your site was published in the meantime. Press **Publish** again.
- **The branch changed … while you were editing.** One of these pages was published in the meantime, for example by a colleague, and none of your languages went online. Your changes are still in the columns. Open **Show … as it is now** and copy what is new there into your column **before** you publish again. Otherwise your version replaces it.
- **Nothing was published.** A problem on the site stops every language. [When a build fails](/content/when-a-build-fails.html) says what to do.
