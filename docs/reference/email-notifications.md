---
title: Email notifications
sidebar_position: 3
---

# Email notifications

Every email has a plain-text message and a link to the item in the app. Each kind can be turned off under **Email**, except break-glass alerts.

| Group | Email | Who gets it |
|---|---|---|
| Requests | **Request submitted** | The requester, and the person the access is for |
| Requests | **Request waiting for you** | Approvers at the current step, or a daily summary if they chose one |
| Requests | **Request approved, rejected, provisioned or cancelled** | The requester, and the person the access is for |
| Access | **Access ending in 14 and 3 days** | The person, and their manager |
| Access | **Access removed (end date or review)** | The person, and their manager |
| Reviews | **Review started** | Reviewers |
| Reviews | **Review reminders, 7 and 2 days before due** | Reviewers with items still open |
| Reviews | **Overdue review escalated** | IAM, application owners (mover reviews) or Global Administrators |
| Reviews | **Mover review** | The person's new manager |
| Administration | **Change waiting for a second administrator** | Administrators who can approve it |
| Administration | **Change approved or rejected** | The administrator who proposed it |
| Administration | **Birthright rule gives an application's access to more people** | The application's owners and delegates |
| Administration | **SSO credential expiring in 30, 14 and 7 days** | Sign-in administrators |
| Administration | **New AD drift found (at most daily)** | AD connection administrators |
| Administration | **Out-of-office cover set up** | The person covering |
| Security | **Break-glass sign-in** (always on) | All Global Administrators and the security mailbox |

See [Email](../admin/email.md) for how to set it up, and [Emails you may receive](../user/emails.md) for the end-user view.
