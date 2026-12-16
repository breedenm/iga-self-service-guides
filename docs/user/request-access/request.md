---
title: Request access for yourself
sidebar_position: 2
---

# Request access for yourself

1. On **Request access**, find the item you need. See [Find what you need](find.md).
2. Select **Request** on its card.
3. Read the description to check it's the right access.
4. In **Business justification**, explain why you need it. Write at least 10 characters.
5. Optional: choose an **Access end date** if you only need it for a while.
   - If the item is temporary, the end date is required and can't be later than its maximum.
   - If you leave it empty, the access has no end date. It's still checked in regular [access reviews](../reviews/review-access.md).
6. Under **Approval workflow**, check who will approve it.
7. Select **Submit request**.

![Requesting access](/img/user/request-modal.png)

:::warning Don't include patient information
Justifications and comments are kept in the audit log. Never include patient information.
:::

## Who approves

Each item has its own approval steps. Usually they are:

1. **Manager approval**: your manager.
2. **Application owner approval**: the people who own the application, or their helpers (*delegates*).

Some items have other steps, such as approval by a specific team, or by **IAM** (the team that runs Access Self-Service). If the item needs an SoD exception, an **SoD exception** step is added.

You can never approve your own request. No one can approve two steps of the same request.

**What happens next:** you see *Request submitted*. Your request appears in [My requests](../my-requests.md) with the status **Pending**. Each approver is notified in turn. When the last step is approved, you get the access automatically, and you get an email. If anyone rejects it, the request stops and you see their comment.
