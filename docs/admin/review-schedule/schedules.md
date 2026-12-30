---
title: Review schedules
sidebar_position: 1
---

# Review schedules

**Recurring reviews** make sure every application's access is checked regularly, without anyone having to remember to start them. You need **View all access reviews** to see the schedule, and **Manage access reviews** to change it.

![The Review schedule page](/img/admin/review-schedule.png)

## What's reviewed

A scheduled review of an application covers everyone who holds any of its entitlements, whether they requested it, were assigned it, or had it before the app started managing it. That includes entitlements that aren't requestable.

It doesn't include **birthright** access while an active rule covers the person. The rule is reviewed instead. Birthright access that stays after that is included, marked **Check**. For example, the person moved and the rule is set to **Keep & flag for review**, or the rule went back to **Report only**.

## Set the default

The default applies to every application that doesn't have its own schedule.

1. In the sidebar, select **Review schedule**.
2. Under **Default for every application**:
   - **Recurring reviews on**: turn reviews on or off.
   - **How often**: monthly, quarterly, every 6 months or yearly.
   - **Days to complete**: 7 to 60 days. It must be shorter than the interval.
3. Select **Save default**.

The demo default is every 6 months, with 14 days to complete.

## Give an application its own schedule

1. On **Review schedule**, find the application and select **Change**. You can also do this from the **Reviews** tab of the application's page.
2. Choose:
   - **Use default**: follow the default, including future changes to it.
   - **Own schedule**: choose **How often** and **Days to complete**.
   - **Off**: no scheduled reviews. Explain **Why is this application not reviewed?**, for example where another process confirms this access.
3. Select **Save**.

**What happens next:** the table shows each application's schedule, last review and next review. Every change is recorded in the audit log.

## Guardrails

- **Critical-risk access is always reviewed.** If an application's reviews are off, or it follows a default that's off, its Critical-risk entitlements still get a review of their own, at the default interval. These reviews show **Critical-risk access only**.
- **The IGA itself is always reviewed in full.** The *IGA Self-Service* application grants administrator roles, so its reviews can't be turned off.
- **Application owners can't change their own application's schedule.**
- **Turning a review back on** starts its clock that day. It doesn't launch an overdue review straight away.

## When reviews launch

- A review launches automatically when it's due.
- The next one is counted from the **last review of any kind**. A review launched by hand resets the clock.
- A new review never starts while the previous one is still open.
- Applications with nothing to review are skipped until the next interval.

To launch one now, select **Launch now** on the application's row. It's turned off while a review is still running. See [Run reviews](run-reviews.md).
