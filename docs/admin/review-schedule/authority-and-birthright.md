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

Every year by default, and **every 6 months for High-risk access**. It covers each **Active** [birthright rule](../birthright-rules.md). Rules that are **Off** or in **Report only** aren't included, and neither are rules that grant nothing.

The 6-month review is named **Birthright rule review (High risk)** and lists only rules that give High-risk access. It isn't started when the full review is due, because that covers them too. Its interval can't be changed.

There's one item for each rule and application, decided by that application's owners and delegates. A rule that spans two applications has two items, and each application's owners decide only on their own access. See [what they see](../../user/reviews/review-access.md#reviews-of-automatic-access-rules).

- **Keep** confirms the access.
- **Request change** asks IAM to edit the rule, for example because too many people match.
- **Request removal** asks IAM to take that application's entitlements out of the rule. It never turns the rule off.

### Handle a change request

You need **Edit configuration**.

1. In the sidebar, select **Pending changes**. The request shows **What should change**.
2. Select **Open the rule**, then **Edit**, and make the change. If it gives more people access, or would remove it from too many, it needs a second administrator first.
3. Go back to **Pending changes** and select **Mark as done**, then confirm.

If you don't agree, select **Reject** and write a reason.

**What happens next:** the owner gets an email with what changed, and the item goes back to them, marked **Confirm the change**. They choose **Keep** if the rule is right now, or ask again. You can't confirm it yourself if you marked it as done. You can't mark a request as done until who gets the access, what the rule gives, its exclusions, its mode or its removal setting has changed.

### Decide a removal request

You need **Edit configuration**.

1. In the sidebar, select **Pending changes**.
2. Read the request. It shows the access to remove, how many people lose it and when, what the rule still gives, and the owner's **Reason**.
3. Select **Approve**, then confirm. Or select **Reject** and write a reason, which the owner sees.

**What happens next:** if you approve, the entitlements leave the rule at once. People lose the access according to the rule's removal setting, unless another rule still gives it to them. If the setting is **Keep & flag for review**, they keep it until the application's next [access review](schedules.md#whats-reviewed). The rule stays **Active**. If it has no entitlements left, it's marked **Grants nothing**: add others, turn it off or delete it.

Change and removal requests don't lapse. If you proposed one yourself, as an owner or a Global Administrator, another administrator must decide it.

### Complete the review

IAM, or someone with **Manage access reviews**, selects **Complete & apply**. Every item must be decided first, including changes to confirm, and no request may still be waiting. Undecided items go to the **IGA Global Administrators** after the due date. See [Overdue reviews](overdue.md).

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
