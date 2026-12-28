---
layout: pages/default.pug
title: Secure your account
description: How to change your password, protect the sign-in with a code or a passkey, get back in when something is lost, and delete your account.
lang: en
slug: secure-your-account
order: 30
---

Whoever gets into your account can change your websites. A good password already protects you well, and with a second step at the sign-in, a stolen password alone is no longer enough.

You only set this up once, and it takes a few minutes. The one thing you should have ready is a safe place for your recovery codes, because they let you back in if you ever lose your phone.

## Open the security settings

1. Click on your initials at the top right, then on **Settings** and on **Security**.
2. Nera Pro asks for your password, even though you are already signed in. That way, nobody can change anything here just because you have left your computer unlocked. Enter it and click on **Confirm**.

After that, it doesn't ask again for a few hours, unless you sign out in the meantime.

## Change your password

1. Under **Update password**, enter the password you have now, and then the new one twice.
2. Click on **Save**.

The new password needs at least 12 characters, with upper and lower case letters, a number and a symbol. Nera Pro also refuses a password that is known from a data leak, because those are the first ones an attacker tries. The easiest way is to let a password manager make one up and remember it for you.

You stay signed in on the device you are using. On all the others, Nera Pro signs you out, and you sign in there again with the new password. So if you have forgotten to log out on a computer that isn't yours, changing your password takes care of that, too.

## Ask for a code when signing in

This is called **Two-factor authentication**, or 2FA for short. After your password, Nera Pro then also asks for a code of six digits. An app on your phone shows it, and it changes every 30 seconds. You need an authenticator app for this, for example Google Authenticator or Microsoft Authenticator. Many password managers can do it too.

1. Under **Two-factor authentication**, click on **Enable 2FA**.
2. Scan the QR code with the app. If you are reading this on the phone itself, copy the key below the QR code into the app instead.
3. Click on **Continue**, enter the code the app shows now, and click on **Confirm**. If Nera Pro doesn't accept it, wait for the next code and try that one.
4. Now click on **View recovery codes** and keep all eight codes in a safe place: in your password manager or printed out, but not only on the phone that has the app on it.

Please don't skip the last step. If your phone is lost or broken, each of these codes lets you in once instead of the code from the app.

![The section "Two-factor authentication" once it is switched on, with the button "Disable 2FA" and, below it, "2FA recovery codes" with the button "View recovery codes"](/images/two-factor.png)

If you close the window before you have confirmed the code, nothing is switched on, and you can simply start again. Then delete the entry in the app and scan the new QR code.

### If you need new recovery codes

A code you have used no longer works, and a new one takes its place in the list. So have a look there after using one, and note down the new one.

If somebody may have seen your codes, click on **View recovery codes** and then on **Regenerate codes**. You get eight new ones, and the old ones stop working at once, without another question.

### If you no longer want the code

Click on **Disable 2FA**. This applies at once, too, and from then on your password is enough. If you are changing to a new phone, do the same and then switch it on again with the new one. You also get new recovery codes then.

## Sign in without a password

With a passkey, you sign in the way you unlock your device: with your fingerprint, your face or its PIN. There is nothing to type and nothing that somebody could coax out of you with a fake email.

1. Under **Passkeys**, click on **Add passkey**.
2. Give it a name by which you will recognize the device later. Nera Pro suggests one, for example "Chrome on Mac".
3. Click on **Register passkey** and follow what your browser or device asks you to do.

The next time, click on **Sign in with a passkey** on the sign-in page. Nera Pro then doesn't ask for a code either, even if you have switched on two-factor authentication. Your password still works as before.

You can add several passkeys, for example one for your computer and one for your phone. If you have sold or lost a device, click on the bin next to its passkey and confirm with **Remove passkey**. It then no longer opens your account.

## If you can't get in any more

- **You have forgotten your password:** on the sign-in page, click on **Forgot your password?**, enter your email address and click on **Email password reset link**. The link in the email works for 60 minutes. Once you have chosen a new password, you are signed out on all your devices and sign in again with it. If you use two-factor authentication, you still need the code for that.
- **You don't have your phone:** enter your password as usual. When Nera Pro asks for the code, click on **login using a recovery code** and enter one of your recovery codes. A passkey on another device works too.
- **You don't have your recovery codes either:** maybe you are still signed in somewhere, for example on your computer at work. There you can switch off the code under **Security** with **Disable 2FA**, and you only need your password for it. Don't reset your password before that, because it would sign you out there as well.

If none of this helps, write to the email address you find under **Legal notice** at the bottom of every page of Nera Pro.

## Delete your account

You can't undo this, so take a moment first to see what happens to your teams. It depends on who else is in them:

- **A team you are alone in** is deleted together with its sites in Nera Pro.
- **A team of yours with other people in it** goes to the member who has been in it the longest. This person becomes its owner, and the team keeps its sites and its plan. Nera Pro doesn't tell them, so it is best to let them know.
- **A team somebody else has invited you to** simply goes on without you.

Whatever you have only saved and not published is deleted in every team.

**Your websites stay online.** Their pages and files are in your account at GitHub or GitLab, and Nera Pro deletes nothing there. If you create a new account later, you can [connect them](/setup/connect-a-site.html) again. A website on Netlify stays online as well, but Nera Pro no longer has access to Netlify: a change only goes online again once the new owner has signed in there.

### If you have a paid plan

- **You are alone in the team:** the plan ends at once, even if the month isn't over yet, and no further invoice comes. If you want to use the rest of the month, wait with deleting. An invoice you have already received still has to be paid.
- **There are others in the team:** the subscription goes on, and the next invoice goes to the new owner's email address. The name and address on it stay yours, though, until the new owner [corrects them](/account/plan-and-billing.html). So tell them about it, and pass on an invoice that hasn't been paid yet, because only you have received it. If nobody wants to go on paying for the plan, [cancel it](/account/plan-and-billing.html) before you delete your account.

### Delete it

1. Publish what you have only saved, if it is still needed.
2. Click on your initials at the top right and on **Settings**. At the bottom of the **Profile** tab, click on **Delete account**.
3. Enter your password and click on **Delete account** once more.

You are signed out, and your account is gone. If nobody else works on your websites with Nera Pro, you can then also remove its access: at GitHub, uninstall the app **Nera Pro** in the settings of your account, and at GitLab, revoke the token you created for Nera Pro.

## Good to know

- **Is a passkey better than a code?** It is more convenient, and it works only on the real Nera Pro, not on a copy of it. But as your password still works next to it, it is worth having both.
- **Can I only leave a team instead?** Yes, if somebody else has invited you to it. How that works is described in [Invite your team](/account/invite-your-team.html).
- **Can others in my team see whether I use a code?** No, and you can't see it from them either. So ask the people you invite to secure their accounts, too.
