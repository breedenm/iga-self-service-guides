---
title: Scope and attribute mapping
sidebar_position: 2
---

# Scope and attribute mapping

## What the app reads

On the **Scope & write access** tab:

| Field | Meaning |
|---|---|
| **Base DN** | The root of the domain, such as `DC=corp,DC=local`. Select **Use** *domain* to fill it in from the domain name. |
| **User search bases** | The OUs where user accounts are read. One DN per line. |
| **Group search bases** | The OUs where groups are read. |
| **User filter** | An LDAP filter that picks which accounts to read. |

Only accounts within these search bases exist for the app. This is how the app's user population is *scoped*.

The same tab sets the **write scope**. See [Write scope and protected groups](write-scope.md).

## Attribute mapping

On the **Attribute mapping** tab, **Built-in attributes** maps each user attribute in the app to the LDAP attribute it's read from. For example, *Department* comes from `department`, and *Manager* from `manager`.

| Column | Meaning |
|---|---|
| **IGA attribute** | The attribute in the app. Some are marked **required**. |
| **Type** | **Text**, **Date**, **Yes/No** or **Person**. Hold your pointer over it to see how AD stores the value. For example, `lastLogonTimestamp` is a Windows file time. |
| **LDAP attribute** | The AD attribute to read. Change it if your organization keeps the value elsewhere. Select **Reset** to go back to the default. |

These attributes are used in the Directory, eligibility rules, birthright rules and mover detection.

:::note Employee type
Employee type is free text, exactly as it is in AD. The app gives no value a special meaning. Temporary accounts are recognized by their AD end date (`accountExpires`), not by their type.
:::

Below the built-in attributes, you can add your own. See [Custom attributes](custom-attributes.md).
