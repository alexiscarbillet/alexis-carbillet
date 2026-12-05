// Homelab categories and the technologies used in each.
// Category titles, summaries and texts are translated in i18n under "homelab.categories".
export const homelabCategories = [
  {
    key: "host",
    techs: ["Lenovo ThinkCentre M75q-1 Tiny", "Ubuntu Server LTS", "LUKS", "Clevis / Tang", "UFW", "systemd watchdog"],
  },
  {
    key: "raspberry",
    techs: ["Raspberry Pi Zero W", "Pi-hole", "Unbound", "DNSSEC", "WireGuard", "Tang", "Ansible"],
  },
  {
    key: "gitops",
    techs: ["K3s", "Ansible", "Argo CD", "Argo CD Image Updater", "Sealed Secrets", "Helm"],
  },
  {
    key: "networking",
    techs: ["Cilium", "Traefik", "cert-manager", "External-DNS", "Tailscale", "mTLS"],
  },
  {
    key: "observability",
    techs: ["VictoriaMetrics", "VictoriaLogs", "Grafana", "vmalert", "Alertmanager", "Hubble"],
  },
  {
    key: "security",
    techs: ["Falco", "Tetragon", "Trivy Operator", "in-toto", "Pod Security Standards", "Cilium NetworkPolicy"],
  },
  {
    key: "selfhealing",
    techs: ["Argo Events", "Argo Workflows", "Alertmanager", "systemd watchdog", "homelab-docs"],
  },
  {
    key: "ai",
    techs: ["Ollama", "Quantized 3B–4B model", "homelab-docs runbooks", "Argo Workflows"],
  },
  {
    key: "backups",
    techs: ["restic", "SQLite WAL", "Kubernetes CronJob", "local-path-provisioner"],
  },
  {
    key: "apps",
    techs: ["Helm", "SQLite", "GitHub Actions", "GHCR", "Prometheus metrics", "JSON logs"],
  },
];
