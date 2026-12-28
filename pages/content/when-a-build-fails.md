---
layout: pages/default.pug
title: When a build fails
description: What the messages after Publish mean, what happened to your text and what you can do.
lang: en
slug: when-a-build-fails
order: 40
---

Your website keeps running, whatever the message says: visitors go on seeing the last version that worked. What matters is whether your change was saved. The first words of the message tell you.

| The message starts with | Is your change saved? | Is it online? |
|---|---|---|
| **Nothing was published** | No, it is only in the editor | No |
| **The publish could not be completed** | Not certain | Not certain |
| **Your change is saved, but the build failed** | Yes | Not yet |
| **Your change is saved** | Yes | Not always, the box says why |

<h2 id="nothing-was-published">Nothing was published</h2>

![A red box with the heading "Nothing was published — this site does not build." It says that a problem in another file blocks the change too, and that the edit is still there. A link to this help is at the end](/images/nothing-published.png)

Nera Pro checks the whole site before it saves anything. It found a problem, so it stopped. Your text is still in the editor, but only there: **do not close the page yet.**

1. **Look for a red note on a field** in the page settings. The problem is in that field. Correct it, or undo what you changed there.
2. **Look for a file name in the red box.** If it is the page you are editing, the problem is in this page. If it is another file, it has nothing to do with your text.
3. **Press Publish again** when the problem is gone.

If you cannot solve it, copy your text into a document of your own before you leave. Then send the person who built your site the whole message from the red box, and the red note on the field if there is one.

### The site changed while you were editing

Sometimes the box says that the site changed on GitHub, but this page did not. Someone else saved something in the meantime. Press **Publish** once more, and your change goes through.

If it says **This page changed**, someone edited the same page. Your text is still there. Open **Show the page as it is now**, add what is missing to your version and press **Publish** again.

### Nera Pro could not reach GitHub

If the box says **The publish could not be completed**, the connection to GitHub broke off, and it is not certain whether your change was saved. Your text is still in the editor. Wait a moment and press **Publish** again. If it then says **This page changed**, look under **Show the page as it is now**: your change may already be there.

## Your change is saved, but the build failed

![The box after publishing, headed "Your change is saved, but the build failed": the steps checked and committed are ticked, "build failed" is red and says that the build job failed at "Render site", and live is empty. Below them is a link to this help](/images/build-failed.png)

Your change is safe, and you do not have to type it again. Only the last part did not work: putting your website together. You also see this under **Your sites**, where your site says **Build failed**.

**Read the line under "build failed" first.**

- **The build was cancelled.** Someone stopped the build, or a newer one is just taking over. Wait a minute: if a newer build takes over, the red disappears and the heading changes to **Your change is saved**. If the message stays, pass it on as described in the next point.
- **Anything else,** such as **The build job failed at "Render site"**, is rarely about your text, because Nera Pro checked that before. The cause is usually in the technical part of the site. Pass it on:
  1. Copy the line under **build failed**.
  2. Copy the address of the link **View the run on GitHub**.
  3. Send both to the person who built your site. That is all they need.

Once the cause is fixed, the website is built again and your change goes online by itself.

**Do you think your change caused it?** Open the page, press **History**, choose the version before yours and press **Restore this version**, then **Restore**. This publishes the old version again. [Undo a change](/content/undo-a-change.html) explains it step by step.

## Your change is saved

Sometimes the heading says only this, and the last step, **live**, stays empty. Nothing went wrong. The sentence below the steps gives the reason:

- **A newer build includes your change.** The third step then says **replaced**. This happens when several changes follow each other quickly, for example an upload right after you published. Wait two minutes and look under **Your sites**: when it says **Published**, everything is online.
- **The site is not published yet.** Nera Pro has saved your change, but there is no website for visitors so far.
- **Another platform hosts the site.** It builds your website itself and does not tell Nera Pro when it is done. Look at your website after a few minutes.
- **Nothing has reported a build.** Look at your website after a few minutes. If your change is not there, ask the person who built your site.
