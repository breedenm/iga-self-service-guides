---
title: Approve or reject a request
sidebar_position: 1
---

# Approve or reject a request

You approve requests if you're a manager, an application owner or delegate, or a member of an approving team. The **Approvals** page lists the requests waiting for you. The number next to **Approvals** in the sidebar shows how many.

![The Approvals page](/img/user/approvals.png)

## Decide a request

1. In the sidebar, select **Approvals**.
2. On the **Awaiting my decision** tab, select a request.
3. Check it. See [Checks before you approve](#checks-before-you-approve).
4. Optional when approving: add a **Comment**.
5. Select **Approve** or **Reject**. You must write a comment to reject.

![Deciding a request](/img/user/request-detail.png)

**What happens next:**

- **Approve:** the request moves to its next step, and the next approvers are notified. If yours was the last step, the access is given straight away, and the requester is notified.
- **Reject:** the request stops. The requester and the person it's for see your comment.

## Checks before you approve

Ask yourself:

- **Is the reason clear?** Does the person's job need this access?
- **Is the end date right?** Temporary access is safer. Consider asking for an end date if the need is short-term.
- **Is there a warning?** Look for:
  - **Separation-of-duties exception required**: this person would hold two kinds of access that are normally kept apart. Approve only if there is a good reason and other controls are in place.
  - **Assigned by an administrator**: an administrator assigned this high-risk access and it needs your approval. If it says *overriding controls*, the list shows which checks were skipped.
  - **Renewal**: the person already has this access and wants to keep it for longer. Approving moves the end date.
- **Is the risk level High or Critical?** Take extra care.

The app checks the person still qualifies when you approve. If they no longer do, you can't approve.

## Rules that always apply

- You can't approve a request you made, or a request for yourself.
- You can't approve two steps of the same request. If you approved the manager step, someone else must approve the owner step.
- If nobody is left who can approve a step, it goes to **IAM**, the team that runs Access Self-Service.

## Other tabs

- **My decisions**: requests you've already approved or rejected.
- **Requests for my applications**: every request for applications you own or help look after. Administrators who can see all requests see **All requests** instead.

:::warning Don't include patient information
Comments are kept in the audit log. Never include patient information.
:::
