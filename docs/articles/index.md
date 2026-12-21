---
title: "Articles"
description: "Notes from running a Kubernetes homelab for a household: certificate sign-in, self-healing alerts and backups that are restored every week."
---

# Articles

What I learned running a small Kubernetes homelab for our household. Each article describes what runs today and what is not done yet. The full setup is on the [homelab page](../projects/homelab/index.md).

<div class="grid cards" markdown>

-   :fontawesome-solid-id-card:{ .lg .middle } __Certificates instead of passwords__

    ---

    How 19 apps know who is asking without a single app password, and why a header is only safe when one service can reach the app.

    [:octicons-arrow-right-24: Read](certificate-sign-in.md)

-   :fontawesome-solid-kit-medical:{ .lg .middle } __Alerts that fix themselves__

    ---

    95 alert rules, 24 of which start a repair on their own, and what happens when the repair itself fails.

    [:octicons-arrow-right-24: Read](self-healing-alerts.md)

-   :fontawesome-solid-box-archive:{ .lg .middle } __A backup is only a backup once you restore it__

    ---

    Nightly restic backups to Cloudflare R2, restore tests that run on their own, and a bucket lock that broke everything for a day.

    [:octicons-arrow-right-24: Read](tested-backups.md)

</div>
