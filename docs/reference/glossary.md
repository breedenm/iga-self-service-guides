---
title: Glossary
sidebar_position: 1
---

# Glossary

**Access review**
: A check, usually by an application's owners, that everyone who holds access still needs it. Each item is kept or revoked. Also called a *certification* or *campaign*.

**Active Directory (AD)**
: Microsoft's on-premises directory. It holds the organization's user accounts and groups. In Access Self-Service, every entitlement is a membership of an AD group, and AD is the only source of people and their attributes.

**AD drift**
: A difference between AD and the app's records, usually because someone changed a group membership directly in AD.

**AD group**
: A security group in Active Directory. Members get whatever the group gives access to.

**Application**
: A system people use, such as *Finance ERP*, that groups related entitlements. Each has owners and can have delegates.

**Approval chain**
: The steps a request must pass, one after another, such as manager, then application owners.

**Audit log**
: The append-only record of every change: who, what, when and why.

**Batch**
: Several requests submitted together from the cart. Each item is still approved separately.

**Birthright access**
: Access given automatically by a rule, because of someone's job, department or other attributes, with no request. Shown to users as *Automatic*.

**Break-glass account**
: An emergency account, held by a named custodian, for signing in when single sign-on doesn't work.

**Circuit-breaker limit**
: The most people one birthright rule change can remove access from before a second administrator must approve it.

**Custodian**
: The person who holds a break-glass account's password and authenticator.

**Delegate**
: A named person who helps an application's owners approve requests and review access.

**Eligibility**
: Rules that say who may hold an entitlement, based on attributes such as department or employee type.

**Entitlement**
: One specific piece of access, such as *GL Inquiry (Read-only)*. Each is backed by one AD group.

**Entra ID**
: Microsoft's cloud identity service, used for single sign-on.

**Escalated**
: Sent to someone else because the normal approver or reviewer can't act: for example, because they'd be reviewing their own access, or because a deadline passed.

**Exception (SoD)**
: Approval to hold a combination of access that an SoD policy normally doesn't allow. It must end within 365 days.

**Four-eyes (change control)**
: A sensitive change proposed by one administrator and applied only when a second approves it.

**gMSA (group Managed Service Account)**
: An AD service account whose password AD manages and rotates, so no password needs storing.

**IAM**
: Identity and access management: here, the team that runs Access Self-Service, which owns the *IGA Self-Service* application.

**IGA**
: Identity governance and administration: managing who has access to what, and proving it's appropriate.

**IGA role**
: An administrator role in Access Self-Service, such as Global Administrator. It's an entitlement of the *IGA Self-Service* application.

**Joiner, mover, leaver**
: A new account; an account whose job details changed; an account that's disabled or expired. Each triggers automatic processing.

**Legal hold**
: Preserves the records about a person during a legal matter. It doesn't keep their access.

**Mover review**
: A short review of someone's access, by their manager, after their job changes.

**Nested group**
: A group that's a member of another group. Its members get the outer group's access too.

**OIDC (OpenID Connect)**
: The standard sign-in protocol used with Entra ID.

**Override**
: An explicit, audited decision to go ahead even though an eligibility rule or SoD policy failed.

**Protected group**
: An AD group that the app never writes, such as Domain Admins.

**Provisioned**
: Access given in AD after a request is approved.

**Renewal**
: A request to extend the end date of time-bound access.

**Report only**
: A birthright rule mode. The rule shows what it would do, but changes nothing.

**Risk level**
: Low, Medium, High or Critical. Drives how carefully access is handled.

**SoD (separation of duties)**
: The principle that one person shouldn't hold two kinds of access that together allow fraud or serious mistakes. An *SoD policy* lists the conflicting entitlements.

**Step-up (re-authentication)**
: Signing in again before a sensitive action.

**Sync (delta / full)**
: Reading AD into the app. A delta sync reads only what changed; a full sync re-reads everything in scope.

**Write scope**
: The OUs whose groups the app may change. Everything else is read-only.
