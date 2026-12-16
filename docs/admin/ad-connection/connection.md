---
title: Connection and service account
sidebar_position: 1
---

# Connection and service account

The **AD connection** page sets how Access Self-Service reads users and groups from on-premises Active Directory, and writes group membership back.

You need **Read AD connection** to view it, and **Manage AD connection** to change, test or sync. These are separate from the catalog permissions, because whoever controls the connection controls which AD groups the app can change.

:::info How the app talks to AD
In production, an on-premises **connector service** does all the LDAP work. The browser never talks to AD. In the demo, the connection runs against a simulated directory, and the **Mode** shows **Simulated (demo)**.
:::

![The AD connection page](/img/admin/ad-connection.png)

## The summary

The top of the page shows the **Mode**, the **Security** (protocol, port and whether the certificate is verified), the **Last test** and the **Last sync**.

## Connection tab

| Field | What to enter |
|---|---|
| **AD domain** | The domain's DNS name, such as `corp.local`. |
| **Domain controllers** | Host names, tried in order. Press Enter after each one. |
| **Security** | **LDAPS** or **StartTLS**. Plain, unencrypted LDAP isn't offered. |
| **Port** | 636 for LDAPS, or 389 for StartTLS. 3269 / 3268 for the global catalog. |
| **Timeout (seconds)** | Per operation. |
| **Verify the domain controller certificate** | Leave on. Turn it off only in a lab: without it, the connection can be intercepted. |
| **Pinned CA thumbprint** | Optional. The SHA-1 thumbprint of the CA that issues the domain controllers' certificates. Leave it empty to trust the server's certificate store. |

## Service account tab

The account the app uses to read AD and change group membership.

- **Group Managed Service Account (recommended)**: a *gMSA* is an AD account whose password AD manages and rotates. There's no password to store. Enter the **gMSA account**. The connector host must be allowed to retrieve its password.
- **Service account + password**: enter the **Bind DN** and **Password**.

The password is **write-only**. It's never stored in the app's data or shown again. The page only records that a credential is set.

## Save

1. Make your changes on any tab. **Unsaved changes** appears.
2. Select **Test connection** to check them before saving. See [Test and sync](sync.md).
3. Select **Save**.

**Save** is turned off if something must be fixed first, such as a managed group outside the write scope, or a missing password. Hold your pointer over it to see why. Changes are recorded in the audit log, with what changed. Secrets are never logged.
