---
title: Write scope and protected groups
sidebar_position: 4
---

# Write scope and protected groups

The app reads a lot of AD, but should only ever change a small, known set of groups. Two controls make sure of that.

## Write scope

On the **Scope & write access** tab, **Write scope (OUs)** lists the OUs whose groups the app may change. Everything else is read-only.

- The entitlement editor won't map a group outside the scope.
- Saving is blocked if the new scope would leave out a group the app already manages. The tab shows a red count, and the message lists the groups.
- When every managed group is inside the scope, the tab says so.

:::tip
Put the groups the app manages in their own OU, and give the service account rights only there.
:::

## Protected groups

Some groups must never be written, whatever the write scope says. Adding someone to them would give administrator power over the domain or other systems. The app never maps them to an entitlement or adds members to them. Neither does it touch any group **nested into** one, because adding someone to that group would also make them a member of the protected group.

A group is protected when:

1. **It's a built-in privileged group**, recognized by its *well-known SID*: a fixed security identifier, so renaming the group doesn't matter. For example, Domain Admins (RID 512) and Administrators (`S-1-5-32-544`). DnsAdmins has no fixed SID, so it's matched by name.
2. **AD protects it** through *AdminSDHolder*: the group has `adminCount=1`. This also catches groups whose members were once privileged.
3. **An administrator added it to the protected-groups list.** Use this for groups that are privileged in other ways, such as:
   - Exchange administrative groups
   - groups given rights by Group Policy
   - synced groups that hold Azure roles, or access to privileged cloud apps
   - Conditional Access **MFA-exclusion** groups

Where protected groups are enforced:

- the entitlement editor won't map them
- birthright rules skip them, and list the skip as an exception
- the connector refuses to add members

## Manage the protected-groups list

On the **AD connection** page, find the **Protected groups** card, below the tabs. It lists the built-in and AD-protected groups it found, and the groups on the list.

### Add a group

1. Enter the **Group DN**, starting with `CN=`, and **Why it's protected** (at least 10 characters).
2. Select **Protect**.

It applies at once.

### Remove a group

1. Select **Remove** on its row.
2. Write a justification and submit it for approval.

Removing a group needs a second administrator, under [Pending changes](../basics/pending-changes.md), because the app could then write to it. Saving the connection settings can't drop entries.

## The connection test warns you

If a protected group sits inside the write scope, the connection test shows a **warning**. The app won't write it, but it shouldn't sit where the service account has rights. It's a warning, not a failure, so syncs and leaver processing keep running.
