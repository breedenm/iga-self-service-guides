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
| Birthright rules | Changing the safeguards. A rule change that [gives more people access](../birthright-rules.md#giving-more-people-access). A rule change or deletion that would remove access from more people than the [circuit-breaker limit](../birthright-rules.md#safeguards). An application owner's request to [change a rule](../review-schedule/authority-and-birthright.md#handle-a-change-request) or [remove access](../review-schedule/authority-and-birthright.md#decide-a-removal-request) from it. |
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
3. For a birthright rule, [check who it affects](#check-the-impact-of-a-birthright-change).
4. Select **Approve**, then confirm. Or select **Reject** and write a reason.

![Pending changes](/img/admin/pending-changes.png)

**What happens next:** an approved change is applied at once and recorded in the audit log as "approved by" you. The proposer gets an email either way.

### Check the impact of a birthright change

Changes to a birthright rule, deletions, and application owners' removal requests show who would be affected.

1. On the change, select **Show impact**. It's worked out from today's data, not from when the change was proposed.
2. Read each group:

| Label | Meaning |
|---|---|
| **Get access** | They get the access as soon as you approve. |
| **Lose access now** | They lose it as soon as you approve. |
| **Lose access later** | They lose it when the rule's grace period ends. |
| **Keep it, for review** | The rule no longer covers them, but they keep the access until an access review decides. |
| **Already have it** | Nothing changes for them today. The rule manages their access from now on. |
| **Match, but won't get it** | A check stops it, such as eligibility or separation of duties. The reason is shown. |

Up to 10 people are listed by name. Larger groups are broken down by department, employee type and job title. Select **See all** to search or export the full list.

![The impact of a birthright change](/img/admin/pending-impact.png)

To compare with the rule as it is now, select **Open the rule**.

If you see **The impact has changed since this was proposed**, people have joined, moved or left since then. Check that the change is still right before you approve it.

When you approve, the audit log records how many people were affected at that moment.

## Who can approve

- You need the permission for that area: **Edit configuration** for most changes, **Manage sign-in** for sign-in, **Manage IGA roles** for role grants, **Manage AD connection** for protected groups, and **Manage email** for email.
- The proposer can't approve their own change.
- Nobody who would gain from it can approve it: new delegates, members of a new owner, approval or exception group, or holders of a role that gains permissions.
- If a birthright rule change would give **you** access, another administrator who wouldn't get it must approve it. If there's nobody like that, for example because the rule covers all staff, you see **You would get this access too**. You can approve it, and the audit log records that you gain from it.

If you can't approve, hold your pointer over **Approve** to see why.

## Other rules

- Each item can have only one open change.
- If the item changed after the proposal, approval is refused. Propose it again.
- Undecided changes lapse after **7 days**. Requests from a birthright rule review don't lapse.
