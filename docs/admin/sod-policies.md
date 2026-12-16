---
title: SoD policies
sidebar_position: 6
---

# SoD policies

**Separation of duties (SoD)** means one person shouldn't hold two kinds of access that together allow fraud or serious mistakes. For example, the same person shouldn't both enter invoices and approve payments.

An **SoD policy** lists two sets of entitlements. Holding one from each set is a conflict.

You need **Read configuration** to see policies, and **Edit configuration** to change them.

![SoD policies](/img/admin/sod.png)

## The list

For each policy: **Set A**, **Set B**, **Severity**, **Action**, and **Existing violators**: people who already hold a conflicting pair.

## Create or edit a policy

1. In the sidebar, select **SoD policies**.
2. Select **New policy**, or the pencil icon on a policy.
3. Enter a **Name** and **Description / risk**. Explain the risk in plain words: requesters and approvers see the name.
4. Choose the entitlements in **Set A** and **Set B (conflicts with A)**.
5. Choose the **Severity**: **Medium**, **High** or **Critical**.
6. Choose the **Action**:
   - **Block request**: the conflict isn't allowed. The catalog shows **SoD conflict**.
   - **Require exception**: it's allowed only with an extra approval. The request gets an **SoD exception** step.
7. For **Require exception**, choose the **Exception approver group**. Leave it empty for the IGA Global Administrators. Global Readers (auditors) can't be exception approvers.
8. Select **Save**.

## Where SoD is checked

- In the catalog and the cart, against what the person holds, what they've already requested, and the other items in the cart.
- On direct assignment. Going ahead needs an explicit override, which goes to the approvers.
- In birthright rules. People who would conflict are skipped.
- In access reviews. Holders of a conflicting pair are marked **Check**.
- In the Directory: the quick filter **Holds SoD conflicts**, and a warning on the person's page.

## Exceptions expire

Access that needs an SoD exception or override must have an end date **within 365 days**. Extending it is a renewal that goes back to the exception approvers. Older exceptions without an end date are flagged in reviews.

## Changes that need a second administrator

Making a policy **weaker** goes to [Pending changes](basics/pending-changes.md):

- changing **Block request** to **Require exception**
- removing an entitlement from a set
- lowering the severity
- changing the exception approver group
- deleting the policy

New policies, and making a policy stricter, save at once.

:::tip Auditor independence
The demo includes an *Auditor independence* policy, which stops a Global Reader from also holding an administrator role. Keep a policy like it, so the people who audit the app can't also change it.
:::
