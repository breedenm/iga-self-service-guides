---
title: IGA roles
sidebar_position: 5
---

# IGA roles

The administrator roles are entitlements of the **IGA Self-Service** application. To see them, open **Entitlements** and filter by *IGA Self-Service*, or open the application's page.

## Create a custom role

Global Administrators can create roles with their own set of permissions. For example, a role that only manages the AD connection.

1. Select **New entitlement**, and choose **IGA Self-Service** as the **Application**.
2. Fill in the name, AD group, risk and approval chain as for any entitlement.
3. Under **IGA permissions granted by this role**, tick the permissions. Each shows whether it's **read** or **write**. Permissions included by another are marked **implied**.
4. Select **Save entitlement**.
5. Write a justification and select **Submit for approval**.

**What happens next:** a second administrator must approve it under [Pending changes](../basics/pending-changes.md). Nobody who holds the role can approve a change that adds permissions to it.

## Rules for roles

- Creating, editing or deleting a role always needs a second administrator.
- **Global Administrator** is a system role: its AD group, application and permissions are locked. Its approval chain and eligibility can still change.
- You can't change the permissions of a role you hold.
- Moving an entitlement out of *IGA Self-Service* removes its permissions from everyone who holds it.
- IGA roles can't be given by birthright rules.
- IGA roles are always removed immediately when someone leaves.
