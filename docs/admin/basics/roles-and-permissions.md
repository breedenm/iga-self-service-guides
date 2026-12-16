---
title: Roles and permissions
sidebar_position: 1
---

# Roles and permissions

Everyone can use self-service without any role: request access for themselves and their direct reports, approve where they're an approver, and review applications they own. Administrators need an **IGA role**.

## IGA roles

An IGA role is an entitlement of the *IGA Self-Service* application. Like every entitlement, it's backed by an AD group. Each role carries a set of **permissions**.

| Role | What it can do |
|---|---|
| **Global Administrator** | Everything: configuration, AD connection, branding, sign-in, email, directory and access, roles, reviews and the audit log. This role is locked: it can't be deleted, remapped, or have its permissions changed. |
| **Access Administrator** | Assign and remove access directly, change end dates, set out of office for anyone, view all requests, request for anyone, read the audit log. No configuration or role changes. |
| **Helpdesk** | Read the directory, view all requests, and request access for anyone. Can't assign access directly: requests still go through approval. |
| **Global Reader** | Read-only access to everything an auditor needs: directory, configuration, AD connection, requests, reviews and the audit log. |

See [Permissions by role](../../reference/permissions.md) for the full table.

Global Administrators can create custom roles with any set of permissions. See [IGA roles](../entitlements/iga-roles.md).

## Permissions

| Permission | Lets you |
|---|---|
| **Read directory** | View all users, their attributes, access, roles and activity. |
| **Manage user access** | Assign or remove business entitlements, and change end dates. |
| **Manage IGA roles** | Give or remove IGA roles and approver responsibilities. |
| **Manage out-of-office delegations** | Set or cancel out of office for anyone. |
| **Read configuration** | View applications, entitlements, birthright rules and SoD policies. |
| **Edit configuration** | Create and change them. |
| **Read AD connection** | View the AD connection settings, tests and sync history. |
| **Manage AD connection** | Change the AD connection, test it and run syncs. Highly privileged: it controls which AD groups the app can change. |
| **Manage branding** | Change the name, logo, colors and appearance settings. |
| **Manage email** | Set up email and choose which notifications are sent. |
| **Manage sign-in** | Set up single sign-on and break-glass accounts. Highly privileged. |
| **View all requests** | See every request. |
| **Request on behalf of anyone** | Request access for any user. Approvals still apply. |
| **View all access reviews** | See every review and its decisions. |
| **Manage access reviews** | Launch, complete and reassign reviews, and set the review schedule. |
| **Read audit log** | View and export the audit log. |

Permissions that change things include the matching read permission. For example, **Edit configuration** includes **Read configuration**.

:::note Why the AD connection has its own permissions
Editing the catalog doesn't let someone change which AD groups the app can write to, or its service account. You can create a role that manages only the AD connection.
:::

## Approver responsibilities

These aren't IGA roles, but they give approval authority:

- **Application owner**: membership of an application's owner group. Approves and reviews that application's access.
- **Delegate**: named on an application. Helps the owners approve and review.
- **Approver group**: a group used in an approval step, or as the exception approvers of an SoD policy.

You manage them on a person's page in the Directory. See [Roles and approver responsibilities](../directory/roles-and-approvers.md).

## How someone gets a role

Like any other entitlement:

- they **request** it, and it's approved by their manager, the IGA Self-Service owners and IAM, or
- an administrator with **Manage IGA roles** **assigns** it. This always becomes a request for the role's approvers. See [Guardrails](guardrails.md).

Roles are SoD-checked, time-bound if needed, reviewed and audited. For example, an *Auditor independence* SoD policy stops a Global Reader from also holding an admin role.
