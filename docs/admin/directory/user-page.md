---
title: A user's page
sidebar_position: 2
---

# A user's page

A user's page shows everything about one person: who they are, what they hold, why, and what they've done.

![A user's page](/img/admin/user-page.png)

## The header

- The person's name, title, department and location.
- Badges for anything unusual, such as **Disabled**, **Stale**, **Account expires**, or **Out of office**.
- **This is you** on your own page. You can't change your own access.

Buttons, depending on your permissions:

| Button | Permission | See |
|---|---|---|
| **Request access for** *name* | **Request on behalf of anyone** | [Request access for someone on your team](../../user/request-access/on-behalf.md). Approvals still apply. |
| **Legal hold** | **Manage user access** | [Legal holds](../leavers/legal-holds.md) |
| **Set out of office** | **Manage out-of-office delegations** | [Set out of office for someone else](out-of-office-for-others.md) |

If you can view the person but not change their access, a grey message says the page is read-only.

## Attributes

The attributes are read from AD. Hold your pointer over an attribute to see which AD attribute it comes from. They include:

- identity and contact: username, employee ID, title, email, phone
- organization: department, division, company, cost center, employee type, manager and direct reports
- location: office, city, state
- dates: hire date, last logon, account expiry
- any [custom attributes](../ad-connection/custom-attributes.md) your organization has added

## Warnings

- **Holds conflicting access (SoD violation)**: the person holds two entitlements that a separation-of-duties policy keeps apart.
- A leaver message if the person has left, with when their access is removed. See [Leaver policy](../leavers/leaver-policy.md).

## Tabs

| Tab | What it shows |
|---|---|
| **Entitlements** | Business access the person holds, with source, dates and flags. See [Assign and remove access](assign-and-revoke.md). |
| **Roles & permissions** | IGA roles, the effective permissions they give, and approver responsibilities. See [Roles and approver responsibilities](roles-and-approvers.md). |
| **Requests** | Requests for or by the person. |
| **Activity** | Audit log entries about the person. |

### Flags on the Entitlements tab

| Flag | Meaning |
|---|---|
| **direct AD** | Added directly in AD, outside the app. Select it to resolve it under [AD drift](../ad-drift.md). |
| **removal** *date* | Birthright access that the person no longer qualifies for. It's removed on that date, after a grace period. |
| **override** | Assigned with an override of an eligibility rule or SoD policy. |
| *N***d** | Days left before the access ends. Red in the last 7 days. |

Access from a birthright rule shows the rule's name. Select it to open [the rule's page](../birthright-rules.md#a-rules-page).

The tab also lists **other AD groups** the person is in that aren't in the catalog.
