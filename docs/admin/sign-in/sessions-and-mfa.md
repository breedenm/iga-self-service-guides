---
title: MFA and sessions
sidebar_position: 2
---

# MFA and sessions

## Multi-factor authentication

- **Require multi-factor authentication**: sign-ins whose token doesn't show MFA are rejected. The app checks the token's `amr` claim. Also enforce MFA with Conditional Access in Entra ID.
- **Administrators: authentication context**: anyone with an IGA role must sign in with phishing-resistant MFA: a security key, Windows Hello or a passkey.

### Set up phishing-resistant MFA for administrators

An *authentication context* is a label, `c1` to `c99`, that Conditional Access policies can require. The app checks that administrators' tokens carry it, in the `acrs` claim.

1. In Entra ID Conditional Access, create an authentication context, for example `c1`.
2. Create a policy for that context that requires the **Phishing-resistant MFA** authentication strength.
3. On the Sign-in page, enter the context in **Administrators: authentication context**. The default is `c1`.

Leaving it empty turns the check off. That isn't recommended. Changing or clearing it needs a second administrator.

## Session limits

| Setting | Default | Range |
|---|---|---|
| **Sign out after inactivity (minutes)** | 60 | 5–480 |
| **Maximum session (hours)** | 12 | 1–24 |
| **Administrators: sign out after inactivity (minutes)** | 15 | 5–30 |
| **Administrators: maximum session (hours)** | 8 | 1–12 |

The administrator limits apply to anyone with an IGA role, and to break-glass sessions. Loosening either needs a second administrator.

A minute before an idle sign-out, people see **Still there?**, with **Stay signed in**.

## Confirm it's you

While single sign-on is on, sensitive actions ask administrators to sign in again. The confirmation lasts 10 minutes. See [Confirm it's you](../basics/step-up.md).
