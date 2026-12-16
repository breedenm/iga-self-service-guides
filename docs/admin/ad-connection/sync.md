---
title: Test and sync
sidebar_position: 5
---

# Test and sync

## Test the connection

Select **Test connection** at the top of the **AD connection** page. You can test unsaved settings.

The test checks, step by step: DNS, the port, TLS, the bind (signing in as the service account), searches, the write scope and permissions. Each step shows how long it took and any details. Run a test after every change.

## Synchronization

On the **Synchronization** tab:

- **Sync every (minutes)**: 15 to 1,440.
- **Delta sync (uSNChanged)**: read only accounts that changed since the last sync, using AD's change counter. A full sync still runs nightly.

To run one now, select **Delta sync** or **Full sync**. Save your changes first.

## What a sync does

Every sync, manual or scheduled, drives joiner, mover and leaver processing:

- reads users and groups in scope
- applies [birthright rules](../birthright-rules.md) to joiners and movers
- starts [mover reviews](../leavers/movers.md)
- applies the [leaver policy](../leavers/leaver-policy.md) to disabled or expired accounts
- finds [AD drift](../ad-drift.md): memberships changed directly in AD, and access through nested groups

A *joiner* is a new account, a *mover* is an account whose attributes changed, and a *leaver* is an account that's disabled or past `accountExpires`.

## Sync history

The **Sync history** lists each run: delta or full, the result, and what it found. That includes users and groups read, managed memberships, memberships made directly in AD, people who hold an entitlement through a nested group, and disabled accounts that still hold access. Results are also recorded in the audit log.

There's no setting for nested groups: they're always expanded, as AD does.
