---
title: Guardrails
sidebar_position: 2
---

# Guardrails

Some rules apply to every administrator, whatever their role. They stop one person from giving themselves power or weakening a control alone.

## Nobody approves or changes their own access

- Nobody can change their own access.
- Nobody can change the permissions of a role they hold.
- Nobody can make themselves an approver. Adding yourself as a delegate, or choosing an owner group, approval group or SoD exception group that you belong to, is refused.
- The requester and the person the access is for can never approve it.
- Nobody approves two steps of the same request.
- Nobody reviews their own access.

## High-risk access goes through approval

Direct assignment is **immediate only for Low and Medium access with no override**. These become a request for the entitlement's approvers instead:

- **High** or **Critical** access
- every **IGA role**
- anything that **overrides** an eligibility rule or an SoD policy

The request uses the entitlement's approval chain without the manager step, plus an SoD exception step if needed. The administrator is the requester, so they can't approve it. Approvers see what was overridden.

## Changing end dates

- **Extending** time-bound access is a renewal request that the approvers decide. It's capped at the maximum duration.
- **Shortening** applies at once.
- You can't change the end date of a membership that was added directly in AD. Adopt it on [AD drift](../ad-drift.md) first.

## Removing access

- Removing access directly needs **Manage user access** (or **Manage IGA roles** for IGA roles) and a reason.
- Application owners and delegates can't remove access directly. They remove it through access reviews.
- Automatic (birthright) access can't be removed or end-dated directly. Exclude the person from the rule instead.

## Other rules

- The last Global Administrator can't be removed.
- Disabled accounts have no permissions.
- Access can't be assigned to a leaver.
- Approving a request re-checks eligibility. If the person no longer qualifies, it can't be approved.
- Sensitive changes need a second administrator. See [Pending changes](pending-changes.md).
- Some actions ask you to sign in again. See [Confirm it's you](step-up.md).
