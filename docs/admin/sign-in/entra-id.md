---
title: Single sign-on with Entra ID
sidebar_position: 1
---

# Single sign-on with Entra ID

People sign in to Access Self-Service with their Microsoft work account, through **Microsoft Entra ID** using **OpenID Connect (OIDC)**, the standard sign-in protocol. You need **Manage sign-in**. By default, only Global Administrators have it.

![The Sign-in page](/img/admin/sign-in.png)

## How sign-in works

- **Only hybrid accounts can sign in.** Each sign-in is matched to the person's on-premises AD account. Cloud-only and guest accounts are turned away. So are disabled or expired AD accounts.
- **Permissions still come only from AD groups.** Entra ID proves who someone is. It doesn't decide what they can do.

## Set up Entra ID

The **Set up in Entra ID** checklist on the page lists the steps. In short:

1. In Entra ID, under **App registrations**, create a **New registration**, single tenant.
2. Under **Authentication**, add a **Web** platform. Copy the **Redirect URI** and **Front-channel logout URL** from the Sign-in page. Leave implicit grant off: the app uses the authorization code flow with PKCE.
3. Under **Certificates & secrets**, upload the certificate, or create a secret.
4. Under **Token configuration**, add the optional claim `onprem_sid` to the ID token.
5. Under **Enterprise applications**, open the app and set **Assignment required** to **Yes**. Then assign the groups who should use it.
6. In **Conditional Access**, require MFA for this app. Entra Connect must sync the AD OUs in the app's scope.

## Fill in the settings

Under **Microsoft Entra ID (OpenID Connect)**:

| Field | What to enter |
|---|---|
| **Directory (tenant) ID** and **Application (client) ID** | From the app registration. |
| **Authority**, **Redirect URI**, **Front-channel logout URL** | Shown for you to copy into Entra ID. |
| **Client authentication** | **Certificate (recommended)**: enter its **Certificate thumbprint (SHA-1)** and **Certificate expires** date. The private key stays on the app server. Or **Client secret**: enter the secret and **Secret expires**. |
| **Match the signed-in account to on-prem AD by** | **On-premises SID (onprem_sid → objectSid) – recommended**: a person's SID never changes, even if they're renamed. Or **User principal name (upn → userPrincipalName)**, which breaks the match when someone's name or UPN changes. |

The client secret is **write-only**: only its last characters and its expiry are kept. Sign-in administrators get an email 30, 14 and 7 days before the certificate or secret expires.

:::warning Administrators are never matched by UPN
While matching is by UPN, anyone with an IGA role is refused at sign-in. They must use SID matching, or a break-glass account.
:::

## Test and turn it on

1. Under **Configuration test**, select **Test**. It checks the IDs, discovery, the credential and its expiry, account matching, MFA and the break-glass accounts.
2. Turn on **Single sign-on on**.
3. Select **Save**, or **Submit for approval** if the change needs a second administrator.

You can only turn single sign-on on when at least **two break-glass accounts are ready**. See [Break-glass accounts](break-glass.md).

## Changes that need a second administrator

These change who the app trusts, so they go to [Pending changes](../basics/pending-changes.md), for another holder of **Manage sign-in**:

- changing the tenant ID, the client ID, or how accounts are matched
- turning MFA off
- loosening administrator session limits
- changing or clearing the administrators' authentication context

A new client secret can't be part of such a change: save it separately. Replacing the secret or certificate, other session limits, and turning single sign-on on or off save at once.
