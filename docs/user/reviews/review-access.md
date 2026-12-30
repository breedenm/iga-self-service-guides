---
title: Review who has access
sidebar_position: 1
---

# Review who has access

People change jobs, but their access often stays. In an **access review**, the people who own an application confirm that everyone who has access still needs it.

You review access if you own an application, or help look after one as a *delegate*. Managers also review their team's access when someone changes job. See [Mover reviews](mover-reviews.md).

![The Access reviews page](/img/user/reviews.png)

## Open a review

1. In the sidebar, select **Access reviews**. The number next to it shows how many items are waiting for you.
2. Select a review card at the top of the page. Each card shows the application, the due date and a progress bar.

The review's header shows:

- how many items are decided, and who the reviewers are
- the due date, or how many days are left. It turns orange 3 days before and red when it's overdue.
- **Recurring** if it runs on a schedule
- **Critical-risk access only** if it only covers the highest-risk access
- ***N* waiting for you**

## Decide each item

Each row is one person and one piece of access.

1. Select **Mine** to see only the items you can decide.
2. Select the arrow at the start of a row to see the details:
   - **How they got it**, and who approved it
   - **Reason given**
   - **Since** and **Ends**
   - **Last review**
   - **Things to consider**: warnings and notes. See [Items marked Check](check-flag.md).

   ![A review item with its details open](/img/user/review-item.png)
3. Choose:
   - **Keep** if the person's current job needs it.
   - **Revoke** if it doesn't, or if you can't tell why they have it. Write a **Reason**, then select **Mark for revocation**. For High and Critical risk access the button is **Revoke now**, because the access is removed straight away.

You can change your mind until the review is completed. Select the other button. The exception is High and Critical risk access that you revoked: it's already gone, so the person has to request it again.

:::tip Not sure?
Ask the person's manager. If you revoke something someone needs, they can request it again.
:::

## Your own access

You never review your own access. Your items show **Your own access**, and go to the other owners or delegates. If there is nobody else, they go to the IGA Global Administrators.

## The Reviewer column

| Label | Who decides |
|---|---|
| **Owners & delegates** | Any owner or delegate of the application. |
| **Self-review rerouted** | The person is an owner or delegate themselves, so the *other* owners and delegates decide. |
| **Escalated** | Nobody else is left to review, so the IGA Global Administrators decide. |
| **Reassigned** | A review manager chose a specific reviewer. |
| **Manager** | A mover review: the person's manager decides. |
| **Overdue: IAM** | The due date passed, so IAM decides. See [Deadlines](deadlines.md). |

## Reviews of automatic-access rules

Some access is given automatically by a rule, so it isn't in the review of your application. Instead, you review the rule, about once a year. High-risk access is reviewed every 6 months, in a review marked **High-risk access only**. These reviews are called **Birthright rule review**.

Each row is one rule and the access it gives to one application. If a rule gives access to several applications, each application's owners review their own part. You see only the rows for applications you own or help look after.

![A birthright rule review with one rule open](/img/user/rule-review.png)

1. In the sidebar, select **Access reviews**.
2. Select the **Birthright rule review** card, then **Mine**.
3. Select the arrow at the start of a row to see the whole rule:
   - **Who gets it**: the conditions a person must match
   - **Access under review**, and anything else the rule gives
   - **When someone stops matching**: what happens to their access
   - **People who have it from this rule**. For more than 10 people, you see totals by department, employee type and job title. Select a total to list those people, or select **See all** to search or export the full list. If people were added since the last review, select **new since the last review** to see only them.
   - **If it's taken out of the rule**: how many people would lose the access, and when
4. Choose:
   - **Keep** if everyone who matches should still get this access.
   - **Request change** if some people should get it, but the rule isn't right. For example, contractors should be left out. Describe **What should change** in at least 10 characters, then select **Send to IAM**.
   - **Request removal** if nobody should get it from this rule. Write a **Reason** of at least 10 characters, then select **Send to IAM**.

**What happens next:** after a request, nothing changes yet. The row shows **Change requested** or **Removal requested**, and **Waiting for IAM**. You get an email when the IAM team has decided.

- **Changed:** the IAM team edited the rule. The row comes back to you, marked **Confirm the change**, and shows what changed. Choose **Keep** if the rule is right now, or send another request.
- **Approved:** the rule stops giving this access, and people lose it as the row described. The rule stays on, along with anything else it gives.
- **Rejected:** nothing changes. The row shows the reason.

You can change your decision until the IAM team decides.

:::tip Don't choose Keep if the rule is wrong
**Keep** records that you agree with the rule as it is. If the wrong people match, or one person should be left out, choose **Request change**.
:::

## Filters

- **Mine**: undecided items you can decide.
- **Open**: all undecided items.
- **All**: every item, including decided ones.
- **Needs a closer look**: only items with a warning. This switch only appears when there are any.

## Finish the review

When every item is decided, an application owner selects **Complete & apply**. For a **Birthright rule review**, the IAM team does this.

**What happens next:** revoked access that wasn't already removed is removed now. Each person sees what was removed, and your reason, on their [My access](../my-access.md) page, and they get an email. Kept access shows as **Confirmed** with the date.

:::warning Don't include patient information
Reasons are kept in the audit log and shown to the person. Never include patient information.
:::
