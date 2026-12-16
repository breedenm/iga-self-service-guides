---
title: AD drift
sidebar_position: 9
---

# AD drift

**Drift** is a difference between Active Directory and the app's records. It happens when someone changes a group membership directly in AD, bypassing requests and approvals. Every directory sync checks for it.

You need **Read directory** to see drift. To resolve it, you need **Manage user access**, or **Manage IGA roles** for IGA roles. The number next to **AD drift** in the sidebar shows open findings.

![The AD drift page](/img/admin/drift.png)

## The page

- **Open**: how many findings, split by type.
- **Critical access affected**: resolve these first.
- **Last checked**: the last sync, and who or what ran it. With **Manage AD connection**, select **Run delta sync** to check now.

## The three kinds of finding

### Added outside the IGA

Someone is a member of an entitlement's AD group, but the app has no record of it. Nobody requested or approved it.

- **Adopt**: keep the membership and manage it in the app from now on. It then appears in reviews, expiry and leaver handling. Time-limited entitlements get their maximum duration as an end date.
- **Remove from AD**: take the person out of the group. If they need it, they can request it.

Until it's resolved, this membership is included in access reviews, so the application's owners can revoke it too.

### Through a nested group

Someone gets an entitlement because a group they're in is **nested** inside the entitlement's AD group. AD gives a group's access to members of every group nested inside it. Nobody requested or approved it, and the app can't remove it, because the app only adds and removes direct members.

- **Adopt**: give the person a direct, managed membership. The nested group stays. Remove the nesting too if nobody else should get access that way.
- **Remove nesting**: take the nested group out of the entitlement's group. Everyone who gets the access only that way loses it. The dialog lists them.

In access reviews, these items show "via" and the group name. Reviewers can keep them, but **Revoke** is turned off.

### Removed outside the IGA

The app has a record that someone holds an entitlement, but their direct AD membership is gone.

- **Restore**: add the person back to the group, as the app's record says.
- **Accept removal**: agree with the removal and close the record.

## Resolve a finding

1. Select the action on the finding's row.
2. Read the dialog. Check the **Checks** column: if adopting would break an eligibility rule or SoD policy, the dialog says *This access wouldn't be approved today*. To go ahead, tick **I understand; adopt it anyway (recorded as an override)**.
3. Write a **Justification**.
4. Confirm.

**What happens next:** the finding moves to **Recently resolved**, with the outcome, who did it and the note. Everything is recorded in the audit log (`drift.*`). AD connection administrators get an email about new drift, at most once a day.

## Good to know

- **Birthright groups don't produce drift.** Their rules correct direct changes at the next sync.
- **Changes put back by hand** in AD close their finding at the next sync.
- **Nested groups are always expanded, as AD does.** Membership through nesting, at any depth, counts everywhere access is decided: permissions, approvers, reviewers, eligibility, SoD and what someone holds.
- When the app removes someone who still holds the access through a nested group, the audit entry says the access is **still held**, and the next sync reports it here.
- You can't adopt access for a leaver.
