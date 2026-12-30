---
title: Audit log and exports
sidebar_position: 14
---

# Audit log and exports

The **Audit log** records every change in Access Self-Service: who did it, when, to what, and why. It's **append-only**: entries can't be changed or deleted.

You need **Read audit log** to see every entry. Application owners can open it too, but they see and export only entries about the applications they own, and their own actions. Entries about people, settings, sign-in or the AD connection aren't about one application, so owners don't see them.

![The Audit log](/img/admin/audit-log.png)

## Search the log

1. In the sidebar, under **Governance**, select **Audit log**.
2. Type in **Search** to match the actor, action, target or details.
3. Choose a category in **All categories**, such as `request`, `review`, `config` or `leaver`.

The newest entries are at the top. The count shows how many entries match.

Each entry has:

| Column | Meaning |
|---|---|
| **Time** | When it happened. |
| **Actor** | Who did it, or *system* for automatic actions such as expiry. |
| **Action** | What happened, such as `request.approve`. See [Audit actions](../reference/audit-actions.md). |
| **Target** | What it happened to: a person, entitlement, request or setting. |
| **Details** | More information, including the justification. |

## Export

Select **Export CSV** to download the entries that match your search and category. The export itself is recorded in the audit log, with the filters you used.

## Other exports

These pages can also export to CSV. Every export is recorded:

- **Directory**: the user list, with your filters and columns
- an entitlement's **Assignments** tab
- a legal hold's **access snapshot**

## Activity tabs

Users, applications and entitlements each have an **Activity** tab: the audit log entries about that item. Without **Read audit log**, application owners and delegates see only entries about that application, and their own actions.

:::info In production
In production, the audit log is a tamper-evident, append-only table with a hash chain, forwarded to the organization's SIEM.
:::
