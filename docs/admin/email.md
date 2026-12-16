---
title: Email
sidebar_position: 12
---

# Email

The **Email** page sets how Access Self-Service sends notifications, which ones it sends, and shows everything it has sent. You need **Manage email**.

![The Email page](/img/admin/email.png)

## Choose how email is sent

On the **Settings** tab, under **Sending**:

1. Choose the transport:
   - **Microsoft Graph (recommended)**: sends with Graph `sendMail` from one shared mailbox. The app registration has the `Mail.Send` application permission, limited to that mailbox, and signs in with a certificate. Enter the **Application (client) ID** and **Certificate thumbprint**.
   - **SMTP relay**: enter the **Relay host** and **Port**, usually 587 with STARTTLS. **Username** and **Password** are optional. The password is stored on the server only.
2. Fill in:
   - **Sender name** and **Sender address**
   - **Reply-to (optional)**: where replies go, for example the IAM team mailbox
   - **App link address**: every link in every email starts with this. It must use `https://`.
   - **Security mailbox**: also gets break-glass sign-in alerts, for example the security operations team
3. Turn on **Email on**.
4. Select **Save**.
5. Select **Send me a test email** to check it works.

## Choose which emails are sent

Under **What sends email**, turn each kind of email on or off. They're grouped into **Requests**, **Access**, **Reviews**, **Administration** and **Security**. Each one shows who receives it. See [Email notifications](../reference/email-notifications.md) for the full list.

- **Break-glass sign-in** alerts are **Always on**.
- Emails that are turned off are still recorded on **Sent email** as **Not sent**, so you can see what would have gone out.
- Approvers can choose a **daily summary** instead of one email per request, on their **Approvals** page.

## Safeguards

- Emails contain a link to the item, **never approve or reject buttons**. Approving from email invites phishing.
- Emails contain no patient information, and no access details beyond the name of the access.
- Every email ends with a reminder that the app never asks anyone to approve by replying or clicking a button.
- Every email sent is recorded in the audit log (`email.sent`).

### Changes that need a second administrator

These could turn notifications into convincing phishing, or silence security alerts, so they go to [Pending changes](basics/pending-changes.md):

- changing the sender address, the reply-to, or the app link address
- changing how email is sent, the app registration, or the SMTP relay
- changing or removing the security mailbox
- turning email off

Setting a value for the first time saves at once.

## Sent email

The **Sent email** tab lists every message: when, who to, the subject, the kind and the status. Select one to read it. Filter with **All kinds**, or turn on **Only email to me**.

| Status | Meaning |
|---|---|
| **Sent** | Handed to the mail service. |
| **Not sent** | Email, or this kind of email, was turned off. |
| **Waiting for summary** | The approver chose a daily summary. It goes out in the next one. |
| **In a summary** | Included in a daily summary email. |

:::note In the demo
The demo doesn't really send email. Every message is shown under **Sent email**.
:::
