---
title: Movers
sidebar_position: 2
---

# Movers

A **mover** is someone whose job changes in AD, for example a new department, job title or manager. Instead of waiting for the next scheduled review, their manager gets a **mover review** of their access straight away. This follows good practice in standards such as NIST SP 800-53 (PS-5) and the HIPAA Security Rule.

The **Movers** settings are on the **Leavers** page. You need **Edit configuration** to change them.

## What's in a mover review

- The person's **requested, assigned and imported** access.
- Not **birthright** access, because its rules already followed the move. The exception is access that a rule keeps although the person no longer matches it (**Keep & flag for review**).
- Access through a nested group is listed, but can only be kept.
- IGA administrator roles go to IAM, not the manager.

## Who reviews

- The person's **manager**: the new manager if the manager changed.
- If the person has no manager, or manages themselves, each application's **owners** review instead.

See [Mover reviews for managers](../../user/reviews/mover-reviews.md) for what the manager sees.

## Change the settings

1. On **Leavers**, find **Movers**.
2. Set:
   - **Start a mover review when someone's job changes**: on or off.
   - **A change to any of these makes someone a mover**: **Department**, **Job title** and **Manager** by default. You can add **Division**, **Cost center**, **Location** and **Company**.
   - **Due in (days)**: 3 to 60. The default is 14.
   - **When it's overdue, undecided access is**:
     - **Sent to the application owners** (recommended): nobody loses access they need because a manager was away. The owners get the same number of days.
     - **Removed**: stricter. Access nobody confirmed is removed on the due date, except nested-group access, which goes to the owners.
3. Select **Save**.

## How it behaves

- A further move while the review is open is added to the same review.
- The review completes itself when the last item is decided.
- The person sees **Under review** on **My access**.
- The new manager gets an email.
- Everything is recorded in the audit log (`review.mover.*`).
