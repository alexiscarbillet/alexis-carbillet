---
title: "A backup is only a backup once you restore it"
description: "Nightly encrypted restic backups to Cloudflare R2 for a Kubernetes homelab, automatic restore tests for SQLite and PostgreSQL, and a bucket lock rule that broke the backups."
date: 2026-12-21
---

# A backup is only a backup once you restore it

*December 2026 · about 4 minutes*

The goal for the homelab's data is simple: lose at most one day, and know that it can be restored. The first part took an evening. The second part is still not finished, and that is the point of this article.

## What runs every night

- **02:45 UTC:** the K3s database and its token are saved.
- **Before the backup:** the PostgreSQL databases are dumped. A copy of a running database's files is not a backup.
- **03:00 UTC:** restic backs up every app volume, encrypted, to a repository on the node, then copies it to Cloudflare R2.

restic keeps 7 daily, 4 weekly and 6 monthly snapshots. The whole history uses about 2.7 GB of R2's 10 free GB.

The SQLite apps need one more detail. When a pod stops, a `preStop` hook checkpoints the write-ahead log, so the database file on disk is complete. Otherwise the backup can catch a database whose last writes are still in a separate file.

## Restore tests that run on their own

A backup job that succeeds tells you that files were written. It says nothing about whether they can be read back. So two scheduled workflows restore from the backups and check the result:

- **Every week**, `restic-verify` restores every SQLite database from the latest snapshot into a scratch folder and runs `pragma integrity_check` on each one. It checked 10 databases in its first passing run, and 13 since the newer apps joined.
- **Every night**, `postgres-restore-test` takes the newest dump of each database out of the last backup, loads it into an empty PostgreSQL that runs inside its own pod with no network port, counts the tables and rows, and deletes everything. The live databases are never contacted.

When either fails, an alert fires, like any other outage. The first weekly run, on 6 December, failed. The run of 14 December restored 10 databases.

## The bucket lock that broke everything

To protect the backups against a stolen R2 token, I added a bucket lock rule: nothing can be deleted for 14 days. It made sense, and it broke every backup for a day.

restic has to delete its own lock files at the end of each command, and the nightly prune rewrites the index. With the whole bucket locked, each R2 step failed and left a stale lock behind. The fix:

- lock only the prefixes that are written once or deleted late: `data/`, `snapshots/`, `keys/` and `config`;
- leave `locks/` and `index/` unlocked (the index can be rebuilt from `data/`);
- keep the lock shorter than restic's own `--keep-within 15d`, so prune never tries to delete a locked file;
- run `restic unlock` before each job, which removes only locks that have not been refreshed for 30 minutes.

## What is not done yet

There is a written restore guide for four cases: one app, the PostgreSQL database, the K3s database, and the whole server. It starts with a practice run that restores one app into a temporary folder and changes nothing.

That practice run, and a full restore on another machine, have not been done yet. Until they are, the honest status is "the data can be read back", not "the server can be rebuilt". The automatic tests prove the first. Only a rehearsal proves the second.

## What I would tell a small team

- Test the restore on a schedule, and alert when it fails, exactly like a failed backup.
- Back up databases with their own dump tools, or make sure the files on disk are consistent.
- Read how your backup tool writes to storage before you add immutability.
- Write the restore guide before you need it, and rehearse it once. That last step is still on my own list.

The backup setup is described on the [homelab page](../projects/homelab/index.md).
