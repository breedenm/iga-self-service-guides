---
title: Find users
sidebar_position: 1
---

# Find users

**Directory** lists everyone the app reads from AD, with their attributes, access and roles. You need **Read directory**. Opening a person's page is recorded in the audit log.

![The Directory](/img/admin/directory.png)

## Search and filter

1. In the sidebar, select **Directory**.
2. Type in **Search** to match any attribute: name, username, title, department and so on.
3. Narrow the list down further:
   - Pick values in the filters shown, such as department or location.
   - **Filter by**: add a filter for any other attribute.
   - **Quick filter**: choose a ready-made check. See below.
4. Select a column heading to sort by it. Select it again to reverse the order.

Select **Clear** to remove all filters.

### Quick filters

| Quick filter | Shows |
|---|---|
| **Holds an IGA admin role** | Everyone with an administrator role. |
| **Has approver responsibilities** | Application owners, delegates and approver group members. |
| **Holds SoD conflicts** | People who hold two entitlements that a policy keeps apart. |
| **Disabled accounts** | Accounts that are disabled in AD. |
| **Disabled but holds access** | Disabled accounts that still have access. These need attention. |
| **Stale (no logon > 90d)** | Accounts that haven't signed in to the network for over 90 days. |
| **Account expiring < 30d** | Accounts whose AD end date (`accountExpires`) is within 30 days. |

## Choose columns

1. Select **Columns**.
2. Tick the columns you want. Custom attributes are marked *(custom)*.

Your choice is saved for next time.

## Export

Select **Export CSV** to download the list as it's shown now, with your filters and columns. The export is recorded in the audit log.

**What happens next:** select a name to open the person's page. See [A user's page](user-page.md).
