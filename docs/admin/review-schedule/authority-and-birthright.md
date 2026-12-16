---
title: Authority and birthright reviews
sidebar_position: 2
---

# Authority and birthright reviews

The people and rules that *hand out* access need checking too. Two extra reviews do this. They're always on, and only their intervals can change.

They're run by **IAM**: the owners of the *IGA Self-Service* application. Nobody certifies their own authority.

## Approval authority review

Every 3 months by default. It lists:

- each holder of an approval role: members of application owner groups, delegates, approval-step groups and SoD exception approver groups
- each **break-glass account**, with its roles and when it last signed in

**Revoke** removes the authority, or disables the break-glass account. Revoking the last holder of a role is refused, and so is disabling a break-glass account that single sign-on still needs.

## Birthright rule review

Every year by default. Each enabled [birthright rule](../birthright-rules.md) is confirmed by the owners of the application it grants. Rules that span several applications go to IAM.

**Revoke** turns the rule off. Its access is then removed according to the rule's removal setting.

## Change the intervals

1. On **Review schedule**, find **Approval authority and birthright rules**.
2. Set:
   - **Approval authority every**: month, 2, 3 or 6 months
   - **Birthright rules every**: 6 months or a year
   - **Days to decide**: 7 to 60
3. Select **Save**.

To start one now, select **Launch now** next to it.

:::note Mover reviews
IGA administrator roles found in a [mover review](../leavers/movers.md) go to IAM, not to the person's manager.
:::
