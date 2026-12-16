---
title: Run reviews
sidebar_position: 4
---

# Run reviews

Reviewers decide items as described in [Review who has access](../../user/reviews/review-access.md). This page covers what review managers can do as well. You need **Manage access reviews** unless it says otherwise.

## Launch a review by hand

1. In the sidebar, select **Access reviews**.
2. Select **Launch review**.
3. Choose the **Application**, check the **Name**, and set **Due in (days)**: 1 to 90.
4. Select **Launch**.

Application owners can launch reviews for their own applications too. You can also select **Launch now** on the [Review schedule](schedules.md).

## Who reviews each item

Every item is routed to someone who isn't the person being reviewed, so every review can be completed:

1. normally, the application's **owner group and delegates**
2. if the person is one of those reviewers, the **other** owners and delegates (*Self-review rerouted*)
3. if nobody else is left, the **IGA Global Administrators** (*Escalated*). An orange message counts these items.

## Reassign an item

You can give one undecided item to a specific reviewer, for example someone who knows the team.

1. On the item's row, select the **Reassign reviewer** icon.
2. Choose the **New reviewer**. The person being reviewed can't be chosen.
3. Write a **Justification**.
4. Select **Reassign**.

**What happens next:** only the chosen reviewer can decide the item. It shows **Reassigned**, and the change is recorded in the audit log.

## Complete a review

When every item is decided, select **Complete & apply**. Application owners can complete reviews of their own applications.

**What happens next:** revoked access is removed from AD at once. Each person can see what was removed, and why, on **My access**. Mover reviews complete themselves when the last item is decided.

## Access held through a nested group

Some items show "via" and a group name. The person holds the access because a group they're in is nested inside the entitlement's group. **Revoke** is turned off for these items, because removing a direct membership wouldn't change anything. Keep them, or resolve the finding under [AD drift](../ad-drift.md).
