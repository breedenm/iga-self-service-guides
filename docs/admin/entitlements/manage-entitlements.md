---
title: Manage entitlements
sidebar_position: 1
---

# Manage entitlements

An **entitlement** is one piece of access that people can hold, such as *GL Inquiry (Read-only)*. Each one is backed by exactly one AD security group: membership of that group *is* the entitlement.

You need **Read configuration** to see entitlements, and **Edit configuration** to change them.

![Entitlements](/img/admin/entitlements.png)

## The list

1. In the sidebar, select **Entitlements**.
2. Filter by application with **All applications**.

Badges in the list:

- **IGA role · *N* perms**: an administrator role. See [IGA roles](iga-roles.md).
- **System**: the locked Global Administrator role.
- **Not requestable**: hidden from the catalog.
- **≤*N*d**: the maximum duration.

## Create or edit an entitlement

1. Select **New entitlement**, or the pencil icon on a row. An editor opens on the right.
2. Fill in the basics:
   - **Name**, **Application** and **Description**. The description is shown in the catalog, so write it for end users.
   - **AD security group**: the group that *is* this entitlement. Each group can back only one entitlement.
   - **Risk level**: **Low**, **Medium**, **High** or **Critical**. See below.
   - **Max duration (days)**: leave empty for no limit. If set, every request and assignment needs an end date within that many days.
   - **Requestable in catalog**: turn off for access that's only given by birthright rules or by administrators.
3. Set **When a holder leaves**. See [Leaver override](#leaver-override).
4. Set the **Approval workflow**. See [Approval chains](approval-chains.md).
5. Set the **Eligibility** rules. See [Eligibility](eligibility.md).
6. Select **Save entitlement**.

**What happens next:** the entitlement is saved and recorded in the audit log. If it's requestable, it appears in the catalog at once.

### Which groups you can choose

The editor won't let you choose a group that:

- is outside the AD connection's **write scope**, or
- is **protected**: a built-in privileged group, a group AD protects, a group on the protected-groups list, or a group nested inside one.

See [Write scope and protected groups](../ad-connection/write-scope.md).

## Risk levels

Risk drives how carefully access is handled:

| | Low / Medium | High / Critical |
|---|---|---|
| Direct assignment by an administrator | Given at once | Becomes a request for the approvers |
| Overdue review, final deadline (default) | Kept and flagged *not reviewed* | Removed |
| Leaver | Follows the leaver policy | Critical: always removed at once |
| Access reviews | Reviewed on the application's schedule | Critical: always reviewed, even if the application's reviews are off |
| [Birthright rules](../birthright-rules.md) | Allowed, reviewed yearly by default | High: reviewed every 6 months. Critical: not allowed |

**Lowering** an entitlement's risk, or **deleting** a High or Critical entitlement, needs a second administrator. See [Pending changes](../basics/pending-changes.md).

## Leaver override

**When a holder leaves** sets what happens to this entitlement when someone leaves:

- **Default**: follow the organization's [leaver policy](../leavers/leaver-policy.md). The label shows what that is.
- **Remove immediately**
- **Keep for a while**: keep it for 1 to 30 days, for example for a handover. The demo keeps *Finance Share (RW)* for 14 days.

Critical-risk entitlements and IGA roles are always removed immediately, whatever you choose. Birthright access follows its rules.

## Remove an entitlement from the catalog

1. Select the bin icon on the row.
2. Confirm.

**What happens next:** the entitlement is removed from the catalog. The AD group itself isn't deleted. Removing a High or Critical entitlement, or an IGA role, needs a second administrator.
