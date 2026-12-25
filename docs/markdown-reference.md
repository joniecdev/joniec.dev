---
title: "Markdown Reference: Every Element in One Post"
description: "A complete demo of all supported Markdown syntax — headings, lists, tables, code blocks, and more. Use this as a live style guide and copy-paste reference."
pubDate: 2026-11-05
---

This post is both a living style guide and a copy-paste cheat sheet. Every Markdown element supported on this blog is demonstrated below in a realistic engineering context. When you write your own posts, feel free to reference this page or lift blocks directly into your drafts.

---

## Text Formatting

Paragraphs are separated by a blank line. Inside a paragraph you can use **bold text** for emphasis, *italic* for terms or titles, and ***bold italic*** when you really mean it. Strikethrough ~~like this~~ is available for edits or retractions.

For technical writing, inline `code formatting` is essential — wrap any command, filename, variable, or technical term in single backticks: `docker compose up -d`, `~/.config/nvim/init.lua`, `HTTP 429 Too Many Requests`.

---

## Headings H2 through H4

The article title automatically becomes the H1. Inside your content, start sections at H2.

### This Is an H3 Subsection

Use H3 for subdivisions within a major section — for example, breaking down a complex topic into named components.

#### And This Is an H4

H4 works well for step-by-step breakdowns, detailed API field descriptions, or configuration parameter tables within a subsection.

---

## Lists

### Unordered List

A flat, bulleted list:

* Proxmox VE as the base hypervisor layer
* LXC containers for most lightweight services
* Full KVM virtual machines reserved for desktop environments only
* ZFS as the filesystem for all data volumes

Nested list (indent with two spaces):

* Networking stack
  * VLAN segmentation per service category
  * Dedicated management VLAN, isolated from guest traffic
  * pfSense as the gateway and stateful firewall
* Storage stack
  * NVMe mirrored pool for OS and containers
  * Spinning disk RAIDZ2 for archival data

### Ordered List

A numbered procedure:

1. Provision a new LXC container template from Debian 12 Bookworm
2. Assign a static IP from the correct VLAN subnet
3. Apply baseline hardening: disable root SSH login, enable `fail2ban`
4. Configure automatic security updates via `unattended-upgrades`
5. Register the container in the centralized monitoring stack

### Task List

- [x] Hypervisor installation and BIOS/UEFI tuning
- [x] ZFS pool configuration with native encryption
- [x] Network topology: VLANs, pfSense rules, and DNS
- [x] Authentik SSO deployment and OIDC provider setup
- [ ] Migrate remaining services off plain Docker to LXC
- [ ] Implement off-site S3-compatible backup replication
- [ ] Write runbooks for each production service

---

## Blockquotes

Single-line quote:

> Any sufficiently advanced self-hosted infrastructure is indistinguishable from cloud.

Multi-paragraph quote with attribution:

> The goal is not to run as many services as possible. The goal is to run *only* the services you actually understand — well enough to restore them from scratch at 2 AM without documentation.
>
> When in doubt, delete the container and start over. If you can't, you have a dependency problem.

---

## Code Blocks

### Bash

```bash
# Create a new privileged LXC container from CLI
pct create 101 local:vztmpl/debian-12-standard_12.7-1_amd64.tar.zst \
  --hostname caddy-proxy \
  --cores 2 \
  --memory 512 \
  --net0 name=eth0,bridge=vmbr0,ip=10.10.1.5/24,gw=10.10.1.1 \
  --storage local-zfs \
  --rootfs local-zfs:4 \
  --unprivileged 1 \
  --start 1
```

### YAML

```yaml
# docker-compose.yml excerpt for Authentik
services:
  authentik-server:
    image: ghcr.io/goauthentik/server:2024.10
    restart: unless-stopped
    command: server
    environment:
      AUTHENTIK_SECRET_KEY: "${AUTHENTIK_SECRET_KEY}"
      AUTHENTIK_REDIS__HOST: redis
      AUTHENTIK_POSTGRESQL__HOST: postgresql
    ports:
      - "9000:9000"
      - "9443:9443"
    depends_on:
      - postgresql
      - redis
```

### TypeScript

```typescript
interface ServiceRecord {
  name: string;
  host: string;
  port: number;
  tls: boolean;
  tags: string[];
}

async function fetchServiceHealth(service: ServiceRecord): Promise<boolean> {
  const protocol = service.tls ? 'https' : 'http';
  const url = `${protocol}://${service.host}:${service.port}/health`;

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    return res.ok;
  } catch {
    return false;
  }
}
```

### JSON

```json
{
  "acls": [
    {
      "action": "accept",
      "src": ["tag:admin"],
      "dst": ["tag:infra:*"]
    },
    {
      "action": "accept",
      "src": ["tag:services"],
      "dst": ["tag:services:443"]
    }
  ],
  "tagOwners": {
    "tag:admin": ["autogroup:owner"],
    "tag:infra": ["autogroup:owner"],
    "tag:services": ["autogroup:owner"]
  }
}
```

### Dockerfile

```dockerfile
FROM debian:12-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY --chown=1000:1000 ./config /etc/app/config
USER 1000

EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/app"]
```

---

## Tables

A comparison table with mixed alignment:

| Service | Role | Protocol | Default Port | Notes |
| :--- | :--- | :---: | :---: | :--- |
| Caddy | Reverse proxy + TLS | HTTPS | 443 | Automatic cert via Cloudflare |
| Authentik | SSO / Identity provider | HTTPS | 9443 | OIDC, SAML, LDAP |
| Tailscale | Mesh VPN | WireGuard | 41641 | No inbound ports needed |
| Grafana | Metrics dashboard | HTTPS | 3000 | Behind Authentik proxy |
| Loki | Log aggregation | gRPC / HTTP | 3100 | Receives from Alloy agents |
| Alloy | Telemetry collector | — | 12345 | Pushes to Loki + Tempo |

---

## Links and Images

Inline links: visit the [Proxmox VE documentation](https://pve.proxmox.com/pve-docs/) or the [Tailscale knowledge base](https://tailscale.com/kb/).

Reference-style links are equally valid when you have many URLs:

The [Authentik][authentik] identity provider pairs well with [Caddy][caddy] for zero-configuration TLS.

[authentik]: https://docs.goauthentik.io
[caddy]: https://caddyserver.com/docs/

Images use the same syntax as links with a leading `!` (in `src/content/blog/`, use `../../assets/blog/<slug>/<image>`):

![Proxmox VE LXC Container Dashboard](./assets/lxc-container-dashboard.webp)


---

## Horizontal Rules

Use `---` on its own line to draw a thematic break between unrelated sections.

---

## HTML Elements (selective)

Standard Markdown does not cover every formatting need. A few safe HTML elements work inside `.md` files:

Keyboard shortcuts: press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd> to open a terminal, or <kbd>⌘</kbd>+<kbd>Space</kbd> on macOS.

A collapsible block for long output or optional details:

<details>
<summary>Full ZFS pool status output (click to expand)</summary>

```
  pool: rpool
 state: ONLINE
  scan: scrub repaired 0B in 00:12:37 with 0 errors on Sun Nov  3 00:26:40 2024
config:

        NAME        STATE     READ WRITE CKSUM
        rpool       ONLINE       0     0     0
          mirror-0  ONLINE       0     0     0
            sda     ONLINE       0     0     0
            sdb     ONLINE       0     0     0

errors: No known data errors
```

</details>

---

## Footnotes

Footnotes render as numbered superscripts and collect at the bottom of the page.[^1]

You can also create longer footnotes with multi-line content:[^tooling]

[^1]: This is a standard footnote. Click the arrow to return to the text.
[^tooling]: The monitoring stack described in this post is managed with **Ansible** for initial provisioning and **Renovate Bot** for automated dependency updates across all container image tags.

---

## Summary

That covers every element available on this blog:

| Category | Elements |
| :--- | :--- |
| Typography | Paragraphs, bold, italic, bold italic, strikethrough, inline code |
| Structure | H2–H4 headings, horizontal rules |
| Lists | Unordered, ordered, nested, task lists |
| Callouts | Blockquotes (single and multi-paragraph) |
| Code | Fenced blocks with syntax highlighting (bash, yaml, ts, json, dockerfile) |
| Data | Tables with column alignment |
| Media | Links (inline and reference-style), images |
| HTML | `<kbd>`, `<details>`/`<summary>` |
| Footnotes | Standard and multi-line |

All elements are styled to match the Swiss Design aesthetic of this site and adapt automatically to light and dark mode.
