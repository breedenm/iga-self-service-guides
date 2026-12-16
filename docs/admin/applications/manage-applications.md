---
title: Manage applications
sidebar_position: 1
---

# Manage applications

An **application** groups related entitlements, such as everything in *Finance ERP*. It decides who approves and reviews that access: its **owners** and **delegates**.

You need **Read configuration** to see applications, and **Edit configuration** to change them.

![Applications](/img/admin/applications.png)

## Find an application

1. In the sidebar, select **Applications**.
2. Type in the search box. You can search by name, description, owner group, the name of an owner or delegate, or any of the application's entitlements or AD groups.

The search is kept in the page address, so you can share a link to the results.

## Create or edit an application

1. Select **New application**, or select the pencil icon next to an application.
2. Fill in:
   - **Name** and **Description**.
   - **Owner group (AD)**: the AD group whose members are the application owners. They approve the *Application owner approval* step and review the application's access.
   - **Delegate approvers**: named people who help the owners. They approve and review alongside the owners, but aren't in the owner group.
   - **Icon**: see below.
3. Select **Save**.

**What happens next:** the change is saved and recorded in the audit log. Changing the owner group or delegates of the *IGA Self-Service* application goes to [Pending changes](../basics/pending-changes.md) instead.

:::warning
You can't add yourself as a delegate, or choose an owner group you belong to. Nobody can make themselves an approver.
:::

## Choose an icon

Icons appear in the catalog, on My access, in the Applications list and on the application's page.

- **Choose from library**: about 50 icons, in groups such as Clinical, Finance and HR, Files and data, and Network and security. Search by keyword, such as *pharmacy* or *email*. Then pick one of 13 colors, including the **Brand color**.
- **Upload image**: a PNG, JPEG, WebP or SVG file, up to 100 KB.

Applications without an icon show their initials.

## Have enough reviewers

Each application should have at least two active owners or delegates:

- With **none**, owner approval steps and review items go to the IGA Global Administrators.
- With **only one**, that person's own access can't be reviewed by them, so it's escalated to the IGA Global Administrators.

The application's page warns you in both cases.

## Delete an application

Remove its entitlements first. Then select the bin icon next to the application and confirm. The *IGA Self-Service* application is a system application and can't be deleted.
