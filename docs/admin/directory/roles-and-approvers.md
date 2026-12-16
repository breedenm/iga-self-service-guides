---
title: Roles and approver responsibilities
sidebar_position: 4
---

# Roles and approver responsibilities

The **Roles & permissions** tab on a user's page shows:

- the person's **IGA roles**
- their **effective permissions**: everything their roles allow, combined
- their **approver responsibilities**: owner groups, delegate assignments and approver groups

You need **Manage IGA roles** to change them. You can't change your own.

## Give someone an IGA role

1. On the person's page, open **Roles & permissions**.
2. Select **Assign IGA role**.
3. Choose the role, add an end date if needed, and write a **Justification**.
4. Confirm.

**What happens next:** an IGA role always becomes a request for the role's approvers. You can't approve it. You may be asked to [confirm it's you](../basics/step-up.md).

## Add an approver responsibility

1. On **Roles & permissions**, select **Add responsibility**.
2. Choose the **Role**:
   - **Application owner –** *application*: adds the person to the owner group.
   - **Delegate approver –** *application*: names them as a delegate.
   - **Approver group –** *group*: adds them to a group used for approvals or SoD exceptions.
3. Write a **Justification**.
4. Select **Add responsibility**.

**What happens next:** for most applications, it's given at once. For the *IGA Self-Service* application itself, the button says **Submit for approval**: it goes to [Pending changes](../basics/pending-changes.md), because it gives authority over administrator roles.

## Remove a role or responsibility

1. Select the bin icon on the row.
2. Write a **Justification**.
3. Select **Revoke role**.

You can't remove the last active member of an owner or approver group: assign a replacement first. If the person holds the role through a nested group, remove them from that group in AD instead.
