---
title: Leaver policy
sidebar_position: 1
---

# Leaver policy

A **leaver** is someone whose AD account is **disabled**, or has passed its **expiry date** (`accountExpires`). The **Leavers** page sets what happens to their access.

You need **Read configuration** or **Read directory** to see the page, and **Edit configuration** to change the policy.

![The Leavers page](/img/admin/leavers.png)

## Set the default policy

1. In the sidebar, select **Leavers**.
2. Under **Default policy**, choose:
   - **Remove immediately** (the default)
   - **Keep for a while**: keep access for 1 to 30 days, then remove it. Useful for handovers.
3. Select **Save**.

The default covers requested, assigned and imported access.

## Entitlement exceptions

Individual entitlements can override the default. See [Leaver override](../entitlements/manage-entitlements.md#leaver-override). The **Entitlement exceptions** table lists them. For example, the demo keeps *Finance Share (RW)* for 14 days.

## Rules that always apply

- **Critical-risk access and IGA roles are always removed immediately.** No override can keep them.
- **Birthright access is removed immediately**, by its rules.
- **Pending requests** for or by a leaver are cancelled. The reason is shown on the request.
- **Access can't be assigned to a leaver**, and requests for them can't be approved.
- **Returning accounts:** if the account is re-enabled during a hold period, the person keeps that access. Access that's already been removed isn't restored. It must be requested again.
- **Memberships added directly in AD**, with no record in the app, aren't covered. The sync reports them under [AD drift](../ad-drift.md).

Changes apply at the next directory sync after someone leaves. Each removal is recorded in the audit log.

## Leavers who still hold access

This table lists leavers whose access hasn't been removed yet: what they still hold, and why it's kept, such as a hold period. The Directory quick filter **Disabled but holds access** shows the same people.
