---
title: Personas
sidebar_position: 2
---

# Personas

A *persona* is a fictional person you can act as. Each one shows a different part of the app.

## Switch persona

1. At the top of the page, open the **Persona** selector.
2. Choose a person. The list shows the **Demo personas** first, then **All users**. Badges show each person's IGA roles, and whether they're an **Owner** or **Delegate**.

The page reloads as that person.

You can also choose a persona on the sign-in page, under **Demo: choose who to sign in as**, or pick anyone from **Or any user**.

## The demo personas

| Person | Role in the demo | Try this |
|---|---|---|
| **Sam Rivera** | Requester: an AP Clerk with no special roles | In **Request access**, see that *AP Payment Approver* is blocked by an SoD policy and *Payroll Processor* isn't available. Request *GL Inquiry (Read-only)*. |
| **Priya Patel** | Sam's manager, and a Finance application owner | Approve Sam's request at the manager step. Priya can't then approve the owner step as well. |
| **Casey Nguyen** | Finance application delegate | Approve the application-owner step. Sam is added to the AD group automatically. |
| **Morgan Chen** | Finance application owner | Work through the Finance access review and revoke an item. Items about Morgan's own access go to someone else. |
| **Chris Dalton** | Nurse manager | Request access for a member of the team. The manager step is approved automatically. |
| **Harper Ellis** | Global Reader (auditor) | See everything, but change nothing: configuration, directory, all requests, reviews and the audit log. |
| **Hayden Cruz** | Compliance: approves SoD exceptions | Approve or reject an exception when Sam requests *Vendor Master Maintenance*. |
| **Blake Turner** | Helpdesk | In **Directory**, open a person and request access for them. It still needs their manager and the owners. |
| **Reese Morgan** | Access Administrator | Assign access directly, and set out of office for someone who's away unexpectedly. |
| **Avery Stone** | Global Administrator | Change entitlements, birthright rules and settings. Look at the IGA roles under **Entitlements** → *IGA Self-Service*. Check the audit log. |

## Other people worth trying

- **Skyler Reed**: request the *Helpdesk* IGA role. Their manager, Drew Palmer, approves, then Avery approves as an owner of the *IGA Self-Service* application.
- **Emerson Cole**: a nurse to try *Simulate AD change* on. See [The clock and simulations](clock-and-simulations.md).

## The Home page demo script

As long as you're in the demo, the Home page has a **Demo script** card. It walks through the main features, one persona at a time.
