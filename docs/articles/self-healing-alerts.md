---
title: "Alerts that fix themselves"
description: "How a Kubernetes homelab turns alerts into automatic repairs with Argo Workflows, a host-side fallback CLI, guardrails and pull requests for fixes that belong in Git."
date: 2026-12-21
---

# Alerts that fix themselves

*December 2026 · about 5 minutes*

The homelab has 95 alert rules, and 88 of them have a runbook. When one fires, my phone buzzes through ntfy, a notification server that runs in the cluster. For 24 of those alerts, a repair has often already started before I read the message.

## Which alerts heal, and which do not

A self-healing action must be safe to run at 3 a.m. with nobody watching. That rules out most of them. Here is what the 24 do:

| Repair | Alerts | What it does |
| --- | --- | --- |
| Restart a workload | 10 | rolls a Deployment or StatefulSet that stopped answering |
| Host action | 5 | restarts a service on the node, from a fixed allowlist |
| Rerun a backup | 2 | runs the nightly restic job again after a failure |
| Renew a certificate | 2 | asks cert-manager to renew one that is about to expire |
| Delete a pod | 2 | removes a stuck pod so its controller makes a new one |
| Rerun a database dump | 1 | redoes the PostgreSQL dump before the backup |
| Free disk space | 1 | cleans up disk space on the node, then removes failed pods |
| Sync Argo CD | 1 | syncs an application that drifted from Git |

The other 64 with a runbook page a human. Each one has a runbook: what it means, the impact, read-only checks to run, and the fix.

## How a repair runs

Alert rules that are labelled `self_heal="true"` are sent by Alertmanager to Argo Workflows, which starts the matching `heal-*` workflow. Every workflow follows the same steps:

1. **Check the parameters.** The namespace, workload or service must be on the template's allowlist, or nothing runs.
2. **Act.** One action, nothing more.
3. **Verify.** Wait for the result: an application synced, a certificate Ready, a pod running. A timeout fails the run.

Every run is counted per alert. More than 3 runs for the same alert in 24 hours fires an alert of its own: the fix does not stick, and a human has to look at the cause.

The workflows run under a service account with no cluster-wide write access: write permissions are granted namespace by namespace, and the certificate authority is never touched. Only the host action is privileged, and it can run nothing but a fixed list of `systemctl` commands.

## When the healer is the thing that is broken

If Argo Workflows itself is down, the self-healing is down too. So the same actions also exist in a command-line tool on the node, `homelab-remediate`:

- `homelab-remediate fix <Alert>` runs the same action with the same allowlists, records the state before and after, verifies the result, and runs the diagnosis when it fails;
- `homelab-remediate diagnose <Alert>` runs only the read-only checks: commands, metrics queries, log searches and dashboard panels;
- `homelab-remediate doctor` checks that the tool itself can reach the cluster and the metrics.

Every run writes JSON lines, so a failed repair at night leaves a full record in the morning.

## Some fixes belong in Git

Some problems can't be fixed by a restart. When an app is killed for running out of memory, Kubernetes restarts it already. The lasting fix is a higher memory limit, and in a GitOps cluster a `kubectl edit` is reverted by Argo CD within minutes.

So the workflow for that alert opens a pull request on the GitOps repository instead. It raises the limit by half and links the memory graph. I compare the app's usage with its limit over a week. If the app needs more, I merge. If it leaks, I close the pull request and fix the leak.

## What I learned

- **Start from the runbook, not the automation.** Every alert first got a runbook with read-only checks. Only the ones with a boring, safe, verifiable fix got automated.
- **Count every repair.** A restart loop at night looks like a healthy system in the morning, until it is not. Repeats deserve their own alert.
- **Verify, or it did not happen.** A repair that does not check its own result is just noise.
- **Keep a fallback outside the system that heals.** The thing that repairs other things will also break.

The alert rules, dashboards and self-healing workflows are described on the [homelab page](../projects/homelab/index.md).
