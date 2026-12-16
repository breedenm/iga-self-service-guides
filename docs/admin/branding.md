---
title: Branding
sidebar_position: 13
---

# Branding

The **Branding** page sets the organization's look: name, logo, colors and dark mode. You need **Manage branding**. Everyone sees the branding.

![The Branding page](/img/admin/branding.png)

## Change the branding

1. In the sidebar, select **Branding**.
2. Change any of these:
   - **Application name**: shown in the header, on the sign-in page and in the browser tab. Up to 40 characters.
   - **Logo**: a **Built-in icon** (one of 10), or **Upload image**: a PNG, JPEG, WebP or SVG up to 150 KB.
   - **Browser tab icon**: **Automatic** uses the uploaded logo, or the name's first letter on the brand color. **Upload icon** takes a square PNG, SVG or ICO up to 64 KB. A preview shows the tab in light and dark browser themes.
   - **Brand color**: used for buttons, links, the selected navigation item and highlights. The app builds a full palette from it, and warns you under **Readability** if it would be hard to read in light or dark mode.
   - **Default appearance**: **Light**, **Dark** or **Follow device**.
   - **Let people choose light or dark mode**: when it's off, everyone gets the default, and the account menu says *Set by your organization*.
3. Check the **Preview**, in light and dark mode.
4. Select **Save**.

**What happens next:** nothing changes for anyone until you save. Then everyone sees the new branding. The change is recorded in the audit log (`config.branding.update`). An uploaded image is recorded by its size, not its content.

Select **Discard** to drop unsaved changes, or **Restore defaults** to fill in the original branding. Save to apply it.

:::note
Uploaded images are shown as plain images, so any script inside an SVG never runs.
:::
