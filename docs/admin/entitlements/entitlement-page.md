---
title: An entitlement's page
sidebar_position: 4
---

# An entitlement's page

Select any entitlement's name to open its page. It's the entitlement-side view of access: who holds it, how they got it, and how it's set up. It's the counterpart to [a user's page](../directory/user-page.md).

Configuration readers, directory readers, and the owners and delegates of its application can open it. Owners and delegates see it read-only.

![An entitlement's page](/img/admin/entitlement-page.png)

## Header

| Figure | Meaning |
|---|---|
| **Assignments** | How many people hold it, split by source. |
| **Eligible users** | How many people meet its eligibility rules. |
| **Pending requests** | Select to open the Requests tab. |
| **Expiring ≤ 30 days** | Holders whose access ends within 30 days. |
| **Disabled holders** | Holders whose account is disabled. |
| **SoD / eligibility issues** | Holders with a conflict or who no longer qualify. Select to filter to them. |

## Tabs

### Assignments

Everyone who holds the AD group, including through nested groups.

- Filter by source: **All**, **Request**, **Birthright**, **Admin**, **Imported**, **Nested** or **Needs attention**.
- Search by name, and **Export CSV**.
- Flags: **direct AD**, **nested group**, **SoD**, **Not eligible**, **Override** and **Removal** *date*.
- With **Manage user access**: **Assign to user**, change end dates, revoke, or exclude someone from a birthright rule. See [Assign and remove access](../directory/assign-and-revoke.md).

### Requests

Every request for this entitlement.

### Configuration

The approval chain, eligibility rules, birthright rules and SoD policies that use it. Select a rule's name to open [its page](../birthright-rules.md#a-rules-page). For IGA roles, also the permissions.

### Activity

Audit log entries for this entitlement.
