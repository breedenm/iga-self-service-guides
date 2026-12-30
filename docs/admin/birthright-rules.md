---
title: Birthright rules
sidebar_position: 5
---

# Birthright rules

A **birthright rule** gives access automatically, based on a person's attributes in AD, with no request or approval. For example, everyone in Nursing gets *Nursing Documentation* and the shared drive. People see this access as **Automatic** on **My access**.

You need **Read configuration** to see the rules, and **Edit configuration** to change them.

![Birthright rules](/img/admin/birthright.png)

## The three modes

Each rule has a **Mode**, shown in the **Status** column.

| Mode | What it does |
|---|---|
| **Off** | Nothing. Access it gave earlier is removed according to the rule's removal setting. |
| **Report only** | Works out what it *would* do, but changes nothing. New rules start here. |
| **Active** | Gives and removes access. |

Switching an **Active** rule back to **Report only** stops it at once. People keep the access it already gave, except leavers, who still lose it. The access is then checked in the application's [access reviews](review-schedule/schedules.md#whats-reviewed).

## How rules are applied

The app *reconciles* the **Active** rules continuously: after every change, after every AD sync, and when pages are loaded.

- **Joiners and movers** who start to match a rule get its access.
- **Movers** who stop matching lose it, according to the rule's removal setting.
- **Leavers** (disabled or expired accounts) always lose birthright access at once.
- An existing AD membership that matches a rule is **adopted**: it becomes managed by the rule instead of being added twice.

## Create or edit a rule

1. In the sidebar, select **Birthright rules**.
2. Select **New rule**, or the pencil icon on a rule.
3. Enter a **Name** and **Description**.
4. Choose the **Mode**. Keep a new rule in **Report only**.
5. Under **Who gets it (all criteria must match)**, select **Add criterion** and build the criteria, as for [eligibility](entitlements/eligibility.md). A rule with no criteria applies to every active account, and the editor warns you.
6. Under **What they get**, choose the **Entitlements**.
7. Under **When a user stops matching (mover)**, choose:
   - **Remove immediately**
   - **Grace period**: remove after 1 to 90 days. If they match again before then, the removal is cancelled.
   - **Keep & flag for review**: keep it, and include it in the next access review of the application.
8. Optional: add **Exclusions**: people who never get this rule's access, even if they match.
9. Check the impact. See [The impact preview](#the-impact-preview).
10. Select **Save** (in **Report only**) or **Save & apply**.

**What happens next:** in **Report only**, nothing changes and the rule starts its report. An **Active** rule is applied at once: access is granted or removed as the preview showed. If the change gives more people access, or would remove it from too many, it [waits for a second administrator](#safeguards) instead. Everything is recorded in the audit log.

## Read the report

A **Report only** rule keeps a report. Select the rule's name to see it.

- **When it started:** how many people making the rule active would have granted, adopted, removed and skipped at that time.
- **Changes since then:** for example, a joiner it would now grant, or a mover it would now remove.
- **In the group, but the rule wouldn't give it to them:** people who hold the access although the rule doesn't match them. Making the rule active doesn't remove their access, because the rule didn't give it. Check whether the rule or the memberships are wrong.

The page also shows **If it were active today**, with the changes person by person.

## Make a rule active

A rule must run in **Report only** for a minimum time first: 7 days by default. The **Status** column counts the days, such as *3 of 7 days*.

1. [Read the report](#read-the-report) and check that it does what you expect.
2. When the status shows **can be made active**, select the pencil icon.
3. Set **Mode** to **Active**.
4. Check **Impact if saved**.
5. Select **Save & apply**. If the rule would give anyone access, write a justification and submit it for approval.

**What happens next:** once a second administrator approves it under [Pending changes](basics/pending-changes.md), the rule gives and removes access at once, and the report is cleared. The application's owners and delegates get an email.

The minimum time starts again if you change who a **Report only** rule applies to (criteria or exclusions) or what it grants. A rule that's **Off** must run in **Report only** again before it can be **Active**.

## The impact preview

Before you save or delete a rule, the editor shows what will happen, person by person. It's titled **Impact if saved**. For a rule in **Report only** it's titled **If it were active today**, and saving changes nothing.

| Label | Meaning |
|---|---|
| **Grant** | The person will get the access. |
| **Adopt** | The person already has it in AD. The rule will manage it from now on. |
| **Update** | Nothing visible changes. For example, a pending removal is cancelled. |
| **Schedule removal** | The person no longer matches. A grace period starts. |
| **Remove** | The access will be removed. |
| **Skipped** | The person matches, but fails eligibility or SoD, or the group is protected. They won't get it. |
| **Flagged** | The person no longer matches, and the rule says keep & flag. |

## Safeguards

The **Safeguards** card on **Birthright rules** holds two limits.

| Setting | Default | Range | What it does |
|---|---|---|---|
| **Minimum report-only period (days)** | 7 | 0 to 90 | How long a rule must run in **Report only** before it can be made active. 0 means no wait. |
| **Circuit-breaker limit (% of enabled accounts)** | 5 | 1 to 50 | A rule change that would remove access from more people than this needs a second administrator. |

The circuit breaker covers editing, turning off and deleting a rule, and making it active. It counts people who would lose access now or after a grace period.

### Giving more people access

A change that gives more people access always needs a second administrator, whatever the number. That covers:

- making a rule **Active** when it would give anyone access
- widening an **Active** rule: looser criteria, more entitlements or fewer exclusions, even if nobody extra matches today

The editor tells you before you save. When the change is applied, the owners and delegates of each affected application get an email. Making a rule stricter, or changing its name or description, saves at once.

### Change the safeguards

1. On the **Safeguards** card, select **Change**.
2. Set the values.
3. Select **Submit**, write a justification, and submit it for approval.

**What happens next:** nothing changes until a second administrator approves it under [Pending changes](basics/pending-changes.md). This applies to every change to the safeguards, stricter or looser.

## A rule's page

Select a rule's name to open its page. Rule names on a person's page and an entitlement's page open it too. You need **Read configuration**.

![A rule's page, in report only](/img/admin/birthright-rule.png)

The top shows the rule's mode and removal setting, and figures for **Matching today**, **Granted by this rule** (**Granted earlier** in **Report only**), **Pending removals** and **Exceptions**. It also shows who gets the access, what they get, and who is excluded. A message appears if a change to the rule is waiting for a second administrator.

| Tab | What it shows |
|---|---|
| **Access granted** | Who got access from this rule, when, and any pending removal date. |
| **Matching people** | Everyone who matches today. |
| **Exceptions** | People who match but were skipped, and access flagged for review. |
| **Activity** | Changes to the rule and what it did. |

Use **Edit** and **Delete** at the top of the page.

## Guardrails

- **Eligibility and SoD still apply.** A matching person who fails them is skipped and listed as an exception. They're never granted it automatically.
- **Critical access and IGA roles can't be birthright.** They must be requested. If an entitlement is in a rule, take it out before you raise its risk to Critical.
- **Birthright access can't be removed or end-dated directly.** Exclude the person from the rule instead. This needs a justification and is audited. See [Assign and remove access](directory/assign-and-revoke.md#automatic-birthright-access).
- **Access reviews skip birthright access while a rule covers the person.** The application's owners review the rule instead, and can ask IAM to change it or take their access out of it. Access that stays after the rule stops covering someone is included in access reviews. See [Authority and birthright reviews](review-schedule/authority-and-birthright.md).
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

**What happens next:** access the rule gave is removed according to its removal setting, unless another rule still grants it. If that's more people than the circuit-breaker limit, the deletion waits for a second administrator.
