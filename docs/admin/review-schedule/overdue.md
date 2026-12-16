---
title: When a review is overdue
sidebar_position: 3
---

# When a review is overdue

No review can stall without anyone noticing. The **When a review is overdue** settings say what happens when a review passes its due date. You need **Manage access reviews** to change them.

## What happens

1. **At the due date**, undecided items are escalated:
   - normal reviews go to **IAM**, the owners of IGA Self-Service
   - **mover reviews** go to each application's owners
   - IAM's own **authority and birthright** reviews go to the **IGA Global Administrators**
2. They get **extra days** to decide: 7 by default, between 3 and 30.
3. **When the extra days run out**, by default:
   - undecided **High** and **Critical** access is **revoked**
   - undecided **Low** and **Medium** access is **kept and flagged "not reviewed"**
4. The review then completes, so the next scheduled one can start. The next review shows **Not reviewed last time** on the flagged items.

**Authority and birthright reviews are never revoked automatically**, because that could leave an application with no approvers. They stay open with the Global Administrators until someone decides.

Every step is recorded in the audit log, and the people who receive escalated items get an email.

## Change the settings

1. On **Review schedule**, find **When a review is overdue**.
2. Set **Extra days for IAM**.
3. Choose what happens to **High and Critical access** and to **Low and Medium access**: **Revoke** or **Keep and flag**.
4. Select **Save**.

## Watch for overdue reviews

- People with **Manage access reviews** see a red alert on **Home** while any review is overdue.
- The **When a review is overdue** card shows a count of overdue reviews.
- On **Access reviews**, overdue reviews show **overdue** and the final deadline.
