---
title: For application owners
sidebar_position: 7
---

# For application owners

If you own an application, or help look after one as a *delegate*, you have a few extra jobs:

- approve requests for your application. See [Approve or reject a request](approvals/approve-a-request.md).
- review who has access to it. See [Review who has access](reviews/review-access.md).
- confirm the rules that give access to your application automatically. See [Confirm automatic-access rules](#confirm-automatic-access-rules).
- keep an eye on it from its own page.

Your **Home** page shows a badge such as **Owner: Finance ERP** or **Delegate: Finance ERP**.

## Your application's page

Each application you own or help look after has its own link in the sidebar, under **Approver**. Select it to open the application's page.

![An application's page](/img/user/app-page.png)

The top of the page shows:

- **Entitlements**: how many pieces of access the application has, and how many are high or critical risk
- **Assignments**: how many people have access
- **Pending requests** and **Active reviews**. Select either one to jump to it.
- **Reviewers**: how many owners and delegates there are
- **SoD policies**: how many combination rules involve this application

Tabs:

| Tab | What it shows |
|---|---|
| **Entitlements** | Each piece of access, its risk, its approval steps and how many people have it. Select a name for more detail, including who has it. |
| **Owners & delegates** | Everyone who can approve and review for this application. |
| **Requests** | Every request for this application. |
| **Reviews** | Past and current access reviews, and the review schedule. |
| **Activity** | Recent changes to the application and its access. |

Only administrators can change the application's settings, such as its approval steps or who qualifies for its access. To see how one piece of access is set up, select its name and open the **Configuration** tab. Contact your IAM team to change it.

:::warning Make sure you're not the only reviewer
If you're the only owner or delegate, the page shows a warning. Nobody reviews their own access, so your own items go to the IGA Global Administrators. Ask an administrator to add a delegate.
:::

## Start a review yourself

Reviews usually start on a schedule. You can also start one.

1. In the sidebar, select **Access reviews**.
2. Select **Launch review**.
3. Choose the **Application**. A **Name** is filled in for you.
4. Set **Due in (days)**: between 7 and 60. If the application already has an open review, complete that one first.
5. Select **Launch**.

**What happens next:** the review starts at once. The reviewers get an email. It includes everyone who has access to the application, except automatic access that a rule still gives them. The next scheduled review is counted from this one.

## Confirm automatic-access rules

Some access is given automatically, for example to everyone in a department. About once a year, you confirm that each of these rules for your application is still right. The review is called **Birthright rule review**. See [Reviews of automatic-access rules](reviews/review-access.md#reviews-of-automatic-access-rules).

You can keep the access in the rule, or ask the IAM team to change the rule or take the access out. If they change the rule, you confirm that it's right now. You also get an email whenever a rule starts to give your application's access to more people. High-risk access is checked every 6 months. You can't change a rule yourself, or who qualifies for access. Contact your IAM team for that.

## The Audit log

Application owners can open the **Audit log**, under **Governance** in the sidebar. It lists the changes to the applications you own, and your own actions: who did what, when and why. You don't see other applications' entries. To see the full log, ask your IAM team. See [Audit log and exports](../admin/audit-log.md).
