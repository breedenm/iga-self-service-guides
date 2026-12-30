---
title: Permissions by role
sidebar_position: 2
---

# Permissions by role

These are the roles in the demo. Global Administrators can create others. ✓ means the role has the permission, either directly or because a write permission includes it.

| Permission | Global Administrator | Access Administrator | Helpdesk | Global Reader |
|---|:-:|:-:|:-:|:-:|
| **Read directory** | ✓ | ✓ | ✓ | ✓ |
| **Manage user access** | ✓ | ✓ | | |
| **Manage IGA roles** | ✓ | | | |
| **Manage out-of-office delegations** | ✓ | ✓ | | |
| **Read configuration** | ✓ | | | ✓ |
| **Edit configuration** | ✓ | | | |
| **Read AD connection** | ✓ | | | ✓ |
| **Manage AD connection** | ✓ | | | |
| **Manage branding** | ✓ | | | |
| **Manage email** | ✓ | | | |
| **Manage sign-in** | ✓ | | | |
| **View all requests** | ✓ | ✓ | ✓ | ✓ |
| **Request on behalf of anyone** | ✓ | ✓ | ✓ | |
| **View all access reviews** | ✓ | | | ✓ |
| **Manage access reviews** | ✓ | | | |
| **Read audit log** | ✓ | ✓ | | ✓ |

## What the permissions open

| Page | Needs |
|---|---|
| Directory, AD drift | **Read directory** |
| Applications, Entitlements, Birthright rules, SoD policies | **Read configuration** |
| Review schedule | **View all access reviews** |
| Leavers | **Read configuration** or **Read directory** |
| AD connection | **Read AD connection** |
| Pending changes | **Read configuration** or **Manage sign-in** |
| Sign-in | **Manage sign-in** |
| Email | **Manage email** |
| Branding | **Manage branding** |
| Audit log | **Read audit log**, or owning an application (only entries about that application) |

## Without any role

Everyone can:

- request access for themselves, and for their direct reports
- approve where they're an approver
- review applications they own or are a delegate for
- set their own out of office

## Break-glass sessions

Whatever roles a break-glass account has, its session can only use **Manage sign-in** and the read-only permissions.

## Disabled accounts

Disabled accounts have no permissions.
