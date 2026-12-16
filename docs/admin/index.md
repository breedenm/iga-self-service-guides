---
title: Admin guide
sidebar_position: 1
---

# Admin guide

This guide is for the people who run Access Self-Service: the IAM team, service desk staff, auditors and the administrators of each area.

## How Access Self-Service works

A few ideas explain most of the app:

- **Everything is an entitlement.** An *entitlement* is one specific piece of access, such as *GL Inquiry (Read-only)* in *Finance ERP*. Every entitlement is backed by one **security group in on-premises Active Directory (AD)**. Having the entitlement means being a member of that group. When a request is approved, the app adds the person to the group. When access is removed, the app takes them out.
- **AD is the only identity source.** People, their attributes (department, title, manager…) and their group memberships are read from AD. There is no separate HR feed, because not everyone is in HR: contractors, vendors, volunteers and students are in AD too.
- **Applications group entitlements.** Each *application* has an owner group, the people who approve and review its access, and can have named *delegates* who help them.
- **Controls are checked everywhere.** *Eligibility rules* say who may have an entitlement. *Separation-of-duties (SoD) policies* say which entitlements can't be held together. Both are checked when access is requested, approved, assigned or reviewed.
- **Access is reviewed and cleaned up.** Recurring *access reviews* confirm people still need what they have. *Leaver* and *mover* processing removes or reviews access when someone leaves or changes job.
- **The app governs itself.** The administrator roles are entitlements of an application called *IGA Self-Service*. They're requested, approved, reviewed and audited like any other access. This is sometimes called "IGA for IGA". (*IGA* means *identity governance and administration*.)
- **Everything is recorded.** Every change goes into an append-only [audit log](audit-log.md).

## What you see depends on your role

The **Administration** section of the sidebar only shows the areas your role can use. If your role can only view an area, the section shows a **read-only** badge, and you see a **View** button where others see **Edit**.

| Area | What it's for |
|---|---|
| [Directory](directory/find-users.md) | Look up anyone and their access. Assign or remove access. |
| [Applications](applications/manage-applications.md) | Applications, their owners and delegates. |
| [Entitlements](entitlements/manage-entitlements.md) | The catalog: risk, approval steps, eligibility, duration. |
| [Birthright rules](birthright-rules.md) | Access given automatically by job or department. |
| [SoD policies](sod-policies.md) | Combinations of access that aren't allowed. |
| [Review schedule](review-schedule/schedules.md) | How often access is reviewed, and what happens when a review is late. |
| [Leavers](leavers/leaver-policy.md) | What happens when someone leaves or moves. Legal holds. |
| [AD drift](ad-drift.md) | Changes made directly in AD, outside this app. |
| [AD connection](ad-connection/connection.md) | How the app reads and writes AD. |
| [Pending changes](basics/pending-changes.md) | Sensitive changes waiting for a second administrator. |
| [Sign-in](sign-in/entra-id.md) | Single sign-on with Microsoft Entra ID, and break-glass accounts. |
| [Email](email.md) | How notifications are sent, and which ones. |
| [Branding](branding.md) | Name, logo, colors and dark mode. |
| [Audit log](audit-log.md) | Every change, who made it and why. |

Start with [Roles and permissions](basics/roles-and-permissions.md).
