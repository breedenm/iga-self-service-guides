---
title: Audit actions
sidebar_position: 4
---

# Audit actions

Each audit log entry has an **action**. The first part is its category, which you can filter on in the [Audit log](../admin/audit-log.md).

## Requests and access

| Action | When |
|---|---|
| `request.submit` | A request is submitted. |
| `request.batch.submit` | Several requests are submitted together from the cart. |
| `request.approve` / `request.reject` | An approver decides a step. |
| `request.cancel` | A request is cancelled, by a person or automatically. |
| `request.assign` | An administrator assignment is sent for approval. |
| `request.renewal` | An extension of time-bound access is sent for approval. |
| `grant.assign` / `grant.assign.override` | Access is assigned directly, without or with an override. |
| `grant.update` | An end date is changed. |
| `grant.renew` | A renewal is approved. |
| `grant.revoke` | Access is removed directly. |
| `grant.expire` | Access reaches its end date and is removed. |
| `ad.provision` | Access is written to AD. |

## Roles, delegation and directory

| Action | When |
|---|---|
| `role.grant` / `role.revoke` | An approver responsibility is given or removed. |
| `delegation.create` / `delegation.create.admin` | Out of office is set by the person, or by an administrator. |
| `delegation.cancel` | Out of office is ended, cancelled or declined. |
| `directory.view` | Someone opens a person's page in the Directory. |
| `export.csv` | Data is exported. |
| `email.preference` | An approver turns the daily summary on or off. |
| `email.sent` | An email is sent. |

## Reviews

| Action | When |
|---|---|
| `campaign.create` / `campaign.complete` | A review starts or completes. |
| `campaign.schedule.skip` | A scheduled review is skipped, for example because there's nothing to review. |
| `review.decide` | A reviewer keeps or revokes an item. |
| `review.reassign` | A review manager reassigns an item. |
| `review.revoke.failed` | A revocation couldn't be applied. |
| `review.schedule.update` | The default or an application's schedule changes. |
| `review.overdue.escalate` / `review.overdue.close` / `review.overdue.unresolved` / `review.overdue.update` | Overdue review handling, and changes to its settings. |
| `review.mover.skip` / `review.mover.update` / `review.mover.overdue` / `review.mover.escalate` | Mover review handling. |

## Birthright, leavers and drift

| Action | When |
|---|---|
| `birthright.grant` / `birthright.adopt` / `birthright.remove` | A rule gives, adopts or removes access. |
| `birthright.removalScheduled` / `birthright.removalCancelled` | A grace-period removal starts or is cancelled. |
| `birthright.exclude` | Someone is excluded from a rule. |
| `birthright.rule.removeAccess` | IAM approves an application owner's request to take access out of a rule. |
| `leaver.revoke` | A leaver's access is removed. |
| `leaver.removalScheduled` / `leaver.removalCancelled` | A leaver hold period starts, or is cancelled when the account returns. |
| `leaver.legalHold.place` / `leaver.legalHold.release` | A legal hold is placed or released. |
| `drift.detected` / `drift.resolved` | A sync finds drift, or sees that it was put back in AD. |
| `drift.adopt` / `drift.adopt.override` / `drift.remove` / `drift.restore` / `drift.accept` / `drift.unnest` | An administrator resolves a finding. |
| `ad.user.create` / `ad.user.update` / `ad.user.enable` / `ad.user.disable` | A sync reads a change to an AD account. |
| `ad.group.memberAdded` / `ad.group.memberRemoved` | A sync reads a membership change made directly in AD. |

## Configuration

| Action | When |
|---|---|
| `config.app.create` / `config.app.update` / `config.app.delete` | Applications. |
| `config.entitlement.create` / `config.entitlement.update` / `config.entitlement.delete` | Entitlements and IGA roles. |
| `config.role.permissions` / `config.role.demoted` | An IGA role's permissions change, or an entitlement moves out of the IGA application. |
| `config.sod.create` / `config.sod.update` / `config.sod.delete` | SoD policies. |
| `config.birthright.create` / `config.birthright.update` / `config.birthright.delete` | Birthright rules. |
| `config.birthright.policy` | Birthright safeguards change. |
| `config.leaver.update` / `config.mover.update` | Leaver and mover policies. |
| `config.connector.update` / `config.connector.protect` / `config.connector.unprotect` | AD connection settings and protected groups. |
| `config.email.update` / `config.branding.update` | Email and branding. |
| `config.change.propose` / `config.change.approve` / `config.change.reject` / `config.change.withdraw` / `config.change.expire` | Four-eyes changes. |
| `connector.test` / `connector.sync` | Connection tests and syncs. |

## Sign-in

| Action | When |
|---|---|
| `auth.sso.signin` / `auth.sso.denied` | A single sign-on succeeds or is turned away. |
| `auth.sso.update` / `auth.sso.test` | Sign-in settings change or are tested. |
| `auth.stepup` / `auth.stepup.failed` | Someone confirms it's them, or fails to. |
| `auth.local.create` / `auth.local.update` / `auth.local.delete` / `auth.local.password` / `auth.local.mfa` / `auth.local.mfaReset` | Break-glass account management. |
| `auth.breakglass.signin` / `auth.breakglass.failed` / `auth.breakglass.locked` | Break-glass sign-in attempts. |
| `auth.breakglass.acknowledge` | Someone explains a break-glass sign-in. |

## Demo only

| Action | When |
|---|---|
| `demo.clock` | The demo clock is moved forward. |
