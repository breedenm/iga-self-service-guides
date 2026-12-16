---
title: Break-glass accounts
sidebar_position: 3
---

# Break-glass accounts

A **break-glass account** is an emergency account for when single sign-on isn't working, for example during an Entra ID outage, or after a sign-in setting is changed by mistake. It exists only in Access Self-Service. It's not an AD account.

You can have up to **5** break-glass accounts.

## What makes an account ready

Each account has:

- a **username**
- a **password** of at least 16 characters
- an **authenticator app** that gives one-time codes (TOTP)
- a **custodian**: the AD user who holds its credentials

An account isn't ready until its authenticator is set up and it has a custodian.

## Add an account

1. On **Sign-in**, under **Break-glass accounts**, select **Add break-glass account**.
2. Fill in:
   - **Name**, such as *Emergency admin 1*.
   - **Username**: lowercase. Avoid obvious names like *admin* or *breakglass*: they're flagged.
   - **Custodian**: the person who will hold the credentials.
   - **Password** and **Confirm password**: a long, random passphrase. Store it in a safe. Common or breached-looking passwords, and passwords that contain the username or the organization's name, are refused.
   - **IGA roles**: usually Global Administrator.
3. Select **Create and set up authenticator**.
4. Scan the code, or copy the setup key, into an authenticator app.
5. Enter the **Code from the app** and select **Confirm**. Or select **Finish later**, and use **Enroll** on the account's row when you're ready.

You may be asked to [confirm it's you](../basics/step-up.md).

## Manage an account

Select **…** on the account's row:

- **Change password**
- **Reset authenticator**
- **Change roles**
- **Change custodian**: when the custodian changes, also change the password and reset the authenticator.
- **Unlock**, after failed attempts
- **Disable** or **Enable**
- **Delete**

## Guardrails

- **Two ready accounts, counted by custodian.** Single sign-on can't be turned on unless at least two accounts are ready, held by two different custodians. Two accounts held by one person count once. An account can't be disabled or deleted if that would leave fewer than two.
- **Each authenticator code works once.**
- **Failed attempts slow sign-in down.** After 5 wrong attempts, sign-in is delayed for 30 seconds, doubling each time up to 15 minutes. The sign-in page gives the same "incorrect" answer during a delay, so it never reveals whether an account exists.
- **Break-glass sessions are limited.** Whatever roles the account has, a session can only use **Manage sign-in** and read-only permissions. It can fix sign-in settings, approve another custodian's sign-in change, and view everything, but it can't change access, roles or configuration. A break-glass session can't add or change break-glass accounts.

Make urgent access changes directly in AD instead. [AD drift](../ad-drift.md) records them.

## Signing in with a break-glass account

1. On the sign-in page, select **Emergency access (break-glass)**.
2. Enter the **Username**, **Password** and **Authenticator code**.
3. Select **Sign in**.

**What happens next:** the **Sign-in** page opens. A red **Emergency access session** banner stays on every page. All Global Administrators and the security mailbox get an email.

## Every use must be explained

Global Administrators see an alert, and a count next to **Sign-in**, until someone explains the sign-in.

1. On **Sign-in**, under **Break-glass use**, select **Explain**.
2. Under **Why was the account used?**, describe the outage or the scheduled test, with a ticket number.
3. Select **Save**.

The person who explains it must not be the account's custodian.

:::tip Test the accounts
Sign in with each account at least twice a year to prove it works. The [approval authority review](../review-schedule/authority-and-birthright.md) flags accounts that haven't been used for over six months.
:::
