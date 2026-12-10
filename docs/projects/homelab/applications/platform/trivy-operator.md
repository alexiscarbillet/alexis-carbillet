---
title: "Trivy Operator"
description: "Scans every running image for vulnerabilities, misconfigurations and secrets."
---

# Trivy Operator

![Trivy logo](../../../../assets/logos/trivy.svg){ .platform-logo }

Scans every running image for vulnerabilities, misconfigurations and secrets.

## Key features

- **Fixable only:** vulnerabilities without a released fix are not reported.
- **Reviewed exceptions:** one documented ignore rule per accepted CVE, with a date to look again.
- **Counted per image:** the dashboard counts each image once, not once per pod.

## Deployed resources

Namespace `security`, as of December 2026.

| Workload / container | Kind | Image | Requests | Limits |
| --- | --- | --- | --- | --- |
| trivy-operator / trivy-operator | Deployment | `mirror.gcr.io/aquasec/trivy-operator:0.36.1` | cpu 50m, memory 128Mi | memory 512Mi |


## Sources

- Helm chart: `trivy-operator` 0.38.1 (https://aquasecurity.github.io/helm-charts/)
- Upstream: <https://aquasecurity.github.io/trivy-operator/>
