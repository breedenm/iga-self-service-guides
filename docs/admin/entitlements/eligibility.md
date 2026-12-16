---
title: Eligibility
sidebar_position: 3
---

# Eligibility

**Eligibility rules** say who may hold an entitlement. For example, only Finance employees may request *AP Clerk*. People who don't qualify see **Not eligible** in the catalog.

## Add rules

In the entitlement editor, under **Eligibility (all rules must pass)**:

1. Select **Add rule**.
2. Choose the **Attribute**, such as department, employee type, location or title. Custom attributes are listed too, with their type. **Member of AD group** checks group membership.
3. Choose the **Operator**:
   - **is one of** / **is not one of**
   - for multi-valued attributes: **includes any of** / **includes none of**
   - for numbers: also **is at least** / **is at most**
4. Choose or type the **Values**. The list suggests values found in AD. You can type one nobody has yet.
5. Select **Save entitlement**.

A person must pass **every** rule. The editor shows how many users are eligible now, for example *12 of 60 users are currently eligible*.

## Where eligibility is checked

- in the catalog and when a request is submitted
- again when a request is approved: if the person no longer qualifies, it can't be approved
- on direct assignment: failing needs an explicit, audited override
- for birthright rules: people who fail are skipped and listed as exceptions
- in access reviews: holders who no longer qualify are marked **Check**

Employee type is free text from AD. The app gives no value a special meaning.
