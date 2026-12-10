---
title: "ntfy"
description: "Push notifications to our phones."
---

# ntfy

![ntfy logo](../../../../assets/logos/ntfy.svg){ .platform-logo }

Push notifications to our phones.

## Key features

- **Alert delivery:** Alertmanager sends warnings and critical alerts as push notifications.
- **Self-hosted:** no third-party notification service.

## Deployed resources

Namespace `observability`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| ntfy / ntfy | Deployment | `binwiederhier/ntfy:v2.38.3` | cpu 5m, memory 24Mi | memory 96Mi |


## Sources

- Upstream: <https://ntfy.sh/>
