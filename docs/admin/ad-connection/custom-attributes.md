---
title: Custom attributes
sidebar_position: 3
---

# Custom attributes

If your organization keeps useful information in other AD attributes, such as a clinical license in `extensionAttribute3`, you can add up to **20 custom attributes**. They show as Directory columns and filters, on each person's page, and can be used in eligibility and birthright rules.

The demo has one example: *Clinical license*, read from `extensionAttribute3`.

## Add a custom attribute

1. On **AD connection**, open the **Attribute mapping** tab.
2. Under **Custom attributes**, select **Add attribute**.
3. Fill in:
   - **Name**: what people see, such as *Shift*.
   - **LDAP attribute**: the attribute on the AD user object, such as `extensionAttribute4` or `employeeNumber`. The list suggests attributes found on accounts that nothing reads yet.
   - **Type**: see below. If all the values look alike, the dialog suggests a type: select **Use** *type* to accept it.
   - **Description**: optional. Where the value comes from, and who maintains it.
   - **Offer as a Directory filter**
   - **Use in eligibility and birthright rules**
4. Select **Add**.
5. Select **Save** at the top of the page.

**What happens next:** the attribute is read at the next sync. The table shows how many accounts have a value. Changes are recorded in the audit log.

## Types

| Type | Use for | In rules |
|---|---|---|
| **Text** | Names, codes | **is one of** / **is not one of** |
| **Number** | Grades, levels | also **is at least** / **is at most** |
| **Date** | ISO dates, or AD *generalized time* | Shown only. Not used in rules or filters. |
| **Yes/No** | AD's TRUE/FALSE | **is one of** Yes or No |
| **Multi-valued** | Attributes with several values | Match if **any** value matches |

There is no fixed-list type. The app only reads AD, so a list kept in the app couldn't stop bad values being entered in AD anyway.

## Check the values

For text attributes, the dialog lists every value found and how many accounts hold it. Values held by only one account are highlighted, so typos stand out.

Values that don't fit the type are shown as they are, flagged with a warning, and never match a rule. The table shows how many different values don't fit.

## Rules for custom attributes

- **Blocked attributes:** ones that hold secrets (passwords, LAPS, BitLocker keys, key credentials), binary data, ones the app already reads (`memberOf`, `manager`…), and ones already mapped.
- **Renaming is safe.** Each attribute has a fixed internal key, so renaming it, or pointing it at a different LDAP attribute, doesn't break the rules that use it.
- **In use means locked.** An attribute used by a rule can't be removed, taken out of rules, or changed to a type that would break the rule. Take it out of those rules first.
