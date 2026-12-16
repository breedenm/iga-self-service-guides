---
title: Approval chains
sidebar_position: 2
---

# Approval chains

An entitlement's **approval chain** is the list of people who must approve a request for it, one after another.

## Set the steps

In the entitlement editor, under **Approval workflow (sequential)**:

1. Select **Add step**.
2. Choose the **Approver**:
   - **Beneficiary's manager**: the manager of the person the access is for.
   - **Application owner group (+ delegates)**: any member of the application's owner group, or one of its delegates.
   - **Specific AD group**: any member of the **Group** you choose, for example a security team.
   - **IGA Global Administrators**: the IAM team.
3. Optional: give the step a **Label**. It's shown to requesters and approvers.
4. Use the arrows to change the order, or the **X** to remove a step.
5. Select **Save entitlement**.

A typical chain is: manager, then application owners. High-risk access often adds a specific group, or IAM.

## Rules the app applies

- **SoD exception step:** if a request needs a separation-of-duties exception, a step for the policy's exception approvers is added at the end automatically.
- **No steps:** if the chain is empty, the request goes to IAM.
- **No self-approval:** the requester and the person the access is for are never approvers.
- **One step each:** nobody can approve two steps of the same request, directly or as someone's out-of-office cover.
- **Fallback:** if nobody is left who can approve a step, it goes to the IGA Global Administrators.
- **Managers requesting for their team:** the manager step is approved automatically.
- **Administrator assignments** of High or Critical access use the chain without the manager step.

Changing an approval chain saves at once. It applies to new requests. Choosing a group you belong to as an approval step is refused.
