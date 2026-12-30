---
title: Pending changes (four-eyes)
sidebar_position: 3
---

# Pending changes (four-eyes)

Changes that could weaken a control, or hand out administrative power, aren't applied straight away. One administrator *proposes* them, and a second must approve. This is called the **four-eyes** principle.

## What needs a second administrator

| Area | Changes |
|---|---|
| IGA roles | Creating, editing or deleting an IGA role. |
| The IGA application | Changing its owner group or delegates, or making someone an owner or delegate of it from the Directory. |
| Entitlements | Lowering an entitlement's risk. Deleting a High or Critical entitlement. |
| Birthright rules | Changing the safeguards. A rule change or deletion that would remove access from more people than the [circuit-breaker limit](../birthright-rules.md#safeguards). An application owner's request to [change a rule](../review-schedule/authority-and-birthright.md#handle-a-change-request) or [remove access](../review-schedule/authority-and-birthright.md#decide-a-removal-request) from it. |
| SoD policies | Weakening a policy (block → exception, removing an entitlement, lowering severity, changing the exception approvers) or deleting one. |
| Sign-in | Changing the tenant ID, client ID or account matching. Turning MFA off. Loosening administrator session limits. Changing or clearing the administrators' authentication context. |
| AD connection | Removing a group from the protected-groups list. |
| Email | Changing the sender, the reply-to, the link address, how email is sent, or the security mailbox. Turning email off. |

Everything else saves at once. For example: descriptions, approval chains of ordinary entitlements, new SoD policies, and making a policy stricter.

## Propose a change

1. Make the change as usual and select **Save**.
2. If it needs a second administrator, a **Needs a second administrator** dialog explains why, and lists the change.
3. Write a **Justification**. A ticket number helps.
4. Select **Submit for approval**.

**What happens next:** you see *Sent for approval*. Nothing changes yet. Administrators who can approve it get an email, and **Pending changes** in the sidebar shows a count. You can **Withdraw** it while it's waiting.

## Approve or reject a change

1. In the sidebar, select **Pending changes**.
2. Read the change, the orange reason badges, and the proposer's **Reason**.
3. Select **Approve**, then confirm. Or select **Reject** and write a reason.

![Pending changes](/img/admin/pending-changes.png)

**What happens next:** an approved change is applied at once and recorded in the audit log as "approved by" you. The proposer gets an email either way.

## Who can approve

- You need the permission for that area: **Edit configuration** for most changes, **Manage sign-in** for sign-in, **Manage IGA roles** for role grants, **Manage AD connection** for protected groups, and **Manage email** for email.
- The proposer can't approve their own change.
- Nobody who would gain from it can approve it: new delegates, members of a new owner, approval or exception group, or holders of a role that gains permissions.

If you can't approve, hold your pointer over **Approve** to see why.

## Other rules

- Each item can have only one open change.
- If the item changed after the proposal, approval is refused. Propose it again.
- Undecided changes lapse after **7 days**. Requests from a birthright rule review don't lapse.
