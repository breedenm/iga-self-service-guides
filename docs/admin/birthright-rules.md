---
title: Birthright rules
sidebar_position: 5
---

# Birthright rules

A **birthright rule** gives access automatically, based on a person's attributes in AD, with no request or approval. For example, everyone in Nursing gets *Nursing Documentation* and the shared drive. People see this access as **Automatic** on **My access**.

You need **Read configuration** to see the rules, and **Edit configuration** to change them.

![Birthright rules](/img/admin/birthright.png)

## How rules are applied

The app *reconciles* the rules continuously: after every change, after every AD sync, and when pages are loaded.

- **Joiners and movers** who start to match a rule get its access.
- **Movers** who stop matching lose it, according to the rule's removal setting.
- **Leavers** (disabled or expired accounts) always lose birthright access at once.
- An existing AD membership that matches a rule is **adopted**: it becomes managed by the rule instead of being added twice.

## Create or edit a rule

1. In the sidebar, select **Birthright rules**.
2. Select **New rule**, or the pencil icon on a rule.
3. Enter a **Name** and **Description**, and check **Enabled** is on.
4. Under **Who gets it (all criteria must match)**, select **Add criterion** and build the criteria, as for [eligibility](entitlements/eligibility.md). A rule with no criteria applies to every active account, and the editor warns you.
5. Under **What they get**, choose the **Entitlements**.
6. Under **When a user stops matching (mover)**, choose:
   - **Remove immediately**
   - **Grace period**: remove after 1 to 90 days. If they match again before then, the removal is cancelled.
   - **Keep & flag for review**: keep it, and list it for someone to decide.
7. Optional: add **Exclusions**: people who never get this rule's access, even if they match.
8. Check **Impact if saved**. See below.
9. Select **Save & apply**.

**What happens next:** the rule is applied at once. Access is granted or removed as the impact preview showed, and everything is recorded in the audit log.

## The impact preview

Before you save or delete a rule, the editor shows exactly what will happen, person by person:

| Label | Meaning |
|---|---|
| **Grant** | The person will get the access. |
| **Adopt** | The person already has it in AD. The rule will manage it from now on. |
| **Update** | Nothing visible changes. For example, a pending removal is cancelled. |
| **Schedule removal** | The person no longer matches. A grace period starts. |
| **Remove** | The access will be removed. |
| **Skipped** | The person matches, but fails eligibility or SoD, or the group is protected. They won't get it. |
| **Flagged** | The person no longer matches, and the rule says keep & flag. |

## Guardrails

- **Eligibility and SoD still apply.** A matching person who fails them is skipped and listed as an exception. They're never granted it automatically.
- **IGA roles can't be birthright.** They must be requested.
- **Birthright access can't be removed or end-dated directly.** Exclude the person from the rule instead. This needs a justification and is audited. See [Assign and remove access](directory/assign-and-revoke.md#automatic-birthright-access).
- **Access reviews skip birthright access.** The rule is reviewed instead. See [Authority and birthright reviews](review-schedule/authority-and-birthright.md).
- **Protected groups are skipped.** See [Write scope and protected groups](ad-connection/write-scope.md).

## Below the rules

| Tab | What it shows |
|---|---|
| **Exceptions** | People who match a rule but were skipped, and access flagged for review. Each needs a person to decide. |
| **Pending removals** | Grace-period removals, with the date and the rule that granted it. |
| **Recent activity** | Recent grants, removals and AD changes. |

## Delete a rule

1. Select the bin icon on the rule.
2. Check the impact.
3. Select **Delete rule**.

**What happens next:** access the rule gave is removed according to its removal setting, unless another rule still grants it.
