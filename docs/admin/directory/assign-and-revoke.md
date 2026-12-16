---
title: Assign and remove access
sidebar_position: 3
---

# Assign and remove access

With **Manage user access** you can give or remove business access directly, without a request. Every change needs a justification, and is recorded in the audit log.

:::tip Request instead of assigning
Use direct assignment for corrections and urgent fixes. For normal access, [request it](../../user/request-access/on-behalf.md) on the person's behalf, so the owners approve it.
:::

## Assign an entitlement

1. Open the person's page from **Directory**.
2. On the **Entitlements** tab, select **Assign entitlement**.
3. Choose the **Entitlement**. The risk level is shown in brackets.
4. Check the messages:
   - **Not eligible** or an SoD message: the person doesn't meet the rules. To go ahead, tick **Ask the approvers to override these controls**.
   - **A request for this entitlement is already pending**: decide that request instead.
5. Optional: set an **End date**. It's required for time-bound entitlements.
6. Write a **Justification**, for example a ticket number.
7. Select the confirm button.

![Assigning an entitlement](/img/admin/assign.png)

**What happens next:**

- **Low or Medium access with no override:** it's given at once, and written to AD. You see *Entitlement assigned and written to AD*.
- **High or Critical access, or with an override:** it becomes a request for the entitlement's approvers, without the manager step. You see *Sent for approval* and the request number. You can't approve it yourself. If it's approved with an override, the grant is flagged **override**.

You can also assign from the entitlement's side: open an entitlement and use **Assign to user**. See [An entitlement's page](../entitlements/entitlement-page.md).

## Change an end date

1. On the **Entitlements** tab, select the calendar icon (**Change end date**) on the row.
2. Choose the **New end date**, or select **Clear** for ongoing access, if the entitlement allows it.
3. Write a **Justification** and confirm.

**What happens next:**

- An **earlier** date applies at once.
- A **later** date on time-bound access is a **renewal**: it becomes a request for the approvers, capped at the maximum duration.

## Remove access

1. On the **Entitlements** tab, select the bin icon (**Revoke**) on the row.
2. Write a **Justification**.
3. Select **Revoke access**.

**What happens next:** the person is removed from the AD group at once, and gets an email. If they also hold the access through a nested group, the audit entry says it's **still held**, and the next sync reports it under [AD drift](../ad-drift.md).

## Automatic (birthright) access

You can't remove or end-date automatic access directly, because its rule would give it back. Instead:

1. Select the **Exclude** icon on the row.
2. Write a **Justification**.
3. Select **Exclude & remove access**.

**What happens next:** the person is excluded from that birthright rule and the access is removed. The exclusion is shown on the rule. See [Birthright rules](../birthright-rules.md).
