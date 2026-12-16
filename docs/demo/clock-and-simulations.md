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
