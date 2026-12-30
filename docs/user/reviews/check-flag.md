---
title: Items marked Check
sidebar_position: 2
---

# Items marked Check

Some review items have an orange **Check** badge. It means there is something you should look at before you decide. Hold your pointer over the badge, or expand the item, to read the warning under **Things to consider**.

To see only these items, turn on **Needs a closer look**.

## Warnings

| Warning | What it means | Usually |
|---|---|---|
| **This person has left** | Their account is disabled or has expired. | Revoke. |
| **No longer meets the rules for this access** | Their job, department or similar has changed, and the access is normally limited to people who match. | Revoke, unless there's a clear reason. |
| **Separation-of-duties conflict with…** | They hold two kinds of access that are normally kept apart. | Check that an exception was approved and still applies. If there's no end date, keep it only after an end date is set. |
| **Added outside this app** | Nobody requested or approved it in Access Self-Service. | Revoke unless you know why they have it. |
| **Has this through nested group…** | They get the access through another team's group. **Revoke** is turned off for this item. | Keep it, or ask an administrator to fix it. See [AD drift](../../admin/ad-drift.md). |
| **No birthright rule gives them this any more** | They got it automatically, but their job or the rule has changed. | Revoke, unless they still need it. |
| **Birthright rule … also gives them this** | Revoking wouldn't work, because the rule would give it straight back. **Revoke** is turned off for this item. | Keep it, or ask an administrator to exclude the person from the rule. |
| **Assigned with an override** | An administrator gave it and skipped a check. | Check the reason. |
| **Not reviewed last time** | The last review ran out of time and kept it automatically. | Decide carefully this time. |

## Notes

Grey notes give background and need no action:

- **Temporary account**: the person's account has an end date.
- **Ends by itself in *N* days**: the access ends soon anyway.
- **Held for over a year and never reviewed**
