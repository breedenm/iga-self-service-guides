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
   - **Revoke** if it doesn't, or if you can't tell why they have it. Write a **Reason**, then select **Mark for revocation**.

You can change your mind until the review is completed. Select the other button.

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

## Filters

- **Mine**: undecided items you can decide.
- **Open**: all undecided items.
- **All**: every item, including decided ones.
- **Needs a closer look**: only items with a warning. This switch only appears when there are any.

## Finish the review

When every item is decided, an application owner selects **Complete & apply**.

**What happens next:** revoked access is removed. Each person sees what was removed, and your reason, on their [My access](../my-access.md) page, and they get an email. Kept access shows as **Confirmed** with the date.

:::warning Don't include patient information
Reasons are kept in the audit log and shown to the person. Never include patient information.
:::
