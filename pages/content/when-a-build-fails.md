---
layout: pages/default.pug
title: When a build fails
description: What the messages after Publish mean, what happened to your text and what you can do.
lang: en
slug: when-a-build-fails
order: 40
---

You click on **Publish**, and instead of the good news a red box appears. That is annoying, but your website is not broken: it keeps running, and visitors go on seeing the last version that worked.

The more important question is whether your change was saved. The first words of the message tell you:

| The message starts with | Is your change saved? | Is it online? |
|---|---|---|
| **Nothing was published** | No, it is only in the editor | No |
| **The publish could not be completed** | Not certain | Not certain |
| **Your change is saved, but the build failed** | Yes | Not yet |
| **Your change is saved** | Yes | Not always, the box says why |

<h2 id="nothing-was-published">Nothing was published</h2>

![A red box with the heading "Nothing was published — this site does not build." It says that a problem in another file blocks the change too, and that the edit is still there. A link to this help is at the end](/images/nothing-published.png)

Nera Pro checks the whole site before it publishes anything. This time it found a problem, and that is why it stopped. Your text is still in the editor, but only there. So **please don't close the page yet.**

If you clicked on **Save**, the box says **Nothing was saved — this site does not build.** instead. The reason is the same, because Nera Pro checks the whole site before saving too, and so is the way out. Only click on **Save** again at the end.

1. **Look for a red note on a field** in the page settings. If there is one, the problem is in that field. Correct it, or undo what you changed there.
2. **Look for a file name in the red box.** If it is the page you are editing, the problem is in this page. If it is another file, it has nothing to do with your text.
3. **Click on Publish again** when the problem is gone.

If you can't solve it yourself, copy your text into a document of your own before you leave the page. Then send the person who built your site the whole message from the red box, along with the red note on the field if there is one.

### The site changed while you were editing

Sometimes the box says that the site changed on GitHub, but this page did not. In that case, someone else has published something in the meantime. Just click on **Publish** once more, and your change goes through.

If it says **This page changed**, someone has edited the same page as you. Your text is still there. Open **Show the page as it is now**, add what is missing to your version and click on **Publish** again.

### Nera Pro could not reach GitHub

If the box says **The publish could not be completed**, the connection to GitHub broke off, and it is not certain whether your change was saved. Your text is still in the editor. Wait a moment and click on **Publish** again. If it then says **This page changed**, have a look under **Show the page as it is now**, because your change may already be there.

## Your change is saved, but the build failed

![The box after publishing, headed "Your change is saved, but the build failed": the steps checked and committed are ticked, "build failed" is red and says that the build job failed at "Render site", and live is empty. Below them is a link to this help](/images/build-failed.png)

The good news: your change is safe, and you don't have to type anything again. Only the last part didn't work, which is putting your website together. You also see this under **Your sites**, where your site says **Build failed**.

**First read the line under "build failed".**

- **The build was cancelled.** Someone stopped the build, or a newer one is just taking over. Wait a minute: if a newer build takes over, the red disappears and the heading changes to **Your change is saved**. If the message stays, pass it on as described in the next point.
- **Anything else,** for example **The build job failed at "Render site"**, is rarely about your text, because Nera Pro has already checked that. The cause is usually in the technical part of the site, so it is best to pass it on:
  1. Copy the line under **build failed**.
  2. Copy the address of the link **View the run on GitHub**.
  3. Send both to the person who built your site. They don't need anything else to start looking.

Once the cause is fixed, the website is built again, and your change goes online by itself.

**Do you think your change caused it?** Then open the page, click on **History**, choose the version before yours and click on **Restore this version**, then on **Restore**. This publishes the old version again. You find it explained step by step in [Undo a change](/content/undo-a-change.html).

## Your change is saved

Sometimes this is all the heading says, and the last step, **live**, stays empty. Nothing has gone wrong then. The sentence below the steps gives you the reason:

- **A newer build includes your change.** The third step then says **replaced**. This happens when several changes follow each other quickly, for example when you upload something right after publishing. Wait two minutes and have a look under **Your sites**: when it says **Published**, everything is online.
- **The site is not published yet.** Nera Pro has saved your change, but there is no website for visitors so far.
- **Another platform hosts the site.** It builds your website itself and doesn't tell Nera Pro when it is done. Have a look at your website after a few minutes.
- **Nothing has reported a build.** Here, too, have a look at your website after a few minutes. If your change is not there, ask the person who built your site.
