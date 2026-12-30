---
title: The clock and simulations
sidebar_position: 3
---

# The clock and simulations

Many things in Access Self-Service happen over time, or because something changed in AD. The demo lets you make these happen at once.

## Move the date forward

The badge at the top of the page shows the simulated date.

1. Select **Demo** at the top of the page.
2. Under **Simulated clock**, choose **Advance 1 day**, **Advance 7 days** or **Advance 30 days**.

![The Demo menu, with the simulated date and Persona selector beside it](/img/demo/demo-menu.png)

**What happens next:** the app does everything that would have happened in that time. For example:

- Access that reaches its end date is removed.
- Reminder and deadline emails are sent.
- Scheduled access reviews start, and overdue reviews are escalated or closed.
- Out-of-office cover starts or ends.
- Grace periods for leavers and birthright removals run out.

Each move is recorded in the audit log as `demo.clock`.

:::tip
Try **Advance 7 days** right after you reset the demo. A contractor's VPN access reaches its end date and is removed.
:::

## Pretend a new account was created in AD

This is how a *joiner* (a new starter) arrives.

1. Sign in as **Avery Stone**, and open **Directory**.
2. Select **Simulate new AD account**.
3. Fill in the **Full name**, **Title** and the other details, such as **Department** and **Employee type**.
4. Select **Create in AD and sync**.

**What happens next:** the person's page opens. Birthright rules have given them any automatic access that matches their details. For example, a new Nursing employee gets the shared drive and Nursing Documentation.

## Pretend someone's details changed in AD

This is how *movers* (a job change) and *leavers* (an account disabled or expired) arrive.

1. Sign in as **Avery Stone**, open **Directory**, and open a person, such as **Emerson Cole**.
2. Select **Simulate AD change**.
3. Change their **Department**, **Title**, **Location**, **Employee type**, **Manager**, **Account expires** or custom attributes. To make them a leaver, turn **Account enabled** off.
4. Select **Apply in AD and sync**.

**What happens next:** the app reacts as it would to a real change. For example, moving Emerson to Clinical Informatics starts a 14-day grace period before Nursing Documentation is removed. Depending on the [mover policy](../admin/leavers/movers.md), their manager may also get a mover review.

## Try a birthright rule in Report only

1. Sign in as **Avery Stone**, open **Birthright rules**, and select **Finance – GL inquiry**. It has run for 3 of 7 days. Its report shows what making it active would do.
2. Select **Edit** and choose **Active**. The app won't let you save it yet. Close the editor.
3. In **Directory**, open **Sasha Burke**, select **Simulate AD change**, and move them to **Finance**. The rule's report now says it would grant them the access, but nothing changes.
4. Under **Demo**, choose **Advance 7 days**. Then make the rule **Active**. It gives more people access, so it goes to **Pending changes**. Switch to **Jordan Lee**, select **Show impact** to see who gets it, and approve it. Then switch back to Avery.
5. Set **IT employees – remote access** to **Off**. This removes access from more people than the circuit-breaker limit, so it goes to **Pending changes**. **Jordan Lee** can approve it.

## Review a birthright rule as an application owner

1. Sign in as **Avery Stone** and open **Review schedule**. Under **Approval authority and birthright rules**, select **Launch now** on the **Birthright rules** row. If it says **Running**, a review is already open.
2. Switch to **Skyler Reed**, who owns *Remote Access VPN*. Open **Access reviews** and the **Birthright rule review** card.
3. Select the arrow on *IT employees – remote access* to see the whole rule.
4. Select **Request removal**, write a reason, and select **Send to IAM**.
5. Switch back to **Avery**, open **Pending changes**, and select **Approve**.

**What happens next:** six people lose *Standard VPN*. The rule is still **Active**, and is marked **Grants nothing**.

To show **Request change** instead, use *Finance – department share* and ask to leave out contractors. As Avery, select **Open the rule**, add the criterion *Employee type is one of Employee*, and save. Go back to **Pending changes** and select **Mark as done**. Switch back to Skyler: the row says **Confirm the change**. Select **Keep**.

## Pretend someone changed a group directly in AD

This creates [AD drift](../admin/ad-drift.md).

1. Sign in as **Avery Stone**, and open **AD drift**.
2. Select **Simulate direct AD change**.
3. Choose an **Entitlement (AD group)** and a **User**.
4. Select **Change in AD and sync**.

**What happens next:** the change shows up as a new drift finding for you to resolve.

## Sign in with the simulated Microsoft window

When single sign-on is turned on under **Sign-in**, **Sign in with Microsoft** opens a window titled **Microsoft · Pick an account**, with a **Simulated** badge.

1. Choose an account from the demo Entra ID tenant. Cloud-only accounts are turned away, because they aren't in AD.
2. Choose how they prove it's them: **Password only**, **Authenticator app** or **Security key**. This shows how the app enforces MFA and the admin authentication context.

The same kind of window appears when the app asks an administrator to [confirm it's them](../admin/basics/step-up.md).

## Break-glass codes

On the sign-in page, under **Emergency access (break-glass)**, enter a break-glass username, then select **Demo: fill in the current code**. The demo fills in the authenticator code, so you don't need a real authenticator app.

## See the email that would have been sent

Sign in as **Avery Stone**, open **Email**, and select the **Sent email** tab. Every message the app would have sent is there, including ones that are turned off, marked **Not sent**.
